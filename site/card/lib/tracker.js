var kd=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var $x=(n,e)=>{let t=2*Math.PI*e*n;return t/(t+1)},Nx=(n,e,t)=>n*e+(1-n)*t,Bo=class{constructor({minCutOff:e,beta:t}){this.minCutOff=e,this.beta=t,this.dCutOff=.001,this.xPrev=null,this.dxPrev=null,this.tPrev=null,this.initialized=!1}reset(){this.initialized=!1}filter(e,t){if(!this.initialized)return this.initialized=!0,this.xPrev=t,this.dxPrev=t.map(()=>0),this.tPrev=e,t;let{xPrev:s,tPrev:r,dxPrev:a}=this,i=e-r,o=$x(i,this.dCutOff),l=[],u=[],c=[];for(let h=0;h<t.length;h++){l[h]=(t[h]-s[h])/i,u[h]=Nx(o,l[h],a[h]);let d=this.minCutOff+this.beta*Math.abs(u[h]),p=$x(i,d);c[h]=Nx(p,t[h],s[h])}return this.xPrev=c,this.dxPrev=u,this.tPrev=e,c}};function dI(n,e){for(var t=0;t<e.length;t++){let s=e[t];if(typeof s!="string"&&!Array.isArray(s)){for(let r in s)if(r!=="default"&&!(r in n)){let a=Object.getOwnPropertyDescriptor(s,r);a&&Object.defineProperty(n,r,a.get?a:{enumerable:!0,get:()=>s[r]})}}}return Object.freeze(Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}))}var pI=1e-7,fI=1e-4,al=class{constructor(e,t){this.backend=e,this.dataMover=t,this.data=new WeakMap,this.dataIdsCount=0}get(e){return this.data.has(e)||this.dataMover.moveData(this.backend,e),this.data.get(e)}set(e,t){this.dataIdsCount++,this.data.set(e,t)}has(e){return this.data.has(e)}delete(e){return this.dataIdsCount--,this.data.delete(e)}numDataIds(){return this.dataIdsCount}},Ga=class{refCount(e){return Ht("refCount")}incRef(e){return Ht("incRef")}timerAvailable(){return!0}time(e){return Ht("time")}read(e){return Ht("read")}readSync(e){return Ht("readSync")}readToGPU(e,t){return Ht("readToGPU")}numDataIds(){return Ht("numDataIds")}disposeData(e,t){return Ht("disposeData")}write(e,t,s){return Ht("write")}move(e,t,s,r,a){return Ht("move")}createTensorFromGPUData(e,t,s){return Ht("createTensorFromGPUData")}memory(){return Ht("memory")}floatPrecision(){return Ht("floatPrecision")}epsilon(){return this.floatPrecision()===32?pI:fI}dispose(){return Ht("dispose")}};function Ht(n){throw new Error(`'${n}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function gI(n){let e=n.length,t=0;for(;e>0;)t=Math.random()*e|0,e--,Ur(n,e,t)}function cr(n,e,t){return Math.max(n,Math.min(e,t))}function Yg(n){return n%2===0?n:n+1}function Ur(n,e,t){let s=n[e];n[e]=n[t],n[t]=s}function mI(n){let e=0;for(let t=0;t<n.length;t++)e+=n[t];return e}function k(n,e){if(!n)throw new Error(typeof e=="string"?e:e())}function Zg(n,e,t=""){k(Ae(n,e),()=>t+` Shapes ${n} and ${e} must match`)}function Qg(n){k(n!=null,()=>"The input to the tensor constructor must be a non-null value.")}function V(n){if(n.length===0)return 1;let e=n[0];for(let t=1;t<n.length;t++)e*=n[t];return e}function Ae(n,e){if(n===e)return!0;if(n==null||e==null||n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0}function Zr(n){return n%1===0}function ap(n){let e=Math.ceil(Math.sqrt(n));return[e,Math.ceil(n/e)]}function jr(n,e){return e<=n.length?n:n+" ".repeat(e-n.length)}function Tx(n,e=r=>0,t,s){return new Promise((r,a)=>{let i=0,o=()=>{if(n()){r();return}i++;let l=e(i);if(t!=null&&i>=t){a();return}s!=null?s(o,l):setTimeout(o,l)};o()})}function my(n,e){let t=1,s=-1;for(let a=0;a<n.length;++a)if(n[a]>=0)t*=n[a];else if(n[a]===-1){if(s!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${s} and dim ${a}`);s=a}else if(n[a]<0)throw Error(`Shapes can not be < 0. Found ${n[a]} at dim ${a}`);if(s===-1){if(e>0&&e!==t)throw Error(`Size(${e}) must match the product of shape ${n}`);return n}if(t===0)throw Error(`Cannot infer the missing size in [${n}] when there are 0 elements`);if(e%t!==0)throw Error(`The implicit shape can't be a fractional number. Got ${e} / ${t}`);let r=n.slice();return r[s]=e/t,r}function ke(n,e){let t=e.length;return n=n==null?e.map((s,r)=>r):[].concat(n),k(n.every(s=>s>=-t&&s<t),()=>`All values in axis param must be in range [-${t}, ${t}) but got axis ${n}`),k(n.every(s=>Zr(s)),()=>`All values in axis param must be integers but got axis ${n}`),n.map(s=>s<0?t+s:s)}function Us(n,e){let t=[],s=[],r=e!=null&&Array.isArray(e)&&e.length===0,a=e==null||r?null:ke(e,n).sort(),i=0;for(let o=0;o<n.length;++o){if(a!=null){if(a[i]===o&&n[o]!==1)throw new Error(`Can't squeeze axis ${o} since its dim '${n[o]}' is not 1`);(a[i]==null||a[i]>o)&&n[o]===1&&(t.push(n[o]),s.push(o)),a[i]<=o&&i++}n[o]!==1&&(t.push(n[o]),s.push(o))}return{newShape:t,keptDims:s}}function St(n,e){return et(n,e)}function et(n,e){let t=null;if(n==null||n==="float32")t=new Float32Array(e);else if(n==="int32")t=new Int32Array(e);else if(n==="bool")t=new Uint8Array(e);else if(n==="string")t=new Array(e);else throw new Error(`Unknown data type ${n}`);return t}function bI(n,e){for(let t=0;t<n.length;t++){let s=n[t];if(isNaN(s)||!isFinite(s))throw Error(`A tensor of type ${e} being uploaded contains ${s}.`)}}function xI(n){return n==="bool"||n==="complex64"||n==="float32"||n==="int32"||n==="string"}function by(n,e){return!(e==="complex64"||e==="float32"&&n!=="complex64"||e==="int32"&&n!=="float32"&&n!=="complex64"||e==="bool"&&n==="bool")}function il(n){if(n==="float32"||n==="int32")return 4;if(n==="complex64")return 8;if(n==="bool")return 1;throw new Error(`Unknown dtype ${n}`)}function yI(n){if(n==null)return 0;let e=0;return n.forEach(t=>e+=t.length),e}function wi(n){return typeof n=="string"||n instanceof String}function wI(n){return typeof n=="boolean"}function ip(n){return typeof n=="number"}function fa(n){return Array.isArray(n)?fa(n[0]):n instanceof Float32Array?"float32":n instanceof Int32Array||n instanceof Uint8Array||n instanceof Uint8ClampedArray?"int32":ip(n)?"float32":wi(n)?"string":wI(n)?"bool":"float32"}function op(n){return!!(n&&n.constructor&&n.call&&n.apply)}function lp(n,e){for(let t=e;t<n;++t)if(n%t===0)return t;return n}function le(n){let e=n.length;if(e<2)return[];let t=new Array(e-1);t[e-2]=n[e-1];for(let s=e-3;s>=0;--s)t[s]=t[s+1]*n[s+1];return t}function xy(n,e,t,s=!1){let r=new Array;if(e.length===1){let a=e[0]*(s?2:1);for(let i=0;i<a;i++)r[i]=t[n+i]}else{let a=e[0],i=e.slice(1),o=i.reduce((l,u)=>l*u)*(s?2:1);for(let l=0;l<a;l++)r[l]=xy(n+l*o,i,t,s)}return r}function Tn(n,e,t=!1){if(n.length===0)return e[0];let s=n.reduce((r,a)=>r*a)*(t?2:1);if(s===0)return[];if(s!==e.length)throw new Error(`[${n}] does not match the input size ${e.length}${t?" for a complex tensor":""}.`);return xy(0,n,e,t)}function vI(n,e){if(Array.isArray(n))return n;if(e==="float32")return n instanceof Float32Array?n:new Float32Array(n);if(e==="int32")return n instanceof Int32Array?n:new Int32Array(n);if(e==="bool"||e==="string")return Uint8Array.from(new Int32Array(n));throw new Error(`Unknown dtype ${e}`)}function Jg(n,e){let t=Ct(n,e);for(let s=0;s<t.length;s++)t[s]=1;return t}function Ct(n,e){if(e==null||e==="float32"||e==="complex64")return new Float32Array(n);if(e==="int32")return new Int32Array(n);if(e==="bool")return new Uint8Array(n);throw new Error(`Unknown data type ${e}`)}function yy(n,e){let t=n.reduce((s,r)=>s*r,1);if(e==null||e==="float32")return Tn(n,new Float32Array(t));if(e==="int32")return Tn(n,new Int32Array(t));if(e==="bool")return Tn(n,new Uint8Array(t));throw new Error(`Unknown data type ${e}`)}function ms(n){n.forEach(e=>{k(Number.isInteger(e)&&e>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${n}].`)})}function jn(n,e,t){if(e===0)return 0;if(e===1)return n[0];let s=n[n.length-1];for(let r=0;r<n.length-1;++r)s+=t[r]*n[r];return s}function ga(n,e,t){if(e===0)return[];if(e===1)return[n];let s=new Array(e);for(let r=0;r<s.length-1;++r)s[r]=Math.floor(n/t[r]),n-=s[r]*t[r];return s[s.length-1]=n,s}function em(n){return n&&n.then&&typeof n.then=="function"}var Ex="tfjsflags",up=class{constructor(e){this.global=e,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=kI,this.populateURLFlags()}setPlatform(e,t){this.platform!=null&&(z().getBool("IS_TEST")||z().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${e}.`)),this.platformName=e,this.platform=t}registerFlag(e,t,s){if(this.flagRegistry[e]={evaluationFn:t,setHook:s},this.urlFlags[e]!=null){let r=this.urlFlags[e];z().getBool("IS_TEST")||z().getBool("PROD")||console.warn(`Setting feature override from URL ${e}: ${r}.`),this.set(e,r)}}async getAsync(e){return e in this.flags?this.flags[e]:(this.flags[e]=await this.evaluateFlag(e),this.flags[e])}get(e){if(e in this.flags)return this.flags[e];let t=this.evaluateFlag(e);if(em(t))throw new Error(`Flag ${e} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[e]=t,this.flags[e]}getNumber(e){return this.get(e)}getBool(e){return this.get(e)}getString(e){return this.get(e)}getFlags(){return this.flags}get features(){return this.flags}set(e,t){if(this.flagRegistry[e]==null)throw new Error(`Cannot set flag ${e} as it has not been registered.`);this.flags[e]=t,this.flagRegistry[e].setHook!=null&&this.flagRegistry[e].setHook(t)}evaluateFlag(e){if(this.flagRegistry[e]==null)throw new Error(`Cannot evaluate flag '${e}': no evaluation function found.`);return this.flagRegistry[e].evaluationFn()}setFlags(e){this.flags=Object.assign({},e)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let e=this.getQueryParams(this.global.location.search);Ex in e&&e[Ex].split(",").forEach(t=>{let[s,r]=t.split(":");this.urlFlags[s]=SI(s,r)})}};function kI(n){let e={};return n.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(t,...s)=>(II(e,s[0],s[1]),s.join("="))),e}function II(n,e,t){n[decodeURIComponent(e)]=decodeURIComponent(t||"")}function SI(n,e){let t=e.toLowerCase();return t==="true"||t==="false"?t==="true":`${+t}`===t?+t:e}function z(){return wy}var wy=null;function CI(n){wy=n}var Id;function vy(){if(Id==null){let n;if(typeof window<"u")n=window;else if(typeof global<"u")n=global;else if(typeof process<"u")n=process;else if(typeof self<"u")n=self;else throw new Error("Could not find a global object");Id=n}return Id}function $I(){let n=vy();return n._tfGlobals==null&&(n._tfGlobals=new Map),n._tfGlobals}function tm(n,e){let t=$I();if(t.has(n))return t.get(n);{let s=e();return t.set(n,s),t.get(n)}}var Jc="Abs",vi="Acos",ki="Acosh",ma="Add",nm="AddN",sm="All",rm="Any",eh="ArgMax",th="ArgMin",Ii="Asin",Si="Asinh",Ci="Atan",$i="Atanh",Ni="Atan2",nh="AvgPool",am="AvgPoolGrad",sh="AvgPool3D",im="AvgPool3DGrad",rh="BatchMatMul",ah="BatchToSpaceND",om="Bincount",lm="BitwiseAnd",NI="BroadcastTo",ky="BroadcastArgs",Ti="Cast",Ei="Ceil",Ri="ClipByValue",um="Complex",ih="ComplexAbs",oh="Concat",lh="Conv2D",cm="Conv2DBackpropFilter",uh="Conv2DBackpropInput",ch="Conv3D",hm="Conv3DBackpropFilterV2",dm="Conv3DBackpropInputV2",Ai="Cos",Fi="Cosh",pm="Cumprod",hh="Cumsum",fm="CropAndResize",gm="DenseBincount",mm="DepthToSpace",dh="DepthwiseConv2dNative",bm="DepthwiseConv2dNativeBackpropFilter",xm="DepthwiseConv2dNativeBackpropInput",Iy="Diag",ph="Dilation2D",cp="Dilation2DBackpropInput",hp="Dilation2DBackpropFilter",TI="Draw",Di="RealDiv",ym="Einsum",_i="Elu",wm="EluGrad",Oi="Erf",fh="Equal",Mi="Exp",gh="ExpandDims",Li="Expm1",vm="FFT",km="Fill",Im="FlipLeftRight",zi="Floor",Pi="FloorDiv",mh="FusedBatchNorm",bh="GatherV2",Sy="GatherNd",xh="Greater",Bi="GreaterEqual",Wi="Identity",Sm="IFFT",Cm="Imag",Ui="IsFinite",Vi="IsInf",Gi="IsNan",yh="LeakyRelu",wh="Less",vh="LessEqual",Cy="LinSpace",Hi="Log",ji="Log1p",kh="LogicalAnd",Ih="LogicalNot",Sh="LogicalOr";var EI="LogSoftmax";var Ch="LRN",$m="LRNGrad";var $h="Max",Ki="Maximum",Nh="MaxPool",Nm="MaxPoolGrad",Th="MaxPool3D",Tm="MaxPool3DGrad",$y="MaxPoolWithArgmax",Eh="Mean",Rh="Min",qi="Minimum",Ah="MirrorPad",Xi="Mod",Ny="Multinomial",Yi="Multiply",Fh="Neg",Dh="NotEqual",Em="NonMaxSuppressionV3",Rm="NonMaxSuppressionV4",Am="NonMaxSuppressionV5",_h="OnesLike",Oh="OneHot",Mh="Pack",Lh="PadV2";var Zi="Pow",zh="Prelu",Ph="Prod",Ty="RaggedGather",Ey="RaggedRange",Ry="RaggedTensorToTensor",Fm="Range",Dm="Real",Qi="Reciprocal",Ji="Relu",Bh="Reshape",Wh="ResizeNearestNeighbor",_m="ResizeNearestNeighborGrad",Uh="ResizeBilinear",Om="ResizeBilinearGrad",eo="Relu6",Vh="Reverse",to="Round",no="Rsqrt",Ay="ScatterNd",Fy="TensorScatterUpdate",Dy="SearchSorted",Gh="Select",so="Selu",Hh="Slice",ro="Sin",ao="Sinh",io="Sign",oo="Sigmoid",lo="Softplus",uo="Sqrt",jh="Sum",Kh="SpaceToBatchND",qh="SplitV",Xh="Softmax",_y="SparseFillEmptyRows",Oy="SparseReshape",My="SparseSegmentMean",Ly="SparseSegmentSum",zy="SparseToDense",co="SquaredDifference",Mm="Square",Lm="StaticRegexReplace",zm="StridedSlice",Py="StringNGrams",By="StringSplit",Wy="StringToHashBucketFast",ho="Sub",po="Tan",fo="Tanh",go="Tile",Pm="TopK",Bm="Transform",Kr="Transpose",Wm="Unique",Yh="Unpack",Zh="UnsortedSegmentSum";var Qh="ZerosLike",mo="Step",dp="FromPixels",Um="RotateWithOffset",ol="_FusedMatMul",ll="FusedConv2D",Uy="FusedDepthwiseConv2D";function tn(...n){z().getBool("IS_TEST")||z().getBool("PROD")||console.warn(...n)}function RI(...n){z().getBool("IS_TEST")||z().getBool("PROD")||console.log(...n)}var ul=tm("kernelRegistry",()=>new Map),pp=tm("gradRegistry",()=>new Map);function fp(n,e){let t=Vy(n,e);return ul.get(t)}function Rx(n){return pp.get(n)}function Ax(n){let e=ul.entries(),t=[];for(;;){let{done:s,value:r}=e.next();if(s)break;let[a,i]=r,[o]=a.split("_");o===n&&t.push(i)}return t}function ln(n){let{kernelName:e,backendName:t}=n,s=Vy(e,t);ul.has(s)&&tn(`The kernel '${e}' for backend '${t}' is already registered`),ul.set(s,n)}function AI(n){let{kernelName:e}=n;pp.has(e)&&z().getBool("DEBUG")&&tn(`Overriding the gradient for '${e}'`),pp.set(e,n)}function Vy(n,e){return`${e}_${n}`}function Gy(n){return n instanceof Float32Array||n instanceof Int32Array||n instanceof Uint8Array||n instanceof Uint8ClampedArray}var $r=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function FI(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}function DI(n){if(n.__esModule)return n;var e=n.default;if(typeof e=="function"){var t=function s(){return this instanceof s?Reflect.construct(e,arguments,this.constructor):e.apply(this,arguments)};t.prototype=e.prototype}else t={};return Object.defineProperty(t,"__esModule",{value:!0}),Object.keys(n).forEach(function(s){var r=Object.getOwnPropertyDescriptor(n,s);Object.defineProperty(t,s,r.get?r:{enumerable:!0,get:function(){return n[s]}})}),t}var Hy=je,pn=null;try{pn=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function je(n,e,t){this.low=n|0,this.high=e|0,this.unsigned=!!t}je.prototype.__isLong__;Object.defineProperty(je.prototype,"__isLong__",{value:!0});function Jt(n){return(n&&n.__isLong__)===!0}je.isLong=Jt;var Fx={},Dx={};function Nr(n,e){var t,s,r;return e?(n>>>=0,(r=0<=n&&n<256)&&(s=Dx[n],s)?s:(t=Ke(n,(n|0)<0?-1:0,!0),r&&(Dx[n]=t),t)):(n|=0,(r=-128<=n&&n<128)&&(s=Fx[n],s)?s:(t=Ke(n,n<0?-1:0,!1),r&&(Fx[n]=t),t))}je.fromInt=Nr;function fn(n,e){if(isNaN(n))return e?rr:gn;if(e){if(n<0)return rr;if(n>=jy)return Xy}else{if(n<=-Ox)return qt;if(n+1>=Ox)return qy}return n<0?fn(-n,e).neg():Ke(n%Qr|0,n/Qr|0,e)}je.fromNumber=fn;function Ke(n,e,t){return new je(n,e,t)}je.fromBits=Ke;var cl=Math.pow;function Vm(n,e,t){if(n.length===0)throw Error("empty string");if(n==="NaN"||n==="Infinity"||n==="+Infinity"||n==="-Infinity")return gn;if(typeof e=="number"?(t=e,e=!1):e=!!e,t=t||10,t<2||36<t)throw RangeError("radix");var s;if((s=n.indexOf("-"))>0)throw Error("interior hyphen");if(s===0)return Vm(n.substring(1),e,t).neg();for(var r=fn(cl(t,8)),a=gn,i=0;i<n.length;i+=8){var o=Math.min(8,n.length-i),l=parseInt(n.substring(i,i+o),t);if(o<8){var u=fn(cl(t,o));a=a.mul(u).add(fn(l))}else a=a.mul(r),a=a.add(fn(l))}return a.unsigned=e,a}je.fromString=Vm;function On(n,e){return typeof n=="number"?fn(n,e):typeof n=="string"?Vm(n,e):Ke(n.low,n.high,typeof e=="boolean"?e:n.unsigned)}je.fromValue=On;var _x=65536,_I=1<<24,Qr=_x*_x,jy=Qr*Qr,Ox=jy/2,Mx=Nr(_I),gn=Nr(0);je.ZERO=gn;var rr=Nr(0,!0);je.UZERO=rr;var Hr=Nr(1);je.ONE=Hr;var Ky=Nr(1,!0);je.UONE=Ky;var gp=Nr(-1);je.NEG_ONE=gp;var qy=Ke(-1,2147483647,!1);je.MAX_VALUE=qy;var Xy=Ke(-1,-1,!0);je.MAX_UNSIGNED_VALUE=Xy;var qt=Ke(0,-2147483648,!1);je.MIN_VALUE=qt;var te=je.prototype;te.toInt=function(){return this.unsigned?this.low>>>0:this.low};te.toNumber=function(){return this.unsigned?(this.high>>>0)*Qr+(this.low>>>0):this.high*Qr+(this.low>>>0)};te.toString=function(n){if(n=n||10,n<2||36<n)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(qt)){var e=fn(n),t=this.div(e),s=t.mul(e).sub(this);return t.toString(n)+s.toInt().toString(n)}else return"-"+this.neg().toString(n);for(var r=fn(cl(n,6),this.unsigned),a=this,i="";;){var o=a.div(r),l=a.sub(o.mul(r)).toInt()>>>0,u=l.toString(n);if(a=o,a.isZero())return u+i;for(;u.length<6;)u="0"+u;i=""+u+i}};te.getHighBits=function(){return this.high};te.getHighBitsUnsigned=function(){return this.high>>>0};te.getLowBits=function(){return this.low};te.getLowBitsUnsigned=function(){return this.low>>>0};te.getNumBitsAbs=function(){if(this.isNegative())return this.eq(qt)?64:this.neg().getNumBitsAbs();for(var n=this.high!=0?this.high:this.low,e=31;e>0&&!(n&1<<e);e--);return this.high!=0?e+33:e+1};te.isZero=function(){return this.high===0&&this.low===0};te.eqz=te.isZero;te.isNegative=function(){return!this.unsigned&&this.high<0};te.isPositive=function(){return this.unsigned||this.high>=0};te.isOdd=function(){return(this.low&1)===1};te.isEven=function(){return(this.low&1)===0};te.equals=function(n){return Jt(n)||(n=On(n)),this.unsigned!==n.unsigned&&this.high>>>31===1&&n.high>>>31===1?!1:this.high===n.high&&this.low===n.low};te.eq=te.equals;te.notEquals=function(n){return!this.eq(n)};te.neq=te.notEquals;te.ne=te.notEquals;te.lessThan=function(n){return this.comp(n)<0};te.lt=te.lessThan;te.lessThanOrEqual=function(n){return this.comp(n)<=0};te.lte=te.lessThanOrEqual;te.le=te.lessThanOrEqual;te.greaterThan=function(n){return this.comp(n)>0};te.gt=te.greaterThan;te.greaterThanOrEqual=function(n){return this.comp(n)>=0};te.gte=te.greaterThanOrEqual;te.ge=te.greaterThanOrEqual;te.compare=function(n){if(Jt(n)||(n=On(n)),this.eq(n))return 0;var e=this.isNegative(),t=n.isNegative();return e&&!t?-1:!e&&t?1:this.unsigned?n.high>>>0>this.high>>>0||n.high===this.high&&n.low>>>0>this.low>>>0?-1:1:this.sub(n).isNegative()?-1:1};te.comp=te.compare;te.negate=function(){return!this.unsigned&&this.eq(qt)?qt:this.not().add(Hr)};te.neg=te.negate;te.add=function(n){Jt(n)||(n=On(n));var e=this.high>>>16,t=this.high&65535,s=this.low>>>16,r=this.low&65535,a=n.high>>>16,i=n.high&65535,o=n.low>>>16,l=n.low&65535,u=0,c=0,h=0,d=0;return d+=r+l,h+=d>>>16,d&=65535,h+=s+o,c+=h>>>16,h&=65535,c+=t+i,u+=c>>>16,c&=65535,u+=e+a,u&=65535,Ke(h<<16|d,u<<16|c,this.unsigned)};te.subtract=function(n){return Jt(n)||(n=On(n)),this.add(n.neg())};te.sub=te.subtract;te.multiply=function(n){if(this.isZero())return gn;if(Jt(n)||(n=On(n)),pn){var e=pn.mul(this.low,this.high,n.low,n.high);return Ke(e,pn.get_high(),this.unsigned)}if(n.isZero())return gn;if(this.eq(qt))return n.isOdd()?qt:gn;if(n.eq(qt))return this.isOdd()?qt:gn;if(this.isNegative())return n.isNegative()?this.neg().mul(n.neg()):this.neg().mul(n).neg();if(n.isNegative())return this.mul(n.neg()).neg();if(this.lt(Mx)&&n.lt(Mx))return fn(this.toNumber()*n.toNumber(),this.unsigned);var t=this.high>>>16,s=this.high&65535,r=this.low>>>16,a=this.low&65535,i=n.high>>>16,o=n.high&65535,l=n.low>>>16,u=n.low&65535,c=0,h=0,d=0,p=0;return p+=a*u,d+=p>>>16,p&=65535,d+=r*u,h+=d>>>16,d&=65535,d+=a*l,h+=d>>>16,d&=65535,h+=s*u,c+=h>>>16,h&=65535,h+=r*l,c+=h>>>16,h&=65535,h+=a*o,c+=h>>>16,h&=65535,c+=t*u+s*l+r*o+a*i,c&=65535,Ke(d<<16|p,c<<16|h,this.unsigned)};te.mul=te.multiply;te.divide=function(n){if(Jt(n)||(n=On(n)),n.isZero())throw Error("division by zero");if(pn){if(!this.unsigned&&this.high===-2147483648&&n.low===-1&&n.high===-1)return this;var e=(this.unsigned?pn.div_u:pn.div_s)(this.low,this.high,n.low,n.high);return Ke(e,pn.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?rr:gn;var t,s,r;if(this.unsigned){if(n.unsigned||(n=n.toUnsigned()),n.gt(this))return rr;if(n.gt(this.shru(1)))return Ky;r=rr}else{if(this.eq(qt)){if(n.eq(Hr)||n.eq(gp))return qt;if(n.eq(qt))return Hr;var a=this.shr(1);return t=a.div(n).shl(1),t.eq(gn)?n.isNegative()?Hr:gp:(s=this.sub(n.mul(t)),r=t.add(s.div(n)),r)}else if(n.eq(qt))return this.unsigned?rr:gn;if(this.isNegative())return n.isNegative()?this.neg().div(n.neg()):this.neg().div(n).neg();if(n.isNegative())return this.div(n.neg()).neg();r=gn}for(s=this;s.gte(n);){t=Math.max(1,Math.floor(s.toNumber()/n.toNumber()));for(var i=Math.ceil(Math.log(t)/Math.LN2),o=i<=48?1:cl(2,i-48),l=fn(t),u=l.mul(n);u.isNegative()||u.gt(s);)t-=o,l=fn(t,this.unsigned),u=l.mul(n);l.isZero()&&(l=Hr),r=r.add(l),s=s.sub(u)}return r};te.div=te.divide;te.modulo=function(n){if(Jt(n)||(n=On(n)),pn){var e=(this.unsigned?pn.rem_u:pn.rem_s)(this.low,this.high,n.low,n.high);return Ke(e,pn.get_high(),this.unsigned)}return this.sub(this.div(n).mul(n))};te.mod=te.modulo;te.rem=te.modulo;te.not=function(){return Ke(~this.low,~this.high,this.unsigned)};te.and=function(n){return Jt(n)||(n=On(n)),Ke(this.low&n.low,this.high&n.high,this.unsigned)};te.or=function(n){return Jt(n)||(n=On(n)),Ke(this.low|n.low,this.high|n.high,this.unsigned)};te.xor=function(n){return Jt(n)||(n=On(n)),Ke(this.low^n.low,this.high^n.high,this.unsigned)};te.shiftLeft=function(n){return Jt(n)&&(n=n.toInt()),(n&=63)===0?this:n<32?Ke(this.low<<n,this.high<<n|this.low>>>32-n,this.unsigned):Ke(0,this.low<<n-32,this.unsigned)};te.shl=te.shiftLeft;te.shiftRight=function(n){return Jt(n)&&(n=n.toInt()),(n&=63)===0?this:n<32?Ke(this.low>>>n|this.high<<32-n,this.high>>n,this.unsigned):Ke(this.high>>n-32,this.high>=0?0:-1,this.unsigned)};te.shr=te.shiftRight;te.shiftRightUnsigned=function(n){if(Jt(n)&&(n=n.toInt()),n&=63,n===0)return this;var e=this.high;if(n<32){var t=this.low;return Ke(t>>>n|e<<32-n,e>>>n,this.unsigned)}else return n===32?Ke(e,0,this.unsigned):Ke(e>>>n-32,0,this.unsigned)};te.shru=te.shiftRightUnsigned;te.shr_u=te.shiftRightUnsigned;te.toSigned=function(){return this.unsigned?Ke(this.low,this.high,!1):this};te.toUnsigned=function(){return this.unsigned?this:Ke(this.low,this.high,!0)};te.toBytes=function(n){return n?this.toBytesLE():this.toBytesBE()};te.toBytesLE=function(){var n=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,n&255,n>>>8&255,n>>>16&255,n>>>24]};te.toBytesBE=function(){var n=this.high,e=this.low;return[n>>>24,n>>>16&255,n>>>8&255,n&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};je.fromBytes=function(n,e,t){return t?je.fromBytesLE(n,e):je.fromBytesBE(n,e)};je.fromBytesLE=function(n,e){return new je(n[0]|n[1]<<8|n[2]<<16|n[3]<<24,n[4]|n[5]<<8|n[6]<<16|n[7]<<24,e)};je.fromBytesBE=function(n,e){return new je(n[4]<<24|n[5]<<16|n[6]<<8|n[7],n[0]<<24|n[1]<<16|n[2]<<8|n[3],e)};var Yy=FI(Hy),OI=dI({__proto__:null,default:Yy},[Hy]);var er=Yy||OI;function Jh(n){return er.fromString(n,!0,16)}var Zy=Jh("c3a5c85c97cb3127"),Js=Jh("b492b66fbe98f273"),Rt=Jh("9ae16a3b2f90404f");function mp(n){return n.xor(n.shru(47))}function Qy(n,e,t){let s=n.slice(e,e+t);return er.fromBytes(Array.from(s),!0,!0)}function Pe(n,e){return Qy(n,e,8)}function Lx(n,e){return Qy(n,e,4)}function gt(n,e){return e===0?n:n.shru(e).or(n.shl(64-e))}function $s(n,e,t=Jh("9ddfea08eb382d69")){let s=n.xor(e).mul(t);s=s.xor(s.shru(47));let r=e.xor(s).mul(t);return r=r.xor(r.shru(47)),r=r.mul(t),r}function MI(n,e,t,s,r,a){r=r.add(n),a=gt(a.add(r).add(s),21);let i=r;return r=r.add(e),r=r.add(t),a=a.add(gt(r,44)),[r.add(s),a.add(i)]}function Wo(n,e,t,s){return MI(Pe(n,e),Pe(n,e+8),Pe(n,e+16),Pe(n,e+24),t,s)}function LI(n,e=n.length){if(e>=8){let t=Rt.add(e*2),s=Pe(n,0).add(Rt),r=Pe(n,e-8),a=gt(r,37).mul(t).add(s),i=gt(s,25).add(r).mul(t);return $s(a,i,t)}if(e>=4){let t=Rt.add(e*2),s=Lx(n,0);return $s(s.shl(3).add(e),Lx(n,e-4),t)}if(e>0){let t=n[0],s=n[e>>1],r=n[e-1],a=t+(s<<8),i=e+(r<<2);return mp(Rt.mul(a).xor(Zy.mul(i))).mul(Rt)}return Rt}function zI(n,e=n.length){let t=Rt.add(e*2),s=Pe(n,0).mul(Js),r=Pe(n,8),a=Pe(n,e-8).mul(t),i=Pe(n,e-16).mul(Rt);return $s(gt(s.add(r),43).add(gt(a,30)).add(i),s.add(gt(r.add(Rt),18)).add(a),t)}function PI(n,e=n.length){let t=Rt.add(e*2),s=Pe(n,0).mul(Rt),r=Pe(n,8),a=Pe(n,e-8).mul(t),i=Pe(n,e-16).mul(Rt),o=gt(s.add(r),43).add(gt(a,30)).add(i),l=$s(o,s.add(gt(r.add(Rt),18)).add(a),t),u=Pe(n,16).mul(t),c=Pe(n,24),h=o.add(Pe(n,e-32)).mul(t),d=l.add(Pe(n,e-24)).mul(t);return $s(gt(u.add(c),43).add(gt(h,30)).add(d),u.add(gt(c.add(s),18)).add(h),t)}function BI(n,e=n.length){let t=er.fromNumber(81,!0);if(e<=32)return e<=16?LI(n,e):zI(n,e);if(e<=64)return PI(n,e);let s=t,r=t.mul(Js).add(113),a=mp(r.mul(Rt).add(113)).mul(Rt),i=[er.UZERO,er.UZERO],o=[er.UZERO,er.UZERO];s=s.mul(Rt).add(Pe(n,0));let l=0,u=(e-1>>6)*64,c=u+(e-1&63)-63;do s=gt(s.add(r).add(i[0]).add(Pe(n,l+8)),37).mul(Js),r=gt(r.add(i[1]).add(Pe(n,l+48)),42).mul(Js),s=s.xor(o[1]),r=r.add(i[0]).add(Pe(n,l+40)),a=gt(a.add(o[0]),33).mul(Js),i=Wo(n,l,i[1].mul(Js),s.add(o[0])),o=Wo(n,l+32,a.add(o[1]),r.add(Pe(n,l+16))),[a,s]=[s,a],l+=64;while(l!==u);let h=Js.add(a.and(255).shl(1));return l=c,o[0]=o[0].add(e-1&63),i[0]=i[0].add(o[0]),o[0]=o[0].add(i[0]),s=gt(s.add(r).add(i[0]).add(Pe(n,l+8)),37).mul(h),r=gt(r.add(i[1]).add(Pe(n,l+48)),42).mul(h),s=s.xor(o[1].mul(9)),r=r.add(i[0].mul(9).add(Pe(n,l+40))),a=gt(a.add(o[0]),33).mul(h),i=Wo(n,l,i[1].mul(h),s.add(o[0])),o=Wo(n,l+32,a.add(o[1]),r.add(Pe(n,l+16))),[a,s]=[s,a],$s($s(i[0],o[0],h).add(mp(r).mul(Zy)).add(a),$s(i[1],o[1],h).add(s),h)}function Vs(n,e){return e==="string"?Ns(n):Tr([n],e)}function WI(n,e){return n instanceof Float32Array&&e==="float32"||n instanceof Int32Array&&e==="int32"||n instanceof Uint8Array&&e==="bool"}function Tr(n,e){if(e==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(n)&&(n=hr(n)),z().getBool("DEBUG")&&bI(n,e),WI(n,e))return n;if(e==null||e==="float32"||e==="complex64")return new Float32Array(n);if(e==="int32")return new Int32Array(n);if(e==="bool"){let t=new Uint8Array(n.length);for(let s=0;s<t.length;++s)Math.round(n[s])!==0&&(t[s]=1);return t}else throw new Error(`Unknown data type ${e}`)}function It(){return z().platform.now()}function Ns(n,e="utf-8"){return e=e||"utf-8",z().platform.encode(n,e)}function As(n,e="utf-8"){return e=e||"utf-8",z().platform.decode(n,e)}function an(n){return z().platform.isTypedArray!=null?z().platform.isTypedArray(n):Gy(n)}function hr(n,e=[],t=!1){if(e==null&&(e=[]),typeof n=="boolean"||typeof n=="number"||typeof n=="string"||em(n)||n==null||an(n)&&t)e.push(n);else if(Array.isArray(n)||an(n))for(let s=0;s<n.length;++s)hr(n[s],e,t);else{let s=-1;for(let r of Object.keys(n))/^([1-9]+[0-9]*|0)$/.test(r)&&(s=Math.max(s,Number(r)));for(let r=0;r<=s;r++)hr(n[r],e,t)}return e}var bp=class{constructor(e,t){this.backendTimer=e,this.logger=t,t==null&&(this.logger=new xp)}profileKernel(e,t,s){let r,a=()=>{r=s()},i,o=It();if(this.backendTimer.timerAvailable())i=this.backendTimer.time(a);else{a();for(let l of r)l.dataSync();i=Promise.resolve({kernelMs:It()-o})}if(z().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let l=0;l<r.length;l++){let u=r[l];u.data().then(c=>{UI(c,u.dtype,e)})}return{kernelName:e,outputs:r,inputs:t,timeMs:i.then(l=>l.kernelMs),extraInfo:i.then(l=>l.getExtraProfileInfo!=null?l.getExtraProfileInfo():"")}}logKernelProfile(e){let{kernelName:t,outputs:s,timeMs:r,inputs:a,extraInfo:i}=e;s.forEach(o=>{Promise.all([o.data(),r,i]).then(l=>{this.logger.logKernelProfile(t,o,l[0],l[1],a,l[2])})})}};function UI(n,e,t){if(e!=="float32")return!1;for(let s=0;s<n.length;s++){let r=n[s];if(isNaN(r)||!isFinite(r))return console.warn(`Found ${r} in the result of '${t}'`),!0}return!1}var xp=class{logKernelProfile(e,t,s,r,a,i){let o=typeof r=="number"?jr(`${r}ms`,9):r.error,l=jr(e,25),u=t.rank,c=t.size,h=jr(t.shape.toString(),14),d="";for(let p in a){let f=a[p];if(f!=null){let g=f.shape||t.shape,b=g.length;d+=`${p}: ${b}D ${b>0?g:""} `}}console.log(`%c${l}	%c${o}	%c${u}D ${h}	%c${c}	%c${d}	%c${i}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function VI(n,e,t){let s={},r={};for(let l=0;l<e.length;l++)s[e[l].id]=!0;for(let l=0;l<n.length;l++){let u=n[l],c=u.inputs;for(let h in c){let d=c[h],p=!1;for(let f=0;f<e.length;f++)if(s[d.id]){u.outputs.forEach(g=>s[g.id]=!0),p=!0,r[u.id]=!0;break}if(p)break}}let a={};a[t.id]=!0;let i={};for(let l=n.length-1;l>=0;l--){let u=n[l],c=u.inputs;for(let h=0;h<u.outputs.length;h++)if(a[u.outputs[h].id]){for(let d in c)a[c[d].id]=!0,i[u.id]=!0;break}}let o=[];for(let l=0;l<n.length;l++){let u=n[l];if(r[u.id]&&i[u.id]){let c={};for(let d in u.inputs){let p=u.inputs[d];s[p.id]&&(c[d]=p)}let h=Object.assign({},u);h.inputs=c,h.outputs=u.outputs,o.push(h)}}return o}function GI(n,e,t,s){for(let r=e.length-1;r>=0;r--){let a=e[r],i=[];if(a.outputs.forEach(l=>{let u=n[l.id];u!=null?i.push(u):i.push(null)}),a.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${a.kernelName}.`);let o=a.gradient(i);for(let l in a.inputs){if(!(l in o))throw new Error(`Cannot backprop through input ${l}. Available gradients found: ${Object.keys(o)}.`);let u=t(()=>o[l]());if(u.dtype!=="float32")throw new Error(`Error in gradient for op ${a.kernelName}. The gradient of input ${l} must have 'float32' dtype, but has '${u.dtype}'`);let c=a.inputs[l];if(!Ae(u.shape,c.shape))throw new Error(`Error in gradient for op ${a.kernelName}. The gradient of input '${l}' has shape '${u.shape}', which does not match the shape of the input '${c.shape}'`);if(n[c.id]==null)n[c.id]=u;else{let h=n[c.id];n[c.id]=s(h,u),h.dispose()}}}}var zx=20,Ta=3,Sd=7;function HI(n,e,t,s){let r=le(e),a=jI(n,e,t,r),i=e.length,o=sl(n,e,t,r,a),l=["Tensor"];return s&&(l.push(`  dtype: ${t}`),l.push(`  rank: ${i}`),l.push(`  shape: [${e}]`),l.push("  values:")),l.push(o.map(u=>"    "+u).join(`
`)),l.join(`
`)}function jI(n,e,t,s){let r=V(e),a=s[s.length-1],i=new Array(a).fill(0),o=e.length,l=t==="complex64"?Ma(n):n;if(o>1)for(let u=0;u<r/a;u++){let c=u*a;for(let h=0;h<a;h++)i[h]=Math.max(i[h],Oa(l[c+h],0,t).length)}return i}function Oa(n,e,t){let s;return Array.isArray(n)?s=`${parseFloat(n[0].toFixed(Sd))} + ${parseFloat(n[1].toFixed(Sd))}j`:wi(n)?s=`'${n}'`:t==="bool"?s=Jy(n):s=parseFloat(n.toFixed(Sd)).toString(),jr(s,e)}function Jy(n){return n===0?"false":"true"}function sl(n,e,t,s,r,a=!0){let i=t==="complex64"?2:1,o=e[0],l=e.length;if(l===0){if(t==="complex64"){let g=Ma(n);return[Oa(g[0],0,t)]}return t==="bool"?[Jy(n[0])]:[n[0].toString()]}if(l===1){if(o>zx){let g=Ta*i,b=Array.from(n.slice(0,g)),m=Array.from(n.slice((o-Ta)*i,o*i));return t==="complex64"&&(b=Ma(b),m=Ma(m)),["["+b.map((x,y)=>Oa(x,r[y],t)).join(", ")+", ..., "+m.map((x,y)=>Oa(x,r[o-Ta+y],t)).join(", ")+"]"]}return["["+(t==="complex64"?Ma(n):Array.from(n)).map((g,b)=>Oa(g,r[b],t)).join(", ")+"]"]}let u=e.slice(1),c=s.slice(1),h=s[0]*i,d=[];if(o>zx){for(let g=0;g<Ta;g++){let b=g*h,m=b+h;d.push(...sl(n.slice(b,m),u,t,c,r,!1))}d.push("...");for(let g=o-Ta;g<o;g++){let b=g*h,m=b+h;d.push(...sl(n.slice(b,m),u,t,c,r,g===o-1))}}else for(let g=0;g<o;g++){let b=g*h,m=b+h;d.push(...sl(n.slice(b,m),u,t,c,r,g===o-1))}let p=l===2?",":"";d[0]="["+(o>0?d[0]+p:"");for(let g=1;g<d.length-1;g++)d[g]=" "+d[g]+p;let f=`,
`;for(let g=2;g<l;g++)f+=`
`;return d[d.length-1]=" "+d[d.length-1]+"]"+(a?"":f),d}function Ma(n){let e=[];for(let t=0;t<n.length;t+=2)e.push([n[t],n[t+1]]);return e}var ct=class{constructor(e,t,s){if(this.dtype=t,this.shape=e.slice(),this.size=V(e),s!=null){let r=s.length;k(r===this.size,()=>`Length of values '${r}' does not match the size inferred by the shape '${this.size}'.`)}if(t==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=s||et(t,this.size),this.strides=le(e)}set(e,...t){t.length===0&&(t=[0]),k(t.length===this.rank,()=>`The number of provided coordinates (${t.length}) must match the rank (${this.rank})`);let s=this.locToIndex(t);this.values[s]=e}get(...e){e.length===0&&(e=[0]);let t=0;for(let r of e){if(r<0||r>=this.shape[t]){let a=`Requested out of range element at ${e}.   Buffer shape=${this.shape}`;throw new Error(a)}t++}let s=e[e.length-1];for(let r=0;r<e.length-1;++r)s+=this.strides[r]*e[r];return this.values[s]}locToIndex(e){if(this.rank===0)return 0;if(this.rank===1)return e[0];let t=e[e.length-1];for(let s=0;s<e.length-1;++s)t+=this.strides[s]*e[s];return t}indexToLoc(e){if(this.rank===0)return[];if(this.rank===1)return[e];let t=new Array(this.shape.length);for(let s=0;s<t.length-1;++s)t[s]=Math.floor(e/this.strides[s]),e-=t[s]*this.strides[s];return t[t.length-1]=e,t}get rank(){return this.shape.length}toTensor(){return Cn().makeTensor(this.values,this.shape,this.dtype)}},Cn=null,Vr=null;function KI(n){Cn=n}function qI(n){Vr=n}var Ge=class{constructor(e,t,s,r){this.kept=!1,this.isDisposedInternal=!1,this.shape=e.slice(),this.dtype=t||"float32",this.size=V(e),this.strides=le(e),this.dataId=s,this.id=r,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let e=await this.data();return Vr.buffer(this.shape,this.dtype,e)}bufferSync(){return Vr.buffer(this.shape,this.dtype,this.dataSync())}async array(){let e=await this.data();return Tn(this.shape,e,this.dtype==="complex64")}arraySync(){return Tn(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let e=Cn().read(this.dataId);if(this.dtype==="string"){let t=await e;try{return t.map(s=>As(s))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return e}dataToGPU(e){return this.throwIfDisposed(),Cn().readToGPU(this.dataId,e)}dataSync(){this.throwIfDisposed();let e=Cn().readSync(this.dataId);if(this.dtype==="string")try{return e.map(t=>As(t))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return e}async bytes(){this.throwIfDisposed();let e=await Cn().read(this.dataId);return this.dtype==="string"?e:new Uint8Array(e.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),Cn().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(e=!1){return Vr.print(this,e)}clone(){return this.throwIfDisposed(),Vr.clone(this)}toString(e=!1){let t=this.dataSync();return HI(t,this.shape,this.dtype,e)}cast(e){return this.throwIfDisposed(),Vr.cast(this,e)}variable(e=!0,t,s){return this.throwIfDisposed(),Cn().makeVariable(this,e,t,s)}};Object.defineProperty(Ge,Symbol.hasInstance,{value:n=>!!n&&n.data!=null&&n.dataSync!=null&&n.throwIfDisposed!=null});function W(){return tm("Tensor",()=>Ge)}W();var Jr=class extends Ge{constructor(e,t,s,r){super(e.shape,e.dtype,e.dataId,r),this.trainable=t,this.name=s}assign(e){if(e.dtype!==this.dtype)throw new Error(`dtype of the new value (${e.dtype}) and previous value (${this.dtype}) must match`);if(!Ae(e.shape,this.shape))throw new Error(`shape of the new value (${e.shape}) and previous value (${this.shape}) must match`);Cn().disposeTensor(this),this.dataId=e.dataId,Cn().incRef(this,null)}dispose(){Cn().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(Jr,Symbol.hasInstance,{value:n=>n instanceof Ge&&n.assign!=null&&n.assign instanceof Function});var Px;(function(n){n.R0="R0",n.R1="R1",n.R2="R2",n.R3="R3",n.R4="R4",n.R5="R5",n.R6="R6"})(Px||(Px={}));var yp;(function(n){n.float32="float32",n.int32="int32",n.bool="int32",n.complex64="complex64"})(yp||(yp={}));var wp;(function(n){n.float32="float32",n.int32="int32",n.bool="bool",n.complex64="complex64"})(wp||(wp={}));var vp;(function(n){n.float32="float32",n.int32="float32",n.bool="float32",n.complex64="complex64"})(vp||(vp={}));var kp;(function(n){n.float32="complex64",n.int32="complex64",n.bool="complex64",n.complex64="complex64"})(kp||(kp={}));var XI={float32:vp,int32:yp,bool:wp,complex64:kp};function Yt(n,e){if(n==="string"||e==="string"){if(n==="string"&&e==="string")return"string";throw new Error(`Can not upcast ${n} with ${e}`)}return XI[n][e]}function Gm(n){return Yt(n,"int32")}function e1(n){return n!=null&&typeof n=="object"&&"texture"in n&&n.texture instanceof WebGLTexture}function t1(n){return typeof GPUBuffer<"u"&&n!=null&&typeof n=="object"&&"buffer"in n&&n.buffer instanceof GPUBuffer}function st(n,e){if(n.dtype===e.dtype)return[n,e];let t=Yt(n.dtype,e.dtype);return[n.cast(t),e.cast(t)]}function Hm(n,e){return e.some(t=>t.id===n.id)}function Fs(n){let e=[];return n1(n,e,new Set),e}function n1(n,e,t){if(n==null)return;if(n instanceof Ge){e.push(n);return}if(!YI(n))return;let s=n;for(let r in s){let a=s[r];t.has(a)||(t.add(a),n1(a,e,t))}}function YI(n){return Array.isArray(n)||typeof n=="object"}function Cd(n){return n.kernelName!=null}var hl=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(e=>e.name)))}}}dispose(){for(let e in this.registeredVariables)this.registeredVariables[e].dispose()}},Ha=class n{constructor(e){this.ENV=e,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new hl}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let e=this.getSortedBackends();for(let t=0;t<e.length;t++){let s=e[t];if(await this.initializeBackend(s).success){await this.setBackend(s);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:e,asyncInit:t}=this.initializeBackendsAndReturnBest();if(t)throw new Error(`The highest priority backend '${e}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(e)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(e){if(!(e in this.registry))if(e in this.registryFactory){let{asyncInit:t}=this.initializeBackend(e);if(t)return null}else return null;return this.registry[e]}findBackendFactory(e){return e in this.registryFactory?this.registryFactory[e].factory:null}registerBackend(e,t,s=1){return e in this.registryFactory?(tn(`${e} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[e]={factory:t,priority:s},!0)}async setBackend(e){if(this.registryFactory[e]==null)throw new Error(`Backend name '${e}' not found in registry`);if(this.backendName=e,this.registry[e]==null){this.backendInstance=null;let{success:t,asyncInit:s}=this.initializeBackend(e);if(!(s?await t:t))return!1}return this.backendInstance=this.registry[e],this.setupRegisteredKernels(),this.profiler=new bp(this.backendInstance),!0}setupRegisteredKernels(){Ax(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(e){Ax(e).forEach(t=>{t.disposeFunc!=null&&t.disposeFunc(this.registry[e])})}initializeBackend(e){let t=this.registryFactory[e];if(t==null)throw new Error(`Cannot initialize backend ${e}, no registration found.`);try{let s=t.factory();if(s&&!(s instanceof Ga)&&typeof s.then=="function"){let r=++this.pendingBackendInitId,a=s.then(i=>r<this.pendingBackendInitId?!1:(this.registry[e]=i,this.pendingBackendInit=null,!0)).catch(i=>(r<this.pendingBackendInitId||(this.pendingBackendInit=null,tn(`Initialization of backend ${e} failed`),tn(i.stack||i.message)),!1));return this.pendingBackendInit=a,{success:a,asyncInit:!0}}else return this.registry[e]=s,{success:!0,asyncInit:!1}}catch(s){return tn(`Initialization of backend ${e} failed`),tn(s.stack||s.message),{success:!1,asyncInit:!1}}}removeBackend(e){if(!(e in this.registryFactory))throw new Error(`${e} backend not found in registry`);this.backendName===e&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,e in this.registry&&(this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e]),delete this.registryFactory[e],this.backendName===e&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((e,t)=>this.registryFactory[t].priority-this.registryFactory[e].priority)}initializeBackendsAndReturnBest(){let e=this.getSortedBackends();for(let t=0;t<e.length;t++){let s=e[t],{success:r,asyncInit:a}=this.initializeBackend(s);if(a||r)return{name:s,asyncInit:a}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(e,t){let s=this.state.tensorInfo.get(t),r=s.backend,a=this.readSync(t),i=r.refCount(t);r.disposeData(t,!0),s.backend=e,e.move(t,a,s.shape,s.dtype,i),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(e,t){let s=null;if(t==null){if(typeof e!="function")throw new Error("Please provide a function to tidy()");t=e}else{if(typeof e!="string"&&!(e instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof t!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");s=e}let r;return this.scopedRun(()=>this.startScope(s),()=>this.endScope(r),()=>(r=t(),r instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),r))}scopedRun(e,t,s){e();try{let r=s();return t(),r}catch(r){throw t(),r}}nextTensorId(){return n.nextTensorId++}nextVariableId(){return n.nextVariableId++}clone(e){let t=R.runKernel(Wi,{x:e}),s={x:e},r=i=>({x:()=>{let o="float32",l={x:i},u={dtype:o};return R.runKernel(Ti,l,u)}}),a=[];return this.addTapeNode(this.state.activeScope.name,s,[t],r,a,{}),t}runKernel(e,t,s){if(this.backendName==null&&this.backend,fp(e,this.backendName)==null)throw new Error(`Kernel '${e}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:e,inputs:t,attrs:s})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(e,t,s){let r=this.backend.numDataIds(),a=0;s.forEach(l=>{a+=l.dtype==="complex64"?3:1});let i=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],o=r-t-a-i;if(o>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${o} data ids) after running '${e}'`)}runKernelFunc(e){let t,s=[],r=this.isTapeOn(),a=this.state.numBytes,i=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let o;this.backendName==null&&this.backend;let l,u=Cd(e)?e.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(Cd(e)){let{kernelName:f,inputs:g,attrs:b}=e;this.backendName==null&&this.backend;let m=fp(f,this.backendName);k(m!=null,()=>`Cannot find registered kernel '${f}' for backend '${this.backendName}'`),o=()=>{let x=this.backend.numDataIds();l=m.kernelFunc({inputs:g,attrs:b,backend:this.backend});let y=Array.isArray(l)?l:[l];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(f,x,y);let w=y.map(v=>v.rank!=null?v:this.makeTensorFromTensorInfo(v));if(r){let v=this.getTensorsForGradient(f,g,w);s=this.saveTensorsForBackwardMode(v)}return w}}else{let{forwardFunc:f}=e,g=b=>{r&&(s=b.map(m=>this.keep(this.clone(m))))};o=()=>{let b=this.backend.numDataIds();l=this.tidy(()=>f(this.backend,g));let m=Array.isArray(l)?l:[l];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(u,b,m),m}}let{inputs:c,attrs:h}=e,d=Cd(e)?null:e.backwardsFunc,p;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?t=o():(p=this.profiler.profileKernel(u,c,()=>o()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(p),t=p.outputs)}),r&&this.addTapeNode(u,c,t,d,s,h),this.state.profiling&&this.state.activeProfile.kernels.push({name:u,bytesAdded:this.state.numBytes-a,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-i,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(c).map(f=>c[f]!=null?c[f].shape:null),outputShapes:t.map(f=>f.shape),kernelTimeMs:p.timeMs,extraInfo:p.extraInfo}),Array.isArray(l)?t:t[0]}saveTensorsForBackwardMode(e){return e.map(t=>this.keep(this.clone(t)))}getTensorsForGradient(e,t,s){let r=Rx(e);if(r!=null){let a=r.inputsToSave||[],i=r.outputsToSave||[],o;r.saveAllInputs?(k(Array.isArray(t),()=>"saveAllInputs is true, expected inputs to be an array."),o=Object.keys(t).map(u=>t[u])):o=a.map(u=>t[u]);let l=s.filter((u,c)=>i[c]);return o.concat(l)}return[]}makeTensor(e,t,s,r){if(e==null)throw new Error("Values passed to engine.makeTensor() are null");s=s||"float32",r=r||this.backend;let a=e;s==="string"&&wi(e[0])&&(a=e.map(l=>Ns(l)));let i=r.write(a,t,s),o=new Ge(t,s,i,this.nextTensorId());if(this.trackTensor(o,r),s==="string"){let l=this.state.tensorInfo.get(i),u=yI(a);this.state.numBytes+=u-l.bytes,l.bytes=u}return o}makeTensorFromDataId(e,t,s,r){s=s||"float32";let a={dataId:e,shape:t,dtype:s};return this.makeTensorFromTensorInfo(a,r)}makeTensorFromTensorInfo(e,t){let{dataId:s,shape:r,dtype:a}=e,i=new Ge(r,a,s,this.nextTensorId());return this.trackTensor(i,t),i}makeVariable(e,t=!0,s,r){s=s||this.nextVariableId().toString(),r!=null&&r!==e.dtype&&(e=e.cast(r));let a=new Jr(e,t,s,this.nextTensorId());if(this.state.registeredVariables[a.name]!=null)throw new Error(`Variable with name ${a.name} was already registered`);return this.state.registeredVariables[a.name]=a,this.incRef(a,this.backend),a}trackTensor(e,t){this.state.numTensors++,e.dtype==="string"&&this.state.numStringTensors++;let s=0;e.dtype!=="complex64"&&e.dtype!=="string"&&(s=e.size*il(e.dtype)),this.state.numBytes+=s,this.state.tensorInfo.has(e.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(e.dataId,{backend:t||this.backend,dtype:e.dtype,shape:e.shape,bytes:s})),e instanceof Jr||this.track(e)}incRef(e,t){this.trackTensor(e,t),this.backend.incRef(e.dataId)}removeDataId(e,t){this.state.tensorInfo.has(e)&&this.state.tensorInfo.get(e).backend===t&&(this.state.tensorInfo.delete(e),this.state.numDataBuffers--)}disposeTensor(e){if(!this.state.tensorInfo.has(e.dataId))return;let t=this.state.tensorInfo.get(e.dataId);if(this.state.numTensors--,e.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=t.bytes),e.dtype!=="complex64"&&e.dtype!=="string"){let s=e.size*il(e.dtype);this.state.numBytes-=s}t.backend.disposeData(e.dataId)&&this.removeDataId(e.dataId,t.backend)}disposeVariables(){for(let e in this.state.registeredVariables){let t=this.state.registeredVariables[e];this.disposeVariable(t)}}disposeVariable(e){this.disposeTensor(e),this.state.registeredVariables[e.name]!=null&&delete this.state.registeredVariables[e.name]}memory(){let e=this.backend.memory();return e.numTensors=this.state.numTensors,e.numDataBuffers=this.state.numDataBuffers,e.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(e.unreliable=!0,e.reasons==null&&(e.reasons=[]),e.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),e}async profile(e){this.state.profiling=!0;let t=this.state.numBytes,s=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await e(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(r=>r.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-t,this.state.activeProfile.newTensors=this.state.numTensors-s;for(let r of this.state.activeProfile.kernels)r.kernelTimeMs=await r.kernelTimeMs,r.extraInfo=await r.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(e,t,s,r,a,i){let o={id:this.state.nextTapeNodeId++,kernelName:e,inputs:t,outputs:s,saved:a},l=Rx(e);l!=null&&(r=l.gradFunc),r!=null&&(o.gradient=u=>(u=u.map((c,h)=>{if(c==null){let d=s[h],p=Ct(d.size,d.dtype);return this.makeTensor(p,d.shape,d.dtype)}return c}),r(u.length>1?u:u[0],a,i))),this.state.activeTape.push(o)}keep(e){return e.kept=!0,e}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(e){let t={track:[],name:"unnamed scope",id:this.state.nextScopeId++};e&&(t.name=e),this.state.scopeStack.push(t),this.state.activeScope=t}endScope(e){let t=Fs(e),s=new Set(t.map(a=>a.id));for(let a=0;a<this.state.activeScope.track.length;a++){let i=this.state.activeScope.track[a];!i.kept&&!s.has(i.id)&&i.dispose()}let r=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],t.forEach(a=>{!a.kept&&a.scopeId===r.id&&this.track(a)})}gradients(e,t,s,r=!1){if(k(t.length>0,()=>"gradients() received an empty list of xs."),s!=null&&s.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${s.dtype}'`);let a=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",e));k(a instanceof Ge,()=>"The result y returned by f() must be a tensor.");let i=VI(this.state.activeTape,t,a);if(!r&&i.length===0&&t.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let o={};o[a.id]=s??ZI(a.shape),GI(o,i,u=>this.tidy(u),QI);let l=t.map(u=>o[u.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(u=>{for(let c of u.saved)c.dispose()}),this.state.activeTape=null),{value:a,grads:l}})}customGrad(e){return k(op(e),()=>"The f passed in customGrad(f) must be a function."),(...t)=>{k(t.every(o=>o instanceof Ge),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let s,r={};t.forEach((o,l)=>{r[l]=o});let a=(o,l)=>(s=e(...t,l),k(s.value instanceof Ge,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),k(op(s.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),s.value),i=(o,l)=>{let u=s.gradFunc(o,l),c=Array.isArray(u)?u:[u];k(c.length===t.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),k(c.every(d=>d instanceof Ge),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let h={};return c.forEach((d,p)=>{h[p]=()=>d}),h};return this.runKernelFunc({forwardFunc:a,backwardsFunc:i,inputs:r})}}readSync(e){return this.state.tensorInfo.get(e).backend.readSync(e)}read(e){return this.state.tensorInfo.get(e).backend.read(e)}readToGPU(e,t){return this.state.tensorInfo.get(e).backend.readToGPU(e,t)}async time(e){let t=It(),s=await this.backend.time(e);return s.wallMs=It()-t,s}track(e){return this.state.activeScope!=null&&(e.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(e)),e}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new hl;for(let e in this.registry)this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};Ha.nextTensorId=0;Ha.nextVariableId=0;function ZI(n){let e=Jg(V(n),"float32");return R.makeTensor(e,n,"float32")}function s1(){let n=vy();if(n._tfengine==null){let e=new up(n);n._tfengine=new Ha(e)}return CI(n._tfengine.ENV),KI(()=>n._tfengine),n._tfengine}var R=s1();function QI(n,e){let t={a:n,b:e};return R.runKernel(ma,t)}function JI(){return typeof navigator<"u"&&navigator!=null}var Bx;function r1(n){if(Bx!==void 0)return Bx;if(n||JI()){if(n||(n=navigator),n.product==="ReactNative")return!0;let e=n.userAgent||n.vendor||(typeof window<"u"?window.opera:"");if(!e){let t=n;return t.userAgentData&&t.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(e)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(e.substr(0,4))}return!1}function a1(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var Bt=z();Bt.registerFlag("DEBUG",()=>!1,n=>{n&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});Bt.registerFlag("IS_BROWSER",()=>a1());Bt.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");Bt.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));Bt.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));Bt.registerFlag("PROD",()=>!1);Bt.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>Bt.getBool("DEBUG"));Bt.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);Bt.registerFlag("IS_TEST",()=>!1);Bt.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>Bt.getBool("DEBUG"));Bt.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);Bt.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);Bt.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function bo(n,e){let t=n;if(an(n))return e==="string"?[]:[n.length];if(e1(n)){let r=n.channels||"RGBA";return[n.height,n.width*r.length]}else if(t1(n))return[n.buffer.size/(e==null?4:il(e))];if(!Array.isArray(n))return[];let s=[];for(;Array.isArray(t)||an(t)&&e!=="string";)s.push(t.length),t=t[0];return Array.isArray(n)&&z().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&i1(n,s,[]),s}function i1(n,e,t){if(t=t||[],!Array.isArray(n)&&!an(n)){k(e.length===0,()=>`Element arr[${t.join("][")}] is a primitive, but should be an array/TypedArray of ${e[0]} elements`);return}k(e.length>0,()=>`Element arr[${t.join("][")}] should be a primitive, but is an array of ${n.length} elements`),k(n.length===e[0],()=>`Element arr[${t.join("][")}] should have ${e[0]} elements, but has ${n.length} elements`);let s=e.slice(1);for(let r=0;r<n.length;++r)i1(n[r],s,t.concat(r))}function Wx(n,e,t,s){if(n!=="string_or_numeric"){if(n==null)throw new Error("Expected dtype cannot be null.");if(n!=="numeric"&&n!==e||n==="numeric"&&e==="string")throw new Error(`Argument '${t}' passed to '${s}' must be ${n} tensor, but got ${e} tensor`)}}function N(n,e,t,s="numeric"){if(n instanceof W())return Wx(s,n.dtype,e,t),n;let r=fa(n);if(r!=="string"&&["bool","int32","float32"].indexOf(s)>=0&&(r=s),Wx(s,r,e,t),n==null||!an(n)&&!Array.isArray(n)&&typeof n!="number"&&typeof n!="boolean"&&typeof n!="string"){let o=n==null?"null":n.constructor.name;throw new Error(`Argument '${e}' passed to '${t}' must be a Tensor or TensorLike, but got '${o}'`)}let a=bo(n,r);!an(n)&&!Array.isArray(n)&&(n=[n]);let i=r!=="string"?Tr(n,r):hr(n,[],!0);return R.makeTensor(i,a,r)}function o1(n,e,t,s="numeric"){if(!Array.isArray(n))throw new Error(`Argument ${e} passed to ${t} must be a \`Tensor[]\` or \`TensorLike[]\``);return n.map((r,a)=>N(r,`${e}[${a}]`,t,s))}var e2="__op";function _(n){let e=Object.keys(n);if(e.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${e.length} keys.`);let t=e[0],s=n[t];t.endsWith("_")&&(t=t.substring(0,t.length-1)),t=t+e2;let r=(...a)=>{R.startScope(t);try{let i=s(...a);return em(i)&&console.error("Cannot return a Promise inside of tidy."),R.endScope(i),i}catch(i){throw R.endScope(null),i}};return Object.defineProperty(r,"name",{value:t,configurable:!0}),r}function t2(n,e){let t=N(n,"real","complex"),s=N(e,"imag","complex");Zg(t.shape,s.shape,`real and imag shapes, ${t.shape} and ${s.shape}, must match in call to tf.complex().`);let r={real:t,imag:s};return R.runKernel(um,r)}var ea=_({complex_:t2});function xo(n,e,t,s){if(s==null)s=fa(n);else if(s==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(t1(n)||e1(n)){if(s!=="float32"&&s!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${s}.`);return R.backend.createTensorFromGPUData(n,e||t,s)}if(!an(n)&&!Array.isArray(n)&&typeof n!="number"&&typeof n!="boolean"&&typeof n!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(e!=null){ms(e);let r=V(e),a=V(t);k(r===a,()=>`Based on the provided shape, [${e}], the tensor should have ${r} values but has ${a}`);for(let i=0;i<t.length;++i){let o=t[i],l=i===t.length-1?o!==V(e.slice(i)):!0;k(t[i]===e[i]||!l,()=>`Error creating a new Tensor. Inferred shape (${t}) does not match the provided shape (${e}). `)}}return!an(n)&&!Array.isArray(n)&&(n=[n]),e=e||t,n=s!=="string"?Tr(n,s):hr(n,[],!0),R.makeTensor(n,e,s)}function jt(n,e,t){let s=bo(n,t);return xo(n,e,s,t)}var dr=class n{static join(e){return new n(e).slice()}constructor(e){if(this.shards=[],this.previousShardIndex=0,e==null||(e instanceof Array||(e=[e]),e=e.map(s=>an(s)?s.buffer:s),e.length===0))return;this.bufferUniformSize=e[0].byteLength;let t=0;for(let s=0;s<e.length;s++){let r=e[s];s!==e.length-1&&r.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let a=t+r.byteLength;this.shards.push({buffer:r,start:t,end:a}),t=a}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(e=0,t=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(e=isNaN(Number(e))?0:e,t=isNaN(Number(t))?0:t,e=Math.max(0,e),t=Math.min(this.byteLength,t),t<=e)return new ArrayBuffer(0);let s=this.findShardForByte(e);if(s===-1)throw new Error(`Could not find start shard for byte ${e}`);let r=t-e,a=new ArrayBuffer(r),i=new Uint8Array(a),o=0;for(let l=s;l<this.shards.length;l++){let u=this.shards[l],c=e+o-u.start,h=o,d=Math.min(t,u.end)-u.start,p=new Uint8Array(u.buffer,c,d-c);if(i.set(p,h),o+=p.length,t<u.end)break}return a}findShardForByte(e){if(this.shards.length===0||e<0||e>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(e/this.bufferUniformSize),this.previousShardIndex;function t(r){return e<r.start?-1:e>=r.end?1:0}if(t(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let s=n2(this.shards,t);return s===-1?-1:(this.previousShardIndex=s,this.previousShardIndex)}};function n2(n,e){let t=0,s=n.length;for(;t<=s;){let r=Math.floor((s-t)/2)+t,a=e(n[r]);if(a===0)return r;a<0?s=r:t=r+1}return-1}function ze(){return R}function dl(){return R.memory()}function F(n,e){return R.tidy(n,e)}function we(n){Fs(n).forEach(e=>e.dispose())}function sn(n){return R.keep(n)}function l1(n,e,t=1){return R.registerBackend(n,e,t)}function Is(){return R.backend}var Ux=4;async function Vx(n,e){let t=[],s=[],r=Array.isArray(n)?n.map(i=>i.name):Object.keys(n);for(let i=0;i<r.length;++i){let o=r[i],l=Array.isArray(n)?n[i].tensor:n[o];if(l.dtype!=="float32"&&l.dtype!=="int32"&&l.dtype!=="bool"&&l.dtype!=="string"&&l.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${o}': ${l.dtype}`);let u={name:o,shape:l.shape,dtype:l.dtype};if(l.dtype==="string"){let c=new Promise(async h=>{let d=await l.bytes(),p=d.reduce((b,m)=>b+m.length,0)+Ux*d.length,f=new Uint8Array(p),g=0;for(let b=0;b<d.length;b++){let m=d[b],x=new Uint8Array(new Uint32Array([m.length]).buffer);f.set(x,g),g+=Ux,f.set(m,g),g+=m.length}h(f)});s.push(c)}else s.push(l.data());e!=null&&(u.group=e),t.push(u)}let a=await Promise.all(s);return{data:s2(a),specs:t}}function s2(n){if(n===null)throw new Error(`Invalid input value: ${JSON.stringify(n)}`);let e=0,t=[];n.forEach(a=>{if(e+=a.byteLength,t.push(a.byteLength===a.buffer.byteLength?a:new a.constructor(a)),!(a instanceof Float32Array||a instanceof Int32Array||a instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${a.constructor.name}`)});let s=new Uint8Array(e),r=0;return t.forEach(a=>{s.set(new Uint8Array(a.buffer),r),r+=a.byteLength}),s.buffer}var jm=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function Gx(n){return jm?Buffer.byteLength(n,"utf8"):new Blob([n]).size}function r2(n){if(jm)return Buffer.from(n).toString("base64");let e=new Uint8Array(n),t="";for(let s=0,r=e.length;s<r;s++)t+=String.fromCharCode(e[s]);return btoa(t)}function a2(n){if(jm){let s=Buffer.from(n,"base64");return s.buffer.slice(s.byteOffset,s.byteOffset+s.byteLength)}let e=atob(n),t=new Uint8Array(e.length);for(let s=0;s<e.length;++s)t.set([e.charCodeAt(s)],s);return t.buffer}function i2(n){return dr.join(n)}function o2(n,e){let t={modelTopology:n.modelTopology,format:n.format,generatedBy:n.generatedBy,convertedBy:n.convertedBy,weightsManifest:e};return n.signature!=null&&(t.signature=n.signature),n.userDefinedMetadata!=null&&(t.userDefinedMetadata=n.userDefinedMetadata),n.modelInitializer!=null&&(t.modelInitializer=n.modelInitializer),n.initializerSignature!=null&&(t.initializerSignature=n.initializerSignature),n.trainingConfig!=null&&(t.trainingConfig=n.trainingConfig),t}function l2(n,e,t){let s={modelTopology:n.modelTopology,format:n.format,generatedBy:n.generatedBy,convertedBy:n.convertedBy};if(n.trainingConfig!=null&&(s.trainingConfig=n.trainingConfig),n.weightsManifest!=null){if(!e)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!t)throw new Error("modelJSON has weightsManifest but weightData is null");s.weightSpecs=e,s.weightData=t}return n.signature!=null&&(s.signature=n.signature),n.userDefinedMetadata!=null&&(s.userDefinedMetadata=n.userDefinedMetadata),n.modelInitializer!=null&&(s.modelInitializer=n.modelInitializer),n.initializerSignature!=null&&(s.initializerSignature=n.initializerSignature),s}async function u2(n,e){let t,s;return n.weightsManifest!=null&&([t,s]=await e(n.weightsManifest)),l2(n,t,s)}function Km(n){if(n.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:n.modelTopology==null?0:Gx(JSON.stringify(n.modelTopology)),weightSpecsBytes:n.weightSpecs==null?0:Gx(JSON.stringify(n.weightSpecs)),weightDataBytes:n.weightData==null?0:new dr(n.weightData).byteLength}}function Hx(n){let e=[];for(let t of n)e.push(...t.weights);return e}var os=class n{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return n.instance==null&&(n.instance=new n),n.instance}static registerSaveRouter(e){n.getInstance().saveRouters.push(e)}static registerLoadRouter(e){n.getInstance().loadRouters.push(e)}static getSaveHandlers(e){return n.getHandlers(e,"save")}static getLoadHandlers(e,t){return n.getHandlers(e,"load",t)}static getHandlers(e,t,s){let r=[];return(t==="load"?n.getInstance().loadRouters:n.getInstance().saveRouters).forEach(a=>{let i=a(e,s);i!==null&&r.push(i)}),r}};var c2=n=>os.getSaveHandlers(n);var Ip="tensorflowjs",Sp=1,ar="models_store",Ss="model_info_store";function u1(){if(!z().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let n=typeof window>"u"?self:window,e=n.indexedDB||n.mozIndexedDB||n.webkitIndexedDB||n.msIndexedDB||n.shimIndexedDB;if(e==null)throw new Error("The current browser does not appear to support IndexedDB.");return e}function Cp(n){let e=n.result;e.createObjectStore(ar,{keyPath:"modelPath"}),e.createObjectStore(Ss,{keyPath:"modelPath"})}var ls=class{constructor(e){if(this.indexedDB=u1(),e==null||!e)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=e}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,e)}async load(){return this.databaseAction(this.modelPath)}databaseAction(e,t){return new Promise((s,r)=>{let a=this.indexedDB.open(Ip,Sp);a.onupgradeneeded=()=>Cp(a),a.onsuccess=()=>{let i=a.result;if(t==null){let o=i.transaction(ar,"readonly"),l=o.objectStore(ar).get(this.modelPath);l.onsuccess=()=>{if(l.result==null)return i.close(),r(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));s(l.result.modelArtifacts)},l.onerror=u=>(i.close(),r(l.error)),o.oncomplete=()=>i.close()}else{t.weightData=dr.join(t.weightData);let o=Km(t),l=i.transaction(Ss,"readwrite"),u=l.objectStore(Ss),c;try{c=u.put({modelPath:this.modelPath,modelArtifactsInfo:o})}catch(d){return r(d)}let h;c.onsuccess=()=>{h=i.transaction(ar,"readwrite");let d=h.objectStore(ar),p;try{p=d.put({modelPath:this.modelPath,modelArtifacts:t,modelArtifactsInfo:o})}catch(f){return r(f)}p.onsuccess=()=>s({modelArtifactsInfo:o}),p.onerror=f=>{u=l.objectStore(Ss);let g=u.delete(this.modelPath);g.onsuccess=()=>(i.close(),r(p.error)),g.onerror=b=>(i.close(),r(p.error))}},c.onerror=d=>(i.close(),r(c.error)),l.oncomplete=()=>{h==null?i.close():h.oncomplete=()=>i.close()}}},a.onerror=i=>r(a.error)})}};ls.URL_SCHEME="indexeddb://";var c1=n=>z().getBool("IS_BROWSER")&&!Array.isArray(n)&&n.startsWith(ls.URL_SCHEME)?h2(n.slice(ls.URL_SCHEME.length)):null;os.registerSaveRouter(c1);os.registerLoadRouter(c1);function h2(n){return new ls(n)}function d2(n){return n.startsWith(ls.URL_SCHEME)?n.slice(ls.URL_SCHEME.length):n}var $p=class{constructor(){this.indexedDB=u1()}async listModels(){return new Promise((e,t)=>{let s=this.indexedDB.open(Ip,Sp);s.onupgradeneeded=()=>Cp(s),s.onsuccess=()=>{let r=s.result,a=r.transaction(Ss,"readonly"),i=a.objectStore(Ss).getAll();i.onsuccess=()=>{let o={};for(let l of i.result)o[l.modelPath]=l.modelArtifactsInfo;e(o)},i.onerror=o=>(r.close(),t(i.error)),a.oncomplete=()=>r.close()},s.onerror=r=>t(s.error)})}async removeModel(e){return e=d2(e),new Promise((t,s)=>{let r=this.indexedDB.open(Ip,Sp);r.onupgradeneeded=()=>Cp(r),r.onsuccess=()=>{let a=r.result,i=a.transaction(Ss,"readwrite"),o=i.objectStore(Ss),l=o.get(e),u;l.onsuccess=()=>{if(l.result==null)return a.close(),s(new Error(`Cannot find model with path '${e}' in IndexedDB.`));{let c=o.delete(e),h=()=>{u=a.transaction(ar,"readwrite");let d=u.objectStore(ar).delete(e);d.onsuccess=()=>t(l.result.modelArtifactsInfo),d.onerror=p=>s(l.error)};c.onsuccess=h,c.onerror=d=>(h(),a.close(),s(l.error))}},l.onerror=c=>(a.close(),s(l.error)),i.oncomplete=()=>{u==null?a.close():u.oncomplete=()=>a.close()}},r.onerror=a=>s(r.error)})}};var rs="/",Gr="tensorflowjs_models",h1="info",p2="model_topology",f2="weight_specs",g2="weight_data",m2="model_metadata";function d1(n){return{info:[Gr,n,h1].join(rs),topology:[Gr,n,p2].join(rs),weightSpecs:[Gr,n,f2].join(rs),weightData:[Gr,n,g2].join(rs),modelMetadata:[Gr,n,m2].join(rs)}}function p1(n){for(let e of Object.values(n))window.localStorage.removeItem(e)}function b2(n){let e=n.split(rs);if(e.length<3)throw new Error(`Invalid key format: ${n}`);return e.slice(1,e.length-1).join(rs)}function x2(n){return n.startsWith(us.URL_SCHEME)?n.slice(us.URL_SCHEME.length):n}var us=class{constructor(e){if(!z().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,e==null||!e)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=e,this.keys=d1(this.modelPath)}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let t=JSON.stringify(e.modelTopology),s=JSON.stringify(e.weightSpecs),r=Km(e),a=dr.join(e.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(r)),this.LS.setItem(this.keys.topology,t),this.LS.setItem(this.keys.weightSpecs,s),this.LS.setItem(this.keys.weightData,r2(a));let i={format:e.format,generatedBy:e.generatedBy,convertedBy:e.convertedBy,signature:e.signature!=null?e.signature:void 0,userDefinedMetadata:e.userDefinedMetadata!=null?e.userDefinedMetadata:void 0,modelInitializer:e.modelInitializer!=null?e.modelInitializer:void 0,initializerSignature:e.initializerSignature!=null?e.initializerSignature:void 0,trainingConfig:e.trainingConfig!=null?e.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(i)),{modelArtifactsInfo:r}}catch{throw p1(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${r.modelTopologyBytes}, weightSpecsBytes=${r.weightSpecsBytes}, weightDataBytes=${r.weightDataBytes}.`)}}}async load(){let e=JSON.parse(this.LS.getItem(this.keys.info));if(e==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(e.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let t={},s=JSON.parse(this.LS.getItem(this.keys.topology));if(s==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);t.modelTopology=s;let r=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(r==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);t.weightSpecs=r;let a=this.LS.getItem(this.keys.modelMetadata);if(a!=null){let o=JSON.parse(a);t.format=o.format,t.generatedBy=o.generatedBy,t.convertedBy=o.convertedBy,o.signature!=null&&(t.signature=o.signature),o.userDefinedMetadata!=null&&(t.userDefinedMetadata=o.userDefinedMetadata),o.modelInitializer!=null&&(t.modelInitializer=o.modelInitializer),o.initializerSignature!=null&&(t.initializerSignature=o.initializerSignature),o.trainingConfig!=null&&(t.trainingConfig=o.trainingConfig)}let i=this.LS.getItem(this.keys.weightData);if(i==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return t.weightData=a2(i),t}};us.URL_SCHEME="localstorage://";var f1=n=>z().getBool("IS_BROWSER")&&!Array.isArray(n)&&n.startsWith(us.URL_SCHEME)?y2(n.slice(us.URL_SCHEME.length)):null;os.registerSaveRouter(f1);os.registerLoadRouter(f1);function y2(n){return new us(n)}var Np=class{constructor(){k(z().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),k(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let e={},t=Gr+rs,s=rs+h1;for(let r=0;r<this.LS.length;++r){let a=this.LS.key(r);if(a.startsWith(t)&&a.endsWith(s)){let i=b2(a);e[i]=JSON.parse(this.LS.getItem(a))}}return e}async removeModel(e){e=x2(e);let t=d1(e);if(this.LS.getItem(t.info)==null)throw new Error(`Cannot find model at path '${e}'`);let s=JSON.parse(this.LS.getItem(t.info));return p1(t),s}};var jx="://",pl=class n{constructor(){this.managers={}}static getInstance(){return n.instance==null&&(n.instance=new n),n.instance}static registerManager(e,t){k(e!=null,()=>"scheme must not be undefined or null."),e.endsWith(jx)&&(e=e.slice(0,e.indexOf(jx))),k(e.length>0,()=>"scheme must not be an empty string.");let s=n.getInstance();k(s.managers[e]==null,()=>`A model store manager is already registered for scheme '${e}'.`),s.managers[e]=t}static getManager(e){let t=n.getInstance().managers[e];if(t==null)throw new Error(`Cannot find model manager for scheme '${e}'`);return t}static getSchemes(){return Object.keys(n.getInstance().managers)}};var Tp=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(e,t){return fetch(e,t)}now(){return performance.now()}encode(e,t){if(t!=="utf-8"&&t!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${t}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(e)}decode(e,t){return new TextDecoder(t).decode(e)}setTimeoutCustom(e,t){if(typeof window>"u"||!z().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(e,t);return}this.functionRefs.push(e),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},t),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",s=>{if(s.source===window&&s.data.name===this.messageName){s.stopPropagation();let r=this.functionRefs[s.data.index];r(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(e){return Gy(e)}};if(z().get("IS_BROWSER")){z().setPlatform("browser",new Tp);try{pl.registerManager(us.URL_SCHEME,new Np)}catch{}try{pl.registerManager(ls.URL_SCHEME,new $p)}catch{}}var w2={importFetch:()=>kd("node-fetch")},$d,Ep=class{constructor(){this.util=kd("util"),this.textEncoder=new this.util.TextEncoder}fetch(e,t){return z().global.fetch!=null?z().global.fetch(e,t):($d==null&&($d=w2.importFetch()),$d(e,t))}now(){let e=process.hrtime();return e[0]*1e3+e[1]/1e6}encode(e,t){if(t!=="utf-8"&&t!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${t}`);return this.textEncoder.encode(e)}decode(e,t){return e.length===0?"":new this.util.TextDecoder(t).decode(e)}isTypedArray(e){return this.util.types.isFloat32Array(e)||this.util.types.isInt32Array(e)||this.util.types.isUint8Array(e)||this.util.types.isUint8ClampedArray(e)}};z().get("IS_NODE")&&!z().get("IS_BROWSER")&&z().setPlatform("node",new Ep);function ve(n,e="float32",t){return e=e||"float32",ms(n),new ct(n,e,t)}function v2(n,e){let t=N(n,"x","cast");if(!xI(e))throw new Error(`Failed to cast to unknown dtype ${e}`);if(e==="string"&&t.dtype!=="string"||e!=="string"&&t.dtype==="string")throw new Error("Only strings can be casted to strings");let s={x:t},r={dtype:e};return R.runKernel(Ti,s,r)}var re=_({cast_:v2});function k2(n){let e={x:N(n,"x","clone","string_or_numeric")};return R.runKernel(Wi,e)}var or=_({clone_:k2});function I2(n,e=!1){console.log(n.toString(e))}s1();var S2={buffer:ve,cast:re,clone:or,print:I2};qI(S2);function C2(n,e){let t=N(n,"a","add"),s=N(e,"b","add");[t,s]=st(t,s);let r={a:t,b:s};return R.runKernel(ma,r)}var X=_({add_:C2});function $2(n,e){let t=N(n,"a","floorDiv"),s=N(e,"b","floorDiv");[t,s]=st(t,s);let r={a:t,b:s};return R.runKernel(Pi,r)}var g1=_({floorDiv_:$2});function N2(n,e){let t=N(n,"a","div"),s=N(e,"b","div");if([t,s]=st(t,s),t.dtype==="int32"&&s.dtype==="int32")return g1(t,s);let r={a:t,b:s},a={};return R.runKernel(Di,r,a)}var de=_({div_:N2});function T2(n,e){let t=N(n,"a","mul"),s=N(e,"b","mul");[t,s]=st(t,s);let r={a:t,b:s};return R.runKernel(Yi,r)}var A=_({mul_:T2});function E2(n){let e=N(n,"x","abs");if(e.dtype==="complex64"){let t={x:e};return R.runKernel(ih,t)}else{let t={x:e};return R.runKernel(Jc,t)}}var Et=_({abs_:E2});function R2(n){let e={x:N(n,"x","acos")};return R.runKernel(vi,e)}var A2=_({acos_:R2});function F2(n){let e={x:N(n,"x","acosh")};return R.runKernel(ki,e)}var D2=_({acosh_:F2});function _2(n,e=null,t=!1){let s={x:N(n,"x","all","bool")},r={axis:e,keepDims:t};return R.runKernel(sm,s,r)}var m1=_({all_:_2});function O2(n,e=null,t=!1){let s={x:N(n,"x","any","bool")},r={axis:e,keepDims:t};return R.runKernel(rm,s,r)}var Rp=_({any_:O2});function M2(n,e=0){let t={x:N(n,"x","argMax")},s={axis:e};return R.runKernel(eh,t,s)}var ja=_({argMax_:M2});function L2(n,e=0){let t={x:N(n,"x","argMin")},s={axis:e};return R.runKernel(th,t,s)}var z2=_({argMin_:L2});function P2(n){let e={x:N(n,"x","asin")};return R.runKernel(Ii,e)}var B2=_({asin_:P2});function W2(n){let e={x:N(n,"x","asinh")};return R.runKernel(Si,e)}var U2=_({asinh_:W2});function V2(n){let e={x:N(n,"x","atan")};return R.runKernel(Ci,e)}var G2=_({atan_:V2});function H2(n,e){let t=N(n,"a","atan2"),s=N(e,"b","atan2");[t,s]=st(t,s);let r={a:t,b:s};return R.runKernel(Ni,r)}var j2=_({atan2_:H2});function K2(n){let e={x:N(n,"x","atanh")};return R.runKernel($i,e)}var q2=_({atanh_:K2});function yo(n,e,t,s,r="NHWC",a){let i=n[3],o=[...e,i],l=xs(r);return wt(n,o,t,a,s,null,null,l)}function vn(n,e,t,s,r,a,i="channelsLast"){let[o,l]=Ka(e),u;if(i==="channelsLast")u=[o,l,n[3],n[3]];else if(i==="channelsFirst")u=[o,l,n[1],n[1]];else throw new Error(`Unknown dataFormat ${i}`);return wt(n,u,t,s,r,a,!1,i)}function bs(n,e,t,s,r,a,i="NDHWC"){let[o,l,u]=Ap(e),c,h;if(i==="NDHWC")h="channelsLast",c=[o,l,u,n[4],n[4]];else if(i==="NCDHW")h="channelsFirst",c=[o,l,u,n[1],n[1]];else throw new Error(`Unknown dataFormat ${i}`);return Gs(n,c,t,s,r,!1,h,a)}function wt(n,e,t,s,r,a,i=!1,o="channelsLast"){let[l,u,c,h]=[-1,-1,-1,-1];if(o==="channelsLast")[l,u,c,h]=n;else if(o==="channelsFirst")[l,h,u,c]=n;else throw new Error(`Unknown dataFormat ${o}`);let[d,p,,f]=e,[g,b]=Ka(t),[m,x]=Ka(s),y=qr(d,m),w=qr(p,x),{padInfo:v,outHeight:I,outWidth:S}=Z2(r,u,c,g,b,y,w,a,o),C=i?f*h:f,$;return o==="channelsFirst"?$=[l,C,I,S]:o==="channelsLast"&&($=[l,I,S,C]),{batchSize:l,dataFormat:o,inHeight:u,inWidth:c,inChannels:h,outHeight:I,outWidth:S,outChannels:C,padInfo:v,strideHeight:g,strideWidth:b,filterHeight:d,filterWidth:p,effectiveFilterHeight:y,effectiveFilterWidth:w,dilationHeight:m,dilationWidth:x,inShape:n,outShape:$,filterShape:e}}function Gs(n,e,t,s,r,a=!1,i="channelsLast",o){let[l,u,c,h,d]=[-1,-1,-1,-1,-1];if(i==="channelsLast")[l,u,c,h,d]=n;else if(i==="channelsFirst")[l,d,u,c,h]=n;else throw new Error(`Unknown dataFormat ${i}`);let[p,f,g,,b]=e,[m,x,y]=Ap(t),[w,v,I]=Ap(s),S=qr(p,w),C=qr(f,v),$=qr(g,I),{padInfo:T,outDepth:O,outHeight:M,outWidth:L}=Q2(r,u,c,h,m,x,y,S,C,$,o),B=a?b*d:b,P;return i==="channelsFirst"?P=[l,B,O,M,L]:i==="channelsLast"&&(P=[l,O,M,L,B]),{batchSize:l,dataFormat:i,inDepth:u,inHeight:c,inWidth:h,inChannels:d,outDepth:O,outHeight:M,outWidth:L,outChannels:B,padInfo:T,strideDepth:m,strideHeight:x,strideWidth:y,filterDepth:p,filterHeight:f,filterWidth:g,effectiveFilterDepth:S,effectiveFilterHeight:C,effectiveFilterWidth:$,dilationDepth:w,dilationHeight:v,dilationWidth:I,inShape:n,outShape:P,filterShape:e}}function X2(n,e,t,s,r){s==null&&(s=qm(n,e,t));let a=n[0],i=n[1],o=qa((a-e+2*s)/t+1,r),l=qa((i-e+2*s)/t+1,r);return[o,l]}function Y2(n,e,t,s,r,a){r==null&&(r=qm(n,e[0],s[0]));let i=[0,0,0,t];for(let o=0;o<3;o++)n[o]+2*r>=e[o]&&(i[o]=qa((n[o]-e[o]+2*r)/s[o]+1,a));return i}function qm(n,e,t,s=1){let r=qr(e,s);return Math.floor((n[0]*(t-1)-t+r)/2)}function Ka(n){return typeof n=="number"?[n,n,n]:n.length===2?[n[0],n[1],1]:n}function Ap(n){return typeof n=="number"?[n,n,n]:n}function qr(n,e){return e<=1?n:n+(n-1)*(e-1)}function Z2(n,e,t,s,r,a,i,o,l){let u,c,h;if(typeof n=="number"){u={top:n,bottom:n,left:n,right:n,type:n===0?"VALID":"NUMBER"};let d=X2([e,t],a,s,n,o);c=d[0],h=d[1]}else if(n==="same"){c=Math.ceil(e/s),h=Math.ceil(t/r);let d=Math.max(0,(c-1)*s+a-e),p=Math.max(0,(h-1)*r+i-t),f=Math.floor(d/2),g=d-f,b=Math.floor(p/2),m=p-b;u={top:f,bottom:g,left:b,right:m,type:"SAME"}}else if(n==="valid")u={top:0,bottom:0,left:0,right:0,type:"VALID"},c=Math.ceil((e-a+1)/s),h=Math.ceil((t-i+1)/r);else if(typeof n=="object"){let d=l==="channelsLast"?n[1][0]:n[2][0],p=l==="channelsLast"?n[1][1]:n[2][1],f=l==="channelsLast"?n[2][0]:n[3][0],g=l==="channelsLast"?n[2][1]:n[3][1];u={top:d,bottom:p,left:f,right:g,type:d===0&&p===0&&f===0&&g===0?"VALID":"EXPLICIT"},c=qa((e-a+d+p)/s+1,o),h=qa((t-i+f+g)/r+1,o)}else throw Error(`Unknown padding parameter: ${n}`);return{padInfo:u,outHeight:c,outWidth:h}}function Q2(n,e,t,s,r,a,i,o,l,u,c){let h,d,p,f;if(n==="valid"&&(n=0),typeof n=="number"){h={top:n,bottom:n,left:n,right:n,front:n,back:n,type:n===0?"VALID":"NUMBER"};let g=Y2([e,t,s,1],[o,l,u],1,[r,a,i],n,c);d=g[0],p=g[1],f=g[2]}else if(n==="same"){d=Math.ceil(e/r),p=Math.ceil(t/a),f=Math.ceil(s/i);let g=(d-1)*r+o-e,b=(p-1)*a+l-t,m=(f-1)*i+u-s,x=Math.floor(g/2),y=g-x,w=Math.floor(b/2),v=b-w,I=Math.floor(m/2),S=m-I;h={top:w,bottom:v,left:I,right:S,front:x,back:y,type:"SAME"}}else throw Error(`Unknown padding parameter: ${n}`);return{padInfo:h,outDepth:d,outHeight:p,outWidth:f}}function qa(n,e){if(!e)return Math.trunc(n);switch(e){case"round":return Math.round(n);case"ceil":return Math.ceil(n);case"floor":return Math.floor(n);default:throw new Error(`Unknown roundingMode ${e}`)}}function pr(n){let[e,t,s]=Ka(n);return e===1&&t===1&&s===1}function $t(n,e){return pr(n)||pr(e)}function fr(n){return Ka(n).every(e=>e>0)}function xs(n){if(n==="NHWC")return"channelsLast";if(n==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${n}`)}function Vt(n,e,t){if(t!=null){if(typeof e=="string")throw Error(`Error in ${n}: pad must be an integer when using dimRoundingMode ${t} but got pad ${e}.`);if(typeof e=="number")k(Zr(e),()=>`Error in ${n}: pad must be an integer when using dimRoundingMode ${t} but got pad ${e}.`);else if(typeof e=="object")e.forEach(s=>{s.forEach(r=>{k(Zr(r),()=>`Error in ${n}: pad must be an integer when using dimRoundingMode ${t} but got pad ${r}.`)})});else throw Error(`Error in ${n}: Unknown padding parameter: ${e}`)}}function J2(n,e){let t={x:N(n,"x","reshape","string_or_numeric")},s={shape:e};return R.runKernel(Bh,t,s)}var D=_({reshape_:J2});function eS(n,e,t,s,r){let a=N(n,"x","avgPool","float32"),i=1;k($t(t,i),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${t} and dilations '${i}'`);let o=a,l=!1;a.rank===3&&(l=!0,o=D(a,[1,a.shape[0],a.shape[1],a.shape[2]])),k(o.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${o.rank}.`),Vt("avgPool",s,r);let u={x:o},c={filterSize:e,strides:t,pad:s,dimRoundingMode:r},h=R.runKernel(nh,u,c);return h=re(h,a.dtype),l?D(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var Xm=_({avgPool_:eS});function tS(n,e,t,s,r,a="NDHWC"){let i=N(n,"x","avgPool3d","float32"),o=i,l=!1;i.rank===4&&(l=!0,o=D(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),k(o.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${o.rank}.`),k(a==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${a}`),k(typeof t=="number"&&t>0||Array.isArray(t)&&t[0]>0&&t[1]>0&&t[2]>0,()=>`Error in avgPool3d: Stride must be > 0, but got '${t}'`),Vt("avgPool3d",s,r);let u={x:o},c={filterSize:e,strides:t,pad:s,dimRoundingMode:r,dataFormat:a},h=R.runKernel(sh,u,c);return h=re(h,o.dtype),l?D(h,[h.shape[1],h.shape[2],h.shape[3],h.shape[4]]):h}var nS=_({avgPool3d_:tS});function sS(n,e=0){k(n.length>=1,()=>"Pass at least one tensor to concat");let t=o1(n,"tensors","concat","string_or_numeric");if(t[0].dtype==="complex64"&&t.forEach(a=>{if(a.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${a.dtype}. `)}),t.length===1)return or(t[0]);let s=t,r={axis:e};return R.runKernel(oh,s,r)}var Pt=_({concat_:sS});function rS(n,e,t=!1,s=!1){let r=N(n,"a","matMul"),a=N(e,"b","matMul");[r,a]=st(r,a);let i={a:r,b:a},o={transposeA:t,transposeB:s};return R.runKernel(rh,i,o)}var Ee=_({matMul_:rS});function aS(n){let e={x:N(n,"x","sigmoid","float32")};return R.runKernel(oo,e)}var ba=_({sigmoid_:aS});function iS(n,e,t){let s=N(n,"x","slice","string_or_numeric");if(s.rank===0)throw new Error("Slicing scalar is not possible");let r={x:s},a={begin:e,size:t};return R.runKernel(Hh,r,a)}var Be=_({slice_:iS});function oS(n){let e={x:N(n,"x","tanh","float32")};return R.runKernel(fo,e)}var Ym=_({tanh_:oS});function lS(n,e,t){let s=N(n,"x","batchToSpaceND"),r=e.reduce((o,l)=>o*l);k(s.rank>=1+e.length,()=>`input rank is ${s.rank} but should be > than blockShape.length ${e.length}`),k(t.length===e.length,()=>`crops.length is ${t.length} but should be equal to blockShape.length  ${e.length}`),k(s.shape[0]%r===0,()=>`input tensor batch is ${s.shape[0]} but is not divisible by the product of the elements of blockShape ${e.join(" * ")} === ${r}`);let a={x:s},i={blockShape:e,crops:t};return R.runKernel(ah,a,i)}var Zm=_({batchToSpaceND_:lS});function uS(n){let e;return n.rank===0||n.rank===1?e=D(n,[1,1,1,n.size]):n.rank===2?e=D(n,[1,1,n.shape[0],n.shape[1]]):n.rank===3?e=D(n,[1,n.shape[0],n.shape[1],n.shape[2]]):e=n,e}function cS(n,e,t,s,r,a){a==null&&(a=.001);let i=N(n,"x","batchNorm"),o=N(e,"mean","batchNorm"),l=N(t,"variance","batchNorm"),u;r!=null&&(u=N(r,"scale","batchNorm"));let c;s!=null&&(c=N(s,"offset","batchNorm")),k(o.rank===l.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),k(c==null||o.rank===c.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),k(u==null||o.rank===u.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let h={x:uS(i),scale:u,offset:c,mean:o,variance:l},d={varianceEpsilon:a},p=R.runKernel(mh,h,d);return D(p,i.shape)}var ed=_({batchNorm_:cS});function hS(n,e,t,s,r,a){let i=N(n,"x","batchNorm"),o=N(e,"mean","batchNorm"),l=N(t,"variance","batchNorm"),u;r!=null&&(u=N(r,"scale","batchNorm"));let c;return s!=null&&(c=N(s,"offset","batchNorm")),k(i.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${i.rank}.`),k(o.rank===2||o.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${o.rank}.`),k(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${l.rank}.`),u!=null&&k(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${u.rank}.`),c!=null&&k(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${c.rank}.`),ed(i,o,l,c,u,a)}var dS=_({batchNorm2d_:hS});function pS(n,e,t,s,r,a){let i=N(n,"x","batchNorm"),o=N(e,"mean","batchNorm"),l=N(t,"variance","batchNorm"),u;r!=null&&(u=N(r,"scale","batchNorm"));let c;return s!=null&&(c=N(s,"offset","batchNorm")),k(i.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${i.rank}.`),k(o.rank===3||o.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${o.rank}.`),k(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${l.rank}.`),u!=null&&k(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${u.rank}.`),c!=null&&k(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${c.rank}.`),ed(i,o,l,c,u,a)}var fS=_({batchNorm3d_:pS});function gS(n,e,t,s,r,a){let i=N(n,"x","batchNorm"),o=N(e,"mean","batchNorm"),l=N(t,"variance","batchNorm"),u;r!=null&&(u=N(r,"scale","batchNorm"));let c;return s!=null&&(c=N(s,"offset","batchNorm")),k(i.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${i.rank}.`),k(o.rank===4||o.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${o.rank}.`),k(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${l.rank}.`),u!=null&&k(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${u.rank}.`),c!=null&&k(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${c.rank}.`),ed(i,o,l,c,u,a)}var mS=_({batchNorm4d_:gS});function bS(n,e,t){let s=N(n,"x","bincount"),r=N(e,"weights","bincount");k(s.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${s.dtype}`),k(t>=0,()=>`size must be non-negative, but got ${t}.`),k(r.size===s.size||r.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${s.shape}, weights shape: ${r.shape}.`);let a={x:s,weights:r},i={size:t};return R.runKernel(om,a,i)}var xS=_({bincount_:bS});function yS(n,e){let t=N(n,"broadcastTo","x"),s=t.shape;if(ms(e),e.length<t.rank)throw new Error(`broadcastTo(): shape.length=${e.length} < input.rank=${t.rank}.`);if(e.length>t.rank){let l=t.shape.slice();for(;l.length<e.length;)l.unshift(1);t=D(t,l)}let r=t.shape,a=Array.from(e);for(let l=e.length-1;l>=0;l--)if(r[l]===e[l])a[l]=1;else if(t.shape[l]!==1)throw new Error(`broadcastTo(): [${s}] cannot be broadcast to [${e}].`);if(a.map((l,u)=>l>1?u:-1).filter(l=>l>=0).length===0)return or(t);let i={x:t},o={reps:a};return R.runKernel(go,i,o)}var Wa=_({broadcastTo_:yS});function wS(n){let e={x:N(n,"x","ceil","float32")};return R.runKernel(Ei,e)}var vS=_({ceil_:wS});function td(n,e,t){ms(n),t=t||fa(e);let s={shape:n,value:e,dtype:t};return R.runKernel(km,{},s)}function kS(n,e,t){let s=N(n,"x","clipByValue");if(k(e<=t,()=>`Error in clip: min (${e}) must be less than or equal to max (${t}).`),e===t)return td(s.shape,e,s.dtype);let r={x:s},a={clipValueMin:e,clipValueMax:t};return R.runKernel(Ri,r,a)}var on=_({clipByValue_:kS});function IS(n){return Pt(n,0)}var SS=_({concat1d_:IS});function CS(n,e){return Pt(n,e)}var $S=_({concat2d_:CS});function NS(n,e){return Pt(n,e)}var TS=_({concat3d_:NS});function ES(n,e){return Pt(n,e)}var RS=_({concat4d_:ES});function AS(n,e,t,s,r="NHWC",a=[1,1],i){let o=N(n,"x","conv2d","float32"),l=N(e,"filter","conv2d","float32"),u=o,c=!1;o.rank===3&&(c=!0,u=D(o,[1,o.shape[0],o.shape[1],o.shape[2]])),k(u.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${u.rank}.`),k(l.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${l.rank}.`),Vt("conv2d",s,i);let h=r==="NHWC"?u.shape[3]:u.shape[1];k(h===l.shape[2],()=>`Error in conv2d: depth of input (${h}) must match input depth for filter ${l.shape[2]}.`),k($t(t,a),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${t} and dilations '${a}'`),k(fr(a),()=>"Error in conv2D: Dilated rates should be larger than 0."),k(fr(t),()=>"Error in conv2D: Strides should be larger than 0.");let d={x:u,filter:l},p={strides:t,pad:s,dataFormat:r,dilations:a,dimRoundingMode:i},f=R.runKernel(lh,d,p);return c?D(f,[f.shape[1],f.shape[2],f.shape[3]]):f}var gr=_({conv2d_:AS});function FS(n,e,t,s,r="NWC",a=1,i){let o=N(n,"x","conv1d"),l=N(e,"filter","conv1d"),u=o,c=!1;o.rank===2&&(c=!0,u=D(o,[1,o.shape[0],o.shape[1]])),k(u.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${u.rank}.`),k(l.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${l.rank}.`),Vt("conv1d",s,i),k(u.shape[2]===l.shape[1],()=>`Error in conv1d: depth of input (${u.shape[2]}) must match input depth for filter ${l.shape[1]}.`),k($t(t,a),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${t} and dilation '${a}'`),k(fr(a),()=>"Error in conv1D: Dilated rates should be larger than 0."),k(fr(t),()=>"Error in conv1D: Stride should be larger than 0."),k(r==="NWC",()=>`Error in conv1d: got dataFormat of ${r} but only NWC is currently supported.`);let h=D(l,[1,l.shape[0],l.shape[1],l.shape[2]]),d=D(u,[u.shape[0],1,u.shape[1],u.shape[2]]),p=gr(d,h,[1,t],s,"NHWC",[1,a],i);return c?D(p,[p.shape[2],p.shape[3]]):D(p,[p.shape[0],p.shape[2],p.shape[3]])}var b1=_({conv1d_:FS});function DS(n,e,t,s,r,a="NHWC",i){k(n.length===e.rank,()=>`Length of inShape (${n.length}) and rank of dy (${e.rank}) must match`);let o=n,l=e,u=!1;e.rank===3&&(u=!0,l=D(e,[1,e.shape[0],e.shape[1],e.shape[2]]),o=[1,n[0],n[1],n[2]]),k(o.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${o.length}.`),k(l.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${l.rank}`),k(t.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${t.rank}`);let c=a==="NHWC"?o[3]:o[1],h=a==="NHWC"?l.shape[3]:l.shape[1];k(c===t.shape[2],()=>`Error in conv2dDerInput: depth of input (${c}) must match input depth for filter ${t.shape[2]}.`),k(h===t.shape[3],()=>`Error in conv2dDerInput: depth of output (${h}) must match output depth for filter ${t.shape[3]}.`),Vt("conv2dDerInput",r,i);let d={dy:l,filter:t},p={strides:s,pad:r,dataFormat:a,dimRoundingMode:i,inputShape:o},f=R.runKernel(uh,d,p);return u?D(f,[f.shape[1],f.shape[2],f.shape[3]]):f}var Qm=_({conv2DBackpropInput_:DS});function _S(n,e,t,s,r,a){let i=N(n,"x","conv2dTranspose"),o=N(e,"filter","conv2dTranspose");return Qm(t,i,o,s,r,"NHWC",a)}var x1=_({conv2dTranspose_:_S});function OS(n,e,t,s,r="NDHWC",a=[1,1,1]){let i=N(n,"x","conv3d"),o=N(e,"filter","conv3d"),l=i,u=!1;i.rank===4&&(u=!0,l=D(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),k(l.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${l.rank}.`),k(o.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${o.rank}.`),k(l.shape[4]===o.shape[3],()=>`Error in conv3d: depth of input (${l.shape[4]}) must match input depth for filter ${o.shape[3]}.`),k($t(t,a),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${t} and dilations '${a}'`),k(r==="NDHWC",()=>`Error in conv3d: got dataFormat of ${r} but only NDHWC is currently supported.`),k(fr(a),()=>"Error in conv3D: Dilated rates should be larger than 0."),k(fr(t),()=>"Error in conv3D: Strides should be larger than 0.");let c={x:l,filter:o},h={strides:t,pad:s,dataFormat:r,dilations:a},d=R.runKernel(ch,c,h);return u?D(d,[d.shape[1],d.shape[2],d.shape[3],d.shape[4]]):d}var MS=_({conv3d_:OS});function LS(n,e,t,s,r){k(n.length===e.rank,()=>`Length of inShape (${n.length}) and rank of dy (${e.rank}) must match`);let a=n,i=e,o=!1;e.rank===4&&(o=!0,i=D(e,[1,e.shape[0],e.shape[1],e.shape[2],e.shape[3]]),a=[1,n[0],n[1],n[2],n[3]]);let l=a[4],u=i.shape[4];k(a.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${a.length}.`),k(i.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${i.rank}`),k(t.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${t.rank}`),k(l===t.shape[3],()=>`Error in conv3dDerInput: depth of input (${l}) must match input depth for filter ${t.shape[3]}.`),k(u===t.shape[4],()=>`Error in conv3dDerInput: depth of output (${u}) must match output depth for filter ${t.shape[4]}.`);let c={dy:i,filter:t},h={pad:r,strides:s,inputShape:a},d=R.runKernel(dm,c,h);return o?D(d,[d.shape[1],d.shape[2],d.shape[3],d.shape[4]]):d}var y1=_({conv3DBackpropInput_:LS});function zS(n,e,t,s,r){let a=N(n,"x","conv3dTranspose"),i=N(e,"filter","conv3dTranspose");return y1(t,a,i,s,r)}var PS=_({conv3dTranspose_:zS});function BS(n){let e={x:N(n,"x","cos","float32")};return R.runKernel(Ai,e)}var Jm=_({cos_:BS});function WS(n){let e={x:N(n,"x","cosh","float32")};return R.runKernel(Fi,e)}var w1=_({cosh_:WS});function US(n,e=0,t=!1,s=!1){let r={x:N(n,"x","cumprod")},a={axis:e,exclusive:t,reverse:s};return R.runKernel(pm,r,a)}var Fp=_({cumprod_:US});function VS(n,e=0,t=!1,s=!1){let r={x:N(n,"x","cumsum")},a={axis:e,exclusive:t,reverse:s};return R.runKernel(hh,r,a)}var v1=_({cumsum_:VS});function GS(n,e,t,s=!1){let r=N(n,"x","denseBincount"),a=N(e,"weights","denseBincount");k(r.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${r.dtype}`),k(r.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${r.rank}.`),k(t>=0,()=>`size must be non-negative, but got ${t}.`),k(a.size===r.size||a.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${r.shape}, weights shape: ${a.shape}.`);let i={x:r,weights:a},o={size:t,binaryOutput:s};return R.runKernel(gm,i,o)}var Kx=_({denseBincount_:GS});function HS(n,e,t="NHWC"){let s=N(n,"x","depthToSpace","float32"),r=t==="NHWC"?s.shape[1]:s.shape[2],a=t==="NHWC"?s.shape[2]:s.shape[3],i=t==="NHWC"?s.shape[3]:s.shape[1];k(e>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${e}`),k(r*e>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${r} and ${e}  for depthToSpace with input shape
    ${s.shape}`),k(a*e>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${a} and ${e} for depthToSpace with input shape
        ${s.shape}`),k(i%(e*e)===0,()=>`Dimension size must be evenly divisible by ${e*e} but is ${i} for depthToSpace with input shape ${s.shape}`);let o={x:s},l={blockSize:e,dataFormat:t};return R.runKernel(mm,o,l)}var jS=_({depthToSpace_:HS});function KS(n,e,t,s,r="NHWC",a=[1,1],i){let o=N(n,"x","depthwiseConv2d","float32"),l=N(e,"filter","depthwiseConv2d","float32"),u=o,c=!1;o.rank===3&&(c=!0,u=D(o,[1,o.shape[0],o.shape[1],o.shape[2]])),k(u.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${u.rank}.`),k(l.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${l.rank}.`);let h=r==="NHWC"?u.shape[3]:u.shape[1];k(h===l.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${h}) must match the inChannels dimension in filter ${l.shape[2]}.`),Vt("depthwiseConv2d",s,i);let d={x:u,filter:l},p={strides:t,pad:s,dataFormat:r,dilations:a,dimRoundingMode:i},f=R.runKernel(dh,d,p);return c?D(f,[f.shape[1],f.shape[2],f.shape[3]]):f}var eb=_({depthwiseConv2d_:KS});function qS(n,e,t,s,r=[1,1],a="NHWC"){let i=N(n,"x","dilation2d"),o=N(e,"filter","dilation2d");k(i.rank===3||i.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${i.rank}.`),k(o.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${o.rank}.`),k(a==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${a}`);let l=i,u=!1;i.rank===3&&(l=D(i,[1,i.shape[0],i.shape[1],i.shape[2]]),u=!0),k(l.shape[3]===o.shape[2],()=>`Error in dilation2d:  input and filter must have the same depth: ${l.shape[3]} vs ${o.shape[2]}`);let c={x:l,filter:o},h={strides:t,pad:s,dilations:r},d=R.runKernel(ph,c,h);return u?D(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var XS=_({dilation2d_:qS});function ta(n,e){let t=n.length,s=[];for(let r=0;r<t;r++){let a=t-1-r,i=n[a]||1;(e[e.length-1-r]||1)>1&&i===1&&s.unshift(a)}return s}function pt(n,e){let t=[];for(let s=0;s<e.length;s++){let r=n[n.length-s-1],a=e.length-s-1,i=e[a];(r==null||r===1&&i>1)&&t.unshift(a)}return t}function be(n,e){let t=Math.max(n.length,e.length),s=new Array(t);for(let r=0;r<t;r++){let a=n[n.length-r-1];a==null&&(a=1);let i=e[e.length-r-1];if(i==null&&(i=1),a===1)s[t-r-1]=i;else if(i===1)s[t-r-1]=a;else if(a!==i){let o=`Operands could not be broadcast together with shapes ${n} and ${e}.`;throw Error(o)}else s[t-r-1]=a}return s}function YS(n,e){let t=N(n,"a","equal","string_or_numeric"),s=N(e,"b","equal","string_or_numeric");[t,s]=st(t,s),be(t.shape,s.shape);let r={a:t,b:s};return R.runKernel(fh,r)}var Xn=_({equal_:YS});function ZS(n,e,t){let s=N(e,"a","where"),r=N(t,"b","where"),a=N(n,"condition","where","bool"),i=be(be(a.shape,s.shape),r.shape),o=Wa(a,i),l=Wa(s,i),u=Wa(r,i),c={condition:o,t:l,e:u};return R.runKernel(Gh,c)}var Ft=_({where_:ZS});function QS(n){let e={x:N(n,"x","zerosLike")};return R.runKernel(Qh,e)}var Ce=_({zerosLike_:QS});function JS(n,e){let t=N(n,"a","div"),s=N(e,"b","div");[t,s]=st(t,s);let r=de(t,s),a=Ce(r),i=Xn(s,a);return Ft(i,a,r)}var eC=_({divNoNan_:JS});function tC(n,e){let t=N(n,"t1","dot"),s=N(e,"t2","dot");k((t.rank===1||t.rank===2)&&(s.rank===1||s.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${t.rank} and ${s.rank}.`);let r=t.rank===1?t.size:t.shape[1],a=s.rank===1?s.size:s.shape[0];if(k(r===a,()=>`Error in dot: inner dimensions of inputs must match, but got ${r} and ${a}.`),t.rank===1&&s.rank===1){let i=D(t,[1,-1]),o=D(s,[-1,1]),l=Ee(i,o);return D(l,[])}else if(t.rank===1&&s.rank===2){let i=D(t,[1,-1]),o=D(s,[s.shape[0],s.shape[1]]),l=Ee(i,o);return D(l,[l.size])}else if(t.rank===2&&s.rank===1){let i=D(s,[-1,1]),o=Ee(t,i);return D(o,[o.size])}else{let i=D(s,[s.shape[0],s.shape[1]]);return Ee(t,i)}}var nC=_({dot_:tC});function sC(n,...e){let t=e.map((r,a)=>N(r,`tensors${a}`,"einsum")),s={equation:n};return R.runKernel(ym,t,s)}var Ea=_({einsum_:sC});function rC(n){let e={x:N(n,"x","elu","float32")};return R.runKernel(_i,e)}var nd=_({elu_:rC});function aC(n){let e=N(n,"x","erf");k(e.dtype==="int32"||e.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),e.dtype==="int32"&&(e=re(e,"float32"));let t={x:e};return R.runKernel(Oi,t)}var iC=_({erf_:aC});function tb(n,e){for(let t=0;t<n.length;++t)if(n[n.length-t-1]!==e-1-t)return!1;return!0}function k1(n,e,t){let s=n.length+e.length,r=[],a=0,i=0;for(let o=0;o<s;o++)t.indexOf(o)===-1?r.push(n[a++]):r.push(e[i++]);return r}function xt(n,e){let t=[],s=n.length;for(let a=0;a<s;a++)e.indexOf(a)===-1&&t.push(n[a]);let r=e.map(a=>n[a]);return[t,r]}function lt(n,e){let t=e.map(s=>1);return k1(n,t,e)}function vt(n,e,t){k(tb(e,t),()=>`${n} supports only inner-most axes for now. Got axes ${e} and rank-${t} input.`)}function Qe(n,e){if(tb(n,e))return null;let t=[];for(let s=0;s<e;++s)n.indexOf(s)===-1&&t.push(s);return n.forEach(s=>t.push(s)),t}function Hs(n){return n.map((e,t)=>[t,e]).sort((e,t)=>e[1]-t[1]).map(e=>e[0])}function rt(n,e){let t=[];for(let s=e-n;s<e;++s)t.push(s);return t}function oC(n,e=null,t=!1){let s={x:N(n,"x","max")},r={reductionIndices:e,keepDims:t};return R.runKernel($h,s,r)}var En=_({max_:oC});function lC(n,e=null,t=!1){let s={x:N(n,"x","min")},r={axis:e,keepDims:t};return R.runKernel(Rh,s,r)}var fl=_({min_:lC});function uC(n,e){let t=N(n,"base","pow"),s=N(e,"exp","pow");[t,s]=st(t,s);let r={a:t,b:s};return R.runKernel(Zi,r)}var na=_({pow_:uC});function Re(n,e){if((an(n)&&e!=="string"||Array.isArray(n))&&e!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(e==="string"&&an(n)&&!(n instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return xo(n,[],[],e)}function cC(n){let e={x:N(n,"x","sqrt","float32")};return R.runKernel(uo,e)}var Dt=_({sqrt_:cC});function hC(n){let e=N(n,"x","square"),t={};return R.runKernel("Square",{x:e},t)}var He=_({square_:hC});function dC(n,e=null,t=!1){let s=N(n,"x","sum");s.dtype==="bool"&&(s=re(s,"int32"));let r={x:s},a={axis:e,keepDims:t};return R.runKernel(jh,r,a)}var ue=_({sum_:dC});function pC(n,e="euclidean",t=null,s=!1){n=N(n,"x","norm");let r=I1(n,e,t),a=r.shape;if(s){let i=ke(t,n.shape);a=lt(r.shape,i)}return D(r,a)}function I1(n,e,t=null){if(n.rank===0)return Et(n);if(n.rank!==1&&t===null)return I1(D(n,[-1]),e,t);if(n.rank===1||typeof t=="number"||Array.isArray(t)&&t.length===1){if(e===1)return ue(Et(n),t);if(e===1/0)return En(Et(n),t);if(e===-1/0)return fl(Et(n),t);if(e==="euclidean"||e===2)return Dt(ue(na(Et(n),Re(2,"int32")),t));throw new Error(`Error in norm: invalid ord value: ${e}`)}if(Array.isArray(t)&&t.length===2){if(e===1)return En(ue(Et(n),t[0]),t[1]-1);if(e===1/0)return En(ue(Et(n),t[1]),t[0]);if(e===-1/0)return fl(ue(Et(n),t[1]),t[0]);if(e==="fro"||e==="euclidean")return Dt(ue(He(n),t));throw new Error(`Error in norm: invalid ord value: ${e}`)}throw new Error(`Error in norm: invalid axis: ${t}`)}var sd=_({norm_:pC});function fC(n,e=null,t=!1){return sd(n,"euclidean",e,t)}var gC=_({euclideanNorm_:fC});function mC(n){let e={x:N(n,"x","exp")};return R.runKernel(Mi,e)}var Yn=_({exp_:mC});function bC(n,e=0){let t=N(n,"x","expandDims","string_or_numeric");k(e<=t.rank,()=>"Axis must be <= rank of the tensor");let s={input:t},r={dim:e};return R.runKernel(gh,s,r)}var Lt=_({expandDims_:bC});function xC(n){let e={x:N(n,"x","expm1")};return R.runKernel(Li,e)}var yC=_({expm1_:xC});function wC(n,e){let t=N(n,"x","tile","string_or_numeric");k(t.rank===e.length,()=>`Error in transpose: rank of input ${t.rank} must match length of reps ${e}.`);let s={x:t},r={reps:e};return R.runKernel(go,s,r)}var Nn=_({tile_:wC});function vC(n,e,t,s="float32"){e==null&&(e=n);let r=ve([n,e],s),a=n<=e?n:e;for(let o=0;o<a;++o)r.set(1,o,o);let i=D(r.toTensor(),[n,e]);if(t==null)return i;if(t.length===1)return Nn(Lt(i,0),[t[0],1,1]);if(t.length===2)return Nn(Lt(Lt(i,0),0),[t[0],t[1],1,1]);if(t.length===3)return Nn(Lt(Lt(Lt(i,0),0),0),[t[0],t[1],t[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${t.length}D.`)}var S1=_({eye_:vC});function kC(n){let e={x:N(n,"x","floor","float32")};return R.runKernel(zi,e)}var rd=_({floor_:kC});function IC(n,e,t=0,s=0){let r=N(n,"x","gather"),a=N(e,"indices","gather","int32"),i={x:r,indices:a},o={axis:t,batchDims:s};return R.runKernel(bh,i,o)}var nb=_({gather_:IC});function SC(n,e){let t=N(n,"a","greater","string_or_numeric"),s=N(e,"b","greater","string_or_numeric");[t,s]=st(t,s),be(t.shape,s.shape);let r={a:t,b:s};return R.runKernel(xh,r)}var un=_({greater_:SC});function CC(n,e){let t=N(n,"a","greaterEqual","string_or_numeric"),s=N(e,"b","greaterEqual","string_or_numeric");[t,s]=st(t,s),be(t.shape,s.shape);let r={a:t,b:s};return R.runKernel(Bi,r)}var Er=_({greaterEqual_:CC});function $C(n){let e={input:N(n,"input","imag")};return R.runKernel(Cm,e)}var sb=_({imag_:$C});function NC(n){let e={x:N(n,"x","isFinite")};return R.runKernel(Ui,e)}var TC=_({isFinite_:NC});function EC(n){let e={x:N(n,"x","isInf")};return R.runKernel(Vi,e)}var RC=_({isInf_:EC});function AC(n){let e={x:N(n,"x","isNaN")};return R.runKernel(Gi,e)}var FC=_({isNaN_:AC});function DC(n,e=.2){let t={x:N(n,"x","leakyRelu")},s={alpha:e};return R.runKernel(yh,t,s)}var rb=_({leakyRelu_:DC});function _C(n,e){let t=N(n,"a","less","string_or_numeric"),s=N(e,"b","less","string_or_numeric");[t,s]=st(t,s),be(t.shape,s.shape);let r={a:t,b:s};return R.runKernel(wh,r)}var gl=_({less_:_C});function OC(n,e){let t=N(n,"a","lessEqual","string_or_numeric"),s=N(e,"b","lessEqual","string_or_numeric");[t,s]=st(t,s),be(t.shape,s.shape);let r={a:t,b:s};return R.runKernel(vh,r)}var xa=_({lessEqual_:OC});function MC(n,e=5,t=1,s=1,r=.5){let a=N(n,"x","localResponseNormalization");k(a.rank===4||a.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${a.rank}.`),k(Zr(e),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${e}.`);let i=a,o=!1;a.rank===3&&(o=!0,i=D(a,[1,a.shape[0],a.shape[1],a.shape[2]]));let l={x:i},u={depthRadius:e,bias:t,alpha:s,beta:r},c=R.runKernel(Ch,l,u);return o?D(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var LC=_({localResponseNormalization_:MC});function zC(n){let e={x:N(n,"x","log","float32")};return R.runKernel(Hi,e)}var Zn=_({log_:zC});function PC(n){let e={x:N(n,"x","log1p")};return R.runKernel(ji,e)}var C1=_({log1p_:PC});function BC(n,e){k(op(n),()=>"The f passed in variableGrads(f) must be a function"),k(e==null||Array.isArray(e)&&e.every(u=>u instanceof Jr),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let t=e!=null;if(!t){e=[];for(let u in R.registeredVariables)e.push(R.registeredVariables[u])}let s=t?e.filter(u=>!u.trainable):null,r=e.length;e=e.filter(u=>u.trainable),k(e.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${r} variables is trainable.`);let a=!0,{value:i,grads:o}=R.gradients(n,e,null,a);k(o.some(u=>u!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),k(i.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${i.rank} tensor`);let l={};return e.forEach((u,c)=>{o[c]!=null&&(l[u.name]=o[c])}),s?.forEach(u=>l[u.name]=null),{value:i,grads:l}}function sa(n){return R.customGrad(n)}function WC(n){let e={x:N(n,"x","neg")};return R.runKernel(Fh,e)}var nt=_({neg_:WC});function UC(n){let e={x:N(n,"x","softplus")};return R.runKernel(lo,e)}var wo=_({softplus_:UC});function VC(n){let e=N(n,"x","logSigmoid");return sa(t=>({value:nt(wo(nt(t))),gradFunc:s=>A(s,ba(nt(t)))}))(e)}var GC=_({logSigmoid_:VC});function HC(n,e){let t=N(n,"a","sub"),s=N(e,"b","sub");[t,s]=st(t,s);let r={a:t,b:s};return R.runKernel(ho,r)}var pe=_({sub_:HC});function jC(n,e=-1){let t=N(n,"logits","logSoftmax");if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${t.rank} and axis was ${e}`);return sa((s,r)=>{let a=En(s,e,!0),i=pe(s,a),o=pe(re(i,"float32"),Zn(ue(Yn(i),e,!0)));return r([o]),{value:o,gradFunc:(l,u)=>{let[c]=u,h=!0,d=Yn(c);return pe(l,A(ue(l,e,h),d))}}})(t)}var $1=_({logSoftmax_:jC});function KC(n,e=null,t=!1){let s=N(n,"x","logSumExp"),r=ke(e,s.shape),a=En(s,r,!0),i=pe(s,a),o=Yn(i),l=ue(o,r),u=Zn(l),c=X(D(a,u.shape),u);if(t){let h=lt(c.shape,r);return D(c,h)}return c}var N1=_({logSumExp_:KC});function qC(n,e){let t=N(n,"a","logicalAnd","bool"),s=N(e,"b","logicalAnd","bool");be(t.shape,s.shape);let r={a:t,b:s};return R.runKernel(kh,r)}var cs=_({logicalAnd_:qC});function XC(n){let e={x:N(n,"x","logicalNot","bool")};return R.runKernel(Ih,e)}var ab=_({logicalNot_:XC});function YC(n,e){let t=N(n,"a","logicalOr","bool"),s=N(e,"b","logicalOr","bool");be(t.shape,s.shape);let r={a:t,b:s};return R.runKernel(Sh,r)}var T1=_({logicalOr_:YC});function ZC(n,e){let t=N(n,"a","logicalXor","bool"),s=N(e,"b","logicalXor","bool");return be(t.shape,s.shape),cs(T1(n,e),ab(cs(n,e)))}var QC=_({logicalXor_:ZC});function JC(n,e,t,s,r){let a=N(n,"x","maxPool"),i=1,o=a,l=!1;a.rank===3&&(l=!0,o=D(a,[1,a.shape[0],a.shape[1],a.shape[2]])),k(o.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.rank}.`),k($t(t,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${t} and dilations '${i}'`),Vt("maxPool",s,r);let u={x:o},c={filterSize:e,strides:t,pad:s,dimRoundingMode:r},h=R.runKernel(Nh,u,c);return l?D(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var ib=_({maxPool_:JC});function e$(n,e=[1,1,1],t,s,r,a="NDHWC"){let i=N(n,"x","maxPool3d"),o=i,l=!1;i.rank===4&&(l=!0,o=D(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),k(o.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${o.rank}.`),k(a==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${a}`),Vt("maxPool3d",s,r);let u={x:o},c={filterSize:e,strides:t,pad:s,dimRoundingMode:r,dataFormat:a},h=R.runKernel(Th,u,c);return l?D(h,[h.shape[1],h.shape[2],h.shape[3],h.shape[4]]):h}var t$=_({maxPool3d_:e$});function n$(n,e){let t=N(n,"a","maximum"),s=N(e,"b","maximum");[t,s]=st(t,s),t.dtype==="bool"&&(t=re(t,"int32"),s=re(s,"int32")),be(t.shape,s.shape);let r={a:t,b:s};return R.runKernel(Ki,r)}var js=_({maximum_:n$});function s$(n,e=null,t=!1){let s={x:N(n,"x","mean")},r={axis:e,keepDims:t};return R.runKernel(Eh,s,r)}var ot=_({mean_:s$});function mt(n,e="float32"){if(ms(n),e==="complex64"){let s=mt(n,"float32"),r=mt(n,"float32");return ea(s,r)}let t=Ct(V(n),e);return R.makeTensor(t,n,e)}function Ks(n,e="float32"){if(ms(n),e==="complex64"){let s=Ks(n,"float32"),r=mt(n,"float32");return ea(s,r)}let t=Jg(V(n),e);return R.makeTensor(t,n,e)}function r$(n,e){let t=N(n,"a","minimum"),s=N(e,"b","minimum");[t,s]=st(t,s),t.dtype==="bool"&&(t=re(t,"int32"),s=re(s,"int32")),be(t.shape,s.shape);let r={a:t,b:s};return R.runKernel(qi,r)}var Xa=_({minimum_:r$});function a$(n,e,t){k(t==="reflect"||t==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${t}.`);let s=N(n,"x","mirrorPad");if(s.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");k(e.length===s.rank,()=>`Padding doesn't match input. Must be ${s.rank}. Got ${e.length}.`);let r=t==="reflect"?1:0;for(let o=0;o<s.rank;o++)k(e[o].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),k(e[o][0]>=0&&e[o][0]<=s.shape[o]-r&&e[o][1]>=0&&e[o][1]<=s.shape[o]-r,()=>`Padding in dimension ${o} cannot be greater than or equal to ${s.shape[o]-r} or less than 0 for input of shape ${s.shape}`);let a={paddings:e,mode:t},i={x:s};return R.runKernel(Ah,i,a)}var i$=_({mirrorPad_:a$});function o$(n,e){let t=N(n,"a","mod"),s=N(e,"b","mod");[t,s]=st(t,s);let r={a:t,b:s};return R.runKernel(Xi,r)}var l$=_({mod_:o$});function u$(n,e=null,t=!1){n=N(n,"x","moments");let s=ke(e,n.shape),r=ot(n,s,t),a=r.shape;t||(a=lt(r.shape,s));let i=He(pe(re(n,"float32"),D(r,a))),o=ot(i,s,t);return{mean:r,variance:o}}var ob=_({moments_:u$});function c$(n,e){let t=N(n,"a","notEqual","string_or_numeric"),s=N(e,"b","notEqual","string_or_numeric");[t,s]=st(t,s),be(t.shape,s.shape);let r={a:t,b:s};return R.runKernel(Dh,r)}var ml=_({notEqual_:c$});function h$(n,e,t=1,s=0,r="int32"){if(e<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${e}`);let a={indices:N(n,"indices","oneHot","int32")},i={dtype:r,depth:e,onValue:t,offValue:s};return R.runKernel(Oh,a,i)}var E1=_({oneHot_:h$});function d$(n){let e={x:N(n,"x","onesLike")};return R.runKernel(_h,e)}var yn=_({onesLike_:d$});function p$(n,e,t=0){let s=N(n,"x","pad");if(s.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let r={paddings:e,constantValue:t},a={x:s};return R.runKernel(Lh,a,r)}var lb=_({pad_:p$});function f$(n,e,t){let s=N(n,"x","spaceToBatchND");k(s.rank>=1+e.length,()=>`input rank ${s.rank} should be > than [blockShape] ${e.length}`),k(t.length===e.length,()=>`paddings.shape[0] ${t.length} must be equal to [blockShape] ${e.length}`),k(s.shape.reduce((i,o,l)=>l>0&&l<=e.length?i&&(o+t[l-1][0]+t[l-1][1])%e[l-1]===0:i,!0),()=>`input spatial dimensions ${s.shape.slice(1)} with paddings ${t.toString()} must be divisible by blockShapes ${e.toString()}`);let r={x:s},a={blockShape:e,paddings:t};return R.runKernel(Kh,r,a)}var ub=_({spaceToBatchND_:f$});function g$(n,e,t,s,r,a,i){r==null&&(r=[1,1]),a==null&&(a=1),s===0&&(s="valid");let o=N(n,"x","maxPool"),l=o,u=!1;o.rank===3&&(u=!0,l=D(o,[1,o.shape[0],o.shape[1],o.shape[2]])),k($t(a,r),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${a} and dilations '${r}'`);let c=vn(l.shape,e,a,r,s),h=[c.dilationHeight,c.dilationWidth],d;s==="same"?d=b$([c.filterHeight,c.filterWidth],h):d=[[0,0],[0,0]];let p=h[0]===1&&h[1]===1,[f,g]=m$([c.inHeight,c.inWidth],h,d),b=p?s:"valid",m=p?l:ub(l,h,f),x=(t==="avg"?()=>Xm(m,e,a,b,i):()=>ib(m,e,a,b,i))(),y=p?x:Zm(x,h,g);return u?D(y,[y.shape[1],y.shape[2],y.shape[3]]):y}function m$(n,e,t){let s=t.map(c=>c[0]),r=t.map(c=>c[1]),a=n.concat(s,r),i=e.map((c,h)=>(c-a[h]%c)%c),o=r.map((c,h)=>c+i[h]),l=e.map((c,h)=>[s[h],o[h]]),u=e.map((c,h)=>[0,i[h]]);return[l,u]}function b$(n,e){let t=n.map((a,i)=>a+(a-1)*(e[i]-1)).map(a=>a-1),s=t.map(a=>Math.floor(a/2)),r=t.map((a,i)=>a-s[i]);return t.map((a,i)=>[s[i],r[i]])}var x$=_({pool_:g$});function y$(n,e){let t=N(n,"x","prelu"),s=N(e,"alpha","prelu"),r={x:t,alpha:s};return R.runKernel(zh,r)}var cb=_({prelu_:y$});function w$(n,e=null,t=!1){let s=N(n,"x","prod");s.dtype==="bool"&&(s=re(s,"int32"));let r={x:s},a={axis:e,keepDims:t};return R.runKernel(Ph,r,a)}var v$=_({prod_:w$}),hb={exports:{}};hb.exports;(function(n){(function(e,t,s){function r(l){var u=this,c=o();u.next=function(){var h=2091639*u.s0+u.c*23283064365386963e-26;return u.s0=u.s1,u.s1=u.s2,u.s2=h-(u.c=h|0)},u.c=1,u.s0=c(" "),u.s1=c(" "),u.s2=c(" "),u.s0-=c(l),u.s0<0&&(u.s0+=1),u.s1-=c(l),u.s1<0&&(u.s1+=1),u.s2-=c(l),u.s2<0&&(u.s2+=1),c=null}function a(l,u){return u.c=l.c,u.s0=l.s0,u.s1=l.s1,u.s2=l.s2,u}function i(l,u){var c=new r(l),h=u&&u.state,d=c.next;return d.int32=function(){return c.next()*4294967296|0},d.double=function(){return d()+(d()*2097152|0)*11102230246251565e-32},d.quick=d,h&&(typeof h=="object"&&a(h,c),d.state=function(){return a(c,{})}),d}function o(){var l=4022871197,u=function(c){c=String(c);for(var h=0;h<c.length;h++){l+=c.charCodeAt(h);var d=.02519603282416938*l;l=d>>>0,d-=l,d*=l,l=d>>>0,d-=l,l+=d*4294967296}return(l>>>0)*23283064365386963e-26};return u}t&&t.exports?t.exports=i:s&&s.amd?s(function(){return i}):this.alea=i})($r,n,!1)})(hb);var k$=hb.exports,db={exports:{}};db.exports;(function(n){(function(e,t,s){function r(o){var l=this,u="";l.x=0,l.y=0,l.z=0,l.w=0,l.next=function(){var h=l.x^l.x<<11;return l.x=l.y,l.y=l.z,l.z=l.w,l.w^=l.w>>>19^h^h>>>8},o===(o|0)?l.x=o:u+=o;for(var c=0;c<u.length+64;c++)l.x^=u.charCodeAt(c)|0,l.next()}function a(o,l){return l.x=o.x,l.y=o.y,l.z=o.z,l.w=o.w,l}function i(o,l){var u=new r(o),c=l&&l.state,h=function(){return(u.next()>>>0)/4294967296};return h.double=function(){do var d=u.next()>>>11,p=(u.next()>>>0)/4294967296,f=(d+p)/(1<<21);while(f===0);return f},h.int32=u.next,h.quick=h,c&&(typeof c=="object"&&a(c,u),h.state=function(){return a(u,{})}),h}t&&t.exports?t.exports=i:s&&s.amd?s(function(){return i}):this.xor128=i})($r,n,!1)})(db);var I$=db.exports,pb={exports:{}};pb.exports;(function(n){(function(e,t,s){function r(o){var l=this,u="";l.next=function(){var h=l.x^l.x>>>2;return l.x=l.y,l.y=l.z,l.z=l.w,l.w=l.v,(l.d=l.d+362437|0)+(l.v=l.v^l.v<<4^(h^h<<1))|0},l.x=0,l.y=0,l.z=0,l.w=0,l.v=0,o===(o|0)?l.x=o:u+=o;for(var c=0;c<u.length+64;c++)l.x^=u.charCodeAt(c)|0,c==u.length&&(l.d=l.x<<10^l.x>>>4),l.next()}function a(o,l){return l.x=o.x,l.y=o.y,l.z=o.z,l.w=o.w,l.v=o.v,l.d=o.d,l}function i(o,l){var u=new r(o),c=l&&l.state,h=function(){return(u.next()>>>0)/4294967296};return h.double=function(){do var d=u.next()>>>11,p=(u.next()>>>0)/4294967296,f=(d+p)/(1<<21);while(f===0);return f},h.int32=u.next,h.quick=h,c&&(typeof c=="object"&&a(c,u),h.state=function(){return a(u,{})}),h}t&&t.exports?t.exports=i:s&&s.amd?s(function(){return i}):this.xorwow=i})($r,n,!1)})(pb);var S$=pb.exports,fb={exports:{}};fb.exports;(function(n){(function(e,t,s){function r(o){var l=this;l.next=function(){var c=l.x,h=l.i,d,p;return d=c[h],d^=d>>>7,p=d^d<<24,d=c[h+1&7],p^=d^d>>>10,d=c[h+3&7],p^=d^d>>>3,d=c[h+4&7],p^=d^d<<7,d=c[h+7&7],d=d^d<<13,p^=d^d<<9,c[h]=p,l.i=h+1&7,p};function u(c,h){var d,p=[];if(h===(h|0))p[0]=h;else for(h=""+h,d=0;d<h.length;++d)p[d&7]=p[d&7]<<15^h.charCodeAt(d)+p[d+1&7]<<13;for(;p.length<8;)p.push(0);for(d=0;d<8&&p[d]===0;++d);for(d==8?p[7]=-1:p[d],c.x=p,c.i=0,d=256;d>0;--d)c.next()}u(l,o)}function a(o,l){return l.x=o.x.slice(),l.i=o.i,l}function i(o,l){o==null&&(o=+new Date);var u=new r(o),c=l&&l.state,h=function(){return(u.next()>>>0)/4294967296};return h.double=function(){do var d=u.next()>>>11,p=(u.next()>>>0)/4294967296,f=(d+p)/(1<<21);while(f===0);return f},h.int32=u.next,h.quick=h,c&&(c.x&&a(c,u),h.state=function(){return a(u,{})}),h}t&&t.exports?t.exports=i:s&&s.amd?s(function(){return i}):this.xorshift7=i})($r,n,!1)})(fb);var C$=fb.exports,gb={exports:{}};gb.exports;(function(n){(function(e,t,s){function r(o){var l=this;l.next=function(){var c=l.w,h=l.X,d=l.i,p,f;return l.w=c=c+1640531527|0,f=h[d+34&127],p=h[d=d+1&127],f^=f<<13,p^=p<<17,f^=f>>>15,p^=p>>>12,f=h[d]=f^p,l.i=d,f+(c^c>>>16)|0};function u(c,h){var d,p,f,g,b,m=[],x=128;for(h===(h|0)?(p=h,h=null):(h=h+"\0",p=0,x=Math.max(x,h.length)),f=0,g=-32;g<x;++g)h&&(p^=h.charCodeAt((g+32)%h.length)),g===0&&(b=p),p^=p<<10,p^=p>>>15,p^=p<<4,p^=p>>>13,g>=0&&(b=b+1640531527|0,d=m[g&127]^=p+b,f=d==0?f+1:0);for(f>=128&&(m[(h&&h.length||0)&127]=-1),f=127,g=512;g>0;--g)p=m[f+34&127],d=m[f=f+1&127],p^=p<<13,d^=d<<17,p^=p>>>15,d^=d>>>12,m[f]=p^d;c.w=b,c.X=m,c.i=f}u(l,o)}function a(o,l){return l.i=o.i,l.w=o.w,l.X=o.X.slice(),l}function i(o,l){o==null&&(o=+new Date);var u=new r(o),c=l&&l.state,h=function(){return(u.next()>>>0)/4294967296};return h.double=function(){do var d=u.next()>>>11,p=(u.next()>>>0)/4294967296,f=(d+p)/(1<<21);while(f===0);return f},h.int32=u.next,h.quick=h,c&&(c.X&&a(c,u),h.state=function(){return a(u,{})}),h}t&&t.exports?t.exports=i:s&&s.amd?s(function(){return i}):this.xor4096=i})($r,n,!1)})(gb);var $$=gb.exports,mb={exports:{}};mb.exports;(function(n){(function(e,t,s){function r(o){var l=this,u="";l.next=function(){var h=l.b,d=l.c,p=l.d,f=l.a;return h=h<<25^h>>>7^d,d=d-p|0,p=p<<24^p>>>8^f,f=f-h|0,l.b=h=h<<20^h>>>12^d,l.c=d=d-p|0,l.d=p<<16^d>>>16^f,l.a=f-h|0},l.a=0,l.b=0,l.c=-1640531527,l.d=1367130551,o===Math.floor(o)?(l.a=o/4294967296|0,l.b=o|0):u+=o;for(var c=0;c<u.length+20;c++)l.b^=u.charCodeAt(c)|0,l.next()}function a(o,l){return l.a=o.a,l.b=o.b,l.c=o.c,l.d=o.d,l}function i(o,l){var u=new r(o),c=l&&l.state,h=function(){return(u.next()>>>0)/4294967296};return h.double=function(){do var d=u.next()>>>11,p=(u.next()>>>0)/4294967296,f=(d+p)/(1<<21);while(f===0);return f},h.int32=u.next,h.quick=h,c&&(typeof c=="object"&&a(c,u),h.state=function(){return a(u,{})}),h}t&&t.exports?t.exports=i:s&&s.amd?s(function(){return i}):this.tychei=i})($r,n,!1)})(mb);var N$=mb.exports,R1={exports:{}},T$={},E$=Object.freeze(Object.defineProperty({__proto__:null,default:T$},Symbol.toStringTag,{value:"Module"})),R$=DI(E$);(function(n){(function(e,t,s){var r=256,a=6,i=52,o="random",l=s.pow(r,a),u=s.pow(2,i),c=u*2,h=r-1,d;function p(w,v,I){var S=[];v=v==!0?{entropy:!0}:v||{};var C=m(b(v.entropy?[w,y(t)]:w??x(),3),S),$=new f(S),T=function(){for(var O=$.g(a),M=l,L=0;O<u;)O=(O+L)*r,M*=r,L=$.g(1);for(;O>=c;)O/=2,M/=2,L>>>=1;return(O+L)/M};return T.int32=function(){return $.g(4)|0},T.quick=function(){return $.g(4)/4294967296},T.double=T,m(y($.S),t),(v.pass||I||function(O,M,L,B){return B&&(B.S&&g(B,$),O.state=function(){return g($,{})}),L?(s[o]=O,M):O})(T,C,"global"in v?v.global:this==s,v.state)}function f(w){var v,I=w.length,S=this,C=0,$=S.i=S.j=0,T=S.S=[];for(I||(w=[I++]);C<r;)T[C]=C++;for(C=0;C<r;C++)T[C]=T[$=h&$+w[C%I]+(v=T[C])],T[$]=v;(S.g=function(O){for(var M,L=0,B=S.i,P=S.j,U=S.S;O--;)M=U[B=h&B+1],L=L*r+U[h&(U[B]=U[P=h&P+M])+(U[P]=M)];return S.i=B,S.j=P,L})(r)}function g(w,v){return v.i=w.i,v.j=w.j,v.S=w.S.slice(),v}function b(w,v){var I=[],S=typeof w,C;if(v&&S=="object")for(C in w)try{I.push(b(w[C],v-1))}catch{}return I.length?I:S=="string"?w:w+"\0"}function m(w,v){for(var I=w+"",S,C=0;C<I.length;)v[h&C]=h&(S^=v[h&C]*19)+I.charCodeAt(C++);return y(v)}function x(){try{var w;return d&&(w=d.randomBytes)?w=w(r):(w=new Uint8Array(r),(e.crypto||e.msCrypto).getRandomValues(w)),y(w)}catch{var v=e.navigator,I=v&&v.plugins;return[+new Date,e,I,e.screen,y(t)]}}function y(w){return String.fromCharCode.apply(0,w)}if(m(s.random(),t),n.exports){n.exports=p;try{d=R$}catch{}}else s["seed"+o]=p})(typeof self<"u"?self:$r,[],Math)})(R1);var A$=R1.exports,F$=k$,D$=I$,_$=S$,O$=C$,M$=$$,L$=N$,Rr=A$;Rr.alea=F$;Rr.xor128=D$;Rr.xorwow=_$;Rr.xorshift7=O$;Rr.xor4096=M$;Rr.tychei=L$;var vo=Rr;var bl=class{constructor(e,t,s,r,a){this.mean=e,this.stdDev=t,this.dtype=s,this.nextVal=NaN,this.truncated=r,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let i=a||Math.random();this.random=vo.alea(i.toString())}nextValue(){if(!isNaN(this.nextVal)){let r=this.nextVal;return this.nextVal=NaN,r}let e,t,s=!1;for(;!s;){let r,a,i;do r=2*this.random()-1,a=2*this.random()-1,i=r*r+a*a;while(i>=1||i===0);let o=Math.sqrt(-2*Math.log(i)/i);e=this.mean+this.stdDev*r*o,t=this.mean+this.stdDev*a*o,(!this.truncated||this.isValidTruncated(e))&&(s=!0)}return(!this.truncated||this.isValidTruncated(t))&&(this.nextVal=this.convertValue(t)),this.convertValue(e)}convertValue(e){return this.dtype==null||this.dtype==="float32"?e:Math.round(e)}isValidTruncated(e){return e<=this.upper&&e>=this.lower}};var Dp=class{constructor(e=0,t=1,s,r){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=e,this.range=t-e,this.dtype=s,r==null&&(r=Math.random()),typeof r=="number"&&(r=r.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${e} - ${t} <= 1 and dtype is not float`);this.random=vo.alea(r)}convertValue(e){return this.canReturnFloat()?e:Math.round(e)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function z$(n,e=0,t=1,s,r){if(ms(n),s!=null&&s==="bool")throw new Error(`Unsupported data type ${s}`);let a=new bl(e,t,s,!1,r),i=ve(n,s);for(let o=0;o<i.values.length;o++)i.values[o]=a.nextValue();return i.toTensor()}var P$=_({randomNormal_:z$});function B$(n,e=0,t=1,s="float32",r){ms(n);let a=ve(n,s),i=new Dp(e,t,null,r);for(let o=0;o<a.values.length;o++)a.values[o]=i.nextValue();return a.toTensor()}var ko=_({randomUniform_:B$});function Ya(n,e,t=1,s="float32"){if(t===0)throw new Error("Cannot have a step of zero");let r={start:n,stop:e,step:t,dtype:s};return R.runKernel(Fm,{},r)}function W$(n){let e={input:N(n,"input","real")};return R.runKernel(Dm,e)}var xl=_({real_:W$});function U$(n){let e={x:N(n,"x","reciprocal")};return R.runKernel(Qi,e)}var V$=_({reciprocal_:U$});function G$(n){let e={x:N(n,"x","relu")};return R.runKernel(Ji,e)}var Ar=_({relu_:G$});function H$(n){let e={x:N(n,"x","relu6")};return R.runKernel(eo,e)}var A1=_({relu6_:H$});function j$(n,e){let t={x:N(n,"x","reverse")},s={dims:e};return R.runKernel(Vh,t,s)}var mr=_({reverse_:j$});function K$(n){let e={x:N(n,"x","round")};return R.runKernel(to,e)}var F1=_({round_:K$});function q$(n){let e={x:N(n,"x","rsqrt","float32")};return R.runKernel(no,e)}var D1=_({rsqrt_:q$});function X$(n){let e={x:N(n,"x","selu")};return R.runKernel(so,e)}var _1=_({selu_:X$});function Y$(n,e,t,s,r,a=[1,1],i="NHWC"){let o=N(n,"x","separableConv2d"),l=N(e,"depthwiseFilter","separableConv2d"),u=N(t,"pointwiseFilter","separableConv2d"),c=o,h=!1;if(o.rank===3&&(h=!0,c=D(o,[1,o.shape[0],o.shape[1],o.shape[2]])),i==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");k(c.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${c.rank}.`),k(l.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${l.rank}.`),k(u.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${l.rank}.`),k(u.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${u.shape[0]}.`),k(u.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${u.shape[1]}.`);let d=l.shape[2],p=l.shape[3];k(u.shape[2]===d*p,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${d*p}, but got ${u.shape[2]}.`);let f=eb(c,l,s,r,i,a),g=gr(f,u,1,"valid",i);return h?D(g,[g.shape[1],g.shape[2],g.shape[3]]):g}var O1=_({separableConv2d_:Y$});function Z$(n){let e={x:N(n,"x","sign")};return R.runKernel(io,e)}var Q$=_({sign_:Z$});function J$(n){let e={x:N(n,"x","sin","float32")};return R.runKernel(ro,e)}var M1=_({sin_:J$});function eN(n){let e={x:N(n,"x","sinh")};return R.runKernel(ao,e)}var L1=_({sinh_:eN});function tN(n,e,t){let s=N(n,"x","slice1d");return k(s.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${s.rank} tensor`),Be(s,[e],[t])}var bb=_({slice1d_:tN});function nN(n,e,t){let s=N(n,"x","slice2d");return k(s.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${s.rank} tensor`),Be(s,e,t)}var z1=_({slice2d_:nN});function sN(n,e,t){let s=N(n,"x","slice3d");return k(s.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${s.rank} tensor`),Be(s,e,t)}var xb=_({slice3d_:sN});function rN(n,e,t){let s=N(n,"x","slice4d");return k(s.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${s.rank} tensor`),Be(s,e,t)}var yl=_({slice4d_:rN});function aN(n,e=-1){let t=N(n,"logits","softmax","float32");if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${t.rank} and dim was ${e}`);let s={logits:t},r={dim:e};return R.runKernel(Xh,s,r)}var yb=_({softmax_:aN});function iN(n){k(n.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${n.dtype}.`);let e={input:n};return R.runKernel(vm,e)}var P1=_({fft_:iN});function oN(n){k(n.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${n.dtype}.`);let e={input:n};return R.runKernel(Sm,e)}var _p=_({ifft_:oN});function lN(n){let e=n.shape[n.shape.length-1],t=n.size/e,s;if(e<=2){let r=D(n,[t,e]);s=_p(r)}else{let r=[t,2*(e-1)],a=D(xl(n),[t,e]),i=D(sb(n),[t,e]),o=mr(Be(a,[0,1],[t,e-2]),1),l=A(mr(Be(i,[0,1],[t,e-2]),1),Re(-1)),u=Pt([a,o],1),c=Pt([i,l],1),h=D(ea(u,c),[r[0],r[1]]);s=_p(h)}if(s=xl(s),n.rank===3&&n.shape[0]!==0){let r=s,a=n.shape[0];s=D(s,[a,s.shape[0]/a,s.shape[1]]),r.dispose()}return s}var uN=_({irfft_:lN});function cN(n,e,t=0){let s={x:N(n,"x","split")},r={numOrSizeSplits:e,axis:t};return R.runKernel(qh,s,r)}var rn=_({split_:cN});function hN(n,e){k(n.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${n.dtype}`);let t=n.shape[n.shape.length-1],s=n.size/t,r;if(e!=null&&e<t){let f=n.shape.map(b=>0),g=n.shape.map(b=>b);g[n.shape.length-1]=e,r=Be(n,f,g),t=e}else if(e!=null&&e>t){let f=n.shape.map(g=>g);f[n.shape.length-1]=e-t,r=Pt([n,mt(f)],n.shape.length-1),t=e}else r=n;let a=Ce(r),i=D(ea(r,a),[s,t]),o=P1(i),l=Math.floor(t/2)+1,u=xl(o),c=sb(o),h=rn(u,[l,t-l],u.shape.length-1),d=rn(c,[l,t-l],c.shape.length-1),p=r.shape.slice();return p[r.shape.length-1]=l,D(ea(h[0],d[0]),p)}var dN=_({rfft_:hN});function pN(n,e){let t=N(n,"a","squaredDifference"),s=N(e,"b","squaredDifference");[t,s]=st(t,s),be(t.shape,s.shape);let r={a:t,b:s},a={};return R.runKernel(co,r,a)}var fN=_({squaredDifference_:pN});function gN(n,e){let t=N(n,"x","squeeze","string_or_numeric");return D(t,Us(t.shape,e).newShape)}var Io=_({squeeze_:gN});function mN(n,e=0){let t=o1(n,"tensors","stack","string_or_numeric");k(t.length>=1,()=>"Pass at least one tensor to tf.stack"),t.length>0&&k(e<=t[0].rank,()=>"Axis must be <= rank of the tensor");let s=t,r={axis:e};return R.runKernel(Mh,s,r)}var An=_({stack_:mN});function bN(n,e=0){let t={x:N(n,"x","step")},s={alpha:e};return R.runKernel(mo,t,s)}var So=_({step_:bN});function xN(n,e,t,s,r=0,a=0,i=0,o=0,l=0){let u={x:N(n,"x","stridedSlice","string_or_numeric")},c={begin:e,end:t,strides:s,beginMask:r,endMask:a,ellipsisMask:i,newAxisMask:o,shrinkAxisMask:l};return R.runKernel(zm,u,c)}var yN=_({stridedSlice_:xN});function wN(n){let e={x:N(n,"x","tan","float32")};return R.runKernel(po,e)}var vN=_({tan_:wN});function Xt(n,e){Qg(n);let t=bo(n,e);if(t.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return xo(n,null,t,e)}function Nd(n,e,t){if(Qg(n),e!=null&&e.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let s=bo(n,t);if(s.length!==2&&s.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(s.length===1&&e==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return xo(n,e,s,t)}function kN(n,e,t){if(Qg(n),e!=null&&e.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let s=bo(n,t);if(s.length!==3&&s.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(s.length===1&&e==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return xo(n,e,s,t)}function B1(n,e,t){let s=e.rank>1?e.shape[e.rank-1]:1,r=e.rank>1?e.rank-1:1,a=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${t.shape}, indices.shape: ${e.shape}, shape: ${n}, sliceDim: ${s}, and batchDim: ${r}.`;if(t.rank<r)throw new Error(a+` update.rank < ${r}. `);if(n.length<s+(t.rank-r))throw new Error(a+` Output shape length < ${s+(t.rank-r)}`);if(t.rank!==r+n.length-s)throw new Error(a+` update.rank != ${r+n.length-s}`);for(let i=0;i<r;++i)if(t.shape[i]!==e.shape[i])throw new Error(a+` updates.shape[${i}] (${t.shape[i]}) != indices.shape[${i}] (${e.shape[i]}).`);for(let i=0;i<t.rank-r;++i)if(t.shape[i+r]!==n[i+s])throw new Error(a+` updates.shape[${i+r}] (${t.shape[i+r]}) != shape[${i+r}] (${n[i+r]})`)}function IN(n,e,t){if(e.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${e.rank}.`);if(n.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${n.rank}.`);if(e.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${e.dtype}`);if(t.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${t}`);if(t.length===0){if(e.size===0)throw new Error(`Indices specified for empty output. indices shape: ${e.shape}`);if(n.size===0)throw new Error(`Updates specified for empty output. updates shape: ${n.shape}`)}B1(t,e,n)}function Fr(n,e,t){let s=e.shape.length,r=s>1?e.shape[s-1]:1,a=t.length,i=1;for(let h=r;h<a;++h)i*=t[h];let o=r<1?1:r,l=V(e.shape)/o,u=[...le(t.slice(0,r)),1],c=V(t);return{sliceRank:r,numUpdates:l,sliceSize:i,strides:u,outputSize:c}}function SN(n,e=1,t=!0){let s=N(n,"x","topk");if(s.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let r=s.shape[s.shape.length-1];if(e<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${e}`);if(e>r)throw new Error(`'k' passed to topk() must be <= the last dimension (${r}) but got ${e}`);let a={x:s},i={k:e,sorted:t},[o,l]=R.runKernel(Pm,a,i);return{values:o,indices:l}}var CN=_({topk_:SN});function $N(n,e=0,t=1,s,r){if(ms(n),s!=null&&s==="bool")throw new Error("Unsupported data type $ { dtype }");let a=new bl(e,t,s,!0,r),i=ve(n,s);for(let o=0;o<i.values.length;o++)i.values[o]=a.nextValue();return i.toTensor()}var W1=_({truncatedNormal_:$N});function NN(n,e=0){let t=N(n,"x","unique","string_or_numeric");k(t.rank>0,()=>"The input tensor must be at least 1D");let s={x:t},r={axis:e},[a,i]=R.runKernel(Wm,s,r);return{values:a,indices:i}}var TN=_({unique_:NN});function EN(n,e,t){let s=N(n,"x","unsortedSegmentSum"),r=N(e,"segmentIds","unsortedSegmentSum","int32");k(Zr(t),()=>"numSegments must be of dtype int");let a={x:s,segmentIds:r},i={numSegments:t};return R.runKernel(Zh,a,i)}var U1=_({unsortedSegmentSum_:EN});function RN(n,e=0){let t=N(n,"x","unstack","string_or_numeric");k(e>=-t.shape.length&&e<t.shape.length,()=>`Axis = ${e} is not in [-${t.shape.length}, ${t.shape.length})`);let s={value:t},r={axis:e};return R.runKernel(Yh,s,r)}var br=_({unstack_:RN});function AN(n,e=!0,t,s){return R.makeVariable(n,e,t,s)}function V1(n,e){let t=[];for(let a=0;a<e.length;a++)e[a]&&t.push(a);let s=ve(n,"int32"),r=ve([t.length,n.length],"int32");for(let a=0;a<t.length;a++){let i=s.indexToLoc(t[a]),o=a*n.length;r.values.set(i,o)}return r.toTensor()}function FN(n,e,t){let s=N(n,"x","transpose");if(e==null&&(e=s.shape.map((i,o)=>o).reverse()),k(s.rank===e.length,()=>`Error in transpose: rank of input ${s.rank} must match length of perm ${e}.`),e.forEach(i=>{k(i>=0&&i<s.rank,()=>`All entries in 'perm' must be between 0 and ${s.rank-1} but got ${e}`)}),s.rank<=1)return s.clone();let r={x:s},a={perm:e};return s.dtype==="complex64"?F(()=>{let i=xl(s),o=sb(s);return i=R.runKernel(Kr,{x:i},a),o=R.runKernel(Kr,{x:o},a),t&&(o=nt(o)),ea(i,o)}):R.runKernel(Kr,r,a)}var Se=_({transpose_:FN});function DN(n,e){if(e==null)return n.shape.slice();if(Ae(n.shape,e))return e;if(n.shape.length===e.length){let t=[];for(let s=0;s<n.shape.length;s++)e[s]==null&&n.shape[s]!=null?t.push(n.shape[s]):t.push(e[s]);return t}return e}function _N(n,e,t,s){let r=N(n,"x","dropout");if(k(r.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${r.dtype} tensor instead.`),k(e>=0&&e<1,()=>`rate must be a float in the range [0, 1), but got ${e}.`),e===0)return n instanceof Ge?r.clone():r;let a=DN(r,t),i=1-e,o=de(rd(X(ko(a,0,1,"float32",s),i)),i);return A(r,o)}var ON=_({dropout_:_N});function MN(n,e,t,s,r,a="NHWC",i){let o=n;n.rank===3&&(o=D(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let l=e;l.rank===3&&(l=D(e,[1,e.shape[0],e.shape[1],e.shape[2]])),k(o.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${o.shape}.`),k(l.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${l.shape}.`),k(t.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${t}.`);let u=a==="NHWC"?o.shape[3]:o.shape[1],c=a==="NHWC"?l.shape[3]:l.shape[1];k(u===t[2],()=>`Error in conv2dDerFilter: depth of input ${u}) must match input depth in filter (${t[2]}.`),k(c===t[3],()=>`Error in conv2dDerFilter: depth of dy (${c}) must match output depth for filter (${t[3]}).`),Vt("conv2dDerFilter",r,i);let h={x:o,dy:l},d={strides:s,pad:r,dataFormat:a,dimRoundingMode:i,filterShape:t};return R.runKernel(cm,h,d)}var wb=_({conv2DBackpropFilter_:MN});function vb(n,e,t){if(t==null||t==="linear")return n;if(t==="relu")return A(n,So(e));throw new Error(`Cannot compute gradient for fused activation ${t}.`)}function kb(n,e){let t=e,s=pt(n.shape,e.shape);return s.length>0&&(t=ue(t,s)),D(t,n.shape)}function Ib(n,e,t,s){if(e==="linear")return n;if(e==="relu")return Ar(n);if(e==="elu")return nd(n);if(e==="relu6")return A1(n);if(e==="prelu")return cb(n,t);if(e==="leakyrelu")return rb(n,s);if(e==="sigmoid")return ba(n);throw new Error(`Unknown fused activation ${e}.`)}var Sb=(n,e)=>!(n>0)||e==="linear";function LN({x:n,filter:e,strides:t,pad:s,dataFormat:r="NHWC",dilations:a=[1,1],dimRoundingMode:i,bias:o,activation:l="linear",preluActivationWeights:u,leakyreluAlpha:c}){if(l=l||"linear",Sb(R.state.gradientDepth,l)===!1){k(r==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${r} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let I=gr(n,e,t,s,r,a,i);return o!=null&&(I=X(I,o)),Ib(I,l,u,c)}let h=N(n,"x","conv2d","float32"),d=N(e,"filter","conv2d","float32"),p=h,f=!1;h.rank===3&&(f=!0,p=D(h,[1,h.shape[0],h.shape[1],h.shape[2]])),k(p.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${p.rank}.`),k(d.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${d.rank}.`),Vt("fused conv2d",s,i);let g=r==="NHWC"?p.shape[3]:p.shape[1];k(d.shape[2]===g,()=>`Error in conv2d: depth of input (${g}) must match input depth for filter ${d.shape[2]}.`),k($t(t,a),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${t} and dilations '${a}'`);let b=wt(p.shape,d.shape,t,a,s,i),m;o!=null&&(m=N(o,"bias","fused conv2d"),[m]=st(m,h),r==="NHWC"?be(b.outShape,m.shape):(k(m.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${m.shape.length}.`),k(m.shape.length===0||m.shape[0]===b.outChannels||m.shape[0]===1,()=>`Error in fused conv2d: bias shape (${m.shape}) is not compatible with the number of output channels (${b.outChannels})`)));let x;if(u!=null){let I=u.shape;if(k(I.length<=1||I.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${I.length}.`),I.length===1)k(I[0]===1||I[0]===b.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${I}) is not compatible with the number of output channels (${b.outChannels}).`);else if(I.length===3)try{be(I,b.outShape)}catch{let S=`Error in fused conv2d: PReLU activation weights (${I}) is not compatible with the output shape of the conv2d (${b.outShape}).`;throw Error(S)}x=N(u,"prelu weights","fused conv2d")}let y=(I,S)=>{k(r==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${r} but only NHWC is currently supported.`);let[C,$,T,O]=S,M=vb(I,T,l);k(pr(a),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${a}'`);let L=Qm($.shape,M,C,t,s),B=wb($,M,C.shape,t,s),P=[L,B];if(O!=null){let U=kb(O,M);P.push(U)}return P},w={x:p,filter:d,bias:m,preluActivationWeights:x},v={strides:t,pad:s,dataFormat:r,dilations:a,dimRoundingMode:i,activation:l,leakyreluAlpha:c};return o==null?sa((I,S,C)=>{let $=R.runKernel(ll,w,v);return C([S,I,$]),f&&($=D($,[$.shape[1],$.shape[2],$.shape[3]])),{value:$,gradFunc:y}})(p,d):sa((I,S,C,$)=>{let T=R.runKernel(ll,w,v);return $([S,I,T,C]),f&&(T=D(T,[T.shape[1],T.shape[2],T.shape[3]])),{value:T,gradFunc:y}})(p,d,m)}var zN=_({fusedConv2d_:LN});function PN(n,e,t,s,r,a=[1,1],i){let o=n;n.rank===3&&(o=D(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let l=e;l.rank===3&&(l=D(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let u={x:o,dy:l},c={strides:s,pad:r,dimRoundingMode:i,dilations:a,filterShape:t};return R.runKernel(bm,u,c)}var BN=_({depthwiseConv2dNativeBackpropFilter_:PN});function WN(n,e,t,s,r,a=[1,1],i){let o=e,l=!1;e.rank===3&&(l=!0,o=D(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let u={dy:o,filter:t},c={strides:s,pad:r,dimRoundingMode:i,dilations:a,inputShape:n},h=R.runKernel(xm,u,c);return l?D(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var UN=_({depthwiseConv2dNativeBackpropInput_:WN});function VN({a:n,b:e,transposeA:t=!1,transposeB:s=!1,bias:r,activation:a="linear",preluActivationWeights:i,leakyreluAlpha:o=.2}){if(Sb(R.state.gradientDepth,a)===!1){let T=Ee(n,e,t,s);return r!=null&&(T=X(T,r)),Ib(T,a,i,o)}let l=N(n,"a","fused matMul"),u=N(e,"b","fused matMul");[l,u]=st(l,u);let c=t?l.shape[l.rank-2]:l.shape[l.rank-1],h=s?u.shape[u.rank-1]:u.shape[u.rank-2],d=t?l.shape[l.rank-1]:l.shape[l.rank-2],p=s?u.shape[u.rank-2]:u.shape[u.rank-1],f=l.shape.slice(0,-2),g=u.shape.slice(0,-2),b=V(f),m=V(g);k(c===h,()=>`Error in fused matMul: inner shapes (${c}) and (${h}) of Tensors with shapes ${l.shape} and ${u.shape} and transposeA=${t} and transposeB=${s} must match.`);let x=be(l.shape.slice(0,-2),u.shape.slice(0,-2)).concat([d,p]),y=t?D(l,[b,c,d]):D(l,[b,d,c]),w=s?D(u,[m,p,h]):D(u,[m,h,p]),v;r!=null&&(v=N(r,"bias","fused matMul"),[v]=st(v,l),be(x,v.shape));let I;i!=null&&(I=N(i,"prelu weights","fused matMul"));let S=(T,O)=>{let[M,L,B,P]=O,U=vb(D(T,B.shape),B,a),H,G;if(!t&&!s?(H=Ee(U,L,!1,!0),G=Ee(M,U,!0,!1)):!t&&s?(H=Ee(U,L,!1,!1),G=Ee(U,M,!0,!1)):t&&!s?(H=Ee(L,U,!1,!0),G=Ee(M,U,!1,!1)):(H=Ee(L,U,!0,!0),G=Ee(U,M,!0,!0)),r!=null){let j=kb(P,U);return[H,G,j]}else return[H,G]},C={a:y,b:w,bias:v,preluActivationWeights:I},$={transposeA:t,transposeB:s,activation:a,leakyreluAlpha:o};return r==null?sa((T,O,M)=>{let L=R.runKernel(ol,C,$);return M([T,O,L]),{value:D(L,x),gradFunc:S}})(y,w):sa((T,O,M,L)=>{let B=R.runKernel(ol,C,$);return L([T,O,B,M]),{value:D(B,x),gradFunc:S}})(y,w,v)}var qx=_({fusedMatMul_:VN});function GN(n,e,t,s,r="bilinear",a=0){let i=N(n,"image","cropAndResize"),o=N(e,"boxes","cropAndResize","float32"),l=N(t,"boxInd","cropAndResize","int32"),u=o.shape[0];k(i.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${i.rank}.`),k(o.rank===2&&o.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${u},4] but had shape ${o.shape}.`),k(l.rank===1&&l.shape[0]===u,()=>`Error in cropAndResize: boxInd must be have size [${u}] but had shape ${o.shape}.`),k(s.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${s.length}.`),k(s[0]>=1&&s[1]>=1,()=>`cropSize must be atleast [1,1], but was ${s}`),k(r==="bilinear"||r==="nearest",()=>`method must be bilinear or nearest, but was ${r}`);let c={image:i,boxes:o,boxInd:l},h={method:r,extrapolationValue:a,cropSize:s};return R.runKernel(fm,c,h)}var HN=_({cropAndResize_:GN});function jN(n){let e=N(n,"image","flipLeftRight","float32");k(e.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${e.rank}.`);let t={image:e};return R.runKernel(Im,t,{})}var KN=_({flipLeftRight_:jN});function qN(n){let e=N(n,"image","grayscaleToRGB"),t=e.rank-1,s=e.shape[t];k(e.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${e.rank}.`),k(s===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${s}.`);let r=new Array(e.rank);return r.fill(1,0,t),r[t]=3,Nn(e,r)}var XN=_({grayscaleToRGB_:qN});function YN(n){let e=N(n,"image","RGBToGrayscale"),t=e.rank-1,s=e.shape[t];k(e.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${e.rank}.`),k(s===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${s}.`);let r=e.dtype,a=re(e,"float32"),i=Xt([.2989,.587,.114]),o;switch(e.rank){case 2:o=Ea("ij,j->i",a,i);break;case 3:o=Ea("ijk,k->ij",a,i);break;case 4:o=Ea("ijkl,l->ijk",a,i);break;case 5:o=Ea("ijklm,m->ijkl",a,i);break;case 6:o=Ea("ijklmn,n->ijklm",a,i);break;default:throw new Error("Not a valid tensor rank.")}return o=Lt(o,-1),re(o,r)}var ZN=_({rgbToGrayscale_:YN});function QN(n,e,t=0,s=.5){let r=N(n,"image","rotateWithOffset","float32");k(r.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${r.rank}.`);let a={image:r},i={radians:e,fillValue:t,center:s};return R.runKernel(Um,a,i)}var JN=_({rotateWithOffset_:QN});function ya(n,e,t,s,r,a){s==null&&(s=.5),r==null&&(r=Number.NEGATIVE_INFINITY),a==null&&(a=0);let i=n.shape[0];return t=Math.min(t,i),k(0<=s&&s<=1,()=>`iouThreshold must be in [0, 1], but was '${s}'`),k(n.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${n.rank}'`),k(n.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${n.shape[1]}`),k(e.rank===1,()=>"scores must be a 1D tensor"),k(e.shape[0]===i,()=>`scores has incompatible shape with boxes. Expected ${i}, but was ${e.shape[0]}`),k(0<=a&&a<=1,()=>`softNmsSigma must be in [0, 1], but was '${a}'`),{maxOutputSize:t,iouThreshold:s,scoreThreshold:r,softNmsSigma:a}}function eT(n,e,t,s=.5,r=Number.NEGATIVE_INFINITY){let a=N(n,"boxes","nonMaxSuppression","float32"),i=N(e,"scores","nonMaxSuppression","float32"),o=ya(a,i,t,s,r);t=o.maxOutputSize,s=o.iouThreshold,r=o.scoreThreshold;let l={maxOutputSize:t,iouThreshold:s,scoreThreshold:r};return R.runKernel(Em,{boxes:a,scores:i},l)}var tT=_({nonMaxSuppression_:eT});function nT(n,e,t){let s=sT(n,e,t),r=s<0?-(s+1):s;n.splice(r,0,e)}function sT(n,e,t){return aT(n,e,t||rT)}function rT(n,e){return n>e?1:n<e?-1:0}function aT(n,e,t){let s=0,r=n.length,a=0,i=!1;for(;s<r;){a=s+(r-s>>>1);let o=t(e,n[a]);o>0?s=a+1:(r=a,i=!o)}return i?s:-s-1}function Cb(n,e,t,s,r){return Tb(n,e,t,s,r,0)}function $b(n,e,t,s,r,a){return Tb(n,e,t,s,r,0,!1,a,!0)}function Nb(n,e,t,s,r,a){return Tb(n,e,t,s,r,a,!0)}function Tb(n,e,t,s,r,a,i=!1,o=!1,l=!1){let u=[];for(let b=0;b<e.length;b++)e[b]>r&&u.push({score:e[b],boxIndex:b,suppressBeginIndex:0});u.sort(Xx);let c=a>0?-.5/a:0,h=[],d=[];for(;h.length<t&&u.length>0;){let b=u.pop(),{score:m,boxIndex:x,suppressBeginIndex:y}=b;if(m<r)break;let w=!1;for(let v=h.length-1;v>=y;--v){let I=iT(n,x,h[v]);if(I>=s){w=!0;break}if(b.score=b.score*oT(s,c,I),b.score<=r)break}b.suppressBeginIndex=h.length,w||(b.score===m?(h.push(x),d.push(b.score)):b.score>r&&nT(u,b,Xx))}let p=h.length,f=t-p;o&&f>0&&(h.push(...new Array(f).fill(0)),d.push(...new Array(f).fill(0)));let g={selectedIndices:h};return i&&(g.selectedScores=d),l&&(g.validOutputs=p),g}function iT(n,e,t){let s=n.subarray(e*4,e*4+4),r=n.subarray(t*4,t*4+4),a=Math.min(s[0],s[2]),i=Math.min(s[1],s[3]),o=Math.max(s[0],s[2]),l=Math.max(s[1],s[3]),u=Math.min(r[0],r[2]),c=Math.min(r[1],r[3]),h=Math.max(r[0],r[2]),d=Math.max(r[1],r[3]),p=(o-a)*(l-i),f=(h-u)*(d-c);if(p<=0||f<=0)return 0;let g=Math.max(a,u),b=Math.max(i,c),m=Math.min(o,h),x=Math.min(l,d),y=Math.max(m-g,0)*Math.max(x-b,0);return y/(p+f-y)}function oT(n,e,t){let s=Math.exp(e*t*t);return t<=n?s:0}function Xx(n,e){return n.score-e.score||n.score===e.score&&e.boxIndex-n.boxIndex}async function lT(n,e,t,s=.5,r=Number.NEGATIVE_INFINITY){let a=N(n,"boxes","nonMaxSuppressionAsync"),i=N(e,"scores","nonMaxSuppressionAsync"),o=ya(a,i,t,s,r);t=o.maxOutputSize,s=o.iouThreshold,r=o.scoreThreshold;let l=await Promise.all([a.data(),i.data()]),u=l[0],c=l[1],{selectedIndices:h}=Cb(u,c,t,s,r);return a!==n&&a.dispose(),i!==e&&i.dispose(),Xt(h,"int32")}var uT=lT;function cT(n,e,t,s=.5,r=Number.NEGATIVE_INFINITY,a=0){let i=N(n,"boxes","nonMaxSuppression"),o=N(e,"scores","nonMaxSuppression"),l=ya(i,o,t,s,r,a);t=l.maxOutputSize,s=l.iouThreshold,r=l.scoreThreshold,a=l.softNmsSigma;let u={boxes:i,scores:o},c={maxOutputSize:t,iouThreshold:s,scoreThreshold:r,softNmsSigma:a},h=R.runKernel(Am,u,c);return{selectedIndices:h[0],selectedScores:h[1]}}var hT=_({nonMaxSuppressionWithScore_:cT});async function dT(n,e,t,s=.5,r=Number.NEGATIVE_INFINITY,a=0){let i=N(n,"boxes","nonMaxSuppressionAsync"),o=N(e,"scores","nonMaxSuppressionAsync"),l=ya(i,o,t,s,r,a);t=l.maxOutputSize,s=l.iouThreshold,r=l.scoreThreshold,a=l.softNmsSigma;let u=await Promise.all([i.data(),o.data()]),c=u[0],h=u[1],{selectedIndices:d,selectedScores:p}=Nb(c,h,t,s,r,a);return i!==n&&i.dispose(),o!==e&&o.dispose(),{selectedIndices:Xt(d,"int32"),selectedScores:Xt(p)}}var pT=dT;function fT(n,e,t,s=.5,r=Number.NEGATIVE_INFINITY,a=!1){let i=N(n,"boxes","nonMaxSuppression"),o=N(e,"scores","nonMaxSuppression"),l=ya(i,o,t,s,r,null),u=l.maxOutputSize,c=l.iouThreshold,h=l.scoreThreshold,d={boxes:i,scores:o},p={maxOutputSize:u,iouThreshold:c,scoreThreshold:h,padToMaxOutputSize:a},f=R.runKernel(Rm,d,p);return{selectedIndices:f[0],validOutputs:f[1]}}var gT=_({nonMaxSuppressionPadded_:fT});async function mT(n,e,t,s=.5,r=Number.NEGATIVE_INFINITY,a=!1){let i=N(n,"boxes","nonMaxSuppressionAsync"),o=N(e,"scores","nonMaxSuppressionAsync"),l=ya(i,o,t,s,r,null),u=l.maxOutputSize,c=l.iouThreshold,h=l.scoreThreshold,[d,p]=await Promise.all([i.data(),o.data()]),{selectedIndices:f,validOutputs:g}=$b(d,p,u,c,h,a);return i!==n&&i.dispose(),o!==e&&o.dispose(),{selectedIndices:Xt(f,"int32"),validOutputs:Re(g,"int32")}}var bT=mT;function xT(n,e,t=!1,s=!1){let r=N(n,"images","resizeBilinear");k(r.rank===3||r.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${r.rank}.`),k(e.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${e}.`),k(s===!1||t===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let a=r,i=!1;r.rank===3&&(i=!0,a=D(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let o={images:a},l={alignCorners:t,halfPixelCenters:s,size:e},u=R.runKernel(Uh,o,l);return i?D(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var G1=_({resizeBilinear_:xT});function yT(n,e,t=!1,s=!1){let r=N(n,"images","resizeNearestNeighbor");k(r.rank===3||r.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${r.rank}.`),k(e.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${e}.`),k(r.dtype==="float32"||r.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),k(s===!1||t===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let a=r,i=!1;r.rank===3&&(i=!0,a=D(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let o={images:a},l={alignCorners:t,halfPixelCenters:s,size:e},u=R.runKernel(Wh,o,l);return i?D(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var H1=_({resizeNearestNeighbor_:yT});function wT(n,e="binary",t=!1,s=.5){let r=N(n,"image","threshold"),a=.2989,i=.587,o=.114,l=r.shape[0]*r.shape[1],u=A(Xt([s]),255),c,h,d,p;if(k(r.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${r.rank}.`),k(r.shape[2]===3||r.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${r.shape[2]}.`),k(r.dtype==="int32"||r.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${r.dtype}.`),k(e==="otsu"||e==="binary",()=>`Method must be binary or otsu, but was ${e}`),r.shape[2]===3){[c,h,d]=rn(r,[1,1,1],-1);let g=A(c,a),b=A(h,i),m=A(d,o);p=X(X(g,b),m)}else p=n;if(e==="otsu"){let g=xS(re(F1(p),"int32"),jt([]),256);u=vT(g,l)}let f=t?xa(p,u):un(p,u);return re(A(f,255),"int32")}function vT(n,e){let t=Xt([-1]),s=Xt([0]),r=Xt([0]),a,i,o,l,u,c;for(let h=0;h<n.size-1;h++){a=Be(n,0,h+1),i=Be(n,h+1),u=de(ue(a),e),c=de(ue(i),e);let d=ue(A(a,Ya(0,a.size)));o=de(d,ue(a));let p=td(i.shape,a.size),f=X(Ya(0,i.size),p),g=A(i,f);l=de(ue(g),ue(i));let b=pe(o,l),m=pe(o,l),x=A(u,c);r=A(A(x,b),m);let y=un(r,s);s=Ft(y,r,s),t=Ft(y,Xt([h]),t)}return t}var kT=_({threshold_:wT});function IT(n,e,t="nearest",s="constant",r=0,a){let i=N(n,"image","transform","float32"),o=N(e,"transforms","transform","float32");k(i.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${i.rank}.`),k(o.rank===2&&(o.shape[0]===i.shape[0]||o.shape[0]===1)&&o.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),k(a==null||a.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${a}.`);let l={image:i,transforms:o},u={interpolation:t,fillMode:s,fillValue:r,outputShape:a};return R.runKernel(Bm,l,u)}var ST=_({transform_:IT});function CT(n,e,t){let s=N(n,"a","bandPart");k(s.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${s.rank}.`);let r=s.shape,[a,i]=s.shape.slice(-2),o,l;typeof e=="number"?(k(e%1===0,()=>`bandPart(): numLower must be an integer, got ${e}.`),k(e<=a,()=>`bandPart(): numLower (${e}) must not be greater than the number of rows (${a}).`),o=N(e<0?a:e,"numLower","bandPart")):(k(e.dtype==="int32",()=>"bandPart(): numLower's dtype must be an int32."),o=Ft(gl(e,0),a,Xa(e,a))),typeof t=="number"?(k(t%1===0,()=>`bandPart(): numUpper must be an integer, got ${t}.`),k(t<=i,()=>`bandPart(): numUpper (${t}) must not be greater than the number of columns (${i}).`),l=N(t<0?i:t,"numUpper","bandPart")):(k(t.dtype==="int32",()=>"bandPart(): numUpper's dtype must be an int32."),l=Ft(gl(t,0),i,Xa(t,i)));let u=D(Ya(0,a,1,"int32"),[-1,1]),c=Ya(0,i,1,"int32"),h=pe(u,c),d=cs(xa(h,o),Er(h,nt(l))),p=mt([a,i],s.dtype);return D(An(br(D(s,[-1,a,i])).map(f=>Ft(d,f,p))),r)}var $T=_({bandPart_:CT});function NT(n){let e;if(Array.isArray(n)){e=!1,k(n!=null&&n.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let r=n[0].shape[0];for(let a=1;a<n.length;++a)k(n[a].shape[0]===r,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${n[a].shape[0]} vs. ${r})`)}else e=!0,n=rn(n,n.shape[0],0).map(r=>Io(r,[0]));k(n.length<=n[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${n.length}) exceeds number of dimensions (${n[0].shape[0]}).`);let t=[],s=n;for(let r=0;r<n.length;++r)t.push(R.tidy(()=>{let a=s[r];if(r>0)for(let i=0;i<r;++i){let o=A(ue(A(t[i],a)),t[i]);a=pe(a,o)}return de(a,sd(a,"euclidean"))}));return e?An(t,0):t}var TT=_({gramSchmidt_:NT});function ET(n,e=!1){if(k(n.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${n.rank}`),n.rank===2)return Yx(n,e);{let t=n.shape.slice(0,n.shape.length-2).reduce((l,u)=>l*u),s=br(D(n,[t,n.shape[n.shape.length-2],n.shape[n.shape.length-1]]),0),r=[],a=[];s.forEach(l=>{let[u,c]=Yx(l,e);r.push(u),a.push(c)});let i=D(An(r,0),n.shape),o=D(An(a,0),n.shape);return[i,o]}}function Yx(n,e=!1){return R.tidy(()=>{k(n.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${n.shape.length}D Tensor.`);let t=n.shape[0],s=n.shape[1],r=S1(t),a=or(n),i=Nd([[1]],[1,1]),o=or(i),l=t>=s?s:t;for(let u=0;u<l;++u){let c=a,h=o,d=r;[o,a,r]=R.tidy(()=>{let p=Be(a,[u,u],[t-u,1]),f=sd(p),g=Be(a,[u,u],[1,1]),b=Ft(un(g,0),Nd([[-1]]),Nd([[1]])),m=pe(g,A(b,f)),x=de(p,m);x.shape[0]===1?o=or(i):o=Pt([i,Be(x,[1,0],[x.shape[0]-1,x.shape[1]])],0);let y=nt(de(Ee(b,m),f)),w=Be(a,[u,0],[t-u,s]),v=A(y,o),I=Se(o);if(u===0)a=pe(w,Ee(v,Ee(I,w)));else{let $=pe(w,Ee(v,Ee(I,w)));a=Pt([Be(a,[0,0],[u,s]),$],0)}let S=Se(v),C=Be(r,[0,u],[t,r.shape[1]-u]);if(u===0)r=pe(C,Ee(Ee(C,o),S));else{let $=pe(C,Ee(Ee(C,o),S));r=Pt([Be(r,[0,0],[t,u]),$],1)}return[o,a,r]}),we([c,h,d])}return!e&&t>s&&(r=Be(r,[0,0],[t,s]),a=Be(a,[0,0],[s,s])),[r,a]})}var RT=_({qr_:ET});var Zx;(function(n){n[n.NONE=0]="NONE",n[n.MEAN=1]="MEAN",n[n.SUM=2]="SUM",n[n.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(Zx||(Zx={}));var as={flipLeftRight:KN,grayscaleToRGB:XN,resizeNearestNeighbor:H1,resizeBilinear:G1,rgbToGrayscale:ZN,rotateWithOffset:JN,cropAndResize:HN,nonMaxSuppression:tT,nonMaxSuppressionAsync:uT,nonMaxSuppressionWithScore:hT,nonMaxSuppressionWithScoreAsync:pT,nonMaxSuppressionPadded:gT,nonMaxSuppressionPaddedAsync:bT,threshold:kT,transform:ST},AT={bandPart:$T,gramSchmidt:TT,qr:RT};var FT=new Map,DT=new Map,Ds=class{getClassName(){return this.constructor.className}static fromConfig(e,t){return new e(t)}},_s=class n{constructor(){this.classNameMap={}}static getMap(){return n.instance==null&&(n.instance=new n),n.instance}static register(e){n.getMap().classNameMap[e.className]=[e,e.fromConfig]}};function K(n,e,t){k(n.className!=null,()=>"Class being registered does not have the static className property defined."),k(typeof n.className=="string",()=>"className is required to be a string, but got type "+typeof n.className),k(n.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof e>"u"&&(e="Custom"),typeof t>"u"&&(t=n.className);let s=t,r=e+">"+s;return _s.register(n),FT.set(r,n),DT.set(n,r),n}var Qn=class extends Ds{minimize(e,t=!1,s){let{value:r,grads:a}=this.computeGradients(e,s);if(s!=null){let i=s.map(o=>({name:o.name,tensor:a[o.name]}));this.applyGradients(i)}else this.applyGradients(a);return we(a),t?r:(r.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(e,t){return BC(e,t)}dispose(){this.iterations_!=null&&we(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:Re(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(e){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(e){return this.iterations_=(await e[0].tensor.data())[0],e.slice(1)}};Object.defineProperty(Qn,Symbol.hasInstance,{value:n=>n.minimize!=null&&n.computeGradients!=null&&n.applyGradients!=null});var wl=class extends Qn{static get className(){return"Adadelta"}constructor(e,t,s=null){super(),this.learningRate=e,this.rho=t,this.epsilon=s,this.accumulatedGrads=[],this.accumulatedUpdates=[],s==null&&(this.epsilon=R.backend.epsilon())}applyGradients(e){(Array.isArray(e)?e.map(t=>t.name):Object.keys(e)).forEach((t,s)=>{let r=R.registeredVariables[t],a=!1;this.accumulatedGrads[s]==null&&(this.accumulatedGrads[s]={originalName:`${t}/accum_grad`,variable:F(()=>Ce(r).variable(a))}),this.accumulatedUpdates[s]==null&&(this.accumulatedUpdates[s]={originalName:`${t}/accum_var`,variable:F(()=>Ce(r).variable(a))});let i=Array.isArray(e)?e[s].tensor:e[t];if(i==null)return;let o=this.accumulatedGrads[s].variable,l=this.accumulatedUpdates[s].variable;F(()=>{let u=X(A(o,this.rho),A(He(i),1-this.rho)),c=A(de(Dt(X(l,this.epsilon)),Dt(X(o,this.epsilon))),i),h=X(A(l,this.rho),A(He(c),1-this.rho));o.assign(u),l.assign(h);let d=X(A(c,-this.learningRate),r);r.assign(d)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(we(this.accumulatedGrads.map(e=>e.variable)),we(this.accumulatedUpdates.map(e=>e.variable)))}async getWeights(){let e=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=e.length/2,s=!1;this.accumulatedGrads=e.slice(0,t).map(r=>({originalName:r.name,variable:r.tensor.variable(s)})),this.accumulatedUpdates=e.slice(t,t*2).map(r=>({originalName:r.name,variable:r.tensor.variable(s)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.rho,t.epsilon)}};var vl=class extends Qn{static get className(){return"Adagrad"}constructor(e,t=.1){super(),this.learningRate=e,this.initialAccumulatorValue=t,this.accumulatedGrads=[]}applyGradients(e){(Array.isArray(e)?e.map(t=>t.name):Object.keys(e)).forEach((t,s)=>{let r=R.registeredVariables[t];this.accumulatedGrads[s]==null&&(this.accumulatedGrads[s]={originalName:`${t}/accumulator`,variable:F(()=>td(r.shape,this.initialAccumulatorValue).variable(!1))});let a=Array.isArray(e)?e[s].tensor:e[t];if(a==null)return;let i=this.accumulatedGrads[s].variable;F(()=>{let o=X(i,He(a));i.assign(o);let l=X(A(de(a,Dt(X(o,R.backend.epsilon()))),-this.learningRate),r);r.assign(l)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&we(this.accumulatedGrads.map(e=>e.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=!1;this.accumulatedGrads=e.map(s=>({originalName:s.name,variable:s.tensor.variable(t)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(e,t){return new e(t.learningRate,t.initialAccumulatorValue)}};var kl=class extends Qn{static get className(){return"Adam"}constructor(e,t,s,r=null){super(),this.learningRate=e,this.beta1=t,this.beta2=s,this.epsilon=r,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],F(()=>{this.accBeta1=Re(t).variable(),this.accBeta2=Re(s).variable()}),r==null&&(this.epsilon=R.backend.epsilon())}applyGradients(e){let t=Array.isArray(e)?e.map(s=>s.name):Object.keys(e);F(()=>{let s=pe(1,this.accBeta1),r=pe(1,this.accBeta2);t.forEach((a,i)=>{let o=R.registeredVariables[a],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${a}/m`,variable:F(()=>Ce(o).variable(l))}),this.accumulatedSecondMoment[i]==null&&(this.accumulatedSecondMoment[i]={originalName:`${a}/v`,variable:F(()=>Ce(o).variable(l))});let u=Array.isArray(e)?e[i].tensor:e[a];if(u==null)return;let c=this.accumulatedFirstMoment[i].variable,h=this.accumulatedSecondMoment[i].variable,d=X(A(c,this.beta1),A(u,1-this.beta1)),p=X(A(h,this.beta2),A(He(u),1-this.beta2)),f=de(d,s),g=de(p,r);c.assign(d),h.assign(p);let b=X(A(de(f,X(Dt(g),this.epsilon)),-this.learningRate),o);o.assign(b)}),this.accBeta1.assign(A(this.accBeta1,this.beta1)),this.accBeta2.assign(A(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&we(this.accumulatedFirstMoment.map(e=>e.variable)),this.accumulatedSecondMoment!=null&&we(this.accumulatedSecondMoment.map(e=>e.variable))}async getWeights(){let e=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e),F(()=>{this.accBeta1.assign(na(this.beta1,this.iterations_+1)),this.accBeta2.assign(na(this.beta2,this.iterations_+1))});let t=e.length/2,s=!1;this.accumulatedFirstMoment=e.slice(0,t).map(r=>({originalName:r.name,variable:r.tensor.variable(s)})),this.accumulatedSecondMoment=e.slice(t,t*2).map(r=>({originalName:r.name,variable:r.tensor.variable(s)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon)}};var Il=class extends Qn{static get className(){return"Adamax"}constructor(e,t,s,r=null,a=0){super(),this.learningRate=e,this.beta1=t,this.beta2=s,this.epsilon=r,this.decay=a,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],F(()=>{this.iteration=Re(0).variable(),this.accBeta1=Re(t).variable()}),r==null&&(this.epsilon=R.backend.epsilon())}applyGradients(e){let t=Array.isArray(e)?e.map(s=>s.name):Object.keys(e);F(()=>{let s=pe(1,this.accBeta1),r=de(-this.learningRate,X(A(this.iteration,this.decay),1));t.forEach((a,i)=>{let o=R.registeredVariables[a],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${a}/m`,variable:Ce(o).variable(l)}),this.accumulatedWeightedInfNorm[i]==null&&(this.accumulatedWeightedInfNorm[i]={originalName:`${a}/v`,variable:Ce(o).variable(l)});let u=Array.isArray(e)?e[i].tensor:e[a];if(u==null)return;let c=this.accumulatedFirstMoment[i].variable,h=this.accumulatedWeightedInfNorm[i].variable,d=X(A(c,this.beta1),A(u,1-this.beta1)),p=A(h,this.beta2),f=Et(u),g=js(p,f);c.assign(d),h.assign(g);let b=X(A(de(r,s),de(d,X(g,this.epsilon))),o);o.assign(b)}),this.iteration.assign(X(this.iteration,1)),this.accBeta1.assign(A(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&we(this.accumulatedFirstMoment.map(e=>e.variable)),this.accumulatedWeightedInfNorm!=null&&we(this.accumulatedWeightedInfNorm.map(e=>e.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(e){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon,t.decay)}};var Za=class extends Qn{static get className(){return"SGD"}constructor(e){super(),this.learningRate=e,this.setLearningRate(e)}applyGradients(e){(Array.isArray(e)?e.map(t=>t.name):Object.keys(e)).forEach((t,s)=>{let r=Array.isArray(e)?e[s].tensor:e[t];if(r==null)return;let a=R.registeredVariables[t];F(()=>{let i=X(A(this.c,r),a);a.assign(i)})}),this.incrementIterations()}setLearningRate(e){this.learningRate=e,this.c!=null&&this.c.dispose(),this.c=sn(Re(-e))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(e){if(e=await this.extractIterations(e),e.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(e,t){return new e(t.learningRate)}};var Sl=class extends Za{static get className(){return"Momentum"}constructor(e,t,s=!1){super(e),this.learningRate=e,this.momentum=t,this.useNesterov=s,this.accumulations=[],this.m=Re(this.momentum)}applyGradients(e){(Array.isArray(e)?e.map(t=>t.name):Object.keys(e)).forEach((t,s)=>{let r=R.registeredVariables[t];this.accumulations[s]==null&&(this.accumulations[s]={originalName:`${t}/momentum`,variable:F(()=>Ce(r).variable(!1))});let a=this.accumulations[s].variable,i=Array.isArray(e)?e[s].tensor:e[t];i!=null&&F(()=>{let o,l=X(A(this.m,a),i);this.useNesterov?o=X(A(this.c,X(i,A(l,this.m))),r):o=X(A(this.c,l),r),a.assign(l),r.assign(o)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&we(this.accumulations.map(e=>e.variable))}setMomentum(e){this.momentum=e}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=!1;this.accumulations=e.map(s=>({originalName:s.name,variable:s.tensor.variable(t)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(e,t){return new e(t.learningRate,t.momentum,t.useNesterov)}};var Cl=class extends Qn{static get className(){return"RMSProp"}constructor(e,t=.9,s=0,r=null,a=!1){if(super(),this.learningRate=e,this.decay=t,this.momentum=s,this.epsilon=r,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=a,r==null&&(this.epsilon=R.backend.epsilon()),e==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(e){(Array.isArray(e)?e.map(t=>t.name):Object.keys(e)).forEach((t,s)=>{let r=R.registeredVariables[t],a=!1;this.accumulatedMeanSquares[s]==null&&(this.accumulatedMeanSquares[s]={originalName:`${t}/rms`,variable:F(()=>Ce(r).variable(a))}),this.accumulatedMoments[s]==null&&(this.accumulatedMoments[s]={originalName:`${t}/momentum`,variable:F(()=>Ce(r).variable(a))}),this.accumulatedMeanGrads[s]==null&&this.centered&&(this.accumulatedMeanGrads[s]={originalName:`${t}/mg`,variable:F(()=>Ce(r).variable(a))});let i=Array.isArray(e)?e[s].tensor:e[t];if(i==null)return;let o=this.accumulatedMeanSquares[s].variable,l=this.accumulatedMoments[s].variable;F(()=>{let u=X(A(o,this.decay),A(He(i),1-this.decay));if(this.centered){let c=this.accumulatedMeanGrads[s].variable,h=X(A(c,this.decay),A(i,1-this.decay)),d=de(A(i,this.learningRate),Dt(pe(u,X(He(h),this.epsilon)))),p=X(A(l,this.momentum),d);o.assign(u),c.assign(h),l.assign(p);let f=pe(r,p);r.assign(f)}else{let c=X(A(o,this.decay),A(He(i),1-this.decay)),h=X(A(l,this.momentum),de(A(i,this.learningRate),Dt(X(c,this.epsilon))));o.assign(c),l.assign(h);let d=pe(r,h);r.assign(d)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&we(this.accumulatedMeanSquares.map(e=>e.variable)),this.accumulatedMeanGrads!=null&&this.centered&&we(this.accumulatedMeanGrads.map(e=>e.variable)),this.accumulatedMoments!=null&&we(this.accumulatedMoments.map(e=>e.variable))}async getWeights(){let e=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&e.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=this.centered?e.length/3:e.length/2,s=!1;this.accumulatedMeanSquares=e.slice(0,t).map(r=>({originalName:r.name,variable:r.tensor.variable(s)})),this.accumulatedMoments=e.slice(t,t*2).map(r=>({originalName:r.name,variable:r.tensor.variable(s)})),this.centered&&(this.accumulatedMeanGrads=e.slice(t*2,t*3).map(r=>({originalName:r.name,variable:r.tensor.variable(s)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(e,t){return new e(t.learningRate,t.decay,t.momentum,t.epsilon,t.centered)}};var _T=[wl,vl,kl,Il,Sl,Cl,Za];function OT(){for(let n of _T)K(n)}function Qx(n,e,t,s){i(n),t=t??0,s=s??1,o(t,s);let r=0,a=l=>(l.then(u=>{let c=t+ ++r/n.length*(s-t);return e(c),u}),l);function i(l){k(l!=null&&Array.isArray(l)&&l.length>0,()=>"promises must be a none empty array")}function o(l,u){k(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${l}`),k(u>=0&&u<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${u}`),k(u>=l,()=>`startFraction must be no more than endFraction, but got startFraction ${l} and endFraction ${u}`)}return Promise.all(n.map(a))}async function MT(n,e){e==null&&(e={});let t=e.fetchFunc==null?z().platform.fetch:e.fetchFunc,s=n.map(a=>t(a,e.requestInit,{isBinary:!0})),r=(e.onProgress==null?await Promise.all(s):await Qx(s,e.onProgress,0,.5)).map(a=>a.arrayBuffer());return e.onProgress==null?await Promise.all(r):await Qx(r,e.onProgress,.5,1)}function LT(n,e){var t;let s=e.fetchFunc==null?z().platform.fetch:e.fetchFunc,r=0,a;return(t=e.onProgress)===null||t===void 0||t.call(e,0),new ReadableStream({pull:async i=>{for(var o;r<n.length;){a||(a=(await s(n[r],e.requestInit,{isBinary:!0})).body.getReader());let{done:l,value:u}=await a.read();if(l){r++,a=void 0,(o=e.onProgress)===null||o===void 0||o.call(e,r/n.length);continue}i.enqueue(u);return}i.close()}})}var zT="application/octet-stream",PT="application/json",Qa=class{constructor(e,t){if(this.DEFAULT_METHOD="POST",t==null&&(t={}),this.weightPathPrefix=t.weightPathPrefix,this.weightUrlConverter=t.weightUrlConverter,t.fetchFunc!=null?(k(typeof t.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=t.fetchFunc):this.fetch=z().platform.fetch,k(e!=null&&e.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(e)&&k(e.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${e.length}).`),this.path=e,t.requestInit!=null&&t.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=t.requestInit||{},this.loadOptions=t}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let t=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);t.body=new FormData;let s=[{paths:["./model.weights.bin"],weights:e.weightSpecs}],r=o2(e,s);if(t.body.append("model.json",new Blob([JSON.stringify(r)],{type:PT}),"model.json"),e.weightData!=null){let i=dr.join(e.weightData);t.body.append("model.weights.bin",new Blob([i],{type:zT}),"model.weights.bin")}let a=await this.fetch(this.path,t);if(a.ok)return{modelArtifactsInfo:Km(e),responses:[a]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${a.status}.`)}async loadModelJSON(){let e=await this.fetch(this.path,this.requestInit);if(!e.ok)throw new Error(`Request to ${this.path} failed with status code ${e.status}. Please verify this URL points to the model JSON of the model to load.`);let t;try{t=await e.json()}catch{let a=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?a+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":a+=" Please make sure the server is serving valid JSON for this request.",new Error(a)}let s=t.modelTopology,r=t.weightsManifest;if(s==null&&r==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return t}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let e=await this.loadModelJSON();return u2(e,t=>this.loadWeights(t))}async loadStream(){let e=await this.loadModelJSON(),t=await this.getWeightUrls(e.weightsManifest),s=Hx(e.weightsManifest),r=()=>LT(t,this.loadOptions);return Object.assign(Object.assign({},e),{weightSpecs:s,getWeightStream:r})}async getWeightUrls(e){let t=Array.isArray(this.path)?this.path[1]:this.path,[s,r]=BT(t),a=this.weightPathPrefix||s,i=[],o=[];for(let l of e)for(let u of l.paths)this.weightUrlConverter!=null?o.push(this.weightUrlConverter(u)):i.push(a+u+r);return this.weightUrlConverter&&i.push(...await Promise.all(o)),i}async loadWeights(e){let t=await this.getWeightUrls(e),s=Hx(e),r=await MT(t,this.loadOptions);return[s,r]}};Qa.URL_SCHEME_REGEX=/^https?:\/\//;function BT(n){let e=n.lastIndexOf("/"),t=n.lastIndexOf("?"),s=n.substring(0,e),r=t>e?n.substring(t):"";return[s+"/",r]}function Jx(n){return n.match(Qa.URL_SCHEME_REGEX)!=null}var j1=(n,e)=>{if(typeof fetch>"u"&&(e==null||e.fetchFunc==null))return null;{let t=!0;if(Array.isArray(n)?t=n.every(s=>Jx(s)):t=Jx(n),t)return WT(n,e)}return null};os.registerSaveRouter(j1);os.registerLoadRouter(j1);function WT(n,e){return new Qa(n,e)}var Ys;function UT(n,e=3){if(e>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(n==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let t=!1,s=!1,r=!1,a=!1,i=!1,o=!1;if(n.data instanceof Uint8Array)t=!0;else if(typeof ImageData<"u"&&n instanceof ImageData)s=!0;else if(typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement)r=!0;else if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement)a=!0;else if(n.getContext!=null)i=!0;else if(typeof ImageBitmap<"u"&&n instanceof ImageBitmap)o=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${n.constructor.name}`);if(fp(dp,R.backendName)!=null){let d={pixels:n},p={numChannels:e};return R.runKernel(dp,d,p)}let[l,u]=r?[n.videoWidth,n.videoHeight]:[n.width,n.height],c;if(i)c=n.getContext("2d").getImageData(0,0,l,u).data;else if(s||t)c=n.data;else if(a||r||o){if(Ys==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")Ys=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else Ys=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});Ys.canvas.width=l,Ys.canvas.height=u,Ys.drawImage(n,0,0,l,u),c=Ys.getImageData(0,0,l,u).data}let h;if(e===4)h=new Int32Array(c);else{let d=l*u;h=new Int32Array(d*e);for(let p=0;p<d;p++)for(let f=0;f<e;++f)h[p*e+f]=c[p*4+f]}return kN(h,[u,l,e],"int32")}var VT=_({fromPixels_:UT});function Eb(n,e){let t=n.shape.length,s=e.shape.length;if(t<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${t}.`);if(s<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${s}.`);if(e.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${e.dtype}.`);if(e.shape[s-1]>t)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${e.shape[s-1]} vs. ${t}`);if(V(n.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${n.shape}.`);let r=e.shape,a=r[r.length-1],i=1;for(let h=0;h<r.length-1;++h)i*=r[h];let o=n.shape,l=r.slice();l.pop();let u=1;for(let h=a;h<t;++h)u*=o[h],l.push(o[h]);let c=[...le(n.shape).map(h=>h/u),1].slice(0,a);return[l,i,u,c]}var Op=-2,GT=-1;function Rb(n,e,t){let s=n.shape.length;k(s===e.length,()=>`Error in slice${s}D: Length of begin ${e} must match the rank of the array (${s}).`),k(s===t.length,()=>`Error in slice${s}D: Length of size ${t} must match the rank of the array (${s}).`);for(let r=0;r<s;++r)k(e[r]+t[r]<=n.shape[r],()=>`Error in slice${s}D: begin[${r}] + size[${r}] (${e[r]+t[r]}) would overflow input.shape[${r}] (${n.shape[r]})`)}function HT(n){let e=[],t=0;for(;n>0;)n&1&&e.push(t),n/=2,t++;return e}function Ab(n,e,t){let s=[];for(let r=0;r<n.length;r++)s[r]=Math.ceil((e[r]-n[r])/t[r]);return s}function K1(n,e,t,s){let r=[...n];for(let a=r.length;a<s.length;a++)r.push(1);for(let a=0;a<t;a++)a===0?r[e]=1:(r.splice(e,0,1),r.pop());return r}function q1(n,e,t){return t<=n?t:t-(e-1)}function X1(n,e){let t=[];for(let s=0;s<n;s++)t.push(e+s);return t}function jT(n,e,t,s,r,a,i,o,l){let u=n.length,c=new Array(u),h=new Array(u),d=new Array(u);if(e.length&&t>0){let p=e[0],f=t+1;c=Y1(i,p,f,s,n),h=Z1(o,p,f,r,n),d=K1(a,p,f,n)}else for(let p=0;p<u;p++)c[p]=J1(i,s,a,n,p,l),h[p]=ew(o,r,a,n,p,l),d[p]=Q1(a,p,l);return{begin:c,end:h,strides:d}}function Y1(n,e,t,s,r){let a=[...r],i=X1(t,e);for(let o=0;o<a.length;o++)if(i.indexOf(o)>-1)a[o]=0;else{let l=q1(e,t,o),u=s[l];n&1<<l&&(u=0),a[o]=u}return a}function Z1(n,e,t,s,r){let a=[...r],i=X1(t,e);for(let o=0;o<a.length;o++)if(i.indexOf(o)>-1)a[o]=Number.MAX_SAFE_INTEGER;else{let l=q1(e,t,o),u=s[l];n&1<<l&&(u=Number.MAX_SAFE_INTEGER),a[o]=u}for(let o=0;o<a.length;o++){let l=r[o];a[o]<0&&(a[o]+=l),a[o]=cr(0,a[o],r[o])}return a}function Q1(n,e,t){let s=n[e];return(t&1<<e||s==null)&&(s=1),s}function J1(n,e,t,s,r,a){let i=e[r],o=t[r]||1;(n&1<<r||a&1<<r||i==null)&&(o>0?i=Number.MIN_SAFE_INTEGER:i=Number.MAX_SAFE_INTEGER);let l=s[r];return i<0&&(i+=l),i=cr(0,i,l-1),i}function ew(n,e,t,s,r,a){let i=e[r],o=t[r]||1;(n&1<<r||a&1<<r||i==null)&&(o>0?i=Number.MAX_SAFE_INTEGER:i=Number.MIN_SAFE_INTEGER);let l=s[r];return i<0&&(i+=l),o>0?i=cr(0,i,l):i=cr(-1,i,l-1),i}function Fb(n,e,t){let s=t.length;for(let r=0;r<t.length;r++)if(t[r]>1){s=r;break}for(let r=s+1;r<t.length;r++)if(e[r]>0||t[r]!==n[r])return!1;return!0}function Db(n,e){let t=n.length>0?n[n.length-1]:1;for(let s=0;s<n.length-1;s++)t+=n[s]*e[s];return t}function ad(n,e,t){let s,r=n.shape.length;typeof e=="number"?s=[e,...new Array(r-1).fill(0)]:e.length<r?s=e.concat(new Array(r-e.length).fill(0)):s=e.slice(),s.forEach(i=>{k(i!==-1,()=>"slice() does not support negative begin indexing.")});let a;return t==null?a=new Array(r).fill(-1):typeof t=="number"?a=[t,...new Array(r-1).fill(-1)]:t.length<r?a=t.concat(new Array(r-t.length).fill(-1)):a=t,a=a.map((i,o)=>i>=0?i:(k(i===-1,()=>`Negative size values should be exactly -1 but got ${i} for the slice() size at index ${o}.`),n.shape[o]-s[o])),[s,a]}function _b(n,e,t,s,r,a,i,o,l){let u;if(s==null?(u=new Array(e.length),u.fill(1)):u=s,i!=null&&i&i-1)throw new Error("Multiple ellipses in slice is not allowed.");let c=!1,h={dims:u.length,numAddAxisAfterEllipsis:0,begin:e.slice(),end:t.slice(),strides:u.slice(),beginMask:r,endMask:a,ellipsisMask:i,newAxisMask:o,shrinkAxisMask:l};for(let x=0;x<h.dims;x++)c&&1<<x&o&&h.numAddAxisAfterEllipsis++,1<<x&i&&(c=!0);c||(h.ellipsisMask|=1<<h.dims,h.dims++);let d={dims:n.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};KT(h,d);let p=!0,f=!0,g=!0,b=[],m=[];for(let x=0;x<n.length;++x){if(d.strides[x]===0)throw Error(`strides[${x}] must be non-zero`);let y=!!(d.shrinkAxisMask&1<<x),w=n[x];if(w===-1){b.push(y?1:-1);continue}let v=[d.beginMask&1<<x,d.endMask&1<<x],I=[d.strides[x]>0?0:-1,d.strides[x]>0?w:w-1];if(y&&d.strides[x]<=0)throw Error("only stride 1 allowed on non-range indexing.");g=g&&d.strides[x]===1;let S=!!(d.beginMask&1<<x&&d.endMask&1<<x);if(d.beginValid&&d.endValid){if(y){let O=d.begin[x]<0?w+d.begin[x]:d.begin[x];if(d.begin[x]=O,d.end[x]=d.begin[x]+1,O<0||O>=w)throw Error(`slice index ${d.begin[x]} of dimension ${x} out of bounds.`)}else d.begin[x]=e0(d.begin[x],0,d.strides[x],w,v,I),d.end[x]=e0(d.end[x],1,d.strides[x],w,v,I);let T=d.strides[x]===1&&d.begin[x]===0&&d.end[x]===w;p=p&&T,f=f&&(x===0&&d.strides[x]===1||T)}else p=p&&d.strides[x]===1&&S,f=f&&(x===0&&d.strides[x]===1||S);let C,$=!1;if(d.beginValid&&d.endValid?(C=d.end[x]-d.begin[x],$=!0):y?(C=1,$=!0):S&&w>=0&&(d.strides[x]<0?C=-w:C=w,$=!0),$){let T;C===0||C<0!=d.strides[x]<0?T=0:T=Math.trunc(C/d.strides[x])+(C%d.strides[x]!==0?1:0),b.push(T)}else b.push(-1)}for(let x=0;x<d.finalShapeGatherIndices.length;++x){let y=d.finalShapeGatherIndices[x];y>=0?m.push(b[y]):y===Op&&m.push(1)}return{finalShapeSparse:m.filter((x,y)=>d.finalShapeGatherIndices[y]!==Op),finalShape:m,isIdentity:p,sliceDim0:f,isSimpleSlice:g,begin:d.begin,end:d.end,strides:d.strides}}function KT(n,e){e.beginMask=0,e.endMask=0,e.shrinkAxisMask=0;let t=0;e.beginValid=n.begin!=null,e.endValid=n.end!=null,e.begin=new Array(e.dims),e.end=new Array(e.dims),e.strides=new Array(e.dims),e.finalShapeGatherIndices=[],e.finalShapeGatherIndicesSparse=[],e.inputShapeGatherIndicesSparse=new Array(e.dims);for(let s=0;s<n.dims;s++)if(1<<s&n.ellipsisMask){let r=Math.min(e.dims-(n.dims-s)+1+n.numAddAxisAfterEllipsis,e.dims);for(;t<r;t++)e.begin[t]=0,e.end[t]=0,e.strides[t]=1,e.beginMask|=1<<t,e.endMask|=1<<t,e.finalShapeGatherIndices.push(t),e.finalShapeGatherIndicesSparse.push(-1),e.inputShapeGatherIndicesSparse[t]=s}else if(1<<s&n.newAxisMask)e.finalShapeGatherIndices.push(Op),e.finalShapeGatherIndicesSparse.push(-1);else{if(t===e.begin.length)throw Error(`Index out of range using input dim ${t}; input has only ${e.dims} dims, ${e.begin.length}.`);n.begin!=null&&(e.begin[t]=n.begin[s]),n.end!=null&&(e.end[t]=n.end[s]),e.strides[t]=n.strides[s],n.beginMask&1<<s&&(e.beginMask|=1<<t),n.endMask&1<<s&&(e.endMask|=1<<t),n.shrinkAxisMask&1<<s?(e.finalShapeGatherIndices.push(GT),e.finalShapeGatherIndicesSparse.push(-1),e.shrinkAxisMask|=1<<t):(e.finalShapeGatherIndices.push(t),e.finalShapeGatherIndicesSparse.push(s)),e.inputShapeGatherIndicesSparse[t]=s,t++}}function e0(n,e,t,s,r,a){if(r[e])return t>0?a[e]:a[e+1&1];{let i=n<0?s+n:n;return i<a[0]?a[0]:i>a[1]?a[1]:i}}var qT=Object.freeze(Object.defineProperty({__proto__:null,assertParamsValid:Rb,computeFlatOffset:Db,computeOutShape:Ab,getNormalizedAxes:jT,isSliceContinous:Fb,maskToAxes:HT,parseSliceParams:ad,sliceInfo:_b,startForAxis:J1,startIndicesWithElidedDims:Y1,stopForAxis:ew,stopIndicesWithElidedDims:Z1,stridesForAxis:Q1,stridesWithElidedDims:K1},Symbol.toStringTag,{value:"Module"}));var Mp=class{static sgd(e){return new Za(e)}static momentum(e,t,s=!1){return new Sl(e,t,s)}static rmsprop(e,t=.9,s=0,r=null,a=!1){return new Cl(e,t,s,r,a)}static adam(e=.001,t=.9,s=.999,r=null){return new kl(e,t,s,r)}static adadelta(e=.001,t=.95,s=null){return new wl(e,t,s)}static adamax(e=.002,t=.9,s=.999,r=null,a=0){return new Il(e,t,s,r,a)}static adagrad(e,t=.1){return new vl(e,t)}};var zr=Mp;var XT=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:n=>n();function id(){return new Promise(n=>XT(()=>n()))}function Ob(n,e){let t=n[0].length;n.forEach((r,a)=>{k(r.length===t,()=>`Error in concat${t}D: rank of tensors[${a}] must be the same as the rank of the rest (${t})`)}),k(e>=0&&e<t,()=>`Error in concat${t}D: axis must be between 0 and ${t-1}.`);let s=n[0];n.forEach((r,a)=>{for(let i=0;i<t;i++)k(i===e||r[i]===s[i],()=>`Error in concat${t}D: Shape of tensors[${a}] (${r}) does not match the shape of the rest (${s}) along the non-concatenated axis ${a}.`)})}function Kn(n,e){let t=n[0].slice();for(let s=1;s<n.length;s++)t[e]+=n[s][e];return t}var $n;(function(n){n[n.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",n[n.VALUE_ROWIDS=1]="VALUE_ROWIDS",n[n.ROW_LENGTHS=2]="ROW_LENGTHS",n[n.ROW_SPLITS=3]="ROW_SPLITS",n[n.ROW_LIMITS=4]="ROW_LIMITS",n[n.ROW_STARTS=5]="ROW_STARTS"})($n||($n={}));function tw(n,e,t){let s=new Array;if(t==null&&e==null)return s;if(e==null)for(;s.length<n+t.length;)s.push(-1);else s=e.slice();if(t==null)return s;if(n+t.length!==s.length)throw new Error(`rt input.shape and shape=${e} are incompatible: rt input.rank = ${n+t.length}, but shape.rank = ${s.length}`);for(let r=1;r<t.length;++r){let a=t[r],i=s[s.length-t.length+r],o=s[i];if(a>=0)if(o>=0){if(o!==a)throw new Error(`rt input.shape and shape=${e} are incompatible: rt input.shape[${r+n}] = ${a} but shape[${r+n}] = ${o}`)}else s[i]=a}return s}function nw(n){let e={FIRST_DIM_SIZE:$n.FIRST_DIM_SIZE,VALUE_ROWIDS:$n.VALUE_ROWIDS,ROW_LENGTHS:$n.ROW_LENGTHS,ROW_SPLITS:$n.ROW_SPLITS,ROW_LIMITS:$n.ROW_LIMITS,ROW_STARTS:$n.ROW_STARTS},t=[];for(let s of n)if(s in e)t.push(e[s]);else break;return t}function sw(n){return n.length===0?0:n[0]===$n.FIRST_DIM_SIZE?n.length-1:n.length}function rw(n,e){if(n==null||e==null)return;let t=n.length,s=e.length;if(t>=s)throw new Error(`defaultValue.shape=${n} and ragged tensor flatValues.shape=${e}, are incompatible: defaultValue.rank = ${t} must be less than ragged tensor input flatValues.rank = ${s})`);for(let r=0;r<Math.min(t,s-1);++r){let a=n[r],i=e[r+1];if(a>=0&&i>=0&&a!==1&&a!==i)throw new Error(`defaultValue.shape=${n}, and ragged tensor input flatValues.shape=${e} are incompatible: defaultValue.shape[${r-n.length}] = ${a} but ragged tensor input.flatValues.shape[${r-n.length}] = ${i}`)}}var Mb=30;function od(n){return n<=Mb?n:lp(n,Math.floor(Math.sqrt(n)))}function Lb(n,e,t){let s=t*(typeof n=="number"?n:n[0]),r=e*(typeof n=="number"?n:n[1]);return[s,r]}function Co(n,e,t,s=!0){let r=[];if(s)r=r.concat(e.slice(0)),r.push(n[0]/t),r=r.concat(n.slice(1));else{r=r.concat(n[0]);let a=e.length;for(let i=0;i<a;++i)r=r.concat([n[i+1]/e[i],e[i]]);r=r.concat(n.slice(a+1))}return r}function $o(n,e,t=!0){let s=[];if(t){s.push(e);for(let r=e+1;r<n;++r)r<=2*e?(s.push(r),s.push(r-(e+1))):s.push(r)}else{let r=[],a=[];for(let i=1;i<n;++i)i>=e*2+1||i%2===1?a.push(i):r.push(i);s.push(...r),s.push(0),s.push(...a)}return s}function No(n,e,t,s=!0){let r=[];s?r.push(n[0]/t):r.push(n[0]*t);for(let a=1;a<n.length;++a)a<=e.length?s?r.push(e[a-1]*n[a]):r.push(n[a]/e[a-1]):r.push(n[a]);return r}function zb(n,e){let t=[0];for(let s=0;s<e;++s)t.push(n[s][0]);return t}function Pb(n,e,t){let s=n.slice(0,1);for(let r=0;r<t;++r)s.push(n[r+1]-e[r][0]-e[r][1]);return s}var ld=1.7580993408473768,ud=1.0507009873554805;var Bb=.3275911,Wb=.254829592,Ub=-.284496736,Vb=1.421413741,Gb=-1.453152027,Hb=1.061405429;function hs(n,e){if(n.length!==e.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${n.length}, imag: ${e.length}.`);let t=new Float32Array(n.length*2);for(let s=0;s<t.length;s+=2)t[s]=n[s/2],t[s+1]=e[s/2];return t}function aw(n){let e=new Float32Array(n.length/2),t=new Float32Array(n.length/2);for(let s=0;s<n.length;s+=2)e[s/2]=n[s],t[s/2]=n[s+1];return{real:e,imag:t}}function iw(n){let e=Math.ceil(n.length/4),t=new Float32Array(e),s=new Float32Array(e);for(let r=0;r<n.length;r+=4)t[Math.floor(r/4)]=n[r],s[Math.floor(r/4)]=n[r+1];return{real:t,imag:s}}function ow(n){let e=Math.floor(n.length/4),t=new Float32Array(e),s=new Float32Array(e);for(let r=2;r<n.length;r+=4)t[Math.floor(r/4)]=n[r],s[Math.floor(r/4)]=n[r+1];return{real:t,imag:s}}function jb(n,e){let t=n[e*2],s=n[e*2+1];return{real:t,imag:s}}function lw(n,e,t,s){n[s*2]=e,n[s*2+1]=t}function uw(n,e){let t=new Float32Array(n/2),s=new Float32Array(n/2);for(let r=0;r<Math.ceil(n/2);r++){let a=(e?2:-2)*Math.PI*(r/n);t[r]=Math.cos(a),s[r]=Math.sin(a)}return{real:t,imag:s}}function cw(n,e,t){let s=(t?2:-2)*Math.PI*(n/e),r=Math.cos(s),a=Math.sin(s);return{real:r,imag:a}}var Td="->",YT=/->/g,t0=",",n0="...";function Kb(n,e){n=n.replace(/\s/g,"");let t=(n.length-n.replace(YT,"").length)/Td.length;if(t<1)throw new Error("Equations without an arrow are not supported.");if(t>1)throw new Error(`Equation must contain exactly one arrow ("${Td}").`);let[s,r]=n.split(Td);k(s.indexOf(n0)===-1,()=>`The ellipsis notation ("${n0}") is not supported yet.`);let a=s.split(t0),i=a.length;if(e!==i)throw new Error(`Expected ${i} input tensors, received ${e}`);if(i>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let o=[];for(let d=0;d<r.length;++d){let p=r[d];if(!a.some(f=>f.indexOf(p)!==-1))throw new Error(`Output subscripts contain the label ${p} not present in the input subscripts.`);o.indexOf(p)===-1&&o.push(p)}for(let d=0;d<s.length;++d){let p=s[d];o.indexOf(p)===-1&&p!==t0&&o.push(p)}let l=new Array(a.length);for(let d=0;d<i;++d){if(new Set(a[d].split("")).size!==a[d].length)throw new Error(`Found duplicate axes in input component ${a[d]}. Support for duplicate axes in input is not implemented yet.`);l[d]=[];for(let p=0;p<a[d].length;++p)l[d].push(o.indexOf(a[d][p]))}let u=o.length,c=r.length,h=[];for(let d=c;d<u;++d)h.push(d);return{allDims:o,summedDims:h,idDims:l}}function qb(n,e){let t=new Array(n);t.fill(-1);for(let r=0;r<e.length;++r)t[e[r]]=r;let s=[];for(let r=0;r<n;++r)t[r]===-1&&s.push(r);return t=t.filter(r=>r!==-1),{permutationIndices:t,expandDims:s}}function Xb(n,e,t){let s=new Array(n);for(let r=0;r<t.length;++r){let a=t[r].shape;for(let i=0;i<e[r].length;++i)s[e[r][i]]===void 0?s[e[r][i]]=a[i]:k(s[e[r][i]]===a[i],()=>`Expected dimension ${s[e[r][i]]} at axis ${i} of input shaped ${JSON.stringify(a)}, but got dimension ${a[i]}`)}}function Yb(n,e){let t=n,s=[],r=0;n.length===0&&t.push(-1),r=n.length+1;for(let i=0;i<r;++i)s.push([]);let a=[];for(let i=0;i<t.length;++i){let o=t[i],l=ZT(e,o);for(let u of l)a.indexOf(u)===-1&&(s[i].push(u),a.push(u))}return{path:t,steps:s}}function Zb(n){return n.every((e,t)=>e===t)}function ZT(n,e){let t=[];for(let s=0;s<n.length;++s)(n[s].length===0||n[s].indexOf(e)!==-1||e===-1)&&t.push(s);return t}function Qb(n,e,t=0){let s=[];if(typeof e=="number")k(n.shape[t]%e===0,()=>"Number of splits must evenly divide the axis."),s=new Array(e).fill(n.shape[t]/e);else{let r=e.reduce((i,o)=>(o===-1&&(i+=1),i),0);k(r<=1,()=>"There should be only one negative value in split array.");let a=e.indexOf(-1);if(a!==-1){let i=e.reduce((o,l)=>l>0?o+l:o);e[a]=n.shape[t]-i}k(n.shape[t]===e.reduce((i,o)=>i+o),()=>"The sum of sizes must match the size of the axis dimension."),s=e}return s}function hw(n){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${n}`}function dw(n,e){return`indices(${n}, 0) is invalid: ${e} < 0`}function pw(n,e,t){return`indices(${n}, 0) is invalid: ${e} >= ${t}`}function fw(n,e){return`only one output dimension may be -1, not both ${n} and ${e}`}function gw(n,e){return`size ${n} must be non-negative, not ${e}`}function mw(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function bw(n,e){let t=V(n),s=V(e);return`Input to reshape is a SparseTensor with ${t}
  dense values, but the requested shape requires a multiple of ${s}. inputShape=${n} outputShape= ${e}`}function xw(n,e){let t=V(n),s=V(e);return`Input to reshape is a tensor with ${t} dense values, but the requested shape has ${s}. inputShape=${n} outputShape=${e}`}function Lp(){return"segment ids must be >= 0"}function yw(){return"segment ids are not increasing"}function ww(n,e){return`Segment id ${n} out of range [0, ${e}), possibly because segmentIds input is not sorted.`}function vw(n,e,t){return`Bad: indices[${n}] == ${e} out of range [0, ${t})`}function kw(n,e){let t=!1,s;for(n<=Mb?(s=n,t=!0):s=lp(n,Math.floor(Math.sqrt(n)));!t;)s>e||s===n?t=!0:s=lp(n,s+1);return s}function Iw(n,e,t){let s=[],r=n.length;for(let a=0;a<r;a++)a!==e?s.push(n[a]):s.push(t);return s}function Jb(n,e,t,s){let r=e.shape.length,a=n.shape.length;if(s!==0&&(s<-r||s>r))throw new Error(`Expect batchDims in the range of [-${r}, ${r}], but got ${s}`);if(s<0&&(s+=r),s>a)throw new Error(`batchDims (${s}) must be less than rank(x) (
    ${a}).`);if(t<s)throw new Error(`batchDims (${s}) must be less than or equal to axis (${t}).`);for(let h=0;h<s;++h)if(n.shape[h]!==e.shape[h])throw new Error(`x.shape[${h}]: ${n.shape[h]} should be equal to indices.shape[${h}]: ${e.shape[h]}.`);let i=n.shape[t],o=[],l=1,u=1,c=1;for(let h=0;h<s;++h)o.push(n.shape[h]),l*=n.shape[h];for(let h=s;h<t;h++)o.push(n.shape[h]),u*=n.shape[h];for(let h=s;h<r;h++)o.push(e.shape[h]);for(let h=t+1;h<a;h++)o.push(n.shape[h]),c*=n.shape[h];return{batchSize:l,sliceSize:c,outerSize:u,dimSize:i,outputShape:o}}var QT=Object.freeze(Object.defineProperty({__proto__:null,collectGatherOpShapeInfo:Jb,computeOutShape:Iw,segOpComputeOptimalWindowSize:kw},Symbol.toStringTag,{value:"Module"}));function ds(n){try{return n.map(e=>As(e))}catch(e){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${e}`)}}function Sw(n){return n.map(e=>Ns(e))}var JT=Object.freeze(Object.defineProperty({__proto__:null,ERF_A1:Wb,ERF_A2:Ub,ERF_A3:Vb,ERF_A4:Gb,ERF_A5:Hb,ERF_P:Bb,PARALLELIZE_THRESHOLD:Mb,get RowPartitionType(){return $n},SELU_SCALE:ud,SELU_SCALEALPHA:ld,applyActivation:Ib,assertAndGetBroadcastShape:be,assertAxesAreInnerMostDims:vt,assertParamsConsistent:Ob,assignToTypedArray:lw,axesAreInnerMostDims:tb,calculateShapes:Fr,checkEinsumDimSizes:Xb,checkPadOnDimRoundingMode:Vt,combineLocations:k1,combineRaggedTensorToTensorShapes:tw,complexWithEvenIndex:iw,complexWithOddIndex:ow,computeConv2DInfo:wt,computeConv3DInfo:Gs,computeDefaultPad:qm,computeDilation2DInfo:yo,computeOptimalWindowSize:od,computeOutAndReduceShapes:xt,computeOutShape:Kn,computePool2DInfo:vn,computePool3DInfo:bs,convertConv2DDataFormat:xs,decodeEinsumEquation:Kb,eitherStridesOrDilationsAreOne:$t,expandShapeToKeepDim:lt,exponent:cw,exponents:uw,fromStringArrayToUint8:Sw,fromUint8ToStringArray:ds,getAxesPermutation:Qe,getBroadcastDims:ta,getComplexWithIndex:jb,getEinsumComputePath:Yb,getEinsumPermutation:qb,getFusedBiasGradient:kb,getFusedDyActivation:vb,getImageCenter:Lb,getInnerMostAxes:rt,getPermuted:$o,getRaggedRank:sw,getReductionAxes:pt,getReshaped:Co,getReshapedPermuted:No,getRowPartitionTypesHelper:nw,getSliceBeginCoords:zb,getSliceSize:Pb,getSparseFillEmptyRowsIndicesDenseShapeMismatch:hw,getSparseFillEmptyRowsNegativeIndexErrorMessage:dw,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:pw,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:mw,getSparseReshapeInputOutputMismatchErrorMessage:xw,getSparseReshapeInputOutputMultipleErrorMessage:bw,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:fw,getSparseReshapeNegativeOutputDimErrorMessage:gw,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:vw,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:Lp,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:yw,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:ww,getUndoAxesPermutation:Hs,isIdentityPermutation:Zb,log:RI,mergeRealAndImagArrays:hs,prepareAndValidate:Eb,prepareSplitSize:Qb,segment_util:QT,shouldFuse:Sb,slice_util:qT,splitRealAndImagArrays:aw,stridesOrDilationsArePositive:fr,tupleValuesAreOne:pr,upcastType:Yt,validateDefaultValueShape:rw,validateInput:IN,validateUpdateShape:B1,warn:tn},Symbol.toStringTag,{value:"Module"}));OT();var Cw={kernelName:Jc,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>A(n,So(re(t,"float32"),-1))}}};var eE={kernelName:vi,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>{let s=He(re(t,"float32")),r=Dt(pe(Re(1),s));return nt(de(n,r))}}}};var tE={kernelName:ki,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>{let s=Dt(pe(He(re(t,"float32")),1));return de(n,s)}}}};var nE={kernelName:ma,inputsToSave:["a","b"],gradFunc:(n,e)=>{let[t,s]=e,r=be(t.shape,s.shape);return{a:()=>{let a=n,i=pt(t.shape,r);return i.length>0&&(a=ue(a,i)),D(a,t.shape)},b:()=>{let a=n,i=pt(s.shape,r);return i.length>0&&(a=ue(a,i)),D(a,s.shape)}}}};var sE={kernelName:nm,saveAllInputs:!0,gradFunc:(n,e)=>{let t={};return e.forEach((s,r)=>{t[r]=()=>n.clone()}),t}};var rE={kernelName:eh,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>Ce(t)}}};var aE={kernelName:th,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>Ce(t)}}};var iE={kernelName:Ii,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>de(n,Dt(pe(Re(1),He(re(t,"float32")))))}}};var oE={kernelName:Si,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>{let s=Dt(X(Re(1),He(re(t,"float32"))));return de(n,s)}}}};var lE={kernelName:Ni,inputsToSave:["a","b"],gradFunc:(n,e)=>{let[t,s]=e,r=be(t.shape,s.shape);return{a:()=>{let a=X(He(t),He(s)),i=A(n,de(s,a)),o=pt(t.shape,r);return o.length>0&&(i=ue(i,o)),D(i,t.shape)},b:()=>{let a=X(He(t),He(s)),i=nt(A(n,de(t,a))),o=pt(s.shape,r);return o.length>0&&(i=ue(i,o)),D(i,s.shape)}}}};var uE={kernelName:Ci,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>de(n,X(He(re(t,"float32")),1))}}};var cE={kernelName:$i,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>de(n,pe(Re(1),He(re(t,"float32"))))}}};function hE(n,e,t,s,r,a){let i=N(n,"dy","avgPool3dGrad"),o=N(e,"input","avgPool3dGrad"),l=i,u=o,c=!1;o.rank===4&&(c=!0,l=D(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]]),u=D(o,[1,o.shape[0],o.shape[1],o.shape[2],o.shape[3]])),k(l.rank===5,()=>`Error in avgPool3dGrad: dy must be rank 5 but got rank ${l.rank}.`),k(u.rank===5,()=>`Error in avgPool3dGrad: input must be rank 5 but got rank ${u.rank}.`),Vt("avgPool3dGrad",r,a);let h={dy:l,input:u},d={filterSize:t,strides:s,pad:r,dimRoundingMode:a},p=R.runKernel(im,h,d);return c?D(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var dE=_({avgPool3dGrad_:hE});var pE={kernelName:sh,inputsToSave:["x"],gradFunc:(n,e,t)=>{let[s]=e,{filterSize:r,strides:a,pad:i,dimRoundingMode:o}=t;return{x:()=>dE(n,s,r,a,i,o)}}};function fE(n,e,t,s,r){let a=N(n,"dy","avgPoolGrad"),i=N(e,"input","avgPoolGrad");k(i.rank===a.rank,()=>`Rank of input (${i.rank}) does not match rank of dy (${a.rank})`);let o=i,l=a,u=!1;i.rank===3&&(u=!0,o=D(i,[1,i.shape[0],i.shape[1],i.shape[2]]),l=D(a,[1,a.shape[0],a.shape[1],a.shape[2]])),k(l.rank===4,()=>`Error in avgPoolGrad: dy must be rank 4 but got rank ${l.rank}.`),k(o.rank===4,()=>`Error in avgPoolGrad: input must be rank 4 but got rank ${o.rank}.`);let c={dy:l,input:o},h={filterSize:t,strides:s,pad:r},d=R.runKernel(am,c,h);return u?D(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var gE=_({avgPoolGrad_:fE});var mE={kernelName:nh,inputsToSave:["x"],gradFunc:(n,e,t)=>{let[s]=e,{filterSize:r,strides:a,pad:i}=t;return{x:()=>gE(n,s,r,a,i)}}};var bE={kernelName:rh,inputsToSave:["a","b"],gradFunc:(n,e,t)=>{let[s,r]=e,{transposeA:a,transposeB:i}=t;return!a&&!i?{a:()=>Ee(n,r,!1,!0),b:()=>Ee(s,n,!0,!1)}:!a&&i?{a:()=>Ee(n,r,!1,!1),b:()=>Ee(n,s,!0,!1)}:a&&!i?{a:()=>Ee(r,n,!1,!0),b:()=>Ee(s,n,!1,!1)}:{a:()=>Ee(r,n,!0,!0),b:()=>Ee(n,s,!0,!0)}}};var xE={kernelName:ah,gradFunc:(n,e,t)=>{let{blockShape:s,crops:r}=t;return{x:()=>ub(n,s,r)}}};var yE={kernelName:NI,gradFunc:(n,e,t)=>{let s=t,r=s.inputShape,a=s.shape,i=Array.from(a);for(let l=r.length-1;l>=0;l--)if(r[l]===a[l])i[l]=1;else if(r[l]!==1)throw new Error(`broadcastTo(): [${r}] cannot be broadcast to [${a}].`);let o=[];for(let l=0;l<i.length;l++)i[l]>1&&o.push(l);return{x:()=>ue(n,o,!0)}}};var wE={kernelName:Ti,gradFunc:n=>({x:()=>n.clone()})};var vE={kernelName:Ei,gradFunc:n=>({x:()=>Ce(n)})};var kE={kernelName:Ri,inputsToSave:["x"],gradFunc:(n,e,t)=>{let[s]=e,{clipValueMin:r,clipValueMax:a}=t;return{x:()=>Ft(cs(Er(s,r),xa(s,a)),n,Ce(n))}}};var IE={kernelName:ih,inputsToSave:["x"],gradFunc:Cw.gradFunc};var SE={kernelName:oh,saveAllInputs:!0,gradFunc:(n,e,t)=>{let s=e.map(o=>o.shape),{axis:r}=t,a=ke(r,e[0].shape)[0],i=s.map(o=>o[a]);return rn(n,i,a).map(o=>()=>o)}};var CE={kernelName:lh,inputsToSave:["x","filter"],gradFunc:(n,e,t)=>{let[s,r]=e,{dilations:a,strides:i,pad:o,dataFormat:l}=t;return k(pr(a),()=>`Error in gradient of conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${a}'`),{x:()=>Qm(s.shape,n,r,i,o,l),filter:()=>wb(s,n,r.shape,i,o,l)}}};var $E={kernelName:uh,inputsToSave:["dy","filter"],gradFunc:(n,e,t)=>{let[s,r]=e,{strides:a,pad:i,dataFormat:o,dimRoundingMode:l}=t;return{dy:()=>gr(n,r,a,i,o,1,l),filter:()=>wb(n,s,r.shape,a,i,o,l)}}};function NE(n,e,t,s,r){let a=n;n.rank===4&&(a=D(n,[1,n.shape[0],n.shape[1],n.shape[2],n.shape[3]]));let i=e;i.rank===4&&(i=D(e,[1,e.shape[0],e.shape[1],e.shape[2],e.shape[3]])),k(a.rank===5,()=>`Error in conv3dDerFilter: input must be rank 5, but got shape ${a.shape}.`),k(i.rank===5,()=>`Error in conv3dDerFilter: dy must be rank 5, but got shape ${i.shape}.`),k(t.length===5,()=>`Error in conv3dDerFilter: filterShape must be length 5, but got ${t}.`),k(a.shape[4]===t[3],()=>`Error in conv3dDerFilter: depth of input ${a.shape[4]}) must match input depth in filter (${t[3]}.`),k(i.shape[4]===t[4],()=>`Error in conv3dDerFilter: depth of dy (${i.shape[4]}) must match output depth for filter (${t[4]}).`);let o={x:a,dy:i},l={strides:s,pad:r,filterShape:t};return R.runKernel(hm,o,l)}var TE=_({conv3DBackpropFilter_:NE});var EE={kernelName:ch,inputsToSave:["x","filter"],gradFunc:(n,e,t)=>{let{dilations:s,strides:r,pad:a}=t;k(pr(s),()=>`Error in gradient of conv3D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let[i,o]=e;return{x:()=>y1(i.shape,n,o,r,a),filter:()=>TE(i,n,o.shape,r,a)}}};var RE={kernelName:Ai,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>A(nt(M1(re(t,"float32"))),n)}}};var AE={kernelName:Fi,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>A(L1(re(t,"float32")),n)}}};var FE={kernelName:hh,inputsToSave:["x"],gradFunc:(n,e,t)=>{let[s]=e,{axis:r,exclusive:a,reverse:i}=t;return{x:()=>{let o=Qe([r],s.rank),l=v1(n,r,a,!i);return o!=null&&(l=Se(l,o)),l}}}};var DE={kernelName:dh,inputsToSave:["x","filter"],gradFunc:(n,e,t)=>{let{dilations:s,strides:r,pad:a,dimRoundingMode:i}=t,o=s??[1,1];k(pr(o),()=>`Error in gradient of depthwiseConv2dNative: dilation rates greater than 1 are not yet supported. Got dilations '${o}'`);let[l,u]=e;return k(l.rank===4,()=>`Error in gradient of depthwiseConv2dNative: input must be rank 4, but got rank ${l.rank}.`),k(u.rank===4,()=>`Error in gradient of depthwiseConv2dNative: filter must be rank 4, but got rank ${u.rank}.`),k(l.shape[3]===u.shape[2],()=>`Error in gradient of depthwiseConv2d: number of input channels (${l.shape[3]}) must match the inChannels dimension in filter ${u.shape[2]}.`),k($t(r,o),()=>`Error in gradient of depthwiseConv2d: Either strides or dilations must be  1. Got strides ${r} and dilations '${o}'.`),Vt("depthwiseConv2d",a,i),{x:()=>UN(l.shape,n,u,r,a,o,i),filter:()=>BN(l,n,u.shape,r,a,o,i)}}};var _E={kernelName:ph,inputsToSave:["x","filter"],gradFunc:(n,e,t)=>{let[s,r]=e,a={x:s,filter:r,dy:n},i={x:s,filter:r,dy:n};return{x:()=>R.runKernel(cp,a,t),filter:()=>R.runKernel(hp,i,t)}}};var OE={kernelName:_i,outputsToSave:[!0],gradFunc:(n,e)=>{let[t]=e,s={dy:n,y:t};return{x:()=>R.runKernel(wm,s)}}};var ME={kernelName:Oi,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e,s=A(Yn(nt(He(t))),2/Math.sqrt(Math.PI));return{x:()=>A(n,s)}}};var LE={kernelName:Mi,outputsToSave:[!0],gradFunc:(n,e)=>{let[t]=e;return{x:()=>A(n,t)}}};var zE={kernelName:gh,inputsToSave:["input"],gradFunc:(n,e)=>{let[t]=e;return{input:()=>D(n,t.shape)}}};var PE={kernelName:Li,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>A(n,Yn(t))}}};var BE={kernelName:zi,gradFunc:n=>({x:()=>Ce(n)})};var WE={kernelName:Pi,inputsToSave:["a","b"],gradFunc:(n,e)=>{let[t,s]=e,r=be(t.shape,s.shape);return{a:()=>{let a=de(n,re(s,"float32")),i=pt(t.shape,r);return i.length>0?D(ue(a,i),t.shape):a},b:()=>{let a=A(n,re(t,"float32")),i=pt(s.shape,r);i.length>0&&(a=D(ue(a,i),s.shape));let o=He(s);return nt(de(a,re(o,"float32")))}}}};var UE={kernelName:mh,inputsToSave:["x","mean","variance","scale"],gradFunc:(n,e,t)=>{let{varianceEpsilon:s}=t,[r,a,i,o]=e,l=o??Re(1),u=pt(a.shape,r.shape),c=[];if(a.rank===1){for(let g=0;g<r.shape.length-1;++g)c.push(r.shape[g]);c.push(1)}let h=pe(r,a),d=A(n,l),p=D1(X(i,Re(s))),f=A(A(A(p,p),p),Re(-.5));return{x:()=>a.rank===1?D(A(A(n,Nn(D(p,[1,1,1,a.shape[0]]),c)),l),r.shape):D(A(A(n,p),l),r.shape),mean:()=>{let g=A(A(p,Re(-1)),d);return a.rank===1&&(g=ue(g,u)),D(g,a.shape)},variance:()=>{let g=A(A(f,h),d);return a.rank===1&&(g=ue(g,u)),D(g,a.shape)},scale:()=>{let g=A(h,p),b=A(n,g);return a.rank===1&&(b=ue(b,u)),D(b,a.shape)},offset:()=>{let g=n;return a.rank===1&&(g=ue(g,u)),D(g,a.shape)}}}};var VE={kernelName:bh,inputsToSave:["x","indices"],gradFunc:(n,e,t)=>{let[s,r]=e,{axis:a,batchDims:i}=t,o=ke(a,s.shape)[0],l=(u,c,h)=>()=>{let d=u.shape,p=c.size,f=d.slice(0,o),g=f.length,b=d.slice(a,d.length).slice(1),m=b.length,x=s0(0,g),y=s0(g+1,g+1+m),w=r0([f,[p],b]),v=D(h,w),I=D(c,[p]),S=r0([[g],x,y]),C=Se(v,S),$=U1(C,I,u.shape[o]),T=Hs(S);return $=Se($,T),$};if(i===1){let u=s.shape[0],c=s.split(u,0);return{x:()=>An(c.map((h,d)=>l(h,r.slice(d,1),n.slice(d,1))())).reshape(s.shape),indices:()=>r}}else return{x:l(s,r,n),indices:()=>r}}};function s0(n,e){let t=[];for(let s=n;s<e;++s)t.push(s);return t}function r0(n){let e=[];for(let t=0;t<n.length;++t)for(let s=0;s<n[t].length;++s)e.push(n[t][s]);return e}var GE={kernelName:Bi,inputsToSave:["a","b"],gradFunc:(n,e)=>{let[t,s]=e;return{a:()=>Ce(t),b:()=>Ce(s)}}};var HE={kernelName:Wi,gradFunc:n=>({x:()=>re(n,"float32")})};var jE={kernelName:Ui,gradFunc:n=>({x:()=>Ce(n)})};var KE={kernelName:Vi,gradFunc:n=>({x:()=>Ce(n)})};var qE={kernelName:Gi,gradFunc:n=>({x:()=>Ce(n)})};var XE={kernelName:yh,inputsToSave:["x"],gradFunc:(n,e,t)=>{let[s]=e,{alpha:r}=t,a=un(s,0);return{x:()=>Ft(a,n,A(n,r))}}};var YE={kernelName:ji,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>de(n,X(t,1))}}};var ZE={kernelName:Hi,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>de(n,re(t,"float32"))}}};var QE={kernelName:EI,inputsToSave:[],outputsToSave:[!0],gradFunc:(n,e,t)=>{let[s]=e,{axis:r}=t;return{logits:()=>{let a=Yn(s);return pe(n,A(ue(n,r,!0),a))}}}};function JE(n,e,t,s=5,r=1,a=1,i=.5){let o={x:n,y:e,dy:t},l={depthRadius:s,bias:r,alpha:a,beta:i};return R.runKernel($m,o,l)}var eR=_({localResponseNormalizationBackprop_:JE});var tR={kernelName:Ch,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(n,e,t)=>{let[s,r]=e,{depthRadius:a,bias:i,alpha:o,beta:l}=t;return{x:()=>eR(s,r,n,a,i,o,l)}}};function $w(n,e,t,s){return e.rank<t.rank&&(e=D(e,lt(e.shape,s))),n.rank<t.rank&&(n=D(n,lt(n.shape,s))),{x:()=>A(n,re(Xn(t,e),n.dtype))}}var a0={kernelName:$h,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(n,e,t)=>{let s=t,{reductionIndices:r}=s,a=e[0],i=e[1],o=ke(r,a.shape),l=$w(n,i,a,o);return{x:()=>l.x()}}};var nR={kernelName:Ki,inputsToSave:["a","b"],gradFunc:(n,e)=>{let[t,s]=e;return{a:()=>A(n,re(Er(t,s),"float32")),b:()=>A(n,re(gl(t,s),"float32"))}}};function sR(n,e,t,s,r,a,i){let o=N(n,"dy","maxPool3dGrad"),l=N(e,"input","maxPool3dGrad"),u=N(t,"output","maxPool3dGrad"),c=o,h=l,d=u,p=!1;l.rank===4&&(p=!0,c=D(o,[1,o.shape[0],o.shape[1],o.shape[2],o.shape[3]]),h=D(l,[1,l.shape[0],l.shape[1],l.shape[2],l.shape[3]]),d=D(u,[1,u.shape[0],u.shape[1],u.shape[2],u.shape[3]])),k(c.rank===5,()=>`Error in maxPool3dGrad: dy must be rank 5 but got rank ${c.rank}.`),k(h.rank===5,()=>`Error in maxPool3dGrad: input must be rank 5 but got rank ${h.rank}.`),k(d.rank===5,()=>`Error in maxPool3dGrad: output must be rank 5 but got rank ${d.rank}.`),Vt("maxPool3dGrad",a,i);let f={dy:c,input:h,output:d},g={filterSize:s,strides:r,pad:a,dimRoundingMode:i},b=R.runKernel(Tm,f,g);return p?D(b,[b.shape[1],b.shape[2],b.shape[3],b.shape[4]]):b}var rR=_({maxPool3dGrad_:sR});var aR={kernelName:Th,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(n,e,t)=>{let[s,r]=e,{filterSize:a,strides:i,pad:o,dimRoundingMode:l}=t;return{x:()=>rR(n,s,r,a,i,o,l)}}};function iR(n,e,t,s,r,a,i){let o=N(n,"dy","maxPoolGrad"),l=N(e,"input","maxPoolGrad"),u=N(t,"output","maxPoolGrad");k(l.rank===o.rank,()=>`Rank of input (${l.rank}) does not match rank of dy (${o.rank})`),k(o.rank===4,()=>`Error in maxPoolGrad: dy must be rank 4 but got rank ${o.rank}.`),k(l.rank===4,()=>`Error in maxPoolGrad: input must be rank 4 but got rank ${l.rank}.`),Vt("maxPoolGrad",a,i);let c={dy:o,input:l,output:u},h={filterSize:s,strides:r,pad:a,dimRoundingMode:i};return R.runKernel(Nm,c,h)}var oR=_({maxPoolGrad_:iR});var lR={kernelName:Nh,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(n,e,t)=>{let[s,r]=e,{filterSize:a,strides:i,pad:o}=t;return{x:()=>oR(n,s,r,a,i,o)}}};var uR={kernelName:Eh,inputsToSave:["x"],gradFunc:(n,e,t)=>{let[s]=e,{axis:r}=t,a=ke(r,s.shape),i=xt(s.shape,a)[1],o=V(i);return{x:()=>{let l=s.shape.slice();a.forEach(c=>{l[c]=1});let u=D(n,l);return de(A(u,Ks(s.shape,"float32")),o)}}}};var cR={kernelName:Rh,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(n,e,t)=>{let s=t,{axis:r}=s,[a,i]=e,o=ke(r,a.shape),l=$w(n,i,a,o);return{x:()=>l.x()}}};var hR={kernelName:qi,inputsToSave:["a","b"],gradFunc:(n,e)=>{let[t,s]=e;return{a:()=>A(n,re(xa(t,s),"float32")),b:()=>A(n,re(un(t,s),"float32"))}}};var dR={kernelName:Ah,inputsToSave:["x"],gradFunc:(n,e,t)=>{let s=e[0],{paddings:r}=t,a=r.map(i=>i[0]);return{x:()=>Be(n,a,s.shape)}}};var pR={kernelName:Xi,inputsToSave:["a","b"],gradFunc:(n,e)=>{let[t,s]=e,r=be(t.shape,s.shape);return{a:()=>{let a=pt(t.shape,r);return a.length>0?D(ue(n,a),t.shape):n},b:()=>{let a=A(n,nt(rd(de(t,s)))),i=pt(s.shape,r);return i.length>0?D(ue(a,i),s.shape):a}}}};var fR={kernelName:Yi,inputsToSave:["a","b"],gradFunc:(n,e)=>{let[t,s]=e,r=be(t.shape,s.shape);return{a:()=>{let a=A(n,re(s,"float32")),i=pt(t.shape,r);return i.length>0?D(ue(a,i),t.shape):a},b:()=>{let a=A(n,re(t,"float32")),i=pt(s.shape,r);return i.length>0?D(ue(a,i),s.shape):a}}}};var gR={kernelName:Fh,gradFunc:n=>({x:()=>nt(n)})};var mR={kernelName:Oh,inputsToSave:["indices"],gradFunc:(n,e)=>{let t=e[0];return{indices:()=>mt(t.shape,"float32")}}};var bR={kernelName:_h,gradFunc:n=>({x:()=>Ce(n)})};var xR={kernelName:Mh,saveAllInputs:!0,gradFunc:(n,e,t)=>{let{axis:s}=t;return br(n,s).map(r=>()=>r)}};var i0={kernelName:Lh,inputsToSave:["x"],gradFunc:(n,e,t)=>{let s=e[0],{paddings:r}=t,a=r.map(i=>i[0]);return{x:()=>Be(n,a,s.shape)}}};var yR={kernelName:Zi,inputsToSave:["a","b"],outputsToSave:[!0],gradFunc:(n,e)=>{let[t,s,r]=e,a=t,i=s,o=be(a.shape,i.shape);return{a:()=>{let l=re(i,"float32"),u=A(n,A(l,na(a,pe(l,Re(1))))),c=pt(a.shape,o);return c.length>0&&(u=ue(u,c)),D(u,a.shape)},b:()=>{let l=un(a,0),u=Ft(l,Zn(a),Ce(a)),c=A(n,A(r,u)),h=pt(i.shape,o);return h.length>0&&(c=ue(c,h)),D(c,i.shape)}}}};var wR={kernelName:zh,inputsToSave:["x","alpha"],gradFunc:(n,e)=>{let[t,s]=e,r=un(t,0);return{x:()=>Ft(r,n,A(n,s)),alpha:()=>{let a=Ft(r,Ce(n),A(n,t)),i=pt(s.shape,n.shape);return i.length>0&&(a=ue(a,i)),D(a,s.shape)}}}};function vR(n,e,t){let s=n.shape.slice();s[t]=1;let r=D(e,s),a=Fp(n,t,!0,!1),i=Fp(n,t,!0,!0),o=A(a,i);return A(r,o)}function kR(n,e,t){let s=n.shape.length,r=s-t.length,a=Qe(t,s),i=n;a!=null&&(i=Se(n,a));let o=i.shape.slice(),l=o.splice(s-t.length,t.length).reduce((h,d)=>h*d,1);o.push(l);let u=i.reshape(o),c=vR(u,e,r);if(c=c.reshape(i.shape),a!=null){let h=Hs(a);c=Se(c,h)}return c}var IR={kernelName:Ph,inputsToSave:["x"],gradFunc:(n,e,t)=>{let[s]=e,{axis:r}=t,a=[];return r==null?a=s.shape.map((i,o)=>o):typeof r=="number"?a=[r]:a=r,{x:()=>kR(s,n,a)}}};var SR={kernelName:Di,inputsToSave:["a","b"],gradFunc:(n,e)=>{let[t,s]=e,r=be(t.shape,s.shape);return{a:()=>{let a=de(n,re(s,"float32")),i=pt(t.shape,r);return i.length>0?D(ue(a,i),t.shape):a},b:()=>{let a=A(n,re(t,"float32")),i=pt(s.shape,r);i.length>0&&(a=D(ue(a,i),s.shape));let o=He(s);return nt(de(a,re(o,"float32")))}}}};var CR={kernelName:Qi,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>de(n,nt(He(t)))}}};var $R={kernelName:eo,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e,s=A(xa(t,6),So(t));return{x:()=>A(n,re(s,"float32"))}}};var NR={kernelName:Ji,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>A(n,re(So(t),"float32"))}}};var TR={kernelName:Bh,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>D(n,t.shape)}}};var ER={kernelName:Uh,inputsToSave:["images"],gradFunc:(n,e,t)=>{let[s]=e,r={dy:n,images:s};return{images:()=>R.runKernel(Om,r,t)}}};var RR={kernelName:Wh,inputsToSave:["images"],gradFunc:(n,e,t)=>{let[s]=e,r={dy:n,images:s};return{images:()=>R.runKernel(_m,r,t)}}};var AR={kernelName:Vh,gradFunc:(n,e,t)=>{let{dims:s}=t,r=ke(s,n.shape);return{x:()=>mr(n,r)}}};var FR={kernelName:to,gradFunc:n=>({x:()=>Ce(n)})};var DR={kernelName:no,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>nt(de(n,A(na(t,1.5),2)))}}};var _R={kernelName:Gh,inputsToSave:["condition"],gradFunc:(n,e)=>{let[t]=e;return{condition:()=>re(Ce(t),"float32"),t:()=>A(n,re(t,n.dtype)),e:()=>A(n,re(ab(t),n.dtype))}}};var OR={kernelName:so,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>{let s=un(t,Re(0)),r=Re(ld),a=Re(ud),i=A(n,a),o=A(A(n,r),Yn(re(t,"float32")));return Ft(s,i,o)}}}};var MR={kernelName:oo,outputsToSave:[!0],gradFunc:(n,e)=>{let[t]=e;return{x:()=>A(n,A(t,pe(Re(1),t)))}}};var LR={kernelName:io,gradFunc:n=>({x:()=>Ce(n)})};var zR={kernelName:ro,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>A(Jm(re(t,"float32")),n)}}};var PR={kernelName:ao,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>A(w1(re(t,"float32")),n)}}};var BR={kernelName:Hh,inputsToSave:["x"],gradFunc:(n,e,t)=>{let[s]=e,{begin:r,size:a}=t,i=s.shape,[o,l]=ad(s,r,a),u=[];for(let c=0;c<n.rank;c++)u.push([o[c],i[c]-o[c]-l[c]]);return{x:()=>lb(n,u)}}};var WR={kernelName:Xh,outputsToSave:[!0],gradFunc:(n,e,t)=>{let[s]=e,{dim:r}=t,a=!0,i=A(n,s);return{logits:()=>pe(i,A(ue(i,[r],a),s))}}};var UR={kernelName:lo,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>A(n,ba(t))}}};var o0={kernelName:Kh,gradFunc:(n,e,t)=>{let{blockShape:s,paddings:r}=t;return{x:()=>Zm(n,s,r)}}};var l0={kernelName:qh,gradFunc:(n,e,t)=>{let{axis:s}=t;return{x:()=>Pt(n,s)}}};var VR={kernelName:uo,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>de(n,A(Dt(re(t,"float32")),2))}}};var GR={kernelName:Mm,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>A(n,A(re(t,"float32"),2))}}};var HR={kernelName:co,inputsToSave:["a","b"],gradFunc:(n,e)=>{let[t,s]=e,r=Re(2);return{a:()=>A(n,A(r,pe(t,s))),b:()=>A(n,A(r,pe(s,t)))}}};var jR={kernelName:mo,gradFunc:n=>({x:()=>Ce(n)})};var KR={kernelName:ho,inputsToSave:["a","b"],gradFunc:(n,e)=>{let[t,s]=e,r=be(t.shape,s.shape);return{a:()=>{let a=n,i=pt(t.shape,r);return i.length>0&&(a=ue(a,i)),D(a,t.shape)},b:()=>{let a=n,i=pt(s.shape,r);return i.length>0&&(a=ue(a,i)),D(nt(a),s.shape)}}}};var qR={kernelName:jh,inputsToSave:["x"],gradFunc:(n,e,t)=>{let[s]=e,r=s.shape.slice(),{axis:a}=t;ke(a,s.shape).forEach(l=>{r[l]=1});let i=D(n,r),o=A(i,Ks(s.shape,"float32"));return{x:()=>o}}};var XR={kernelName:po,inputsToSave:["x"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>de(n,He(Jm(t)))}}};var YR={kernelName:fo,outputsToSave:[!0],gradFunc:(n,e)=>{let[t]=e;return{x:()=>A(pe(Re(1),He(t)),n)}}};var ZR={kernelName:go,inputsToSave:["x"],gradFunc:(n,e,t)=>{let[s]=e,{reps:r}=t;return{x:()=>{let a=Ce(s);if(s.rank===1)for(let i=0;i<r[0];++i)a=X(a,Be(n,[i*s.shape[0]],[s.shape[0]]));else if(s.rank===2)for(let i=0;i<r[0];++i)for(let o=0;o<r[1];++o)a=X(a,Be(n,[i*s.shape[0],o*s.shape[1]],[s.shape[0],s.shape[1]]));else if(s.rank===3)for(let i=0;i<r[0];++i)for(let o=0;o<r[1];++o)for(let l=0;l<r[2];++l)a=X(a,Be(n,[i*s.shape[0],o*s.shape[1],l*s.shape[2]],[s.shape[0],s.shape[1],s.shape[2]]));else if(s.rank===4)for(let i=0;i<r[0];++i)for(let o=0;o<r[1];++o)for(let l=0;l<r[2];++l)for(let u=0;u<r[3];++u)a=X(a,Be(n,[i*s.shape[0],o*s.shape[1],l*s.shape[2],u*s.shape[3]],[s.shape[0],s.shape[1],s.shape[2],s.shape[3]]));else throw new Error(`Gradient for tile operation is not implemented for rank-${s.rank} tensors yet.`);return a}}}};var QR={kernelName:Kr,gradFunc:(n,e,t)=>{let s=t,{perm:r}=s,a=Hs(r);return{x:()=>Se(n,a)}}};var JR={kernelName:Yh,gradFunc:(n,e,t)=>{let s=t,{axis:r}=s;return{value:()=>An(n,r)}}};var eA={kernelName:Zh,inputsToSave:["segmentIds"],gradFunc:(n,e)=>{let[t]=e;return{x:()=>tA(n,t)}}};function tA(n,e){let t=js(e,Ce(e)),s=nb(n,t),r=Er(e,Re(0,"int32")),a=s.rank-r.rank;for(let o=0;o<a;++o)r=Lt(r,o+1);r=cs(r,Ks(s.shape,"bool"));let i=Ce(s);return Ft(r,s,i)}var nA={kernelName:Qh,gradFunc:n=>({x:()=>Ce(n)})};var sA=[Cw,eE,tE,nE,sE,rE,aE,iE,oE,lE,uE,cE,pE,mE,bE,xE,yE,wE,vE,kE,IE,SE,$E,CE,EE,RE,AE,FE,DE,_E,SR,OE,ME,LE,zE,PE,WE,BE,UE,VE,GE,HE,jE,KE,qE,XE,YE,ZE,QE,tR,a0,a0,nR,aR,lR,uR,cR,hR,dR,pR,fR,gR,mR,bR,xR,i0,i0,yR,wR,IR,CR,$R,NR,TR,ER,RR,AR,FR,DR,_R,OR,MR,LR,zR,PR,BR,WR,UR,o0,o0,l0,l0,VR,HR,GR,jR,KR,qR,XR,YR,ZR,QR,JR,eA,nA];for(let n of sA)AI(n);W().prototype.abs=function(){return this.throwIfDisposed(),Et(this)};W().prototype.acos=function(){return this.throwIfDisposed(),A2(this)};W().prototype.acosh=function(){return this.throwIfDisposed(),D2(this)};W().prototype.add=function(n){return this.throwIfDisposed(),X(this,n)};W().prototype.all=function(n,e){return this.throwIfDisposed(),m1(this,n,e)};W().prototype.any=function(n,e){return this.throwIfDisposed(),Rp(this,n,e)};W().prototype.argMax=function(n){return this.throwIfDisposed(),ja(this,n)};W().prototype.argMin=function(n){return this.throwIfDisposed(),z2(this,n)};W().prototype.asScalar=function(){return this.throwIfDisposed(),k(this.size===1,()=>"The array must have only 1 element."),D(this,[])};W().prototype.asType=function(n){return this.throwIfDisposed(),re(this,n)};W().prototype.as1D=function(){return this.throwIfDisposed(),D(this,[this.size])};W().prototype.as2D=function(n,e){return this.throwIfDisposed(),D(this,[n,e])};W().prototype.as3D=function(n,e,t){return this.throwIfDisposed(),D(this,[n,e,t])};W().prototype.as4D=function(n,e,t,s){return this.throwIfDisposed(),D(this,[n,e,t,s])};W().prototype.as5D=function(n,e,t,s,r){return this.throwIfDisposed(),D(this,[n,e,t,s,r])};W().prototype.asin=function(){return this.throwIfDisposed(),B2(this)};W().prototype.asinh=function(){return this.throwIfDisposed(),U2(this)};W().prototype.atan=function(){return this.throwIfDisposed(),G2(this)};W().prototype.atan2=function(n){return this.throwIfDisposed(),j2(this,n)};W().prototype.atanh=function(){return this.throwIfDisposed(),q2(this)};W().prototype.avgPool=function(n,e,t,s){return this.throwIfDisposed(),Xm(this,n,e,t,s)};W().prototype.batchToSpaceND=function(n,e){return this.throwIfDisposed(),Zm(this,n,e)};W().prototype.batchNorm=function(n,e,t,s,r){return this.throwIfDisposed(),ed(this,n,e,t,s,r)};W().prototype.broadcastTo=function(n){return this.throwIfDisposed(),Wa(this,n)};W().prototype.cast=function(n){return this.throwIfDisposed(),re(this,n)};W().prototype.ceil=function(){return this.throwIfDisposed(),vS(this)};W().prototype.clipByValue=function(n,e){return this.throwIfDisposed(),on(this,n,e)};W().prototype.concat=function(n,e){return this.throwIfDisposed(),n instanceof Ge&&(n=[n]),Pt([this,...n],e)};W().prototype.conv1d=function(n,e,t,s,r,a){return this.throwIfDisposed(),b1(this,n,e,t,s,r,a)};W().prototype.conv2dTranspose=function(n,e,t,s,r){return this.throwIfDisposed(),x1(this,n,e,t,s,r)};W().prototype.conv2d=function(n,e,t,s,r,a){return this.throwIfDisposed(),gr(this,n,e,t,s,r,a)};W().prototype.cos=function(){return this.throwIfDisposed(),Jm(this)};W().prototype.cosh=function(){return this.throwIfDisposed(),w1(this)};W().prototype.cumprod=function(n,e,t){return this.throwIfDisposed(),Fp(this,n,e,t)};W().prototype.cumsum=function(n,e,t){return this.throwIfDisposed(),v1(this,n,e,t)};W().prototype.depthToSpace=function(n,e){return this.throwIfDisposed(),jS(this,n,e)};W().prototype.depthwiseConv2d=function(n,e,t,s,r,a){return this.throwIfDisposed(),eb(this,n,e,t,s,r,a)};W().prototype.dilation2d=function(n,e,t,s,r){return this.throwIfDisposed(),XS(this,n,e,t,s,r)};W().prototype.divNoNan=function(n){return this.throwIfDisposed(),eC(this,n)};W().prototype.div=function(n){return this.throwIfDisposed(),de(this,n)};W().prototype.dot=function(n){return this.throwIfDisposed(),nC(this,n)};W().prototype.elu=function(){return this.throwIfDisposed(),nd(this)};W().prototype.equal=function(n){return this.throwIfDisposed(),Xn(this,n)};W().prototype.erf=function(){return this.throwIfDisposed(),iC(this)};W().prototype.euclideanNorm=function(n,e){return this.throwIfDisposed(),gC(this,n,e)};W().prototype.exp=function(){return this.throwIfDisposed(),Yn(this)};W().prototype.expandDims=function(n){return this.throwIfDisposed(),Lt(this,n)};W().prototype.expm1=function(){return this.throwIfDisposed(),yC(this)};W().prototype.fft=function(){return this.throwIfDisposed(),P1(this)};W().prototype.flatten=function(){return this.throwIfDisposed(),D(this,[this.size])};W().prototype.floor=function(){return this.throwIfDisposed(),rd(this)};W().prototype.floorDiv=function(n){return this.throwIfDisposed(),g1(this,n)};W().prototype.gather=function(n,e,t){return this.throwIfDisposed(),nb(this,n,e,t)};W().prototype.greaterEqual=function(n){return this.throwIfDisposed(),Er(this,n)};W().prototype.greater=function(n){return this.throwIfDisposed(),un(this,n)};W().prototype.ifft=function(){return this.throwIfDisposed(),_p(this)};W().prototype.irfft=function(){return this.throwIfDisposed(),uN(this)};W().prototype.isFinite=function(){return this.throwIfDisposed(),TC(this)};W().prototype.isInf=function(){return this.throwIfDisposed(),RC(this)};W().prototype.isNaN=function(){return this.throwIfDisposed(),FC(this)};W().prototype.leakyRelu=function(n){return this.throwIfDisposed(),rb(this,n)};W().prototype.lessEqual=function(n){return this.throwIfDisposed(),xa(this,n)};W().prototype.less=function(n){return this.throwIfDisposed(),gl(this,n)};W().prototype.localResponseNormalization=function(n,e,t,s){return this.throwIfDisposed(),LC(this,n,e,t,s)};W().prototype.logSigmoid=function(){return this.throwIfDisposed(),GC(this)};W().prototype.logSoftmax=function(n){return this.throwIfDisposed(),$1(this,n)};W().prototype.logSumExp=function(n,e){return this.throwIfDisposed(),N1(this,n,e)};W().prototype.log=function(){return this.throwIfDisposed(),Zn(this)};W().prototype.log1p=function(){return this.throwIfDisposed(),C1(this)};W().prototype.logicalAnd=function(n){return this.throwIfDisposed(),cs(this,n)};W().prototype.logicalNot=function(){return this.throwIfDisposed(),ab(this)};W().prototype.logicalOr=function(n){return this.throwIfDisposed(),T1(this,n)};W().prototype.logicalXor=function(n){return this.throwIfDisposed(),QC(this,n)};W().prototype.matMul=function(n,e,t){return this.throwIfDisposed(),Ee(this,n,e,t)};W().prototype.maxPool=function(n,e,t,s){return this.throwIfDisposed(),ib(this,n,e,t,s)};W().prototype.max=function(n,e){return this.throwIfDisposed(),En(this,n,e)};W().prototype.maximum=function(n){return this.throwIfDisposed(),js(this,n)};W().prototype.mean=function(n,e){return this.throwIfDisposed(),ot(this,n,e)};W().prototype.min=function(n,e){return this.throwIfDisposed(),fl(this,n,e)};W().prototype.minimum=function(n){return this.throwIfDisposed(),Xa(this,n)};W().prototype.mirrorPad=function(n,e){return this.throwIfDisposed(),i$(this,n,e)};W().prototype.mod=function(n){return this.throwIfDisposed(),l$(this,n)};W().prototype.mul=function(n){return this.throwIfDisposed(),A(this,n)};W().prototype.neg=function(){return this.throwIfDisposed(),nt(this)};W().prototype.norm=function(n,e,t){return this.throwIfDisposed(),sd(this,n,e,t)};W().prototype.notEqual=function(n){return this.throwIfDisposed(),ml(this,n)};W().prototype.oneHot=function(n,e=1,t=0){return this.throwIfDisposed(),E1(this,n,e,t)};W().prototype.onesLike=function(){return this.throwIfDisposed(),yn(this)};W().prototype.pad=function(n,e){return this.throwIfDisposed(),lb(this,n,e)};W().prototype.pool=function(n,e,t,s,r,a){return this.throwIfDisposed(),x$(this,n,e,t,s,r,a)};W().prototype.pow=function(n){return this.throwIfDisposed(),na(this,n)};W().prototype.prelu=function(n){return this.throwIfDisposed(),cb(this,n)};W().prototype.prod=function(n,e){return this.throwIfDisposed(),v$(this,n,e)};W().prototype.reciprocal=function(){return this.throwIfDisposed(),V$(this)};W().prototype.relu=function(){return this.throwIfDisposed(),Ar(this)};W().prototype.relu6=function(){return this.throwIfDisposed(),A1(this)};W().prototype.reshapeAs=function(n){return this.throwIfDisposed(),D(this,n.shape)};W().prototype.reshape=function(n){return this.throwIfDisposed(),D(this,n)};W().prototype.resizeBilinear=function(n,e,t){return this.throwIfDisposed(),G1(this,n,e,t)};W().prototype.resizeNearestNeighbor=function(n,e,t){return this.throwIfDisposed(),H1(this,n,e,t)};W().prototype.reverse=function(n){return this.throwIfDisposed(),mr(this,n)};W().prototype.rfft=function(){return this.throwIfDisposed(),dN(this)};W().prototype.round=function(){return this.throwIfDisposed(),F1(this)};W().prototype.rsqrt=function(){return this.throwIfDisposed(),D1(this)};W().prototype.selu=function(){return this.throwIfDisposed(),_1(this)};W().prototype.separableConv2d=function(n,e,t,s,r,a){return this.throwIfDisposed(),O1(this,n,e,t,s,r,a)};W().prototype.sigmoid=function(){return this.throwIfDisposed(),ba(this)};W().prototype.sign=function(){return this.throwIfDisposed(),Q$(this)};W().prototype.sin=function(){return this.throwIfDisposed(),M1(this)};W().prototype.sinh=function(){return this.throwIfDisposed(),L1(this)};W().prototype.slice=function(n,e){return this.throwIfDisposed(),Be(this,n,e)};W().prototype.softmax=function(n){return this.throwIfDisposed(),yb(this,n)};W().prototype.softplus=function(){return this.throwIfDisposed(),wo(this)};W().prototype.spaceToBatchND=function(n,e){return this.throwIfDisposed(),ub(this,n,e)};W().prototype.split=function(n,e){return this.throwIfDisposed(),rn(this,n,e)};W().prototype.sqrt=function(){return this.throwIfDisposed(),Dt(this)};W().prototype.square=function(){return this.throwIfDisposed(),He(this)};W().prototype.squaredDifference=function(n){return this.throwIfDisposed(),fN(this,n)};W().prototype.squeeze=function(n){return this.throwIfDisposed(),Io(this,n)};W().prototype.stack=function(n,e){this.throwIfDisposed();let t=n instanceof Ge?[this,n]:[this,...n];return An(t,e)};W().prototype.step=function(n){return this.throwIfDisposed(),So(this,n)};W().prototype.stridedSlice=function(n,e,t,s,r,a,i,o){return this.throwIfDisposed(),yN(this,n,e,t,s,r,a,i,o)};W().prototype.sub=function(n){return this.throwIfDisposed(),pe(this,n)};W().prototype.sum=function(n,e){return this.throwIfDisposed(),ue(this,n,e)};W().prototype.tan=function(){return this.throwIfDisposed(),vN(this)};W().prototype.tanh=function(){return this.throwIfDisposed(),Ym(this)};W().prototype.tile=function(n){return this.throwIfDisposed(),Nn(this,n)};W().prototype.toBool=function(){return this.throwIfDisposed(),re(this,"bool")};W().prototype.toFloat=function(){return this.throwIfDisposed(),re(this,"float32")};W().prototype.toInt=function(){return this.throwIfDisposed(),re(this,"int32")};W().prototype.topk=function(n,e){return this.throwIfDisposed(),CN(this,n,e)};W().prototype.transpose=function(n){return this.throwIfDisposed(),Se(this,n)};W().prototype.unique=function(n){return this.throwIfDisposed(),TN(this,n)};W().prototype.unsortedSegmentSum=function(n,e){return this.throwIfDisposed(),U1(this,n,e)};W().prototype.unstack=function(n){return this.throwIfDisposed(),br(this,n)};W().prototype.where=function(n,e){return this.throwIfDisposed(),Ft(n,this,e)};W().prototype.zerosLike=function(){return this.throwIfDisposed(),Ce(this)};var Un=class n extends Error{constructor(e){super(e),Object.setPrototypeOf(this,n.prototype)}},mn=class n extends Error{constructor(e){super(e),Object.setPrototypeOf(this,n.prototype)}},E=class n extends Error{constructor(e){super(e),Object.setPrototypeOf(this,n.prototype)}},xe=class n extends Error{constructor(e){super(e),Object.setPrototypeOf(this,n.prototype)}},zp=class n extends Error{constructor(e){super(e),Object.setPrototypeOf(this,n.prototype)}};var $l=class{constructor(e){this.maxEntries=e||100,this.cache=new Map}get(e){let t;return this.cache.has(e)&&(t=this.cache.get(e),this.cache.delete(e),this.cache.set(e,t)),t}put(e,t){if(this.cache.has(e))this.cache.delete(e);else if(this.cache.size>=this.maxEntries){let s=this.cache.keys().next().value;this.cache.delete(s)}this.cache.set(e,t)}getMaxEntries(){return this.maxEntries}setMaxEntries(e){if(e<0)throw new Error(`The maxEntries of LRU caches must be at least 0, but got ${e}.`);if(this.maxEntries>e)for(let t=0;t<this.maxEntries-e;t++){let s=this.cache.keys().next().value;this.cache.delete(s)}this.maxEntries=e}};function xr(n,e){if(Array.isArray(n)){let t=[];for(let s=0;s<e;s++)t=t.concat(n);return t}else{let t=new Array(e);return t.fill(n),t}}function Vn(n,e){if(!n)throw new zp(e)}function u0(n,e){let t=0;for(let s of n)s===e&&t++;return t}function zt(n){return n.length===1?n[0]:n}function Fe(n){return Array.isArray(n)?n:[n]}function ss(n){let e=n.replace(/(.)([A-Z][a-z0-9]+)/g,"$1_$2").replace(/([a-z])([A-Z])/g,"$1_$2").toLowerCase();return e[0]!=="_"?e:"private"+e}function tr(n){return n.length<=1||n.indexOf("_")===-1?n:n.replace(/[_]+(\w|$)/g,(e,t)=>t.toUpperCase())}var hn={};function ex(n){if(n==null)return null;let e={};return e.className=n.getClassName(),e.config=n.getConfig(),e}function Pp(n){if(!(n==null||typeof n!="object"))if(Array.isArray(n))n.forEach(e=>Pp(e));else{let e=Object.keys(n);for(let t of e){let s=n[t];s!=null&&typeof s=="object"&&(!Array.isArray(s)&&s.type==="ndarray"&&typeof s.value=="number"?n[t]=s.value:Pp(s))}}}function To(n,e={},t={},s="object",r=!1){if(typeof n=="string"){let a=n,i;if(a in t)i=t[a];else if(a in hn)i=hn[a];else if(i=e[a],i==null)throw new E(`Unknown ${s}: ${n}. This may be due to one of the following reasons:
1. The ${s} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.
2. The custom ${s} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);return i}else{let a=n;if(a.className==null||a.config==null)throw new E(`${s}: Improper config format: ${JSON.stringify(a)}.
'className' and 'config' must set.`);let i=a.className,o,l;if(i in t?[o,l]=t[i]:i in hn?[o,l]=hn.className:i in e&&([o,l]=e[i]),o==null)throw new E(`Unknown ${s}: ${i}. This may be due to one of the following reasons:
1. The ${s} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.
2. The custom ${s} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);if(l!=null){let u={};for(let p of Object.keys(hn))u[p]=hn[p];for(let p of Object.keys(t))u[p]=t[p];let c=a.config;c.customObjects=u;let h=Object.assign({},hn);for(let p of Object.keys(t))hn[p]=t[p];Pp(a.config);let d=l(o,a.config,t,r);return hn=Object.assign({},h),d}else{let u=Object.assign({},hn);for(let h of Object.keys(t))hn[h]=t[h];let c=new o(a.config);return hn=Object.assign({},u),c}}}function rA(n,e){return n<e?-1:n>e?1:0}function Uo(n,e){return-1*rA(n,e)}function Ts(n){if(n==null)return n;let e=[];for(let t of n)e.indexOf(t)===-1&&e.push(t);return e}function aA(n){if(n==null)throw new E(`Invalid value in obj: ${JSON.stringify(n)}`);for(let e in n)if(n.hasOwnProperty(e))return!1;return!0}function Dr(n,e,t){if(t!=null&&n.indexOf(t)<0)throw new E(`${t} is not a valid ${e}.  Valid values are ${n} or null/undefined.`)}function tx(n,e,t=0,s=1/0){return Vn(t>=0),Vn(s>=t),Array.isArray(n)&&n.length>=t&&n.length<=s&&n.every(r=>typeof r===e)}function bt(n,e){Array.isArray(n)?(k(n.length>0,()=>`${e} is unexpectedly an empty array.`),n.forEach((t,s)=>bt(t,`element ${s+1} of ${e}`))):k(Number.isInteger(n)&&n>0,()=>`Expected ${e} to be a positive integer, but got ${Nw(n)}.`)}function Nw(n){return n===null?"null":Array.isArray(n)?"["+n.map(e=>Nw(e)).join(",")+"]":typeof n=="string"?`"${n}"`:`${n}`}function iA(n,e,t){let s=t!=null?t():It(),r;return(...a)=>{let i=t!=null?t():It();return i-s<e||(s=i,r=n(...a)),r}}function Tw(n){return n==="relu"?"relu":n==="linear"?"linear":n==="elu"?"elu":null}var oA=0;function Ew(){return oA++}var Vo={};function cd(n=""){return n in Vo||(Vo[n]=0),Vo[n]+=1,n+Vo[n].toString()}var lA=["channelsFirst","channelsLast"],uA=["nearest","bilinear"],cA=["valid","same","causal"],hA=["max","avg"],dA=["sum","mul","concat","ave"];var Pr=new Map;function at(n){Dr(lA,"DataFormat",n)}function pA(n){Dr(uA,"InterpolationFormat",n)}function cn(n){Dr(cA,"PaddingMode",n)}function Rw(n){Dr(hA,"PoolMode",n)}var Ua=[],c0="/";function lr(n,e){Ua.push(n);try{let t=e();return Ua.pop(),t}catch(t){throw Ua.pop(),t}}function fA(){return Ua.length===0?"":Ua.join(c0)+c0}function Aw(n){if(!Dw(n))throw new Error("Not a valid tensor name: '"+n+"'");return fA()+n}function Fw(n){if(!Dw(n))throw new Error("Not a valid tensor name: '"+n+"'");Pr.has(n)||Pr.set(n,0);let e=Pr.get(n);if(Pr.set(n,Pr.get(n)+1),e>0){let t=`${n}_${e}`;return Pr.set(t,1),t}else return n}var gA=new RegExp(/^[A-Za-z0-9][-A-Za-z0-9\._\/]*$/);function Dw(n){return!!n.match(gA)}function mA(n){return n===parseInt(n.toString(),10)}function Es(n,e,t){e==null&&(e=0),t==null&&(t=n.length);let s=1;for(let r=e;r<t;++r)s*=n[r];return s}function ra(n){if(n.length===0)return Number.NaN;let e=Number.POSITIVE_INFINITY;for(let t=0;t<n.length;t++){let s=n[t];s<e&&(e=s)}return e}function Os(n){if(n.length===0)return Number.NaN;let e=Number.NEGATIVE_INFINITY;for(let t=0;t<n.length;t++){let s=n[t];s>e&&(e=s)}return e}function Fn(n,e){if(e<n)throw new E(`end (${e}) < begin (${n}) is forbidden.`);let t=[];for(let s=n;s<e;++s)t.push(s);return t}var Ed;function ut(){return Ed==null&&(Ed=Is().epsilon()),Ed}function Dn(){return"channelsLast"}function ps(n,e){return re(n,e)}function Eo(n,e=-1){let t=n.shape.slice();return e<0&&(e=t.length+e+1),t.splice(e,0,1),D(n,t)}function bA(n,e){return F(()=>{if(n.shape.length!==2)throw new E(`repeat() expects a rank-2 tensor, but received a rank-${n.shape.length} tensor.`);let t=Eo(n,1);return Bp(t,[1,e,1])})}function xA(n){let e=[Es(n.shape)];return D(n,e)}function yA(n){if(n.rank<=1)throw new E(`batchFlatten requires a minimum rank of 2. Got rank: ${n.rank}.`);let e=[n.shape[0],Es(n.shape,1)];return D(n,e)}function ur(n,e,t){return F(()=>{switch(n.rank){case 1:return bb(n,e,t);case 2:return z1(n,[e,0],[t,n.shape[1]]);case 3:return xb(n,[e,0,0],[t,n.shape[1],n.shape[2]]);case 4:return yl(n,[e,0,0,0],[t,n.shape[1],n.shape[2],n.shape[3]]);case 5:return Be(n,[e,0,0,0,0],[t,n.shape[1],n.shape[2],n.shape[3],n.shape[4]]);case 6:return Be(n,[e,0,0,0,0,0],[t,n.shape[1],n.shape[2],n.shape[3],n.shape[4],n.shape[5]]);default:throw new E(`sliceAlongFirstAxis() received an unsupported tensor rank: ${n.rank}`)}})}function Rd(n,e,t){return F(()=>{switch(n.rank){case 1:return bb(n,e,t);case 2:return z1(n,[0,e],[n.shape[0],t]);case 3:return xb(n,[0,0,e],[n.shape[0],n.shape[1],t]);case 4:return yl(n,[0,0,0,e],[n.shape[0],n.shape[1],n.shape[2],t]);default:throw new E(`sliceAlongLastAxis() received an unsupported tensor rank: ${n.rank}`)}})}function Go(n,e,t,s){return F(()=>{switch(n.rank){case 1:return bb(n,e,t);case 2:switch(s){case 1:return ur(n,e,t);case 2:return Rd(n,e,t);default:throw new E(`The axis is not within the rank of the tensor ${s}`)}case 3:switch(s){case 1:return ur(n,e,t);case 2:return xb(n,[0,e,0],[n.shape[0],t,n.shape[2]]);case 3:return Rd(n,e,t);default:throw new E(`The axis is not within the rank of the tensor ${s}`)}case 4:switch(s){case 1:return ur(n,e,t);case 2:return yl(n,[0,e,0,0],[n.shape[0],t,n.shape[2],n.shape[3]]);case 3:return yl(n,[0,0,e,0],[n.shape[0],n.shape[1],t,n.shape[3]]);case 4:return Rd(n,e,t);default:throw new E(`The axis is not within the rank of the tensor ${s}`)}default:throw new E(`sliceAlongLastAxis() received an unsupported tensor rank: ${n.rank}`)}})}function nx(n,e=-1){let t;return e<0&&(t=n[0].rank,t!==0?e=t:e=0),e===n[0].rank&&(e=-1),Pt(n,e)}function h0(n,e){switch(n.rank){case 1:return SS([n,e]);case 2:return $S([n,e],0);case 3:return TS([n,e],0);case 4:return RS([n,e],0);default:throw new E(`concatAlongFirstAxis() received an unsupported tensor rank: ${n.rank}`)}}function Bp(n,e){if(Array.isArray(e)||(e=[e]),n.rank!==e.length)throw new E(`The length of input n (${e.length}) does not match the number of dimensions in input x (${n.rank})`);return Nn(n,e)}function hd(n,e=0,t=1,s,r){return P$(n,e,t,s,r)}function qn(n,e,t,s){if(n.rank<2||e.rank<2)throw new xe(`dot requires both inputs to be rank >= 2 but got x shape = ${n.shape} and y shape = ${e.shape}`);if(e.rank>=3){let r=n.shape.slice(-1)[0],a=e.shape.slice(-2)[0];if(r!==a)throw new xe(`If rank y >= 3, then the second last dim of y must equal the last dim of x but got x shape = ${n.shape} and  y shape = ${e.shape}`)}if(n.rank===2&&e.rank===2)return qx({a:n,b:e,transposeA:!1,transposeB:!1,bias:s?Wp(n.rank,s,Dn()):null,activation:t});{let r=n.shape.slice(),a=r.pop();n=D(n,[-1,a]);let i=e.shape.slice(),o=i.pop(),l=i.pop(),u=[...i,o],c=Array.from({length:e.rank},(d,p)=>p===0?e.rank-2:p<=e.rank-2?p-1:p);e=D(Se(e,c),[l,-1]);let h=[...r,...u];return D(qx({a:n,b:e,transposeA:!1,transposeB:!1,bias:s?Wp(n.rank,s,Dn()):null,activation:t}),h)}}function _w(n,e,t){return F(()=>(Array.isArray(e)?e=Xt(e,"int32"):e=re(e,"int32"),nb(n,e,t)))}function Ro(n){return A(n,n)}function Wp(n,e,t){let s=e.shape;if(e.rank!==1&&e.rank!==n)throw new E(`Unexpected bias dimensions: ${e.rank}; expected it to be 1 or ${n}`);if(n===5){if(t==="channelsFirst")return s.length===1?D(e,[1,s[0],1,1,1]):D(e,[1,s[3],s[0],s[1],s[2]]);if(t==="channelsLast")return s.length===1?D(e,[1,1,1,1,s[0]]):D(e,[1].concat(s))}else if(n===4){if(t==="channelsFirst")return s.length===1?D(e,[1,s[0],1,1]):D(e,[1,s[2],s[0],s[1]]);if(t==="channelsLast")return s.length===1?D(e,[1,1,1,s[0]]):D(e,[1].concat(s))}else if(n===3){if(t==="channelsFirst")return s.length===1?D(e,[1,s[0],1]):D(e,[1,s[1],s[0]]);if(t==="channelsLast")return s.length===1?D(e,[1,1,s[0]]):D(e,[1].concat(s))}else if(n<3)return e;throw new E(`Unsupported input rank by biasAdd: ${e.rank}`)}function Mn(n,e,t){return F(()=>(t==null&&(t=Dn()),at(t),X(n,Wp(n.rank,e,t))))}function wA(n,e=1){if(e!==1)throw new xe(`Support for alpha values other than 1 (${e}) is not implemented yet.`);return nd(n)}function vA(n){return F(()=>de(n,X(Et(n),1)))}function Ow(n,e,t,s){return F(()=>ON(n,e,t,s))}function kA(n){return F(()=>{let e=X(.5,A(.2,n));return on(e,0,1)})}function Ao(n,e,t=!1){return t?n():e()}var IA=["fanIn","fanOut","fanAvg"],SA=["normal","uniform","truncatedNormal"];function CA(n){Dr(IA,"FanMode",n)}function $A(n){Dr(SA,"Distribution",n)}var Zt=class extends Ds{fromConfigUsesCustomObjects(){return!1}getConfig(){return{}}},Nl=class extends Zt{apply(e,t){return mt(e,t)}};Nl.className="Zeros";K(Nl);var Ja=class extends Zt{apply(e,t){return Ks(e,t)}};Ja.className="Ones";K(Ja);var Tl=class extends Zt{constructor(e){if(super(),typeof e!="object")throw new E(`Expected argument of type ConstantConfig but got ${e}`);if(e.value===void 0)throw new E(`config must have value set but got ${e}`);this.value=e.value}apply(e,t){return F(()=>A(Re(this.value),Ks(e,t)))}getConfig(){return{value:this.value}}};Tl.className="Constant";K(Tl);var El=class extends Zt{constructor(e){super(),this.DEFAULT_MINVAL=-.05,this.DEFAULT_MAXVAL=.05,this.minval=e.minval||this.DEFAULT_MINVAL,this.maxval=e.maxval||this.DEFAULT_MAXVAL,this.seed=e.seed}apply(e,t){return ko(e,this.minval,this.maxval,t,this.seed)}getConfig(){return{minval:this.minval,maxval:this.maxval,seed:this.seed}}};El.className="RandomUniform";K(El);var Rl=class extends Zt{constructor(e){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=e.mean||this.DEFAULT_MEAN,this.stddev=e.stddev||this.DEFAULT_STDDEV,this.seed=e.seed}apply(e,t){if(t=t||"float32",t!=="float32"&&t!=="int32")throw new xe(`randomNormal does not support dType ${t}.`);return hd(e,this.mean,this.stddev,t,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}};Rl.className="RandomNormal";K(Rl);var Al=class extends Zt{constructor(e){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=e.mean||this.DEFAULT_MEAN,this.stddev=e.stddev||this.DEFAULT_STDDEV,this.seed=e.seed}apply(e,t){if(t=t||"float32",t!=="float32"&&t!=="int32")throw new xe(`truncatedNormal does not support dType ${t}.`);return W1(e,this.mean,this.stddev,t,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}};Al.className="TruncatedNormal";K(Al);var Fl=class extends Zt{constructor(e){super(),this.gain=e.gain!=null?e.gain:1}apply(e,t){return F(()=>{if(e.length!==2||e[0]!==e[1])throw new E("Identity matrix initializer can only be used for 2D square matrices.");return A(this.gain,S1(e[0]))})}getConfig(){return{gain:this.gain}}};Fl.className="Identity";K(Fl);function NA(n,e="channelsLast"){let t,s;if(at(e),n.length===2)t=n[0],s=n[1];else if([3,4,5].indexOf(n.length)!==-1){if(e==="channelsFirst"){let r=Es(n,2);t=n[1]*r,s=n[0]*r}else if(e==="channelsLast"){let r=Es(n,0,n.length-2);t=n[n.length-2]*r,s=n[n.length-1]*r}}else{let r=Es(n);t=Math.sqrt(r),s=Math.sqrt(r)}return[t,s]}var _t=class extends Zt{constructor(e){if(super(),e.scale<0)throw new E(`scale must be a positive float. Got: ${e.scale}`);this.scale=e.scale==null?1:e.scale,this.mode=e.mode==null?"fanIn":e.mode,CA(this.mode),this.distribution=e.distribution==null?"normal":e.distribution,$A(this.distribution),this.seed=e.seed}apply(e,t){let s=NA(e),r=s[0],a=s[1],i=this.scale;if(this.mode==="fanIn"?i/=Math.max(1,r):this.mode==="fanOut"?i/=Math.max(1,a):i/=Math.max(1,(r+a)/2),this.distribution==="normal"){let o=Math.sqrt(i);if(t=t||"float32",t!=="float32"&&t!=="int32")throw new xe(`${this.getClassName()} does not support dType ${t}.`);return W1(e,0,o,t,this.seed)}else{let o=Math.sqrt(3*i);return ko(e,-o,o,t,this.seed)}}getConfig(){return{scale:this.scale,mode:this.mode,distribution:this.distribution,seed:this.seed}}};_t.className="VarianceScaling";K(_t);var ei=class extends _t{constructor(e){super({scale:1,mode:"fanAvg",distribution:"uniform",seed:e==null?null:e.seed})}getClassName(){return _t.className}};ei.className="GlorotUniform";K(ei);var ti=class extends _t{constructor(e){super({scale:1,mode:"fanAvg",distribution:"normal",seed:e==null?null:e.seed})}getClassName(){return _t.className}};ti.className="GlorotNormal";K(ti);var ni=class extends _t{constructor(e){super({scale:2,mode:"fanIn",distribution:"normal",seed:e==null?null:e.seed})}getClassName(){return _t.className}};ni.className="HeNormal";K(ni);var si=class extends _t{constructor(e){super({scale:2,mode:"fanIn",distribution:"uniform",seed:e==null?null:e.seed})}getClassName(){return _t.className}};si.className="HeUniform";K(si);var ri=class extends _t{constructor(e){super({scale:1,mode:"fanIn",distribution:"normal",seed:e==null?null:e.seed})}getClassName(){return _t.className}};ri.className="LeCunNormal";K(ri);var ai=class extends _t{constructor(e){super({scale:1,mode:"fanIn",distribution:"uniform",seed:e==null?null:e.seed})}getClassName(){return _t.className}};ai.className="LeCunUniform";K(ai);var Dl=class extends Zt{constructor(e){super(),this.DEFAULT_GAIN=1,this.ELEMENTS_WARN_SLOW=2e3,this.gain=e.gain==null?this.DEFAULT_GAIN:e.gain,this.seed=e.seed}apply(e,t){return F(()=>{if(e.length<2)throw new xe("Shape must be at least 2D.");if(t!=="int32"&&t!=="float32"&&t!==void 0)throw new TypeError(`Unsupported data type ${t}.`);t=t;let s=V(e.slice(0,-1)),r=e[e.length-1],a=s*r;a>this.ELEMENTS_WARN_SLOW&&console.warn(`Orthogonal initializer is being called on a matrix with more than ${this.ELEMENTS_WARN_SLOW} (${a}) elements: Slowness may result.`);let i=[Math.max(r,s),Math.min(r,s)],o=hd(i,0,1,t,this.seed),l=AT.qr(o,!1),u=l[0],c=l[1].flatten().stridedSlice([0],[Math.min(r,s)*Math.min(r,s)],[Math.min(r,s)+1]);return u=A(u,c.sign()),s<r&&(u=u.transpose()),A(Re(this.gain),u.reshape(e))})}getConfig(){return{gain:this.gain,seed:this.seed}}};Dl.className="Orthogonal";K(Dl);var d0={constant:"Constant",glorotNormal:"GlorotNormal",glorotUniform:"GlorotUniform",heNormal:"HeNormal",heUniform:"HeUniform",identity:"Identity",leCunNormal:"LeCunNormal",leCunUniform:"LeCunUniform",ones:"Ones",orthogonal:"Orthogonal",randomNormal:"RandomNormal",randomUniform:"RandomUniform",truncatedNormal:"TruncatedNormal",varianceScaling:"VarianceScaling",zeros:"Zeros"};function p0(n,e={}){return To(n,_s.getMap().classNameMap,e,"initializer")}function Ze(n){return ex(n)}function qe(n){if(typeof n=="string"){let e=n in d0?d0[n]:n;if(e==="GlorotNormal")return new ti;if(e==="GlorotUniform")return new ei;if(e==="HeNormal")return new ni;if(e==="HeUniform")return new si;if(e==="LeCunNormal")return new ri;if(e==="LeCunUniform")return new ai;{let t={};return t.className=e,t.config={},p0(t)}}else return n instanceof Zt?n:p0(n)}function Up(n){return Array.isArray(n)&&Array.isArray(n[0])}function _l(n){return n.length===0?[]:Array.isArray(n[0])?n:[n]}function fe(n){let e;if(Array.isArray(n)){if(n.length!==1)throw new E(`Expected Tensor length to be 1; got ${n.length}`);e=n[0]}else e=n;return e}function Ne(n){if(Array.isArray(n)&&Array.isArray(n[0])){if(n.length===1)return n=n,n[0];throw new E(`Expected exactly 1 Shape; got ${n.length}`)}else return n}function Ol(n){let e=0;for(let t of n)t.shape.length===0?e+=1:e+=t.shape.reduce((s,r)=>s*r);return e}var f0="Variable",Vp=class{constructor(e,t="float32",s=f0,r=!0,a=null){this.dtype=t??"float32",this.shape=e.shape,this.id=Ew(),s=s??f0,this.originalName=Aw(s),this.name=Fw(this.originalName),this.trainable_=r,this.constraint=a,this.val=AN(e,this.trainable_,this.name,this.dtype)}read(){return this.assertNotDisposed(),this.val}write(e){return this.assertNotDisposed(),TA(this.val,e),this.val.id!==e.id&&(this.val.assign(e),this.constraint!=null&&this.val.assign(this.constraint.apply(this.val))),this}dispose(){this.assertNotDisposed(),this.val.dispose()}assertNotDisposed(){if(this.val.isDisposed)throw new Error(`LayersVariable ${this.name} is already disposed.`)}get trainable(){return this.trainable_}set trainable(e){this.trainable_=e,this.val.trainable=e}};function TA(n,e){if(n.shape.toString()!==e.shape.toString())throw new Error("Shape mismatch: "+JSON.stringify(n.shape)+" vs. "+JSON.stringify(e.shape))}function Gp(n){return n.map(e=>e.read())}function sx(n){n.forEach(e=>{e[0].write(e[1])})}var tt=class{constructor(e){this.dtype=e.dtype,this.shape=e.shape,e.shape!=null?this.ndim=e.shape.length:this.ndim=e.ndim,this.maxNDim=e.maxNDim,this.minNDim=e.minNDim,this.axes=e.axes||{}}},wn=class{constructor(e,t,s,r,a,i,o){this.dtype=e,this.shape=t,this.sourceLayer=s,this.inputs=r,this.callArgs=a,this.outputTensorIndex=o,this.id=Ew(),i!=null&&(this.originalName=Aw(i),this.name=Fw(this.originalName)),this.rank=t.length}},EA=0,aa=class{constructor(e,t){this.callArgs=t,this.id=EA++,this.outboundLayer=e.outboundLayer,this.inboundLayers=e.inboundLayers,this.nodeIndices=e.nodeIndices,this.tensorIndices=e.tensorIndices,this.inputTensors=e.inputTensors,this.outputTensors=e.outputTensors,this.inputMasks=e.inputMasks,this.outputMasks=e.outputMasks,this.inputShapes=e.inputShapes,this.outputShapes=e.outputShapes;for(let s of e.inboundLayers)s?.outboundNodes.push(this);e.outboundLayer.inboundNodes.push(this)}getConfig(){let e=[];for(let t of this.inboundLayers)t!=null?e.push(t.name):e.push(null);return{outboundLayer:this.outboundLayer?this.outboundLayer.name:null,inboundLayers:e,nodeIndices:this.nodeIndices,tensorIndices:this.tensorIndices}}},RA=0,ye=class extends Ds{constructor(e={}){super(),this._callHook=null,this._addedWeightNames=[],this._stateful=!1,this.id=RA++,this.activityRegularizer=null,this.inputSpec=null,this.supportsMasking=!1,this._trainableWeights=[],this._nonTrainableWeights=[],this._losses=[],this._updates=[],this._built=!1,this.inboundNodes=[],this.outboundNodes=[];let t=e.name;if(!t){let s=this.getClassName();t=ss(s)+"_"+cd(s)}if(this.name=t,this.trainable_=e.trainable==null?!0:e.trainable,e.inputShape!=null||e.batchInputShape!=null){let s;if(e.batchInputShape!=null)s=e.batchInputShape;else if(e.inputShape!=null){let a=null;e.batchSize!=null&&(a=e.batchSize),s=[a].concat(e.inputShape)}this.batchInputShape=s;let r=e.dtype;r==null&&(r=e.inputDType),r==null&&(r="float32"),this.dtype=r}e.weights!=null?this.initialWeights=e.weights:this.initialWeights=null,this._refCount=null,this.fastWeightInitDuringBuild=!1}static nodeKey(e,t){return e.name+"_ib-"+t.toString()}getNodeAtIndex(e,t){if(this.inboundNodes.length===0)throw new mn(`The layer has never been called and thus has no defined ${t}.`);if(this.inboundNodes.length<=e)throw new E(`Asked to get ${t} at node ${e}, but the layer has only ${this.inboundNodes.length} inbound nodes.`);return this.inboundNodes[e]}getInputAt(e){return zt(this.getNodeAtIndex(e,"input").inputTensors)}getOutputAt(e){return zt(this.getNodeAtIndex(e,"output").outputTensors)}get input(){if(this.inboundNodes.length>1)throw new Un(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer input" is ill-defined. Use \`getInputAt(nodeIndex)\` instead.`);if(this.inboundNodes.length===0)throw new Un(`Layer ${this.name} is not connected, no input to return.`);return zt(this.getNodeAtIndex(0,"input").inputTensors)}get output(){if(this.inboundNodes.length===0)throw new Un(`Layer ${this.name} has no inbound nodes.`);if(this.inboundNodes.length>1)throw new Un(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer output" is ill-defined. Use \`getOutputAt(nodeIndex)\` instead.`);return zt(this.getNodeAtIndex(0,"output").outputTensors)}get losses(){return this._losses}calculateLosses(){return this.losses.map(e=>e())}get updates(){return this._updates}get built(){return this._built}set built(e){this._built=e}get trainable(){return this.trainable_}set trainable(e){this._trainableWeights.forEach(t=>t.trainable=e),this.trainable_=e}get trainableWeights(){return this.trainable_?this._trainableWeights.filter(e=>e.trainable):[]}set trainableWeights(e){this._trainableWeights=e}get nonTrainableWeights(){return this.trainable?this._trainableWeights.filter(e=>!e.trainable).concat(this._nonTrainableWeights):this._trainableWeights.concat(this._nonTrainableWeights)}set nonTrainableWeights(e){this._nonTrainableWeights=e}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}get stateful(){return this._stateful}resetStates(){if(!this.stateful)throw new Error("Cannot call the resetStates() method of a non-stateful Layer object.")}assertInputCompatibility(e){let t=Fe(e);if(this.inputSpec==null||this.inputSpec.length===0)return;let s=Fe(this.inputSpec);if(t.length!==s.length)throw new E(`Layer ${this.name} expects ${s.length} inputs, but it received ${t.length} input tensors. Input received: ${e}`);for(let r=0;r<t.length;r++){let a=t[r],i=s[r];if(i==null)continue;let o=a.rank;if(i.ndim!=null&&o!==i.ndim)throw new E(`Input ${r} is incompatible with layer ${this.name}: expected ndim=${i.ndim}, found ndim=${o}`);if(i.maxNDim!=null&&o>i.maxNDim)throw new E(`Input ${r} is incompatible with layer ${this.name}: expected max_ndim=${i.maxNDim}, found ndim=${o}`);if(i.minNDim!=null&&o<i.minNDim)throw new E(`Input ${r} is incompatible with layer ${this.name}: expected min_ndim=${i.minNDim}, found ndim=${o}.`);if(i.dtype!=null&&a.dtype!==i.dtype)throw new E(`Input ${r} is incompatible with layer ${this.name} : expected dtype=${i.dtype}, found dtype=${a.dtype}.`);if(i.axes){let l=a.shape;for(let u in i.axes){let c=Number(u),h=i.axes[u],d=c>=0?l[c]:l[l.length+c];if(h!=null&&[h,null].indexOf(d)===-1)throw new E(`Input ${r} is incompatible with layer ${this.name}: expected axis ${c} of input shape to have value ${h} but got shape ${l}.`)}}if(i.shape!=null)for(let l=0;l<i.shape.length;++l){let u=i.shape[l],c=a.shape[l];if(u!=null&&c!=null&&u!==c)throw new E(`Input ${r} is incompatible with layer ${this.name}: expected shape=${i.shape}, found shape=${a.shape}.`)}}}call(e,t){return e}invokeCallHook(e,t){this._callHook!=null&&this._callHook(e,t)}setCallHook(e){this._callHook=e}clearCallHook(){this._callHook=null}apply(e,t){t=t||{},this.assertNotDisposed();let s=Fe(e),r=DA(e),a=_A(e);if(r===a)throw new E("Arguments to apply() must be all SymbolicTensors or all Tensors");return lr(this.name,()=>{if(!this.built){this.assertInputCompatibility(e);let i=[];for(let o of Fe(e))i.push(o.shape);this.build(zt(i)),this.built=!0,this.initialWeights&&this.setWeights(this.initialWeights),this._refCount===null&&a&&(this._refCount=1)}if(this.assertInputCompatibility(e),a){let i=this.call(e,t);this.supportsMasking&&this.setMaskMetadata(e,i);let o=Fe(i),l=[];for(let u of o)s.indexOf(u)!==-1&&(u=u.clone()),l.push(u);if(i=zt(l),this.activityRegularizer!=null)throw new xe("Layer invocation in the presence of activity regularizer(s) is not supported yet.");return i}else{let i=AA(e),o=this.computeOutputShape(i),l,u=FA(e);if(this.warnOnIncompatibleInputShape(Array.isArray(e)?i[0]:i),o!=null&&o.length>0&&Array.isArray(o[0])?l=o.map((c,h)=>new wn(u,c,this,Fe(e),t,this.name,h)):l=new wn(u,o,this,Fe(e),t,this.name),this.addInboundNode(e,l,null,null,i,o,t),this._refCount++,this.activityRegularizer!=null)throw new xe("Layer invocation in the presence of activity regularizer(s) is not supported yet.");return l}})}warnOnIncompatibleInputShape(e){if(this.batchInputShape!=null)if(e.length!==this.batchInputShape.length)console.warn(`The rank of the input tensor provided (shape: ${JSON.stringify(e)}) does not match that of the batchInputShape (${JSON.stringify(this.batchInputShape)}) of the layer ${this.name}`);else{let t=!1;this.batchInputShape.forEach((s,r)=>{s!=null&&e[r]!=null&&e[r]!==s&&(t=!0)}),t&&console.warn(`The shape of the input tensor (${JSON.stringify(e)}) does not match the expectation of layer ${this.name}: ${JSON.stringify(this.batchInputShape)}`)}}get outputShape(){if(this.inboundNodes==null||this.inboundNodes.length===0)throw new Un(`The layer ${this.name} has never been called and thus has no defined output shape.`);let e=[];for(let t of this.inboundNodes){let s=JSON.stringify(t.outputShapes);e.indexOf(s)===-1&&e.push(s)}if(e.length===1){let t=this.inboundNodes[0].outputShapes;return Array.isArray(t)&&Array.isArray(t[0])&&t.length===1?t[0]:t}else throw new Un(`The layer ${this.name} has multiple inbound nodes with different output shapes. Hence the notion of "output shape" is ill-defined for the layer.`)}countParams(){if(!this.built)throw new mn(`You tried to call countParams() on ${this.name}, but the layer is not built yet. Build it first by calling build(batchInputShape).`);return Ol(this.weights)}build(e){this.built=!0}getWeights(e=!1){return Gp(e?this.trainableWeights:this.weights)}setWeights(e){F(()=>{let t=this.weights;if(t.length!==e.length)throw new E(`You called setWeights(weights) on layer "${this.name}" with a weight list of length ${e.length}, but the layer was expecting ${t.length} weights. Provided weights: ${e}...`);if(t.length===0)return;let s=[],r=Gp(t);for(let a=0;a<r.length;++a){let i=r[a],o=t[a],l=e[a];if(!Ae(i.shape,l.shape))throw new E(`Layer weight shape ${i.shape} not compatible with provided weight shape ${l.shape}`);s.push([o,l])}sx(s)})}addWeight(e,t,s,r,a,i,o,l){if(this._addedWeightNames.indexOf(e)!==-1)throw new E(`Duplicate weight name ${e} for layer ${this.name}`);this._addedWeightNames.push(e),s==null&&(s="float32"),this.fastWeightInitDuringBuild&&(r=l!=null?l():qe("zeros"));let u=r.apply(t,s),c=new Vp(u,s,e,i,o);return u.dispose(),a!=null&&this.addLoss(()=>a.apply(c.read())),i==null&&(i=!0),i?this._trainableWeights.push(c):this._nonTrainableWeights.push(c),c}setFastWeightInitDuringBuild(e){this.fastWeightInitDuringBuild=e}addLoss(e){e==null||Array.isArray(e)&&e.length===0||(e=Fe(e),this._losses!==void 0&&this._losses!==null&&this.losses.push(...e))}computeOutputShape(e){return e}computeMask(e,t){if(!this.supportsMasking){if(t!=null)if(Array.isArray(t))t.forEach(s=>{if(s!=null)throw new TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`)});else throw new TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`);return null}return t}setMaskMetadata(e,t,s){if(!this.supportsMasking)return;let r=this.computeMask(e,s),a=Fe(t),i=Fe(r);if(a.length!==i.length)throw new Error(`${this.name} outputs ${a.length} tensors but ${a.length} masks for those tensors`);for(let o=0;o<a.length;o++)a[o].kerasMask=i[o]}addInboundNode(e,t,s,r,a,i,o=null){let l=Fe(e);t=Fe(t),s=Fe(s),r=Fe(r),a=_l(a),i=_l(i);let u=[],c=[],h=[];for(let d of l)u.push(d.sourceLayer),c.push(d.nodeIndex),h.push(d.tensorIndex);new aa({outboundLayer:this,inboundLayers:u,nodeIndices:c,tensorIndices:h,inputTensors:l,outputTensors:t,inputMasks:s,outputMasks:r,inputShapes:a,outputShapes:i},o);for(let d=0;d<t.length;d++)t[d].sourceLayer=this,t[d].nodeIndex=this.inboundNodes.length-1,t[d].tensorIndex=d}getConfig(){let e={name:this.name,trainable:this.trainable};return this.batchInputShape!=null&&(e.batchInputShape=this.batchInputShape),this.dtype!=null&&(e.dtype=this.dtype),e}disposeWeights(){return this.weights.forEach(e=>e.dispose()),this.weights.length}assertNotDisposed(){if(this._refCount===0)throw new Error(`Layer '${this.name}' is already disposed.`)}dispose(){if(!this.built)throw new Error(`Cannot dispose Layer ${this.name} because it has not been built yet.`);if(this._refCount===null)throw new Error(`Cannot dispose Layer ${this.name} because it has not been used yet.`);this.assertNotDisposed();let e=0;return--this._refCount===0&&(e=this.disposeWeights()),{refCountAfterDispose:this._refCount,numDisposedVariables:e}}};function AA(n){n=Fe(n);let e=[];for(let t of n)e.push(t.shape);return zt(e)}function FA(n){return"float32"}function Mw(n,e,t){if((e==null||t!=null&&t>0)&&(e=n.sourceLayer,t=n.nodeIndex),e.inboundNodes.length===0)return[n];{let s=e.inboundNodes[t];if(s.inboundLayers.length===0)return s.inputTensors;{let r=[];for(let a=0;a<s.inboundLayers.length;a++){let i=s.inputTensors[a],o=s.inboundLayers[a],l=s.nodeIndices[a],u=Mw(i,o,l);for(let c of u)r.indexOf(c)===-1&&r.push(c)}return r}}}function DA(n){let e=!0;for(let t of Fe(n))if(!(t instanceof wn)){e=!1;break}return e}function _A(n){let e=!0;for(let t of Fe(n))if(t instanceof wn){e=!1;break}return e}var yr=class extends ye{constructor(e){if(super({dtype:e.dtype,name:e.name!=null?e.name:cd("input").toString()}),e.batchSize==null&&(e.batchSize=null),e.sparse==null&&(e.sparse=!1),this.trainable=!1,this.built=!0,this.sparse=e.sparse,e.inputShape!=null&&e.batchInputShape!=null)throw new E("Only provide the inputShape OR batchInputShape argument to inputLayer, not both at the same time.");let t=e.batchInputShape;if(t==null){if(e.inputShape==null)throw new E("An InputLayer should be passed either a `batchInputShape` or an `inputShape`.");t=[e.batchSize].concat(e.inputShape)}else if(e.batchSize!=null)throw new E("Cannot specify batchSize if batchInputShape is specified when creating an InputLayer.");let s=e.dtype||"float32";this.batchInputShape=t,this.dtype=s,this.inputSpec=[{shape:t}];let r=new wn(this.dtype,this.batchInputShape,this,[],{},this.name);r.nodeIndex=0,r.tensorIndex=0,new aa({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:[r],outputTensors:[r],inputMasks:[null],outputMasks:[null],inputShapes:[t],outputShapes:[t]})}apply(e,t){throw new E(`Cannot pass any input to an InputLayer's apply() method. InputLayer name: ${this.name}`)}dispose(){return{refCountAfterDispose:this._refCount,numDisposedVariables:0}}getConfig(){return{batchInputShape:this.batchInputShape,dtype:this.dtype,sparse:this.sparse,name:this.name}}};yr.className="InputLayer";K(yr);function OA(n){if(n.batchShape==null&&n.shape==null)throw new Error("Please provide to Input either a `shape` or a `batchShape` argument. Note that `shape` does not include the batch dimension.");if(n.batchShape!=null&&n.shape!=null)throw new E("Please provide either a `shape` or `batchShape` argument to Input, but not both.");let e=n.batchShape;n.shape!=null&&e==null&&(e=[null].concat(n.shape));let t=n.dtype;return t==null&&(t="float32"),new yr({batchInputShape:e,name:n.name,dtype:t,sparse:n.sparse}).inboundNodes[0].outputTensors[0]}function MA(n,e){if(n.dtype==null||n.dtype===e.dtype)return e;try{return re(e,n.dtype)}catch{throw new E(`The dtype of the feed (${e.dtype}) can not be cast to the dtype of the key '${n.name}' (${n.dtype}).`)}}var Cs=class n{constructor(e){if(this.id2Value={},this.id2Mask={},this.name2Id={},e instanceof n)for(let t in e.id2Value)this.id2Value[t]=e.id2Value[t],t in e.id2Mask&&(this.id2Mask[t]=e.id2Mask[t]);else{if(e==null)return;for(let t of e)this.add(t.key,t.value)}}add(e,t,s){if(this.id2Value[e.id]==null)this.id2Value[e.id]=MA(e,t),this.name2Id[e.name]=e.id,s!=null&&(this.id2Mask[e.id]=s);else throw new E(`Duplicate key: name=${e.name}, id=${e.id}`);return this}addFeed(e){this.add(e.key,e.value)}hasKey(e){return this.id2Value[e.id]!=null}names(){return Object.keys(this.name2Id)}getValue(e){if(e instanceof wn){if(this.id2Value[e.id]==null)throw new E(`Nonexistent key: ${e.name}`);return this.id2Value[e.id]}else{let t=this.name2Id[e];if(t==null)throw new E(`Feed dict has no SymbolicTensor name: ${e}`);return this.id2Value[t]}}getMask(e){if(e instanceof wn){if(this.id2Value[e.id]==null)throw new E(`Nonexistent key: ${e.name}`);return this.id2Mask[e.id]}else{let t=this.name2Id[e];if(t==null)throw new E(`Feed dict has no SymbolicTensor name: ${e}`);return this.id2Mask[t]}}disposeMasks(){this.id2Mask!=null&&we(this.id2Mask)}},Ml=new $l,Ll=new $l;function LA(n){Ml?.setMaxEntries(n),Ll?.setMaxEntries(n)}function La(n,e,t,s){let r=t==null?!1:t.training,a=Array.isArray(n),i=a?n:[n],o=i.map(f=>f.name),l=[],u=e.names();for(let f of o)u.indexOf(f)!==-1?l.push(e.getValue(f)):l.push(null);s!=null&&(s.maxNumTensors=-1/0,s.minNumTensors=1/0);let c=o.join(",")+"|"+e.names().sort().join(","),h=Ml.get(c),d;if(h==null){let f=zA(i,e);h=f.sorted,d=f.recipientCounts,Ml.put(c,h),Ll.put(c,d)}d={},r||Object.assign(d,Ll.get(c));let p=new Cs(e);for(let f=0;f<h.length;++f){if(s!=null){let $=dl().numTensors;$>s.maxNumTensors&&(s.maxNumTensors=$),$<s.minNumTensors&&(s.minNumTensors=$)}let g=h[f],b=g.sourceLayer;if(b instanceof yr)continue;let m=[],x=[],y=[],w=!1;for(let $ of g.inputs){let T=p.getValue($),O=p.getMask($);m.push(T),x.push(O),O!=null&&(w=!0),r||(d[$.name]--,d[$.name]===0&&!e.hasKey($)&&o.indexOf($.name)===-1&&!T.isDisposed&&$.sourceLayer.stateful!==!0&&y.push(T))}w&&(t=t||{},t.mask=x[0]);let v=Fe(b.apply(m,t)),I=null;b.supportsMasking&&(I=b.computeMask(m,x));let S=BA(g),C=Array.isArray(S)?S:[S];for(let $=0;$<C.length;++$){p.hasKey(C[$])||p.add(C[$],v[$],Array.isArray(I)?I[0]:I);let T=o.indexOf(C[$].name);T!==-1&&(l[T]=v[$])}r||we(y)}return p.disposeMasks(),a?l:l[0]}function zA(n,e){k(n!=null&&n.length>0,()=>"Expected at least one fetch, got none");let t=[],s={};if(n.length===1){let r=g0(n[0],e);t=r.sorted,s=r.recipientMap}else{let r=new Set;for(let a of n){let{sorted:i,recipientMap:o}=g0(a,e);for(let l of i)r.has(l.name)||(t.push(l),r.add(l.name));for(let l in o)s[l]==null&&(s[l]=new Set),o[l].forEach(u=>s[l].add(u))}}return{sorted:t,recipientCounts:PA(s)}}function PA(n){let e={};for(let t in n)e[t]=n[t].size;return e}function g0(n,e){let t=new Set,s=[],r={};for(let o of e.names())t.add(o);let a=[],i=[];for(a.push(n);a.length>0;){let o=a[a.length-1];if(t.has(o.name)){a.pop();continue}let l=i[i.length-1]===a.length-1;if(o.inputs.length===0||l)a.pop(),s.push(o),t.add(o.name),l&&i.pop();else{i.push(a.length-1);for(let u of o.inputs)r[u.name]==null&&(r[u.name]=new Set),r[u.name].add(o.name),!t.has(u.name)&&a.push(u)}}return{sorted:s,recipientMap:r}}function BA(n){let e;if(n.sourceLayer.inboundNodes.length===1)e=n.sourceLayer.output;else{let t=null;for(let s=0;s<n.sourceLayer.inboundNodes.length;++s)for(let r of n.sourceLayer.inboundNodes[s].outputTensors)if(r.id===n.id){t=s;break}e=n.sourceLayer.getOutputAt(t)}return e}var WA=z();WA.registerFlag("TOPOLOGICAL_SORT_CACHE_MAX_ENTRIES",()=>100,LA);function rx(n,e){return F(()=>Dt(ue(A(n,n),e,!0)))}var wr=class extends Ds{getConfig(){return{}}},zl=class extends wr{constructor(e){super(),this.defaultMaxValue=2,this.defaultAxis=0,this.maxValue=e.maxValue!=null?e.maxValue:this.defaultMaxValue,this.axis=e.axis!=null?e.axis:this.defaultAxis}apply(e){return F(()=>{let t=rx(e,this.axis),s=on(t,0,this.maxValue);return A(e,de(s,X(ut(),t)))})}getConfig(){return{maxValue:this.maxValue,axis:this.axis}}};zl.className="MaxNorm";K(zl);var Pl=class extends wr{constructor(e){super(),this.defaultAxis=0,this.axis=e.axis!=null?e.axis:this.defaultAxis}apply(e){return F(()=>de(e,X(ut(),rx(e,this.axis))))}getConfig(){return{axis:this.axis}}};Pl.className="UnitNorm";K(Pl);var Bl=class extends wr{apply(e){return Ar(e)}};Bl.className="NonNeg";K(Bl);var Wl=class extends wr{constructor(e){super(),this.defaultMinValue=0,this.defaultMaxValue=1,this.defaultRate=1,this.defaultAxis=0,this.minValue=e.minValue!=null?e.minValue:this.defaultMinValue,this.maxValue=e.maxValue!=null?e.maxValue:this.defaultMaxValue,this.rate=e.rate!=null?e.rate:this.defaultRate,this.axis=e.axis!=null?e.axis:this.defaultAxis}apply(e){return F(()=>{let t=rx(e,this.axis),s=X(A(this.rate,on(t,this.minValue,this.maxValue)),A(1-this.rate,t));return A(e,de(s,X(ut(),t)))})}getConfig(){return{minValue:this.minValue,maxValue:this.maxValue,rate:this.rate,axis:this.axis}}};Wl.className="MinMaxNorm";K(Wl);var m0={maxNorm:"MaxNorm",minMaxNorm:"MinMaxNorm",nonNeg:"NonNeg",unitNorm:"UnitNorm"};function ht(n){return ex(n)}function b0(n,e={}){return To(n,_s.getMap().classNameMap,e,"constraint")}function dt(n){if(n==null)return null;if(typeof n=="string"){let e={className:n in m0?m0[n]:n,config:{}};return b0(e)}else return n instanceof wr?n:b0(n)}async function Zs(n){if(n==null)return;let e=[],t=[],s=[];for(let r in n){let a=n[r];if(typeof a!="number"){let i=a;e.push(i.data()),t.push(r),s.push(i)}}if(e.length>0){let r=await Promise.all(e);for(let a=0;a<r.length;++a)n[t[a]]=r[a][0];we(s)}}function Lw(n){if(n!=null)for(let e in n){let t=n[e];typeof t!="number"&&t.dispose()}}var x0;(function(n){n[n.SILENT=0]="SILENT",n[n.VERBOSE=1]="VERBOSE"})(x0||(x0={}));var UA=125,vr=class{constructor(){this.validationData=null}setParams(e){this.params=e}async onEpochBegin(e,t){}async onEpochEnd(e,t){}async onBatchBegin(e,t){}async onBatchEnd(e,t){}async onTrainBegin(e){}async onTrainEnd(e){}setModel(e){}},Hp=class{constructor(e,t=10){e==null&&(e=[]),this.callbacks=e,this.queueLength=t}append(e){this.callbacks.push(e)}setParams(e){for(let t of this.callbacks)t.setParams(e)}setModel(e){for(let t of this.callbacks)t.setModel(e)}async onEpochBegin(e,t){t==null&&(t={});for(let s of this.callbacks)await s.onEpochBegin(e,t)}async onEpochEnd(e,t){t==null&&(t={});for(let s of this.callbacks)await s.onEpochEnd(e,t)}async onBatchBegin(e,t){t==null&&(t={});for(let s of this.callbacks)await s.onBatchBegin(e,t)}async onBatchEnd(e,t){t==null&&(t={});for(let s of this.callbacks)await s.onBatchEnd(e,t)}async onTrainBegin(e){e==null&&(e={});for(let t of this.callbacks)await t.onTrainBegin(e)}async onTrainEnd(e){e==null&&(e={});for(let t of this.callbacks)await t.onTrainEnd(e)}},jp=class extends vr{constructor(){super()}async onEpochBegin(e){this.seen=0,this.totals={}}async onBatchEnd(e,t){t==null&&(t={});let s=t.size==null?0:t.size;this.seen+=s;for(let r in t){let a=t[r];if(typeof a=="number")this.totals.hasOwnProperty(r)||(this.totals[r]=0),this.totals[r]=this.totals[r]+a*s;else{let i;r in this.totals?i=this.totals[r]:this.totals[r]=0;let o=F(()=>X(this.totals[r],A(a,s)));this.totals[r]=o,i?.dispose()}}}async onEpochEnd(e,t){if(t!=null)for(let s of this.params.metrics)this.totals[s]!=null&&(typeof this.totals[s]=="number"?t[s]=this.totals[s]/this.seen:F(()=>{let r=A(de(1,this.seen),this.totals[s]);t[s]=r,this.totals[s].dispose(),sn(t[s])}))}},Kp=class extends vr{async onTrainBegin(e){this.epoch=[],this.history={}}async onEpochEnd(e,t){t==null&&(t={}),this.epoch.push(e);for(let s in t)this.history[s]==null&&(this.history[s]=[]),this.history[s].push(t[s])}async syncData(){let e=[],t=[],s=[];for(let a in this.history){let i=this.history[a];for(let o=0;o<i.length;++o)if(typeof i[o]!="number"){let l=i[o];e.push(l.data()),t.push(a),s.push(o)}}let r=await Promise.all(e);for(let a=0;a<r.length;++a)this.history[t[a]][s[a]].dispose(),this.history[t[a]][s[a]]=r[a][0]}},qp=class extends vr{constructor(e,t){if(super(),this.currentEpoch=0,this.nowFunc=e.nowFunc,this.nextFrameFunc=e.nextFrameFunc||id,this.yieldEvery=t||"auto",this.yieldEvery==="auto"&&(this.yieldEvery=UA),this.yieldEvery==="never"&&e.onYield!=null)throw new Error("yieldEvery is `never` but you provided an `onYield` callback. Either change `yieldEvery` or remove the callback");ip(this.yieldEvery)&&(this.maybeWait=iA(this.maybeWait.bind(this),this.yieldEvery,this.nowFunc)),this.trainBegin=e.onTrainBegin,this.trainEnd=e.onTrainEnd,this.epochBegin=e.onEpochBegin,this.epochEnd=e.onEpochEnd,this.batchBegin=e.onBatchBegin,this.batchEnd=e.onBatchEnd,this.yield=e.onYield}async maybeWait(e,t,s){let r=[];this.yield!=null&&(await Zs(s),r.push(this.yield(e,t,s))),r.push(this.nextFrameFunc()),await Promise.all(r)}async onEpochBegin(e,t){this.currentEpoch=e,this.epochBegin!=null&&(await Zs(t),await this.epochBegin(e,t))}async onEpochEnd(e,t){let s=[];this.epochEnd!=null&&(await Zs(t),s.push(this.epochEnd(e,t))),this.yieldEvery==="epoch"&&s.push(this.nextFrameFunc()),await Promise.all(s)}async onBatchBegin(e,t){this.batchBegin!=null&&(await Zs(t),await this.batchBegin(e,t))}async onBatchEnd(e,t){let s=[];this.batchEnd!=null&&(await Zs(t),s.push(this.batchEnd(e,t))),this.yieldEvery==="batch"?s.push(this.nextFrameFunc()):ip(this.yieldEvery)&&s.push(this.maybeWait(this.currentEpoch,e,t)),await Promise.all(s)}async onTrainBegin(e){this.trainBegin!=null&&(await Zs(e),await this.trainBegin(e))}async onTrainEnd(e){this.trainEnd!=null&&(await Zs(e),await this.trainEnd(e))}};function zw(n,e){return n==null&&(n={}),n instanceof vr?[n]:Array.isArray(n)&&n[0]instanceof vr?n:Fe(n).map(t=>new qp(t,e))}var Ul=class n{constructor(){}static registerCallbackConstructor(e,t){k(e>=0&&Number.isInteger(e),()=>`Verbosity level is expected to be an integer >= 0, but got ${e}`),n.checkForDuplicate(t),n.constructors[e]==null&&(n.constructors[e]=[]),n.constructors[e].push(t)}static checkForDuplicate(e){for(let t in n.constructors)n.constructors[+t].forEach(s=>{if(s===e)throw new E("Duplicate callback constructor.")})}static clear(){n.constructors={}}static createCallbacks(e){let t=[];for(let s in n.constructors){let r=+s;e>=r&&t.push(...n.constructors[r])}return t.map(s=>new s)}};Ul.constructors={};function Pw(n,e,t,s,r,a,i,o,l){let u=new Kp,c=[new jp,...Ul.createCallbacks(e)];n!=null&&c.push(...n),c.push(u);let h=new Hp(c);return h.setParams({epochs:t,initialEpoch:s,samples:r,steps:a,batchSize:i,verbose:e,doValidation:o,metrics:l}),{callbackList:h,history:u}}function is(n,e={},t=!1){return To(n,_s.getMap().classNameMap,e,"layer",t)}function Vl(n,e){return F(()=>{n.dtype!=="float32"&&(n=re(n,"float32"));let t=ue(Ro(n),e,!0),s=td(t.shape,ut()),r=Dt(js(t,s));return de(n,r)})}function dd(n,e){return F(()=>ot(Ro(pe(e,n)),-1))}function ax(n,e){return F(()=>ot(Et(pe(e,n)),-1))}function ix(n,e){return F(()=>{let t=pe(n,e),s=on(Et(n),ut(),Number.MAX_VALUE),r=Et(de(t,s));return A(100,ot(r,-1))})}function VA(n,e){return F(()=>{let t=on(e,ut(),Number.MAX_VALUE),s=Zn(X(1,t)),r=on(n,ut(),Number.MAX_VALUE),a=Zn(X(1,r));return ot(Ro(pe(s,a)),-1)})}function GA(n,e){return F(()=>{let t=js(0,pe(1,A(n,e)));return ot(Ro(t),-1)})}function HA(n,e){return F(()=>{let t=js(0,pe(1,A(n,e)));return ot(t,-1)})}function jA(n,e){return F(()=>{let t=ue(A(n,e),-1),s=En(A(pe(1,n),e),-1);return js(0,X(1,pe(s,t)))})}function KA(n,e){return F(()=>{let t=Math.log(2),s=pe(e,n),r=pe(X(s,wo(A(-2,s))),t);return ot(r,-1)})}function ii(n,e,t=!1){return F(()=>{if(t)e=yb(e);else{let s=ue(e,e.shape.length-1,!0);e=de(e,s)}return e=on(e,ut(),1-ut()),nt(ue(A(re(n,"float32"),Zn(e)),e.shape.length-1))})}function Gl(n,e,t=!1){return F(()=>{let s=re(rd(xA(n)),"int32");e=on(e,ut(),1-ut());let r=e.shape,a=D(E1(s,r[r.length-1]),r);return ii(a,e,t)})}function qA(n,e){if(!Ae(n.shape,e.shape))throw new E(`logits and labels must have the same shape, but got shapes ${JSON.stringify(n.shape)} and ${JSON.stringify(e.shape)}`);return F(()=>{let t=Ar(e),s=nt(Et(e));return X(pe(t,A(e,n)),C1(Yn(s)))})}function pd(n,e){return F(()=>{let t;return t=on(e,ut(),1-ut()),t=Zn(de(t,pe(1,t))),ot(qA(n,t),-1)})}function XA(n,e){return F(()=>{let t=on(n,ut(),1),s=on(e,ut(),1);return ue(A(n,Zn(de(t,s))),-1)})}function YA(n,e){return F(()=>{let t=Zn(X(ut(),e));return ot(pe(e,A(n,t)),-1)})}function Bw(n,e){return F(()=>{let t=Vl(n,-1),s=Vl(e,-1),r=A(t,s);return nt(ue(r,-1))})}var Hl={meanSquaredError:dd,meanAbsoluteError:ax,meanAbsolutePercentageError:ix,meanSquaredLogarithmicError:VA,squaredHinge:GA,hinge:HA,categoricalHinge:jA,logcosh:KA,categoricalCrossentropy:ii,sparseCategoricalCrossentropy:Gl,binaryCrossentropy:pd,kullbackLeiblerDivergence:XA,poisson:YA,cosineProximity:Bw};function Ad(n){if(typeof n=="string"){if(n in Hl)return Hl[n];let e=`Unknown loss ${n}`;throw n.toLowerCase().includes("softmaxcrossentropy")&&(e=`Unknown loss ${n}. Use "categoricalCrossentropy" as the string name for tf.losses.softmaxCrossEntropy`),new E(e)}else return n}function Ww(n,e){return F(()=>{let t=A(.5,yn(e)),s=ps(un(e,t),n.dtype);return ot(Xn(n,s),-1)})}function Uw(n,e){return F(()=>ps(Xn(ja(n,-1),ja(e,-1)),"float32"))}function ZA(n,e){return F(()=>re(ue(cs(Xn(n,1),Xn(e,1))),"float32"))}function QA(n,e){return F(()=>re(ue(cs(Xn(n,0),Xn(e,1))),"float32"))}function JA(n,e){return F(()=>{let t=ZA(n,e),s=QA(n,e),r=X(t,s);return re(Ft(un(r,0),de(t,r),0),"float32")})}function eF(n,e){return pd(n,e)}function tF(n,e){return n.rank===e.rank&&(n=Io(n,[n.rank-1])),e=ja(e,-1),e.dtype!==n.dtype&&(e=re(e,n.dtype)),re(Xn(n,e),"float32")}var nF=dd,sF=dd,rF=ax,aF=ax,iF=ix,oF=ix,Vw=ii,lF=Bw,Gw=Gl,jl={binaryAccuracy:Ww,categoricalAccuracy:Uw,precision:JA,categoricalCrossentropy:Vw,sparseCategoricalCrossentropy:Gw,mse:nF,MSE:sF,mae:rF,MAE:aF,mape:iF,MAPE:oF,cosine:lF};function uF(n){if(typeof n=="string"&&n in jl)return jl[n];if(typeof n!="string"&&n!=null)return n;throw new E(`Unknown metric ${n}`)}function Ho(n){if(Vn(n!==null,`Unknown LossOrMetricFn ${n}`),typeof n=="string")return n;{let e;for(let t of Object.keys(Hl))if(Hl[t]===n){e=t;break}if(e!==void 0)return e;for(let t of Object.keys(jl))if(jl[t]===n){e=t;break}return e!==void 0?e:n.name}}function cF(n){let e={Adagrad:()=>zr.adagrad(.01),Adadelta:()=>zr.adadelta(1,.95,ut()),Adam:()=>zr.adam(.001,.9,.999,ut()),Adamax:()=>zr.adamax(.002,.9,.999,ut(),0),RMSProp:()=>zr.rmsprop(.001,.9,0,ut()),SGD:()=>zr.sgd(.01)};if(e.adagrad=e.Adagrad,e.adadelta=e.Adadelta,e.adam=e.Adam,e.adamax=e.Adamax,e.rmsprop=e.RMSProp,e.sgd=e.SGD,n in e)return e[n]();throw new E(`Unknown Optimizer ${n}`)}var y0=1*1024*1024;function w0(n,e,t=!1){if(n==null||typeof n!="object"||Object.getPrototypeOf(n)!==Object.prototype||!Xp(n))throw new Error("User-defined metadata is expected to be a JSON object, but is not.");if(t){let s=JSON.stringify(n);s.length>y0&&console.warn(`User-defined metadata of model "${e}" is too large in size (length=${s.length} when serialized). It is not recommended to store such large objects in user-defined metadata. Please make sure its serialized length is <= ${y0}.`)}}function Xp(n){if(n===null)return!0;if(typeof n=="object")if(Object.getPrototypeOf(n)===Object.prototype){let e=Object.keys(n);for(let t of e)if(typeof t!="string"||!Xp(n[t]))return!1;return!0}else if(Array.isArray(n)){for(let e of n)if(!Xp(e))return!1;return!0}else return!1;else{let e=typeof n;return e==="string"||e==="number"||e==="boolean"}}function hF(n,e,t,s=console.log){let r=pF(n),a=["Layer (type)","Input Shape","Output shape","Param #"];r?(e=e||90,t=t||[.32,.61,.89,1]):(e=e||115,t=t||[.24,.48,.7,.8,1]),t[t.length-1]<=1&&(t=t.map(c=>Math.floor(e*c)));let i;if(!r){a.push("Receives inputs"),i=[];for(let c in n.nodesByDepth)i.push(...n.nodesByDepth[c])}s("_".repeat(e)),Kl(a,t,s),s("=".repeat(e));let o=n.layers;for(let c=0;c<o.length;++c)r?fF(o[c],t,s):gF(o[c],t,i,s),s((c===o.length-1?"=":"_").repeat(e));n.checkTrainableWeightsConsistency();let l=dF(n),u=Ol(n.nonTrainableWeights);s(`Total params: ${l+u}`),s(`Trainable params: ${l}`),s(`Non-trainable params: ${u}`),s("_".repeat(e))}function dF(n){let e;return n.collectedTrainableWeights!=null?e=Ol(n.collectedTrainableWeights):e=Ol(n.trainableWeights),e}function pF(n){let e=!0,t=[],s=[];for(let r in n.nodesByDepth)t.push(n.nodesByDepth[r]);for(let r of t){if(r.length>1||r.length===1&&r[0].inboundLayers.length>1){e=!1;break}s.push(...r)}if(e)for(let r of n.layers){let a=!1;for(let i of r.inboundNodes)if(s.indexOf(i)!==-1)if(a){e=!1;break}else a=!0;if(!e)break}return e}function Kl(n,e,t=console.log){let s="";for(let r=0;r<n.length;++r)r>0&&(s=s.slice(0,s.length-1)+" "),s+=n[r],s=s.slice(0,e[r]),s+=" ".repeat(e[r]-s.length);t(s)}function fF(n,e,t){let s,r;try{r=n.inboundNodes.map(l=>JSON.stringify(l.inputShapes)).join(",")}catch{r="multiple"}try{s=JSON.stringify(n.outputShape)}catch{s="multiple"}let a=n.name,i=n.getClassName(),o=[`${a} (${i})`,r,s,n.countParams().toString()];Kl(o,e,t)}function gF(n,e,t,s){let r,a;try{a=n.inboundNodes.map(h=>JSON.stringify(h.inputShapes)).join(",")}catch{a="multiple"}try{r=JSON.stringify(n.outputShape)}catch{r="multiple"}let i=[];for(let h of n.inboundNodes)if(!(t!=null&&t.length>0&&t.indexOf(h)===-1))for(let d=0;d<h.inboundLayers.length;++d){let p=h.inboundLayers[d].name,f=h.nodeIndices[d],g=h.tensorIndices[d];i.push(`${p}[${f}][${g}]`)}let o=n.name,l=n.getClassName(),u=i.length===0?"":i[0],c=[`${o} (${l})`,a,r,n.countParams().toString(),u];Kl(c,e,s);for(let h=1;h<i.length;++h)Kl(["","","","",i[h]],e,s)}function Hw(n,e,t){return(n==="inboundNodes"||n==="outputLayers"||n==="inputLayers")&&e===0&&typeof t=="string"}function Yp(n,e){if(n===null)return null;if(typeof n=="string")return tr(n);if(typeof n=="number"||typeof n=="boolean")return n;if(n instanceof Array){let t=[],s=n.length;for(let r=0;r<s;++r){let a=n[r];Hw(e,r,a)?t.push(a):t.push(Yp(a,e))}return t}else{let t={};for(let s of Object.keys(n)){let r=n[s];if(s==="name"&&typeof r=="string")t[s]=r;else{let a=tr(s);t[a]=Yp(r,a)}}return t}}function Zp(n,e){if(n==null)return null;if(typeof n=="string")return ss(n);if(typeof n=="number"||typeof n=="boolean")return n;if(n instanceof Array){let t=[],s=n.length;for(let r=0;r<s;++r){let a=n[r];Hw(e,r,a)?t.push(a):t.push(Zp(a,e))}return t}else{let t={};for(let s of Object.keys(n)){let r=n[s],a=ss(s);(s==="name"||s==="className")&&typeof r=="string"?t[a]=r:t[a]=Zp(r,s)}return t}}var jw="4.16.0";var mF=n=>{let e=Object.keys(n);if(e.length===0)return!1;let t=e[0].split("/");return!isNaN(parseInt(t[t.length-1],10))},Qp=class n extends ye{constructor(e){if(super({}),this.containerNodes=new Set,this.name=e.name,this.name==null){let x=this.getClassName().toLowerCase();this.name=cd(x)}if(this.supportsMasking=!1,this.trainable_=!0,Array.isArray(e.inputs)?this.inputs=e.inputs.slice():this.inputs=[e.inputs],Array.isArray(e.outputs)?this.outputs=e.outputs.slice():this.outputs=[e.outputs],Ts(this.inputs).length!==this.inputs.length)throw new E(`The list of inputs passed to the model is redundant. All inputs should only appear once. Found: ${this.inputs.map(x=>x.name)}`);Ts(this.outputs).length!==this.outputs.length&&console.warn(`The list of outputs passed to the model is redundant. All outputs should only appear once. Found: ${this.outputs.map(x=>x.name)}`),this.inputLayers=[],this.inputLayersNodeIndices=[],this.inputLayersTensorIndices=[],this.outputLayers=[],this.outputLayersNodeIndices=[],this.outputLayersTensorIndices=[],this.layers=[],this.internalContainerRefs=[];for(let x of this.outputs){let y=x.sourceLayer,w=x.nodeIndex,v=x.tensorIndex;this.outputLayers.push(y),this.outputLayersNodeIndices.push(w),this.outputLayersTensorIndices.push(v)}for(let x of this.inputs){let y=x.sourceLayer,w=x.nodeIndex,v=x.tensorIndex;Vn(w===0,"input layer has >1 nodes"),Vn(v===0,"input layer has >1 tensors"),this.inputLayers.push(y),this.inputLayersNodeIndices.push(w),this.inputLayersTensorIndices.push(v)}this.inputNames=[],this.outputNames=[],this.feedInputShapes=[],this.feedInputNames=[],this.feedOutputNames=[];for(let x=0;x<this.inputLayers.length;x++){let y=this.inputLayers[x];if(!(y instanceof yr))throw new TypeError(`Input layers to a LayersModel must be InputLayer objects. Received inputs: ${e.inputs}. Input ${x} (0-based) originates from layer type ${y.getClassName()}.`);this.inputNames.push(y.name),this.feedInputShapes.push(y.batchInputShape),this.feedInputNames.push(y.name)}for(let x of this.outputLayers)this.outputNames.push(x.name);this.internalInputShapes=this.inputs.map(x=>x.shape),this.internalOutputShapes=this.outputs.map(x=>x.shape);let t={},s={},r={},a={},i={},o=[],l=(x,y,w,v,I,S)=>{(v==null||I==null||S==null)&&(v=x.sourceLayer,I=x.nodeIndex,S=x.tensorIndex);let C=v.inboundNodes[I];if(w.indexOf(C)!==-1)throw new mn(`The tensor ${x.name} at layer "${v.name}" is part of a cycle.`);if(y.indexOf(C)!==-1)return;this.containerNodes.add(n.nodeKey(v,I)),v.id in i||(i[v.id]=Object.keys(i).length),w.indexOf(C)===-1&&w.push(C);let $=C.inboundLayers.length;for(let T=0;T<$;T++){let O=C.inputTensors[T],M=C.inboundLayers[T],L=C.nodeIndices[T],B=C.tensorIndices[T];l(O,y,w,M,L,B)}for(y.push(C);w.indexOf(C)>=0;)w.splice(w.indexOf(C),1);o.push(C)},u=[],c=[];for(let x of this.outputs)l(x,u,c);let h=o.slice().reverse();for(let x of h){s[x.id]=x,x.id in t||(t[x.id]=0);let y=t[x.id],w=r[x.outboundLayer.id]==null?0:r[x.outboundLayer.id];y=Math.max(y,w),r[x.outboundLayer.id]=y,a[x.outboundLayer.id]=x.outboundLayer,t[x.id]=y;for(let v=0;v<x.inboundLayers.length;v++){let I=x.inboundLayers[v],S=x.nodeIndices[v],C=I.inboundNodes[S],$=t[C.id]==null?0:t[C.id];t[C.id]=Math.max(y+1,$),s[C.id]=C}}let d={};for(let x in t){let y=t[x];y in d||(d[y]=[]),d[y].push(s[x])}let p={};for(let x in r){let y=r[x];y in p||(p[y]=[]),p[y].push(a[x])}let f=Object.keys(p).map(x=>parseInt(x,10)).sort(Uo);this.layers=[];for(let x of f){let y=p[x];y.sort((w,v)=>{let I=i[w.id],S=i[v.id];return I<S?-1:I>S?1:0});for(let w of y)w instanceof n&&this.internalContainerRefs.push(w),this.layers.push(w)}this.layersByDepth=p,f=Object.keys(d).map(x=>parseInt(x,10)).sort(Uo);let g=this.inputs.slice(),b=[];for(let x of f)for(let y of d[x]){let w=y.outboundLayer;if(w!=null){for(let v of y.inputTensors)if(g.indexOf(v)===-1)throw new mn(`Graph disconnected: cannot obtain value for tensor ${v} at layer "${w.name}". The following previous layers were accessed without issue: ${b}`);for(let v of y.outputTensors)g.push(v);b.push(w.name)}}this.nodesByDepth=d;let m=this.layers.map(x=>x.name);for(let x of m){let y=m.filter(w=>w===x).length;if(y!==1)throw new mn(`The name "${x}" is used ${y} times in the model. All layer names should be unique. Layer names: `+JSON.stringify(m))}this.outboundNodes=[],this.inboundNodes=[],new aa({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:this.inputs.map(x=>null),outputMasks:this.outputs.map(x=>null),inputShapes:this.inputs.map(x=>x.shape),outputShapes:this.outputs.map(x=>x.shape)}),this.built=!0,this._refCount=1}assertNotDisposed(){if(this._refCount===0)throw new Error(`Container '${this.name}' is already disposed.`)}dispose(){this.assertNotDisposed();let e={refCountAfterDispose:null,numDisposedVariables:0};if(--this._refCount===0){for(let t of this.layers)e.numDisposedVariables+=t.dispose().numDisposedVariables;for(let t of this.internalContainerRefs)e.numDisposedVariables+=t.dispose().numDisposedVariables}return e.refCountAfterDispose=this._refCount,e}get trainable(){return this.trainable_}set trainable(e){this.layers.forEach(t=>{t._trainableWeights.forEach(s=>s.trainable=e)}),this.trainable_=e}get trainableWeights(){if(this._trainableWeights.length>0)throw new E("Container instance unexpectedly contains _trainableWeights.The trainable weights of a Container are a union of the trainable weights of its consituent Layers. Its own _trainableWeights must remain an empty Array.");if(!this.trainable)return[];let e=[];for(let t of this.layers)e=e.concat(t.trainableWeights);return e}get nonTrainableWeights(){let e=[];for(let t of this.layers)e.push(...t.nonTrainableWeights);if(!this.trainable){let t=[];for(let s of this.layers)t.push(...s.trainableWeights);return t.concat(e)}return e}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}loadWeights(e,t=!0){let s={},r=0,a=mF(e);a&&this.parseWeights(e);for(let o of this.layers)for(let[l,u]of o.weights.entries()){let c=a?`${u.name.split("/").slice(0,-1).join("/")+"/"}${l}`:u.originalName;if(s[c]!=null)throw new E(`Duplicate weight name: ${c}`);s[c]=u,r++}let i=[];for(let o in e){let l=o;if(s[o]==null){let u=o.split("/");l=u.slice(0,-2).concat([u[u.length-1]]).join("/")}if(s[l]!=null)i.push([s[l],e[o]]);else if(t)throw new E(`Provided weight data has no target variable: ${o}`);delete s[l]}if(t){let o=[];for(let l in s)o.push(l);if(o.length>0)throw new E(`${o.length} of ${r} weights are not set: ${o}`)}sx(i)}parseWeights(e){for(let t in Object.keys(e)){let s=t.split("/"),r=["vars","layer_checkpoint_dependencies"],a=s.map(i=>i.startsWith("_")?i.slice(1):i).filter(i=>!r.includes(i)).join("/");a!==t&&(e[a]=e[t],delete e[t])}}updatedConfig(){let e=this.getConfig(),t={};return t.className=this.getClassName(),t.config=e,t.kerasVersion=`tfjs-layers ${jw}`,t.backend="TensorFlow.js",t}toJSON(e,t=!0){let s=Zp(this.updatedConfig());return t?JSON.stringify(s):s}call(e,t){return F(()=>{e=Fe(e);let s=new Cs;for(let r=0;r<this.inputs.length;++r)s.add(this.inputs[r],e[r]);return La(this.outputs,s,t)})}computeMask(e,t){return F(()=>{e=Fe(e);let s;return t==null?s=xr(null,e.length):s=Fe(t),this.runInternalGraph(e,s)[1]})}computeOutputShape(e){let t=_l(e);if(t.length!==this.inputLayers.length)throw new E(`Invalid inputShape argument ${e}: model has ${this.inputLayers.length} tensor inputs.`);let s={};for(let o=0;o<t.length;o++){let l=this.inputLayers[o],u=t[o],c=l.name+"_0_0";s[c]=u}let r=Object.keys(this.nodesByDepth).map(o=>parseInt(o,10)).sort(Uo);if(r.length>1)for(let o of r){let l=this.nodesByDepth[o];for(let u of l){let c=u.outboundLayer;if(this.inputLayers.map(g=>g.id).indexOf(c.id)!==-1)continue;let h=[];for(let g=0;g<u.inboundLayers.length;g++){let b=u.inboundLayers[g],m=u.nodeIndices[g],x=u.tensorIndices[g],y=`${b.name}_${m}_${x}`,w=s[y];h.push(w)}let d=c.computeOutputShape(zt(h)),p=_l(d),f=c.inboundNodes.indexOf(u);for(let g=0;g<p.length;g++){let b=`${c.name}_${f}_${g}`;s[b]=p[g]}}}let a=[],i=[];for(let o=0;o<this.outputLayers.length;o++){let l=this.outputLayers[o],u=this.outputLayersNodeIndices[o],c=this.outputLayersTensorIndices[o],h=`${l.name}_${u}_${c}`;i.push(h)}for(let o=0;o<i.length;o++){let l=i[o];Vn(l in s),a.push(s[l])}return zt(a)}runInternalGraph(e,t){t==null&&(t=xr(null,e.length));let s={};for(let l=0;l<this.inputs.length;++l){let u=this.inputs[l],c=e[l],h=t[l];s[u.id]=[c,h]}let r=Object.keys(this.nodesByDepth).map(l=>parseInt(l,10)).sort(Uo);for(let l of r){let u=this.nodesByDepth[l];for(let c of u){let h=c.outboundLayer,d=c.inputTensors,p=c.outputTensors,f=new Array;for(let g of d)g.id in s&&f.push(s[g.id]);if(f.length===d.length){let g={},b,m,x,y;if(c.callArgs!=null&&(g=c.callArgs),f.length===1){let[w,v]=f[0];g.mask==null&&(g.mask=v),x=Fe(h.call(w,g)),y=Fe(h.computeMask(w,v)),b=[w],m=[v]}else b=f.map(w=>w[0]),m=f.map(w=>w[1]),g.mask==null&&(g.mask=m),x=Fe(h.call(b,g)),y=Fe(h.computeMask(b,m));if(h.activityRegularizer)throw new xe("LayersModel invocation with concrete Tensor value(s) in the presence of activity regularizer(s) is not supported yet.");for(let w=0;w<p.length;++w){let v=p[w],I=x[w],S=y[w];s[v.id]=[I,S]}}}}let a=[],i=[],o=[];for(let l of this.outputs){Vn(l.id in s,`Could not compute output ${l.name} : ${l.id}`);let[u,c]=s[l.id];o.push(u.shape),a.push(u),i.push(c)}return[a,i,o]}buildNodeConversionMap(e){let t={},s;for(let r of this.layers){s=r instanceof n?1:0;for(let a=0;a<r.inboundNodes.length;a++){let i=n.nodeKey(r,a);this.containerNodes.has(i)&&(t[i]=s,s+=1)}}return t}getLayer(e,t){if(t!=null)return this.findLayer(t);if(e==null)throw new E("Provide either a layer name or layer index");if(typeof e=="number")return this.findLayer(e);for(let s of this.layers)if(s.name===e)return s;throw new E(`No such layer: ${e}`)}findLayer(e){if(this.layers.length<=e)throw new E(`Was asked to retrieve layer at index ${e}, but model only has ${this.layers.length} layer(s).`);return this.layers[e]}calculateLosses(){return F(()=>{let e=[];for(let t of this.layers)for(let s=0;s<t.inboundNodes.length;++s){let r=n.nodeKey(t,s);this.containerNodes.has(r)&&e.push(...t.calculateLosses())}return e})}getConfig(){let e={name:this.name},t=this.buildNodeConversionMap(this.layers),s=[];for(let i of this.layers){let o=i.getClassName(),l=i.getConfig(),u=[];for(let h=0;h<i.inboundNodes.length;h++){let d=i.inboundNodes[h],p=n.nodeKey(i,h),f={};if(this.containerNodes.has(p)){if(d.callArgs)try{JSON.stringify(d.callArgs),f=d.callArgs}catch{console.warn(`Layer ${i.name} was passed non-serializable keyword arguments: ${d.callArgs}. They will not be included in the serialized model (and thus will be missing at deserialization time).`),f={}}if(d.inboundLayers.length>0){let g=[];for(let b=0;b<d.inboundLayers.length;b++){let m=d.inboundLayers[b],x=d.nodeIndices[b],y=d.tensorIndices[b],w=n.nodeKey(m,x),v=t[w];v==null&&(v=0),g.push([m.name,v,y,f])}u.push(g)}}}let c={};c.name=i.name,c.className=o,c.config=l,c.inboundNodes=u,s.push(c)}e.layers=s;let r=[];for(let i=0;i<this.inputLayers.length;i++){let o=this.inputLayers[i],l=this.inputLayersNodeIndices[i],u=n.nodeKey(o,l);if(!this.containerNodes.has(u))continue;let c=t[u];c==null&&(c=0);let h=this.inputLayersTensorIndices[i];r.push([o.name,c,h])}e.inputLayers=r;let a=[];for(let i=0;i<this.outputLayers.length;i++){let o=this.outputLayers[i],l=this.outputLayersNodeIndices[i],u=n.nodeKey(o,l);if(!this.containerNodes.has(u))continue;let c=t[u];c==null&&(c=0);let h=this.outputLayersTensorIndices[i];a.push([o.name,c,h])}return e.outputLayers=a,e}static fromConfig(e,t,s={},r=!1){let a={},i={};function o(b,m){b.name in i?i[b.name].push(m):i[b.name]=[m]}function l(b,m){let x=[],y;for(let w of m){let v=w[0],I=w[1],S=w[2];if(y=w[3]==null?{}:w[3],!(v in a)){o(b,m);return}let C=a[v];if(C.inboundNodes.length<=I){o(b,m);return}let $=C.inboundNodes[I];x.push($.outputTensors[S])}x.length>0&&b.apply(zt(x),y)}function u(b){let m=b.name,x=is(b,t.customObjects!=null?t.customObjects:{});x.setFastWeightInitDuringBuild(r),a[m]=x,b.inboundNodes.forEach(y=>{if(!(y instanceof Array))throw new E(`Corrupted configuration, expected array for nodeData: ${y}`);o(x,y)})}let c=t.name,h=t.layers;for(let b of h)u(b);for(;!aA(i);)for(let b of h){let m=a[b.name];if(m.name in i){let x=i[m.name];delete i[m.name];for(let y of x)l(m,y)}}let d=[],p=[],f=t.inputLayers;for(let b of f){let m=b[0],x=b[1],y=b[2];Vn(m in a);let w=a[m].inboundNodes[x].outputTensors;d.push(w[y])}let g=t.outputLayers;for(let b of g){let m=b[0],x=b[1],y=b[2];Vn(m in a);let w=a[m].inboundNodes[x].outputTensors;p.push(w[y])}return new e({inputs:d,outputs:p,name:c})}get stateful(){if(this._stateful)throw new E("Container instance unexpectedly has _stateful = true. The statefulness of a Container is determined by the Layers it contains. Its _stateful property must remain the default false.");for(let e of this.layers)if(e.stateful)return!0;return!1}resetStates(){F(()=>{this.layers.forEach(e=>{e.stateful&&e.resetStates()})})}};function bF(n,e,t){let s=e.length;if(n==null||Array.isArray(n)&&n.length===0)return e.map(r=>null);if(s===1)return Array.isArray(n)&&n.length===1?n:typeof n=="object"&&e[0]in n?[n[e[0]]]:[n];if(Array.isArray(n)){if(n.length!==s)throw new Error(`Provided ${t} is an array of ${n.length} element(s), but the model has ${s} outputs. Make sure a set of weights is provided for each model output.`);return n}else if(typeof n=="object"&&Object.keys(n).length>0&&typeof n[Object.keys(n)[0]]=="object"){let r=[];return e.forEach(a=>{a in n?r.push(n[a]):r.push(null)}),r}else throw new Error(`The model has multiple (${s}) outputs, so ${t} must be either an array with ${s} elements or an object with ${e} keys. Provided ${t} not understood: ${JSON.stringify(n)}`)}function Kw(n,e){return bF(n,e,"classWeight")}async function qw(n,e,t,s){if(e!=null||s!=null)throw new Error("Support sampleWeight is not implemented yet");if(t!=null){let r=F(()=>{if(n.shape.length===1)return or(n);if(n.shape.length===2){if(n.shape[1]>1)return ja(n,1);if(n.shape[1]===1)return D(n,[n.shape[0]]);throw new Error(`Encountered unexpected last-dimension size (${n.shape[1]}) during handling of class weights. The size is expected to be >= 1.`)}else throw new Error(`Unexpected rank of target (y) tensor (${n.rank}) during handling of class weights. The rank is expected to be 1 or 2.`)}),a=Array.from(await r.data());we(r);let i=[];return a.forEach(o=>{if(t[o]==null)throw new Error(`classWeight must contain all classes in the training data. The class ${o} exists in the data but not in classWeight`);i.push(t[o])}),Xt(i,"float32")}else return null}function xF(n,e){return A(n,e)}var yF=32;function Xw(n,e){let t,s,r=e;t=r.xs,s=r.ys,k(t!=null&&s!=null,()=>`A Dataset iterator for fitDataset() is expected to generate objects of the form \`{xs: xVal, ys: yVal}\`, where the two values may be \`tf.Tensor\`, an array of Tensors, or a map of string to Tensor.  The provided Dataset instead generates ${e}`);let a=v0("input",n.inputNames,t),i=v0("output",n.outputNames,s),o=a[0].shape[0];k(a.length===n.inputs.length,()=>`LayersModel has ${n.inputs.length} inputs, but the dataset provides ${a.length} inputs.  (Expected input keys: ${JSON.stringify(n.inputNames)})`),k(i.length===n.outputs.length,()=>`LayersModel has ${n.outputs.length} outputs, but the dataset provides ${i.length} outputs.  (Expected output keys: ${JSON.stringify(n.outputNames)})`);for(let l=0;l<a.length;l++)k(a[l].shape[0]===o,()=>`Batch size mismatch: input ${n.inputNames[l]} has ${a[l].shape[0]}; expected  ${o} based on input ${n.inputNames[0]}.`);for(let l=0;l<i.length;l++)k(i[l].shape[0]===o,()=>`Batch size mismatch: output ${n.outputNames[l]} has ${i[l].shape[0]}; expected  ${o} based on input ${n.inputNames[0]}.`);return{xs:a,ys:i}}function v0(n,e,t){if(t instanceof Ge)return[t];if(Array.isArray(t))return k(t.length===e.length,()=>`Received an array of ${t.length} Tensors, but expected ${e.length} to match the ${n} keys ${e}.`),t;{let s=[];for(let r of e){if(t[r]==null)throw new E(`The feature data generated by the dataset lacks the required ${n} key '${r}'.`);s.push(t[r])}return s}}function wF(n){if(n.length===3)throw new xe("Validation with sample weights is not implemented yet.");return{xs:n[0],ys:n[1]}}async function vF(n,e,t){let s=t.batchesPerEpoch!=null;if(k(n.optimizer!=null,()=>"You must compile a model before training/testing. Use LayersModel.compile(modelCompileConfig)."),k(t!=null,()=>"For fitDataset(), the 2nd argument (config) is required, but it is not provided in this call."),k(t.epochs!=null&&t.epochs>0&&Number.isInteger(t.epochs),()=>`For fitDataset(), config.epochs is expected to be a positive integer, but got ${t.epochs}`),k(!s||t.batchesPerEpoch>0&&Number.isInteger(t.batchesPerEpoch),()=>`For fitDataset(), config.batchesPerEpoch is expected to be a positive integer if specified, but got ${t.batchesPerEpoch}`),k(t.validationSplit==null,()=>"`validationSplit` is not supported by `fitDataset()`. Use validationData instead."),n.isTraining)throw new Error("Cannot start training because another fit() call is ongoing.");n.isTraining=!0;try{let r=t.validationData!=null,a,i;if(r)if(k0(t.validationData))k(t.validationBatches==null||t.validationBatches>0&&Number.isInteger(t.validationBatches),()=>`For fitDataset() with dataset-based validation, config.validationBatches is expected not to be provided, or to be a positive integer, but got ${t.validationBatches}`);else{let b=wF(t.validationData);a=b.xs,i=b.ys}let o=n.makeTrainFunction(),l=n.getDedupedMetricsNames(),u;r?u=l.slice().concat(l.map(b=>"val_"+b)):u=l.slice();let c=zw(t.callbacks,t.yieldEvery),h=t.verbose==null?1:t.verbose,{callbackList:d,history:p}=Pw(c,h,t.epochs,null,null,kF(e,t),null,r,u);d.setModel(n),n.history=p,await d.onTrainBegin(),n.stopTraining_=!1;let f=t.initialEpoch==null?0:t.initialEpoch,g=await e.iterator();for(;f<t.epochs;){let b={};await d.onEpochBegin(f);let m=0,x=0;for(s||(g=await e.iterator());!s||m<t.batchesPerEpoch;){let y=await g.next();if(s&&y.done){console.warn(`You provided \`batchesPerEpoch\` as ${t.batchesPerEpoch}, but your dataset iterator ran out of data after ${m} batches; interrupting training. Make sure that your dataset can generate at least \`batchesPerEpoch * epochs\` batches (in this case, ${t.batchesPerEpoch*t.epochs} batches). You may need to use the repeat() function when building your dataset.`);break}if(y.value!=null){let{xs:w,ys:v}=Xw(n,y.value),I={};I.batch=x,I.size=w[0].shape[0],await d.onBatchBegin(x,I);let S=[];if(t.classWeight!=null){let T=Kw(t.classWeight,n.outputNames);for(let O=0;O<T.length;++O)S.push(await qw(v[O],null,T[O]))}let C=w.concat(v).concat(S),$=o(C);we(C);for(let T=0;T<l.length;++T){let O=l[T],M=$[T];I[O]=M,sn(M)}await d.onBatchEnd(x,I),Lw(I),x++,m++}if(s?m>=t.batchesPerEpoch:y.done){if(r){let w;k0(t.validationData)?w=Fe(await n.evaluateDataset(t.validationData,{batches:t.validationBatches})):w=Fe(n.evaluate(a,i,{batchSize:t.validationBatchSize==null?yF:t.validationBatchSize,verbose:0}));for(let v=0;v<n.metricsNames.length;++v)b[`val_${n.metricsNames[v]}`]=w[v]}break}if(n.stopTraining_)break}if(await d.onEpochEnd(f,b),f++,n.stopTraining_)break}return await d.onTrainEnd(),await n.history.syncData(),n.history}finally{n.isTraining=!1}}function kF(n,e){let t=null;return e.batchesPerEpoch!=null?t=e.batchesPerEpoch:Number.isFinite(n.size)&&(t=n.size),t}function k0(n){return typeof n.iterator=="function"}function IF(n){return typeof n.next=="function"}async function SF(n,e,t){t=t||{};let s=t.batches!=null,r=n.testFunction,a=[];if(t.verbose>0)throw new xe("Verbose mode is not implemented yet.");k(!s||t.batches>0&&Number.isInteger(t.batches),()=>`Test loop expects \`batches\` to be a positive integer, but received ${JSON.stringify(t.batches)}`);let i=IF(e)?e:await e.iterator(),o=0,l=0;for(;!s||l<t.batches;){let u=await i.next();if(a=F(()=>{if(u.value){let{xs:c,ys:h}=Xw(n,u.value),d=c.concat(h),p=F(()=>r(d));if(we(d),l===0)for(let g=0;g<p.length;++g)a.push(Re(0));let f=d[0].shape[0];for(let g=0;g<p.length;++g){let b=p[g],m=a[g];a[g]=F(()=>X(a[g],A(f,b))),l>0&&we(m)}we(p),o+=f,++l}return a}),u.done){s&&console.warn(`Your dataset iterator ran out of data during evaluateDataset(). Interrupting evalution. Make sure that your dataset can generate at least \`batches\` batches (in this case, ${t.batches} batches). You may need to use the repeat() function when building your dataset.`);break}}for(let u=0;u<a.length;++u){let c=a[u];a[u]=de(a[u],o),we(c)}return zt(a)}function Fd(n){k(n>0&&Number.isInteger(n),()=>`batchSize is required to be a positive integer, but got ${n}`)}function Ra(n,e,t){return n==null?[null]:Array.isArray(n)?n.map(s=>ur(s,e,t-e)):ur(n,e,t-e)}function Jp(n,e){return F(()=>n==null?null:Array.isArray(n)?n.map(t=>Jp(t,e)):_w(n,e.dtype==="int32"?e:re(e,"int32")))}function Dd(n,e){let t=[],s=0,r=null;for(;s<n;)r=s+e,r>=n&&(r=n),t.push([s,r]),s=r;return t}function Yw(n){let e=[];n instanceof Ge&&(n=[n]);for(let t=0;t<n.length;++t){let s=n[t];if(s.rank===1)e.push(Eo(s,1));else{if(s.rank===0)throw new Error("Expected tensor to be at least 1D, but received a 0D tensor (scalar).");e.push(s)}}return e}function Sn(n,e){if(n==null)return;let t=[];if(e instanceof Ge)t.push(e.id);else if(Array.isArray(e))e.forEach(r=>t.push(r.id));else if(e!=null)for(let r in e){let a=e[r];t.push(a.id)}let s=[];if(n instanceof Ge)t.indexOf(n.id)===-1&&s.push(n);else if(Array.isArray(n))n.forEach(r=>{t.indexOf(r.id)===-1&&s.push(r)});else if(n!=null)for(let r in n){let a=n[r];t.indexOf(a.id)===-1&&s.push(a)}s.forEach(r=>{r.isDisposed||r.dispose()})}function CF(n){return n instanceof Ge}function ef(n){return Array.isArray(n)}function I0(n){return!CF(n)&&!ef(n)}function S0(n,e,t,s=!0,r=""){if(e==null||e.length===0){if(n!=null){let i=!1;if(ef(n)&&n.length>0)i=!0;else if(I0(n)){for(let o in n)if(n.hasOwnProperty(o)){i=!0;break}}else i=!0;if(i)throw new E(`Error when checking model ${r} expected no data, but got ${n}`)}return[]}if(n==null)return e.map(i=>null);let a;if(I0(n)){n=n,a=[];for(let i of e){if(n[i]==null)throw new E(`No data provided for "${i}". Need data for each key in: ${e}`);a.push(n[i])}}else if(ef(n)){if(n=n,n.length!==e.length)throw new E(`Error when checking model ${r}: the Array of Tensors that you are passing to your model is not the size the model expected. Expected to see ${e.length} Tensor(s), but instead got the following list of Tensor(s): ${n}`);a=n}else{if(n=n,e.length>1)throw new E(`The model ${r} expects ${e.length} Tensor(s), but only received one Tensor. Found: Tensor with shape ${n.shape}`);a=[n]}if(a=Yw(a),t!=null)for(let i=0;i<e.length;++i){if(t[i]==null)continue;let o=a[i];if(o.shape.length!==t[i].length)throw new E(`Error when checking ${r}: expected ${e[i]} to have ${t[i].length} dimension(s). but got array with shape ${o.shape}`);for(let l=0;l<t[i].length;++l){if(l===0&&!s)continue;let u=o.shape[l],c=t[i][l];if(c!=null&&c>=0&&u!==c)throw new E(`${r} expected a batch of elements where each example has shape [${t[i].slice(1,t[i].length)}] (i.e.,tensor shape [*,${t[i].slice(1,t[i].length)}]) but the ${r} received an input with ${o.shape[0]} examples, each with shape [${o.shape.slice(1,o.shape.length)}] (tensor shape [${o.shape}])`)}}return a}function $F(n,e,t){let s=Ts(n.map(a=>a.shape[0]));s.sort();let r=Ts(e.map(a=>a.shape[0]));if(r.sort(),s.length>1)throw new E(`All input Tensors (x) should have the same number of samples. Got array shapes: ${JSON.stringify(n.map(a=>a.shape))}`);if(r.length>1)throw new E(`All target Tensors (y) should have the same number of samples. Got array shapes: ${JSON.stringify(e.map(a=>a.shape))}`);if(s.length>0&&r.length>0&&!Ae(s,r))throw new E(`Input Tensors should have the same number of samples as target Tensors. Found ${s[0]} input sample(s) and ${r[0]} target sample(s).`)}function NF(n,e,t){let s=[dd,pd,ii];for(let r=0;r<n.length;++r){let a=n[r],i=e[r],o=t[r];if(i!=null){if(i===ii&&a.shape[a.shape.length-1]===1)throw new E(`You are passing a target array of shape ${a.shape} while using a loss 'categorical_crossentropy'. 'categorical_crossentropy'expects targets to be binary matrices (1s and 0s) of shape [samples, classes].`);if(s.indexOf(i)!==-1){let l=a.shape.slice(1),u=o.slice(1);for(let c=0;c<l.length;++c){let h=l[c],d=u[c];if(d!=null&&h!==d)throw new E(`A target Tensor with shape ${a.shape} was passed for an output of shape ${o}, while using a loss function that expects targets to have the same shape as the output.`)}}}}}function C0(n,e,t,s=!0,r=""){let a;if(Array.isArray(n)){if(n.length!==e.length)throw new E(`Error when checking model ${r}: the Array of Tensors that you are passing to your model is not the size the the model expected. Expected to see ${e.length} Tensor(s), but instead got ${n.length} Tensors(s).`);a=n}else{if(e.length>1)throw new E(`The model expects ${e.length} ${r} Tensors, but only received one Tensor. Found: array with shape ${JSON.stringify(n.shape)}.`);a=[n]}if(t!=null)for(let i=0;i<e.length;++i){if(t[i]==null)continue;let o=a[i];if(o.shape.length!==t[i].length)throw new E(`Error when checking ${r}: expected ${e[i]} to have ${t[i].length} dimension(s), but got array with shape ${JSON.stringify(o.shape)}`);for(let l=0;l<t[i].length;++l){if(l===0&&!s)continue;let u=o.shape[l],c=t[i][l];if(c!=null&&c!==u)throw new E(`Error when checking ${r}: expected ${e[i]} to have shape ${JSON.stringify(t[i])} but got array with shape ${JSON.stringify(o.shape)}.`)}}}function TF(n,e){if(n==null||Array.isArray(n)&&n.length===0)return e.map(s=>[]);let t;if(typeof n=="string"||typeof n=="function")t=[n];else if(Array.isArray(n)||typeof n=="object")t=n;else throw new TypeError(`Type of metrics argument not understood. Expected an string,function, Array, or Object, found: ${n}`);if(Array.isArray(t))return e.map(s=>t);{let s=[];for(let r of e){let a=t.hasOwnProperty(r)?t[r]:[];Array.isArray(a)||(a=[a]),s.push(a)}return s}}var EF="layers-model",Rs=class extends Qp{constructor(e){super(e),this.isTraining=!1}summary(e,t,s=console.log){if(!this.built)throw new E("This model has never been called, thus its weights have not been created yet. So no summary can be displayed. Build the model first (e.g., by calling it on some test data).");hF(this,e,t,s)}compile(e){if(e.loss==null&&(e.loss=[]),this.loss=e.loss,typeof e.optimizer=="string")this.optimizer_=cF(e.optimizer),this.isOptimizerOwned=!0;else{if(!(e.optimizer instanceof Qn))throw new E("User-defined optimizer must be an instance of tf.Optimizer.");this.optimizer_=e.optimizer,this.isOptimizerOwned=!1}let t=[];if(!Array.isArray(e.loss)&&typeof e.loss!="string"&&typeof e.loss!="function"){e.loss=e.loss;for(let i in e.loss)if(this.outputNames.indexOf(i)===-1)throw new E(`Unknown entry in loss dictionary: "${i}". Only expected the following keys: ${this.outputNames}`);for(let i of this.outputNames)e.loss[i]==null&&console.warn(`Output "${i}" is missing from loss dictionary. We assume this was done on purpose, and we will not be expecting data to be passed to ${i} during training`),t.push(Ad(e.loss[i]))}else if(Array.isArray(e.loss)){if(e.loss.length!==this.outputs.length)throw new E(`When passing an Array as loss, it should have one entry per model output. The model has ${this.outputs.length} output(s), but you passed loss=${e.loss}.`);t=e.loss.map(i=>Ad(i))}else{let i=Ad(e.loss);this.outputs.forEach(o=>{t.push(i)})}this.lossFunctions=t,this.feedOutputNames=[],this.feedOutputShapes=[],this.feedLossFns=[];for(let i=0;i<this.outputs.length;++i){let o=this.internalOutputShapes[i],l=this.outputNames[i];this.feedOutputNames.push(l),this.feedOutputShapes.push(o),this.feedLossFns.push(this.lossFunctions[i])}let s=[];this.metrics=e.metrics,this.metricsNames=["loss"],this.metricsTensors=[],lr("loss",()=>{for(let i=0;i<this.outputs.length;++i){if(s.indexOf(i)!==-1)continue;let o=this.lossFunctions[i];this.outputs.length>1&&(this.metricsTensors.push([o,i]),this.metricsNames.push(this.outputNames[i]+"_loss"))}});let r=TF(e.metrics,this.outputNames),a=(i,o,l)=>{this.outputNames.length>1&&(o=this.outputNames[i]+"_"+o),this.metricsNames.push(o),this.metricsTensors.push([l,i])};lr("metric",()=>{for(let i=0;i<this.outputs.length;++i){if(s.indexOf(i)!==-1)continue;let o=r[i];(l=>{let c,h,d;for(let p of l){if(typeof p=="string"&&["accuracy","acc","crossentropy","ce"].indexOf(p)!==-1){let g=this.internalOutputShapes[i];g[g.length-1]===1||this.lossFunctions[i]===pd?["accuracy","acc"].indexOf(p)!==-1?h=Ww:["crossentropy","ce"].indexOf(p)!==-1&&(h=eF):this.lossFunctions[i]===Gl?["accuracy","acc"].indexOf(p)!==-1?h=tF:["crossentropy","ce"].indexOf(p)!==-1&&(h=Gw):["accuracy","acc"].indexOf(p)!==-1?h=Uw:["crossentropy","ce"].indexOf(p)!==-1&&(h=Vw);let b;["accuracy","acc"].indexOf(p)!==-1?b="acc":["crossentropy","ce"].indexOf(p)!==-1&&(b="ce"),d=h,c=""+b}else d=uF(p),c=""+Ho(p);let f;lr(c,()=>{f=d}),a(i,c,f)}})(o)}}),this.collectedTrainableWeights=this.trainableWeights}checkTrainableWeightsConsistency(){this.collectedTrainableWeights!=null&&this.trainableWeights.length!==this.collectedTrainableWeights.length&&console.warn("Discrepancy between trainableweights and collected trainable weights. Did you set `model.trainable` without calling `model.compile()` afterwards?")}evaluate(e,t,s={}){let r=s.batchSize==null?32:s.batchSize;Fd(r);let a=this.standardizeUserDataXY(e,t,!0,r);try{let i=a[0].concat(a[1]);this.makeTestFunction();let o=this.testFunction,l=this.testLoop(o,i,r,s.verbose,s.steps);return zt(l)}finally{Sn(a[0],e),Sn(a[1],t)}}async evaluateDataset(e,t){return this.makeTestFunction(),SF(this,e,t)}checkNumSamples(e,t,s,r="steps"){let a;if(s!=null){if(a=null,t!=null)throw new E(`If ${r} is set, batchSize must be null or undefined.Got batchSize = ${t}`)}else if(e!=null)Array.isArray(e)?a=e[0].shape[0]:a=e.shape[0];else throw new E(`Either the input data should have a defined shape, or ${r} shoud be specified.`);return a}execute(e,t){if(Array.isArray(t)&&t.length===0)throw new E("`outputs` is an empty Array, which is not allowed.");let s=Array.isArray(t),r=s?t:[t],a=this.retrieveSymbolicTensors(r),i=new Cs;if(e instanceof Ge&&(e=[e]),Array.isArray(e)){if(e.length!==this.inputs.length)throw new E(`The number of inputs provided (${e.length}) does not match the number of inputs of this model (${this.inputs.length}).`);for(let l=0;l<this.inputs.length;++l)i.add(this.inputs[l],e[l])}else for(let l of this.inputs){let u=e[l.name];if(u==null)throw new E(`No value is provided for the model's input ${l.name}`);i.add(l,u)}let o=La(a,i);return s?o:o[0]}retrieveSymbolicTensors(e){let t=xr(null,e.length),s=e.length;for(let r of this.layers){let a=Array.isArray(r.output)?r.output:[r.output],i=a.map(o=>o.name);for(let o=0;o<e.length;++o){let l=i.indexOf(e[o]);if(l!==-1&&(t[o]=a[l],s--),s===0)break}if(s===0)break}if(s>0){let r=[];throw t.forEach((a,i)=>{a==null&&r.push(e[i])}),new E(`Cannot find SymbolicTensors for output name(s): ${JSON.stringify(r)}`)}return t}predictLoop(e,t=32,s=!1){return F(()=>{let r=this.checkNumSamples(e);if(s)throw new xe("Verbose predictLoop() is not implemented yet.");let a=Dd(r,t),i=this.outputs.map(o=>[]);for(let o=0;o<a.length;++o)F(()=>{let l=a[o][0],u=a[o][1],c=Ra(e,l,u),h=[];if(Array.isArray(c))for(let p=0;p<c.length;++p)h.push({key:this.inputs[p],value:c[p]});else h.push({key:this.inputs[0],value:c});let d=new Cs(h);return La(this.outputs,d)}).forEach((l,u)=>i[u].push(l));return zt(i.map(o=>Pt(o,0)))})}predict(e,t={}){let s=Yw(e);C0(s,this.inputNames,this.feedInputShapes,!1);try{let r=t.batchSize==null?32:t.batchSize;return Fd(r),this.predictLoop(s,r)}finally{Sn(s,e)}}predictOnBatch(e){C0(e,this.inputNames,this.feedInputShapes,!0);let t=(Array.isArray(e)?e[0]:e).shape[0];return this.predictLoop(e,t)}standardizeUserDataXY(e,t,s=!0,r){if(this.optimizer_==null)throw new mn("You must compile a model before training/testing. Use LayersModel.compile(modelCompileArgs).");let a=[];for(let i=0;i<this.feedOutputShapes.length;++i){let o=this.feedOutputShapes[i];this.feedLossFns[i]===Gl?a.push(o.slice(0,o.length-1).concat([1])):a.push(o)}if(e=S0(e,this.feedInputNames,this.feedInputShapes,!1,"input"),t=S0(t,this.feedOutputNames,a,!1,"target"),$F(e,t),NF(t,this.feedLossFns,this.feedOutputShapes),this.stateful&&r!=null&&r>0&&e[0].shape[0]%r!==0)throw new E(`In a stateful network, you should only pass inputs with a number of samples that is divisible by the batch size ${r}. Found: ${e[0].shape[0]} sample(s).`);return[e,t]}async standardizeUserData(e,t,s,r,a=!0,i){let[o,l]=this.standardizeUserDataXY(e,t,a,i);if(s!=null)throw new Error("sample weight is not supported yet.");let u=null;if(r!=null){let c=Kw(r,this.outputNames);u=[];for(let h=0;h<c.length;++h)u.push(await qw(l[h],null,c[h]))}return[o,l,u]}testLoop(e,t,s,r=0,a){return F(()=>{let i=this.checkNumSamples(t,s,a,"steps"),o=[];if(r>0)throw new xe("Verbose mode is not implemented yet.");if(a!=null)throw new xe("steps mode in testLoop() is not implemented yet");{let l=Dd(i,s),u=Xt(Fn(0,i));for(let c=0;c<l.length;++c){let h=l[c][0],d=l[c][1],p=ur(u,h,d-h),f=Jp(t,p),g=e(f);if(c===0)for(let b=0;b<g.length;++b)o.push(Re(0));for(let b=0;b<g.length;++b){let m=g[b];o[b]=X(o[b],A(d-h,m))}}for(let c=0;c<o.length;++c)o[c]=de(o[c],i)}return o})}getDedupedMetricsNames(){let e=this.metricsNames,t=[];for(let s=0;s<e.length;++s){let r=e[s],a=r;if(u0(e,r)>1){let i=u0(e.slice(0,s),r);a+=`_${i}`}t.push(a)}return t}makeTrainFunction(){return e=>{let t=[],s=e.slice(0,this.inputs.length),r=e.slice(this.inputs.length,this.inputs.length+this.outputs.length),a=e.slice(this.inputs.length+this.outputs.length,this.inputs.length+this.outputs.length*2),i=[],o=()=>{let u=[];for(let p=0;p<this.inputs.length;++p)u.push({key:this.inputs[p],value:s[p]});let c=new Cs(u),h=La(this.outputs,c,{training:!0}),d;for(let p=0;p<this.lossFunctions.length;++p){let f=this.lossFunctions[p],g=f(r[p],h[p]);a[p]!=null&&(g=xF(g,a[p]));let b=ot(g);t.push(b),p===0?d=g:d=X(d,g)}for(let p=0;p<this.metricsTensors.length;++p){let f;if(this.outputs.length>1&&p<this.outputs.length)f=t[p];else{let g=this.metricsTensors[p][0],b=this.metricsTensors[p][1];f=ot(g(r[b],h[b]))}sn(f),i.push(f)}return d=ot(d),this.calculateLosses().forEach(p=>{d=X(d,p)}),d},l=this.collectedTrainableWeights.map(u=>u.read());return[this.optimizer_.minimize(o,!0,l)].concat(i)}}makeTestFunction(){this.testFunction=e=>F(()=>{let t=[],s,r=e.slice(0,this.inputs.length),a=e.slice(this.inputs.length,this.inputs.length+this.outputs.length),i=[];for(let u=0;u<this.inputs.length;++u)i.push({key:this.inputs[u],value:r[u]});let o=new Cs(i),l=La(this.outputs,o);for(let u=0;u<this.lossFunctions.length;++u){let c=this.lossFunctions[u],h=ot(c(a[u],l[u]));u===0?s=h:s=X(s,h),t.push(s)}for(let u=0;u<this.metricsTensors.length;++u){let c=this.metricsTensors[u][0],h=this.metricsTensors[u][1],d=ot(c(a[h],l[h]));t.push(d)}return t})}async fit(e,t,s={}){if(this.isTraining)throw new Error("Cannot start training because another fit() call is ongoing.");this.isTraining=!0;let r,a,i,o,l,u,c,h,d;try{let p=s.batchSize==null?32:s.batchSize;Fd(p);let f=await this.standardizeUserData(e,t,s.sampleWeight,s.classWeight,!1,p);r=f[0],a=f[1],d=f[2];let g=!1,b;if(s.validationData!=null&&s.validationData.length>0){if(g=!0,s.validationData.length===2)l=s.validationData[0],u=s.validationData[1];else throw s.validationData.length===3?new xe("validationData including sample weights is not supported yet."):new E(`When passing validation data, it must contain 2 (valX, valY) or 3 (valX, valY, valSampleWeight) items; ${s.validationData} is invalid.`);let S=await this.standardizeUserData(l,u,null,null,!0,p);c=S[0],h=S[1],b=c.concat(h)}else if(s.validationSplit!=null&&s.validationSplit>0&&s.validationSplit<1){g=!0;let S=Math.floor(r[0].shape[0]*(1-s.validationSplit)),C=r[0].shape[0];c=Ra(r,S,C),i=r,r=Ra(r,0,S),h=Ra(a,S,C),o=a,a=Ra(a,0,S),b=c.concat(h)}else s.validationSteps!=null&&(g=!0);let m=r.concat(a).concat(d);this.checkTrainableWeightsConsistency();let x=this.makeTrainFunction(),y=this.getDedupedMetricsNames(),w,v;g?(this.makeTestFunction(),w=this.testFunction,v=y.slice().concat(y.map(S=>"val_"+S))):(w=null,b=[],v=y.slice());let I=zw(s.callbacks,s.yieldEvery);return await this.fitLoop(x,m,y,p,s.epochs,s.verbose,I,w,b,s.shuffle,v,s.initialEpoch,null,null)}finally{this.isTraining=!1,Sn(r,e),Sn(a,t),Sn(i,e),Sn(o,t),Sn(c,l),Sn(h,u),d!=null&&we(d)}}async fitLoop(e,t,s,r,a,i,o,l,u,c,h,d,p,f){r==null&&(r=32),a==null&&(a=1),c==null&&(c=!0),d==null&&(d=0);let g=!1;if(l!=null&&u!=null&&(g=!0),f!=null&&(g=!0,p==null))throw new E("Can only use `validationSteps` when doing step-wise training, i.e., `stepsPerEpoch` must be set.");let b=this.checkNumSamples(t,r,p,"steps_per_epoch"),m;b!=null&&(m=Fn(0,b)),i==null&&(i=1);let{callbackList:x,history:y}=Pw(o,i,a,d,b,p,r,g,h);x.setModel(this),this.history=y,await x.onTrainBegin(),this.stopTraining_=!1;for(let w=d;w<a;++w){await x.onEpochBegin(w);let v={};if(p!=null)throw new xe("stepsPerEpoch mode is not implemented yet.");{if(c==="batch")throw new xe("batch shuffling is not implemneted yet");c&&gI(m);let I=Xt(m),S=Dd(b,r);for(let C=0;C<S.length;++C){let $={};if(await x.onBatchBegin(C,$),F(()=>{let T=S[C][0],O=S[C][1],M=ur(I,T,O-T);$.batch=C,$.size=O-T;let L=Jp(t,M),B=e(L);for(let P=0;P<s.length;++P){let U=s[P],H=B[P];$[U]=H,sn(H)}if(C===S.length-1&&g){let P=this.testLoop(l,u,r);for(let U=0;U<s.length;++U){let H=s[U],G=P[U];sn(G),v["val_"+H]=G}}}),await x.onBatchEnd(C,$),Lw($),this.stopTraining_)break}I.dispose()}if(await x.onEpochEnd(w,v),this.stopTraining_)break}return await x.onTrainEnd(),await this.history.syncData(),this.history}async fitDataset(e,t){return vF(this,e,t)}async trainOnBatch(e,t){let s=await this.standardizeUserData(e,t),r=s[0],a=s[1],i=this.makeTrainFunction()(r.concat(a)),o=[];for(let l of i){let u=await l.data();o.push(u[0])}return we(i),Sn(s[0],e),Sn(s[1],t),zt(o)}getNamedWeights(e){let t=[],s=e!=null&&e.trainableOnly,r=s?this.trainableWeights:this.weights,a=this.getWeights(s);for(let i=0;i<r.length;++i)s&&!r[i].trainable||t.push({name:r[i].originalName,tensor:a[i]});return t}set stopTraining(e){this.stopTraining_=e}get stopTraining(){return this.stopTraining_}get optimizer(){return this.optimizer_}set optimizer(e){this.optimizer_!==e&&(this.optimizer_=e,this.isOptimizerOwned=!1)}dispose(){let e=super.dispose();if(e.refCountAfterDispose===0&&this.optimizer!=null&&this.isOptimizerOwned){let t=dl().numTensors;this.optimizer_.dispose(),e.numDisposedVariables+=t-dl().numTensors}return e}getLossIdentifiers(){let e;if(typeof this.loss=="string")e=ss(this.loss);else if(Array.isArray(this.loss)){for(let t of this.loss)if(typeof t!="string")throw new Error("Serialization of non-string loss is not supported.");e=this.loss.map(t=>ss(t))}else{let t=Object.keys(this.loss);e={};let s=this.loss;for(let r of t)if(typeof s[r]=="string")e[r]=ss(s[r]);else throw new Error("Serialization of non-string loss is not supported.")}return e}getMetricIdentifiers(){if(typeof this.metrics=="string"||typeof this.metrics=="function")return[ss(Ho(this.metrics))];if(Array.isArray(this.metrics))return this.metrics.map(e=>ss(Ho(e)));{let e={};for(let t in this.metrics)e[t]=ss(Ho(this.metrics[t]));return e}}getTrainingConfig(){return{loss:this.getLossIdentifiers(),metrics:this.getMetricIdentifiers(),optimizer_config:{class_name:this.optimizer.getClassName(),config:this.optimizer.getConfig()}}}loadTrainingConfig(e){if(e.weighted_metrics!=null)throw new Error("Loading weight_metrics is not supported yet.");if(e.loss_weights!=null)throw new Error("Loading loss_weights is not supported yet.");if(e.sample_weight_mode!=null)throw new Error("Loading sample_weight_mode is not supported yet.");let t=Yp(e.optimizer_config),s=is(t),r;if(typeof e.loss=="string")r=tr(e.loss);else if(Array.isArray(e.loss))r=e.loss.map(i=>tr(i));else if(e.loss!=null){r={};for(let i in e.loss)r[i]=tr(e.loss[i])}let a;if(Array.isArray(e.metrics))a=e.metrics.map(i=>tr(i));else if(e.metrics!=null){a={};for(let i in e.metrics)a[i]=tr(e.metrics[i])}this.compile({loss:r,metrics:a,optimizer:s})}async save(e,t){if(typeof e=="string"){let a=c2(e);if(a.length===0)throw new E(`Cannot find any save handlers for URL '${e}'`);if(a.length>1)throw new E(`Found more than one (${a.length}) save handlers for URL '${e}'`);e=a[0]}if(e.save==null)throw new E("LayersModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");let s=await Vx(this.getNamedWeights(t)),r={modelTopology:this.toJSON(null,!1),format:EF,generatedBy:`TensorFlow.js tfjs-layers v${jw}`,convertedBy:null};if(t!=null&&t.includeOptimizer&&this.optimizer!=null){r.trainingConfig=this.getTrainingConfig();let a="optimizer",{data:i,specs:o}=await Vx(await this.optimizer.getWeights(),a);s.specs.push(...o),s.data=i2([s.data,i])}return this.userDefinedMetadata!=null&&(w0(this.userDefinedMetadata,this.name,!0),r.userDefinedMetadata=this.userDefinedMetadata),r.weightData=s.data,r.weightSpecs=s.specs,e.save(r)}setUserDefinedMetadata(e){w0(e,this.name),this.userDefinedMetadata=e}getUserDefinedMetadata(){return this.userDefinedMetadata}};Rs.className="Model";K(Rs);var ql=class extends Rs{};ql.className="Functional";K(ql);var Xl=class n extends Rs{constructor(e){if(super({inputs:[],outputs:[]}),e=e||{},this.trainable=!0,this.built=!1,this.name=e.name!=null?e.name:cd("sequential_"),e.layers!=null)for(let t of e.layers)this.add(t)}checkShape(e){if(e.inboundNodes[0].outputTensors[0].shape.some(t=>t<0))throw new E(`Negative dimension size caused by adding layer ${e.name} with input shape [${e.inboundNodes[0].inputTensors[0].shape}]`)}add(e){let t=e instanceof n||e instanceof Rs,s;if(t){if(s=e,s.outputs.length!==1)throw new E("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");if(s.inputs.length!==1)throw new E("All layers in a Sequential model should have a single input tensor. For multi-input layers, use the functional API.")}if(this.outputs.length===0){if(e.inboundNodes.length===0){if(e.batchInputShape==null)throw new E("The first layer in a Sequential model must get an `inputShape` or `batchInputShape` argument.");let r=OA({batchShape:e.batchInputShape,dtype:e.dtype,name:e.name+"_input"});e.apply(r)}if(t)this.outputs=s.outputs,this.inputs=s.inputs;else{if(e.inboundNodes.length!==1)throw new E(`A layer added to a Sequential model must not already be connected somewhere else. LayersModel received layer ${e.name} which has ${e.inboundNodes.length} pre-existing inbound connections.`);if(e.inboundNodes[0].outputTensors.length!==1)throw new E("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");this.checkShape(e),this.outputs=[e.inboundNodes[0].outputTensors[0]],this.inputs=Mw(this.outputs[0])}this.inboundNodes=[],new aa({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:xr(null,this.inputs.length),outputMasks:[null],inputShapes:this.inputs.map(r=>r.shape),outputShapes:this.outputs[0].shape})}else{let r=e.apply(this.outputs[0]);if(Array.isArray(r))throw new TypeError("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");this.checkShape(e),this.outputs=[r],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}this.layers.push(e),this.built=!1}pop(){if(this.layers.length===0)throw new TypeError("There are no layers in the model.");if(this.layers.pop(),this.layers.length===0)this.outputs=[],this.inboundNodes=[],this.outboundNodes=[];else{let e=this.layers.length-1;this.layers[e].outboundNodes=[],this.outputs=[this.layers[e].output],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}}call(e,t){return this.model==null&&this.build(),this.model.call(e,t)}build(e){if(Ne(e),this.inputs.length===0||this.outputs.length===0)throw new TypeError("Sequential model cannot be built: model is empty. Add some layers first.");this.model=new Rs({inputs:this.inputs,outputs:this.outputs[0],name:this.name+"_model"}),this.model.trainable=this.trainable,this.supportsMasking=this.model.supportsMasking,this.inputLayers=this.model.inputLayers,this.inputLayersNodeIndices=this.model.inputLayersNodeIndices,this.inputLayersTensorIndices=this.model.inputLayersTensorIndices,this.outputLayers=this.model.outputLayers,this.outputLayersNodeIndices=this.model.outputLayersNodeIndices,this.outputLayersTensorIndices=this.model.outputLayersTensorIndices,this.nodesByDepth=this.model.nodesByDepth,this.containerNodes=this.model.containerNodes,this.outputNames=this.model.outputNames,this.inputNames=this.model.inputNames,this.built=!0}countParams(){return this.built||this.build(),super.countParams()}summary(e,t,s=console.log){this.built||this.build(),super.summary(e,t,s)}setWeights(e){this.model==null&&this.build(),this.model.setWeights(e)}evaluate(e,t,s={}){if(!this.built)throw new mn("The model needs to be compiled before being used.");return this.model.evaluate(e,t,s)}async evaluateDataset(e,t){if(!this.built)throw new mn("The model needs to be compiled before being used.");return this.model.evaluateDataset(e,t)}predict(e,t={}){return this.model==null&&this.build(),this.model.predict(e,t)}predictOnBatch(e){return this.model==null&&this.build(),this.model.predictOnBatch(e)}compile(e){this.build(),this.model.compile(e),this.optimizer_=this.model.optimizer,this.isOptimizerOwned=this.model.isOptimizerOwned,this.loss=this.model.loss,this.metrics=this.model.metrics,this.metricsTensors=this.model.metricsTensors,this.metricsNames=this.model.metricsNames}get optimizer(){return this.model==null?void 0:this.model.optimizer}set optimizer(e){this.model.optimizer=e}async fit(e,t,s={}){if(!this.built)throw new mn("The model needs to be compiled before being used.");return this.model.fit(e,t,s)}async fitDataset(e,t){if(!this.built)throw new mn("The model needs to be compiled before being used.");return this.model.fitDataset(e,t)}async trainOnBatch(e,t){return this.model.trainOnBatch(e,t)}static fromConfig(e,t,s={},r=!1){let a,i={};if(t instanceof Array){if(t[0].className==null||t[0].className==="Merge")throw new E("Legacy serialization format not supported yet.");a=t}else k(t.layers!=null,()=>"When the config data for a Sequential model is not an Array, it must be an Object that contains the 'layers' field."),a=t.layers,delete t.layers,i=t;let o=new e(i);if(!(o instanceof n))throw new xe(`Sequential.fromConfig called on non-Sequential input: ${o}`);for(let l of a){let u=is(l,void 0,r);r&&u.setFastWeightInitDuringBuild(!0),o.add(u)}return o}set stopTraining(e){if(this.model==null)throw new E("Cannot set the stopTraining property of a sequential model before it is compiled.");this.model.stopTraining=e}get stopTraining(){if(this.model==null)throw new E("Cannot get the stopTraining property of a sequential model before it is compiled.");return this.model.stopTraining}getConfig(){let e=[];for(let t of this.layers){let s={};s.className=t.getClassName(),s.config=t.getConfig(),e.push(s)}return{name:this.name,layers:e}}};Xl.className="Sequential";K(Xl);var Gt=class extends Ds{getConfig(){return{}}},Yl=class extends Gt{apply(e,t=1){return wA(e,t)}};Yl.className="elu";K(Yl);var Zl=class extends Gt{apply(e){return _1(e)}};Zl.className="selu";K(Zl);var Ql=class extends Gt{apply(e){return Ar(e)}};Ql.className="relu";K(Ql);var Jl=class extends Gt{apply(e){return F(()=>Xa(6,Ar(e)))}};Jl.className="relu6";K(Jl);var eu=class extends Gt{apply(e){return e}};eu.className="linear";K(eu);var tu=class extends Gt{apply(e){return ba(e)}};tu.className="sigmoid";K(tu);var nu=class extends Gt{apply(e){return kA(e)}};nu.className="hardSigmoid";K(nu);var su=class extends Gt{apply(e){return wo(e)}};su.className="softplus";K(su);var ru=class extends Gt{apply(e){return vA(e)}};ru.className="softsign";K(ru);var au=class extends Gt{apply(e){return Ym(e)}};au.className="tanh";K(au);var ox=class extends Gt{apply(n,e=-1){return yb(n,e)}};ox.className="softmax";K(ox);var iu=class extends Gt{apply(e,t=-1){return $1(e,t)}};iu.className="logSoftmax";K(iu);var ou=class extends Gt{apply(e,t=1){return F(()=>A(ba(A(e,t)),e))}};ou.className="swish";K(ou);var lu=class extends Gt{apply(e){return F(()=>A(e,Ym(wo(e))))}};lu.className="mish";K(lu);function Ms(n){return n.getClassName()}function _d(n,e={}){return To(n,_s.getMap().classNameMap,e,"activation")}function Ls(n){if(n==null){let e={};return e.className="linear",e.config={},_d(e)}if(typeof n=="string"){let e={};return e.className=n,e.config={},_d(e)}else return n instanceof Gt?n:_d(n)}function RF(n){if(n!=null&&typeof n!="object")throw new Error(`Argument to L1L2 regularizer's constructor is expected to be an object, but received: ${n}`)}var uu=class extends Ds{},cu=class extends uu{constructor(e){super(),RF(e),this.l1=e==null||e.l1==null?.01:e.l1,this.l2=e==null||e.l2==null?.01:e.l2,this.hasL1=this.l1!==0,this.hasL2=this.l2!==0}apply(e){return F(()=>{let t=mt([1]);return this.hasL1&&(t=X(t,ue(A(this.l1,Et(e))))),this.hasL2&&(t=X(t,ue(A(this.l2,Ro(e))))),D(t,[])})}getConfig(){return{l1:this.l1,l2:this.l2}}static fromConfig(e,t){return new e({l1:t.l1,l2:t.l2})}};cu.className="L1L2";K(cu);var $0={l1l2:"L1L2"};function Oe(n){return ex(n)}function N0(n,e={}){return To(n,_s.getMap().classNameMap,e,"regularizer")}function Xe(n){if(n==null)return null;if(typeof n=="string"){let e={className:n in $0?$0[n]:n,config:{}};return N0(e)}else return n instanceof uu?n:N0(n)}var hu=class extends ye{constructor(e){super(e??{}),this.supportsMasking=!0,e!=null&&(this.maxValue=e.maxValue)}call(e,t){e=fe(e);let s=Ar(e);return this.maxValue!=null&&(s=on(s,0,this.maxValue)),s}computeOutputShape(e){return e}getConfig(){let e={maxValue:this.maxValue},t=super.getConfig();return Object.assign(e,t),e}};hu.className="ReLU";K(hu);var du=class extends ye{constructor(e){super(e??{}),this.DEFAULT_ALPHA=.3,e==null&&(e={}),this.alpha=e.alpha==null?this.DEFAULT_ALPHA:e.alpha}call(e,t){let s=fe(e);return rb(s,this.alpha)}computeOutputShape(e){return e}getConfig(){let e={alpha:this.alpha},t=super.getConfig();return Object.assign(e,t),e}};du.className="LeakyReLU";K(du);var pu=class extends ye{constructor(e){if(super(e??{}),this.DEFAULT_ALPHA_INITIALIZER="zeros",e==null&&(e={}),this.supportsMasking=!0,this.alphaInitializer=qe(e.alphaInitializer||this.DEFAULT_ALPHA_INITIALIZER),this.alphaRegularizer=Xe(e.alphaRegularizer),this.alphaConstraint=dt(e.alphaConstraint),e.sharedAxes==null)this.sharedAxes=null;else if(Array.isArray(e.sharedAxes))this.sharedAxes=e.sharedAxes;else if(typeof e.sharedAxes=="number")this.sharedAxes=[e.sharedAxes];else throw new E(`Expected sharedAxes to be a number or an array of numbers, but got ${e.sharedAxes}`)}build(e){e=Ne(e);let t=e.slice(1);if(this.sharedAxes!=null)for(let r of this.sharedAxes)t[r-1]=1;this.alpha=this.addWeight("alpha",t,"float32",this.alphaInitializer,this.alphaRegularizer,!0,this.alphaConstraint);let s={};if(this.sharedAxes!=null)for(let r=1;r<e.length;++r)s[r]=e[r];this.inputSpec=[new tt({ndim:e.length,axes:s})],this.built=!0}call(e,t){return e=fe(e),cb(e,this.alpha.read())}getConfig(){let e={alphaInitializer:Ze(this.alphaInitializer),alphaRegularizer:Oe(this.alphaRegularizer),alphaConstraint:ht(this.alphaConstraint),sharedAxes:this.sharedAxes},t=super.getConfig();return Object.assign(e,t),e}};pu.className="PReLU";K(pu);var Zw=class extends ye{constructor(n){if(super(n??{}),this.DEFAULT_ALPHA=1,n==null&&(n={}),n.alpha!=null&&n.alpha!==this.DEFAULT_ALPHA)throw new xe(`Non-default alpha value (${n.alpha}) is not supported by the ELU layer yet.`);this.alpha=n.alpha==null?this.DEFAULT_ALPHA:n.alpha}call(n,e){let t=fe(n);return nd(t)}computeOutputShape(n){return n}getConfig(){let n={alpha:this.alpha},e=super.getConfig();return Object.assign(n,e),n}};Zw.className="ELU";K(Zw);var fu=class extends ye{constructor(e){super(e??{}),this.DEFAULT_THETA=1,e==null&&(e={}),this.theta=e.theta==null?this.DEFAULT_THETA:e.theta}call(e,t){let s=fe(e);return A(s,re(un(s,this.theta),"float32"))}computeOutputShape(e){return e}getConfig(){let e={theta:this.theta},t=super.getConfig();return Object.assign(e,t),e}};fu.className="ThresholdedReLU";K(fu);var gu=class extends ye{constructor(e){super(e??{}),this.DEFAULT_AXIS=1,e==null&&(e={}),this.softmax=new ox().apply,this.axis=e.axis==null?this.DEFAULT_AXIS:e.axis}call(e,t){return F(()=>{let s=fe(e),r=t.mask;if(r!=null){let a=A(pe(Ks(s.shape),re(r,s.dtype)),Re(-1e9));s=X(s,a)}return this.axis instanceof Array?this.axis.length>1?Yn(pe(s,N1(s,this.axis,!0))):this.softmax(s,this.axis[0]):this.softmax(s,this.axis)})}computeOutputShape(e){return e}getConfig(){let e={axis:this.axis},t=super.getConfig();return Object.assign(e,t),e}};gu.className="Softmax";K(gu);function Xr(n,e,t){if(typeof n=="number")return xr(n,e);if(n.length!==e)throw new E(`The ${t} argument must be an integer or tuple of ${e} integers. Received: ${n.length} elements.`);for(let s=0;s<e;++s){let r=n[s];if(!mA(r))throw new E(`The ${t} argument must be an integer or tuple of ${e} integers. Received: ${JSON.stringify(n)} including a non-integer number ${r}`)}return n}function Rn(n,e,t,s,r=1){if(n==null)return n;let a=e+(e-1)*(r-1),i;return t==="same"?i=n:i=n-a+1,Math.floor((i+s-1)/s)}function Gn(n,e,t,s){if(n==null)return null;if(s==="valid")n=n*e+Os([t-e,0]);else if(s==="same")n=n*e;else throw new E(`Unsupport padding mode: ${s}.`);return n}function lx(n,e){return F(()=>(at(e),e==="channelsFirst"?Se(n,[0,2,3,1]):n))}function Qw(n,e){return F(()=>(at(e),e==="channelsFirst"?Se(n,[0,2,3,4,1]):n))}function AF(n,e,t,s=1,r="valid",a,i=1){return F(()=>{if(a==null&&(a=Dn()),at(a),n.shape.length!==3)throw new E(`The input of a conv1dWithBias operation should be 3, but is ${n.shape.length} instead.`);if(e.shape.length!==3)throw new E(`The kernel for a conv1dWithBias operation should be 3, but is ${e.shape.length} instead`);if(t!=null&&t.shape.length!==1)throw new E(`The bias for a conv1dWithBias operation should be 1, but is ${e.shape.length} instead`);if(a==="channelsFirst"&&(n=Se(n,[0,2,1])),r==="causal")throw new xe("The support for CAUSAL padding mode in conv1dWithBias is not implemented yet.");let o=b1(n,e,s,r==="same"?"same":"valid","NWC",i);return t!=null&&(o=Mn(o,t)),o})}function T0(n,e,t,s=[1,1],r="valid",a,i,o=null){return F(()=>{if(a==null&&(a=Dn()),at(a),n.rank!==3&&n.rank!==4)throw new E(`conv2dWithBiasActivation expects input to be of rank 3 or 4, but received ${n.rank}.`);if(e.rank!==3&&e.rank!==4)throw new E(`conv2dWithBiasActivation expects kernel to be of rank 3 or 4, but received ${n.rank}.`);let l=lx(n,a);if(r==="causal")throw new xe("The support for CAUSAL padding mode in conv1dWithBias is not implemented yet.");return l=zN({x:l,filter:e,strides:s,pad:r==="same"?"same":"valid",dilations:i,dataFormat:"NHWC",bias:t,activation:o}),a==="channelsFirst"&&(l=Se(l,[0,3,1,2])),l})}function FF(n,e,t,s=[1,1,1],r="valid",a,i){return F(()=>{if(a==null&&(a=Dn()),at(a),n.rank!==4&&n.rank!==5)throw new E(`conv3dWithBias expects input to be of rank 4 or 5, but received ${n.rank}.`);if(e.rank!==4&&e.rank!==5)throw new E(`conv3dWithBias expects kernel to be of rank 4 or 5, but received ${n.rank}.`);let o=Qw(n,a);if(r==="causal")throw new xe("The support for CAUSAL padding mode in conv3dWithBias is not implemented yet.");return o=MS(o,e,s,r==="same"?"same":"valid","NDHWC",i),t!=null&&(o=Mn(o,t)),a==="channelsFirst"&&(o=Se(o,[0,4,1,2,3])),o})}var mu=class n extends ye{constructor(e,t){if(super(t),this.bias=null,this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_BIAS_INITIALIZER="zeros",n.verifyArgs(t),this.rank=e,bt(this.rank,"rank"),this.rank!==1&&this.rank!==2&&this.rank!==3)throw new xe(`Convolution layer for rank other than 1, 2, or 3 (${this.rank}) is not implemented yet.`);if(this.kernelSize=Xr(t.kernelSize,e,"kernelSize"),this.strides=Xr(t.strides==null?1:t.strides,e,"strides"),this.padding=t.padding==null?"valid":t.padding,cn(this.padding),this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,at(this.dataFormat),this.activation=Ls(t.activation),this.useBias=t.useBias==null?!0:t.useBias,this.biasInitializer=qe(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.biasConstraint=dt(t.biasConstraint),this.biasRegularizer=Xe(t.biasRegularizer),this.activityRegularizer=Xe(t.activityRegularizer),this.dilationRate=Xr(t.dilationRate==null?1:t.dilationRate,e,"dilationRate"),this.rank===1&&Array.isArray(this.dilationRate)&&this.dilationRate.length!==1)throw new E(`dilationRate must be a number or an array of a single number for 1D convolution, but received ${JSON.stringify(this.dilationRate)}`);if(this.rank===2){if(typeof this.dilationRate=="number")this.dilationRate=[this.dilationRate,this.dilationRate];else if(this.dilationRate.length!==2)throw new E(`dilationRate must be a number or array of two numbers for 2D convolution, but received ${JSON.stringify(this.dilationRate)}`)}else if(this.rank===3){if(typeof this.dilationRate=="number")this.dilationRate=[this.dilationRate,this.dilationRate,this.dilationRate];else if(this.dilationRate.length!==3)throw new E(`dilationRate must be a number or array of three numbers for 3D convolution, but received ${JSON.stringify(this.dilationRate)}`)}}static verifyArgs(e){if(Vn("kernelSize"in e,"required key 'kernelSize' not in config"),typeof e.kernelSize!="number"&&!tx(e.kernelSize,"number",1,3))throw new E(`BaseConv expects config.kernelSize to be number or number[] with length 1, 2, or 3, but received ${JSON.stringify(e.kernelSize)}.`)}getConfig(){let e={kernelSize:this.kernelSize,strides:this.strides,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,activation:Ms(this.activation),useBias:this.useBias,biasInitializer:Ze(this.biasInitializer),biasRegularizer:Oe(this.biasRegularizer),activityRegularizer:Oe(this.activityRegularizer),biasConstraint:ht(this.biasConstraint)},t=super.getConfig();return Object.assign(e,t),e}},ia=class n extends mu{constructor(e,t){super(e,t),this.kernel=null,n.verifyArgs(t),this.filters=t.filters,bt(this.filters,"filters"),this.kernelInitializer=qe(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.kernelConstraint=dt(t.kernelConstraint),this.kernelRegularizer=Xe(t.kernelRegularizer)}build(e){e=Ne(e);let t=this.dataFormat==="channelsFirst"?1:e.length-1;if(e[t]==null)throw new E(`The channel dimension of the input should be defined. Found ${e[t]}`);let s=e[t],r=this.kernelSize.concat([s,this.filters]);this.kernel=this.addWeight("kernel",r,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[{ndim:this.rank+2,axes:{[t]:s}}],this.built=!0}call(e,t){return F(()=>{e=fe(e);let s,r=this.bias==null?null:this.bias.read(),a=Tw(this.activation.getClassName());if(a!=null&&this.rank===2)s=T0(e,this.kernel.read(),r,this.strides,this.padding,this.dataFormat,this.dilationRate,a);else{if(this.rank===1)s=AF(e,this.kernel.read(),r,this.strides[0],this.padding,this.dataFormat,this.dilationRate[0]);else if(this.rank===2)s=T0(e,this.kernel.read(),r,this.strides,this.padding,this.dataFormat,this.dilationRate);else if(this.rank===3)s=FF(e,this.kernel.read(),r,this.strides,this.padding,this.dataFormat,this.dilationRate);else throw new xe("convolutions greater than 3D are not implemented yet.");this.activation!=null&&(s=this.activation.apply(s))}return s})}computeOutputShape(e){e=Ne(e);let t=[],s=this.dataFormat==="channelsLast"?e.slice(1,e.length-1):e.slice(2);for(let a=0;a<s.length;++a){let i=Rn(s[a],this.kernelSize[a],this.padding,this.strides[a],typeof this.dilationRate=="number"?this.dilationRate:this.dilationRate[a]);t.push(i)}let r=[e[0]];return this.dataFormat==="channelsLast"?(r=r.concat(t),r.push(this.filters)):(r.push(this.filters),r=r.concat(t)),r}getConfig(){let e={filters:this.filters,kernelInitializer:Ze(this.kernelInitializer),kernelRegularizer:Oe(this.kernelRegularizer),kernelConstraint:ht(this.kernelConstraint)},t=super.getConfig();return Object.assign(e,t),e}static verifyArgs(e){if(!("filters"in e)||typeof e.filters!="number"||e.filters<1)throw new E(`Convolution layer expected config.filters to be a 'number' > 0 but got ${JSON.stringify(e.filters)}`)}},oi=class n extends ia{constructor(e){super(2,e),n.verifyArgs(e)}getConfig(){let e=super.getConfig();return delete e.rank,e}static verifyArgs(e){if(typeof e.kernelSize!="number"&&!tx(e.kernelSize,"number",1,2))throw new E(`Conv2D expects config.kernelSize to be number or number[] with length 1 or 2, but received ${JSON.stringify(e.kernelSize)}.`)}};oi.className="Conv2D";K(oi);var li=class n extends ia{constructor(e){super(3,e),n.verifyArgs(e)}getConfig(){let e=super.getConfig();return delete e.rank,e}static verifyArgs(e){if(typeof e.kernelSize!="number"&&!(Array.isArray(e.kernelSize)&&(e.kernelSize.length===1||e.kernelSize.length===3)))throw new E(`Conv3D expects config.kernelSize to be number or [number, number, number], but received ${JSON.stringify(e.kernelSize)}.`)}};li.className="Conv3D";K(li);var bu=class extends oi{constructor(e){if(super(e),this.inputSpec=[new tt({ndim:4})],this.padding!=="same"&&this.padding!=="valid")throw new E(`Conv2DTranspose currently supports only padding modes 'same' and 'valid', but received padding mode ${this.padding}`)}build(e){if(e=Ne(e),e.length!==4)throw new E("Input should have rank 4; Received input shape: "+JSON.stringify(e));let t=this.dataFormat==="channelsFirst"?1:e.length-1;if(e[t]==null)throw new E("The channel dimension of the inputs should be defined. Found `None`.");let s=e[t],r=this.kernelSize.concat([this.filters,s]);this.kernel=this.addWeight("kernel",r,"float32",this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[new tt({ndim:4,axes:{[t]:s}})],this.built=!0}call(e,t){return F(()=>{let s=fe(e);if(s.shape.length!==4)throw new E(`Conv2DTranspose.call() expects input tensor to be rank-4, but received a tensor of rank-${s.shape.length}`);let r=s.shape,a=r[0],i,o;this.dataFormat==="channelsFirst"?(i=2,o=3):(i=1,o=2);let l=r[i],u=r[o],c=this.kernelSize[0],h=this.kernelSize[1],d=this.strides[0],p=this.strides[1],f=Gn(l,d,c,this.padding),g=Gn(u,p,h,this.padding),b=[a,f,g,this.filters];this.dataFormat!=="channelsLast"&&(s=Se(s,[0,2,3,1]));let m=x1(s,this.kernel.read(),b,this.strides,this.padding);return this.dataFormat!=="channelsLast"&&(m=Se(m,[0,3,1,2])),this.bias!=null&&(m=Mn(m,this.bias.read(),this.dataFormat)),this.activation!=null&&(m=this.activation.apply(m)),m})}computeOutputShape(e){e=Ne(e);let t=e.slice(),s,r,a;this.dataFormat==="channelsFirst"?(s=1,r=2,a=3):(s=3,r=1,a=2);let i=this.kernelSize[0],o=this.kernelSize[1],l=this.strides[0],u=this.strides[1];return t[s]=this.filters,t[r]=Gn(t[r],l,i,this.padding),t[a]=Gn(t[a],u,o,this.padding),t}getConfig(){let e=super.getConfig();return delete e.dilationRate,e}};bu.className="Conv2DTranspose";K(bu);var xu=class extends li{constructor(e){if(super(e),this.inputSpec=[new tt({ndim:5})],this.padding!=="same"&&this.padding!=="valid")throw new E(`Conv3DTranspose currently supports only padding modes 'same' and 'valid', but received padding mode ${this.padding}`)}build(e){if(e=Ne(e),e.length!==5)throw new E("Input should have rank 5; Received input shape: "+JSON.stringify(e));let t=this.dataFormat==="channelsFirst"?1:e.length-1;if(e[t]==null)throw new E("The channel dimension of the inputs should be defined. Found `None`.");let s=e[t],r=this.kernelSize.concat([this.filters,s]);this.kernel=this.addWeight("kernel",r,"float32",this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[new tt({ndim:5,axes:{[t]:s}})],this.built=!0}call(e,t){return F(()=>{let s=fe(e);if(s.shape.length!==5)throw new E(`Conv3DTranspose.call() expects input tensor to be rank-4, but received a tensor of rank-${s.shape.length}`);let r=s.shape,a=r[0],i,o,l;this.dataFormat==="channelsFirst"?(l=2,i=3,o=4):(l=1,i=2,o=3);let u=r[l],c=r[i],h=r[o],d=this.kernelSize[0],p=this.kernelSize[1],f=this.kernelSize[2],g=this.strides[0],b=this.strides[1],m=this.strides[2],x=Gn(u,g,d,this.padding),y=Gn(c,b,p,this.padding),w=Gn(h,m,f,this.padding),v=[a,x,y,w,this.filters];this.dataFormat!=="channelsLast"&&(s=Se(s,[0,2,3,4,1]));let I=PS(s,this.kernel.read(),v,this.strides,this.padding);return this.dataFormat!=="channelsLast"&&(I=Se(I,[0,4,1,2,3])),this.bias!==null&&(I=Mn(I,this.bias.read(),this.dataFormat)),this.activation!==null&&(I=this.activation.apply(I)),I})}computeOutputShape(e){e=Ne(e);let t=e.slice(),s,r,a,i;this.dataFormat==="channelsFirst"?(s=1,r=2,a=3,i=4):(s=4,r=1,a=2,i=3);let o=this.kernelSize[0],l=this.kernelSize[1],u=this.kernelSize[2],c=this.strides[0],h=this.strides[1],d=this.strides[2];return t[s]=this.filters,t[r]=Gn(t[r],c,o,this.padding),t[a]=Gn(t[a],h,l,this.padding),t[i]=Gn(t[i],d,u,this.padding),t}getConfig(){let e=super.getConfig();return delete e.dilationRate,e}};xu.className="Conv3DTranspose";K(xu);var yu=class extends ia{constructor(e,t){if(super(e,t),this.DEFAULT_DEPTHWISE_INITIALIZER="glorotUniform",this.DEFAULT_POINTWISE_INITIALIZER="glorotUniform",this.depthwiseKernel=null,this.pointwiseKernel=null,t.filters==null)throw new E("The `filters` configuration field is required by SeparableConv, but is unspecified.");if(t.kernelInitializer!=null||t.kernelRegularizer!=null||t.kernelConstraint!=null)throw new E("Fields kernelInitializer, kernelRegularizer and kernelConstraint are invalid for SeparableConv2D. Use depthwiseInitializer, depthwiseRegularizer, depthwiseConstraint, pointwiseInitializer, pointwiseRegularizer and pointwiseConstraint instead.");if(t.padding!=null&&t.padding!=="same"&&t.padding!=="valid")throw new E(`SeparableConv${this.rank}D supports only padding modes: 'same' and 'valid', but received ${JSON.stringify(t.padding)}`);this.depthMultiplier=t.depthMultiplier==null?1:t.depthMultiplier,this.depthwiseInitializer=qe(t.depthwiseInitializer||this.DEFAULT_DEPTHWISE_INITIALIZER),this.depthwiseRegularizer=Xe(t.depthwiseRegularizer),this.depthwiseConstraint=dt(t.depthwiseConstraint),this.pointwiseInitializer=qe(t.depthwiseInitializer||this.DEFAULT_POINTWISE_INITIALIZER),this.pointwiseRegularizer=Xe(t.pointwiseRegularizer),this.pointwiseConstraint=dt(t.pointwiseConstraint)}build(e){if(e=Ne(e),e.length<this.rank+2)throw new E(`Inputs to SeparableConv${this.rank}D should have rank ${this.rank+2}, but received input shape: ${JSON.stringify(e)}`);let t=this.dataFormat==="channelsFirst"?1:e.length-1;if(e[t]==null||e[t]<0)throw new E(`The channel dimension of the inputs should be defined, but found ${JSON.stringify(e[t])}`);let s=e[t],r=this.kernelSize.concat([s,this.depthMultiplier]),a=[];for(let o=0;o<this.rank;++o)a.push(1);a.push(s*this.depthMultiplier,this.filters);let i=!0;this.depthwiseKernel=this.addWeight("depthwise_kernel",r,"float32",this.depthwiseInitializer,this.depthwiseRegularizer,i,this.depthwiseConstraint),this.pointwiseKernel=this.addWeight("pointwise_kernel",a,"float32",this.pointwiseInitializer,this.pointwiseRegularizer,i,this.pointwiseConstraint),this.useBias?this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,i,this.biasConstraint):this.bias=null,this.inputSpec=[new tt({ndim:this.rank+2,axes:{[t]:s}})],this.built=!0}call(e,t){return F(()=>{e=fe(e);let s;if(this.rank===1)throw new xe("1D separable convolution is not implemented yet.");return this.rank===2&&(this.dataFormat==="channelsFirst"&&(e=Se(e,[0,2,3,1])),s=O1(e,this.depthwiseKernel.read(),this.pointwiseKernel.read(),this.strides,this.padding,this.dilationRate,"NHWC")),this.useBias&&(s=Mn(s,this.bias.read(),this.dataFormat)),this.activation!=null&&(s=this.activation.apply(s)),this.dataFormat==="channelsFirst"&&(s=Se(s,[0,3,1,2])),s})}getConfig(){let e=super.getConfig();return delete e.rank,delete e.kernelInitializer,delete e.kernelRegularizer,delete e.kernelConstraint,e.depthwiseInitializer=Ze(this.depthwiseInitializer),e.pointwiseInitializer=Ze(this.pointwiseInitializer),e.depthwiseRegularizer=Oe(this.depthwiseRegularizer),e.pointwiseRegularizer=Oe(this.pointwiseRegularizer),e.depthwiseConstraint=ht(this.depthwiseConstraint),e.pointwiseConstraint=ht(this.pointwiseConstraint),e}};yu.className="SeparableConv";var wu=class extends yu{constructor(e){super(2,e)}};wu.className="SeparableConv2D";K(wu);var vu=class n extends ia{constructor(e){super(1,e),n.verifyArgs(e),this.inputSpec=[{ndim:3}]}getConfig(){let e=super.getConfig();return delete e.rank,delete e.dataFormat,e}static verifyArgs(e){if(typeof e.kernelSize!="number"&&!tx(e.kernelSize,"number",1,1))throw new E(`Conv1D expects config.kernelSize to be number or number[] with length 1, but received ${JSON.stringify(e.kernelSize)}.`)}};vu.className="Conv1D";K(vu);var ku=class extends ye{constructor(e){super(e),typeof e.cropping=="number"?this.cropping=[[e.cropping,e.cropping],[e.cropping,e.cropping]]:typeof e.cropping[0]=="number"?this.cropping=[[e.cropping[0],e.cropping[0]],[e.cropping[1],e.cropping[1]]]:this.cropping=e.cropping,this.dataFormat=e.dataFormat===void 0?"channelsLast":e.dataFormat,this.inputSpec=[{ndim:4}]}computeOutputShape(e){return this.dataFormat==="channelsFirst"?[e[0],e[1],e[2]-this.cropping[0][0]-this.cropping[0][1],e[3]-this.cropping[1][0]-this.cropping[1][1]]:[e[0],e[1]-this.cropping[0][0]-this.cropping[0][1],e[2]-this.cropping[1][0]-this.cropping[1][1],e[3]]}call(e,t){return F(()=>{if(e=fe(e),this.dataFormat==="channelsLast"){let s=Go(e,this.cropping[0][0],e.shape[1]-this.cropping[0][0]-this.cropping[0][1],2);return Go(s,this.cropping[1][0],e.shape[2]-this.cropping[1][1]-this.cropping[1][0],3)}else{let s=Go(e,this.cropping[0][0],e.shape[2]-this.cropping[0][0]-this.cropping[0][1],3);return Go(s,this.cropping[1][0],e.shape[3]-this.cropping[1][1]-this.cropping[1][0],4)}})}getConfig(){let e={cropping:this.cropping,dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}};ku.className="Cropping2D";K(ku);var Iu=class extends ye{constructor(e){super(e),this.DEFAULT_SIZE=[2,2],this.inputSpec=[{ndim:4}],this.size=e.size==null?this.DEFAULT_SIZE:e.size,this.dataFormat=e.dataFormat==null?"channelsLast":e.dataFormat,at(this.dataFormat),this.interpolation=e.interpolation==null?"nearest":e.interpolation,pA(this.interpolation)}computeOutputShape(e){if(this.dataFormat==="channelsFirst"){let t=e[2]==null?null:this.size[0]*e[2],s=e[3]==null?null:this.size[1]*e[3];return[e[0],e[1],t,s]}else{let t=e[1]==null?null:this.size[0]*e[1],s=e[2]==null?null:this.size[1]*e[2];return[e[0],t,s,e[3]]}}call(e,t){return F(()=>{let s=fe(e),r=s.shape;if(this.dataFormat==="channelsFirst"){s=Se(s,[0,2,3,1]);let a=this.size[0]*r[2],i=this.size[1]*r[3],o=this.interpolation==="nearest"?as.resizeNearestNeighbor(s,[a,i]):as.resizeBilinear(s,[a,i]);return Se(o,[0,3,1,2])}else{let a=this.size[0]*r[1],i=this.size[1]*r[2];return this.interpolation==="nearest"?as.resizeNearestNeighbor(s,[a,i]):as.resizeBilinear(s,[a,i])}})}getConfig(){let e={size:this.size,dataFormat:this.dataFormat,interpolation:this.interpolation},t=super.getConfig();return Object.assign(e,t),e}};Iu.className="UpSampling2D";K(Iu);function DF(n,e,t=[1,1],s="valid",r,a){return F(()=>{r==null&&(r=Dn()),at(r);let i=lx(n,r);if(n.rank!==4)throw new E(`Input for depthwiseConv2d is required to be 4-D, but is instead ${n.rank}-D`);if(e.rank!==4)throw new E(`depthwiseKernel is required to be 4-D, but is instead ${e.rank}-D`);return i=eb(i,e,t,s==="same"?"same":"valid","NHWC",a),r==="channelsFirst"&&(i=Se(i,[0,3,1,2])),i})}var Su=class extends mu{constructor(e){super(2,e),this.depthwiseKernel=null,this.depthMultiplier=e.depthMultiplier==null?1:e.depthMultiplier,this.depthwiseInitializer=qe(e.depthwiseInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.depthwiseConstraint=dt(e.depthwiseConstraint),this.depthwiseRegularizer=Xe(e.depthwiseRegularizer)}build(e){if(e=Ne(e),e.length<4)throw new E(`Inputs to DepthwiseConv2D should have rank 4. Received input shape: ${JSON.stringify(e)}.`);let t=this.dataFormat==="channelsFirst"?1:3;if(e[t]==null||e[t]<0)throw new E(`The channel dimension of the inputs to DepthwiseConv2D should be defined, but is not (${e[t]}).`);let s=e[t],r=[this.kernelSize[0],this.kernelSize[1],s,this.depthMultiplier];this.depthwiseKernel=this.addWeight("depthwise_kernel",r,null,this.depthwiseInitializer,this.depthwiseRegularizer,!0,this.depthwiseConstraint),this.useBias?this.bias=this.addWeight("bias",[s*this.depthMultiplier],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(e,t){return F(()=>{e=fe(e);let s=DF(e,this.depthwiseKernel.read(),this.strides,this.padding,this.dataFormat,null);return this.useBias&&(s=Mn(s,this.bias.read(),this.dataFormat)),this.activation!=null&&(s=this.activation.apply(s)),s})}computeOutputShape(e){e=Ne(e);let t=this.dataFormat==="channelsFirst"?e[2]:e[1],s=this.dataFormat==="channelsFirst"?e[3]:e[2],r=this.dataFormat==="channelsFirst"?e[1]*this.depthMultiplier:e[3]*this.depthMultiplier,a=Rn(t,this.kernelSize[0],this.padding,this.strides[0]),i=Rn(s,this.kernelSize[1],this.padding,this.strides[1]);return this.dataFormat==="channelsFirst"?[e[0],r,a,i]:[e[0],a,i,r]}getConfig(){let e=super.getConfig();return e.depthMultiplier=this.depthMultiplier,e.depthwiseInitializer=Ze(this.depthwiseInitializer),e.depthwiseRegularizer=Oe(this.depthwiseRegularizer),e.depthwiseConstraint=ht(this.depthwiseRegularizer),e}};Su.className="DepthwiseConv2D";K(Su);function Jw(n,e,t,s){if(Array.isArray(n)){if(e!=null||t!=null)throw new E("When inputs is an array, neither initialState or constants should be provided");s!=null&&(t=n.slice(n.length-s,n.length),n=n.slice(0,n.length-s)),n.length>1&&(e=n.slice(1,n.length)),n=n[0]}function r(a){return a==null||Array.isArray(a)?a:[a]}return e=r(e),t=r(t),{inputs:n,initialState:e,constants:t}}function ev(n,e,t,s=!1,r,a,i=!1,o=!1){return F(()=>{let l=e.shape.length;if(l<3)throw new E(`Input should be at least 3D, but is ${l}D.`);let u=[1,0].concat(Fn(2,l));if(e=Se(e,u),a!=null)throw new xe("The rnn() functoin of the deeplearn.js backend does not support constants yet.");i&&console.warn("Backend rnn(): the unroll = true option is not applicable to the imperative deeplearn.js backend."),r!=null&&(r=re(re(r,"bool"),"float32"),r.rank===l-1&&(r=Lt(r,-1)),r=Se(r,u)),s&&(e=mr(e,0),r!=null&&(r=mr(r,0)));let c=[],h,d=t,p=e.shape[0],f=br(e),g;r!=null&&(g=br(r));for(let m=0;m<p;++m){let x=f[m],y=F(()=>n(x,d));if(r==null)h=y[0],d=y[1];else{let w=F(()=>{let v=g[m],I=pe(yn(v),v),S=X(A(y[0],v),A(d[0],I)),C=d.map(($,T)=>X(A(y[1][T],v),A($,I)));return{output:S,newStates:C}});h=w.output,d=w.newStates}o&&c.push(h)}let b;return o&&(b=An(c,1)),[h,b,d]})}var zs=class n extends ye{constructor(e){super(e);let t;if(e.cell==null)throw new E("cell property is missing for the constructor of RNN.");if(Array.isArray(e.cell)?t=new hi({cells:e.cell}):t=e.cell,t.stateSize==null)throw new E("The RNN cell should have an attribute `stateSize` (tuple of integers, one integer per RNN state).");this.cell=t,this.returnSequences=e.returnSequences==null?!1:e.returnSequences,this.returnState=e.returnState==null?!1:e.returnState,this.goBackwards=e.goBackwards==null?!1:e.goBackwards,this._stateful=e.stateful==null?!1:e.stateful,this.unroll=e.unroll==null?!1:e.unroll,this.supportsMasking=!0,this.inputSpec=[new tt({ndim:3})],this.stateSpec=null,this.states_=null,this.numConstants=null,this.keptStates=[]}getStates(){if(this.states_==null){let e=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1;return Fn(0,e).map(t=>null)}else return this.states_}setStates(e){this.states_=e}computeOutputShape(e){Up(e)&&(e=e[0]),e=e;let t=this.cell.stateSize;Array.isArray(t)||(t=[t]);let s=t[0],r;if(this.returnSequences?r=[e[0],e[1],s]:r=[e[0],s],this.returnState){let a=[];for(let i of t)a.push([e[0],i]);return[r].concat(a)}else return r}computeMask(e,t){return F(()=>{Array.isArray(t)&&(t=t[0]);let s=this.returnSequences?t:null;if(this.returnState){let r=this.states.map(a=>null);return[s].concat(r)}else return s})}get states(){if(this.states_==null){let e=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1,t=[];for(let s=0;s<e;++s)t.push(null);return t}else return this.states_}set states(e){this.states_=e}build(e){if(this.numConstants!=null)throw new xe("Constants support is not implemented in RNN yet.");Up(e)&&(e=e[0]),e=e;let t=this.stateful?e[0]:null,s=e.slice(2);this.inputSpec[0]=new tt({shape:[t,null,...s]});let r=[e[0]].concat(e.slice(2));this.cell.build(r);let a;if(Array.isArray(this.cell.stateSize)?a=this.cell.stateSize:a=[this.cell.stateSize],this.stateSpec!=null){if(!Ae(this.stateSpec.map(i=>i.shape[i.shape.length-1]),a))throw new E(`An initialState was passed that is not compatible with cell.stateSize. Received stateSpec=${this.stateSpec}; However cell.stateSize is ${this.cell.stateSize}`)}else this.stateSpec=a.map(i=>new tt({shape:[null,i]}));this.stateful&&this.resetStates()}resetStates(e,t=!1){F(()=>{if(!this.stateful)throw new Un("Cannot call resetStates() on an RNN Layer that is not stateful.");let s=this.inputSpec[0].shape[0];if(s==null)throw new E("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(this.states_==null)Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(r=>mt([s,r])):this.states_=[mt([s,this.cell.stateSize])];else if(e==null)we(this.states_),this.keptStates!=null&&(we(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(r=>mt([s,r])):this.states_[0]=mt([s,this.cell.stateSize]);else{if(Array.isArray(e)||(e=[e]),e.length!==this.states_.length)throw new E(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${e.length} state value(s). Input received: ${e}`);t===!0?this.keptStates.push(this.states_.slice()):we(this.states_);for(let r=0;r<this.states_.length;++r){let a=e[r],i=Array.isArray(this.cell.stateSize)?this.cell.stateSize[r]:this.cell.stateSize,o=[s,i];if(!Ae(a.shape,o))throw new E(`State ${r} is incompatible with layer ${this.name}: expected shape=${o}, received shape=${a.shape}`);this.states_[r]=a}}this.states_=this.states_.map(r=>sn(r.clone()))})}apply(e,t){let s=t==null?null:t.initialState,r=t==null?null:t.constants;t==null&&(t={});let a=Jw(e,s,r,this.numConstants);e=a.inputs,s=a.initialState,r=a.constants;let i=[],o=[];if(s!=null){t.initialState=s,i=i.concat(s),this.stateSpec=[];for(let l of s)this.stateSpec.push(new tt({shape:l.shape}));o=o.concat(this.stateSpec)}if(r!=null&&(t.constants=r,i=i.concat(r),this.numConstants=r.length),i[0]instanceof wn){let l=[e].concat(i),u=this.inputSpec.concat(o),c=this.inputSpec;this.inputSpec=u;let h=super.apply(l,t);return this.inputSpec=c,h}else return super.apply(e,t)}call(e,t){return F(()=>{let s=t==null?null:t.mask,r=t==null?null:t.training,a=t==null?null:t.initialState;e=fe(e),a==null&&(this.stateful?a=this.states_:a=this.getInitialState(e));let i=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1;if(a.length!==i)throw new E(`RNN Layer has ${i} state(s) but was passed ${a.length} initial state(s).`);this.unroll&&console.warn("Ignoring unroll = true for RNN layer, due to imperative backend.");let o={training:r},l=ev((p,f)=>{let g=this.cell.call([p].concat(f),o);return[g[0],g.slice(1)]},e,a,this.goBackwards,s,null,this.unroll,this.returnSequences),u=l[0],c=l[1],h=l[2];this.stateful&&this.resetStates(h,r);let d=this.returnSequences?c:u;return this.returnState?[d].concat(h):d})}getInitialState(e){return F(()=>{let t=mt(e.shape);return t=ue(t,[1,2]),t=Eo(t),Array.isArray(this.cell.stateSize)?this.cell.stateSize.map(s=>s>1?Bp(t,[1,s]):t):this.cell.stateSize>1?[Bp(t,[1,this.cell.stateSize])]:[t]})}get trainableWeights(){return this.trainable?this.cell.trainableWeights:[]}get nonTrainableWeights(){return this.trainable?this.cell.nonTrainableWeights:this.cell.weights}setFastWeightInitDuringBuild(e){super.setFastWeightInitDuringBuild(e),this.cell!=null&&this.cell.setFastWeightInitDuringBuild(e)}getConfig(){let e=super.getConfig(),t={returnSequences:this.returnSequences,returnState:this.returnState,goBackwards:this.goBackwards,stateful:this.stateful,unroll:this.unroll};this.numConstants!=null&&(t.numConstants=this.numConstants);let s=this.cell.getConfig();return this.getClassName()===n.className&&(t.cell={className:this.cell.getClassName(),config:s}),Object.assign(Object.assign(Object.assign({},s),e),t)}static fromConfig(e,t,s={}){let r=t.cell,a=is(r,s);return new e(Object.assign(t,{cell:a}))}};zs.className="RNN";K(zs);var oa=class extends ye{},ui=class extends oa{constructor(e){super(e),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",this.units=e.units,bt(this.units,"units"),this.activation=Ls(e.activation==null?this.DEFAULT_ACTIVATION:e.activation),this.useBias=e.useBias==null?!0:e.useBias,this.kernelInitializer=qe(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=qe(e.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=qe(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelRegularizer=Xe(e.kernelRegularizer),this.recurrentRegularizer=Xe(e.recurrentRegularizer),this.biasRegularizer=Xe(e.biasRegularizer),this.kernelConstraint=dt(e.kernelConstraint),this.recurrentConstraint=dt(e.recurrentConstraint),this.biasConstraint=dt(e.biasConstraint),this.dropout=ra([1,Os([0,e.dropout==null?0:e.dropout])]),this.recurrentDropout=ra([1,Os([0,e.recurrentDropout==null?0:e.recurrentDropout])]),this.dropoutFunc=e.dropoutFunc,this.stateSize=this.units,this.dropoutMask=null,this.recurrentDropoutMask=null}build(e){e=Ne(e),this.kernel=this.addWeight("kernel",[e[e.length-1],this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias?this.bias=this.addWeight("bias",[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(e,t){return F(()=>{if(e=e,e.length!==2)throw new E(`SimpleRNNCell expects 2 input Tensors, got ${e.length}.`);let s=e[1];e=e[0];let r=t.training==null?!1:t.training;0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=Ps({ones:()=>yn(e),rate:this.dropout,training:r,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=Ps({ones:()=>yn(s),rate:this.recurrentDropout,training:r,dropoutFunc:this.dropoutFunc}));let a,i=this.dropoutMask,o=this.recurrentDropoutMask;i!=null?a=qn(A(e,i),this.kernel.read()):a=qn(e,this.kernel.read()),this.bias!=null&&(a=Mn(a,this.bias.read())),o!=null&&(s=A(s,o));let l=X(a,qn(s,this.recurrentKernel.read()));return this.activation!=null&&(l=this.activation.apply(l)),[l,l]})}getConfig(){let e=super.getConfig(),t={units:this.units,activation:Ms(this.activation),useBias:this.useBias,kernelInitializer:Ze(this.kernelInitializer),recurrentInitializer:Ze(this.recurrentInitializer),biasInitializer:Ze(this.biasInitializer),kernelRegularizer:Oe(this.kernelRegularizer),recurrentRegularizer:Oe(this.recurrentRegularizer),biasRegularizer:Oe(this.biasRegularizer),activityRegularizer:Oe(this.activityRegularizer),kernelConstraint:ht(this.kernelConstraint),recurrentConstraint:ht(this.recurrentConstraint),biasConstraint:ht(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout};return Object.assign(Object.assign({},e),t)}};ui.className="SimpleRNNCell";K(ui);var Cu=class extends zs{constructor(e){e.cell=new ui(e),super(e)}call(e,t){return F(()=>{this.cell.dropoutMask!=null&&(we(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(we(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let s=t==null?null:t.mask,r=t==null?null:t.training,a=t==null?null:t.initialState;return super.call(e,{mask:s,training:r,initialState:a})})}static fromConfig(e,t){return new e(t)}};Cu.className="SimpleRNN";K(Cu);var ci=class extends oa{constructor(e){if(super(e),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_RECURRENT_ACTIVATION="hardSigmoid",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",e.resetAfter)throw new E("GRUCell does not support reset_after parameter set to true.");this.units=e.units,bt(this.units,"units"),this.activation=Ls(e.activation===void 0?this.DEFAULT_ACTIVATION:e.activation),this.recurrentActivation=Ls(e.recurrentActivation===void 0?this.DEFAULT_RECURRENT_ACTIVATION:e.recurrentActivation),this.useBias=e.useBias==null?!0:e.useBias,this.kernelInitializer=qe(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=qe(e.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=qe(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelRegularizer=Xe(e.kernelRegularizer),this.recurrentRegularizer=Xe(e.recurrentRegularizer),this.biasRegularizer=Xe(e.biasRegularizer),this.kernelConstraint=dt(e.kernelConstraint),this.recurrentConstraint=dt(e.recurrentConstraint),this.biasConstraint=dt(e.biasConstraint),this.dropout=ra([1,Os([0,e.dropout==null?0:e.dropout])]),this.recurrentDropout=ra([1,Os([0,e.recurrentDropout==null?0:e.recurrentDropout])]),this.dropoutFunc=e.dropoutFunc,this.implementation=e.implementation,this.stateSize=this.units,this.dropoutMask=null,this.recurrentDropoutMask=null}build(e){e=Ne(e);let t=e[e.length-1];this.kernel=this.addWeight("kernel",[t,this.units*3],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units*3],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias?this.bias=this.addWeight("bias",[this.units*3],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(e,t){return F(()=>{if(e=e,e.length!==2)throw new E(`GRUCell expects 2 input Tensors (inputs, h, c), got ${e.length}.`);let s=t.training==null?!1:t.training,r=e[1];e=e[0],0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=Ps({ones:()=>yn(e),rate:this.dropout,training:s,count:3,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=Ps({ones:()=>yn(r),rate:this.recurrentDropout,training:s,count:3,dropoutFunc:this.dropoutFunc}));let a=this.dropoutMask,i=this.recurrentDropoutMask,o,l,u;0<this.dropout&&this.dropout<1&&(e=A(e,a[0]));let c=qn(e,this.kernel.read());this.useBias&&(c=Mn(c,this.bias.read())),0<this.recurrentDropout&&this.recurrentDropout<1&&(r=A(r,i[0]));let h=this.recurrentKernel.read(),[d,p]=rn(h,[2*this.units,this.units],h.rank-1),f=qn(r,d),[g,b,m]=rn(c,3,c.rank-1),[x,y]=rn(f,2,f.rank-1);o=this.recurrentActivation.apply(X(g,x)),l=this.recurrentActivation.apply(X(b,y));let w=qn(A(l,r),p);u=this.activation.apply(X(m,w));let v=X(A(o,r),A(X(1,nt(o)),u));return[v,v]})}getConfig(){let e=super.getConfig(),t={units:this.units,activation:Ms(this.activation),recurrentActivation:Ms(this.recurrentActivation),useBias:this.useBias,kernelInitializer:Ze(this.kernelInitializer),recurrentInitializer:Ze(this.recurrentInitializer),biasInitializer:Ze(this.biasInitializer),kernelRegularizer:Oe(this.kernelRegularizer),recurrentRegularizer:Oe(this.recurrentRegularizer),biasRegularizer:Oe(this.biasRegularizer),activityRegularizer:Oe(this.activityRegularizer),kernelConstraint:ht(this.kernelConstraint),recurrentConstraint:ht(this.recurrentConstraint),biasConstraint:ht(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout,implementation:this.implementation,resetAfter:!1};return Object.assign(Object.assign({},e),t)}};ci.className="GRUCell";K(ci);var $u=class extends zs{constructor(e){e.implementation===0&&console.warn("`implementation=0` has been deprecated, and now defaults to `implementation=1`. Please update your layer call."),e.cell=new ci(e),super(e)}call(e,t){return F(()=>{this.cell.dropoutMask!=null&&(we(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(we(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let s=t==null?null:t.mask,r=t==null?null:t.training,a=t==null?null:t.initialState;return super.call(e,{mask:s,training:r,initialState:a})})}static fromConfig(e,t){return t.implmentation===0&&(t.implementation=1),new e(t)}};$u.className="GRU";K($u);var la=class extends oa{constructor(e){super(e),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_RECURRENT_ACTIVATION="hardSigmoid",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",this.units=e.units,bt(this.units,"units"),this.activation=Ls(e.activation===void 0?this.DEFAULT_ACTIVATION:e.activation),this.recurrentActivation=Ls(e.recurrentActivation===void 0?this.DEFAULT_RECURRENT_ACTIVATION:e.recurrentActivation),this.useBias=e.useBias==null?!0:e.useBias,this.kernelInitializer=qe(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=qe(e.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=qe(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.unitForgetBias=e.unitForgetBias,this.kernelRegularizer=Xe(e.kernelRegularizer),this.recurrentRegularizer=Xe(e.recurrentRegularizer),this.biasRegularizer=Xe(e.biasRegularizer),this.kernelConstraint=dt(e.kernelConstraint),this.recurrentConstraint=dt(e.recurrentConstraint),this.biasConstraint=dt(e.biasConstraint),this.dropout=ra([1,Os([0,e.dropout==null?0:e.dropout])]),this.recurrentDropout=ra([1,Os([0,e.recurrentDropout==null?0:e.recurrentDropout])]),this.dropoutFunc=e.dropoutFunc,this.implementation=e.implementation,this.stateSize=[this.units,this.units],this.dropoutMask=null,this.recurrentDropoutMask=null}build(e){var t;e=Ne(e);let s=e[e.length-1];this.kernel=this.addWeight("kernel",[s,this.units*4],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units*4],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint);let r;if(this.useBias){if(this.unitForgetBias){let a=this.biasInitializer,i=this.units;r=new(t=class extends Zt{apply(o,l){let u=a.apply([i]),c=new Ja().apply([i]),h=a.apply([i*2]);return h0(h0(u,c),h)}},t.className="CustomInit",t)}else r=this.biasInitializer;this.bias=this.addWeight("bias",[this.units*4],null,r,this.biasRegularizer,!0,this.biasConstraint)}else this.bias=null;this.built=!0}call(e,t){return F(()=>{let s=t.training==null?!1:t.training;if(e=e,e.length!==3)throw new E(`LSTMCell expects 3 input Tensors (inputs, h, c), got ${e.length}.`);let r=e[1],a=e[2];e=e[0],0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=Ps({ones:()=>yn(e),rate:this.dropout,training:s,count:4,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=Ps({ones:()=>yn(r),rate:this.recurrentDropout,training:s,count:4,dropoutFunc:this.dropoutFunc}));let i=this.dropoutMask,o=this.recurrentDropoutMask,l,u,c,h;0<this.dropout&&this.dropout<1&&(e=A(e,i[0]));let d=qn(e,this.kernel.read());0<this.recurrentDropout&&this.recurrentDropout<1&&(r=A(r,o[0])),d=X(d,qn(r,this.recurrentKernel.read())),this.useBias&&(d=Mn(d,this.bias.read()));let[p,f,g,b]=rn(d,4,d.rank-1);l=this.recurrentActivation.apply(p),u=this.recurrentActivation.apply(f),c=X(A(u,a),A(l,this.activation.apply(g))),h=this.recurrentActivation.apply(b);let m=A(h,this.activation.apply(c));return[m,m,c]})}getConfig(){let e=super.getConfig(),t={units:this.units,activation:Ms(this.activation),recurrentActivation:Ms(this.recurrentActivation),useBias:this.useBias,kernelInitializer:Ze(this.kernelInitializer),recurrentInitializer:Ze(this.recurrentInitializer),biasInitializer:Ze(this.biasInitializer),unitForgetBias:this.unitForgetBias,kernelRegularizer:Oe(this.kernelRegularizer),recurrentRegularizer:Oe(this.recurrentRegularizer),biasRegularizer:Oe(this.biasRegularizer),activityRegularizer:Oe(this.activityRegularizer),kernelConstraint:ht(this.kernelConstraint),recurrentConstraint:ht(this.recurrentConstraint),biasConstraint:ht(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout,implementation:this.implementation};return Object.assign(Object.assign({},e),t)}};la.className="LSTMCell";K(la);var Nu=class extends zs{constructor(e){e.implementation===0&&console.warn("`implementation=0` has been deprecated, and now defaults to `implementation=1`. Please update your layer call."),e.cell=new la(e),super(e)}call(e,t){return F(()=>{this.cell.dropoutMask!=null&&(we(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(we(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let s=t==null?null:t.mask,r=t==null?null:t.training,a=t==null?null:t.initialState;return super.call(e,{mask:s,training:r,initialState:a})})}static fromConfig(e,t){return t.implmentation===0&&(t.implementation=1),new e(t)}};Nu.className="LSTM";K(Nu);var hi=class extends oa{constructor(e){super(e),this.cells=e.cells}get stateSize(){let e=[];for(let t of this.cells.slice().reverse())Array.isArray(t.stateSize)?e.push(...t.stateSize):e.push(t.stateSize);return e}call(e,t){return F(()=>{e=e;let s=e.slice(1),r=[];for(let o of this.cells.slice().reverse())Array.isArray(o.stateSize)?r.push(s.splice(0,o.stateSize.length)):r.push(s.splice(0,1));r.reverse();let a=[],i;for(let o=0;o<this.cells.length;++o){let l=this.cells[o];s=r[o],o===0?i=[e[0]].concat(s):i=[i[0]].concat(s),i=l.call(i,t),a.push(i.slice(1))}s=[];for(let o of a.slice().reverse())s.push(...o);return[i[0]].concat(s)})}build(e){Up(e)&&(e=e[0]),e=e;let t;this.cells.forEach((s,r)=>{lr(`RNNCell_${r}`,()=>{s.build(e),Array.isArray(s.stateSize)?t=s.stateSize[0]:t=s.stateSize,e=[e[0],t]})}),this.built=!0}getConfig(){let e=super.getConfig(),t=r=>({className:r.getClassName(),config:r.getConfig()}),s={cells:this.cells.map(t)};return Object.assign(Object.assign({},e),s)}static fromConfig(e,t,s={}){let r=[];for(let a of t.cells)r.push(is(a,s));return new e({cells:r})}get trainableWeights(){if(!this.trainable)return[];let e=[];for(let t of this.cells)e.push(...t.trainableWeights);return e}get nonTrainableWeights(){let e=[];for(let t of this.cells)e.push(...t.nonTrainableWeights);if(!this.trainable){let t=[];for(let s of this.cells)t.push(...s.trainableWeights);return t.concat(e)}return e}getWeights(){let e=[];for(let t of this.cells)e.push(...t.weights);return Gp(e)}setWeights(e){let t=[];for(let s of this.cells){let r=s.weights.length,a=e.splice(r);for(let i=0;i<s.weights.length;++i)t.push([s.weights[i],a[i]])}sx(t)}};hi.className="StackedRNNCells";K(hi);function Ps(n){let{ones:e,rate:t,training:s=!1,count:r=1,dropoutFunc:a}=n,i=()=>a!=null?a(e(),t):Ow(e(),t),o=()=>Ao(i,e,s);return!r||r<=1?sn(o().clone()):Array(r).fill(void 0).map(o).map(l=>sn(l.clone()))}var _F=function(n,e){var t={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&e.indexOf(s)<0&&(t[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,s=Object.getOwnPropertySymbols(n);r<s.length;r++)e.indexOf(s[r])<0&&Object.prototype.propertyIsEnumerable.call(n,s[r])&&(t[s[r]]=n[s[r]]);return t},Tu=class extends zs{constructor(e){if(e.unroll)throw new xe("Unrolling is not possible with convolutional RNNs.");if(Array.isArray(e.cell))throw new xe("It is not possible at the moment to stack convolutional cells.");super(e),this.inputSpec=[new tt({ndim:5})]}call(e,t){return F(()=>{if(this.cell.dropoutMask!=null&&(we(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(we(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null),t&&t.constants)throw new E("ConvRNN2D cell does not support constants");let s=t==null?null:t.mask,r=t==null?null:t.training,a=t==null?null:t.initialState;return super.call(e,{mask:s,training:r,initialState:a})})}computeOutputShape(e){let t=this.computeSingleOutputShape(e);return this.returnSequences||(t=[t[0],...t.slice(2)]),this.returnState&&(t=[t,...Array(2).fill([e[0],...t.slice(-3)])]),t}getInitialState(e){return F(()=>{let{stateSize:t}=this.cell,s=e.shape,r=this.computeSingleOutputShape(s),a=[r[0],...r.slice(2)],i=mt(a);return Array.isArray(t)?Array(t.length).fill(i):[i]})}resetStates(e,t=!1){F(()=>{if(!this.stateful)throw new Un("Cannot call resetStates() on an RNN Layer that is not stateful.");let s=this.inputSpec[0].shape,r=this.computeSingleOutputShape(s),a=[r[0],...r.slice(2)];if(s[0]==null)throw new E("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(this.getStates()==null)Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>mt(a)):this.states_=[mt(a)];else if(e==null)we(this.states_),this.keptStates!=null&&(we(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>mt(a)):this.states_[0]=mt(a);else{if(Array.isArray(e)||(e=[e]),e.length!==this.states_.length)throw new E(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${e.length} state value(s). Input received: ${e}`);t?this.keptStates.push(this.states_.slice()):we(this.states_);for(let i=0;i<this.states_.length;++i){let o=e[i],l=a;if(!Ae(o.shape,l))throw new E(`State ${i} is incompatible with layer ${this.name}: expected shape=${l}, received shape=${o.shape}`);this.states_[i]=o}}this.states_=this.states_.map(i=>sn(i.clone()))})}computeSingleOutputShape(e){let{dataFormat:t,filters:s,kernelSize:r,padding:a,strides:i,dilationRate:o}=this.cell,l=t==="channelsFirst",u=e[l?3:2],c=e[l?4:3],h=Rn(u,r[0],a,i[0],o[0]),d=Rn(c,r[1],a,i[1],o[1]);return[...e.slice(0,2),...l?[s,h,d]:[h,d,s]]}};Tu.className="ConvRNN2D";var di=class extends la{constructor(e){let{filters:t,kernelSize:s,strides:r,padding:a,dataFormat:i,dilationRate:o}=e;super(Object.assign(Object.assign({},e),{units:t})),this.filters=t,bt(this.filters,"filters"),this.kernelSize=Xr(s,2,"kernelSize"),this.kernelSize.forEach(l=>bt(l,"kernelSize")),this.strides=Xr(r||1,2,"strides"),this.strides.forEach(l=>bt(l,"strides")),this.padding=a||"valid",cn(this.padding),this.dataFormat=i||"channelsLast",at(this.dataFormat),this.dilationRate=Xr(o||1,2,"dilationRate"),this.dilationRate.forEach(l=>bt(l,"dilationRate"))}build(e){var t;e=Ne(e);let s=this.dataFormat==="channelsFirst"?1:e.length-1;if(e[s]==null)throw new E(`The channel dimension of the input should be defined. Found ${e[s]}`);let r=e[s],a=4,i=this.kernelSize.concat([r,this.filters*a]);this.kernel=this.addWeight("kernel",i,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint);let o=this.kernelSize.concat([this.filters,this.filters*a]);if(this.recurrentKernel=this.addWeight("recurrent_kernel",o,null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias){let l;if(this.unitForgetBias){let u=this.biasInitializer,c=this.filters;l=new(t=class extends Zt{apply(h,d){let p=u.apply([c]),f=Ks([c]),g=u.apply([c*2]);return nx([p,f,g])}},t.className="CustomInit",t)}else l=this.biasInitializer;this.bias=this.addWeight("bias",[this.filters*a],null,l,this.biasRegularizer,!0,this.biasConstraint)}this.built=!0}call(e,t){return F(()=>{if(e.length!==3)throw new E(`ConvLSTM2DCell expects 3 input Tensors (inputs, h, c), got ${e.length}.`);let s=t.training||!1,r=e[0],a=e[1],i=e[2],o=4;0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=Ps({ones:()=>yn(r),rate:this.dropout,training:s,count:o,dropoutFunc:this.dropoutFunc}));let l=this.dropoutMask,u=(Y,q,Z)=>!q||!q[Z]?Y:A(q[Z],Y),c=u(r,l,0),h=u(r,l,1),d=u(r,l,2),p=u(r,l,3);0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=Ps({ones:()=>yn(a),rate:this.recurrentDropout,training:s,count:o,dropoutFunc:this.dropoutFunc}));let f=this.recurrentDropoutMask,g=u(a,f,0),b=u(a,f,1),m=u(a,f,2),x=u(a,f,3),y=3,[w,v,I,S]=rn(this.kernel.read(),o,y),[C,$,T,O]=this.useBias?rn(this.bias.read(),o):[null,null,null,null];c=this.inputConv(c,w,C,this.padding),h=this.inputConv(h,v,$,this.padding),d=this.inputConv(d,I,T,this.padding),p=this.inputConv(p,S,O,this.padding);let[M,L,B,P]=rn(this.recurrentKernel.read(),o,y);g=this.recurrentConv(g,M),b=this.recurrentConv(b,L),m=this.recurrentConv(m,B),x=this.recurrentConv(x,P);let U=this.recurrentActivation.apply(X(c,g)),H=this.recurrentActivation.apply(X(h,b)),G=X(A(H,i),A(U,this.activation.apply(X(d,m)))),j=A(this.recurrentActivation.apply(X(p,x)),this.activation.apply(G));return[j,j,G]})}getConfig(){let e=super.getConfig(),t=_F(e,["units"]),s={filters:this.filters,kernelSize:this.kernelSize,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,strides:this.strides};return Object.assign(Object.assign({},t),s)}inputConv(e,t,s,r){let a=gr(e,t,this.strides,r||"valid",this.dataFormat==="channelsFirst"?"NCHW":"NHWC",this.dilationRate);return s?Mn(a,s,this.dataFormat):a}recurrentConv(e,t){return gr(e,t,1,"same",this.dataFormat==="channelsFirst"?"NCHW":"NHWC")}};di.className="ConvLSTM2DCell";K(di);var Eu=class extends Tu{constructor(e){let t=new di(e);super(Object.assign(Object.assign({},e),{cell:t}))}static fromConfig(e,t){return new e(t)}};Eu.className="ConvLSTM2D";K(Eu);var pi=class extends ye{constructor(e){super(e),this.rate=Math.max(Math.min(e.rate,1),0),this.noiseShape=e.noiseShape,this.seed=e.seed,this.supportsMasking=!0}getNoiseShape(e){if(this.noiseShape==null)return this.noiseShape;let t=e.shape,s=[];for(let r=0;r<this.noiseShape.length;++r)s.push(this.noiseShape[r]==null?t[r]:this.noiseShape[r]);return s}call(e,t){return F(()=>{this.invokeCallHook(e,t);let s=fe(e);if(0<this.rate&&this.rate<1){let r=t.training==null?!1:t.training,a=this.getNoiseShape(s);return Ao(()=>Ow(s,this.rate,a,this.seed),()=>s,r)}return e})}getConfig(){let e={rate:this.rate,noiseShape:this.noiseShape,seed:this.seed},t=super.getConfig();return Object.assign(e,t),e}dispose(){return super.dispose()}};pi.className="Dropout";K(pi);var Ru=class extends pi{constructor(e){super(e),this.inputSpec=[{ndim:3}]}getNoiseShape(e){let t=e.shape;return[t[0],1,t[2]]}};Ru.className="SpatialDropout1D";K(Ru);var Au=class extends ye{constructor(e){if(super(e),this.activation=null,this.useBias=!0,this.kernel=null,this.bias=null,this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_BIAS_INITIALIZER="zeros",e.batchInputShape==null&&e.inputShape==null&&e.inputDim!=null){let t=null;e.batchSize!=null&&(t=e.batchSize),this.batchInputShape=[t,e.inputDim]}this.units=e.units,bt(this.units,"units"),this.activation=Ls(e.activation),e.useBias!=null&&(this.useBias=e.useBias),this.kernelInitializer=qe(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.biasInitializer=qe(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelConstraint=dt(e.kernelConstraint),this.biasConstraint=dt(e.biasConstraint),this.kernelRegularizer=Xe(e.kernelRegularizer),this.biasRegularizer=Xe(e.biasRegularizer),this.activityRegularizer=Xe(e.activityRegularizer),this.supportsMasking=!0,this.inputSpec=[{minNDim:2}]}build(e){e=Ne(e);let t=e[e.length-1];this.kernel==null&&(this.kernel=this.addWeight("kernel",[t,this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint))),this.inputSpec=[{minNDim:2,axes:{[-1]:t}}],this.built=!0}computeOutputShape(e){e=Ne(e);let t=e.slice();return t[t.length-1]=this.units,t}call(e,t){return F(()=>{this.invokeCallHook(e,t);let s=fe(e),r=Tw(this.activation.getClassName()),a;return r!=null?a=qn(s,this.kernel.read(),r,this.bias?this.bias.read():null):(a=qn(s,this.kernel.read()),this.bias!=null&&(a=Mn(a,this.bias.read())),this.activation!=null&&(a=this.activation.apply(a))),a})}getConfig(){let e={units:this.units,activation:Ms(this.activation),useBias:this.useBias,kernelInitializer:Ze(this.kernelInitializer),biasInitializer:Ze(this.biasInitializer),kernelRegularizer:Oe(this.kernelRegularizer),biasRegularizer:Oe(this.biasRegularizer),activityRegularizer:Oe(this.activityRegularizer),kernelConstraint:ht(this.kernelConstraint),biasConstraint:ht(this.biasConstraint)},t=super.getConfig();return Object.assign(e,t),e}};Au.className="Dense";K(Au);var Fu=class extends ye{constructor(e){e=e||{},super(e),this.inputSpec=[{minNDim:3}],this.dataFormat=e.dataFormat}computeOutputShape(e){e=Ne(e);for(let t of e.slice(1))if(t==null)throw new E(`The shape of the input to "Flatten" is not fully defined (got ${e.slice(1)}). Make sure to pass a complete "input_shape" or "batch_input_shape" argument to the first layer in your model.`);return[e[0],Es(e,1)]}call(e,t){return F(()=>{this.invokeCallHook(e,t);let s=fe(e);if(this.dataFormat==="channelsFirst"&&s.rank>1){let r=[0];for(let a=2;a<s.rank;++a)r.push(a);r.push(1),s=Se(s,r)}return yA(s)})}getConfig(){let e={};this.dataFormat!=null&&(e.dataFormat=this.dataFormat);let t=super.getConfig();return Object.assign(e,t),e}};Fu.className="Flatten";K(Fu);var Du=class extends ye{constructor(e){super(e),this.supportsMasking=!0,this.activation=Ls(e.activation)}call(e,t){return F(()=>{this.invokeCallHook(e,t);let s=fe(e);return this.activation.apply(s)})}getConfig(){let e={activation:Ms(this.activation)},t=super.getConfig();return Object.assign(e,t),e}};Du.className="Activation";K(Du);var _u=class extends ye{constructor(e){super(e),this.n=e.n,this.inputSpec=[{ndim:2}]}computeOutputShape(e){return[e[0],this.n,e[1]]}call(e,t){return F(()=>(e=fe(e),bA(e,this.n)))}getConfig(){let e={n:this.n},t=super.getConfig();return Object.assign(e,t),e}};_u.className="RepeatVector";K(_u);var Ou=class extends ye{constructor(e){super(e),this.targetShape=e.targetShape;for(let t=0;t<this.targetShape.length;++t)this.isUnknown(this.targetShape[t])&&(this.targetShape[t]=null)}isUnknown(e){return e<0||e==null}fixUnknownDimension(e,t){let s="Total size of new array must be unchanged.",r=t.slice(),a=1,i=null;for(let l=0;l<r.length;++l){let u=r[l];if(this.isUnknown(u))if(i===null)i=l;else throw new E("Can only specifiy one unknown dimension.");else a*=u}let o=Es(e);if(i!==null){if(a===0||o%a!==0)throw new E(s);r[i]=o/a}else if(o!==a)throw new E(s);return r}computeOutputShape(e){let t=!1;for(let s=0;s<e.length;++s)if(this.isUnknown(e[s])){t=!0;break}return t?e.slice(0,1).concat(this.targetShape):e.slice(0,1).concat(this.fixUnknownDimension(e.slice(1),this.targetShape))}call(e,t){return F(()=>{this.invokeCallHook(e,t);let s=fe(e),r=s.shape,a=r.slice(0,1).concat(this.fixUnknownDimension(r.slice(1),this.targetShape));return D(s,a)})}getConfig(){let e={targetShape:this.targetShape},t=super.getConfig();return Object.assign(e,t),e}};Ou.className="Reshape";K(Ou);var Mu=class extends ye{constructor(e){if(super(e),e.dims==null)throw new Error("Required configuration field `dims` is missing during Permute constructor call.");if(!Array.isArray(e.dims))throw new Error(`Permute constructor requires \`dims\` to be an Array, but received ${e.dims} instead.`);let t=Fn(1,e.dims.length+1);if(!Ae(e.dims.slice().sort(),t))throw new Error("Invalid permutation `dims`: "+JSON.stringify(e.dims)+" `dims` must contain consecutive integers starting from 1.");this.dims=e.dims,this.dimsIncludingBatch=[0].concat(this.dims),this.inputSpec=[new tt({ndim:this.dims.length+1})]}computeOutputShape(e){e=Ne(e);let t=e.slice();return this.dims.forEach((s,r)=>{t[r+1]=e[s]}),t}call(e,t){return Se(fe(e),this.dimsIncludingBatch)}getConfig(){let e={dims:this.dims},t=super.getConfig();return Object.assign(e,t),e}};Mu.className="Permute";K(Mu);var Lu=class extends ye{constructor(e){super(e??{}),this.supportsMasking=!0,e!=null?this.maskValue=e.maskValue==null?0:e.maskValue:this.maskValue=0}computeOutputShape(e){return e}getConfig(){let e=super.getConfig(),t={maskValue:this.maskValue};return Object.assign(t,e),t}computeMask(e,t){let s=fe(e);return Rp(ml(s,this.maskValue),-1)}call(e,t){return F(()=>{this.invokeCallHook(e,t);let s=fe(e),r=Rp(ml(s,this.maskValue),-1,!0);return A(s,re(r,s.dtype))})}};Lu.className="Masking";K(Lu);var zu=class extends ye{constructor(e){if(super(e),this.embeddings=null,this.DEFAULT_EMBEDDINGS_INITIALIZER="randomUniform",e.batchInputShape==null&&e.inputShape==null){let t=null;e.batchSize!=null&&(t=e.batchSize),e.inputLength==null?this.batchInputShape=[t,null]:this.batchInputShape=[t].concat(Fe(e.inputLength))}this.inputDim=e.inputDim,bt(this.inputDim,"inputDim"),this.outputDim=e.outputDim,bt(this.outputDim,"outputDim"),this.embeddingsInitializer=qe(e.embeddingsInitializer||this.DEFAULT_EMBEDDINGS_INITIALIZER),this.embeddingsRegularizer=Xe(e.embeddingsRegularizer),this.activityRegularizer=Xe(e.activityRegularizer),this.embeddingsConstraint=dt(e.embeddingsConstraint),this.maskZero=e.maskZero,this.supportsMasking=e.maskZero,this.inputLength=e.inputLength}build(e){this.embeddings=this.addWeight("embeddings",[this.inputDim,this.outputDim],this.dtype,this.embeddingsInitializer,this.embeddingsRegularizer,!0,this.embeddingsConstraint),this.built=!0}warnOnIncompatibleInputShape(e){}computeMask(e,t){return F(()=>this.maskZero?(e=fe(e),ml(e,Ce(e))):null)}computeOutputShape(e){if(e=Ne(e),this.inputLength==null)return[...e,this.outputDim];let t=Fe(this.inputLength);if(t.length!==e.length-1)throw new E(`"inputLength" is ${this.inputLength}, but received input shape has shape ${e}`);{let s=0;for(let r=0;r<t.length;++r){let a=t[r],i=e[r+1];if(a!=null&&i!=null&&a!==i)throw new E(`"inputLength" is ${this.inputLength}, but received input shape has shape ${e}`);a==null&&(t[s]=i),s++}}return[e[0],...t,this.outputDim]}call(e,t){return F(()=>{this.invokeCallHook(e,t);let s=fe(e);s.dtype!=="int32"&&(s=ps(s,"int32"));let r=_w(this.embeddings.read(),D(s,[s.size]));return D(r,Ne(this.computeOutputShape(s.shape)))})}getConfig(){let e={inputDim:this.inputDim,outputDim:this.outputDim,embeddingsInitializer:Ze(this.embeddingsInitializer),embeddingsRegularizer:Oe(this.embeddingsRegularizer),activityRegularizer:Oe(this.activityRegularizer),embeddingsConstraint:ht(this.embeddingsConstraint),maskZero:this.maskZero,inputLength:this.inputLength},t=super.getConfig();return Object.assign(e,t),e}};zu.className="Embedding";K(zu);var fs=class extends ye{constructor(e){super(e||{}),this.supportsMasking=!0}mergeFunction(e){throw new xe}computeElementwiseOpOutputShape(e,t){if(e==null||t==null)return null;if(e.length<t.length)return this.computeElementwiseOpOutputShape(t,e);if(t.length===0)return e;let s=e.slice(0,e.length-t.length);for(let r=0;r<t.length;++r){let a=e[e.length-t.length+r],i=t[r];if(a==null||i==null||a<0||i<0)s.push(null);else if(a===1)s.push(i);else if(i===1)s.push(a);else{if(a!==i)throw new E("Operands could not be broadcast together with shapes "+JSON.stringify(e)+" "+JSON.stringify(t));s.push(a)}}return s}build(e){if(Array.isArray(e)&&!Array.isArray(e[0])&&(e=[Ne(e)]),e=e,e.length<2)throw new E(`A merge layer should be called on an Array of at least 2 inputs. Got ${e.length} input(s).`);let t=[];for(let a of e)a!=null&&a[0]!==null&&t.push(a[0]);if(t=Ts(t),t.length>1)throw new E(`Can not merge tensors with different batch sizes. Got tensors with shapes: ${JSON.stringify(e)}.`);let s=e[0]==null?null:e[0].slice(1);for(let a=1;a<e.length;++a){let i=e[a]==null?null:e[a].slice(1);s=this.computeElementwiseOpOutputShape(s,i)}let r=e.map(a=>a.length);e.indexOf(null)===-1&&Ts(r).length===1?this.reshapeRequired=!1:this.reshapeRequired=!0}call(e,t){return F(()=>{if(e=e,this.reshapeRequired){let s=[],r=e.map(a=>a.rank);if(r.indexOf(null)===-1){let a=Os(r);for(let i of e){let o=i.rank;for(let l=0;l<a-o;++l)i=Eo(i,1);s.push(i)}return this.mergeFunction(s)}else{let a=!1;for(let l of e){let u=l.rank;if(u==null){let c=l.shape,h=c[0],d=c.slice(1).concat([h]),p=D(l,[h].concat(Es(c.slice(1))));p=Se(p,[1,0]),p=D(p,d),s.push(p),a=!0}else if(u>1){let c=Fn(1,u).concat([0]);s.push(Se(l,c)),a=!0}else s.push(l)}let i=this.mergeFunction(s),o=i.rank;if(a){if(o==null){let l=i.shape,u=l.length,c=l[u-1],h=[c].concat(l.slice(0,l.length-1));i=D(Se(D(i,[-1,c]),[1,0]),h)}else if(o>1){let l=[o-1].concat(Fn(0,o-1));i=Se(i,l)}}return i}}else return this.mergeFunction(e)})}computeOutputShape(e){e=e;let t;e[0]==null?t=null:t=e[0].slice(1);for(let r=1;r<e.length;++r){let a=e[r]==null?null:e[r].slice(1);t=this.computeElementwiseOpOutputShape(t,a)}let s=[];for(let r of e)r!=null&&r[0]!==null&&s.push(r[0]);return s=Ts(s),s.length===1?t=s.concat(t):t=[null].concat(t),t}computeMask(e,t){return F(()=>{if(t==null)return null;if(!Array.isArray(t))throw new E("`mask` should be an Array");if(!Array.isArray(e))throw new E("`inputs` should be an Array");if(t.length!==e.length)throw new E(`The Array 'inputs' and 'mask' are expected to have the same length, but have different lengths (${e.length} vs ${t.length})`);if(t.every(r=>r==null))return null;t=t.map(r=>r==null?r:Lt(r,0));let s=t[0];for(let r=1;r<t.length-1;++r)s=cs(s,t[r]);return s})}},Pu=class extends fs{constructor(e){super(e)}mergeFunction(e){return F(()=>{let t=e[0].clone();for(let s=1;s<e.length;++s)t=X(t,e[s]);return t})}};Pu.className="Add";K(Pu);var Bu=class extends fs{constructor(e){super(e)}mergeFunction(e){return F(()=>{let t=e[0].clone();for(let s=1;s<e.length;++s)t=A(t,e[s]);return t})}};Bu.className="Multiply";K(Bu);var Wu=class extends fs{constructor(e){super(e)}mergeFunction(e){return F(()=>{let t=e[0].clone();for(let s=1;s<e.length;++s)t=X(t,e[s]);return A(1/e.length,t)})}};Wu.className="Average";K(Wu);var Uu=class extends fs{constructor(e){super(e)}mergeFunction(e){return F(()=>{let t=e[0];for(let s=1;s<e.length;++s)t=js(t,e[s]);return t})}};Uu.className="Maximum";K(Uu);var Vu=class extends fs{constructor(e){super(e)}mergeFunction(e){return F(()=>{let t=e[0];for(let s=1;s<e.length;++s)t=Xa(t,e[s]);return t})}};Vu.className="Minimum";K(Vu);var Gu=class extends fs{constructor(e){super(e),this.DEFAULT_AXIS=-1,e==null&&(e={}),this.axis=e.axis==null?this.DEFAULT_AXIS:e.axis,this.supportsMasking=!0,this.reshapeRequired=!1}build(e){if(!(Array.isArray(e)&&Array.isArray(e[0]))||e.length===1)throw new E("A `Concatenate` layer should be called on a list of at least 2 inputs");e=e;let t=!0;for(let r of e)if(r!=null){t=!1;break}if(t)return;let s=[];for(let r=0;r<e.length;++r){let a=e[r].slice();a.splice(this.axis,1);let i=!1;for(let o of s)if(Ae(o,a)){i=!0;break}i||s.push(a)}if(s.length>1)throw new E("A `Concatenate` layer requires inputs with matching shapes except for the concat axis. Got input shapes: "+JSON.stringify(e))}mergeFunction(e){return F(()=>nx(e,this.axis))}computeOutputShape(e){if(!(Array.isArray(e)&&Array.isArray(e[0])))throw new E("A `Concatenate` layer should be called on a list of inputs.");let t=e,s=t[0].slice(),r=this.axis<0?s.length+this.axis:this.axis;for(let a of t.slice(1)){if(s[r]==null||a[r]==null){s[r]=null;break}s[r]+=a[r]}return s}computeMask(e,t){if(t==null)return null;if(!Array.isArray(t))throw new E("`mask` should be an array for Concatenate");if(!Array.isArray(e))throw new E("`inputs` should be an array for Concatenate");if(t.length!==e.length)throw new E(`Mismatch in the length of mask (${t.length}) and the legnth of inputs (${e.length})`);return F(()=>{let s=!0;if(t.forEach(i=>{if(i!=null){s=!1;return}}),s)return null;let r=[];for(let i=0;i<e.length;++i)t[i]==null?r.push(re(yn(e[i]),"bool")):t[i].rank<e[i].rank?r.push(Lt(t[i],-1)):r.push(t[i]);let a=Pt(r,this.axis);return m1(a,-1,!1)})}getConfig(){let e={axis:this.axis},t=super.getConfig();return Object.assign(e,t),e}};Gu.className="Concatenate";K(Gu);function Aa(n,e){for(;n<0;)n+=e;return n}function OF(n,e,t){if(n.shape.length>3||e.shape.length>3)throw new xe("batchDot is not implemented for tensors of 4D or higher rank yet");if(k(n.shape.length>=2,()=>`batchDot requires the rank of x to be >= 2, but got ${n.shape.length}`),k(n.shape.length>=2,()=>`batchDot requires the rank of y to be >= 2, but got ${e.shape.length}`),typeof t=="number"&&(t=[t,t]),n.dtype==="complex64"||e.dtype==="complex64")throw new xe("batchDot is not implemented for complex64-type Tensors yet.");let s=n.shape.length,r=e.shape.length;t==null&&(t=[s-1,r-2]);let a=t;return F(()=>{let i;if(s>r){i=s-r;let l=[];for(let u=0;u<i;++u)l.push(1);e=D(e,e.shape.concat(l))}else if(r>s){i=r-s;let l=[];for(let u=0;u<i;++u)l.push(1);n=D(n,n.shape.concat(l))}else i=0;let o;if(n.shape.length===2&&e.shape.length===2)a[0]===a[1]?o=ue(A(n,e),a[0]):o=ue(A(Se(n,[1,0]),e),a[1]);else{let l=a[0]!==n.shape.length-1,u=a[1]===e.shape.length-1;o=Ee(n,e,l,u)}if(i>0){let l;s>r?l=s+r-3:l=s-1;let u=[];for(let c=l;c<l+i;++c)u.push(c);o=Io(o,u)}return o.shape.length===1&&(o=Lt(o,1)),o})}var Hu=class extends fs{constructor(e){super(e),this.axes=e.axes,this.normalize=e.normalize==null?!1:e.normalize,this.supportsMasking=!0,this.reshapeRequired=!1}build(e){k(Array.isArray(e)&&e.length===2&&Array.isArray(e[0])&&Array.isArray(e[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");let t=e[0],s=e[1];if(t.length>3||s.length>3)throw new xe("Dot layer does not support tensors of 4D or higher rank yet.");let r=this.interpretAxes(t,s);if(t[r[0]]!==s[r[1]])throw new E(`Dimension incompatibility: ${t[r[0]]} !== ${s[r[1]]}`)}mergeFunction(e){if(e.length!==2)throw new E(`A \`Dot\` layer must be called on exactly 2 inputs, but received ${e.length} input(s).`);let t=e[0],s=e[1],r;return Array.isArray(this.axes)?r=this.axes.map((a,i)=>Aa(a,e[i].shape.length)):r=[Aa(this.axes,t.shape.length),Aa(this.axes,s.shape.length)],this.normalize&&(t=Vl(t,r[0]),s=Vl(s,r[1])),OF(t,s,r)}interpretAxes(e,t){let s;return Array.isArray(this.axes)?s=this.axes:s=[Aa(this.axes,e.length),Aa(this.axes,t.length)],s}computeOutputShape(e){k(Array.isArray(e)&&e.length===2&&Array.isArray(e[0])&&Array.isArray(e[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");let t=e[0].slice(),s=e[1].slice();if(t.length>3||s.length>3)throw new xe("Dot layer does not support tensors of 4D or higher rank yet.");let r=this.interpretAxes(t,s);t.splice(r[0],1),s.splice(r[1],1),s.splice(0,1);let a=t.concat(s);return a.length===1&&a.push(1),a}computeMask(e,t){return null}getConfig(){let e={axes:this.axes,normalize:this.normalize},t=super.getConfig();return Object.assign(e,t),e}};Hu.className="Dot";K(Hu);var ju=class extends ye{constructor(e){super(e),this.supportsMasking=!0,this.stddev=e.stddev}computeOutputShape(e){return e}getConfig(){let e=super.getConfig(),t={stddev:this.stddev};return Object.assign(t,e),t}call(e,t){return F(()=>{this.invokeCallHook(e,t);let s=fe(e);return Ao(()=>X(hd(s.shape,0,this.stddev),s),()=>s,t.training||!1)})}};ju.className="GaussianNoise";K(ju);var Ku=class extends ye{constructor(e){super(e),this.supportsMasking=!0,this.rate=e.rate}computeOutputShape(e){return e}getConfig(){let e=super.getConfig(),t={rate:this.rate};return Object.assign(t,e),t}call(e,t){return F(()=>{this.invokeCallHook(e,t);let s=fe(e);return this.rate>0&&this.rate<1?Ao(()=>{let r=Math.sqrt(this.rate/(1-this.rate));return A(s,hd(s.shape,1,r))},()=>s,t.training||!1):s})}};Ku.className="GaussianDropout";K(Ku);var qu=class extends ye{constructor(e){super(e),this.supportsMasking=!0,this.rate=e.rate,this.noiseShape=e.noiseShape}_getNoiseShape(e){return this.noiseShape||fe(e).shape}computeOutputShape(e){return e}getConfig(){let e=super.getConfig(),t={rate:this.rate};return Object.assign(t,e),t}call(e,t){return F(()=>{if(this.rate<1&&this.rate>0){let s=this._getNoiseShape(e);return Ao(()=>{let r=fe(e),a=-1.6732632423543772*1.0507009873554805,i=Er(ko(s),this.rate);i=ps(i,"float32");let o=((1-this.rate)*(1+this.rate*a**2))**-.5,l=-o*a*this.rate,u=X(A(r,i),A(X(i,-1),a));return X(A(u,o),l)},()=>fe(e),t.training||!1)}return e})}};qu.className="AlphaDropout";K(qu);function fi(n,e,t,s,r,a=.001){let i;if(n.rank===2)i=dS(n,e,t,s,r,a);else if(n.rank===3)i=fS(n,e,t,s,r,a);else if(n.rank===4)i=mS(n,e,t,s,r,a);else throw new xe(`batchNormalization is not implemented for array of rank ${n.rank} yet`);return i}function MF(n,e,t,s,r=.001){return F(()=>{let a=ob(n,s),i=a.mean,o=a.variance;return[fi(n,i,o,t,e,r),i,o]})}function LF(n,e,t,s,r=.001){return F(()=>{let a=ob(n,s),i=a.mean,o=a.variance,l=[];for(let p of Fn(0,n.rank))s.indexOf(p)!==-1?l.push(1):l.push(n.shape[p]);let u=D(i,l),c=D(o,l),h=e==null?null:D(e,l),d=t==null?null:D(t,l);return[fi(n,u,c,d,h,r),i,o]})}function zF(n,e,t,s,r=.001){return Ae(s.slice().sort(),Fn(0,n.rank-1))?MF(n,e,t,s,r):LF(n,e,t,s,r)}var Xu=class extends ye{constructor(e){e==null&&(e={}),super(e),this.supportsMasking=!0,this.axis=e.axis==null?-1:e.axis,this.momentum=e.momentum==null?.99:e.momentum,this.epsilon=e.epsilon==null?.001:e.epsilon,this.center=e.center==null?!0:e.center,this.scale=e.scale==null?!0:e.scale,this.betaInitializer=qe(e.betaInitializer||"zeros"),this.gammaInitializer=qe(e.gammaInitializer||"ones"),this.movingMeanInitializer=qe(e.movingMeanInitializer||"zeros"),this.movingVarianceInitializer=qe(e.movingVarianceInitializer||"ones"),this.betaConstraint=dt(e.betaConstraint),this.gammaConstraint=dt(e.gammaConstraint),this.betaRegularizer=Xe(e.betaRegularizer),this.gammaRegularizer=Xe(e.gammaRegularizer)}build(e){e=Ne(e);let t=this.axis>=0?this.axis:this.axis+e.length,s=e[t];if(s==null)throw new E(`Axis ${t} of input tensor should have a defined dimension but the layer received an input with shape ${JSON.stringify(e)}.`);this.inputSpec=[new tt({ndim:e.length,axes:{[t]:s}})];let r=[s];this.scale&&(this.gamma=this.addWeight("gamma",r,null,this.gammaInitializer,this.gammaRegularizer,!0,this.gammaConstraint)),this.center&&(this.beta=this.addWeight("beta",r,null,this.betaInitializer,this.betaRegularizer,!0,this.betaConstraint)),this.movingMean=this.addWeight("moving_mean",r,null,this.movingMeanInitializer,null,!1),this.movingVariance=this.addWeight("moving_variance",r,null,this.movingVarianceInitializer,null,!1),this.built=!0}call(e,t){return F(()=>{let s=t.training==null?!1:t.training,r=fe(e),a=r.shape,i=a.length,o=Fn(0,i),l=this.axis>=0?this.axis:this.axis+i;o.splice(l,1);let u=xr(1,i);u[l]=a[l];let c=o.slice();c.sort();let h=!Ae(c,Fn(0,i).slice(0,i-1)),d=()=>{if(h){let m=D(this.movingMean.read(),u),x=D(this.movingVariance.read(),u),y=this.center?D(this.beta.read(),u):null,w=this.scale?D(this.gamma.read(),u):null;return fi(r,m,x,y,w,this.epsilon)}else return fi(r,this.movingMean.read(),this.movingVariance.read(),this.beta==null?null:this.beta.read(),this.gamma==null?null:this.gamma.read(),this.epsilon)};if(!s)return d();let[p,f,g]=zF(r,this.gamma.read(),this.beta.read(),o,this.epsilon),b=(m,x,y)=>{F(()=>{let w=1-y,v=m.read(),I=A(pe(v,x),w);m.write(pe(v,I))})};return b(this.movingMean,f,this.momentum),b(this.movingVariance,g,this.momentum),p})}getConfig(){let e={axis:this.axis,momentum:this.momentum,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:Ze(this.betaInitializer),gammaInitializer:Ze(this.gammaInitializer),movingMeanInitializer:Ze(this.movingMeanInitializer),movingVarianceInitializer:Ze(this.movingVarianceInitializer),betaRegularizer:Oe(this.betaRegularizer),gammaRegularizer:Oe(this.gammaRegularizer),betaConstraint:ht(this.betaConstraint),gammaConstraint:ht(this.gammaConstraint)},t=super.getConfig();return Object.assign(e,t),e}};Xu.className="BatchNormalization";K(Xu);var Yu=class extends ye{constructor(e){if(e==null&&(e={}),super(e),this.axis=e.axis==null?-1:e.axis,typeof this.axis=="number"){if(!Number.isInteger(this.axis))throw new Error(`Expected axis to be an integer, but received ${this.axis}`)}else if(Array.isArray(this.axis)){for(let t of this.axis)if(!Number.isInteger(t))throw new Error(`Expected axis to be an array of integers, but received ${JSON.stringify(this.axis)}`)}else throw new Error(`Expected axis to be an integer or an array of integers, but received ${JSON.stringify(this.axis)}`);this.epsilon=e.epsilon==null?.001:e.epsilon,this.center=e.center==null?!0:e.center,this.scale=e.scale==null?!0:e.scale,this.betaInitializer=qe(e.betaInitializer||"zeros"),this.gammaInitializer=qe(e.gammaInitializer||"ones"),this.betaRegularizer=Xe(e.betaRegularizer),this.gammaRegularizer=Xe(e.gammaRegularizer),this.supportsMasking=!0}build(e){e=Ne(e);let t=e.length;typeof this.axis=="number"&&(this.axis=[this.axis]);for(let a=0;a<this.axis.length;++a)this.axis[a]<0&&(this.axis[a]+=t);for(let a of this.axis)if(a<0||a>=t)throw new Error(`Invalid axis: ${a}`);if(this.axis.length!==Ts(this.axis).length)throw new Error(`Found duplicate axes in: ${this.axis}`);let s=this.axis.map(a=>e[a]),r=!0;this.scale?this.gamma=this.addWeight("gamma",s,"float32",this.gammaInitializer,this.gammaRegularizer,r):this.gamma=null,this.center?this.beta=this.addWeight("beta",s,"float32",this.betaInitializer,this.betaRegularizer,r):this.beta=null,this.built=!0}call(e,t){let s=fe(e),r=s.shape,a=r.length;return F(()=>{let{mean:i,variance:o}=ob(s,this.axis,!0),l=xr(1,a);for(let f of this.axis)l[f]=r[f];let u=f=>f!=null&&f.shape.length!==a?D(f,l):f,c=this.scale?u(this.gamma.read()):null,h=this.center?u(this.beta.read()):null,d=[],p=[];for(let f=0;f<a;++f)this.axis.indexOf(f)!==-1?(d.push(r[f]),p.push(1)):(d.push(1),p.push(r[f]));return i=Nn(i,d),o=Nn(o,d),c!=null&&(c=Nn(c,p)),h!=null&&(h=Nn(h,p)),fi(s,i,o,h,c,this.epsilon)})}getConfig(){let e={axis:this.axis,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:Ze(this.betaInitializer),gammaInitializer:Ze(this.gammaInitializer),betaRegularizer:Oe(this.betaRegularizer),gammaRegularizer:Oe(this.gammaRegularizer)},t=super.getConfig();return Object.assign(e,t),e}};Yu.className="LayerNormalization";K(Yu);function PF(n,e,t){return F(()=>{if(n.rank!==4)throw new E(`temporalPadding expects input tensor to be 4-D, but received a ${n.rank}-D tensor.`);if(e==null&&(e=[[1,1],[1,1]]),e.length!==2||e[0].length!==2||e[1].length!==2)throw new E("spatial2dPadding expects `padding` to be an Array of two Arrays, each of which is an Array of two integers.");if(t==null&&(t=Dn()),t!=="channelsLast"&&t!=="channelsFirst")throw new E(`Unknown data format: ${t}. Supported data formats are 'channelsLast' and 'channelsFirst.`);let s;return t==="channelsFirst"?s=[[0,0],[0,0],e[0],e[1]]:s=[[0,0],e[0],e[1],[0,0]],lb(n,s)})}var Zu=class extends ye{constructor(e){if(e==null&&(e={}),super(e),this.dataFormat=e.dataFormat==null?Dn():e.dataFormat,e.padding==null)this.padding=[[1,1],[1,1]];else if(typeof e.padding=="number")this.padding=[[e.padding,e.padding],[e.padding,e.padding]];else{if(e.padding=e.padding,e.padding.length!==2)throw new E(`ZeroPadding2D expects padding to be a length-2 array, but received a length-${e.padding.length} array.`);let t,s;if(typeof e.padding[0]=="number")t=[e.padding[0],e.padding[0]],s=[e.padding[1],e.padding[1]];else{if(e.padding=e.padding,e.padding[0].length!==2)throw new E(`ZeroPadding2D expects height padding to be a length-2 array, but received a length-${e.padding[0].length} array.`);if(t=e.padding[0],e.padding[1].length!==2)throw new E(`ZeroPadding2D expects width padding to be a length-2 array, but received a length-${e.padding[1].length} array.`);s=e.padding[1]}this.padding=[t,s]}this.inputSpec=[new tt({ndim:4})]}computeOutputShape(e){e=Ne(e);let t,s;return this.dataFormat==="channelsFirst"?(e[2]!=null&&e[2]>=0?t=e[2]+this.padding[0][0]+this.padding[0][1]:t=null,e[3]!=null&&e[3]>=0?s=e[3]+this.padding[1][0]+this.padding[1][1]:s=null,[e[0],e[1],t,s]):(e[1]!=null&&e[1]>=0?t=e[1]+this.padding[0][0]+this.padding[0][1]:t=null,e[2]!=null&&e[2]>=0?s=e[2]+this.padding[1][0]+this.padding[1][1]:s=null,[e[0],t,s,e[3]])}call(e,t){return F(()=>PF(fe(e),this.padding,this.dataFormat))}getConfig(){let e={padding:this.padding,dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}};Zu.className="ZeroPadding2D";K(Zu);function fd(n,e,t,s,r,a){return F(()=>{at(r),Rw(a),cn(s),t==null&&(t=[1,1]),s==null&&(s="valid"),r==null&&(r=Dn()),a==null&&(a="max"),n=lx(n,r);let i,o=s==="same"?"same":"valid";return a==="max"?i=ib(n,e,t,o):i=Xm(n,e,t,o),r==="channelsFirst"&&(i=Se(i,[0,3,1,2])),i})}function tv(n,e,t,s,r,a){return F(()=>{at(r),Rw(a),cn(s),t==null&&(t=[1,1,1]),s==null&&(s="valid"),r==null&&(r=Dn()),a==null&&(a="max"),n=Qw(n,r);let i,o=s==="same"?"same":"valid";return a==="max"?i=t$(n,e,t,o):i=nS(n,e,t,o),r==="channelsFirst"&&(i=Se(i,[0,4,1,2,3])),i})}var Qu=class extends ye{constructor(e){if(e.poolSize==null&&(e.poolSize=2),super(e),typeof e.poolSize=="number")this.poolSize=[e.poolSize];else if(Array.isArray(e.poolSize)&&e.poolSize.length===1&&typeof e.poolSize[0]=="number")this.poolSize=e.poolSize;else throw new E(`poolSize for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(e.poolSize)}`);if(bt(this.poolSize,"poolSize"),e.strides==null)this.strides=this.poolSize;else if(typeof e.strides=="number")this.strides=[e.strides];else if(Array.isArray(e.strides)&&e.strides.length===1&&typeof e.strides[0]=="number")this.strides=e.strides;else throw new E(`strides for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(e.strides)}`);bt(this.strides,"strides"),this.padding=e.padding==null?"valid":e.padding,cn(this.padding),this.inputSpec=[new tt({ndim:3})]}computeOutputShape(e){e=Ne(e);let t=Rn(e[1],this.poolSize[0],this.padding,this.strides[0]);return[e[0],t,e[2]]}call(e,t){return F(()=>{this.invokeCallHook(e,t),e=Eo(fe(e),2);let s=this.poolingFunction(fe(e),[this.poolSize[0],1],[this.strides[0],1],this.padding,"channelsLast");return Io(s,[2])})}getConfig(){let e={poolSize:this.poolSize,padding:this.padding,strides:this.strides},t=super.getConfig();return Object.assign(e,t),e}},Ju=class extends Qu{constructor(e){super(e)}poolingFunction(e,t,s,r,a){return at(a),cn(r),fd(e,t,s,r,a,"max")}};Ju.className="MaxPooling1D";K(Ju);var ec=class extends Qu{constructor(e){super(e)}poolingFunction(e,t,s,r,a){return at(a),cn(r),fd(e,t,s,r,a,"avg")}};ec.className="AveragePooling1D";K(ec);var tc=class extends ye{constructor(e){if(e.poolSize==null&&(e.poolSize=[2,2]),super(e),this.poolSize=Array.isArray(e.poolSize)?e.poolSize:[e.poolSize,e.poolSize],e.strides==null)this.strides=this.poolSize;else if(Array.isArray(e.strides)){if(e.strides.length!==2)throw new E(`If the strides property of a 2D pooling layer is an Array, it is expected to have a length of 2, but received length ${e.strides.length}.`);this.strides=e.strides}else this.strides=[e.strides,e.strides];bt(this.poolSize,"poolSize"),bt(this.strides,"strides"),this.padding=e.padding==null?"valid":e.padding,this.dataFormat=e.dataFormat==null?"channelsLast":e.dataFormat,at(this.dataFormat),cn(this.padding),this.inputSpec=[new tt({ndim:4})]}computeOutputShape(e){e=Ne(e);let t=this.dataFormat==="channelsFirst"?e[2]:e[1],s=this.dataFormat==="channelsFirst"?e[3]:e[2];return t=Rn(t,this.poolSize[0],this.padding,this.strides[0]),s=Rn(s,this.poolSize[1],this.padding,this.strides[1]),this.dataFormat==="channelsFirst"?[e[0],e[1],t,s]:[e[0],t,s,e[3]]}call(e,t){return F(()=>(this.invokeCallHook(e,t),this.poolingFunction(fe(e),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){let e={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}},nc=class extends tc{constructor(e){super(e)}poolingFunction(e,t,s,r,a){return at(a),cn(r),fd(e,t,s,r,a,"max")}};nc.className="MaxPooling2D";K(nc);var sc=class extends tc{constructor(e){super(e)}poolingFunction(e,t,s,r,a){return at(a),cn(r),fd(e,t,s,r,a,"avg")}};sc.className="AveragePooling2D";K(sc);var rc=class extends ye{constructor(e){if(e.poolSize==null&&(e.poolSize=[2,2,2]),super(e),this.poolSize=Array.isArray(e.poolSize)?e.poolSize:[e.poolSize,e.poolSize,e.poolSize],e.strides==null)this.strides=this.poolSize;else if(Array.isArray(e.strides)){if(e.strides.length!==3)throw new E(`If the strides property of a 3D pooling layer is an Array, it is expected to have a length of 3, but received length ${e.strides.length}.`);this.strides=e.strides}else this.strides=[e.strides,e.strides,e.strides];bt(this.poolSize,"poolSize"),bt(this.strides,"strides"),this.padding=e.padding==null?"valid":e.padding,this.dataFormat=e.dataFormat==null?"channelsLast":e.dataFormat,at(this.dataFormat),cn(this.padding),this.inputSpec=[new tt({ndim:5})]}computeOutputShape(e){e=Ne(e);let t=this.dataFormat==="channelsFirst"?e[2]:e[1],s=this.dataFormat==="channelsFirst"?e[3]:e[2],r=this.dataFormat==="channelsFirst"?e[4]:e[3];return t=Rn(t,this.poolSize[0],this.padding,this.strides[0]),s=Rn(s,this.poolSize[1],this.padding,this.strides[1]),r=Rn(r,this.poolSize[2],this.padding,this.strides[2]),this.dataFormat==="channelsFirst"?[e[0],e[1],t,s,r]:[e[0],t,s,r,e[4]]}call(e,t){return F(()=>(this.invokeCallHook(e,t),this.poolingFunction(fe(e),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){let e={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}},ac=class extends rc{constructor(e){super(e)}poolingFunction(e,t,s,r,a){return at(a),cn(r),tv(e,t,s,r,a,"max")}};ac.className="MaxPooling3D";K(ac);var ic=class extends rc{constructor(e){super(e)}poolingFunction(e,t,s,r,a){return at(a),cn(r),tv(e,t,s,r,a,"avg")}};ic.className="AveragePooling3D";K(ic);var oc=class extends ye{constructor(e){super(e),this.inputSpec=[new tt({ndim:3})]}computeOutputShape(e){return[e[0],e[2]]}call(e,t){throw new xe}},lc=class extends oc{constructor(e){super(e||{})}call(e,t){return F(()=>{let s=fe(e);return ot(s,1)})}};lc.className="GlobalAveragePooling1D";K(lc);var uc=class extends oc{constructor(e){super(e||{})}call(e,t){return F(()=>{let s=fe(e);return En(s,1)})}};uc.className="GlobalMaxPooling1D";K(uc);var cc=class extends ye{constructor(e){super(e),this.dataFormat=e.dataFormat==null?"channelsLast":e.dataFormat,at(this.dataFormat),this.inputSpec=[new tt({ndim:4})]}computeOutputShape(e){return e=e,this.dataFormat==="channelsLast"?[e[0],e[3]]:[e[0],e[1]]}call(e,t){throw new xe}getConfig(){let e={dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}},hc=class extends cc{call(e,t){return F(()=>{let s=fe(e);return this.dataFormat==="channelsLast"?ot(s,[1,2]):ot(s,[2,3])})}};hc.className="GlobalAveragePooling2D";K(hc);var dc=class extends cc{call(e,t){return F(()=>{let s=fe(e);return this.dataFormat==="channelsLast"?En(s,[1,2]):En(s,[2,3])})}};dc.className="GlobalMaxPooling2D";K(dc);var pc=class extends ye{constructor(e){super(e),this.layer=e.layer}build(e){this.built=!0}get trainable(){return this.layer!=null?this.layer.trainable:!1}set trainable(e){this.layer!=null&&(this.layer.trainable=e)}get trainableWeights(){return this.layer.trainableWeights}get nonTrainableWeights(){return this.layer.nonTrainableWeights}get updates(){return this.layer._updates}get losses(){return this.layer.losses}getWeights(){return this.layer.getWeights()}setWeights(e){this.layer.setWeights(e)}getConfig(){let e={layer:{className:this.layer.getClassName(),config:this.layer.getConfig()}},t=super.getConfig();return Object.assign(e,t),e}setFastWeightInitDuringBuild(e){super.setFastWeightInitDuringBuild(e),this.layer!=null&&this.layer.setFastWeightInitDuringBuild(e)}static fromConfig(e,t,s={}){let r=t.layer,a=is(r,s);delete t.layer;let i={layer:a};return Object.assign(i,t),new e(i)}},fc=class extends pc{constructor(e){super(e),this.supportsMasking=!0}build(e){if(e=Ne(e),e.length<3)throw new E(`TimeDistributed layer expects an input shape >= 3D, but received input shape ${JSON.stringify(e)}`);this.inputSpec=[{shape:e}];let t=[e[0]].concat(e.slice(2));this.layer.built||(this.layer.build(t),this.layer.built=!0),super.build(e)}computeOutputShape(e){e=Ne(e);let t=[e[0]].concat(e.slice(2)),s=this.layer.computeOutputShape(t),r=e[1];return[s[0],r].concat(s.slice(1))}call(e,t){return F(()=>(e=fe(e),ev((s,r)=>[fe(this.layer.call(s,t)),[]],e,[],!1,null,null,!1,!0)[1]))}};fc.className="TimeDistributed";K(fc);function BF(n){Dr(dA,"BidirectionalMergeMode",n)}var WF="concat",gc=class extends pc{constructor(e){super(e);let t=e.layer.getConfig(),s={};s.className=e.layer.getClassName(),s.config=t,this.forwardLayer=is(s),t.goBackwards=t.goBackwards!==!0;let r={};if(r.className=e.layer.getClassName(),r.config=t,this.backwardLayer=is(r),this.forwardLayer.name="forward_"+this.forwardLayer.name,this.backwardLayer.name="backward_"+this.backwardLayer.name,this.mergeMode=e.mergeMode===void 0?WF:e.mergeMode,BF(this.mergeMode),e.weights)throw new xe("weights support is not implemented for Bidirectional layer yet.");this._stateful=e.layer.stateful,this.returnSequences=e.layer.returnSequences,this.returnState=e.layer.returnState,this.supportsMasking=!0,this._trainable=!0,this.inputSpec=e.layer.inputSpec,this.numConstants=null}get trainable(){return this._trainable}set trainable(e){this._trainable=e,this.forwardLayer!=null&&(this.forwardLayer.trainable=e),this.backwardLayer!=null&&(this.backwardLayer.trainable=e)}getWeights(){return this.forwardLayer.getWeights().concat(this.backwardLayer.getWeights())}setWeights(e){let t=e.length,s=Math.floor(t/2);this.forwardLayer.setWeights(e.slice(0,s)),this.backwardLayer.setWeights(e.slice(s))}computeOutputShape(e){let t=this.forwardLayer.computeOutputShape(e);Array.isArray(t)&&Array.isArray(t[0])||(t=[t]),t=t;let s,r,a;return this.returnState&&(a=t.slice(1)),s=t[0],s=s,this.mergeMode==="concat"?(s[s.length-1]*=2,r=[s]):this.mergeMode==null?r=[s,s.slice()]:r=[s],this.returnState?this.mergeMode==null?r.concat(a).concat(a.slice()):[s].concat(a).concat(a.slice()):zt(r)}apply(e,t){let s=t==null?null:t.initialState,r=t==null?null:t.constants;t==null&&(t={});let a=Jw(e,s,r,this.numConstants);if(e=a.inputs,s=a.initialState,r=a.constants,Array.isArray(e)&&(s=e.slice(1),e=e[0]),(s==null||s.length===0)&&r==null)return super.apply(e,t);let i=[],o=[];if(s!=null){let u=s.length;if(u%2>0)throw new E("When passing `initialState` to a Bidrectional RNN, the state should be an Array containing the states of the underlying RNNs.");t.initialState=s,i.push(...s);let c=s.map(h=>new tt({shape:h.shape}));this.forwardLayer.stateSpec=c.slice(0,u/2),this.backwardLayer.stateSpec=c.slice(u/2),o.push(...c)}if(r!=null)throw new xe("Support for constants in Bidirectional layers is not implemented yet.");let l=i[0]instanceof wn;for(let u of i)if(u instanceof wn!==l)throw new E("The initial state of a Bidirectional layer cannot be specified as a mix of symbolic and non-symbolic tensors");if(l){let u=[e].concat(i),c=this.inputSpec.concat(o),h=this.inputSpec;this.inputSpec=c;let d=super.apply(u,t);return this.inputSpec=h,d}else return super.apply(e,t)}call(e,t){return F(()=>{let s=t.initialState,r,a;if(s==null)r=this.forwardLayer.call(e,t),a=this.backwardLayer.call(e,t);else{let l=s.slice(0,s.length/2),u=s.slice(s.length/2);r=this.forwardLayer.call(e,Object.assign(t,{initialState:l})),a=this.backwardLayer.call(e,Object.assign(t,{initialState:u}))}let i;this.returnState&&(Array.isArray(r)&&(i=r.slice(1).concat(a.slice(1))),r=r[0],a=a[0]),this.returnSequences&&(a=mr(a,1));let o;return this.mergeMode==="concat"?o=nx([r,a]):this.mergeMode==="sum"?o=X(r,a):this.mergeMode==="ave"?o=A(.5,X(r,a)):this.mergeMode==="mul"?o=A(r,a):this.mergeMode==null&&(o=[r,a]),this.returnState?this.mergeMode==null?o.concat(i):[o].concat(i):o})}resetStates(e){this.forwardLayer.resetStates(),this.backwardLayer.resetStates()}build(e){lr(this.forwardLayer.name,()=>{this.forwardLayer.build(e)}),lr(this.backwardLayer.name,()=>{this.backwardLayer.build(e)}),this.built=!0}computeMask(e,t){Array.isArray(t)&&(t=t[0]);let s;if(this.returnSequences?this.mergeMode==null?s=[t,t]:s=t:this.mergeMode==null?s=[null,null]:s=null,this.returnState){let r=this.forwardLayer.states.map(a=>null);return Array.isArray(s)?s.concat(r).concat(r):[s].concat(r).concat(r)}else return s}get trainableWeights(){return this.forwardLayer.trainableWeights.concat(this.backwardLayer.trainableWeights)}get nonTrainableWeights(){return this.forwardLayer.nonTrainableWeights.concat(this.backwardLayer.nonTrainableWeights)}setFastWeightInitDuringBuild(e){super.setFastWeightInitDuringBuild(e),this.forwardLayer!=null&&this.forwardLayer.setFastWeightInitDuringBuild(e),this.backwardLayer!=null&&this.backwardLayer.setFastWeightInitDuringBuild(e)}getConfig(){let e={mergeMode:this.mergeMode},t=super.getConfig();return Object.assign(e,t),e}static fromConfig(e,t){let s=is(t.layer);if(delete t.layer,t.numConstants!=null)throw new xe("Deserialization of a Bidirectional layer with numConstants present is not supported yet.");let r=t;return r.layer=s,new e(r)}};gc.className="Bidirectional";K(gc);var mc=class extends ye{constructor(e){super(e),this.scale=e.scale,e.offset?this.offset=e.offset:this.offset=0}getConfig(){let e={scale:this.scale,offset:this.offset},t=super.getConfig();return Object.assign(e,t),e}call(e,t){return F(()=>(e=fe(e),e.dtype!=="float32"&&(e=ps(e,"float32")),X(A(e,this.scale),this.offset)))}};mc.className="Rescaling";K(mc);var{resizeBilinear:UF,cropAndResize:VF}=as,bc=class extends ye{constructor(e){super(e),this.height=e.height,this.width=e.width}centerCrop(e,t,s,r,a,i,o,l){return F(()=>{let u,c=!1,h=t/i,d=s/o,p=(r+t)/i,f=(a+s)/o,g=[h,d,p,f],b=[];e.rank===3?(c=!0,u=An([e])):u=e;for(let w=0;w<u.shape[0];w++)b.push(g);let m=jt(b,[b.length,4]),x=Ya(0,b.length,1,"int32"),y=VF(u,m,x,[r,a],"nearest");return ps(c?fe(br(y)):y,l)})}upsize(e,t,s,r){return F(()=>{let a=UF(e,[t,s]);return ps(a,r)})}call(e,t){return F(()=>{let s=fe(e),r=s.dtype,a=s.shape,i=a[a.length-3],o=a[a.length-2],l=0;i!==this.height&&(l=Math.floor((i-this.height)/2));let u=0;return o!==this.width&&(u=Math.floor((o-this.width)/2),u===0&&(u=1)),l>=0&&u>=0?this.centerCrop(s,l,u,this.height,this.width,i,o,r):this.upsize(e,this.height,this.width,r)})}getConfig(){let e={height:this.height,width:this.width},t=super.getConfig();return Object.assign(e,t),e}computeOutputShape(e){e=Ne(e);let t=e.length-3,s=e.length-2;return e[t]=this.height,e[s]=this.width,e}};bc.className="CenterCrop";K(bc);function GF(n,e,t,s){let r=fe(n);if(r.dtype!=="int32"&&(r=ps(r,"int32")),e==="int")return r;let a=r.shape;if(r.rank===0&&(r=Lt(r,-1)),e==="oneHot"&&r.shape[r.shape.length-1]!==1&&(r=Lt(r,-1)),r.rank>2)throw new E(`When outputMode is not int, maximum output rank is 2 Received outputMode ${e} and input shape ${a} which would result in output rank ${r.rank}.`);let i=["multiHot","oneHot"].includes(e),o=r,l;if(typeof s<"u"&&e==="count"?l=Kx(o,s,t,i):l=Kx(o,[],t,i),e!=="tfIdf")return l;if(s)return A(l,s);throw new E("When outputMode is 'tfIdf', weights must be provided.")}var xc=class extends ye{constructor(e){super(e),this.numTokens=e.numTokens,e.outputMode?this.outputMode=e.outputMode:this.outputMode="multiHot"}getConfig(){let e={numTokens:this.numTokens,outputMode:this.outputMode},t=super.getConfig();return Object.assign(e,t),e}computeOutputShape(e){return e=Ne(e),e==null?[this.numTokens]:this.outputMode==="oneHot"&&e[e.length-1]!==1?(e.push(this.numTokens),e):(e[e.length-1]=this.numTokens,e)}call(e,t){return F(()=>{e=fe(e),e.dtype!=="int32"&&(e=ps(e,"int32"));let s;if(typeof t.countWeights<"u"){if(this.outputMode!=="count")throw new E(`countWeights is not used when outputMode !== count.
              Received countWeights=${t.countWeights}`);s=fe(t.countWeights)}let r=En(e),a=fl(e),i=un(this.numTokens,r).bufferSync().get(0),o=Er(a,0).bufferSync().get(0);if(!(i&&o))throw new E(`Input values must be between 0 < values <= numTokens with numTokens=${this.numTokens}`);return GF(e,this.outputMode,this.numTokens,s)})}};xc.className="CategoryEncoding";K(xc);var HF=["bilinear","nearest"],E0=new Set(HF),yc=class extends ye{constructor(e){if(super(e),this.height=e.height,this.width=e.width,e.interpolation)if(E0.has(e.interpolation))this.interpolation=e.interpolation;else throw new E(`Invalid interpolation parameter: ${e.interpolation} is not implemented`);else this.interpolation="bilinear";this.cropToAspectRatio=!!e.cropToAspectRatio}computeOutputShape(e){e=Ne(e);let t=e[2];return[this.height,this.width,t]}getConfig(){let e={height:this.height,width:this.width,interpolation:this.interpolation,cropToAspectRatio:this.cropToAspectRatio},t=super.getConfig();return Object.assign(e,t),e}call(e,t){return F(()=>{let s=[this.height,this.width];if(this.interpolation==="bilinear")return as.resizeBilinear(e,s,!this.cropToAspectRatio);if(this.interpolation==="nearest")return as.resizeNearestNeighbor(e,s,!this.cropToAspectRatio);throw new Error(`Interpolation is ${this.interpolation} but only ${[...E0]} are supported`)})}};yc.className="Resizing";K(yc);var wc=class{constructor(e){this.seed=e}next(){if(this.seed!==void 0)return this.seed++}};wc.className="RandomSeed";var vc=class extends ye{constructor(e){super(e),this.randomGenerator=new wc(e.seed)}getConfig(){let e={seed:this.randomGenerator.seed},t=super.getConfig();return Object.assign(e,t),e}};vc.className="BaseRandomLayer";var jF=["bilinear","nearest"],R0=new Set(jF),kc=class extends vc{constructor(e){super(e);let{factor:t,interpolation:s="bilinear"}=e;if(this.factor=t,Array.isArray(this.factor)&&this.factor.length===2)this.widthLower=this.factor[0],this.widthUpper=this.factor[1];else if(!Array.isArray(this.factor)&&this.factor>0)this.widthLower=-this.factor,this.widthUpper=this.factor;else throw new E(`Invalid factor: ${this.factor}. Must be positive number or tuple of 2 numbers`);if(this.widthLower<-1||this.widthUpper<-1)throw new E(`factor must have values larger than -1. Got: ${this.factor}`);if(this.widthUpper<this.widthLower)throw new E(`factor cannot have upper bound less than lower bound.
        Got upper bound: ${this.widthUpper}.
        Got lower bound: ${this.widthLower}
      `);if(s)if(R0.has(s))this.interpolation=s;else throw new E(`Invalid interpolation parameter: ${s} is not implemented`)}getConfig(){let e={factor:this.factor,interpolation:this.interpolation},t=super.getConfig();return Object.assign(e,t),e}computeOutputShape(e){e=Ne(e);let t=e[2];return[this.imgHeight,-1,t]}call(e,t){return F(()=>{let s=fe(e);this.imgHeight=s.shape[s.shape.length-3];let r=s.shape[s.shape.length-2];this.widthFactor=ko([1],1+this.widthLower,1+this.widthUpper,"float32",this.randomGenerator.next());let a=this.widthFactor.dataSync()[0]*r;a=Math.round(a);let i=[this.imgHeight,a];switch(this.interpolation){case"bilinear":return as.resizeBilinear(e,i);case"nearest":return as.resizeNearestNeighbor(e,i);default:throw new Error(`Interpolation is ${this.interpolation}
          but only ${[...R0]} are supported`)}})}};kc.className="RandomWidth";K(kc);var KF=z();KF.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,n=>{n&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});var A0;(function(n){n[n.DT_INVALID=0]="DT_INVALID",n[n.DT_FLOAT=1]="DT_FLOAT",n[n.DT_DOUBLE=2]="DT_DOUBLE",n[n.DT_INT32=3]="DT_INT32",n[n.DT_UINT8=4]="DT_UINT8",n[n.DT_INT16=5]="DT_INT16",n[n.DT_INT8=6]="DT_INT8",n[n.DT_STRING=7]="DT_STRING",n[n.DT_COMPLEX64=8]="DT_COMPLEX64",n[n.DT_INT64=9]="DT_INT64",n[n.DT_BOOL=10]="DT_BOOL",n[n.DT_QINT8=11]="DT_QINT8",n[n.DT_QUINT8=12]="DT_QUINT8",n[n.DT_QINT32=13]="DT_QINT32",n[n.DT_BFLOAT16=14]="DT_BFLOAT16",n[n.DT_QINT16=15]="DT_QINT16",n[n.DT_QUINT16=16]="DT_QUINT16",n[n.DT_UINT16=17]="DT_UINT16",n[n.DT_COMPLEX128=18]="DT_COMPLEX128",n[n.DT_HALF=19]="DT_HALF",n[n.DT_RESOURCE=20]="DT_RESOURCE",n[n.DT_VARIANT=21]="DT_VARIANT",n[n.DT_UINT32=22]="DT_UINT32",n[n.DT_UINT64=23]="DT_UINT64",n[n.DT_FLOAT_REF=101]="DT_FLOAT_REF",n[n.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",n[n.DT_INT32_REF=103]="DT_INT32_REF",n[n.DT_UINT8_REF=104]="DT_UINT8_REF",n[n.DT_INT16_REF=105]="DT_INT16_REF",n[n.DT_INT8_REF=106]="DT_INT8_REF",n[n.DT_STRING_REF=107]="DT_STRING_REF",n[n.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",n[n.DT_INT64_REF=109]="DT_INT64_REF",n[n.DT_BOOL_REF=110]="DT_BOOL_REF",n[n.DT_QINT8_REF=111]="DT_QINT8_REF",n[n.DT_QUINT8_REF=112]="DT_QUINT8_REF",n[n.DT_QINT32_REF=113]="DT_QINT32_REF",n[n.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",n[n.DT_QINT16_REF=115]="DT_QINT16_REF",n[n.DT_QUINT16_REF=116]="DT_QUINT16_REF",n[n.DT_UINT16_REF=117]="DT_UINT16_REF",n[n.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",n[n.DT_HALF_REF=119]="DT_HALF_REF",n[n.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",n[n.DT_VARIANT_REF=121]="DT_VARIANT_REF",n[n.DT_UINT32_REF=122]="DT_UINT32_REF",n[n.DT_UINT64_REF=123]="DT_UINT64_REF"})(A0||(A0={}));var F0;(function(n){(function(e){e[e.LEGACY=0]="LEGACY",e[e.V1=1]="V1",e[e.V2=2]="V2"})(n.CheckpointFormatVersion||(n.CheckpointFormatVersion={}))})(F0||(F0={}));function qF(n,e){return nv(n,e)}function nv(n,e,t=new Map,s=new Set){if(n==null)return null;if(typeof Blob=="function"&&n instanceof Blob)return n.slice();if(s.has(n))throw new Error("Circular references are not supported.");if(t.has(n))return t.get(n);let r=e(n);if(r.recurse&&r.value!==null)throw new Error("A deep map function may not return both a value and recurse=true.");if(r.recurse)if(gd(n)){let a=Array.isArray(n)?[]:{};s.add(n);for(let i in n){let o=n[i],l=nv(o,e,t,s);a[i]=l}return s.delete(n),n.__proto__&&(a.__proto__=n.__proto__),a}else throw new Error(`Can't recurse into non-iterable type: ${n}`);else return t.set(n,r.value),r.value}function XF(n,e=rv){return sv(n,e)}function sv(n,e,t=new Set){let s=n[0];if(t.has(s))throw new Error("Circular references are not supported.");let r=e(n);if(r.recurse&&r.value!==null)throw new Error("A deep zip function may not return both a value and recurse=true.");if(r.recurse)if(gd(s)){let a=Array.isArray(s)?[]:{};t.add(s);for(let i in s){let o=n.map(u=>u[i]),l=sv(o,e,t);a[i]=l}return t.delete(s),a}else throw new Error(`Can't recurse into non-iterable type: ${s}`);else return r.value}function rv(n){return n===null?null:gd(n[0])?{value:null,recurse:!0}:{value:n,recurse:!1}}function gd(n){let e=!1;if(z().get("IS_BROWSER"))e=n instanceof TextDecoder;else{let{StringDecoder:t}=kd("string_decoder");e=n instanceof t}return n!=null&&!ArrayBuffer.isView(n)&&(Array.isArray(n)||typeof n=="object"&&!(n instanceof Ge)&&!(n instanceof Promise)&&!e)}function YF(n){return n==null||ZF(n)||Array.isArray(n)||typeof n=="object"&&n instanceof Ge||an(n)}function ZF(n){return n===null||typeof n!="object"&&typeof n!="function"}function QF(n){return qF(n,JF)}function JF(n){return n instanceof Ge?{value:n.clone(),recurse:!1}:gd(n)?{value:null,recurse:!0}:{value:n,recurse:!1}}var Ic=class{constructor(e){if(this.capacity=e,this.begin=0,this.end=0,e==null)throw new RangeError("Can't create a ring buffer of unknown capacity.");if(e<1)throw new RangeError("Can't create ring buffer of capacity < 1.");this.data=new Array(e),this.doubledCapacity=2*e}wrap(e){for(;e<0;)e+=this.doubledCapacity;return e%this.doubledCapacity}get(e){if(e<0)throw new RangeError("Can't get item at a negative index.");return this.data[e%this.capacity]}set(e,t){if(e<0)throw new RangeError("Can't set item at a negative index.");this.data[e%this.capacity]=t}length(){let e=this.end-this.begin;return e<0&&(e=this.doubledCapacity+e),e}isFull(){return this.length()===this.capacity}isEmpty(){return this.length()===0}push(e){if(this.isFull())throw new RangeError("Ring buffer is full.");this.set(this.end,e),this.end=this.wrap(this.end+1)}pushAll(e){for(let t of e)this.push(t)}pop(){if(this.isEmpty())throw new RangeError("Ring buffer is empty.");this.end=this.wrap(this.end-1);let e=this.get(this.end);return this.set(this.end,void 0),e}unshift(e){if(this.isFull())throw new RangeError("Ring buffer is full.");this.begin=this.wrap(this.begin-1),this.set(this.begin,e)}shift(){if(this.isEmpty())throw new RangeError("Ring buffer is empty.");let e=this.get(this.begin);return this.set(this.begin,void 0),this.begin=this.wrap(this.begin+1),e}shuffleExcise(e){if(this.isEmpty())throw new RangeError("Ring buffer is empty.");let t=this.wrap(this.begin+e),s=this.get(t);return this.set(t,this.pop()),s}};var Sc=class n extends Ic{constructor(){super(n.INITIAL_CAPACITY)}isFull(){return!1}push(e){super.isFull()&&this.expand(),super.push(e)}unshift(e){super.isFull()&&this.expand(),super.unshift(e)}expand(){let e=this.capacity*2,t=new Array(e),s=this.length();for(let r=0;r<s;r++)t[r]=this.get(this.wrap(this.begin+r));this.data=t,this.capacity=e,this.doubledCapacity=2*this.capacity,this.begin=0,this.end=s}};Sc.INITIAL_CAPACITY=32;function eD(n){return new tf(n)}function tD(n){return new nf(n)}function nD(n,e){return new $c(n,e)}var Wt=class{async toArray(){let e=[],t=await this.next();for(;!t.done;)e.push(t.value),t=await this.next();return e}async toArrayForTest(){let e=this.prefetch(100),t=[],s=await e.next();for(;!s.done;)t.push(s.value),s=await e.next();return t}async resolveFully(){let e=await this.next();for(;!e.done;)e=await this.next()}async resolveWhile(e){let t=await this.next(),s=e(t.value);for(;!t.done&&s;)t=await this.next(),s=e(t.value)}handleErrors(e){return new cf(this,e)}filter(e){return new lf(this,e)}map(e){return new uf(this,e)}mapAsync(e){return new Cc(this,e)}serialMapAsync(e){return new Cc(this,e).serial()}flatmap(e){return new df(this,e)}async forEachAsync(e){return this.map(e).resolveFully()}async serialForEach(e){return this.serialMapAsync(e).resolveWhile(t=>t===!0)}rowMajorBatch(e,t=!0){return new of(this,e,t)}columnMajorBatch(e,t=!0,s=rv){return this.rowMajorBatch(e,t).map(r=>XF(r,s))}concatenate(e,t){return new $c(eD([this,e]),t)}take(e){return e<0||e==null?this:new af(this,e)}skip(e){return e<0||e==null?this:new rf(this,e)}prefetch(e){return new Nc(this,e)}shuffle(e,t){return new pf(this,e,t)}serial(){return new sf(this)}},tf=class extends Wt{constructor(e){super(),this.items=e,this.trav=0}summary(){return`Array of ${this.items.length} items`}async next(){if(this.trav>=this.items.length)return{value:null,done:!0};let e=this.items[this.trav];return this.trav++,{value:QF(e),done:!1}}},nf=class extends Wt{constructor(e){super(),this.nextFn=e}summary(){return"Function call"}async next(){try{return this.nextFn()}catch(e){throw e.message=`Error thrown while iterating through a dataset: ${e.message}`,e}}},sf=class extends Wt{constructor(e){super(),this.upstream=e,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> Serial`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){return this.upstream.next()}},rf=class extends Wt{constructor(e,t){super(),this.upstream=e,this.maxCount=t,this.count=0,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> Skip`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;this.count++<this.maxCount;){let e=await this.upstream.next();if(e.done)return e;we(e.value)}return this.upstream.next()}},af=class extends Wt{constructor(e,t){super(),this.upstream=e,this.maxCount=t,this.count=0}summary(){return`${this.upstream.summary()} -> Take`}async next(){return this.count++>=this.maxCount?{value:null,done:!0}:this.upstream.next()}},of=class extends Wt{constructor(e,t,s=!0){super(),this.upstream=e,this.batchSize=t,this.enableSmallLastBatch=s,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> RowMajorBatch`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){let e=[];for(;e.length<this.batchSize;){let t=await this.upstream.next();if(t.done)return this.enableSmallLastBatch&&e.length>0?{value:e,done:!1}:{value:null,done:!0};e.push(t.value)}return{value:e,done:!1}}},lf=class extends Wt{constructor(e,t){super(),this.upstream=e,this.predicate=t,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> Filter`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;;){let e=await this.upstream.next();if(e.done||this.predicate(e.value))return e;we(e.value)}}},uf=class extends Wt{constructor(e,t){super(),this.upstream=e,this.transform=t}summary(){return`${this.upstream.summary()} -> Map`}async next(){let e=await this.upstream.next();if(e.done)return{value:null,done:!0};let t=Fs(e.value),s=this.transform(e.value),r=Fs(s);for(let a of t)Hm(a,r)||a.dispose();return{value:s,done:!1}}},cf=class extends Wt{constructor(e,t){super(),this.upstream=e,this.handler=t,this.count=0,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> handleErrors`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;;)try{return await this.upstream.next()}catch(e){if(!this.handler(e))return{value:null,done:!0}}}},Cc=class extends Wt{constructor(e,t){super(),this.upstream=e,this.transform=t}summary(){return`${this.upstream.summary()} -> AsyncMap`}async next(){let e=await this.upstream.next();if(e.done)return{value:null,done:!0};let t=Fs(e.value),s=await this.transform(e.value),r=Fs(s);for(let a of t)Hm(a,r)||a.dispose();return{value:s,done:!1}}},hf=class extends Wt{constructor(){super(),this.outputQueue=new Sc,this.lastRead=Promise.resolve({value:null,done:!1})}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;this.outputQueue.length()===0;)if(!await this.pump())return{value:null,done:!0};return{value:this.outputQueue.shift(),done:!1}}},df=class extends hf{constructor(e,t){super(),this.upstream=e,this.transform=t}summary(){return`${this.upstream.summary()} -> Flatmap`}async pump(){let e=await this.upstream.next();if(e.done)return!1;let t=Fs(e.value),s=this.transform(e.value),r=Fs(s);this.outputQueue.pushAll(s);for(let a of t)Hm(a,r)||a.dispose();return!0}},$c=class extends Wt{constructor(e,t){super(),this.baseErrorHandler=t,this.lastRead=null,this.iterator=null,this.moreIterators=e}summary(){return"TODO: fill in upstream of chained summaries -> Chained"}async next(){return this.lastRead=this.readFromChain(this.lastRead),this.lastRead}async readFromChain(e){if(await e,this.iterator==null){let s=await this.moreIterators.next();if(s.done)return{value:null,done:!0};this.iterator=s.value,this.baseErrorHandler!=null&&(this.iterator=this.iterator.handleErrors(this.baseErrorHandler))}let t=await this.iterator.next();return t.done?(this.iterator=null,this.readFromChain(e)):t}},D0;(function(n){n[n.FAIL=0]="FAIL",n[n.SHORTEST=1]="SHORTEST",n[n.LONGEST=2]="LONGEST"})(D0||(D0={}));var Nc=class extends Wt{constructor(e,t){super(),this.upstream=e,this.bufferSize=t,this.buffer=new Ic(t)}summary(){return`${this.upstream.summary()} -> Prefetch`}refill(){for(;!this.buffer.isFull();){let e=this.upstream.next();this.buffer.push(e)}}next(){return this.refill(),this.buffer.shift()}},pf=class extends Nc{constructor(e,t,s){super(e,t),this.upstream=e,this.windowSize=t,this.upstreamExhausted=!1,this.random=vo.alea(s||It().toString()),this.lastRead=Promise.resolve({value:null,done:!1})}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}randomInt(e){return Math.floor(this.random()*e)}chooseIndex(){return this.randomInt(this.buffer.length())}async serialNext(){for(this.upstreamExhausted||this.refill();!this.buffer.isEmpty();){let e=this.chooseIndex(),t=await this.buffer.shuffleExcise(e);if(t.done)this.upstreamExhausted=!0;else return this.refill(),t}return{value:null,done:!0}}};var Tc=class{constructor(){this.size=null}batch(e,t=!0){let s=this;k(e>0,()=>`batchSize needs to be positive, but it is
      ${e}`);let r;return this.size===1/0||this.size==null?r=this.size:t?r=Math.ceil(this.size/e):r=Math.floor(this.size/e),Pn(async()=>(await s.iterator()).columnMajorBatch(e,t,sD),r)}concatenate(e){let t=this,s;return this.size===1/0||e.size===1/0?s=1/0:this.size!=null&&e.size!=null?s=this.size+e.size:s=null,Pn(async()=>(await t.iterator()).concatenate(await e.iterator()),s)}filter(e){let t=this,s;return this.size===1/0?s=1/0:s=null,Pn(async()=>(await t.iterator()).filter(r=>F(()=>e(r))),s)}async forEachAsync(e){return(await this.iterator()).forEachAsync(e)}map(e){let t=this;return Pn(async()=>(await t.iterator()).map(s=>F(()=>e(s))),this.size)}mapAsync(e){let t=this;return Pn(async()=>(await t.iterator()).mapAsync(e),this.size)}prefetch(e){if(e==null)throw new RangeError("`Dataset.prefetch()` requires bufferSize to be specified.");let t=this;return Pn(async()=>(await t.iterator()).prefetch(e),this.size)}repeat(e){let t=this,s;return this.size!=null&&e>0?s=this.size*e:e===0?s=0:this.size!=null&&(e===void 0||e<0)?s=1/0:s=null,Pn(async()=>{let r=tD(async()=>({value:await t.iterator(),done:!1}));return nD(r.take(e))},s)}skip(e){let t=this,s;return this.size!=null&&e>=0&&this.size>=e?s=this.size-e:this.size!=null&&(this.size<e||e===void 0||e<0)?s=0:s=null,Pn(async()=>(await t.iterator()).skip(e),s)}shuffle(e,t,s=!0){if(e==null||e<0)throw this.size==null?new RangeError("`Dataset.shuffle()` requires bufferSize to be specified."):new RangeError(`\`Dataset.shuffle()\` requires bufferSize to be specified.  If your data fits in main memory (for regular JS objects), and/or GPU memory (for \`tf.Tensor\`s), consider setting bufferSize to the dataset size (${this.size} elements)`);let r=this,a=vo.alea(t||It().toString());return Pn(async()=>{let i=a.int32();return s&&(i+=a.int32()),(await r.iterator()).shuffle(e,i.toString())},this.size)}take(e){let t=this,s;return this.size!=null&&this.size>e?s=e:this.size!=null&&this.size<=e?s=this.size:s=null,Pn(async()=>(await t.iterator()).take(e),s)}async toArray(){if(this.size===1/0)throw new Error("Can not convert infinite data stream to array.");return(await this.iterator()).toArray()}async toArrayForTest(){if(this.size===1/0)throw new Error("Can not convert infinite data stream to array.");return(await this.iterator()).toArrayForTest()}};Tc.MAX_BUFFER_SIZE=1e4;function Pn(n,e=null){return new class extends Tc{constructor(){super(...arguments),this.size=e}async iterator(){return n()}}}function sD(n){if(n===null)return null;let e=n[0];return YF(e)?{value:rD(n),recurse:!1}:{value:null,recurse:!0}}function rD(n){if(n.length===0)throw new Error("Can't make a batch of zero elements.");return n[0]instanceof Ge?An(n):jt(n)}function ae(n,e){Array.isArray(n)||(n=[n]),n.forEach(t=>{t!=null&&k(t.dtype!=="complex64",()=>`${e} does not support complex64 tensors in the CPU backend.`)})}var aD=V1,Ec=class n extends Ga{nextDataId(){return n.nextDataId++}constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new al(this,ze())}write(e,t,s){this.firstUse&&(this.firstUse=!1,z().get("IS_NODE")&&tn(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let r={id:this.nextDataId()};return this.data.set(r,{values:e,dtype:s,refCount:1}),r}makeTensorInfo(e,t,s){let r;if(t==="string"&&s!=null&&s.length>0&&wi(s[0])){let a=s.map(i=>Ns(i));r=this.write(a,e,t)}else r=this.write(s,e,t);return{dataId:r,shape:e,dtype:t}}refCount(e){return this.data.has(e)?this.data.get(e).refCount:0}incRef(e){let t=this.data.get(e);t.refCount++}decRef(e){if(this.data.has(e)){let t=this.data.get(e);t.refCount--}}move(e,t,s,r,a){this.data.set(e,{values:t,dtype:r,refCount:a})}numDataIds(){return this.data.numDataIds()}async read(e){return this.readSync(e)}readSync(e){let{dtype:t,complexTensorInfos:s}=this.data.get(e);if(t==="complex64"){let r=this.readSync(s.real.dataId),a=this.readSync(s.imag.dataId);return hs(r,a)}return vI(this.data.get(e).values,t)}bufferSync(e){let t=this.readSync(e.dataId);if(e.dtype==="string")try{let s=t.map(r=>As(r));return ve(e.shape,e.dtype,s)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return ve(e.shape,e.dtype,t)}makeOutput(e,t,s){return ze().makeTensorFromTensorInfo(this.makeTensorInfo(t,s,e),this)}disposeData(e,t=!1){if(this.data.has(e)){if(this.data.get(e).refCount--,!t&&this.data.get(e).refCount>0)return!1;let{complexTensorInfos:s}=this.data.get(e);s!=null&&(this.disposeData(s.real.dataId,!0),this.disposeData(s.imag.dataId,!0)),this.data.delete(e)}return!0}disposeIntermediateTensorInfo(e){this.disposeData(e.dataId)}async time(e){let t=It();return e(),{kernelMs:It()-t}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(e){ae([e],"where");let t=this.readSync(e.dataId);return aD(e.shape,t)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};Ec.nextDataId=0;function av(n){let e=new Float32Array(n.length);for(let t=0;t<n.length;++t)e[t]=Math.abs(n[t]);return e}var iD=n=>{let{x:e}=n.inputs,t=n.backend;ae(e,"abs");let s=new Float32Array(V(e.shape)),r=t.data.get(e.dataId).values;return s=av(r),t.makeOutput(s,e.shape,e.dtype)},oD={kernelName:Jc,backendName:"cpu",kernelFunc:iD};function it(n){return(e,t,s,r,a)=>{let i=be(e,t),o=i.length,l=le(i),u=V(i),c=St(a,u),h=e.length,d=t.length,p=le(e),f=le(t),g=ta(e,i),b=ta(t,i);if(g.length+b.length===0)for(let m=0;m<c.length;++m)c[m]=n(s[m%s.length],r[m%r.length]);else for(let m=0;m<c.length;++m){let x=ga(m,o,l),y=x.slice(-h);g.forEach(S=>y[S]=0);let w=jn(y,h,p),v=x.slice(-d);b.forEach(S=>v[S]=0);let I=jn(v,d,f);c[m]=n(s[w],r[I])}return[c,i]}}function Kt(n){let{inputs:e,backend:t}=n,{real:s,imag:r}=e,a=t.data.get(s.dataId).values,i=t.data.get(r.dataId).values,o=t.makeTensorInfo(s.shape,"complex64"),l=t.data.get(o.dataId);return l.complexTensorInfos={real:t.makeTensorInfo(s.shape,"float32",a),imag:t.makeTensorInfo(r.shape,"float32",i)},o}var lD={kernelName:um,backendName:"cpu",kernelFunc:Kt};function Rc(n,e,t="float32"){if(t==="complex64"){let r=Rc(n,e,"float32"),a=Rc(n,e,"float32");return Kt({inputs:{real:r,imag:a},backend:n})}let s=Ct(V(e),t);return n.makeTensorInfo(e,t,s)}function Jn(n){let{inputs:e,backend:t}=n,{x:s}=e;return t.incRef(s.dataId),{dataId:s.dataId,shape:s.shape,dtype:s.dtype}}var uD={kernelName:Wi,backendName:"cpu",kernelFunc:Jn};function kr(n){let{inputs:e,backend:t}=n,{input:s}=e,r=t.data.get(s.dataId).complexTensorInfos.real,a=t.data.get(r.dataId).values;return t.makeTensorInfo(r.shape,r.dtype,a)}var cD={kernelName:Dm,backendName:"cpu",kernelFunc:kr};function iv(n,e,t,s){if(s==="int32"){let r=Int32Array.from(n);return[e,"int32",r]}if(s==="bool"){let r=Tr([0],t),[a,i]=it((o,l)=>o!==l?1:0)(e,[],n,r,"bool");return[i,"bool",a]}throw new Error(`Error in Cast: failed to cast ${t} to ${s}`)}function Bs(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{dtype:a}=s;if(a==="complex64"){if(r.dtype==="complex64")return Jn({inputs:{x:r},backend:t});let c=Rc(t,r.shape,r.dtype),h=Bs({inputs:{x:r},backend:t,attrs:{dtype:"float32"}}),d=Kt({inputs:{real:h,imag:c},backend:t});return t.disposeIntermediateTensorInfo(c),t.disposeIntermediateTensorInfo(h),d}if(r.dtype==="complex64"){let c=kr({inputs:{input:r},backend:t}),h=Bs({inputs:{x:c},backend:t,attrs:{dtype:a}});return t.disposeIntermediateTensorInfo(c),h}if(!by(r.dtype,a)){let c=Jn({inputs:{x:r},backend:t});return{dataId:c.dataId,shape:c.shape,dtype:a}}let i=t.data.get(r.dataId).values,[o,l,u]=iv(i,r.shape,r.dtype,a);return t.makeTensorInfo(o,l,u)}var hD={kernelName:Ti,backendName:"cpu",kernelFunc:Bs};function ft(n,e,t,s){return t==null?({inputs:r,backend:a})=>{let{a:i,b:o}=r,l=a;ae([i,o],n);let u=l.data.get(i.dataId).values,c=l.data.get(o.dataId).values,h=i.dtype==="string"?ds(u):u,d=i.dtype==="string"?ds(c):c,p=s||i.dtype,[f,g]=e(i.shape,o.shape,h,d,p);return l.makeTensorInfo(g,p,f)}:({inputs:r,backend:a})=>{let{a:i,b:o}=r,l=a;if(i.dtype==="complex64"||o.dtype==="complex64"){let u=Bs({inputs:{x:i},backend:l,attrs:{dtype:"complex64"}}),c=l.data.get(u.dataId),h=c.complexTensorInfos.real,d=c.complexTensorInfos.imag,p=l.data.get(h.dataId).values,f=l.data.get(d.dataId).values,g=Bs({inputs:{x:o},backend:l,attrs:{dtype:"complex64"}}),b=l.data.get(g.dataId),m=b.complexTensorInfos.real,x=b.complexTensorInfos.imag,y=l.data.get(m.dataId).values,w=l.data.get(x.dataId).values,[v,I,S]=t(i.shape,o.shape,p,f,y,w),C=l.makeTensorInfo(S,"float32",v),$=l.makeTensorInfo(S,"float32",I),T=Kt({inputs:{real:C,imag:$},backend:l});return l.disposeIntermediateTensorInfo(u),l.disposeIntermediateTensorInfo(g),l.disposeIntermediateTensorInfo(C),l.disposeIntermediateTensorInfo($),T}else{let u=l.data.get(i.dataId).values,c=l.data.get(o.dataId).values,h=s||i.dtype,[d,p]=e(i.shape,o.shape,u,c,h);return l.makeTensorInfo(p,h,d)}}}function ux(n){return(e,t,s,r,a,i)=>{let o=be(e,t),l=V(o),u=o.length,c=le(o),h=St("float32",l),d=St("float32",l),p=ta(e,o),f=ta(t,o),g=hs(s,r),b=hs(a,i),m=e.length,x=le(e),y=t.length,w=le(t);if(p.length+f.length===0)for(let v=0;v<h.length;v++){let I=v%g.length,S=v%b.length,C=n(g[I*2],g[I*2+1],b[S*2],b[S*2+1]);h[v]=C.real,d[v]=C.imag}else for(let v=0;v<h.length;v++){let I=ga(v,u,c),S=I.slice(-m);p.forEach(M=>S[M]=0);let C=jn(S,m,x),$=I.slice(-y);f.forEach(M=>$[M]=0);let T=jn($,y,w),O=n(g[C*2],g[C*2+1],b[T*2],b[T*2+1]);h[v]=O.real,d[v]=O.imag}return[h,d,o]}}var ov=it((n,e)=>n+e),dD=ux((n,e,t,s)=>({real:n+t,imag:e+s})),ua=ft(ma,ov,dD),pD={kernelName:ma,backendName:"cpu",kernelFunc:ua};function cx(n,e,t,s,r){let a=V(s),i=Ct(r,t);for(let o=0;o<n.length;o++){let l=n[o];if(l<0)throw new Error("Input x must be non-negative!");l>=r||(a>0?i[l]+=e[o]:i[l]+=1)}return i}function lv(n,e,t,s=!1){let r=n.shape[0],a=n.shape[1],i=ve([r,t],e.dtype);for(let o=0;o<r;o++)for(let l=0;l<a;l++){let u=n.get(o,l);if(u<0)throw new Error("Input x must be non-negative!");u>=t||(s?i.set(1,o,u):e.size>0?i.set(i.get(o,u)+e.get(o,l),o,u):i.set(i.get(o,u)+1,o,u))}return i}var uv=it((n,e)=>n&e),fD=ft(lm,uv),gD={kernelName:lm,backendName:"cpu",kernelFunc:fD};function es(n){return(e,t,s)=>{let r=et(t,e.length);for(let a=0;a<e.length;++a)r[a]=n(e[a],s);return r}}function De(n,e,t){let s=es(e);return qs(n,s,t)}function qs(n,e,t){return({inputs:s,attrs:r,backend:a})=>{let{x:i}=s;ae(i,n);let o=a,l=o.data.get(i.dataId).values,u;if(i.dtype==="string"){if(!Array.isArray(l))throw new Error("String tensor's value was not an instance of Array");u=ds(l)}else u=l;let c=t||i.dtype,h=e(u,c,r);return o.makeTensorInfo(i.shape,c,h)}}var cv=es(n=>Math.ceil(n)),mD=qs(Ei,cv),bD={kernelName:Ei,backendName:"cpu",kernelFunc:mD};function hv(n,e,t,s){let r=et(t,V(e));if(s&&t!=="string"){let a=0;n.forEach(i=>{let o=V(i.shape);r.set(i.vals,a),a+=o})}else{let a=0;n.forEach(i=>{let o=t==="string"?ds(i.vals):i.vals,l=0;for(let u=0;u<i.shape[0];++u){let c=u*e[1]+a;for(let h=0;h<i.shape[1];++h)r[c+h]=o[l++]}a+=i.shape[1]})}return r}var dv=it((n,e)=>n===e?1:0),pv=ft(fh,dv,null,"bool"),xD={kernelName:fh,backendName:"cpu",kernelFunc:pv};var fv=es(n=>Math.exp(n)),gv=qs(Mi,fv,"float32"),yD={kernelName:Mi,backendName:"cpu",kernelFunc:gv};var mv=es(n=>Math.expm1(n)),wD=qs(Li,mv),vD={kernelName:Li,backendName:"cpu",kernelFunc:wD};var bv=es(n=>Math.floor(n)),kD=qs(zi,bv),ID={kernelName:zi,backendName:"cpu",kernelFunc:kD};var xv=it((n,e)=>Math.floor(n/e)),SD=ft(Pi,xv,null,"int32"),CD={kernelName:Pi,backendName:"cpu",kernelFunc:SD};function yv(n,e,t,s,r,a,i,o,l){let u=ve([s,a],t);for(let c=0;c<s;c++){let h=[],d=0;for(let p=0;p<r;p++){let f=n[c*r+p];d+=f*i[p],h.push(f)}if(d<0||d>=l/a)throw new Error(`Invalid indices: ${h} does not index into ${o}`);for(let p=0;p<a;p++)u.values[c*a+p]=e.get(...e.indexToLoc(d*a+p))}return u}function wv(n,e,t){let s=ve(t,n.dtype);for(let r=0;r<s.size;++r){let a=s.indexToLoc(r).slice(),i=a[0],o=a[2],l=e.locToIndex([i,o]);a[2]=e.values[l];let u=n.locToIndex(a);0<=u&&u<n.values.length&&(s.values[r]=n.values[u])}return s}var vv=it((n,e)=>n>e?1:0),$D=ft(xh,vv,null,"bool"),ND={kernelName:xh,backendName:"cpu",kernelFunc:$D};var kv=it((n,e)=>n>=e?1:0),TD=ft(Bi,kv,null,"bool"),ED={kernelName:Bi,backendName:"cpu",kernelFunc:TD};var Iv=it((n,e)=>n<e?1:0),RD=ft(wh,Iv,null,"bool"),AD={kernelName:wh,backendName:"cpu",kernelFunc:RD};var Sv=it((n,e)=>n<=e?1:0),FD=ft(vh,Sv,null,"bool"),DD={kernelName:vh,backendName:"cpu",kernelFunc:FD};function Cv(n,e,t){let s=(e-n)/(t-1),r=Ct(t,"float32");r[0]=n;for(let a=1;a<r.length;a++)r[a]=r[a-1]+s;return r}var $v=es(n=>Math.log(n)),_D=qs(Hi,$v),OD={kernelName:Hi,backendName:"cpu",kernelFunc:_D};function Nv(n,e,t,s){let r=St(s,V(t));for(let a=0;a<r.length;++a){let i=a*e,o=n[i];for(let l=0;l<e;++l){let u=n[i+l];(Number.isNaN(u)||u>o)&&(o=u)}r[a]=o}return r}var Tv=it((n,e)=>Math.max(n,e)),MD=ft(Ki,Tv),LD={kernelName:Ki,backendName:"cpu",kernelFunc:MD};var Ev=it((n,e)=>Math.min(n,e)),zD=ft(qi,Ev),PD={kernelName:qi,backendName:"cpu",kernelFunc:zD};var hx=it((n,e)=>n*e),BD=ux((n,e,t,s)=>({real:n*t-e*s,imag:n*s+e*t})),md=ft(Yi,hx,BD),WD={kernelName:Yi,backendName:"cpu",kernelFunc:md};function Rv(n,e,t){let s=Vs(-1,t);return hx([],e,s,n,t)}function UD(n){let{inputs:e,backend:t}=n,{x:s}=e;ae(s,"neg");let r=t.data.get(s.dataId).values,[a,i]=Rv(r,s.shape,s.dtype);return t.makeTensorInfo(i,s.dtype,a)}var VD={kernelName:Fh,backendName:"cpu",kernelFunc:UD};var Av=it((n,e)=>n!==e?1:0),GD=ft(Dh,Av,null,"bool"),HD={kernelName:Dh,backendName:"cpu",kernelFunc:GD};function dx(n,e,t,s,r){let a=e.length,i=V(e),o=le(e),l=le(r),u=St(t,V(r));for(let c=0;c<i;++c){let h=ga(c,a,o),d=new Array(h.length);for(let f=0;f<d.length;f++)d[f]=h[s[f]];let p=jn(d,a,l);u[p]=n[c]}return u}function Ut(n){let{inputs:e,attrs:t,backend:s}=n,{x:r}=e,{perm:a}=t;ae(r,"transpose");let i=r.shape.length,o=new Array(i);for(let c=0;c<o.length;c++)o[c]=r.shape[a[c]];let l=s.data.get(r.dataId).values,u=dx(l,r.shape,r.dtype,a,o);return{dataId:s.write(u,o,r.dtype),shape:o,dtype:r.dtype}}var jD={kernelName:Kr,backendName:"cpu",kernelFunc:Ut};function Fv(n,e,t,s){let[r,a]=xt(n,s),i=Yt(e,"int32"),o=Ct(V(r),i),l=V(a);for(let u=0;u<o.length;++u){let c=u*l,h=1;for(let d=0;d<l;++d)h*=t[c+d];o[u]=h}return{outVals:o,outShape:r,outDtype:i}}function KD(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,keepDims:i}=s;ae(r,"prod");let o=r.shape.length,l=ke(a,r.shape),u=Qe(l,o),c=l,h=r,d=[];u!=null&&(h=Ut({inputs:{x:r},backend:t,attrs:{perm:u}}),d.push(h),c=rt(c.length,o));let p=t.data.get(h.dataId).values,{outVals:f,outShape:g,outDtype:b}=Fv(h.shape,h.dtype,p,c),m=g;return i&&(m=lt(g,l)),d.forEach(x=>t.disposeIntermediateTensorInfo(x)),t.makeTensorInfo(m,b,f)}var qD={kernelName:Ph,backendName:"cpu",kernelFunc:KD};function XD(n,e,t){n.forEach((s,r)=>{if(s<0||s>=t){let a=ga(r,e.length,le(e)).join(",");throw new Error(`indices[${a}] = ${s} is not in [0, ${t})`)}})}function YD(n,e){for(let t=0;t<n.length;++t){let s=n[t],r=t===n.length-1?e:n[t+1].length;if(s.length===0)throw new Error("Ragged splits may not be empty");if(s[0]<0)throw new Error("Ragged splits must be non-negative");if(s[s.length-1]>r)throw new Error("Ragged splits must not point past values");for(let a=1;a<s.length;++a)if(s[a-1]>s[a])throw new Error("Ragged splits must be sorted in ascending order")}}function ZD(n,e,t,s){let r=[],a=0,i=e.length-1+t.length,o=new Array(i).fill(null).map(()=>[0]);YD(t,s);let l=1;for(let u=0;u<e.length-1;++u){l*=e[u];let c=e[u+1];for(let h=1;h<l+1;++h)o[u].push(h*c)}for(let u=0;u<n.length;++u){let c=n[u],h=n[u]+1;for(let d=0;d<t.length;++d){let p=t[d],f=d+e.length-1;if(f>=0){let g=o[f],b=g[g.length-1]-p[c];for(let m=c;m<h;++m)o[f].push(p[m+1]+b)}c=p[c],h=p[h]}h!==c&&(r.push([c,h]),a+=h-c)}return{outSplits:o,valueSlices:r,numValues:a}}function QD(n){let e=[];for(let t=0;t<n.length;++t){let s=n[t].length,r=et("int32",s);e.push(r),n[t].forEach((a,i)=>r[i]=a)}return e}function _0(n,e){let t=n.slice(0,e);for(;t.length<e;)t.push(1);for(let s=e;s<n.length;s++)t[e-1]*=n[s];return t}function JD(n,e,t,s,r,a){let i=_0(e,2)[1],o=_0(a,2)[1],l=0;for(let u of t)for(let c=u[0];c<u[1];++c){for(let h=0;h<s;++h)r[l*o+h]=n[c*i+h];++l}}function e_(n,e,t,s,r){let a=e.slice();a[0]=r;let i=et(t,V(a)),o=n.length,l=o===0?0:o/e[0];return JD(n,e,s,l,i,a),[i,a]}function Dv(n,e,t,s,r,a,i,o){if(n.length===0)throw new Error("paramsNestedSplits must be non empty");if(e[0].length===0)throw new Error("Split tensors must not be scalars");let l=e[0][0]-1;if(XD(a,i,l),s.length===0)throw new Error("params.rank must be nonzero");let u=s[0],{outSplits:c,valueSlices:h,numValues:d}=ZD(a,i,n,u),p=QD(c),f=e_(t,s,r,h,d);return[p,f[0],f[1]]}var O0=2147483647;function _v(n,e,t,s,r,a,i){if(e.length>1)throw new Error("starts must be a scalar or vector");if(r.length>1)throw new Error("limits must be a scalar or vector");if(i.length>1)throw new Error("deltas must be a scalar or vector");let o=e.length===0,l=r.length===0,u=i.length===0,c=[];o||c.push(e[0]),l||c.push(r[0]),u||c.push(i[0]);for(let b=1;b<c.length;++b)if(c[b]!==c[b-1])throw new Error("starts, limits, and deltas must have the same shape");let h=c.length===0?1:c[0],d=et("int32",h+1);d[0]=0;for(let b=0;b<h;++b){let m=o?n[0]:n[b],x=l?s[0]:s[b],y=u?a[0]:a[b];if(y===0)throw new Error("Requires delta != 0");let w;if(y>0&&x<m||y<0&&x>m)w=0;else if(w=Math.ceil(Math.abs((x-m)/y)),w>O0)throw new Error(`Requires ((limit - start) / delta) <= ${O0}`);d[b+1]=d[b]+w}let p=d[h],f=et(t,p),g=0;for(let b=0;b<h;++b){let m=d[b+1]-d[b],x=o?n[0]:n[b],y=u?a[0]:a[b];for(let w=0;w<m;++w)f[g++]=x,x+=y}return[d,f]}var dn=$n,ff=class n{constructor(e,t,s,r,a,i,o,l,u,c){this.shape=e,this.shapeShape=t,this.values=s,this.valuesShape=r,this.valuesDType=a,this.defaultValue=i,this.defaultValueShape=o,this.rowPartitionValues=l,this.rowPartitionValuesShapes=u,this.rowPartitionTypes=nw(c),this.raggedRank=sw(this.rowPartitionTypes)}getRowPartitionTypeByDimension(e){return this.rowPartitionTypes[0]===dn.FIRST_DIM_SIZE?this.rowPartitionTypes[e+1]:this.rowPartitionTypes[e]}getRowPartitionTensor(e){return this.rowPartitionTypes[0]===dn.FIRST_DIM_SIZE?this.rowPartitionValues[e+1]:this.rowPartitionValues[e]}getMaxWidth(e){let t=this.getRowPartitionTensor(e-1);switch(this.getRowPartitionTypeByDimension(e-1)){case dn.VALUE_ROWIDS:return n.getMaxWidthValueRowID(t);case dn.ROW_SPLITS:return n.getMaxWidthRowSplit(t);default:throw new Error(`Cannot handle partition type ${dn[this.getRowPartitionTypeByDimension(e-1)]}`)}}static getMaxWidthRowSplit(e){let t=e.length;if(t===0||t===1)return 0;let s=0;for(let r=0;r<t-1;++r){let a=e[r+1]-e[r];a>s&&(s=a)}return s}static getMaxWidthValueRowID(e){let t=e.length;if(t===0)return 0;let s=0,r=e[0],a=0;for(let i=1;i<t;++i){let o=e[i];o!==r&&(r=o,a=Math.max(i-s,a),s=i)}return Math.max(t-s,a)}tensorShapeFromTensor(e,t,s=!0){if(t.length===0){if(e[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return L0(e,s)}calculateOutputSize(e){let t=this.valuesShape,s=this.defaultValueShape;rw(s,t);let r=this.tensorShapeFromTensor(this.shape,this.shapeShape),a=tw(this.raggedRank,r,t);a[0]<0&&(a[0]=e);for(let i=1;i<=this.raggedRank;++i)a[i]<0&&(a[i]=this.getMaxWidth(i));return a}calculateFirstParentOutputIndex(e,t,s){let r=Math.min(e,s),a=[],i=0;for(let o=0;o<r;++o,i+=t)a.push(i);for(let o=r;o<e;++o)a.push(-1);return k(a.length===e,()=>"Final length of result must be equal to firstDimension."),a}calculateOutputIndexRowSplit(e,t,s,r){let a=e.length,i=[];for(let o=0;o<a-1;++o){let l=e[o+1]-e[o],u=Math.min(r,l),c=t[o];c===-1&&(u=0);for(let h=0;h<u;++h)i.push(c),c+=s;for(let h=0;h<l-u;++h)i.push(-1)}if(a>0&&i.length!==e[a-1])throw new Error("Invalid row split size.");return i}calculateOutputIndexValueRowID(e,t,s,r){let a=e.length,i=[];if(a===0)return[];let o=0,l=e[0];if(l>=t.length)throw new Error(`Got currentValueRowId=${l}, which is not less than ${t.length}`);let u=t[l];i.push(u);for(let c=1;c<a;++c){let h=e[c];if(h===l)u>=0&&(++o,o<r?u+=s:u=-1);else{if(o=0,l=h,h>=t.length)throw new Error(`Got nextValueRowId=${h} which is not less than ${t.length}`);u=t[h]}i.push(u)}if(i.length!==e.length)throw new Error("Invalid row ids.");return i}calculateOutputIndex(e,t,s,r){let a=this.getRowPartitionTensor(e),i=this.getRowPartitionTypeByDimension(e);switch(i){case dn.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(a,t,s,r);case dn.ROW_SPLITS:if(a.length-1>t.length)throw new Error(`Row partition size is greater than output size: ${a.length-1} > ${t.length}`);return this.calculateOutputIndexRowSplit(a,t,s,r);default:throw new Error(`Unsupported partition type: ${dn[i]}`)}}getFirstDimensionSize(){let e=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let t=this.rowPartitionTypes[0];switch(t){case dn.FIRST_DIM_SIZE:return e[0];case dn.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case dn.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${dn[t]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),t=this.calculateOutputSize(e),s=new Array(this.raggedRank+1);s[s.length-1]=1;for(let i=s.length-2;i>=0;--i)s[i]=s[i+1]*t[i+1];let r=L0(t,!1),a=et(this.valuesDType,V(r));if(s[0]*t[0]>0){let i=this.calculateFirstParentOutputIndex(e,s[0],t[0]);for(let o=1;o<=this.raggedRank;++o)i=this.calculateOutputIndex(o-1,i,s[o],t[o]);this.setOutput(this.raggedRank,i,a,r)}return[r,a]}setOutput(e,t,s,r){if(s.length===0)return;let a=this.values,i=s,o=r.slice();o=o.slice(e+1);let l=V(o),u=t.length,c=this.defaultValue;if(c.length!==l&&c.length!==1){let f=this.defaultValueShape;F(()=>{let g=D(c,f);c=Wa(g,o).dataSync()})}let h=0,d=0,p=0;for(let f=0;f<=u;++f){let g=f<u?t[f]:-1;if(g===p){++p;continue}if(d<p){let b=a.subarray(h*l),m=i.subarray(d*l),x=(p-d)*l;M0(m,b,x)}if(f>=u){let b=s.length;g=Math.floor(b/l)}if(g>p)if(this.defaultValue.length===1)i.subarray(p*l,g*l).fill(this.defaultValue[0]),p=g;else for(;g>p;){let b=i.slice(p*l);M0(b,c,l),++p}g<0?(h=f+1,d=p):(h=f,d=p,p=d+1)}}};function M0(n,e,t){for(let s=0;s<t;s++)n[s]=e[s]}function L0(n,e){let t=[];for(let s of n){if(s<0){if(!e)throw new Error(`Dimension ${s} must be >= 0`);if(s<-1)throw new Error(`Dimension ${s} must be >= -1`);s=-1}t.push(s)}return t}function Ov(n,e,t,s,r,a,i,o,l,u){return new ff(n,e,t,s,r,a,i,o,l,u).compute()}function Mv(n,e,t,s){let r=n===e,a=n<e&&t<0,i=e<n&&t>1;if(r||a||i)return Ct(0,s);let o=Math.abs(Math.ceil((e-n)/t)),l=Ct(o,s);e<n&&t===1&&(t=-1),l[0]=n;for(let u=1;u<l.length;u++)l[u]=l[u-1]+t;return l}var Lv=es(n=>1/Math.sqrt(n)),t_=qs(no,Lv),n_={kernelName:no,backendName:"cpu",kernelFunc:t_};function ir(n,e,t,s,r,a,i,o,l,u){let c=[s/r,r],h=n.values,d=e.values;if(s===0)return ve(t,e.dtype);let p=l instanceof ct?l:ve(c,e.dtype);typeof l=="string"||typeof l=="number"?p.values.fill(l):typeof l=="boolean"&&p.values.fill(+l);for(let f=0;f<a;f++){let g=[],b=0;for(let m=0;m<i;m++){let x=h[f*i+m];g.push(x),b+=x*o[m]}if(b<0||b>=s/r)throw new Error(`Invalid indices: ${g} does not index into ${t}`);for(let m=0;m<r;m++)u?p.values[b*r+m]+=d[f*r+m]:p.values[b*r+m]=e.rank===0?d[0]:d[f*r+m]}return p}var s_=es(n=>1/(1+Math.exp(-n))),zv=De(oo,n=>1/(1+Math.exp(-n))),r_={kernelName:oo,backendName:"cpu",kernelFunc:zv};function Pv(n,e,t,s,r){let a=Fb(s,e,t),i=V(t),o=le(s);if(a){let h=Db(e,o);return r==="string"?n.slice(h,h+i):n.subarray(h,h+i)}let l=r==="string"?ds(n):n,u=ve(s,r,l),c=ve(t,r);for(let h=0;h<c.size;++h){let d=c.indexToLoc(h),p=d.map((f,g)=>f+e[g]);c.set(u.get(...p),...d)}return r==="string"?Sw(c.values):c.values}function Ir(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{begin:a,size:i}=s;ae(r,"slice");let[o,l]=ad(r,a,i);Rb(r,o,l);let u=t.data.get(r.dataId).values,c=Pv(u,o,l,r.shape,r.dtype);return t.makeTensorInfo(l,r.dtype,c)}var a_={kernelName:Hh,backendName:"cpu",kernelFunc:Ir};function Bv(n,e,t,s,r,a,i){let o=e[0],l=a[0],u=new Array(l),c=new Array(o),h=e[1];if(l===0){if(o!==0)throw new Error(hw(o));let b=et(t,0),m=et(r,0);return[b,[0,h],m,u,c]}let d=!0,p=0,f=new Array(l).fill(0);for(let b=0;b<o;++b){let m=n[b*h];if(m<0)throw new Error(dw(b,m));if(m>=l)throw new Error(pw(b,m,l));++f[m],d=d&&m>=p,p=m}let g=!0;for(let b=0;b<l;++b){let m=f[b]===0;u[b]=m,g=g&&!m,f[b]=Math.max(f[b],1),b>0&&(f[b]+=f[b-1])}if(g&&d){let b=n,m=s;for(let x=0;x<o;++x)c[x]=x;return[b,[o,h],m,u,c]}else{let b=f[l-1],m=et(t,b*h),x=et(r,b),y=new Array(l).fill(0);for(let w=0;w<o;++w){let v=n[w*h],I=y[v],S=(v===0?0:f[v-1])+I;y[v]++;for(let C=0;C<h;++C)m[S*h+C]=n[w*h+C];x[S]=s[w],c[w]=S}for(let w=0;w<l;++w)if(y[w]===0){let v=w===0?0:f[w-1];m[v*h+0]=w;for(let I=1;I<h;++I)m[v*h+I]=0;x[v]=i}return[m,[b,h],x,u,c]}}function Wv(n,e,t,s,r){let a=V(s),i=e[0],o=r.length,l=[],u=1,c=-1;for(let g=0;g<o;++g){let b=r[g];if(b===-1){if(c!==-1)throw new Error(fw(c,g));c=g,l.push(1)}else{if(b<0)throw new Error(gw(g,b));u*=b,l.push(b)}}if(c!==-1){if(u<=0)throw new Error(mw());let g=Math.trunc(a/u);if(u*g!==a)throw new Error(bw(s,l));l[c]=g}if(V(l)!==a)throw new Error(xw(s,l));let h=s.length,d=[];if(h>0){d[h-1]=1;for(let g=h-2;g>=0;--g)d[g]=d[g+1]*s[g+1]}let p=[];if(o>0){p[o-1]=1;for(let g=o-2;g>=0;--g)p[g]=p[g+1]*l[g+1]}let f=et(t,i*o);for(let g=0;g<i;++g){let b=0;for(let m=0;m<h;++m)b+=n[g*h+m]*d[m];for(let m=0;m<o;++m)f[g*o+m]=Math.trunc(b/p[m]),b%=p[m]}return[f,[i,o],l]}function px(n,e,t,s,r,a=!1,i=0){let o=s.length,l=[e[0],n.length/e[0]],u=l[1],c=o>0?r[o-1]+1:0;if(c<0)throw new Error(Lp());let h=e.slice();h[0]=c;let d=h.reduce((x,y)=>x*y,1),p=et(t,d);if(o===0)return c>0&&p.fill(i),[p,h];if(c<=0)throw new Error(Lp());let f=0,g=1,b=0,m=r[f];for(;;){let x=0;if(g<o){if(x=r[g],m===x){++g;continue}if(m>=x)throw new Error(yw())}if(m<0||m>=c)throw new Error(ww(m,c));m>b&&p.fill(i,b*u,m*u);for(let y=f;y<g;++y){let w=s[y];if(w<0||w>=l[0])throw new Error(vw(y,s[y],l[0]));for(let v=0;v<u;v++)p[m*u+v]+=n[w*u+v]}if(a)for(let y=0;y<u;y++)p[m*u+y]/=g-f;if(f=g,++g,b=m+1,m=x,g>o)break}return b<c&&p.fill(i,b*u,c*u),[p,h]}var i_=es(n=>Math.sqrt(n)),o_=De(uo,n=>Math.sqrt(n)),l_={kernelName:uo,backendName:"cpu",kernelFunc:o_};var Uv=it((n,e)=>{let t=n-e;return t*t}),u_=ft(co,Uv),c_={kernelName:co,backendName:"cpu",kernelFunc:u_};var Vv=es((n,e)=>{let{pattern:t,replaceGlobal:s,rewrite:r}=e;return n.replace(new RegExp(t,s?"g":""),r)}),h_=qs(Lm,Vv),d_={kernelName:Lm,backendName:"cpu",kernelFunc:h_};function Gv(n,e,t,s){let r=ve(n,e.dtype);for(let a=0;a<r.size;a++){let i=r.indexToLoc(a),o=new Array(i.length);for(let l=0;l<o.length;l++)o[l]=i[l]*t[l]+s[l];r.set(e.get(...o),...i)}return r}var gf=class{constructor(e,t,s,r,a,i){this.separator=Ns(e),this.nGramWidths=t,this.leftPad=Ns(s),this.rightPad=Ns(r),this.padWidth=a,this.preserveShort=i}getPadWidth(e){return Math.min(this.padWidth<0?e-1:this.padWidth,e-1)}getNumNGrams(e,t){let s=this.getPadWidth(t);return Math.max(0,e+2*s-t+1)}createNGrams(e,t,s,r,a,i){for(let o=0;o<a;++o){let l=this.getPadWidth(i),u=Math.max(0,l-o),c=Math.max(0,l-(a-(o+1))),h=i-(u+c),d=t+(u>0?0:o-l),p=0;p+=u*this.leftPad.length;for(let x=0;x<h;++x)p+=e[d+x].length;p+=c*this.rightPad.length;let f=u+c+h-1;p+=f*this.separator.length,s[r+o]=new Uint8Array(p);let g=s[r+o],b=0,m=x=>x.forEach(y=>g[b++]=y);for(let x=0;x<u;++x)m(this.leftPad),m(this.separator);for(let x=0;x<h-1;++x)m(e[d+x]),m(this.separator);if(h>0){m(e[d+h-1]);for(let x=0;x<c;++x)m(this.separator),m(this.rightPad)}else{for(let x=0;x<c-1;++x)m(this.rightPad),m(this.separator);m(this.rightPad)}}}compute(e,t){let s=e.length,r=t.length;if(r>0){let l=t[0];if(l!==0)throw new Error(`First split value must be 0, got ${l}`);for(let u=1;u<r;++u){let c=t[u]>=l;if(c=c&&t[u]<=s,!c)throw new Error(`Invalid split value ${t[u]}, must be in [${l}, ${s}]`);l=t[u]}if(l!==s)throw new Error(`Last split value must be data size. Expected ${s}, got ${l}`)}let a=r-1,i=et("int32",r);if(s===0||r===0){let l=new Array(s);for(let u=0;u<=a;++u)i[u]=0;return[l,i]}i[0]=0;for(let l=1;l<=a;++l){let u=t[l]-t[l-1],c=0;this.nGramWidths.forEach(h=>{c+=this.getNumNGrams(u,h)}),this.preserveShort&&u>0&&c===0&&(c=1),i[l]=i[l-1]+c}let o=new Array(i[a]);for(let l=0;l<a;++l){let u=t[l],c=i[l];if(this.nGramWidths.forEach(h=>{let d=t[l+1]-t[l],p=this.getNumNGrams(d,h);this.createNGrams(e,u,o,c,p,h),c+=p}),this.preserveShort&&c===i[l]){let h=t[l+1]-t[l];if(h===0)continue;let d=h+2*this.padWidth;this.createNGrams(e,u,o,c,1,d)}}return[o,i]}};function Hv(n,e,t,s,r,a,i,o){return new gf(t,s,r,a,i,o).compute(n,e)}function p_(n,e,t,s){if(!n.length)return;if(e.length===0){for(let a=0;a<n.length;++a)s.push(n.subarray(a,a+1));return}if(e.length===1){let a=e[0],i=n.indexOf(a);for(;i!==-1;){let o=n.subarray(0,i);(!t||o.length!==0)&&s.push(o),n=n.subarray(i+1),i=n.indexOf(a)}(!t||n.length!==0)&&s.push(n);return}let r=0;for(let a=0;a<n.length+1;a++)if(a===n.length||e.indexOf(n[a])!==-1){let i=n.subarray(r,a);(!t||i.length!==0)&&s.push(i),r=a+1}}function jv(n,e,t){let s=n.length,r=[],a=0,i=0,o=new Array(s);for(let d=0;d<s;++d){let p=r.length;p_(n[d],e,t,r);let f=r.length-p;o[d]=f,a+=f,i=Math.max(i,f)}let l=et("int32",a*2),u=new Array(a),c=[s,i],h=0;for(let d=0;d<s;++d)for(let p=0;p<o[d];++p)l[h*2]=d,l[h*2+1]=p,u[h]=r[h],++h;return[l,u,c]}function Kv(n,e){let t=et("int32",n.length);for(let s=0;s<n.length;++s)t[s]=BI(n[s]).modulo(e).getLowBitsUnsigned();return t}var qv=it((n,e)=>n-e),f_=ux((n,e,t,s)=>({real:n-t,imag:e-s})),fx=ft(ho,qv,f_),g_={kernelName:ho,backendName:"cpu",kernelFunc:fx};function Xv(n,e){let t=new Array(n.rank);for(let r=0;r<t.length;r++)t[r]=n.shape[r]*e[r];let s=ve(t,n.dtype);for(let r=0;r<s.values.length;++r){let a=s.indexToLoc(r),i=new Array(n.rank);for(let l=0;l<i.length;l++)i[l]=a[l]%n.shape[l];let o=n.locToIndex(i);s.values[r]=n.values[o]}return s}var za=(n,e)=>{let t=e.value-n.value;return t===0?n.index-e.index:t};function Yv(n,e,t=0,s=n.length-1){for(;s>t;){if(s-t>600){let o=s-t+1,l=e-t+1,u=Math.log(o),c=.5*Math.exp(2*u/3),h=.5*Math.sqrt(u*c*(o-c)/o)*Math.sign(l-o/2),d=Math.max(t,Math.floor(e-l*c/o+h)),p=Math.min(s,Math.floor(e+(o-l)*c/o+h));Yv(n,e,d,p)}let r=n[e],a=t,i=s;for(Ur(n,t,e),za(n[s],r)>0&&Ur(n,t,s);a<i;){for(Ur(n,a,i),a++,i--;za(n[a],r)<0;)a=a+1;for(;za(n[i],r)>0;)i=i-1}za(n[t],r)===0?Ur(n,t,i):(i=i+1,Ur(n,i,s)),i<=e&&(t=i+1),e<=i&&(s=i-1)}}function Zv(n,e,t,s,r){let a=e[e.length-1],[i,o]=[n.length/a,a],l=St(t,i*s),u=St("int32",i*s);for(let h=0;h<i;h++){let d=h*o,p=n.subarray(d,d+o),f=new Array(p.length);p.forEach((x,y)=>f[y]={value:x,index:y}),s<f.length&&(Yv(f,s),f=f.slice(0,s)),r&&f.sort(za);let g=h*s,b=l.subarray(g,g+s),m=u.subarray(g,g+s);for(let x=0;x<s;x++)b[x]=f[x].value,m[x]=f[x].index}let c=e.slice();return c[c.length-1]=s,[ve(c,t,l),ve(c,"int32",u)]}function Qv(n,e,t,s){let r=ke(e,t)[0],a=[1,t[0],1];for(let f=0;f<r;f++)a[0]*=t[f];a[1]=t[r];for(let f=r+1;f<t.length;f++)a[2]*=t[f];let i=new Map,o=new Int32Array(t[r]),l=new ct(a,s,n),u=[],c=a[0]===1&&a[2]===1;for(let f=0;f<t[r];f++){let g;if(c)g=n[f].toString();else{let m=[];for(let x=0;x<a[0];x++)for(let y=0;y<a[2];y++)m.push(l.get(x,f,y));g=m.join(",")}let b=i.get(g);if(b!=null)o[f]=b;else{let m=i.size;i.set(g,m),o[f]=m,u.push(f)}}let h=a.slice();h[1]=i.size;let d=new ct(h,s);u.forEach((f,g)=>{for(let b=0;b<a[0];b++)for(let m=0;m<a[2];m++)d.set(l.get(b,f,m),b,g,m)});let p=t.slice();return p[r]=h[1],{outputValues:d.values,outputShape:p,indices:o}}var m_=Object.freeze(Object.defineProperty({__proto__:null,addImpl:ov,bincountImpl:cx,bincountReduceImpl:lv,bitwiseAndImpl:uv,castImpl:iv,ceilImpl:cv,concatImpl:hv,equalImpl:dv,expImpl:fv,expm1Impl:mv,floorDivImpl:xv,floorImpl:bv,gatherNdImpl:yv,gatherV2Impl:wv,greaterEqualImpl:kv,greaterImpl:vv,lessEqualImpl:Sv,lessImpl:Iv,linSpaceImpl:Cv,logImpl:$v,maxImpl:Nv,maximumImpl:Tv,minimumImpl:Ev,multiplyImpl:hx,negImpl:Rv,notEqualImpl:Av,prodImpl:Fv,raggedGatherImpl:Dv,raggedRangeImpl:_v,raggedTensorToTensorImpl:Ov,rangeImpl:Mv,rsqrtImpl:Lv,scatterImpl:ir,sigmoidImpl:s_,simpleAbsImpl:av,sliceImpl:Pv,sparseFillEmptyRowsImpl:Bv,sparseReshapeImpl:Wv,sparseSegmentReductionImpl:px,sqrtImpl:i_,squaredDifferenceImpl:Uv,staticRegexReplaceImpl:Vv,stridedSliceImpl:Gv,stringNGramsImpl:Hv,stringSplitImpl:jv,stringToHashBucketFastImpl:Kv,subImpl:qv,tileImpl:Xv,topKImpl:Zv,transposeImpl:dx,uniqueImpl:Qv},Symbol.toStringTag,{value:"Module"}));l1("cpu",()=>new Ec,1);var Jv=De(_i,n=>n>=0?n:Math.exp(n)-1),b_={kernelName:_i,backendName:"cpu",kernelFunc:Jv};function ek(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{alpha:a}=s;ae([r],"leakyRelu");let i=V(r.shape),o=t.data.get(r.dataId).values,l=St("float32",i);for(let u=0;u<o.length;u++)l[u]=o[u]<0?a*o[u]:o[u];return t.makeTensorInfo(r.shape,"float32",l)}var x_={kernelName:yh,backendName:"cpu",kernelFunc:ek};var y_=it((n,e)=>n<0?e*n:n);function tk(n){let{inputs:e,backend:t}=n,{x:s,alpha:r}=e;ae([s,r],"prelu");let a=t.data.get(s.dataId).values,i=t.data.get(r.dataId).values,[o,l]=y_(s.shape,r.shape,a,i,"float32");return t.makeTensorInfo(l,"float32",o)}var w_={kernelName:zh,backendName:"cpu",kernelFunc:tk};var nk=De(Ji,n=>Math.max(0,n)),v_={kernelName:Ji,backendName:"cpu",kernelFunc:nk};var sk=De(eo,n=>Math.min(Math.max(0,n),6)),k_={kernelName:eo,backendName:"cpu",kernelFunc:sk};function Ac(n,e,t,s,r){if(t==="linear")return Jn({inputs:{x:e},backend:n});if(t==="relu")return nk({inputs:{x:e},backend:n});if(t==="elu")return Jv({inputs:{x:e},backend:n});if(t==="relu6")return sk({inputs:{x:e},backend:n});if(t==="prelu")return tk({inputs:{x:e,alpha:s},backend:n});if(t==="leakyrelu")return ek({inputs:{x:e},backend:n,attrs:{alpha:r}});if(t==="sigmoid")return zv({inputs:{x:e},backend:n});throw new Error(`Activation ${t} has not been implemented for the CPU backend.`)}function We(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{shape:a}=s,i=V(r.shape),o=my(a,i),l=V(o);k(i===l,()=>`The new shape (${o}) has ${l} elements and the old shape (${r.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`),t.incRef(r.dataId);let u=t.data.get(r.dataId);if(u.complexTensorInfos!=null){let c=u.complexTensorInfos.real,h=u.complexTensorInfos.imag;c.shape=o,h.shape=o}return{dataId:r.dataId,shape:o,dtype:r.dtype}}var I_={kernelName:Bh,backendName:"cpu",kernelFunc:We};function rk(n){let{inputs:e,backend:t,attrs:s}=n,{a:r,b:a}=e,{transposeA:i,transposeB:o}=s;ae([r,a],"matMul");let l=r.shape.length,u=a.shape.length,c=i?r.shape[l-2]:r.shape[l-1],h=o?a.shape[u-1]:a.shape[u-2],d=i?r.shape[l-1]:r.shape[l-2],p=o?a.shape[u-2]:a.shape[u-1],f=r.shape.slice(0,-2),g=a.shape.slice(0,-2),b=V(f),m=V(g),x=be(r.shape.slice(0,-2),a.shape.slice(0,-2)).concat([d,p]);k(c===h,()=>`Error in matMul: inner shapes (${c}) and (${h}) of Tensors with shapes ${r.shape} and ${a.shape} and transposeA=${i} and transposeB=${o} must match.`);let y=i?[b,c,d]:[b,d,c],w=o?[m,p,h]:[m,h,p],v=We({inputs:{x:r},backend:t,attrs:{shape:y}}),I=We({inputs:{x:a},backend:t,attrs:{shape:w}}),S=i?v.shape[1]:v.shape[2],C=i?v.shape[2]:v.shape[1],$=o?I.shape[1]:I.shape[2],T=Math.max(b,m),O=t.data.get(v.dataId).values,M=t.data.get(I.dataId).values,L=le(v.shape),B=le(I.shape),[P,U,H]=i?[L[0],1,L[1]]:[L[0],L[1],1],[G,j,Y]=o?[1,B[1],B[0]]:[B[1],1,B[0]],q=C*$,Z=ve([T,C,$],v.dtype),Q=Z.values,J=t.blockSize;for(let ne=0;ne<T;ne++){let ce=ne%b,oe=ne%m;for(let he=0;he<C;he+=J){let ge=Math.min(he+J,C);for(let me=0;me<$;me+=J){let Ie=Math.min(me+J,$);for(let Te=0;Te<S;Te+=J){let Ye=Math.min(Te+J,S);for(let Ue=he;Ue<ge;Ue++)for(let Me=me;Me<Ie;Me++){let Le=0;for(let Ve=Te;Ve<Ye;Ve++){let Je=O[ce*P+Ue*U+Ve*H],ts=M[Ve*G+Me*j+oe*Y];Le+=Je*ts}Q[ne*q+(Ue*$+Me)]+=Le}}}}}return t.disposeIntermediateTensorInfo(v),t.disposeIntermediateTensorInfo(I),t.makeTensorInfo(x,Z.dtype,Z.values)}var S_={kernelName:rh,backendName:"cpu",kernelFunc:rk};function C_(n){let{inputs:e,backend:t,attrs:s}=n,{a:r,b:a,bias:i,preluActivationWeights:o}=e,{transposeA:l,transposeB:u,activation:c,leakyreluAlpha:h}=s,d,p,f,g=[];d=rk({inputs:{a:r,b:a},attrs:{transposeA:l,transposeB:u},backend:t}),i&&(p=ua({inputs:{a:d,b:i},backend:t}),g.push(d),d=p),c&&(f=Ac(t,d,c,o,h),g.push(d),d=f);for(let b of g)t.disposeIntermediateTensorInfo(b);return d}var $_={kernelName:ol,backendName:"cpu",kernelFunc:C_};var N_=De(vi,n=>Math.acos(n)),T_={kernelName:vi,backendName:"cpu",kernelFunc:N_};var E_=De(ki,n=>Math.acosh(n)),R_={kernelName:ki,backendName:"cpu",kernelFunc:E_};function A_(n){let{inputs:e,backend:t}=n,s=e;ae(e,"addN");let r=s.map(o=>t.data.get(o.dataId).values),a=ve(s[0].shape,s[0].dtype),i=a.values;for(let o=0;o<s.length;o++){let l=r[o];for(let u=0;u<i.length;u++)i[u]+=l[u]}return t.makeTensorInfo(a.shape,a.dtype,a.values)}var F_={kernelName:nm,backendName:"cpu",kernelFunc:A_};function D_(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,keepDims:i}=s;ae(r,"all");let o=ke(a,r.shape),l=o,u=Qe(l,r.shape.length),c=r;u!=null&&(c=Ut({inputs:{x:r},backend:t,attrs:{perm:u}}),l=rt(l.length,r.shape.length)),vt("all",l,c.shape.length);let[h,d]=xt(c.shape,l),p=V(d),f=Ct(V(h),c.dtype),g=t.data.get(c.dataId).values;for(let m=0;m<f.length;++m){let x=m*p,y=g[x];for(let w=0;w<p;++w){let v=g[x+w];y=y&&v}f[m]=y}u!=null&&t.disposeIntermediateTensorInfo(c);let b=t.makeTensorInfo(h,c.dtype,f);if(i){let m=lt(h,o),x=We({inputs:{x:b},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(b),x}return b}var __={kernelName:sm,backendName:"cpu",kernelFunc:D_};function O_(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,keepDims:i}=s;ae(r,"any");let o=ke(a,r.shape),l=o,u=Qe(l,r.shape.length),c=r;u!=null&&(c=Ut({inputs:{x:r},backend:t,attrs:{perm:u}}),l=rt(l.length,r.shape.length)),vt("any",l,c.shape.length);let[h,d]=xt(c.shape,l),p=V(d),f=Ct(V(h),c.dtype),g=t.data.get(c.dataId).values;for(let m=0;m<f.length;++m){let x=m*p,y=g[x];for(let w=0;w<p;++w){let v=g[x+w];y=y||v}f[m]=y}u!=null&&t.disposeIntermediateTensorInfo(c);let b=t.makeTensorInfo(h,c.dtype,f);if(i){let m=lt(h,o),x=We({inputs:{x:b},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(b),x}return b}var M_={kernelName:rm,backendName:"cpu",kernelFunc:O_};function L_(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a}=s;ae(r,"argMax");let i=ke(a,r.shape),o=Qe(i,r.shape.length),l=r,u=[];o!=null&&(l=Ut({inputs:{x:r},backend:t,attrs:{perm:o}}),u.push(l),i=rt(i.length,l.shape.length)),i=[i[0]],vt("argMax",i,l.shape.length);let[c,h]=xt(l.shape,i),d=V(c),p=Ct(d,"int32"),f=V(h),g=t.data.get(l.dataId).values;for(let b=0;b<p.length;++b){let m=b*f,x=g[m],y=0;for(let w=0;w<f;++w){let v=g[m+w];v>x&&(x=v,y=w)}p[b]=y}return u.forEach(b=>t.disposeIntermediateTensorInfo(b)),t.makeTensorInfo(c,"int32",p)}var z_={kernelName:eh,backendName:"cpu",kernelFunc:L_};function P_(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a}=s;ae(r,"argMin");let i=ke(a,r.shape),o=Qe(i,r.shape.length),l=r,u=[];o!=null&&(l=Ut({inputs:{x:r},backend:t,attrs:{perm:o}}),u.push(l),i=rt(i.length,l.shape.length)),i=[i[0]],vt("argMin",i,l.shape.length);let[c,h]=xt(l.shape,i),d=V(c),p=Ct(d,"int32"),f=V(h),g=t.data.get(l.dataId).values;for(let b=0;b<p.length;++b){let m=b*f,x=g[m],y=0;for(let w=0;w<f;++w){let v=g[m+w];v<x&&(x=v,y=w)}p[b]=y}return u.forEach(b=>t.disposeIntermediateTensorInfo(b)),t.makeTensorInfo(c,"int32",p)}var B_={kernelName:th,backendName:"cpu",kernelFunc:P_};var W_=De(Ii,n=>Math.asin(n)),U_={kernelName:Ii,backendName:"cpu",kernelFunc:W_};var V_=De(Si,n=>Math.asinh(n)),G_={kernelName:Si,backendName:"cpu",kernelFunc:V_};var H_=De(Ci,n=>Math.atan(n)),j_={kernelName:Ci,backendName:"cpu",kernelFunc:H_};var K_=it((n,e)=>Math.atan2(n,e)),q_=ft(Ni,K_),X_={kernelName:Ni,backendName:"cpu",kernelFunc:q_};var Y_=De($i,n=>Math.atanh(n)),Z_={kernelName:$i,backendName:"cpu",kernelFunc:Y_};function gx(n,e,t,s,r,a){let i=r.strideHeight,o=r.strideWidth,l=r.dilationHeight,u=r.dilationWidth,c=r.effectiveFilterHeight,h=r.effectiveFilterWidth,d=r.padInfo.top,p=r.padInfo.left,f=a==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,g=ve(r.outShape,t),b=g.values,m=r.outShape[1]*r.outShape[2]*r.outShape[3],x=r.outShape[2]*r.outShape[3],y=r.outShape[3];for(let w=0;w<r.batchSize;++w){let v=w*m,I=w*s[0];for(let S=0;S<r.inChannels;++S)for(let C=0;C<r.outHeight;++C){let $=C*i-d,T=Math.max(0,$),O=Math.min(r.inHeight,c+$),M=v+C*x;for(let L=0;L<r.outWidth;++L){let B=L*o-p,P=Math.max(0,B),U=Math.min(r.inWidth,h+B),H=f,G=0,j=0;for(let q=T;q<O;q+=l){let Z=I+q*s[1];for(let Q=P;Q<U;Q+=u){let J=Z+Q*s[2],ne=n[J+S];a==="max"&&ne>H?H=ne:a==="avg"&&(G+=ne,j++)}if(isNaN(H))break}let Y=M+L*y+S;b[Y]=a==="avg"?G/j:H}}}return g}function ak(n,e,t,s,r=!1,a=!1){let i=ve(s.outShape,"int32"),o=s.strideHeight,l=s.strideWidth,u=s.dilationHeight,c=s.dilationWidth,h=s.effectiveFilterHeight,d=s.effectiveFilterWidth,p=s.padInfo.top,f=s.padInfo.left,g=ve(e,t,n);for(let b=0;b<s.batchSize;++b)for(let m=0;m<s.inChannels;++m)for(let x=0;x<s.outHeight;++x){let y=x*o-p,w=y;for(;w<0;)w+=u;let v=Math.min(s.inHeight,h+y);for(let I=0;I<s.outWidth;++I){let S=I*l-f,C=S;for(;C<0;)C+=c;let $=Math.min(s.inWidth,d+S),T=Number.NEGATIVE_INFINITY,O=-1;for(let M=w;M<v;M+=u){let L=M-y;for(let B=C;B<$;B+=c){let P=B-S,U=g.get(b,M,B,m);U>T&&(T=U,r?O=a?((b*s.inHeight+M)*s.inWidth+B)*s.inChannels+m:(M*s.inWidth+B)*s.inChannels+m:O=L*d+P)}}i.set(O,b,x,I,m)}}return i}function ik(n,e,t,s,r,a){let i=r.strideDepth,o=r.strideHeight,l=r.strideWidth,u=r.dilationDepth,c=r.dilationHeight,h=r.dilationWidth,d=r.effectiveFilterDepth,p=r.effectiveFilterHeight,f=r.effectiveFilterWidth,g=r.padInfo.front,b=r.padInfo.top,m=r.padInfo.left,x=a==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,y=ve(r.outShape,t),w=y.values,v=r.outShape[1]*r.outShape[2]*r.outShape[3]*r.outShape[4],I=r.outShape[2]*r.outShape[3]*r.outShape[4],S=r.outShape[3]*r.outShape[4],C=r.outShape[4];for(let $=0;$<r.batchSize;++$){let T=$*v,O=$*s[0];for(let M=0;M<r.inChannels;++M)for(let L=0;L<r.outDepth;++L){let B=L*i-g,P=B;for(;P<0;)P+=u;let U=Math.min(r.inDepth,d+B),H=T+L*I;for(let G=0;G<r.outHeight;++G){let j=G*o-b,Y=j;for(;Y<0;)Y+=c;let q=Math.min(r.inHeight,p+j),Z=H+G*S;for(let Q=0;Q<r.outWidth;++Q){let J=Q*l-m,ne=J;for(;ne<0;)ne+=h;let ce=Math.min(r.inWidth,f+J),oe=Z+Q*C,he=x,ge=0,me=0;for(let Te=P;Te<U;Te+=u){let Ye=O+Te*s[1];for(let Ue=Y;Ue<q;Ue+=c){let Me=Ye+Ue*s[2];for(let Le=ne;Le<ce;Le+=h){let Ve=Me+Le*s[3],Je=n[Ve+M];if(a==="max"&&Je>he?he=Je:a==="avg"&&(ge+=Je,me++),isNaN(he))break}if(isNaN(he))break}if(isNaN(he))break}let Ie=oe+M;w[Ie]=a==="avg"?ge/Math.max(me,1):he}}}}return y}function Q_(n,e){let t=ve(e.outShape,"int32"),s=e.strideDepth,r=e.strideHeight,a=e.strideWidth,i=e.dilationDepth,o=e.dilationHeight,l=e.dilationWidth,u=e.effectiveFilterDepth,c=e.effectiveFilterHeight,h=e.effectiveFilterWidth,d=e.padInfo.front,p=e.padInfo.top,f=e.padInfo.left;for(let g=0;g<e.batchSize;++g)for(let b=0;b<e.inChannels;++b)for(let m=0;m<e.outDepth;++m){let x=m*s-d,y=x;for(;y<0;)y+=i;let w=Math.min(e.inDepth,u+x);for(let v=0;v<e.outHeight;++v){let I=v*r-p,S=I;for(;S<0;)S+=o;let C=Math.min(e.inHeight,c+I);for(let $=0;$<e.outWidth;++$){let T=$*a-f,O=T;for(;O<0;)O+=l;let M=Math.min(e.inWidth,h+T),L=Number.NEGATIVE_INFINITY,B=-1;for(let P=y;P<w;P+=i){let U=P-x;for(let H=S;H<C;H+=o){let G=H-I;for(let j=O;j<M;j+=l){let Y=j-T,q=n.get(g,P,H,j,b);q>=L&&(L=q,B=U*c*h+G*c+Y)}}}t.set(B,g,m,v,$,b)}}}return t}function J_(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e;ae(r,"avgPool");let{filterSize:a,strides:i,pad:o,dimRoundingMode:l}=s,u=1;k($t(i,u),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${u}'`);let c=vn(r.shape,a,i,u,o,l),h;if(c.filterWidth===1&&c.filterHeight===1&&Ae(c.inShape,c.outShape))h=Jn({inputs:{x:r},backend:t});else{let d=t.data.get(r.dataId).values,p=le(r.shape),f=gx(d,r.shape,r.dtype,p,c,"avg");h=t.makeTensorInfo(c.outShape,r.dtype,f.values)}return h}var eO={kernelName:nh,backendName:"cpu",kernelFunc:J_};function tO(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{filterSize:a,strides:i,pad:o,dimRoundingMode:l,dataFormat:u}=s;ae(r,"avgPool3d");let c=bs(r.shape,a,i,1,o,l,u),h=t.data.get(r.dataId).values,d=ik(h,r.shape,r.dtype,le(r.shape),c,"avg");return t.makeTensorInfo(d.shape,"float32",d.values)}var nO={kernelName:sh,backendName:"cpu",kernelFunc:tO};function sO(n){let{inputs:e,backend:t,attrs:s}=n,{dy:r,input:a}=e,{filterSize:i,strides:o,pad:l,dimRoundingMode:u}=s;ae([r,a],"avgPool3DGrad");let c=bs(a.shape,i,o,1,l,u),h=c.strideDepth,d=c.strideHeight,p=c.strideWidth,f=c.filterDepth,g=c.filterHeight,b=c.filterWidth,m=c.dilationDepth,x=c.dilationHeight,y=c.dilationWidth,w=c.effectiveFilterDepth,v=c.effectiveFilterHeight,I=c.effectiveFilterWidth,S=w-1-c.padInfo.front,C=I-1-c.padInfo.left,$=v-1-c.padInfo.top,T=ve(a.shape,"float32"),O=1/(f*g*b),M=t.bufferSync(r);for(let L=0;L<c.batchSize;++L)for(let B=0;B<c.inChannels;++B)for(let P=0;P<c.inDepth;++P)for(let U=0;U<c.inHeight;++U)for(let H=0;H<c.inWidth;++H){let G=P-S,j=U-$,Y=H-C,q=0;for(let Z=0;Z<w;Z+=m){let Q=(G+Z)/h;if(!(Q<0||Q>=c.outDepth||Math.floor(Q)!==Q))for(let J=0;J<v;J+=x){let ne=(j+J)/d;if(!(ne<0||ne>=c.outHeight||Math.floor(ne)!==ne))for(let ce=0;ce<I;ce+=y){let oe=(Y+ce)/p;if(oe<0||oe>=c.outWidth||Math.floor(oe)!==oe)continue;let he=M.get(L,Q,ne,oe,B);q+=he}}}T.set(q*O,L,P,U,H,B)}return t.makeTensorInfo(T.shape,T.dtype,T.values)}var rO={kernelName:im,backendName:"cpu",kernelFunc:sO};function aO(n){let{inputs:e,backend:t,attrs:s}=n,{dy:r,input:a}=e,i=a;ae([r,a],"avgPoolGrad");let{filterSize:o,strides:l,pad:u}=s,c=vn(i.shape,o,l,1,u),h=c.strideHeight,d=c.strideWidth,p=c.filterHeight,f=c.filterWidth,g=c.dilationHeight,b=c.dilationWidth,m=c.effectiveFilterHeight,x=c.effectiveFilterWidth,y=x-1-c.padInfo.left,w=m-1-c.padInfo.top,v=ve(i.shape,"float32"),I=1/(p*f),S=t.data.get(r.dataId).values,C=ve(r.shape,"float32",S);for(let $=0;$<c.batchSize;++$)for(let T=0;T<c.inChannels;++T)for(let O=0;O<c.inHeight;++O)for(let M=0;M<c.inWidth;++M){let L=O-w,B=M-y,P=0;for(let U=0;U<m;U+=g){let H=(L+U)/h;if(!(H<0||H>=c.outHeight||Math.floor(H)!==H))for(let G=0;G<x;G+=b){let j=(B+G)/d;if(j<0||j>=c.outWidth||Math.floor(j)!==j)continue;let Y=C.get($,H,j,T);P+=Y}}v.set(P*I,$,O,M,T)}return t.makeTensorInfo(v.shape,v.dtype,v.values)}var iO={kernelName:am,backendName:"cpu",kernelFunc:aO};function oO(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,scale:a,offset:i,mean:o,variance:l}=e;k(o.shape.length===l.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),k(i==null||o.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),k(a==null||o.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),ae([r,o,l,a,i],"batchNorm");let{varianceEpsilon:u}=s;u==null&&(u=.001);let c=t.data.get(r.dataId).values,h=t.data.get(o.dataId).values,d=t.data.get(l.dataId).values,p=a?t.data.get(a.dataId).values:new Float32Array([1]),f=i?t.data.get(i.dataId).values:new Float32Array([0]),g=new Float32Array(c.length),b=f.length,m=p.length,x=d.length,y=h.length,w=0,v=0,I=0,S=0;for(let C=0;C<c.length;++C)g[C]=f[w++]+(c[C]-h[v++])*p[I++]/Math.sqrt(d[S++]+u),w>=b&&(w=0),v>=y&&(v=0),I>=m&&(I=0),S>=x&&(S=0);return t.makeTensorInfo(r.shape,r.dtype,g)}var lO={kernelName:mh,backendName:"cpu",kernelFunc:oO};function uO(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{blockShape:a,crops:i}=s;ae([r],"batchToSpaceND");let o=a.reduce((m,x)=>m*x),l=Co(r.shape,a,o),u=$o(l.length,a.length),c=No(r.shape,a,o),h=zb(i,a.length),d=Pb(c,i,a.length),p=We({inputs:{x:r},backend:t,attrs:{shape:l}}),f=Ut({inputs:{x:p},backend:t,attrs:{perm:u}}),g=We({inputs:{x:f},backend:t,attrs:{shape:c}}),b=Ir({inputs:{x:g},backend:t,attrs:{begin:h,size:d}});return t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(g),b}var cO={kernelName:ah,backendName:"cpu",kernelFunc:uO};function hO(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,weights:a}=e,{size:i}=s,o=t.data.get(r.dataId).values,l=t.data.get(a.dataId).values,u=cx(o,l,a.dtype,a.shape,i);return t.makeTensorInfo([i],a.dtype,u)}var dO={kernelName:om,backendName:"cpu",kernelFunc:hO};function pO(n){let{inputs:e,backend:t}=n,{s0:s,s1:r}=e,a=t.data.get(s.dataId).values,i=t.data.get(r.dataId).values,o=be(Array.from(a),Array.from(i));return t.makeTensorInfo([o.length],"int32",Int32Array.from(o))}var fO={kernelName:ky,backendName:"cpu",kernelFunc:pO};var gO=De(Ri,(n,e)=>{let t=e;return n>t.clipValueMax?t.clipValueMax:n<t.clipValueMin?t.clipValueMin:n}),mO={kernelName:Ri,backendName:"cpu",kernelFunc:gO};var bO=n=>{let{x:e}=n.inputs,t=n.backend,s=new Float32Array(V(e.shape)),r=t.data.get(e.dataId),a=r.complexTensorInfos.real,i=r.complexTensorInfos.imag,o=t.data.get(a.dataId).values,l=t.data.get(i.dataId).values;for(let u=0;u<o.length;u++){let c=o[u],h=l[u];s[u]=Math.hypot(c,h)}return t.makeOutput(s,e.shape,"float32")},xO={kernelName:ih,backendName:"cpu",kernelFunc:bO};function ca(n){let{inputs:e,backend:t}=n,{input:s}=e,r=t.data.get(s.dataId).complexTensorInfos.imag,a=t.data.get(r.dataId).values;return t.makeTensorInfo(r.shape,r.dtype,a)}var yO={kernelName:Cm,backendName:"cpu",kernelFunc:ca};function ha(n){let{inputs:e,backend:t,attrs:s}=n,{axis:r}=s,a=ke(r,e[0].shape)[0],i=e.map(g=>g.shape);Ob(i,a);let o=Kn(e.map(g=>g.shape),a);if(V(o)===0)return t.makeTensorInfo(o,e[0].dtype,[]);let l=e.filter(g=>V(g.shape)>0);if(l.length===1)return Jn({inputs:{x:l[0]},backend:t});if(l[0].dtype==="complex64"){let g=l.map(w=>kr({inputs:{input:w},backend:t})),b=l.map(w=>ca({inputs:{input:w},backend:t})),m=ha({inputs:g,backend:t,attrs:{axis:a}}),x=ha({inputs:b,backend:t,attrs:{axis:a}}),y=Kt({inputs:{real:m,imag:x},backend:t});return g.forEach(w=>t.disposeIntermediateTensorInfo(w)),b.forEach(w=>t.disposeIntermediateTensorInfo(w)),t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(x),y}let u=l.map(g=>{let b=[-1,V(g.shape.slice(a))];return We({inputs:{x:g},backend:t,attrs:{shape:b}})}),c=u.map(g=>({vals:t.data.get(g.dataId).values,shape:g.shape}));o=Kn(u.map(g=>g.shape),1);let h=u[0].shape[0]===1,d=hv(c,o,e[0].dtype,h),p=Kn(l.map(g=>g.shape),a),f=t.makeTensorInfo(p,e[0].dtype,d);return u.forEach(g=>t.disposeIntermediateTensorInfo(g)),f}var wO={kernelName:oh,backendName:"cpu",kernelFunc:ha};function ok(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,filter:a}=e,{strides:i,pad:o,dataFormat:l,dilations:u,dimRoundingMode:c}=s;ae([r,a],"conv2d");let h=xs(l),d=wt(r.shape,a.shape,i,u,o,c,!1,h),p=d.filterHeight,f=d.filterWidth,g=d.dilationHeight,b=d.dilationWidth,m=d.padInfo.left,x=d.padInfo.top,y=d.dataFormat==="channelsLast",w=new ct(d.outShape,r.dtype),v=le(r.shape),I=le(a.shape),S=v[0],C=y?v[1]:v[2],$=y?v[2]:1,T=y?1:v[1],O=w.strides[0],M=y?w.strides[1]:w.strides[2],L=y?w.strides[2]:1,B=y?1:w.strides[1],P=t.data.get(r.dataId).values,U=t.data.get(a.dataId).values,H=w.values;for(let G=0;G<d.batchSize;++G){let j=G*S,Y=G*O;for(let q=0;q<d.outHeight;++q){let Z=Y+q*M,Q=q*d.strideHeight-x;for(let J=0;J<p;++J){let ne=Q+J*g;if(ne<0||ne>=d.inHeight)continue;let ce=J*I[0],oe=j+ne*C;for(let he=0;he<d.outWidth;++he){let ge=Z+he*L,me=he*d.strideWidth-m;for(let Ie=0;Ie<f;++Ie){let Te=me+Ie*b;if(Te<0||Te>=d.inWidth)continue;let Ye=ce+Ie*I[1],Ue=oe+Te*$,Me=Ye;for(let Le=0;Le<d.inChannels;++Le){let Ve=P[Ue+Le*T];for(let Je=0;Je<d.outChannels;++Je)H[ge+Je*B]+=Ve*U[Me+Je];Me+=d.outChannels}}}}}}return t.makeTensorInfo(w.shape,w.dtype,H)}var vO={kernelName:lh,backendName:"cpu",kernelFunc:ok};function kO(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,dy:a}=e,{strides:i,pad:o,dataFormat:l,dimRoundingMode:u,filterShape:c}=s;ae([r,a],"conv2dBackpropFilter");let h=xs(l),d=wt(r.shape,c,i,1,o,u,!1,h),{strideHeight:p,strideWidth:f,filterHeight:g,filterWidth:b}=d,m=d.dataFormat==="channelsLast",x=new ct(d.filterShape,"float32"),y=d.padInfo.left,w=d.padInfo.top,v=t.data.get(r.dataId).values,I=t.data.get(a.dataId).values,S=new ct(r.shape,r.dtype,v),C=new ct(a.shape,a.dtype,I);for(let $=0;$<g;++$){let T=Math.max(0,Math.ceil((w-$)/p)),O=Math.min(d.outHeight,(d.inHeight+w-$)/p);for(let M=0;M<b;++M){let L=Math.max(0,Math.ceil((y-M)/f)),B=Math.min(d.outWidth,(d.inWidth+y-M)/f);for(let P=0;P<d.inChannels;++P)for(let U=0;U<d.outChannels;++U){let H=0;for(let G=0;G<d.batchSize;++G)for(let j=T;j<O;++j){let Y=$+j*p-w;for(let q=L;q<B;++q){let Z=M+q*f-y;m?H+=S.get(G,Y,Z,P)*C.get(G,j,q,U):H+=S.get(G,P,Y,Z)*C.get(G,U,j,q)}}x.set(H,$,M,P,U)}}}return t.makeTensorInfo(x.shape,x.dtype,x.values)}var IO={kernelName:cm,backendName:"cpu",kernelFunc:kO};function SO(n){let{inputs:e,backend:t,attrs:s}=n,{dy:r,filter:a}=e,{inputShape:i,strides:o,pad:l,dataFormat:u,dimRoundingMode:c}=s;ae([r,a],"conv2dBackpropInput");let h=le(a.shape),d=le(r.shape),p=xs(u),f=wt(i,a.shape,o,1,l,c,!1,p),g=new ct(f.inShape,"float32"),b=g.values,m=t.data.get(r.dataId).values,x=t.data.get(a.dataId).values,[y,w,v]=h,{batchSize:I,filterHeight:S,filterWidth:C,inChannels:$,inHeight:T,inWidth:O,outChannels:M,outHeight:L,outWidth:B,strideHeight:P,strideWidth:U}=f;p=f.dataFormat;let H=S-1-f.padInfo.top,G=C-1-f.padInfo.left,j=p==="channelsLast",Y=g.strides[0],q=j?g.strides[1]:g.strides[2],Z=j?g.strides[2]:1,Q=j?1:g.strides[1],J=d[0],ne=j?d[1]:d[2],ce=j?d[2]:1,oe=j?1:d[1];for(let he=0;he<I;++he)for(let ge=0;ge<$;++ge)for(let me=0;me<T;++me){let Ie=me-H,Te=Math.max(0,Math.ceil(Ie/P)),Ye=Math.min(L,(S+Ie)/P);for(let Ue=0;Ue<O;++Ue){let Me=Ue-G,Le=Math.max(0,Math.ceil(Me/U)),Ve=Math.min(B,(C+Me)/U),Je=0;for(let Tt=Te;Tt<Ye;++Tt){let ns=Tt*P-Ie;for(let en=Le;en<Ve;++en){let Ln=en*U-Me,ws=J*he+ne*Tt+ce*en,zn=y*(S-1-ns)+w*(C-1-Ln)+v*ge;for(let In=0;In<M;++In){let vs=m[ws+oe*In],Na=x[zn+In];Je+=vs*Na}}}let ts=Y*he+q*me+Z*Ue+Q*ge;b[ts]=Je}}return t.makeTensorInfo(g.shape,g.dtype,g.values)}var CO={kernelName:uh,backendName:"cpu",kernelFunc:SO};function $O(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,filter:a}=e,{strides:i,pad:o,dilations:l}=s;ae([r,a],"conv3d");let u=Gs(r.shape,a.shape,i,l,o),{filterDepth:c,filterHeight:h,filterWidth:d,dilationDepth:p,dilationHeight:f,dilationWidth:g,padInfo:b}=u,m=b.front,x=b.left,y=b.top,w=new ct(u.outShape,r.dtype),v=t.data.get(r.dataId).values,I=t.data.get(a.dataId).values,S=w.values,C=le(r.shape),$=le(a.shape);for(let T=0;T<u.batchSize;++T){let O=T*C[0],M=T*w.strides[0];for(let L=0;L<u.outDepth;++L){let B=M+L*w.strides[1],P=L*u.strideDepth-m;for(let U=0;U<c;++U){let H=P+U*p;if(H<0||H>=u.inDepth)continue;let G=U*$[0],j=O+H*C[1];for(let Y=0;Y<u.outHeight;++Y){let q=B+Y*w.strides[2],Z=Y*u.strideHeight-y;for(let Q=0;Q<h;++Q){let J=Z+Q*f;if(J<0||J>=u.inHeight)continue;let ne=G+Q*$[1],ce=j+J*C[2];for(let oe=0;oe<u.outWidth;++oe){let he=q+oe*u.outChannels,ge=oe*u.strideWidth-x;for(let me=0;me<d;++me){let Ie=ge+me*g;if(Ie<0||Ie>=u.inWidth)continue;let Te=ne+me*$[2],Ye=ce+Ie*u.inChannels,Ue=Te;for(let Me=0;Me<u.inChannels;++Me){let Le=v[Ye+Me];for(let Ve=0;Ve<u.outChannels;++Ve)S[he+Ve]+=Le*I[Ue+Ve];Ue+=u.outChannels}}}}}}}}return t.makeTensorInfo(w.shape,w.dtype,w.values)}var NO={kernelName:ch,backendName:"cpu",kernelFunc:$O};function TO(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,dy:a}=e,{strides:i,pad:o,filterShape:l}=s;ae([r,a],"conv3dBackpropFilterV2");let u=le(r.shape),c=le(a.shape),h=Gs(r.shape,l,i,1,o),d=h.strideDepth,p=h.strideHeight,f=h.strideWidth,g=h.filterDepth,b=h.filterHeight,m=h.filterWidth,x=new ct(h.filterShape,"float32"),y=x.values,[w,v,I,S]=x.strides,C=t.data.get(a.dataId).values,[$,T,O,M]=c,L=t.data.get(r.dataId).values,[B,P,U,H]=u,G=h.padInfo.front,j=h.padInfo.left,Y=h.padInfo.top;for(let q=0;q<g;++q){let Z=Math.max(0,Math.ceil((G-q)/d)),Q=Math.min(h.outDepth,(h.inDepth+G-q)/d),J=q*w;for(let ne=0;ne<b;++ne){let ce=Math.max(0,Math.ceil((Y-ne)/p)),oe=Math.min(h.outHeight,(h.inHeight+Y-ne)/p),he=ne*v+J;for(let ge=0;ge<m;++ge){let me=Math.max(0,Math.ceil((j-ge)/f)),Ie=Math.min(h.outWidth,(h.inWidth+j-ge)/f),Te=ge*I+he;for(let Ye=0;Ye<h.inChannels;++Ye){let Ue=Ye*S+Te;for(let Me=0;Me<h.outChannels;++Me){let Le=0;for(let Ve=0;Ve<h.batchSize;++Ve){let Je=Ve*B,ts=Ve*$;for(let Tt=Z;Tt<Q;++Tt){let ns=(q+Tt*d-G)*P+Je,en=Tt*T+ts;for(let Ln=ce;Ln<oe;++Ln){let ws=(ne+Ln*p-Y)*U+ns,zn=Ln*O+en;for(let In=me;In<Ie;++In){let vs=(ge+In*f-j)*H+ws,Na=In*M+zn;Le+=L[vs+Ye]*C[Na+Me]}}}}y[Ue+Me]=Le}}}}}return t.makeTensorInfo(x.shape,x.dtype,x.values)}var EO={kernelName:hm,backendName:"cpu",kernelFunc:TO};function RO(n){let{inputs:e,backend:t,attrs:s}=n,{dy:r,filter:a}=e,{pad:i,strides:o,inputShape:l}=s;ae([r],"conv3dBackpropInputV2");let u=le(r.shape),c=le(a.shape),h=Gs(l,a.shape,o,1,i),d=new ct(h.inShape,"float32"),p=d.values,[f,g,b,m]=d.strides,x=t.data.get(r.dataId).values,[y,w,v,I]=u,S=t.data.get(a.dataId).values,[C,$,T,O]=c,{batchSize:M,filterDepth:L,filterHeight:B,filterWidth:P,inChannels:U,inDepth:H,inHeight:G,inWidth:j,outChannels:Y,outDepth:q,outHeight:Z,outWidth:Q,strideDepth:J,strideHeight:ne,strideWidth:ce}=h,oe=L-1-h.padInfo.front,he=B-1-h.padInfo.top,ge=P-1-h.padInfo.left;for(let me=0;me<M;++me)for(let Ie=0;Ie<U;++Ie)for(let Te=0;Te<H;++Te){let Ye=Te-oe,Ue=Math.max(0,Math.ceil(Ye/J)),Me=Math.min(q,(L+Ye)/J);for(let Le=0;Le<G;++Le){let Ve=Le-he,Je=Math.max(0,Math.ceil(Ve/ne)),ts=Math.min(Z,(B+Ve)/ne);for(let Tt=0;Tt<j;++Tt){let ns=Tt-ge,en=Math.max(0,Math.ceil(ns/ce)),Ln=Math.min(Q,(P+ns)/ce),ws=0;for(let zn=Ue;zn<Me;++zn){let In=zn*J-Ye;for(let vs=Je;vs<ts;++vs){let Na=vs*ne-Ve;for(let zo=en;zo<Ln;++zo){let oI=zo*ce-ns,lI=y*me+w*zn+v*vs+I*zo,uI=C*(L-1-In)+$*(B-1-Na)+T*(P-1-oI)+O*Ie;for(let Po=0;Po<Y;++Po){let cI=x[lI+Po],hI=S[uI+Po];ws+=cI*hI}}}}p[f*me+g*Te+b*Le+m*Tt+Ie]=ws}}}return t.makeTensorInfo(d.shape,d.dtype,d.values)}var AO={kernelName:dm,backendName:"cpu",kernelFunc:RO};var FO=De(Ai,n=>Math.cos(n)),DO={kernelName:Ai,backendName:"cpu",kernelFunc:FO};var _O=De(Fi,n=>Math.cosh(n)),OO={kernelName:Fi,backendName:"cpu",kernelFunc:_O};function MO(n){let{inputs:e,backend:t,attrs:s}=n,{image:r,boxes:a,boxInd:i}=e,{cropSize:o,method:l,extrapolationValue:u}=s,[c,h,d,p]=r.shape,f=a.shape[0],[g,b]=o,m=ve([f,g,b,p],"float32"),x=t.data.get(a.dataId).values,y=t.data.get(i.dataId).values,w=t.data.get(r.dataId).values,v=le(r.shape),I=le(m.shape);for(let S=0;S<f;S++){let C=S*4,$=x[C],T=x[C+1],O=x[C+2],M=x[C+3],L=y[S];if(L>=c)continue;let B=g>1?(O-$)*(h-1)/(g-1):0,P=b>1?(M-T)*(d-1)/(b-1):0;for(let U=0;U<g;U++){let H=g>1?$*(h-1)+U*B:.5*($+O)*(h-1);if(H<0||H>h-1){for(let G=0;G<b;G++)for(let j=0;j<p;j++){let Y=j+G*I[2]+U*I[1]+S*I[0];m.values[Y]=u}continue}if(l==="bilinear"){let G=Math.floor(H),j=Math.ceil(H),Y=H-G;for(let q=0;q<b;q++){let Z=b>1?T*(d-1)+q*P:.5*(T+M)*(d-1);if(Z<0||Z>d-1){for(let ce=0;ce<p;ce++){let oe=ce+q*I[2]+U*I[1]+S*I[0];m.values[oe]=u}continue}let Q=Math.floor(Z),J=Math.ceil(Z),ne=Z-Q;for(let ce=0;ce<p;ce++){let oe=ce+Q*v[2]+G*v[1]+L*v[0],he=w[oe];oe=ce+J*v[2]+G*v[1]+L*v[0];let ge=w[oe];oe=ce+Q*v[2]+j*v[1]+L*v[0];let me=w[oe];oe=ce+J*v[2]+j*v[1]+L*v[0];let Ie=w[oe],Te=he+(ge-he)*ne,Ye=me+(Ie-me)*ne;oe=ce+q*I[2]+U*I[1]+S*I[0],m.values[oe]=Te+(Ye-Te)*Y}}}else for(let G=0;G<b;++G){let j=b>1?T*(d-1)+G*P:.5*(T+M)*(d-1);if(j<0||j>d-1){for(let Z=0;Z<p;Z++){let Q=Z+G*I[2]+U*I[1]+S*I[0];m.values[Q]=u}continue}let Y=Math.round(j),q=Math.round(H);for(let Z=0;Z<p;Z++){let Q=Z+Y*v[2]+q*v[1]+L*v[0],J=Z+G*I[2]+U*I[1]+S*I[0];m.values[J]=w[Q]}}}}return t.makeTensorInfo(m.shape,m.dtype,m.values)}var LO={kernelName:fm,backendName:"cpu",kernelFunc:MO};function zO(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,exclusive:i,reverse:o}=s;ae(r,"cumprod");let l=Qe([a],r.shape.length),u=r;l!=null&&(u=Ut({inputs:{x:r},backend:t,attrs:{perm:l}}));let c=rt(1,r.shape.length)[0];if(c!==u.shape.length-1)throw new Error(`backend.cumprod in CPU expects an inner-most axis=${u.shape.length-1} but got axis=${c}`);let h=Yt(u.dtype,"int32"),d=Jg(V(u.shape),h),p=t.data.get(u.dataId).values,f=u.shape[u.shape.length-1],g=o?(m,x)=>m+f-x-1:(m,x)=>m+x;for(let m=0;m<p.length;m+=f)for(let x=0;x<f;x++){let y=g(m,x);if(x===0)d[y]=i?1:p[y];else{let w=g(m,x-1);d[y]=i?p[w]*d[w]:p[y]*d[w]}}let b=t.makeTensorInfo(u.shape,h,d);if(l!=null){let m=Hs(l),x=Ut({inputs:{x:b},backend:t,attrs:{perm:m}});return t.disposeIntermediateTensorInfo(b),t.disposeIntermediateTensorInfo(u),x}return b}var PO={kernelName:pm,backendName:"cpu",kernelFunc:zO};function BO(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,exclusive:i,reverse:o}=s;ae(r,"cumsum");let l=Qe([a],r.shape.length),u=r;l!=null&&(u=Ut({inputs:{x:r},backend:t,attrs:{perm:l}}));let c=rt(1,r.shape.length)[0];if(c!==u.shape.length-1)throw new Error(`backend.cumsum in CPU expects an inner-most axis=${u.shape.length-1} but got axis=${c}`);let h=Yt(u.dtype,"int32"),d=Ct(V(u.shape),h),p=t.data.get(u.dataId).values,f=u.shape[u.shape.length-1],g=o?(m,x)=>m+f-x-1:(m,x)=>m+x;for(let m=0;m<p.length;m+=f)for(let x=0;x<f;x++){let y=g(m,x);if(x===0)d[y]=i?0:p[y];else{let w=g(m,x-1);d[y]=i?p[w]+d[w]:p[y]+d[w]}}let b=t.makeTensorInfo(u.shape,h,d);if(l!=null){let m=Hs(l),x=Ut({inputs:{x:b},backend:t,attrs:{perm:m}});return t.disposeIntermediateTensorInfo(b),t.disposeIntermediateTensorInfo(u),x}return b}var WO={kernelName:hh,backendName:"cpu",kernelFunc:BO};function UO(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,weights:a}=e,{size:i,binaryOutput:o}=s;if(r.shape.length===1){let l=t.data.get(r.dataId).values,u=t.data.get(a.dataId).values,c=cx(l,u,a.dtype,a.shape,i);return t.makeTensorInfo([i],a.dtype,c)}else if(r.shape.length===2){let l=t.bufferSync(r),u=t.bufferSync(a),c=lv(l,u,i,o);return t.makeTensorInfo(c.shape,a.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${r.shape.length}.`)}var VO={kernelName:gm,backendName:"cpu",kernelFunc:UO};function GO(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{blockSize:a,dataFormat:i}=s;k(i==="NHWC",()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${i}`);let o=r.shape[0],l=r.shape[1],u=r.shape[2],c=r.shape[3],h=l*a,d=u*a,p=c/(a*a),f=t.data.get(r.dataId).values,g=new Float32Array(o*h*d*p),b=0;for(let m=0;m<o;++m)for(let x=0;x<h;++x){let y=Math.floor(x/a),w=x%a;for(let v=0;v<d;++v){let I=Math.floor(v/a),S=v%a,C=(w*a+S)*p;for(let $=0;$<p;++$){let T=$+C+c*(I+u*(y+l*m));g[b++]=f[T]}}}return t.makeTensorInfo([o,h,d,p],r.dtype,g)}var HO={kernelName:mm,backendName:"cpu",kernelFunc:GO};function lk(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,filter:a}=e,{strides:i,pad:o,dilations:l,dimRoundingMode:u}=s;ae([r,a],"depthwiseConv2DNative");let c=le(r.shape),h=le(a.shape),d=l;d==null&&(d=[1,1]),k($t(i,d),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${d}'`);let p=wt(r.shape,a.shape,i,d,o,u,!0),{filterHeight:f,filterWidth:g,dilationHeight:b,dilationWidth:m,padInfo:x}=p,y=x.left,w=x.top,v=p.outChannels/p.inChannels,I=new ct(p.outShape,r.dtype),S=t.data.get(r.dataId).values,C=t.data.get(a.dataId).values,$=I.values;for(let T=0;T<p.batchSize;++T){let O=T*c[0],M=T*I.strides[0];for(let L=0;L<p.outHeight;++L){let B=M+L*I.strides[1],P=L*p.strideHeight-w;for(let U=0;U<f;++U){let H=P+U*b;if(H<0||H>=p.inHeight)continue;let G=U*h[0],j=O+H*c[1];for(let Y=0;Y<p.outWidth;++Y){let q=B+Y*I.strides[2],Z=Y*p.strideWidth-y;for(let Q=0;Q<g;++Q){let J=Z+Q*m;if(J<0||J>=p.inWidth)continue;let ne=G+Q*h[1],ce=j+J*p.inChannels,oe=q,he=ne;for(let ge=0;ge<p.inChannels;++ge){let me=S[ce+ge];for(let Ie=0;Ie<v;++Ie)$[oe+Ie]+=me*C[he+Ie];oe+=v,he+=v}}}}}}return t.makeTensorInfo(I.shape,I.dtype,I.values)}var jO={kernelName:dh,backendName:"cpu",kernelFunc:lk};function KO(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,dy:a}=e,{strides:i,dilations:o,pad:l,dimRoundingMode:u,filterShape:c}=s;ae([r,a],"depthwiseConv2dNativeBackpropFilter");let h=wt(r.shape,c,i,o,l,u,!0),{strideHeight:d,strideWidth:p,filterHeight:f,filterWidth:g}=h,b=new ct(h.filterShape,"float32"),m=h.padInfo.left,x=h.padInfo.top,y=h.outChannels/h.inChannels,w=t.data.get(r.dataId).values,v=new ct(r.shape,r.dtype,w),I=t.data.get(a.dataId).values,S=new ct(a.shape,a.dtype,I);for(let C=0;C<f;++C){let $=Math.max(0,Math.ceil((x-C)/d)),T=Math.min(h.outHeight,(h.inHeight+x-C)/d);for(let O=0;O<g;++O){let M=Math.max(0,Math.ceil((m-O)/p)),L=Math.min(h.outWidth,(h.inWidth+m-O)/p);for(let B=0;B<h.outChannels;++B){let P=Math.trunc(B/y),U=B%y,H=0;for(let G=0;G<h.batchSize;++G)for(let j=$;j<T;++j){let Y=C+j*d-x;for(let q=M;q<L;++q){let Z=O+q*p-m;H+=v.get(G,Y,Z,P)*S.get(G,j,q,B)}}b.set(H,C,O,P,U)}}}return t.makeTensorInfo(b.shape,b.dtype,b.values)}var qO={kernelName:bm,backendName:"cpu",kernelFunc:KO};function XO(n){let{inputs:e,backend:t,attrs:s}=n,{dy:r,filter:a}=e,{strides:i,dilations:o,pad:l,dimRoundingMode:u,inputShape:c}=s;ae([r,a],"depthwiseConv2DNativeBackpropInput");let h=le(r.shape),d=le(a.shape),p=wt(c,a.shape,i,o,l,u,!0),f=new ct(p.inShape,"float32"),g=f.values,[b,m,x]=f.strides,y=t.data.get(r.dataId).values,[w,v,I]=h,S=t.data.get(a.dataId).values,[C,$,T]=d,{batchSize:O,filterHeight:M,filterWidth:L,inChannels:B,inHeight:P,inWidth:U,outChannels:H,outHeight:G,outWidth:j,strideHeight:Y,strideWidth:q}=p,Z=M-1-p.padInfo.top,Q=L-1-p.padInfo.left,J=H/B;for(let ne=0;ne<O;++ne)for(let ce=0;ce<B;++ce)for(let oe=0;oe<P;++oe){let he=oe-Z,ge=Math.max(0,Math.ceil(he/Y)),me=Math.min(G,(M+he)/Y);for(let Ie=0;Ie<U;++Ie){let Te=Ie-Q,Ye=Math.max(0,Math.ceil(Te/q)),Ue=Math.min(j,(L+Te)/q),Me=0;for(let Le=ge;Le<me;++Le){let Ve=Le*Y-he;for(let Je=Ye;Je<Ue;++Je){let ts=Je*q-Te,Tt=w*ne+v*Le+I*Je,ns=C*(M-1-Ve)+$*(L-1-ts)+T*ce;for(let en=0;en<J;++en){let Ln=ce*J+en,ws=y[Tt+Ln],zn=S[ns+en];Me+=ws*zn}}}g[b*ne+m*oe+x*Ie+ce]=Me}}return t.makeTensorInfo(f.shape,f.dtype,f.values)}var YO={kernelName:xm,backendName:"cpu",kernelFunc:XO};function ZO(n){let{inputs:e,backend:t}=n,{x:s}=e,r=V(s.shape),a=t.data.get(s.dataId).values,i=ve([r,r],s.dtype),o=i.values;for(let u=0;u<a.length;u++)o[u*r+u]=a[u];let l=[...s.shape,...s.shape];return t.makeTensorInfo(l,i.dtype,i.values)}var QO={kernelName:Iy,backendName:"cpu",kernelFunc:ZO};var JO={kernelName:ph,backendName:"cpu",kernelFunc:({inputs:n,backend:e,attrs:t})=>{let{x:s,filter:r}=n,{strides:a,pad:i,dilations:o}=t,l=e,u=l.data.get(s.dataId).values,c=s.shape.length,h=l.data.get(r.dataId).values,d=r.shape.length,{batchSize:p,inHeight:f,inWidth:g,inChannels:b,outHeight:m,outWidth:x,padInfo:y,strideHeight:w,strideWidth:v,filterHeight:I,filterWidth:S,dilationHeight:C,dilationWidth:$,outShape:T}=yo(s.shape,r.shape,a,i,"NHWC",o),O=V(T),M=T.length,L=et(s.dtype,O);for(let B=0;B<p;++B)for(let P=0;P<m;++P){let U=P*w-y.top;for(let H=0;H<x;++H){let G=H*v-y.left;for(let j=0;j<b;++j){let Y=Number.MIN_SAFE_INTEGER;for(let Z=0;Z<I;++Z){let Q=U+Z*C;if(Q>=0&&Q<f)for(let J=0;J<S;++J){let ne=G+J*$;if(ne>=0&&ne<g){let ce=jn([B,Q,ne,j],c,le(s.shape)),oe=jn([Z,J,j],d,le(r.shape)),he=u[ce]+h[oe];he>Y&&(Y=he)}}}let q=jn([B,P,H,j],M,le(T));L[q]=Y}}}return{dataId:l.write(Tr(L,s.dtype),T,s.dtype),shape:T,dtype:s.dtype}}};var e3={kernelName:hp,backendName:"cpu",kernelFunc:({inputs:n,backend:e,attrs:t})=>{let{x:s,filter:r,dy:a}=n,{strides:i,pad:o,dilations:l}=t,u=e,c=Tn(s.shape,u.data.get(s.dataId).values),h=Tn(r.shape,u.data.get(r.dataId).values),{batchSize:d,inHeight:p,inWidth:f,inChannels:g,outHeight:b,outWidth:m,padInfo:x,strideHeight:y,strideWidth:w,filterHeight:v,filterWidth:I,dilationHeight:S,dilationWidth:C,outShape:$}=yo(s.shape,r.shape,i,o,"NHWC",l);k(a.rank===$.length,()=>`Error in ${hp}, dy must have the same rank as output ${$.length}, but got ${a.rank}`);let T=Tn($,u.data.get(a.dataId).values),O=yy(r.shape,r.dtype);for(let M=0;M<d;++M)for(let L=0;L<b;++L){let B=L*y-x.top;for(let P=0;P<m;++P){let U=P*w-x.left;for(let H=0;H<g;++H){let G=Number.MIN_SAFE_INTEGER,j=0,Y=0;for(let q=0;q<v;++q){let Z=B+q*S;if(Z>=0&&Z<p)for(let Q=0;Q<I;++Q){let J=U+Q*C;if(J>=0&&J<f){let ne=c[M][Z][J][H]+h[q][Q][H];ne>G&&(G=ne,j=q,Y=Q)}}}O[j][Y][H]+=T[M][L][P][H]}}}return{dataId:u.write(Tr(O,s.dtype),r.shape,r.dtype),shape:r.shape,dtype:r.dtype}}};var t3={kernelName:cp,backendName:"cpu",kernelFunc:({inputs:n,backend:e,attrs:t})=>{let{x:s,filter:r,dy:a}=n,{strides:i,pad:o,dilations:l}=t,u=e,c=Tn(s.shape,u.data.get(s.dataId).values),h=Tn(r.shape,u.data.get(r.dataId).values),{batchSize:d,inHeight:p,inWidth:f,inChannels:g,outHeight:b,outWidth:m,padInfo:x,strideHeight:y,strideWidth:w,filterHeight:v,filterWidth:I,dilationHeight:S,dilationWidth:C,outShape:$}=yo(s.shape,r.shape,i,o,"NHWC",l);k(a.rank===$.length,()=>`Error in ${cp}, dy must have the same rank as output ${$.length}, but got ${a.rank}`);let T=Tn($,u.data.get(a.dataId).values),O=yy(s.shape,s.dtype);for(let M=0;M<d;++M)for(let L=0;L<b;++L){let B=L*y-x.top;for(let P=0;P<m;++P){let U=P*w-x.left;for(let H=0;H<g;++H){let G=Number.MIN_SAFE_INTEGER,j=B<0?0:B,Y=U<0?0:U;for(let q=0;q<v;++q){let Z=B+q*S;if(Z>=0&&Z<p)for(let Q=0;Q<I;++Q){let J=U+Q*C;if(J>=0&&J<f){let ne=c[M][Z][J][H]+h[q][Q][H];ne>G&&(G=ne,j=Z,Y=J)}}}O[M][j][Y][H]+=T[M][L][P][H]}}}return{dataId:u.write(Tr(O,s.dtype),s.shape,s.dtype),shape:s.shape,dtype:s.dtype}}};function n3(n){let{inputs:e,backend:t,attrs:s}=n,{image:r}=e,{canvas:a,options:i}=s,{contextOptions:o,imageOptions:l}=i||{},u=l?.alpha||1,c=o?.contextType||"2d";if(c!=="2d")throw new Error(`Context type ${o.contextType} is not supported by the CPU backend.`);let h=a.getContext(c,o?.contextAttributes||{});if(h==null)throw new Error(`Could not get the context with ${c} type.`);let[d,p]=r.shape.slice(0,2),f=r.shape.length===2?1:r.shape[2],g=t.data.get(r.dataId).values,b=r.dtype==="float32"?255:1,m=new Uint8ClampedArray(p*d*4);for(let y=0;y<d*p;++y){let w=[0,0,0,255*u];for(let I=0;I<f;I++){let S=g[y*f+I];if(r.dtype==="float32"){if(S<0||S>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${S}.`)}else if(r.dtype==="int32"&&(S<0||S>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${S}.`);f===1?(w[0]=S*b,w[1]=S*b,w[2]=S*b):w[I]=S*b}let v=y*4;m[v+0]=Math.round(w[0]),m[v+1]=Math.round(w[1]),m[v+2]=Math.round(w[2]),m[v+3]=Math.round(w[3])}a.width=p,a.height=d;let x=new ImageData(m,p,d);return h.putImageData(x,0,0),r}var s3={kernelName:TI,backendName:"cpu",kernelFunc:n3};function Fo(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,keepDims:i}=s;ae(r,"sum");let o;r.dtype==="bool"?o=Bs({inputs:{x:r},backend:t,attrs:{dtype:"int32"}}):o=Jn({inputs:{x:r},backend:t});let l=o.shape.length,u=ke(a,o.shape),c=Qe(u,l),h=u,d=o;c!=null&&(d=Ut({inputs:{x:o},backend:t,attrs:{perm:c}}),h=rt(h.length,l)),vt("sum",h,d.shape.length);let[p,f]=xt(d.shape,h),g=Yt(d.dtype,"int32"),b=Rc(t,p,g),m=V(f),x=t.data.get(b.dataId).values,y=t.data.get(d.dataId).values;for(let w=0;w<x.length;++w){let v=w*m,I=0;for(let S=0;S<m;++S)I+=y[v+S];x[w]=I}if(i){let w=lt(b.shape,u),v=b;b=We({inputs:{x:b},backend:t,attrs:{shape:w}}),t.disposeIntermediateTensorInfo(v)}return t.disposeIntermediateTensorInfo(o),c!=null&&t.disposeIntermediateTensorInfo(d),b}var r3={kernelName:jh,backendName:"cpu",kernelFunc:Fo};function a3(n){let{inputs:e,backend:t,attrs:s}=n,{equation:r}=s,a=e,{allDims:i,summedDims:o,idDims:l}=Kb(r,a.length);Xb(i.length,l,a);let{path:u,steps:c}=Yb(o,l),h=c.length,d=null,p=i.length,f=[];for(let g=0;g<h;++g){for(let b of c[g]){let{permutationIndices:m,expandDims:x}=qb(p,l[b]),y;Zb(m)?y=a[b]:(y=Ut({inputs:{x:a[b]},backend:t,attrs:{perm:m}}),f.push(y));let w=y.shape.slice();for(let v=0;v<x.length;++v)w.splice(x[v],0,1);Ae(y.shape,w)||(y=We({inputs:{x:y},backend:t,attrs:{shape:w}}),f.push(y)),d===null?d=y:(d=md({inputs:{a:y,b:d},backend:t}),f.push(d))}g<h-1&&(u[g]>=0&&(d=Fo({inputs:{x:d},backend:t,attrs:{axis:u[g]-(i.length-p),keepDims:!1}}),f.push(d)),p--)}for(let g of f)g!==d&&t.disposeIntermediateTensorInfo(g);return d}var i3={kernelName:ym,backendName:"cpu",kernelFunc:a3};function o3(n){let{inputs:e,backend:t}=n,{dy:s,y:r}=e;ae([s,r],"eluGrad");let a=new Float32Array(V(r.shape)),i=t.data.get(r.dataId).values,o=t.data.get(s.dataId).values;for(let l=0;l<i.length;++l){let u=i[l];u>=0?a[l]=o[l]:a[l]=o[l]*(u+1)}return t.makeTensorInfo(r.shape,"float32",a)}var l3={kernelName:wm,backendName:"cpu",kernelFunc:o3};var u3=Bb,c3=Wb,h3=Ub,d3=Vb,p3=Gb,f3=Hb,g3=De(Oi,n=>{let e=Math.sign(n),t=Math.abs(n),s=1/(1+u3*t);return e*(1-((((f3*s+p3)*s+d3)*s+h3)*s+c3)*s*Math.exp(-t*t))}),m3={kernelName:Oi,backendName:"cpu",kernelFunc:g3};function Fc(n){let{inputs:e,backend:t,attrs:s}=n,{input:r}=e,{dim:a}=s,i=r.shape.length,o=r.shape.slice(),l=a;return a<0&&(k(-(i+1)<=a,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+a+1),o.splice(l,0,1),We({inputs:{x:r},backend:t,attrs:{shape:o}})}var b3={kernelName:gh,backendName:"cpu",kernelFunc:Fc};var x3=it((n,e)=>n/e),mx=ft(Di,x3),mf={kernelName:Di,backendName:"cpu",kernelFunc:mx};function uk(n,e,t){let s=n.shape,r=s[0],a=s[1],i=t.data.get(n.dataId),o=i.complexTensorInfos.real,l=i.complexTensorInfos.imag,u=[r,a],c=V(u),h=St("float32",c),d=St("float32",c);for(let b=0;b<r;b++){let m=Ir({inputs:{x:o},backend:t,attrs:{begin:[b,0],size:[1,a]}}),x=Ir({inputs:{x:l},backend:t,attrs:{begin:[b,0],size:[1,a]}}),y=Kt({inputs:{real:m,imag:x},backend:t}),{real:w,imag:v}=y3(y,e,t),I=hs(w,v);for(let S=0;S<a;S++){let C=jb(I,S);h[b*a+S]=C.real,d[b*a+S]=C.imag}t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(x),t.disposeIntermediateTensorInfo(y)}let p=t.makeTensorInfo(u,"float32",h),f=t.makeTensorInfo(u,"float32",d),g=Kt({inputs:{real:p,imag:f},backend:t});return t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(f),g}function y3(n,e,t){let s=V(n.shape),r=t.data.get(n.dataId),a=t.data.get(r.complexTensorInfos.real.dataId).values,i=t.data.get(r.complexTensorInfos.imag.dataId).values;if(w3(s)){let o=bf(a,i,s,e,t),l=[n.shape[0],n.shape[1]];if(e){let u=t.makeTensorInfo(l,"float32",o.real),c=t.makeTensorInfo(l,"float32",o.imag),h=t.makeTensorInfo([],"float32",Vs(s,"float32")),d=Jn({inputs:{x:h},backend:t}),p=mf.kernelFunc({inputs:{a:u,b:h},backend:t}),f=mf.kernelFunc({inputs:{a:c,b:d},backend:t}),g=t.data.get(p.dataId).values,b=t.data.get(f.dataId).values;return t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(c),t.disposeIntermediateTensorInfo(h),t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(f),{real:g,imag:b}}return o}else{let o=hs(a,i),l=v3(o,s,e);return aw(l)}}function w3(n){return(n&n-1)===0}function bf(n,e,t,s,r){if(t===1)return{real:n,imag:e};let a=hs(n,e),i=t/2,o=iw(a),l=o.real,u=o.imag,c=[l.length],h=r.makeTensorInfo(c,"float32",l),d=r.makeTensorInfo(c,"float32",u),p=Kt({inputs:{real:h,imag:d},backend:r}),f=ow(a),g=f.real,b=f.imag,m=[g.length],x=r.makeTensorInfo(m,"float32",g),y=r.makeTensorInfo(m,"float32",b),w=Kt({inputs:{real:x,imag:y},backend:r}),v=bf(l,u,i,s,r),I=v.real,S=v.imag,C=[I.length],$=r.makeTensorInfo(C,"float32",I),T=r.makeTensorInfo(C,"float32",S),O=Kt({inputs:{real:$,imag:T},backend:r}),M=bf(g,b,i,s,r),L=M.real,B=M.imag,P=[L.length],U=r.makeTensorInfo(P,"float32",L),H=r.makeTensorInfo(P,"float32",B),G=Kt({inputs:{real:U,imag:H},backend:r}),j=uw(t,s),Y=[j.real.length],q=r.makeTensorInfo(Y,"float32",j.real),Z=r.makeTensorInfo(Y,"float32",j.imag),Q=Kt({inputs:{real:q,imag:Z},backend:r}),J=md({inputs:{a:Q,b:G},backend:r}),ne=ua({inputs:{a:O,b:J},backend:r}),ce=fx({inputs:{a:O,b:J},backend:r}),oe=kr({inputs:{input:ne},backend:r}),he=kr({inputs:{input:ce},backend:r}),ge=ca({inputs:{input:ne},backend:r}),me=ca({inputs:{input:ce},backend:r}),Ie=ha({inputs:[oe,he],backend:r,attrs:{axis:0}}),Te=ha({inputs:[ge,me],backend:r,attrs:{axis:0}}),Ye=r.data.get(Ie.dataId).values,Ue=r.data.get(Te.dataId).values;return r.disposeIntermediateTensorInfo(h),r.disposeIntermediateTensorInfo(d),r.disposeIntermediateTensorInfo(p),r.disposeIntermediateTensorInfo(x),r.disposeIntermediateTensorInfo(y),r.disposeIntermediateTensorInfo(w),r.disposeIntermediateTensorInfo($),r.disposeIntermediateTensorInfo(T),r.disposeIntermediateTensorInfo(O),r.disposeIntermediateTensorInfo(U),r.disposeIntermediateTensorInfo(H),r.disposeIntermediateTensorInfo(G),r.disposeIntermediateTensorInfo(q),r.disposeIntermediateTensorInfo(Z),r.disposeIntermediateTensorInfo(Q),r.disposeIntermediateTensorInfo(J),r.disposeIntermediateTensorInfo(ne),r.disposeIntermediateTensorInfo(ce),r.disposeIntermediateTensorInfo(oe),r.disposeIntermediateTensorInfo(ge),r.disposeIntermediateTensorInfo(he),r.disposeIntermediateTensorInfo(me),r.disposeIntermediateTensorInfo(Ie),r.disposeIntermediateTensorInfo(Te),{real:Ye,imag:Ue}}function v3(n,e,t){let s=new Float32Array(e*2);for(let r=0;r<e;r++){let a=0,i=0;for(let o=0;o<e;o++){let l=cw(r*o,e,t),u=jb(n,o);a+=u.real*l.real-u.imag*l.imag,i+=u.real*l.imag+u.imag*l.real}t&&(a/=e,i/=e),lw(s,a,i,r)}return s}function k3(n){let{inputs:e,backend:t}=n,{input:s}=e,r=V(s.shape),a=s.shape[s.shape.length-1],i=r/a,o=We({inputs:{x:s},backend:t,attrs:{shape:[i,a]}}),l=uk(o,!1,t),u=We({inputs:{x:l},backend:t,attrs:{shape:s.shape}});return t.disposeIntermediateTensorInfo(o),t.disposeIntermediateTensorInfo(l),u}var I3={kernelName:vm,backendName:"cpu",kernelFunc:k3};function bx(n){let{backend:e,attrs:t}=n,{shape:s,value:r,dtype:a}=t,i=a||fa(r),o=et(i,V(s));return C3(o,r,i),e.makeTensorInfo(s,i,o)}var S3={kernelName:km,backendName:"cpu",kernelFunc:bx};function C3(n,e,t){n.fill(e)}var $3={kernelName:Im,backendName:"cpu",kernelFunc:({inputs:n,attrs:e,backend:t})=>{let{image:s}=n,r=t,a=St(s.dtype,V(s.shape)),[i,o,l,u]=s.shape,c=r.data.get(s.dataId).values;for(let h=0;h<i;h++){let d=h*l*o*u;for(let p=0;p<o;p++){let f=p*(l*u);for(let g=0;g<l;g++){let b=g*u;for(let m=0;m<u;m++){let x=Math.round(l-g-1),y=d+f+b+m,w=c[y];if(x>=0&&x<l){let v=x*u,I=d+f+v+m;w=c[I]}a[y]=w}}}}return{dataId:r.write(a,s.shape,s.dtype),shape:s.shape,dtype:s.dtype}}};function N3(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,filter:a,bias:i,preluActivationWeights:o}=e,{strides:l,pad:u,dataFormat:c,dilations:h,dimRoundingMode:d,activation:p,leakyreluAlpha:f}=s,g=ok({inputs:{x:r,filter:a},backend:t,attrs:{strides:l,pad:u,dataFormat:c,dilations:h,dimRoundingMode:d}});if(i){let b=g;if(c==="NCHW"&&i.shape.length===1&&i.shape[0]!==1){let m=We({inputs:{x:i},backend:t,attrs:{shape:[i.shape[0],1,1]}});g=ua({inputs:{a:g,b:m},backend:t}),t.disposeIntermediateTensorInfo(m)}else g=ua({inputs:{a:g,b:i},backend:t});t.disposeIntermediateTensorInfo(b)}if(p){let b=g;if(c==="NCHW"&&p==="prelu"&&o.shape.length===1&&o.shape[0]!==1){let m=We({inputs:{x:o},backend:t,attrs:{shape:[o.shape[0],1,1]}});g=Ac(t,g,p,m,f),t.disposeIntermediateTensorInfo(m)}else g=Ac(t,g,p,o,f);t.disposeIntermediateTensorInfo(b)}return g}var T3={kernelName:ll,backendName:"cpu",kernelFunc:N3};function E3(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,filter:a,bias:i,preluActivationWeights:o}=e,{strides:l,pad:u,dataFormat:c,dilations:h,dimRoundingMode:d,activation:p,leakyreluAlpha:f}=s,g=lk({inputs:{x:r,filter:a},backend:t,attrs:{strides:l,pad:u,dataFormat:c,dilations:h,dimRoundingMode:d}});if(i){let b=g;g=ua({inputs:{a:g,b:i},backend:t}),t.disposeIntermediateTensorInfo(b)}if(p){let b=g;g=Ac(t,g,p,o,f),t.disposeIntermediateTensorInfo(b)}return g}var R3={kernelName:Uy,backendName:"cpu",kernelFunc:E3};function A3(n){let{inputs:e,backend:t}=n,{params:s,indices:r}=e,a=V(s.shape),i=r.shape,o=i[i.length-1],[l,u,c,h]=Eb(s,r);if(u===0)return t.makeTensorInfo(l,s.dtype,[]);let d=t.data.get(r.dataId).values,p=t.bufferSync(s),f=yv(d,p,s.dtype,u,o,c,h,s.shape,a);return t.makeTensorInfo(l,s.dtype,f.values)}var F3={kernelName:Sy,backendName:"cpu",kernelFunc:A3};function D3(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,indices:a}=e,{axis:i,batchDims:o}=s;ae([r,a],"gatherV2");let l=ke(i,r.shape)[0],u=t.data.get(a.dataId).values,c=r.shape[l];for(let w=0;w<u.length;++w){let v=u[w];k(v<=c-1&&v>=0,()=>`GatherV2: the index value ${v} is not in [0, ${c-1}]`)}let h=o;o==null&&(h=0);let d=V(a.shape),p=Jb(r,a,l,h),f=We({inputs:{x:r},backend:t,attrs:{shape:[p.batchSize,p.outerSize,p.dimSize,p.sliceSize]}}),g=We({inputs:{x:a},backend:t,attrs:{shape:[p.batchSize,d/p.batchSize]}}),b=[p.batchSize,p.outerSize,d/p.batchSize,p.sliceSize],m=t.bufferSync(g),x=t.bufferSync(f),y=wv(x,m,b);return t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(g),t.makeTensorInfo(p.outputShape,y.dtype,y.values)}var _3={kernelName:bh,backendName:"cpu",kernelFunc:D3};function O3(n){let{inputs:e,backend:t}=n,{input:s}=e,r=V(s.shape),a=s.shape[s.shape.length-1],i=r/a,o=We({inputs:{x:s},backend:t,attrs:{shape:[i,a]}}),l=uk(o,!0,t),u=We({inputs:{x:l},backend:t,attrs:{shape:s.shape}});return t.disposeIntermediateTensorInfo(o),t.disposeIntermediateTensorInfo(l),u}var M3={kernelName:Sm,backendName:"cpu",kernelFunc:O3};var L3=De(Ui,n=>Number.isFinite(n)?1:0,"bool"),z3={kernelName:Ui,backendName:"cpu",kernelFunc:L3};var P3=De(Vi,n=>Math.abs(n)===1/0?1:0,"bool"),B3={kernelName:Vi,backendName:"cpu",kernelFunc:P3};var W3=De(Gi,n=>Number.isNaN(n)?1:0,"bool"),U3={kernelName:Gi,backendName:"cpu",kernelFunc:W3};function V3(n){let{backend:e,attrs:t}=n,{start:s,stop:r,num:a}=t,i=Cv(s,r,a);return e.makeTensorInfo([i.length],"float32",i)}var G3={kernelName:Cy,backendName:"cpu",kernelFunc:V3};var H3=De(ji,n=>Math.log1p(n)),j3={kernelName:ji,backendName:"cpu",kernelFunc:H3};var K3=it((n,e)=>n&&e),q3=ft(kh,K3,null,"bool"),X3={kernelName:kh,backendName:"cpu",kernelFunc:q3};var Y3=De(Ih,n=>n?0:1,"bool"),Z3={kernelName:Ih,backendName:"cpu",kernelFunc:Y3};var Q3=it((n,e)=>n||e),J3=ft(Sh,Q3,null,"bool"),eM={kernelName:Sh,backendName:"cpu",kernelFunc:J3};function tM(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{depthRadius:a,bias:i,alpha:o,beta:l}=s;ae(r,"LRN");let u=r.shape[3],c=u-1,h=t.data.get(r.dataId).values,d=V(r.shape),p=new Float32Array(d);function f(g){let b=g%u,m=g-b+Math.max(0,b-a),x=g-b+Math.min(b+a,c),y=0;for(;m<=x;m++){let w=h[m];y+=w*w}return y}for(let g=0;g<d;g++){let b=f(g),m=h[g]*Math.pow(i+o*b,-l);p[g]=m}return t.makeTensorInfo(r.shape,r.dtype,p)}var nM={kernelName:Ch,backendName:"cpu",kernelFunc:tM};function sM(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,y:a,dy:i}=e,{depthRadius:o,bias:l,alpha:u,beta:c}=s;ae(i,"LRNGrad");let h=V(i.shape),d=i.shape[3],p=t.data.get(i.dataId).values,f=t.data.get(r.dataId).values,g=t.data.get(a.dataId).values,b=new Float32Array(h),m=h;for(let x=0;x<m;x++){let y=x%d,w=x-y+Math.max(0,y-o),v=x-y+Math.min(d,y+o+1),I=0;for(let S=w;S<v;S++)I+=Math.pow(f[S],2);I=u*I+l;for(let S=w;S<v;S++){let C=-2*u*c*f[S]*g[x]/I;x===S&&(C+=Math.pow(I,-c)),C*=p[x],b[S]+=C}}return t.makeTensorInfo(i.shape,r.dtype,b)}var rM={kernelName:$m,backendName:"cpu",kernelFunc:sM};function ck(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{reductionIndices:a,keepDims:i}=s,o=t,l=r.shape,u=l.length,c=ke(a,l),h=c,d=Qe(h,u),p=o.data.get(r.dataId).values;if(d!=null){let w=new Array(u);for(let v=0;v<w.length;v++)w[v]=l[d[v]];p=dx(p,l,r.dtype,d,w),h=rt(h.length,u),l=w}ae(r,"max"),vt("max",h,u);let[f,g]=xt(l,h),b=V(g),m=Nv(p,b,f,r.dtype),x=o.write(m,f,r.dtype),y=f;return i&&(y=lt(f,c)),{dataId:x,shape:y,dtype:r.dtype}}var aM={kernelName:$h,backendName:"cpu",kernelFunc:ck};function iM(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e;ae(r,"maxPool");let{filterSize:a,strides:i,pad:o,dimRoundingMode:l}=s,u=1;k($t(i,u),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${u}'`);let c=vn(r.shape,a,i,u,o,l),h;if(c.filterWidth===1&&c.filterHeight===1&&Ae(c.inShape,c.outShape))h=Jn({inputs:{x:r},backend:t});else{let d=t.data.get(r.dataId).values,p=le(r.shape),f=gx(d,r.shape,r.dtype,p,c,"max");h=t.makeTensorInfo(c.outShape,r.dtype,f.values)}return h}var oM={kernelName:Nh,backendName:"cpu",kernelFunc:iM};function lM(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{filterSize:a,strides:i,pad:o,dimRoundingMode:l,dataFormat:u}=s;ae(r,"maxPool3d");let c=bs(r.shape,a,i,1,o,l,u),h=t.data.get(r.dataId).values,d=ik(h,r.shape,r.dtype,le(r.shape),c,"max");return t.makeTensorInfo(d.shape,"float32",d.values)}var uM={kernelName:Th,backendName:"cpu",kernelFunc:lM};function cM(n){let{inputs:e,backend:t,attrs:s}=n,{dy:r,input:a}=e,{filterSize:i,strides:o,pad:l,dimRoundingMode:u}=s;ae([r,a],"maxPool3DGrad");let c=bs(a.shape,i,o,1,l,u),h=t.bufferSync(a),d=Q_(h,c),p=c.strideDepth,f=c.strideHeight,g=c.strideWidth,b=c.dilationDepth,m=c.dilationHeight,x=c.dilationWidth,y=c.effectiveFilterDepth,w=c.effectiveFilterHeight,v=c.effectiveFilterWidth,I=y-1-c.padInfo.front,S=v-1-c.padInfo.left,C=w-1-c.padInfo.top,$=ve(a.shape,"float32"),T=t.bufferSync(r);for(let O=0;O<c.batchSize;++O)for(let M=0;M<c.inChannels;++M)for(let L=0;L<c.inDepth;++L)for(let B=0;B<c.inHeight;++B)for(let P=0;P<c.inWidth;++P){let U=L-I,H=B-C,G=P-S,j=0;for(let Y=0;Y<y;Y+=b){let q=(U+Y)/p;if(!(q<0||q>=c.outDepth||Math.floor(q)!==q))for(let Z=0;Z<w;Z+=m){let Q=(H+Z)/f;if(!(Q<0||Q>=c.outHeight||Math.floor(Q)!==Q))for(let J=0;J<v;J+=x){let ne=(G+J)/g;if(ne<0||ne>=c.outWidth||Math.floor(ne)!==ne)continue;let ce=y*w*v-1-d.get(O,q,Q,ne,M),oe=Y*w*v+Z*v+J,he=ce===oe?1:0;if(he===0)continue;let ge=T.get(O,q,Q,ne,M);j+=ge*he}}}$.set(j,O,L,B,P,M)}return t.makeTensorInfo($.shape,$.dtype,$.values)}var hM={kernelName:Tm,backendName:"cpu",kernelFunc:cM};function dM(n){let{inputs:e,backend:t,attrs:s}=n,{dy:r,input:a,output:i}=e,o=a;ae([a,i],"maxPoolGrad");let{filterSize:l,strides:u,pad:c,dimRoundingMode:h}=s,d=vn(o.shape,l,u,1,c,h),p=t.data.get(o.dataId).values,f=ve(d.outShape,o.dtype,ak(p,o.shape,o.dtype,d).values),g=d.strideHeight,b=d.strideWidth,m=d.dilationHeight,x=d.dilationWidth,y=d.effectiveFilterHeight,w=d.effectiveFilterWidth,v=w-1-d.padInfo.left,I=y-1-d.padInfo.top,S=ve(o.shape,"float32"),C=t.data.get(r.dataId).values,$=ve(r.shape,"float32",C);for(let T=0;T<d.batchSize;++T)for(let O=0;O<d.inChannels;++O)for(let M=0;M<d.inHeight;++M)for(let L=0;L<d.inWidth;++L){let B=M-I,P=L-v,U=0;for(let H=0;H<y;H+=m){let G=(B+H)/g;if(!(G<0||G>=d.outHeight||Math.floor(G)!==G))for(let j=0;j<w;j+=x){let Y=(P+j)/b;if(Y<0||Y>=d.outWidth||Math.floor(Y)!==Y)continue;let q=y*w-1-f.get(T,G,Y,O),Z=H*w+j,Q=q===Z?1:0;if(Q===0)continue;let J=$.get(T,G,Y,O);U+=J*Q}}S.set(U,T,M,L,O)}return t.makeTensorInfo(S.shape,S.dtype,S.values)}var pM={kernelName:Nm,backendName:"cpu",kernelFunc:dM};function fM(n,e,t,s,r){let a=le(e),i=gx(n,e,t,a,r,"max"),o=ak(n,e,t,r,!0,s);return[i.values,o.values]}var gM={kernelName:$y,backendName:"cpu",kernelFunc:({inputs:n,attrs:e,backend:t})=>{let{x:s}=n,{filterSize:r,strides:a,pad:i,includeBatchInIndex:o}=e,l=t;ae(s,"MaxPoolWithArgmax");let u=l.data.get(s.dataId).values,c=vn(s.shape,r,a,[1,1],i),[h,d]=fM(u,s.shape,s.dtype,o,c),p=l.write(h,c.outShape,s.dtype),f=l.write(d,c.outShape,s.dtype);return[{dataId:p,shape:c.outShape,dtype:s.dtype},{dataId:f,shape:c.outShape,dtype:"int32"}]}};function mM(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,keepDims:i}=s,o=ke(a,r.shape),l=xt(r.shape,o)[1],u=V(l),c=[],h=t.makeTensorInfo([],"float32",new Float32Array([u]));c.push(h);let d=Bs({inputs:{x:r},backend:t,attrs:{dtype:"float32"}});c.push(d);let p=mx({inputs:{a:d,b:h},backend:t});c.push(p);let f=Fo({inputs:{x:p},backend:t,attrs:{axis:a,keepDims:i}});return c.forEach(g=>t.disposeIntermediateTensorInfo(g)),f}var bM={kernelName:Eh,backendName:"cpu",kernelFunc:mM};function xM(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,keepDims:i}=s;ae(r,"min");let o=ke(a,r.shape),l=o,u=Qe(l,r.shape.length),c=r;u!=null&&(c=Ut({inputs:{x:r},backend:t,attrs:{perm:u}}),l=rt(l.length,r.shape.length)),vt("min",l,c.shape.length);let[h,d]=xt(c.shape,l),p=V(d),f=Ct(V(h),c.dtype),g=t.data.get(c.dataId).values;for(let m=0;m<f.length;++m){let x=m*p,y=g[x];for(let w=0;w<p;++w){let v=g[x+w];(Number.isNaN(v)||v<y)&&(y=v)}f[m]=y}u!=null&&t.disposeIntermediateTensorInfo(c);let b=t.makeTensorInfo(h,c.dtype,f);if(i){let m=lt(h,o),x=We({inputs:{x:b},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(b),x}return b}var yM={kernelName:Rh,backendName:"cpu",kernelFunc:xM};function wM(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{paddings:a,mode:i}=s;ae(r,"mirrorPad");let o=a.map((x,y)=>x[0]+r.shape[y]+x[1]),l=a.map(x=>x[0]),u=a.map((x,y)=>x[0]+r.shape[y]),c=i==="reflect"?0:1,h=t.data.get(r.dataId).values,d=r.shape.length,p=le(r.shape),f=V(o),g=o.length,b=le(o),m=St(r.dtype,f);for(let x=0;x<f;x++){let y=ga(x,g,b);for(let v=0;v<g;v++)y[v]<l[v]?y[v]=l[v]*2-y[v]-c:y[v]>=u[v]&&(y[v]=(u[v]-1)*2-y[v]+c);y=y.map((v,I)=>v-l[I]);let w=jn(y,d,p);m[x]=h[w]}return{dataId:t.write(m,o,r.dtype),shape:o,dtype:r.dtype}}var vM={kernelName:Ah,backendName:"cpu",kernelFunc:wM};var kM=it((n,e)=>{let t=n%e;return n<0&&e<0||n>=0&&e>=0?t:(t+e)%e}),IM=ft(Xi,kM),SM={kernelName:Xi,backendName:"cpu",kernelFunc:IM};function hk(n){let{inputs:e,backend:t,attrs:s}=n,{logits:r}=e,{dim:a}=s,i=r.shape.length,o=a;if(o===-1&&(o=i-1),o!==i-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${i} and dim was ${o}`);let l=ke([o],r.shape),u=ck({inputs:{x:r},backend:t,attrs:{reductionIndices:l,keepDims:!1}}),c=lt(u.shape,l),h=We({inputs:{x:u},backend:t,attrs:{shape:c}}),d=fx({inputs:{a:r,b:h},backend:t}),p=gv({inputs:{x:d},backend:t}),f=Fo({inputs:{x:p},backend:t,attrs:{axis:l,keepDims:!1}}),g=We({inputs:{x:f},backend:t,attrs:{shape:c}}),b=mx({inputs:{a:p,b:g},backend:t});return t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(h),t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(g),b}var CM={kernelName:Xh,backendName:"cpu",kernelFunc:hk};function $M(n){let{inputs:e,backend:t,attrs:s}=n,{logits:r}=e,{numSamples:a,seed:i,normalized:o}=s;ae(r,"multinomial");let l=o?r:hk({inputs:{logits:r},backend:t,attrs:{dim:-1}}),u=l.shape[0],c=l.shape[1],h=t.data.get(l.dataId).values,d=[u,a],p=Ct(V(d),"int32");for(let f=0;f<u;++f){let g=f*c,b=new Float32Array(c-1);b[0]=h[g];for(let y=1;y<b.length;++y)b[y]=b[y-1]+h[g+y];let m=vo.alea(i.toString()),x=f*a;for(let y=0;y<a;++y){let w=m();p[x+y]=b.length;for(let v=0;v<b.length;v++)if(w<b[v]){p[x+y]=v;break}}}return o||t.disposeIntermediateTensorInfo(l),t.makeTensorInfo(d,"int32",p)}var NM={kernelName:Ny,backendName:"cpu",kernelFunc:$M};var TM=Cb;function EM(n){let{inputs:e,backend:t,attrs:s}=n,{boxes:r,scores:a}=e,{maxOutputSize:i,iouThreshold:o,scoreThreshold:l}=s;ae(r,"NonMaxSuppression");let u=t.data.get(r.dataId).values,c=t.data.get(a.dataId).values,{selectedIndices:h}=TM(u,c,i,o,l);return t.makeTensorInfo([h.length],"int32",new Int32Array(h))}var RM={kernelName:Em,backendName:"cpu",kernelFunc:EM};var AM=$b;function FM(n){let{inputs:e,backend:t,attrs:s}=n,{boxes:r,scores:a}=e,{maxOutputSize:i,iouThreshold:o,scoreThreshold:l,padToMaxOutputSize:u}=s;ae(r,"NonMaxSuppressionPadded");let c=t.data.get(r.dataId).values,h=t.data.get(a.dataId).values,{selectedIndices:d,validOutputs:p}=AM(c,h,i,o,l,u);return[t.makeTensorInfo([d.length],"int32",new Int32Array(d)),t.makeTensorInfo([],"int32",new Int32Array([p]))]}var DM={kernelName:Rm,backendName:"cpu",kernelFunc:FM};var _M=Nb;function OM(n){let{inputs:e,backend:t,attrs:s}=n,{boxes:r,scores:a}=e,{maxOutputSize:i,iouThreshold:o,scoreThreshold:l,softNmsSigma:u}=s;ae(r,"NonMaxSuppressionWithScore");let c=t.data.get(r.dataId).values,h=t.data.get(a.dataId).values,d=i,p=o,f=l,g=u,{selectedIndices:b,selectedScores:m}=_M(c,h,d,p,f,g);return[t.makeTensorInfo([b.length],"int32",new Int32Array(b)),t.makeTensorInfo([m.length],"float32",new Float32Array(m))]}var MM={kernelName:Am,backendName:"cpu",kernelFunc:OM};function LM(n){let{inputs:e,backend:t,attrs:s}=n,{indices:r}=e,{dtype:a,depth:i,onValue:o,offValue:l}=s;ae(r,"oneHot");let u=V(r.shape),c=new Float32Array(u*i);c.fill(l);let h=t.data.get(r.dataId).values;for(let d=0;d<u;++d)h[d]>=0&&h[d]<i&&(c[d*i+h[d]]=o);return t.makeTensorInfo([...r.shape,i],a,c)}var zM={kernelName:Oh,backendName:"cpu",kernelFunc:LM};function Dc(n){let{inputs:e,backend:t}=n,{x:s}=e;if(s.dtype==="string")throw new Error("zerosLike is not supported for string tensors");if(s.dtype==="complex64"){let r=kr({inputs:{input:s},backend:t}),a=Dc({inputs:{x:r},backend:t}),i=ca({inputs:{input:s},backend:t}),o=Dc({inputs:{x:i},backend:t}),l=Kt({inputs:{real:a,imag:o},backend:t});return t.disposeIntermediateTensorInfo(r),t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(o),l}else return bx({backend:t,attrs:{shape:s.shape,value:0,dtype:s.dtype}})}var PM={kernelName:Qh,backendName:"cpu",kernelFunc:Dc};function dk(n){let{inputs:e,backend:t}=n,{x:s}=e;if(s.dtype==="string")throw new Error("onesLike is not supported for string tensors");if(s.dtype==="complex64"){let r=kr({inputs:{input:s},backend:t}),a=dk({inputs:{x:r},backend:t}),i=ca({inputs:{input:s},backend:t}),o=Dc({inputs:{x:i},backend:t}),l=Kt({inputs:{real:a,imag:o},backend:t});return t.disposeIntermediateTensorInfo(r),t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(o),l}else return bx({backend:t,attrs:{shape:s.shape,value:1,dtype:s.dtype}})}var BM={kernelName:_h,backendName:"cpu",kernelFunc:dk};function pk(n){let{inputs:e,backend:t,attrs:s}=n,{axis:r}=s;if(e.length===1)return Fc({inputs:{input:e[0]},backend:t,attrs:{dim:r}});let a=e[0].shape,i=e[0].dtype;e.forEach(c=>{Zg(a,c.shape,"All tensors passed to stack must have matching shapes"),k(i===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let o=[],l=e.map(c=>{let h=Fc({inputs:{input:c},backend:t,attrs:{dim:r}});return o.push(h),h}),u=ha({inputs:l,backend:t,attrs:{axis:r}});return o.forEach(c=>t.disposeIntermediateTensorInfo(c)),u}var WM={kernelName:Mh,backendName:"cpu",kernelFunc:pk};function UM(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{paddings:a,constantValue:i}=s;ae(r,"pad");let o=a.map((m,x)=>m[0]+r.shape[x]+m[1]),l=a.map(m=>m[0]),u=t.data.get(r.dataId).values,c=V(r.shape),h=r.shape.length,d=le(r.shape),p=V(o),f=o.length,g=le(o),b=St(r.dtype,p);i!==0&&b.fill(i);for(let m=0;m<c;m++){let x=ga(m,h,d).map((w,v)=>w+l[v]),y=jn(x,f,g);b[y]=u[m]}return{dataId:t.write(b,o,r.dtype),shape:o,dtype:r.dtype}}var fk={kernelName:Lh,backendName:"cpu",kernelFunc:UM};var VM=it((n,e)=>Math.pow(n,e)),GM=ft(Zi,VM),HM={kernelName:Zi,backendName:"cpu",kernelFunc:GM};function jM(n){let{inputs:e,backend:t,attrs:s}=n,{paramsNestedSplits:r,paramsDenseValues:a,indices:i}=e,o=r.map(b=>t.data.get(b.dataId).values),l=r.map(b=>b.shape),u=t.data.get(a.dataId).values,c=t.data.get(i.dataId).values,[h,d,p]=Dv(o,l,u,a.shape,a.dtype,c,i.shape),f=h.map(b=>t.makeTensorInfo([b.length],"int32",b)),g=t.makeTensorInfo(p,a.dtype,d);return f.concat([g])}var KM={kernelName:Ty,backendName:"cpu",kernelFunc:jM};function qM(n){let{inputs:e,backend:t}=n,{starts:s,limits:r,deltas:a}=e,i=t.data.get(s.dataId).values,o=t.data.get(r.dataId).values,l=t.data.get(a.dataId).values,[u,c]=_v(i,s.shape,s.dtype,o,r.shape,l,a.shape),h=t.makeTensorInfo([u.length],"int32",u),d=t.makeTensorInfo([c.length],s.dtype,c);return[h,d]}var XM={kernelName:Ey,backendName:"cpu",kernelFunc:qM};function YM(n){let{inputs:e,backend:t,attrs:s}=n,{shape:r,values:a,defaultValue:i,rowPartitionTensors:o}=e,{rowPartitionTypes:l}=s,u=t.data.get(r.dataId).values,c=t.data.get(a.dataId).values,h=t.data.get(i.dataId).values,d=o.map(b=>t.data.get(b.dataId).values),p=o.map(b=>b.shape),[f,g]=Ov(u,r.shape,c,a.shape,a.dtype,h,i.shape,d,p,l);return t.makeTensorInfo(f,a.dtype,g)}var ZM={kernelName:Ry,backendName:"cpu",kernelFunc:YM};function QM(n){let{backend:e,attrs:t}=n,{start:s,stop:r,dtype:a,step:i}=t,o=Mv(s,r,i,a);return e.makeTensorInfo([o.length],a,o)}var JM={kernelName:Fm,backendName:"cpu",kernelFunc:QM};var eL=De(Qi,n=>1/n),tL={kernelName:Qi,backendName:"cpu",kernelFunc:eL};function nL(n){let{inputs:e,backend:t,attrs:s}=n,{images:r}=e,{alignCorners:a,halfPixelCenters:i,size:o}=s;ae(r,"resizeBilinear");let l=le(r.shape),[u,c]=o,[h,d,p,f]=r.shape,g=t.data.get(r.dataId).values,b=new Float32Array(V([h,u,c,f])),m=[a&&u>1?d-1:d,a&&c>1?p-1:p],x=[a&&u>1?u-1:u,a&&c>1?c-1:c],y=0,w=m[0]/x[0],v=m[1]/x[1];for(let I=0;I<h;I++)for(let S=0;S<u;S++){let C;i?C=w*(S+.5)-.5:C=w*S;let $=Math.max(0,Math.floor(C)),T=C-$,O=Math.min(d-1,Math.ceil(C)),M=I*l[0]+$*l[1],L=I*l[0]+O*l[1];for(let B=0;B<c;B++){let P;i?P=v*(B+.5)-.5:P=v*B;let U=Math.max(0,Math.floor(P)),H=P-U,G=Math.min(p-1,Math.ceil(P)),j=M+U*l[2],Y=L+U*l[2],q=M+G*l[2],Z=L+G*l[2];for(let Q=0;Q<f;Q++){let J=g[j+Q],ne=g[Y+Q],ce=g[q+Q],oe=g[Z+Q],he=J+(ce-J)*H,ge=ne+(oe-ne)*H,me=he+(ge-he)*T;b[y++]=me}}}return t.makeTensorInfo([h,u,c,f],"float32",b)}var sL={kernelName:Uh,backendName:"cpu",kernelFunc:nL};function rL(n){let{inputs:e,backend:t,attrs:s}=n,{images:r,dy:a}=e,{alignCorners:i}=s;ae([a,r],"resizeBilinearGrad");let o=le(r.shape),[l,u,c,h]=r.shape,[,d,p]=a.shape,f=new Float32Array(l*u*c*h),g=[i&&d>1?u-1:u,i&&p>1?c-1:c],b=[i&&d>1?d-1:d,i&&p>1?p-1:p],m=g[0]/b[0],x=g[1]/b[1],y=t.data.get(a.dataId).values,w=0;for(let v=0;v<l;v++){let I=v*o[0];for(let S=0;S<d;S++){let C=S*m,$=Math.floor(C),T=Math.min(Math.ceil(C),u-1),O=I+$*o[1],M=I+T*o[1],L=C-$,B=1-L;for(let P=0;P<p;P++){let U=P*x,H=Math.floor(U),G=Math.min(Math.ceil(U),c-1),j=U-H,Y=1-j,q=O+H*o[2],Z=O+G*o[2],Q=M+H*o[2],J=M+G*o[2],ne=B*Y,ce=B*j,oe=L*Y,he=L*j;for(let ge=0;ge<h;ge++){let me=y[w++];f[q+ge]+=me*ne,f[Z+ge]+=me*ce,f[Q+ge]+=me*oe,f[J+ge]+=me*he}}}}return t.makeTensorInfo([l,c,u,h],"float32",f)}var aL={kernelName:Om,backendName:"cpu",kernelFunc:rL};function iL(n){let{inputs:e,backend:t,attrs:s}=n,{images:r}=e,{alignCorners:a,halfPixelCenters:i,size:o}=s;ae(r,"resizeNearestNeighbor");let l=le(r.shape),[u,c]=o,[h,d,p,f]=r.shape,g=t.data.get(r.dataId).values,b=new Float32Array(h*u*c*f),m=[a&&u>1?d-1:d,a&&c>1?p-1:p],x=[a&&u>1?u-1:u,a&&c>1?c-1:c],y=m[0]/x[0],w=m[1]/x[1],v=0;for(let I=0;I<h;I++){let S=I*l[0];for(let C=0;C<u;C++){let $=i?y*(C+.5):y*C,T=Math.min(d-1,a?Math.round($):Math.floor($));i&&(T=Math.max(0,T));let O=S+T*l[1];for(let M=0;M<c;M++){let L=i?w*(M+.5):w*M,B=Math.min(p-1,a?Math.round(L):Math.floor(L));i&&(B=Math.max(0,B));let P=O+B*l[2];for(let U=0;U<f;U++){let H=g[P+U];b[v++]=H}}}}return t.makeTensorInfo([h,u,c,f],r.dtype,b)}var oL={kernelName:Wh,backendName:"cpu",kernelFunc:iL};function lL(n){let{inputs:e,backend:t,attrs:s}=n,{images:r,dy:a}=e,{alignCorners:i}=s;ae([a,r],"resizeNearestNeighborGrad");let o=le(r.shape),l=le(a.shape),[u,c,h,d]=r.shape,[,p,f]=a.shape,g=new Float32Array(u*c*h*d),b=t.data.get(a.dataId).values,m=[i&&p>1?c-1:c,i&&f>1?h-1:h],x=[i&&p>1?p-1:p,i&&f>1?f-1:f],y=m[0]/x[0],w=m[1]/x[1],v=1/y,I=1/w,S=Math.ceil(v)*2+2,C=Math.ceil(I)*2+2;for(let $=0;$<u;$++){let T=$*o[0];for(let O=0;O<c;O++){let M=T+O*o[1],L=Math.floor(O*v),B=Math.floor(L-S/2);for(let P=0;P<h;P++){let U=M+P*o[2],H=Math.floor(P*I),G=Math.floor(H-C/2);for(let j=0;j<d;j++){let Y=0;for(let q=0;q<S;q++){let Z=q+B;if(Z<0||Z>=p)continue;let Q=T+Z*l[1],J=Z*y,ne=Math.min(c-1,i?Math.round(J):Math.floor(J));if(O===ne)for(let ce=0;ce<C;ce++){let oe=ce+G;if(oe<0||oe>=f)continue;let he=Q+oe*l[2],ge=oe*w,me=Math.min(h-1,i?Math.round(ge):Math.floor(ge));P===me&&(Y+=b[he+j])}}g[U+j]=Y}}}}return t.makeTensorInfo(r.shape,r.dtype,g)}var uL={kernelName:_m,backendName:"cpu",kernelFunc:lL};function cL(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{dims:a}=s;ae(r,"reverse");let i=r.shape.length,o=ke(a,r.shape);if(i===0)return Jn({inputs:{x:r},backend:t});let l=new ct(r.shape,r.dtype),u=t.bufferSync(r);for(let c=0;c<l.size;c++){let h=l.indexToLoc(c),d=h.slice();o.forEach(p=>d[p]=r.shape[p]-1-d[p]),l.set(u.get(...d),...h)}return t.makeTensorInfo(l.shape,l.dtype,l.values)}var hL={kernelName:Vh,backendName:"cpu",kernelFunc:cL};var dL={kernelName:Um,backendName:"cpu",kernelFunc:({inputs:n,attrs:e,backend:t})=>{let{image:s}=n,{radians:r,fillValue:a,center:i}=e,o=t,l=St(s.dtype,V(s.shape)),[u,c,h,d]=s.shape,[p,f]=Lb(i,c,h),g=255,b=Math.sin(r),m=Math.cos(r),x=o.data.get(s.dataId).values;for(let y=0;y<u;y++){let w=y*h*c*d;for(let v=0;v<c;v++){let I=v*(h*d);for(let S=0;S<h;S++){let C=S*d;for(let $=0;$<d;$++){let T=[u,v,S,$],O=T[2],M=T[1],L=(O-p)*m-(M-f)*b,B=(O-p)*b+(M-f)*m;L=Math.round(L+p),B=Math.round(B+f);let P=a;if(typeof a!="number"&&($===3?P=g:P=a[$]),L>=0&&L<h&&B>=0&&B<c){let H=B*(h*d),G=L*d,j=w+H+G+$;P=x[j]}let U=w+I+C+$;l[U]=P}}}}return{dataId:o.write(l,s.shape,s.dtype),shape:s.shape,dtype:s.dtype}}};var pL=De(to,n=>{let e=Math.floor(n);return n-e<.5?Math.floor(n):n-e>.5?Math.ceil(n):e%2===0?e:e+1}),fL={kernelName:to,backendName:"cpu",kernelFunc:pL};function gL(n){let{inputs:e,backend:t,attrs:s}=n,{indices:r,updates:a}=e,{shape:i}=s,{sliceRank:o,numUpdates:l,sliceSize:u,strides:c,outputSize:h}=Fr(a,r,i),d=!0,p=t.bufferSync(r),f=t.bufferSync(a),g=ir(p,f,i,h,u,l,o,c,0,d);return t.makeTensorInfo(i,g.dtype,g.values)}var mL={kernelName:Ay,backendName:"cpu",kernelFunc:gL};function bL(n,e){let t=0,s=n.length,r=0;for(;t<s;)r=Math.floor((t+s)/2),n[r]<e?t=r+1:s=r;return s}function xL(n,e){let t=0,s=n.length,r=0;for(;t<s;)r=Math.floor((t+s)/2),n[r]<=e?t=r+1:s=r;return s}function yL(n,e,t,s,r,a){let i=et("int32",t*r);for(let o=0;o<t;++o){let l=n.slice(o*s,(o+1)*s),u=o*r;for(let c=0;c<r;++c)i[u+c]=a==="left"?bL(l,e[c+u]):xL(l,e[c+u])}return i}function wL(n){let{inputs:e,backend:t,attrs:s}=n,{sortedSequence:r,values:a}=e,{side:i}=s,o=t.data.get(r.dataId).values,l=t.data.get(a.dataId).values,u=yL(o,l,r.shape[0],r.shape[1],a.shape[1],i);return t.makeTensorInfo(a.shape,"int32",u)}var vL={kernelName:Dy,backendName:"cpu",kernelFunc:wL};function kL(n){let{inputs:e,backend:t}=n,{condition:s,t:r,e:a}=e;ae([s,r,a],"select");let i=s.shape.length,o=t.data.get(s.dataId).values,l=t.data.get(r.dataId).values,u=t.data.get(a.dataId).values,c=Yt(r.dtype,a.dtype),h=Ct(V(r.shape),c),d=0,p=i===0||i>1||r.shape.length===1?1:V(r.shape.slice(1));for(let f=0;f<o.length;f++)for(let g=0;g<p;g++)o[f]===1?h[d++]=l[f]:h[d++]=u[f];return t.makeTensorInfo(r.shape,c,h)}var IL={kernelName:Gh,backendName:"cpu",kernelFunc:kL};var SL=ld,CL=ud,$L=De(so,n=>n>=0?CL*n:SL*(Math.exp(n)-1)),NL={kernelName:so,backendName:"cpu",kernelFunc:$L};var TL=De(io,n=>n<0?-1:n>0?1:0),EL={kernelName:io,backendName:"cpu",kernelFunc:TL};var RL=De(ro,n=>Math.sin(n)),AL={kernelName:ro,backendName:"cpu",kernelFunc:RL};var FL=De(ao,n=>Math.sinh(n)),DL={kernelName:ao,backendName:"cpu",kernelFunc:FL};var _L=11920928955078125e-23,z0=Math.log(_L)+2,OL=De(lo,n=>{let e=n>-z0,t=n<z0,s=Math.exp(n),r;return t?r=s:e?r=n:r=Math.log(1+s),r}),ML={kernelName:lo,backendName:"cpu",kernelFunc:OL};function LL(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{blockShape:a,paddings:i}=s;ae([r],"spaceToBatchND");let o=V(a),l=[[0,0]];l.push(...i);for(let b=1+a.length;b<r.shape.length;++b)l.push([0,0]);let u=fk.kernelFunc({inputs:{x:r},backend:t,attrs:{paddings:l,constantValue:0}}),c=Co(u.shape,a,o,!1),h=$o(c.length,a.length,!1),d=No(u.shape,a,o,!1),p=We({inputs:{x:u},backend:t,attrs:{shape:c}}),f=Ut({inputs:{x:p},backend:t,attrs:{perm:h}}),g=We({inputs:{x:f},backend:t,attrs:{shape:d}});return t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(f),g}var zL={kernelName:Kh,backendName:"cpu",kernelFunc:LL};function PL(n){let{inputs:e,backend:t}=n,{indices:s,values:r,denseShape:a,defaultValue:i}=e;if(a.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
        ${a.shape}`);if(s.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
        ${s.shape}`);if(r.shape.length!==1)throw new Error(`Values must be a vector, saw:
        ${r.shape}`);if(i.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${i.shape}`);let o=t.data.get(s.dataId).values,l=t.data.get(r.dataId).values,u=t.data.get(a.dataId).values,c=t.data.get(i.dataId).values[0],[h,d,p,f,g]=Bv(o,s.shape,s.dtype,l,r.dtype,u,c);return[t.makeTensorInfo(d,s.dtype,h),t.makeTensorInfo([d[0]],r.dtype,p),t.makeTensorInfo([f.length],"bool",new Uint8Array(f.map(b=>Number(b)))),t.makeTensorInfo([g.length],s.dtype,new Int32Array(g))]}var BL={kernelName:_y,backendName:"cpu",kernelFunc:PL};function WL(n){let{inputs:e,backend:t}=n,{inputIndices:s,inputShape:r,newShape:a}=e;if(s.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${s.shape}`);if(r.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${r.shape}`);if(a.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${a.shape}`);let i=Array.from(t.data.get(r.dataId).values),o=t.data.get(s.dataId).values,l=Array.from(t.data.get(a.dataId).values),[u,c,h]=Wv(o,s.shape,s.dtype,i,l);return[t.makeTensorInfo(c,s.dtype,u),t.makeTensorInfo([h.length],a.dtype,new Int32Array(h))]}var UL={kernelName:Oy,backendName:"cpu",kernelFunc:WL};function VL(n){let{inputs:e,backend:t}=n,{data:s,indices:r,segmentIds:a}=e;if(s.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(r.shape.length!==1)throw new Error(`Indices should be a vector but received shape
          ${r.shape}`);if(a.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
          ${a.shape}`);if(r.shape[0]!==a.shape[0])throw new Error("segmentIds and indices should have same size.");let i=t.data.get(s.dataId).values,o=t.data.get(r.dataId).values,l=t.data.get(a.dataId).values,[u,c]=px(i,s.shape,s.dtype,o,l,!0);return t.makeTensorInfo(c,s.dtype,u)}var GL={kernelName:My,backendName:"cpu",kernelFunc:VL};function HL(n){let{inputs:e,backend:t}=n,{data:s,indices:r,segmentIds:a}=e;if(s.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(r.shape.length!==1)throw new Error(`Indices should be a vector but received shape
         ${r.shape}`);if(a.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
         ${a.shape}`);if(r.shape[0]!==a.shape[0])throw new Error("segmentIds and indices should have same size.");let i=t.data.get(s.dataId).values,o=t.data.get(r.dataId).values,l=t.data.get(a.dataId).values,[u,c]=px(i,s.shape,s.dtype,o,l);return t.makeTensorInfo(c,s.dtype,u)}var jL={kernelName:Ly,backendName:"cpu",kernelFunc:HL};function KL(n){let{inputs:e,backend:t,attrs:s}=n,{sparseIndices:r,sparseValues:a,defaultValue:i}=e,{outputShape:o}=s,{sliceRank:l,numUpdates:u,sliceSize:c,strides:h,outputSize:d}=Fr(a,r,o),p=!1,f=t.bufferSync(r),g;switch(a.dtype){case"bool":{let b=t.bufferSync(a),m=!!t.data.get(i.dataId).values[0];g=ir(f,b,o,d,c,u,l,h,m,p);break}case"float32":{let b=t.bufferSync(a),m=t.data.get(i.dataId).values[0];g=ir(f,b,o,d,c,u,l,h,m,p);break}case"int32":{let b=t.bufferSync(a),m=t.data.get(i.dataId).values[0];g=ir(f,b,o,d,c,u,l,h,m,p);break}case"string":{let b=t.bufferSync(a),m=As(t.data.get(i.dataId).values[0]);g=ir(f,b,o,d,c,u,l,h,m,p);break}default:throw new Error(`Unsupported type ${a.dtype}`)}return t.makeTensorInfo(o,g.dtype,g.values)}var qL={kernelName:zy,backendName:"cpu",kernelFunc:KL};function XL(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{numOrSizeSplits:a,axis:i}=s,o=ke(i,r.shape)[0],l=Qb(r,a,o),u=new Array(r.shape.length).fill(0),c=r.shape.slice();return l.map(h=>{let d=[...c];d[o]=h;let p=Ir({inputs:{x:r},backend:t,attrs:{begin:u,size:d}});return u[o]+=h,p})}var YL={kernelName:qh,backendName:"cpu",kernelFunc:XL};var ZL={kernelName:Mm,backendName:"cpu",kernelFunc:({inputs:n,backend:e})=>{let{x:t}=n,s=e;ae(t,"square");let r=s.data.get(t.dataId).values,a=new Float32Array(r.length);for(let i=0;i<r.length;++i){let o=r[i];a[i]=o*o}return{dataId:s.write(a,t.shape,t.dtype),shape:t.shape,dtype:t.dtype}}};var QL=De(mo,(n,e)=>{let t=e;return isNaN(n)?NaN:n>0?1:t.alpha}),JL={kernelName:mo,backendName:"cpu",kernelFunc:QL};function ez(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{begin:a,end:i,strides:o,beginMask:l,endMask:u,ellipsisMask:c,newAxisMask:h,shrinkAxisMask:d}=s;ae(r,"stridedSlice");let{finalShapeSparse:p,finalShape:f,isIdentity:g,sliceDim0:b,isSimpleSlice:m,begin:x,end:y,strides:w}=_b(r.shape,a,i,o,l,u,c,h,d),v;if(g)v=We({inputs:{x:r},backend:t,attrs:{shape:f}});else if(b||m){k(r.shape.length>=1,()=>`Input must have rank at least 1, got: ${r.shape.length}`);let I=Ab(x,y,w),S=Ir({inputs:{x:r},backend:t,attrs:{begin:x,size:I}});v=We({inputs:{x:S},backend:t,attrs:{shape:f}}),t.disposeIntermediateTensorInfo(S)}else{let I=t.bufferSync(r),S=Gv(p,I,w,x);v=t.makeTensorInfo(f,S.dtype,S.values)}return v}var tz={kernelName:zm,backendName:"cpu",kernelFunc:ez};function nz(n){let{inputs:e,backend:t,attrs:s}=n,{separator:r,nGramWidths:a,leftPad:i,rightPad:o,padWidth:l,preserveShortSequences:u}=s,{data:c,dataSplits:h}=e,d=t.data.get(c.dataId).values,p=t.data.get(h.dataId).values,[f,g]=Hv(d,p,r,a,i,o,l,u);return[t.makeTensorInfo([f.length],"string",f),t.makeTensorInfo(h.shape,"int32",g)]}var sz={kernelName:Py,backendName:"cpu",kernelFunc:nz};function rz(n){let{inputs:e,backend:t,attrs:s}=n,{skipEmpty:r}=s,{input:a,delimiter:i}=e;if(a.dtype!=="string")throw new Error("Input must be of datatype string");if(a.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${a.shape}`);if(i.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let o=t.data.get(a.dataId).values,l=t.data.get(i.dataId).values[0],[u,c,h]=jv(o,l,r),d=c.length;return[t.makeTensorInfo([d,2],"int32",u),t.makeTensorInfo([d],"string",c),t.makeTensorInfo([2],"int32",new Int32Array(h))]}var az={kernelName:By,backendName:"cpu",kernelFunc:rz};function iz(n){let{inputs:e,backend:t,attrs:s}=n,{numBuckets:r}=s,{input:a}=e;if(a.dtype!=="string")throw new Error("Input must be of datatype string");if(r<=0)throw new Error("Number of buckets must be at least 1");let i=t.data.get(a.dataId).values,o=Kv(i,r);return t.makeTensorInfo(a.shape,"int32",o)}var oz={kernelName:Wy,backendName:"cpu",kernelFunc:iz};var lz=De(po,n=>Math.tan(n)),uz={kernelName:po,backendName:"cpu",kernelFunc:lz};var cz=De(fo,n=>Math.tanh(n)),hz={kernelName:fo,backendName:"cpu",kernelFunc:cz};function dz(n){let{inputs:e,backend:t}=n,{tensor:s,indices:r,updates:a}=e,{sliceRank:i,numUpdates:o,sliceSize:l,strides:u,outputSize:c}=Fr(a,r,s.shape),h=!1,d=t.bufferSync(r),p=t.bufferSync(a),f=t.bufferSync(s),g=ir(d,p,s.shape,c,l,o,i,u,f,h);return t.makeTensorInfo(s.shape,g.dtype,g.values)}var pz={kernelName:Fy,backendName:"cpu",kernelFunc:dz};function fz(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{reps:a}=s;ae(r,"tile");let i=Xv(t.bufferSync(r),a);return t.makeTensorInfo(i.shape,i.dtype,i.values)}var gz={kernelName:go,backendName:"cpu",kernelFunc:fz};function mz(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{k:a,sorted:i}=s;ae(r,"topk");let o=t.data.get(r.dataId).values,[l,u]=Zv(o,r.shape,r.dtype,a,i);return[t.makeTensorInfo(l.shape,l.dtype,l.values),t.makeTensorInfo(u.shape,u.dtype,u.values)]}var bz={kernelName:Pm,backendName:"cpu",kernelFunc:mz};function xz(n){let{inputs:e,attrs:t,backend:s}=n,{image:r,transforms:a}=e,{interpolation:i,fillMode:o,fillValue:l,outputShape:u}=t,[c,h,d,p]=r.shape,[f,g]=u??[h,d],b=[c,f,g,p],m=le(r.shape),x=m[0],y=m[1],w=m[2],v=le(b),I=v[0],S=v[1],C=v[2],$=St(r.dtype,V(b));$.fill(l);let T=s.data.get(r.dataId).values,O=s.data.get(a.dataId).values;for(let M=0;M<c;++M){let L=a.shape[0]===1?O:O.subarray(M*8,M*8+8);for(let B=0;B<f;++B)for(let P=0;P<g;++P)for(let U=0;U<p;++U){let H,G=L[6]*P+L[7]*B+1;if(G===0)continue;let j=(L[0]*P+L[1]*B+L[2])/G,Y=(L[3]*P+L[4]*B+L[5])/G,q=P0(j,d,o),Z=P0(Y,h,o);switch(i){case"nearest":H=Sz(T,h,d,x,y,w,M,Z,q,U,l);break;case"bilinear":H=Cz(T,h,d,x,y,w,M,Z,q,U,l);break;default:throw new Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${i}`)}let Q=M*I+B*S+P*C+U;$[Q]=H}return s.makeTensorInfo(b,r.dtype,$)}return{dataId:s.write($,b,r.dtype),shape:r.shape,dtype:r.dtype}}var yz={kernelName:Bm,backendName:"cpu",kernelFunc:xz};function P0(n,e,t){switch(t){case"reflect":return wz(n,e);case"wrap":return vz(n,e);case"nearest":return Iz(n,e);default:return kz(n)}}function wz(n,e){let t=n;if(t<0)if(e<=1)t=0;else{let s=2*e;t<s&&(t=s*Math.trunc(-t/s)+t),t=t<-e?t+s:-t-1}else if(t>e-1)if(e<=1)t=0;else{let s=2*e;t-=s*Math.trunc(t/s),t>=e&&(t=s-t-1)}return cr(0,t,e-1)}function vz(n,e){let t=n;if(t<0)if(e<=1)t=0;else{let s=e-1;t+=e*(Math.trunc(-t/s)+1)}else if(t>e-1)if(e<=1)t=0;else{let s=e-1;t-=e*Math.trunc(t/s)}return cr(0,t,e-1)}function kz(n,e){return n}function Iz(n,e){return cr(0,n,e-1)}function Pa(n,e,t,s,r,a,i,o,l,u,c){let h=i*s+o*r+l*a+u;return 0<=o&&o<e&&0<=l&&l<t?n[h]:c}function Sz(n,e,t,s,r,a,i,o,l,u,c){let h=Math.round(o),d=Math.round(l);return Pa(n,e,t,s,r,a,i,h,d,u,c)}function Cz(n,e,t,s,r,a,i,o,l,u,c){let h=Math.floor(o),d=Math.floor(l),p=h+1,f=d+1,g=(f-l)*Pa(n,e,t,s,r,a,i,h,d,u,c)+(l-d)*Pa(n,e,t,s,r,a,i,h,f,u,c),b=(f-l)*Pa(n,e,t,s,r,a,i,p,d,u,c)+(l-d)*Pa(n,e,t,s,r,a,i,p,f,u,c);return(p-o)*g+(o-h)*b}function $z(n){let{inputs:e,attrs:t,backend:s}=n,{axis:r}=t,{x:a}=e;ae(a,"unique");let i=s.data.get(a.dataId).values,{outputValues:o,outputShape:l,indices:u}=Qv(i,r,a.shape,a.dtype);return[s.makeTensorInfo(l,a.dtype,o),s.makeTensorInfo([u.length],"int32",u)]}var Nz={kernelName:Wm,backendName:"cpu",kernelFunc:$z};function Tz(n){let{inputs:e,backend:t,attrs:s}=n,{value:r}=e,{axis:a}=s;a<0&&(a+=r.shape.length);let i=r.shape.length,o=r.shape[a],l=new Array(i-1),u=0;for(let p=0;p<i;p++)p!==a&&(l[u++]=r.shape[p]);let c=new Array(i).fill(0),h=r.shape.slice();h[a]=1;let d=new Array(o);for(let p=0;p<d.length;p++){c[a]=p;let f=Ir({inputs:{x:r},backend:t,attrs:{begin:c,size:h}});d[p]=We({inputs:{x:f},backend:t,attrs:{shape:l}}),t.disposeIntermediateTensorInfo(f)}return d}var Ez={kernelName:Yh,backendName:"cpu",kernelFunc:Tz};function Rz(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,segmentIds:a}=e,{numSegments:i}=s;ae(r,"unsortedSegmentSum");let o=r.shape.length,l=a.shape.length,u=[],c=[],h=o-l,d=a;for(let f=0;f<h;++f){let g=Fc({inputs:{input:d},backend:t,attrs:{dim:f+1}});d=g,c.push(g)}for(let f=0;f<i;++f){let g=Vs(f,"int32"),b=t.makeTensorInfo([],"int32",g),m=pv({inputs:{a:b,b:d},backend:t}),x=Bs({inputs:{x:m},backend:t,attrs:{dtype:"float32"}}),y=md({inputs:{a:x,b:r},backend:t}),w=Fo({inputs:{x:y},backend:t,attrs:{axis:0,keepDims:!1}});u.push(w),c.push(b),c.push(m),c.push(x),c.push(y),c.push(w)}let p=pk({inputs:u,backend:t,attrs:{axis:0}});return c.forEach(f=>t.disposeIntermediateTensorInfo(f)),p}var Az={kernelName:Zh,backendName:"cpu",kernelFunc:Rz};var Fz=[$_,oD,T_,R_,pD,F_,__,M_,z_,B_,U_,G_,j_,X_,Z_,eO,nO,rO,iO,S_,lO,cO,dO,gD,fO,hD,bD,mO,lD,xO,wO,vO,IO,CO,NO,EO,AO,DO,OO,LO,PO,WO,VO,HO,jO,qO,YO,QO,JO,e3,t3,s3,i3,b_,l3,xD,m3,yD,b3,vD,I3,S3,$3,ID,CD,T3,R3,F3,_3,ND,ED,uD,M3,yO,z3,B3,U3,x_,AD,DD,G3,OD,j3,X3,Z3,eM,nM,rM,aM,LD,oM,uM,hM,pM,gM,bM,yM,PD,vM,SM,NM,WD,VD,RM,DM,MM,HD,zM,BM,WM,fk,HM,w_,qD,KM,XM,ZM,JM,cD,mf,tL,v_,k_,I_,sL,aL,oL,uL,hL,dL,fL,n_,mL,vL,IL,NL,r_,EL,AL,DL,a_,CM,ML,zL,BL,UL,GL,jL,qL,YL,l_,ZL,c_,d_,JL,tz,sz,az,oz,g_,r3,uz,hz,pz,gz,bz,yz,jD,Nz,Ez,Az,PM];for(let n of Fz)ln(n);var nr={},jo={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function Dz(n,e){nr[n]=e}function _n(n,e){if(!(n in nr)||e!=null){let s=Oz(n,e);if(s!==null)nr[n]=s;else return console.log("Could not get context for WebGL version",n),null}let t=nr[n];return t==null||t.isContextLost()?(delete nr[n],_n(n)):(t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.BLEND),t.disable(t.DITHER),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SAMPLE_COVERAGE),t.enable(t.SCISSOR_TEST),t.enable(t.CULL_FACE),t.cullFace(t.BACK),nr[n])}function _z(n){if(!z().getBool("IS_SAFARI")&&typeof OffscreenCanvas<"u"&&n===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function Oz(n,e){if(n!==1&&n!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let t=e??_z(n);return t.addEventListener("webglcontextlost",s=>{s.preventDefault(),delete nr[n]},!1),z().getBool("SOFTWARE_WEBGL_ENABLED")&&(jo.failIfMajorPerformanceCaveat=!1),n===1?t.getContext("webgl",jo)||t.getContext("experimental-webgl",jo):t.getContext("webgl2",jo)}var gi;(function(n){n[n.DENSE=0]="DENSE",n[n.SHARED_BATCH=1]="SHARED_BATCH"})(gi||(gi={}));var nn;(function(n){n[n.RENDER=0]="RENDER",n[n.UPLOAD=1]="UPLOAD",n[n.PIXELS=2]="PIXELS",n[n.DOWNLOAD=3]="DOWNLOAD"})(nn||(nn={}));var yt;(function(n){n[n.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",n[n.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",n[n.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",n[n.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",n[n.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(yt||(yt={}));function Do(n,e){return[e,n]}function Mz(n,e){return n*e}function Ko(n){let e=V(n),t=Math.ceil(e/4);return ap(t)}function wa(n,e){return[Math.max(1,Math.ceil(e/2)),Math.max(1,Math.ceil(n/2))]}function Lz(n,e){let[t,s]=wa(n,e);return t*s*4}function xx(n,e){let t=n,s,r,a,i,o,l,u,c,h,d;return z().getNumber("WEBGL_VERSION")===2?(s=t.R32F,r=t.R16F,a=t.RGBA16F,i=t.RGBA32F,o=t.RED,u=4,c=1,h=t.HALF_FLOAT,d=t.FLOAT,l=t.RGBA8):(s=n.RGBA,r=n.RGBA,a=n.RGBA,i=t.RGBA,o=n.RGBA,u=4,c=4,h=e!=null?e.HALF_FLOAT_OES:null,d=n.FLOAT,l=n.RGBA),{internalFormatFloat:s,internalFormatHalfFloat:r,internalFormatPackedHalfFloat:a,internalFormatPackedFloat:i,textureFormatFloat:o,downloadTextureFormat:l,downloadUnpackNumChannels:u,defaultNumChannels:c,textureTypeHalfFloat:h,textureTypeFloat:d}}function se(n,e){let t=e();return z().getBool("DEBUG")&&zz(n),t}function zz(n){let e=n.getError();if(e!==n.NO_ERROR)throw new Error("WebGL Error: "+Uz(n,e))}var Pz=596e-10,Bz=65504;function Wz(n){return!!(z().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||n===0||Pz<Math.abs(n)&&Math.abs(n)<Bz)}function Uz(n,e){switch(e){case n.NO_ERROR:return"NO_ERROR";case n.INVALID_ENUM:return"INVALID_ENUM";case n.INVALID_VALUE:return"INVALID_VALUE";case n.INVALID_OPERATION:return"INVALID_OPERATION";case n.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case n.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case n.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${e}`}}function qo(n,e){return ys(n,()=>n.getExtension(e),'Extension "'+e+'" not supported on this browser.')}function Vz(n,e){let t=ys(n,()=>n.createShader(n.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(se(n,()=>n.shaderSource(t,e)),se(n,()=>n.compileShader(t)),n.getShaderParameter(t,n.COMPILE_STATUS)===!1)throw console.log(n.getShaderInfoLog(t)),new Error("Failed to compile vertex shader.");return t}function Gz(n,e){let t=ys(n,()=>n.createShader(n.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(se(n,()=>n.shaderSource(t,e)),se(n,()=>n.compileShader(t)),z().get("ENGINE_COMPILE_ONLY"))return t;if(n.getShaderParameter(t,n.COMPILE_STATUS)===!1)throw gk(e,n.getShaderInfoLog(t)),new Error("Failed to compile fragment shader.");return t}var Hz=/ERROR: [0-9]+:([0-9]+):/g;function gk(n,e){let t=Hz.exec(e);if(t==null){console.log(`Couldn't parse line number in error: ${e}`),console.log(n);return}let s=+t[1],r=n.split(`
`),a=r.length.toString().length+2,i=r.map((h,d)=>jr((d+1).toString(),a)+h),o=0;for(let h=0;h<i.length;h++)o=Math.max(i[h].length,o);let l=i.slice(0,s-1),u=i.slice(s-1,s),c=i.slice(s);console.log(l.join(`
`)),console.log(e.split(`
`)[0]),console.log(`%c ${jr(u[0],o)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(c.join(`
`))}function jz(n){return ys(n,()=>n.createProgram(),"Unable to create WebGLProgram.")}function Kz(n,e){if(se(n,()=>n.linkProgram(e)),!z().get("ENGINE_COMPILE_ONLY")&&n.getProgramParameter(e,n.LINK_STATUS)===!1)throw console.log(n.getProgramInfoLog(e)),new Error("Failed to link vertex and fragment shaders.")}function Od(n,e){if(se(n,()=>n.validateProgram(e)),n.getProgramParameter(e,n.VALIDATE_STATUS)===!1)throw console.log(n.getProgramInfoLog(e)),new Error("Shader program validation failed.")}function qz(n,e){let t=ys(n,()=>n.createBuffer(),"Unable to create WebGLBuffer");return se(n,()=>n.bindBuffer(n.ARRAY_BUFFER,t)),se(n,()=>n.bufferData(n.ARRAY_BUFFER,e,n.STATIC_DRAW)),t}function Xz(n,e){let t=ys(n,()=>n.createBuffer(),"Unable to create WebGLBuffer");return se(n,()=>n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t)),se(n,()=>n.bufferData(n.ELEMENT_ARRAY_BUFFER,e,n.STATIC_DRAW)),t}function Yz(n){return ys(n,()=>n.createTexture(),"Unable to create WebGLTexture.")}function Zz(n,e){let t=z().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(n<=0||e<=0){let s=`[${n}x${e}]`;throw new Error("Requested texture size "+s+" is invalid.")}if(n>t||e>t){let s=`[${n}x${e}]`,r=`[${t}x${t}]`;throw new Error("Requested texture size "+s+" greater than WebGL maximum on this browser / GPU "+r+".")}}function Qz(n){return ys(n,()=>n.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function B0(n,e,t,s,r,a,i){let o=n.getAttribLocation(e,t);return o===-1?!1:(se(n,()=>n.bindBuffer(n.ARRAY_BUFFER,s)),se(n,()=>n.vertexAttribPointer(o,r,n.FLOAT,!1,a,i)),se(n,()=>n.enableVertexAttribArray(o)),!0)}function Jz(n,e,t){rP(n,t),se(n,()=>n.activeTexture(n.TEXTURE0+t)),se(n,()=>n.bindTexture(n.TEXTURE_2D,e))}function eP(n,e,t){return ys(n,()=>n.getUniformLocation(e,t),'uniform "'+t+'" not present in program.')}function tP(n,e,t){return n.getUniformLocation(e,t)}function nP(n,e,t,s){se(n,()=>Jz(n,e,s)),se(n,()=>n.uniform1i(t,s))}function Md(n,e,t){se(n,()=>n.bindFramebuffer(n.FRAMEBUFFER,t)),se(n,()=>n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e,0))}function W0(n,e){se(n,()=>n.bindFramebuffer(n.FRAMEBUFFER,e)),se(n,()=>n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,null,0))}function Xo(n){let e=n.checkFramebufferStatus(n.FRAMEBUFFER);if(e!==n.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+sP(n,e))}function sP(n,e){switch(e){case n.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case n.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case n.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case n.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${e}`}}function ys(n,e,t){let s=se(n,()=>e());if(s==null)throw new Error(t);return s}function rP(n,e){let t=n.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,s=e+n.TEXTURE0;if(s<n.TEXTURE0||s>t){let r=`[gl.TEXTURE0, gl.TEXTURE${t}]`;throw new Error(`textureUnit must be in ${r}.`)}}function da(n,e=2){return V(n.slice(0,n.length-e))}function pa(n){if(n.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[n.length>1?n[n.length-2]:1,n[n.length-1]]}function Yo(n){let e=[1,1,1];return n.length===0||n.length===1&&n[0]===1||(e=[da(n),...pa(n)]),e}function aP(n,e=!1){let t=z().getNumber("WEBGL_MAX_TEXTURE_SIZE"),s=z().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");s===1/0&&z().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(s=t/2),e&&(t=t*2,s=s*2,n=n.map((o,l)=>l>=n.length-2?Yg(n[l]):n[l]),n.length===1&&(n=[2,n[0]])),n.length!==2&&(n=Us(n).newShape);let r=V(n),a=null;n.length<=1&&r<=t?a=[1,r]:n.length===2&&n[0]<=t&&n[1]<=t?a=n:n.length===3&&n[0]*n[1]<=t&&n[2]<=t?a=[n[0]*n[1],n[2]]:n.length===3&&n[0]<=t&&n[1]*n[2]<=t?a=[n[0],n[1]*n[2]]:n.length===4&&n[0]*n[1]*n[2]<=t&&n[3]<=t?a=[n[0]*n[1]*n[2],n[3]]:n.length===4&&n[0]<=t&&n[1]*n[2]*n[3]<=t&&(a=[n[0],n[1]*n[2]*n[3]]);let i=a!=null&&Math.max(...a)>s&&Math.min(...a)<=(e?2:1)&&Math.min(...a)>0;if(a==null||i)if(e){let o=da(n),l=2,u=2;n.length&&([l,u]=pa(n)),r=o*(l/2)*(u/2),a=ap(r).map(c=>c*2)}else a=ap(r);return a}function Zo(n){return n%2===0}function _c(n,e){if(n=n.slice(-2),e=e.slice(-2),Ae(n,e)||!n.length||!e.length||n[0]===0||n[1]===0||e[0]===0||e[1]===0)return!0;if(n.length!==e.length){let t=n[n.length-1],s=e[e.length-1];if(t===s||Zo(t)&&Zo(s)&&(n[0]===1||e[0]===1))return!0}return n[1]===e[1]&&Zo(n[0])&&Zo(e[0])}var Ld,zd;function iP(n){if(Ld==null){let e=_n(n);Ld=e.getParameter(e.MAX_TEXTURE_SIZE)}return Ld}function oP(n){if(zd==null){let e=_n(n);zd=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,zd)}function lP(n){if(n===0)return 0;let e,t=_n(n);return bn(t,"EXT_disjoint_timer_query_webgl2")&&n===2?e=2:bn(t,"EXT_disjoint_timer_query")?e=1:e=0,e}function bn(n,e){return n.getExtension(e)!=null}function U0(n){try{if(_n(n)!=null)return!0}catch(e){return console.log("Error when getting WebGL context: ",e),!1}return!1}function uP(n){if(n===0)return!1;let e=_n(n);if(n===1){if(!bn(e,"OES_texture_float"))return!1}else if(!bn(e,"EXT_color_buffer_float"))return!1;return xf(e)}function cP(n){if(n===0)return!1;let e=_n(n);if(n===1){if(!bn(e,"OES_texture_float")||!bn(e,"WEBGL_color_buffer_float"))return!1}else{if(bn(e,"EXT_color_buffer_float"))return xf(e);let t="EXT_color_buffer_half_float";if(bn(e,t)){let s=e.getExtension(t);return hP(e,s)}return!1}return xf(e)}function xf(n){let e=xx(n),t=n.createTexture();n.bindTexture(n.TEXTURE_2D,t),n.texImage2D(n.TEXTURE_2D,0,e.internalFormatFloat,1,1,0,e.textureFormatFloat,e.textureTypeFloat,null);let s=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,s),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0);let r=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;return n.bindTexture(n.TEXTURE_2D,null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.deleteTexture(t),n.deleteFramebuffer(s),r}function hP(n,e){let t=xx(n,e),s=n.createTexture();n.bindTexture(n.TEXTURE_2D,s),n.texImage2D(n.TEXTURE_2D,0,t.internalFormatHalfFloat,1,1,0,t.textureFormatFloat,t.textureTypeHalfFloat,null);let r=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,s,0);let a=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;return n.bindTexture(n.TEXTURE_2D,null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.deleteTexture(s),n.deleteFramebuffer(r),a}function dP(n){return n!==2?!1:_n(n).fenceSync!=null}function _o(n,e){Array.isArray(n)||(n=[n]),n.forEach(t=>{t!=null&&k(t.dtype!=="complex64",()=>`${e} does not support complex64 tensors in the WebGL backend.`)})}var ie=z();ie.registerFlag("HAS_WEBGL",()=>ie.getNumber("WEBGL_VERSION")>0);ie.registerFlag("WEBGL_VERSION",()=>U0(2)?2:U0(1)?1:0);ie.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);ie.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>ie.get("WEBGL_VERSION")===2);ie.registerFlag("WEBGL_CPU_FORWARD",()=>!0);ie.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);ie.registerFlag("WEBGL_PACK",()=>ie.getBool("HAS_WEBGL"));ie.registerFlag("WEBGL_PACK_NORMALIZATION",()=>ie.getBool("WEBGL_PACK"));ie.registerFlag("WEBGL_PACK_CLIP",()=>ie.getBool("WEBGL_PACK"));ie.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>ie.getBool("WEBGL_PACK"));ie.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>ie.getBool("WEBGL_PACK"));ie.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>ie.getBool("WEBGL_PACK"));ie.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>ie.getBool("WEBGL_PACK"));ie.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>ie.getBool("WEBGL_PACK"));ie.registerFlag("WEBGL_PACK_REDUCE",()=>ie.getBool("WEBGL_PACK"));ie.registerFlag("WEBGL_LAZILY_UNPACK",()=>ie.getBool("WEBGL_PACK"));ie.registerFlag("WEBGL_CONV_IM2COL",()=>ie.getBool("WEBGL_PACK"));ie.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>ie.getBool("WEBGL_PACK"));ie.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>iP(ie.getNumber("WEBGL_VERSION")));ie.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>oP(ie.getNumber("WEBGL_VERSION")));ie.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let n=ie.getNumber("WEBGL_VERSION");return n===0?0:lP(n)});ie.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>ie.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!r1());ie.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>uP(ie.getNumber("WEBGL_VERSION")));ie.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>ie.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:ie.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));ie.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>cP(ie.getNumber("WEBGL_VERSION")));ie.registerFlag("WEBGL_FENCE_API_ENABLED",()=>dP(ie.getNumber("WEBGL_VERSION")));ie.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>ie.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);ie.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,n=>{if(typeof n!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${n}.`);if(n<0&&n!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${n}.`)});ie.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>r1()?1:-1,n=>{if(typeof n!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${n}.`);if(n<0&&n!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${n}.`)});ie.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);ie.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);ie.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);ie.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);ie.registerFlag("WEBGL_EXP_CONV",()=>!1);ie.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>ie.getBool("IS_TEST"));ie.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);ie.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);ie.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);ie.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);function Mt(){let n,e,t,s,r,a,i,o,l,u;return z().getNumber("WEBGL_VERSION")===2?(n="#version 300 es",e="in",t="out",s="in",r="texture",a="outputColor",i="out vec4 outputColor;",o=z().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",l="",u=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(n="",e="attribute",t="varying",s="varying",r="texture2D",a="gl_FragColor",i="",o=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,l=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,u=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:n,attribute:e,varyingVs:t,varyingFs:s,texture2D:r,output:a,defineOutput:i,defineSpecialNaN:o,defineSpecialInf:l,defineRound:u}}function _r(n,e,t="index"){let s=le(e);return s.map((r,a)=>{let i=`int ${n[a]} = ${t} / ${r}`,o=a===s.length-1?`int ${n[a+1]} = ${t} - ${n[a]} * ${r}`:`index -= ${n[a]} * ${r}`;return`${i}; ${o};`}).join("")}function bd(n,e,t="index"){let s=le(e);return s.map((r,a)=>{let i=`int ${n[a]} = ${t} / outShapeStrides[${a}]`,o=a===s.length-1?`int ${n[a+1]} = ${t} - ${n[a]} * outShapeStrides[${a}]`:`index -= ${n[a]} * outShapeStrides[${a}]`;return`${i}; ${o};`}).join("")}function pP(n,e){let t=n.length,s=n.map(a=>`${e}[${a}]`),r=new Array(t-1);r[t-2]=s[t-1];for(let a=t-3;a>=0;--a)r[a]=`(${r[a+1]} * ${s[a+1]})`;return r}function fP(n,e,t="index"){let s=n.map((a,i)=>i),r=pP(s,e);return r.map((a,i)=>{let o=`int ${n[i]} = ${t} / ${r[i]}`,l=i===r.length-1?`int ${n[i+1]} = ${t} - ${n[i]} * ${r[i]}`:`index -= ${n[i]} * ${r[i]}`;return`${o}; ${l};`}).join("")}function yx(n){let e=le(n).map(t=>t.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${e[0]} + coords.y * ${e[1]} + coords.z;
  }
`}function wx(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var mk=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:bk}=JT;function gP(n,e,t){let s=[];if(n.forEach(d=>{let p=V(d.shapeInfo.logicalShape);if(d.shapeInfo.isUniform?s.push(`uniform float ${d.name}${p>1?`[${p}]`:""};`):(s.push(`uniform sampler2D ${d.name};`),s.push(`uniform int offset${d.name};`)),t.enableShapeUniforms){let{uniformShape:f}=vx(t.packedInputs,d.shapeInfo.logicalShape,d.shapeInfo.texShape);switch(f.length){case 1:s.push(`uniform int ${d.name}Shape;`);break;case 2:s.push(`uniform ivec2 ${d.name}Shape;`);break;case 3:s.push(`uniform ivec3 ${d.name}Shape;`);break;case 4:s.push(`uniform ivec4 ${d.name}Shape;`);break}s.push(`uniform ivec2 ${d.name}TexShape;`)}}),t.enableShapeUniforms){switch(e.logicalShape.length){case 1:s.push("uniform int outShape;");break;case 2:s.push("uniform ivec2 outShape;"),s.push("uniform int outShapeStrides;");break;case 3:s.push("uniform ivec3 outShape;"),s.push("uniform ivec2 outShapeStrides;");break;case 4:s.push("uniform ivec4 outShape;"),s.push("uniform ivec3 outShapeStrides;");break}s.push("uniform ivec2 outTexShape;")}t.customUniforms&&t.customUniforms.forEach(d=>{s.push(`uniform ${d.type} ${d.name}${d.arrayIndex?`[${d.arrayIndex}]`:""};`)});let r=s.join(`
`),a=n.map(d=>mP(d,e,t.packedInputs,t.enableShapeUniforms)).join(`
`),i=e.texShape,o=Mt(),l=yP(o),u,c,h=kP(o);return e.isPacked?(u=bP(e.logicalShape,i,t.enableShapeUniforms),c=vP(o)):(u=xP(e.logicalShape,i,t.enableShapeUniforms),c=wP(o)),t.packedInputs&&(h+=$P),[h,l,c,r,u,a,t.userCode].join(`
`)}function va(n,e=!1){let t=n.shapeInfo.logicalShape;switch(t.length){case 0:return zP(n,e);case 1:return BP(n,e);case 2:return UP(n,e);case 3:return GP(n,e);case 4:return jP(n,e);case 5:return KP(n);case 6:return qP(n);default:throw new Error(`${t.length}-D input sampling is not yet supported`)}}function xk(n,e){switch(n.shapeInfo.logicalShape.length){case 0:return LP(n);case 1:return PP(n,e);case 2:return WP(n,e);case 3:return VP(n,e);default:return HP(n,e)}}function mP(n,e,t=!1,s){let r="";t?r+=xk(n,s):r+=va(n,s);let a=n.shapeInfo.logicalShape,i=e.logicalShape;return a.length<=i.length&&(t?r+=XP(n,e):r+=YP(n,e)),r}function bP(n,e,t){switch(n.length){case 0:return yk();case 1:return NP(n,e,t);case 2:return OP(n,e,t);case 3:return EP(n,e,t);default:return AP(n,e,t)}}function xP(n,e,t){switch(n.length){case 0:return yk();case 1:return TP(n,e,t);case 2:return MP(n,e,t);case 3:return RP(n,e,t);case 4:return FP(n,e,t);case 5:return DP(n,e);case 6:return _P(n,e);default:throw new Error(`${n.length}-D output sampling is not yet supported`)}}function yP(n){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${n.texture2D}(textureSampler, uv).r;
    }
  `}function wP(n){return`
    void setOutput(float val) {
      ${n.output} = vec4(val, 0, 0, 0);
    }
  `}function vP(n){return`
    void setOutput(vec4 val) {
      ${n.output} = val;
    }
  `}function kP(n){return`${n.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${n.varyingFs} vec2 resultUV;
    ${n.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${n.defineSpecialNaN}
    ${n.defineSpecialInf}
    ${n.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${IP}
    ${SP}
    ${CP}
  `}var IP=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,SP=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,CP=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,$P=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function yk(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function NP(n,e,t){let s=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)];return s[0]===1?t?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${s[1]}.0);
      }
    `:s[1]===1?t?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${s[0]}.0);
      }
    `:t?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${s[0]}, ${s[1]}));
      return 2 * (resTexRC.x * ${s[1]} + resTexRC.y);
    }
  `}function TP(n,e,t){return e[0]===1?t?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${e[1]}.0);
      }
    `:e[1]===1?t?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${e[0]}.0);
      }
    `:t?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      return resTexRC.x * ${e[1]} + resTexRC.y;
    }
  `}function EP(n,e,t){if(t)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let s=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)],r=Math.ceil(n[2]/2),a=r*Math.ceil(n[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${s[0]}, ${s[1]}));
      int index = resTexRC.x * ${s[1]} + resTexRC.y;

      int b = index / ${a};
      index -= b * ${a};

      int r = 2 * (index / ${r});
      int c = imod(index, ${r}) * 2;

      return ivec3(b, r, c);
    }
  `}function RP(n,e,t){if(t)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${bd(["r","c","d"],n)}
    return ivec3(r, c, d);
  }
`;let s=_r(["r","c","d"],n);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      ${s}
      return ivec3(r, c, d);
    }
  `}function AP(n,e,t){if(t)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let s=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)],r=Math.ceil(n[n.length-1]/2),a=r*Math.ceil(n[n.length-2]/2),i=a,o="",l="b, r, c";for(let u=2;u<n.length-1;u++)i*=n[n.length-u-1],o=`
      int b${u} = index / ${i};
      index -= b${u} * ${i};
    `+o,l=`b${u}, `+l;return`
    ivec${n.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${s[0]}, ${s[1]}));
      int index = resTexRC.x * ${s[1]} + resTexRC.y;

      ${o}

      int b = index / ${a};
      index -= b * ${a};

      int r = 2 * (index / ${r});
      int c = imod(index, ${r}) * 2;

      return ivec${n.length}(${l});
    }
  `}function FP(n,e,t){if(t)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${bd(["r","c","d","d2"],n)}
      return ivec4(r, c, d, d2);
    }
  `;let s=_r(["r","c","d","d2"],n);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      ${s}
      return ivec4(r, c, d, d2);
    }
  `}function DP(n,e){let t=_r(["r","c","d","d2","d3"],n);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${e[0]},
                             ${e[1]}));

      int index = resTexRC.x * ${e[1]} + resTexRC.y;

      ${t}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function _P(n,e){let t=_r(["r","c","d","d2","d3","d4"],n);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;

      ${t}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function OP(n,e,t){let s=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)];if(Ae(n,e))return t?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${s[0]}, ${s[1]}));
      }
    `;let r=Math.ceil(n[1]/2);return t?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${s[0]}, ${s[1]}));

      int index = resTexRC.x * ${s[1]} + resTexRC.y;
      int r = 2 * (index / ${r});
      int c = imod(index, ${r}) * 2;

      return ivec2(r, c);
    }
  `}function MP(n,e,t){return Ae(n,e)?t?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${e[0]}, ${e[1]}));
      }
    `:n[1]===1?t?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${e[0]}, ${e[1]}));
        int index = resTexRC.x * ${e[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:n[0]===1?t?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${e[0]}, ${e[1]}));
        int index = resTexRC.x * ${e[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:t?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      int r = index / ${n[1]};
      int c = index - r * ${n[1]};
      return ivec2(r, c);
    }
  `}function Or(n){return`offset${n}`}function LP(n){let e=n.name,t="get"+e.charAt(0).toUpperCase()+e.slice(1),s=Mt();return`
    vec4 ${t}() {
      return ${s.texture2D}(${e}, halfCR);
    }
  `}function zP(n,e){let t=n.name,s="get"+t.charAt(0).toUpperCase()+t.slice(1);if(n.shapeInfo.isUniform)return`float ${s}() {return ${t};}`;let[r,a]=n.shapeInfo.texShape;if(r===1&&a===1)return`
      float ${s}() {
        return sampleTexture(${t}, halfCR);
      }
    `;let i=Or(t);if(e)return`
    float ${s}() {
      vec2 uv = uvFromFlat(${t}TexShape[0], ${t}TexShape[1], ${i});
      return sampleTexture(${t}, uv);
    }
  `;let[o,l]=n.shapeInfo.texShape;return`
    float ${s}() {
      vec2 uv = uvFromFlat(${o}, ${l}, ${i});
      return sampleTexture(${t}, uv);
    }
  `}function PP(n,e){let t=n.name,s="get"+t.charAt(0).toUpperCase()+t.slice(1),r=n.shapeInfo.texShape,a=Mt();if(e)return`
    vec4 ${s}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${t}TexShape[0]) / 2.0), ceil(float(${t}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${a.texture2D}(${t}, uv);
    }
  `;let i=[Math.ceil(r[0]/2),Math.ceil(r[1]/2)];return`
    vec4 ${s}(int index) {
      vec2 uv = packedUVfrom1D(
        ${i[0]}, ${i[1]}, index);
      return ${a.texture2D}(${t}, uv);
    }
  `}function BP(n,e){let t=n.name,s="get"+t.charAt(0).toUpperCase()+t.slice(1);if(n.shapeInfo.isUniform)return`
      float ${s}(int index) {
        ${ka(n)}
      }
    `;let r=n.shapeInfo.texShape,a=r[0],i=r[1];if(i===1&&a===1)return`
      float ${s}(int index) {
        return sampleTexture(${t}, halfCR);
      }
    `;let o=Or(t);return i===1?e?`
      float ${s}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${o}) + 0.5) / float(${t}TexShape[0]));
        return sampleTexture(${t}, uv);
      }
    `:`
      float ${s}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${o}) + 0.5) / ${a}.0);
        return sampleTexture(${t}, uv);
      }
    `:a===1?e?`
      float ${s}(int index) {
        vec2 uv = vec2((float(index + ${o}) + 0.5) / float(${t}TexShape[1]), 0.5);
        return sampleTexture(${t}, uv);
      }
    `:`
      float ${s}(int index) {
        vec2 uv = vec2((float(index + ${o}) + 0.5) / ${i}.0, 0.5);
        return sampleTexture(${t}, uv);
      }
    `:e?`
    float ${s}(int index) {
      vec2 uv = uvFromFlat(${t}TexShape[0], ${t}TexShape[1], index + ${o});
      return sampleTexture(${t}, uv);
    }
  `:`
    float ${s}(int index) {
      vec2 uv = uvFromFlat(${a}, ${i}, index + ${o});
      return sampleTexture(${t}, uv);
    }
  `}function WP(n,e){let t=n.shapeInfo.logicalShape,s=n.name,r="get"+s.charAt(0).toUpperCase()+s.slice(1),a=n.shapeInfo.texShape,i=a[0],o=a[1],l=Mt();if(a!=null&&Ae(t,a))return e?`
      vec4 ${r}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${s}TexShape[1], ${s}TexShape[0]);

        return ${l.texture2D}(${s}, uv);
      }
    `:`
      vec4 ${r}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}.0, ${i}.0);

        return ${l.texture2D}(${s}, uv);
      }
    `;if(e)return`
    vec4 ${r}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${s}TexShape[0]) / 2.0), ceil(float(${s}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${s}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${l.texture2D}(${s}, uv);
    }
  `;let u=[Math.ceil(a[0]/2),Math.ceil(a[1]/2)],c=Math.ceil(t[1]/2);return`
    vec4 ${r}(int row, int col) {
      vec2 uv = packedUVfrom2D(${c}, ${u[0]}, ${u[1]}, row, col);
      return ${l.texture2D}(${s}, uv);
    }
  `}function UP(n,e){let t=n.shapeInfo.logicalShape,s=n.name,r="get"+s.charAt(0).toUpperCase()+s.slice(1),a=n.shapeInfo.texShape;if(a!=null&&Ae(t,a)){if(e)return`
      float ${r}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${s}TexShape[1], ${s}TexShape[0]);
        return sampleTexture(${s}, uv);
      }
    `;let d=a[0],p=a[1];return`
    float ${r}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${p}.0, ${d}.0);
      return sampleTexture(${s}, uv);
    }
  `}let{newShape:i,keptDims:o}=Us(t),l=i;if(l.length<t.length){let d=Ia(n,l),p=["row","col"];return`
      ${va(d,e)}
      float ${r}(int row, int col) {
        return ${r}(${Sa(p,o)});
      }
    `}if(n.shapeInfo.isUniform)return`
      float ${r}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${t[1]}, 1)));
        ${ka(n)}
      }
    `;let u=a[0],c=a[1],h=Or(s);return c===1?e?`
      float ${r}(int row, int col) {
        float index = dot(vec3(row, col, ${h}), vec3(${s}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${s}TexShape[0]));
        return sampleTexture(${s}, uv);
      }
    `:`
    float ${r}(int row, int col) {
      float index = dot(vec3(row, col, ${h}), vec3(${t[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${u}.0);
      return sampleTexture(${s}, uv);
    }
  `:u===1?e?`
      float ${r}(int row, int col) {
        float index = dot(vec3(row, col, ${h}), vec3(${s}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${s}TexShape[1]), 0.5);
        return sampleTexture(${s}, uv);
      }
    `:`
    float ${r}(int row, int col) {
      float index = dot(vec3(row, col, ${h}), vec3(${t[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${c}.0, 0.5);
      return sampleTexture(${s}, uv);
    }
  `:e?`
      float ${r}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s}Shape[1] + col + ${h};
        vec2 uv = uvFromFlat(${s}TexShape[0], ${s}TexShape[1], index);
        return sampleTexture(${s}, uv);
      }
    `:`
  float ${r}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${t[1]} + col + ${h};
    vec2 uv = uvFromFlat(${u}, ${c}, index);
    return sampleTexture(${s}, uv);
  }
`}function VP(n,e){let t=n.shapeInfo.logicalShape,s=n.name,r="get"+s.charAt(0).toUpperCase()+s.slice(1),a=n.shapeInfo.texShape,i=[Math.ceil(a[0]/2),Math.ceil(a[1]/2)];if(t[0]===1){let d=t.slice(1),p=[1,2],f=Ia(n,d),g=["b","row","col"];return`
        ${xk(f,e)}
        vec4 ${r}(int b, int row, int col) {
          return ${r}(${Sa(g,p)});
        }
      `}let o=Mt();if(e)return`
    vec4 ${r}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${s}TexShape[0]) / 2.0), ceil(float(${s}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${s}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${s}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${o.texture2D}(${s}, uv);
    }
  `;let l=i[0],u=i[1],c=Math.ceil(t[2]/2),h=c*Math.ceil(t[1]/2);return`
    vec4 ${r}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${l}, ${u}, ${h}, ${c}, b, row, col);
      return ${o.texture2D}(${s}, uv);
    }
  `}function GP(n,e){let t=n.shapeInfo.logicalShape,s=n.name,r="get"+s.charAt(0).toUpperCase()+s.slice(1),a=t[1]*t[2],i=t[2],{newShape:o,keptDims:l}=Us(t),u=o;if(u.length<t.length){let g=Ia(n,u),b=["row","col","depth"];return`
        ${va(g,e)}
        float ${r}(int row, int col, int depth) {
          return ${r}(${Sa(b,l)});
        }
      `}if(n.shapeInfo.isUniform)return`
      float ${r}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${a}, ${i}, 1)));
        ${ka(n)}
      }
    `;let c=n.shapeInfo.texShape,h=c[0],d=c[1],p=n.shapeInfo.flatOffset;if(d===a&&p==null)return e?`
      float ${r}(int row, int col, int depth) {
        int stride1 = ${s}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${s}TexShape[1], ${s}TexShape[0]);
        return sampleTexture(${s}, uv);
      }
    `:`
        float ${r}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${i}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${d}.0, ${h}.0);
          return sampleTexture(${s}, uv);
        }
      `;if(d===i&&p==null)return e?`
      float ${r}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${s}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${s}TexShape[1], ${s}TexShape[0]);
        return sampleTexture(${s}, uv);
      }
    `:`
    float ${r}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${t[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${d}.0, ${h}.0);
      return sampleTexture(${s}, uv);
    }
  `;let f=Or(s);return e?`
    float ${r}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${s}Shape[1] * ${s}Shape[2];
      int stride1 = ${s}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${f};
      vec2 uv = uvFromFlat(${s}TexShape[0], ${s}TexShape[1], index);
      return sampleTexture(${s}, uv);
    }
    `:`
      float ${r}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${a} + col * ${i} + depth + ${f};
        vec2 uv = uvFromFlat(${h}, ${d}, index);
        return sampleTexture(${s}, uv);
      }
  `}function HP(n,e){let t=n.name,s="get"+t.charAt(0).toUpperCase()+t.slice(1),r=Mt();if(e)return`
    vec4 ${s}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${t}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${t}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${t}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${t}TexShape[0]) / 2.0), ceil(float(${t}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${r.texture2D}(${t}, uv);
    }
  `;let a=n.shapeInfo.logicalShape,i=a.length,o=n.shapeInfo.texShape,l=[Math.ceil(o[0]/2),Math.ceil(o[1]/2)],u=l[0],c=l[1],h=Math.ceil(a[i-1]/2),d=h*Math.ceil(a[i-2]/2),p="int b, int row, int col",f=`b * ${d} + (row / 2) * ${h} + (col / 2)`;for(let g=2;g<i-1;g++)p=`int b${g}, `+p,d*=a[i-g-1],f=`b${g} * ${d} + `+f;return`
    vec4 ${s}(${p}) {
      int index = ${f};
      int texR = index / ${c};
      int texC = index - texR * ${c};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${c}, ${u});
      return ${r.texture2D}(${t}, uv);
    }
  `}function jP(n,e){let t=n.shapeInfo.logicalShape,s=n.name,r="get"+s.charAt(0).toUpperCase()+s.slice(1),a=t[3],i=t[2]*a,o=t[1]*i,{newShape:l,keptDims:u}=Us(t);if(l.length<t.length){let x=Ia(n,l),y=["row","col","depth","depth2"];return`
      ${va(x,e)}
      float ${r}(int row, int col, int depth, int depth2) {
        return ${r}(${Sa(y,u)});
      }
    `}if(n.shapeInfo.isUniform)return`
      float ${r}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${o}, ${i}, ${a}, 1)));
        ${ka(n)}
      }
    `;let c=n.shapeInfo.flatOffset,h=n.shapeInfo.texShape,d=h[0],p=h[1],f=`int stride2 = ${s}Shape[3];`,g=`int stride1 = ${s}Shape[2] * stride2;`,b=`int stride0 = ${s}Shape[1] * stride1;`;if(p===o&&c==null)return e?`
      float ${r}(int row, int col, int depth, int depth2) {
        ${f}
        ${g}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${s}TexShape[1], ${s}TexShape[0]);
        return sampleTexture(${s}, uv);
      }
    `:`
      float ${r}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${i}, ${a}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${p}.0, ${d}.0);
        return sampleTexture(${s}, uv);
      }
    `;if(p===a&&c==null)return e?`
      float ${r}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${s}Shape[1] * ${s}Shape[2], ${s}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${s}TexShape[1], ${s}TexShape[0]);
        return sampleTexture(${s}, uv);
      }
    `:`
      float ${r}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${t[1]*t[2]}, ${t[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${p}.0, ${d}.0);
        return sampleTexture(${s}, uv);
      }
    `;let m=Or(s);return e?`
    float ${r}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${f}
      ${g}
      ${b}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${s}TexShape[0], ${s}TexShape[1], index + ${m});
      return sampleTexture(${s}, uv);
    }
  `:`
    float ${r}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${o} + col * ${i} +
          depth * ${a} + depth2;
      vec2 uv = uvFromFlat(${d}, ${p}, index + ${m});
      return sampleTexture(${s}, uv);
    }
  `}function KP(n){let e=n.shapeInfo.logicalShape,t=n.name,s="get"+t.charAt(0).toUpperCase()+t.slice(1),r=e[4],a=e[3]*r,i=e[2]*a,o=e[1]*i,{newShape:l,keptDims:u}=Us(e);if(l.length<e.length){let g=Ia(n,l),b=["row","col","depth","depth2","depth3"];return`
      ${va(g)}
      float ${s}(int row, int col, int depth, int depth2, int depth3) {
        return ${s}(${Sa(b,u)});
      }
    `}if(n.shapeInfo.isUniform)return`
      float ${s}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${o}, ${i}, ${a}, ${r})) +
          depth3;
        ${ka(n)}
      }
    `;let c=n.shapeInfo.flatOffset,h=n.shapeInfo.texShape,d=h[0],p=h[1];if(p===o&&c==null)return`
      float ${s}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${i}, ${a}, ${r}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${p}.0, ${d}.0);
        return sampleTexture(${t}, uv);
      }
    `;if(p===r&&c==null)return`
      float ${s}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${e[1]*e[2]*e[3]},
               ${e[2]*e[3]}, ${e[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${p}.0, ${d}.0);
        return sampleTexture(${t}, uv);
      }
    `;let f=Or(t);return`
    float ${s}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${o} + col * ${i} + depth * ${a} +
          depth2 * ${r} + depth3 + ${f};
      vec2 uv = uvFromFlat(${d}, ${p}, index);
      return sampleTexture(${t}, uv);
    }
  `}function qP(n){let e=n.shapeInfo.logicalShape,t=n.name,s="get"+t.charAt(0).toUpperCase()+t.slice(1),{newShape:r,keptDims:a}=Us(e);if(r.length<e.length){let b=Ia(n,r),m=["row","col","depth","depth2","depth3","depth4"];return`
      ${va(b)}
      float ${s}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${s}(${Sa(m,a)});
      }
    `}let i=e[5],o=e[4]*i,l=e[3]*o,u=e[2]*l,c=e[1]*u;if(n.shapeInfo.isUniform)return`
      float ${s}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${c}, ${u}, ${l}, ${o})) +
          dot(
            vec2(depth3, depth4),
            vec2(${i}, 1)));
        ${ka(n)}
      }
    `;let h=n.shapeInfo.flatOffset,d=n.shapeInfo.texShape,p=d[0],f=d[1];if(f===c&&h==null)return`
      float ${s}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${u}, ${l}, ${o}, ${i})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${p}.0);
        return sampleTexture(${t}, uv);
      }
    `;if(f===i&&h==null)return`
      float ${s}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${e[1]*e[2]*e[3]*e[4]},
               ${e[2]*e[3]*e[4]},
               ${e[3]*e[4]},
               ${e[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${p}.0);
        return sampleTexture(${t}, uv);
      }
    `;let g=Or(t);return`
    float ${s}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${c} + col * ${u} + depth * ${l} +
          depth2 * ${o} + depth3 * ${i} + depth4 + ${g};
      vec2 uv = uvFromFlat(${p}, ${f}, index);
      return sampleTexture(${t}, uv);
    }
  `}function ka(n){let e=n.name,t=V(n.shapeInfo.logicalShape);return t<2?`return ${e};`:`
    for (int i = 0; i < ${t}; i++) {
      if (i == index) {
        return ${e}[i];
      }
    }
  `}function XP(n,e){let t=n.name,s=t.charAt(0).toUpperCase()+t.slice(1),r="get"+s+"AtOutCoords",a=n.shapeInfo.logicalShape.length,i=e.logicalShape.length,o=bk(n.shapeInfo.logicalShape,e.logicalShape),l=_e(i),u=i-a,c,h=["x","y","z","w","u","v"];a===0?c="":i<2&&o.length>=1?c="coords = 0;":c=o.map(b=>`coords.${h[b+u]} = 0;`).join(`
`);let d="";i<2&&a>0?d="coords":d=n.shapeInfo.logicalShape.map((b,m)=>`coords.${h[m+u]}`).join(", ");let p="return outputValue;",f=V(n.shapeInfo.logicalShape)===1,g=V(e.logicalShape)===1;if(a===1&&!f&&!g)p=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(f&&!g)i===1?p=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:p=`
        return vec4(outputValue.x);
      `;else if(o.length){let b=a-2,m=a-1;o.indexOf(b)>-1&&o.indexOf(m)>-1?p="return vec4(outputValue.x);":o.indexOf(b)>-1?p="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":o.indexOf(m)>-1&&(p="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${r}() {
      ${l} coords = getOutputCoords();
      ${c}
      vec4 outputValue = get${s}(${d});
      ${p}
    }
  `}function YP(n,e){let t=n.name,s=t.charAt(0).toUpperCase()+t.slice(1),r="get"+s+"AtOutCoords",a=e.texShape,i=n.shapeInfo.texShape,o=n.shapeInfo.logicalShape.length,l=e.logicalShape.length;if(!n.shapeInfo.isUniform&&o===l&&n.shapeInfo.flatOffset==null&&Ae(i,a))return`
      float ${r}() {
        return sampleTexture(${t}, resultUV);
      }
    `;let u=_e(l),c=bk(n.shapeInfo.logicalShape,e.logicalShape),h=l-o,d,p=["x","y","z","w","u","v"];o===0?d="":l<2&&c.length>=1?d="coords = 0;":d=c.map(g=>`coords.${p[g+h]} = 0;`).join(`
`);let f="";return l<2&&o>0?f="coords":f=n.shapeInfo.logicalShape.map((g,b)=>`coords.${p[b+h]}`).join(", "),`
    float ${r}() {
      ${u} coords = getOutputCoords();
      ${d}
      return get${s}(${f});
    }
  `}function _e(n){if(n<=1)return"int";if(n===2)return"ivec2";if(n===3)return"ivec3";if(n===4)return"ivec4";if(n===5)return"ivec5";if(n===6)return"ivec6";throw Error(`GPU for rank ${n} is not yet supported`)}function vx(n,e,t){let{newShape:s,keptDims:r}=Us(e),a=e.length,i=n&&a===3&&e[0]===1,o=i?e.slice(1):s,l=!n&&a>1&&!Ae(e,t)&&s.length<a||i;return{useSqueezeShape:l,uniformShape:l?o:e,keptDims:r}}function Ia(n,e){let t=JSON.parse(JSON.stringify(n));return t.shapeInfo.logicalShape=e,t}function Sa(n,e){return e.map(t=>n[t]).join(", ")}function ZP(n,e,t,s){let r=t.map((c,h)=>{let d={logicalShape:c.shape,texShape:c.isUniform?null:c.texData.texShape,isUniform:c.isUniform,isPacked:c.isUniform?!1:c.texData.isPacked,flatOffset:null};return c.texData!=null&&c.texData.slice!=null&&c.texData.slice.flatOffset>0&&(d.flatOffset=c.texData.slice.flatOffset),{name:e.variableNames[h],shapeInfo:d}}),a=r.map(c=>c.shapeInfo),i={logicalShape:s.shape,texShape:s.texData.texShape,isUniform:!1,isPacked:s.texData.isPacked,flatOffset:null},o=gP(r,i,e),l=Gz(n.gl,o),u=n.createProgram(l);return z().get("ENGINE_COMPILE_ONLY")?{program:e,fragmentShader:l,source:o,webGLProgram:u,inShapeInfos:a,outShapeInfo:i,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(n.buildVao(u),Object.assign({program:e,fragmentShader:l,source:o,webGLProgram:u,inShapeInfos:a,outShapeInfo:i},wk(n,e,u)))}function wk(n,e,t){let s=[],r=[],a,i,o,l=null,u=null;u=n.getUniformLocation(t,"NAN",!1),z().getNumber("WEBGL_VERSION")===1&&(l=n.getUniformLocation(t,"INFINITY",!1));let c=!1;for(let h of e.variableNames){let d={name:h,uniform:n.getUniformLocation(t,h,c),offset:n.getUniformLocation(t,`offset${h}`,c)};e.enableShapeUniforms&&(d.shape=n.getUniformLocation(t,`${h}Shape`,c),d.texShape=n.getUniformLocation(t,`${h}TexShape`,c)),s.push(d)}if(e.enableShapeUniforms&&(a=n.getUniformLocation(t,"outShape",c),o=n.getUniformLocation(t,"outShapeStrides",c),i=n.getUniformLocation(t,"outTexShape",c)),e.customUniforms)for(let h of e.customUniforms)r.push(n.getUniformLocation(t,h.name,c));return{variablesLocations:s,customUniformLocations:r,infLoc:l,nanLoc:u,outShapeLocation:a,outShapeStridesLocation:o,outTexShapeLocation:i}}function V0(n,e){if(n.length!==e.length)throw Error(`Binary was compiled with ${n.length} inputs, but was executed with ${e.length} inputs`);n.forEach((t,s)=>{let r=t.logicalShape,a=e[s],i=a.shape;if(!Ae(r,i))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${r} and ${i} must match`);if(t.isUniform&&a.isUniform)return;let o=t.texShape,l=a.isUniform?null:a.texData.texShape;if(!Ae(o,l))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${o} and ${l} must match`)})}function QP(n,e,t,s,r){e.program.enableShapeUniforms||(V0(e.inShapeInfos,t),V0([e.outShapeInfo],[s]));let a=s.texData.texture,i=s.texData.texShape;s.texData.isPacked?n.setOutputPackedMatrixTexture(a.texture,i[0],i[1]):n.setOutputMatrixTexture(a.texture,i[0],i[1]),n.setProgram(e.webGLProgram),n.bindVertexArray(e.webGLProgram.vao),z().getNumber("WEBGL_VERSION")===1&&e.infLoc!==null&&n.gl.uniform1f(e.infLoc,1/0),e.nanLoc!==null&&n.gl.uniform1f(e.nanLoc,NaN);for(let l=0;l<t.length;++l){let u=t[l],{uniform:c,offset:h,shape:d,texShape:p}=e.variablesLocations[l];if(d){let{uniformShape:f}=vx(e.program.packedInputs,u.shape,u.texData.texShape);switch(f.length){case 1:n.gl.uniform1iv(d,new Int32Array(f));break;case 2:n.gl.uniform2iv(d,new Int32Array(f));break;case 3:n.gl.uniform3iv(d,new Int32Array(f));break;case 4:n.gl.uniform4iv(d,new Int32Array(f));break}}if(p&&n.gl.uniform2i(p,u.texData.texShape[0],u.texData.texShape[1]),c!=null){if(u.isUniform){if(V(u.shape)<2)n.gl.uniform1f(c,u.uniformValues[0]);else{let f=u.uniformValues;f instanceof Float32Array||(f=new Float32Array(f)),n.gl.uniform1fv(c,f)}continue}u.texData.slice!=null&&h!=null&&n.gl.uniform1i(h,u.texData.slice.flatOffset),n.setInputMatrixTexture(u.texData.texture.texture,c,l)}}let o=e.outShapeLocation;if(o)switch(s.shape.length){case 1:n.gl.uniform1iv(o,new Int32Array(s.shape));break;case 2:n.gl.uniform2iv(o,new Int32Array(s.shape));break;case 3:n.gl.uniform3iv(o,new Int32Array(s.shape));break;case 4:n.gl.uniform4iv(o,new Int32Array(s.shape));break}if(e.outShapeStridesLocation){let l=le(s.shape);switch(s.shape.length){case 2:n.gl.uniform1iv(e.outShapeStridesLocation,new Int32Array(l));break;case 3:n.gl.uniform2iv(e.outShapeStridesLocation,new Int32Array(l));break;case 4:n.gl.uniform3iv(e.outShapeStridesLocation,new Int32Array(l));break}}if(e.outTexShapeLocation&&n.gl.uniform2i(e.outTexShapeLocation,s.texData.texShape[0],s.texData.texShape[1]),e.program.customUniforms&&r)for(let l=0;l<e.program.customUniforms.length;++l){let u=e.program.customUniforms[l],c=e.customUniformLocations[l],h=r[l];if(u.type==="float")n.gl.uniform1fv(c,h);else if(u.type==="vec2")n.gl.uniform2fv(c,h);else if(u.type==="vec3")n.gl.uniform3fv(c,h);else if(u.type==="vec4")n.gl.uniform4fv(c,h);else if(u.type==="int")n.gl.uniform1iv(c,h);else if(u.type==="ivec2")n.gl.uniform2iv(c,h);else if(u.type==="ivec3")n.gl.uniform3iv(c,h);else if(u.type==="ivec4")n.gl.uniform4iv(c,h);else throw Error(`uniform type ${u.type} is not supported yet.`)}n.executeProgram()}function JP(n,e,t){let s="";e.concat(t).forEach(i=>{let o=i.texData!=null&&i.texData.slice!=null&&i.texData.slice.flatOffset>0;if(n.enableShapeUniforms&&!i.isUniform){let l=i.texData.texShape,{useSqueezeShape:u,uniformShape:c,keptDims:h}=vx(n.packedInputs,i.shape,l),d="",p="",f="";if(c.length===1&&n.packedInputs){let v=[Math.ceil(l[0]/2),Math.ceil(l[1]/2)];d=`${v[0]>1}_${v[1]>1}`}else if(c.length===2&&!n.packedInputs)p=`${c[0]>1}_${c[1]>1}`;else if(c.length>2&&!n.packedInputs){let v=le(c);f=`${v[0]===l[1]}_${v[v.length-1]===l[1]}`}let g=i.shape.length,b=c.length===2&&Ae(i.shape,l),m=V(i.shape)===1,x=ta(i.shape,t.shape),y=!n.packedInputs&&g===t.shape.length&&Ae(l,t.texData.texShape),w=n.packedInputs||c.length>2?"":`${l[0]>1}_${l[1]>1}`;s+=`${g}_${y}_${u?h:""}_${c.length}_${m}_${x}_${b}_${d}_${p}_${f}_${w}_${o}`}else{let l=i.isUniform?"uniform":i.texData.texShape;s+=`${i.shape}_${l}_${o}`}});let r=n.userCode,a=n.constructor.name;return a+="_"+s+"_"+r+`${z().getNumber("WEBGL_VERSION")}`,a}function Nt(n){return z().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&n<=4}var yf=class{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=gi.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let t=Mt();this.outputShape=e,this.enableShapeUniforms=Nt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?bd(["r","c","d"],e):_r(["r","c","d"],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${t.output} = result;
      }
    `}};var wf=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=gi.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let t=Mt();this.outputShape=e,this.enableShapeUniforms=Nt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?bd(["r","c","d"],e):_r(["r","c","d"],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${t.output} = result;
      }
    `}};var vf=class{constructor(e){this.variableNames=["A"],this.outTexUsage=nn.DOWNLOAD;let t=Mt();this.outputShape=e,this.userCode=`
      ${mk}

      void main() {
        float x = getAAtOutCoords();
        ${t.output} = encode_float(x);
      }
    `}};var kf=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=nn.DOWNLOAD;let t=Mt();this.outputShape=e,this.userCode=`
      ${mk}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${t.output} = encode_float(x);
      }
    `}};var eB={R:0,G:1,B:2,A:3},Oc=class{constructor(e,t=!1,s="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let r=Mt();this.outputShape=e,this.enableShapeUniforms=Nt(this.outputShape.length);let a="result";t&&(a="floor(result * 255. + 0.5)");let i="";for(let o=0;o<s.length;o++){let l=s[o];i+=`
          if(offset == ${o}) {
            result = values[${eB[l]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?wx():yx(e)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${s.length});

        flatIndex = idiv(flatIndex, ${s.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${r.texture2D}(A, uv);
          ${i}
        }
        ${r.output} = vec4(${a}, 0., 0., 0.);
      }
    `}};var If=class{constructor(e,t=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let s=Mt();this.outputShape=e,this.enableShapeUniforms=Nt(this.outputShape.length);let r="",a="result";t&&(a="floor(result * 255. + 0.5)");for(let i=0;i<=1;i++)for(let o=0;o<=1;o++){let l=i*2+o;r+=`
          localCoords = coords;
          if(localCoords[2] + ${o} < ${this.enableShapeUniforms?"outShape[2]":`${e[2]}`}) {
          localCoords[2] += ${o};
          if (localCoords[1] + ${i} < ${this.enableShapeUniforms?"outShape[1]":`${e[1]}`}) {
            localCoords[1] += ${i};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${s.texture2D}(A, uv);

            if (offset == 0) {
              result[${l}] = values[0];
            } else if (offset == 1) {
              result[${l}] = values[1];
            } else if (offset == 2) {
              result[${l}] = values[2];
            } else {
              result[${l}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?wx():yx(e)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${r}

          ${s.output} = ${a};
        }
    `}};function tB(n){let e=Mt(),t=`${e.version}
    precision highp float;
    ${e.attribute} vec3 clipSpacePos;
    ${e.attribute} vec2 uv;
    ${e.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return Vz(n,t)}function nB(n){let e=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return qz(n,e)}function sB(n){let e=new Uint16Array([0,1,2,2,1,3]);return Xz(n,e)}function Oo(n,e,t,s,r,a){Zz(e,t);let i=Yz(n),o=n.TEXTURE_2D;return se(n,()=>n.bindTexture(o,i)),se(n,()=>n.texParameteri(o,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE)),se(n,()=>n.texParameteri(o,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)),se(n,()=>n.texParameteri(o,n.TEXTURE_MIN_FILTER,n.NEAREST)),se(n,()=>n.texParameteri(o,n.TEXTURE_MAG_FILTER,n.NEAREST)),z().getNumber("WEBGL_VERSION")===1?se(n,()=>n.texImage2D(o,0,s,e,t,0,r,a,null)):se(n,()=>n.texStorage2D(o,1,s,e,t)),se(n,()=>n.bindTexture(n.TEXTURE_2D,null)),{texture:i,texShape:[t,e]}}function vk(n){return n.internalFormatFloat}function rB(n,e,t,s){let[r,a]=Do(e,t);return Oo(n,r,a,vk(s),s.textureFormatFloat,n.FLOAT)}function kk(n){return n.internalFormatHalfFloat}function aB(n,e,t,s){let[r,a]=Do(e,t);return Oo(n,r,a,kk(s),s.textureFormatFloat,s.textureTypeHalfFloat)}function Ik(n){return n.downloadTextureFormat}function iB(n,e,t,s){let[r,a]=Do(e,t);return Oo(n,r,a,Ik(s),n.RGBA,n.UNSIGNED_BYTE)}function Sk(n){return n.internalFormatPackedFloat}function oB(n,e,t,s){let[r,a]=wa(e,t);return Oo(n,r,a,Sk(s),n.RGBA,n.FLOAT)}function Ck(n){return n.internalFormatPackedHalfFloat}function lB(n,e,t,s){let[r,a]=wa(e,t);return Oo(n,r,a,Ck(s),n.RGBA,s.textureTypeHalfFloat)}function uB(n,e,t){return se(n,()=>n.bindBuffer(n.ARRAY_BUFFER,t)),B0(n,e,"clipSpacePos",t,3,20,0)&&B0(n,e,"uv",t,2,20,12)}function cB(n,e,t,s,r,a){se(n,()=>n.bindTexture(n.TEXTURE_2D,e));let i,o,l;r instanceof Uint8Array?(i=new Uint8Array(t*s*4),o=n.UNSIGNED_BYTE,l=n.RGBA):(i=new Float32Array(t*s*4),o=n.FLOAT,l=a.internalFormatPackedFloat),i.set(r),z().getNumber("WEBGL_VERSION")===2?se(n,()=>n.texSubImage2D(n.TEXTURE_2D,0,0,0,t,s,n.RGBA,o,i)):se(n,()=>n.texImage2D(n.TEXTURE_2D,0,l,t,s,0,n.RGBA,o,i)),se(n,()=>n.bindTexture(n.TEXTURE_2D,null))}function hB(n,e,t){se(n,()=>n.bindTexture(n.TEXTURE_2D,e)),t.data instanceof Uint8Array?z().getNumber("WEBGL_VERSION")===2?se(n,()=>n.texSubImage2D(n.TEXTURE_2D,0,0,0,t.width,t.height,n.RGBA,n.UNSIGNED_BYTE,t.data)):se(n,()=>n.texImage2D(n.TEXTURE_2D,0,n.RGBA,t.width,t.height,0,n.RGBA,n.UNSIGNED_BYTE,t.data)):z().getNumber("WEBGL_VERSION")===2?se(n,()=>n.texSubImage2D(n.TEXTURE_2D,0,0,0,n.RGBA,n.UNSIGNED_BYTE,t)):se(n,()=>n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t)),se(n,()=>n.bindTexture(n.TEXTURE_2D,null))}function dB(n,e,t,s){let r=n.createBuffer();se(n,()=>n.bindBuffer(n.PIXEL_PACK_BUFFER,r));let a=16*e*t;return se(n,()=>n.bufferData(n.PIXEL_PACK_BUFFER,a,n.STREAM_READ)),se(n,()=>n.readPixels(0,0,t,e,n.RGBA,n.FLOAT,0)),se(n,()=>n.bindBuffer(n.PIXEL_PACK_BUFFER,null)),r}function pB(n,e,t){let s=n,r=new Float32Array(t);return s.bindBuffer(s.PIXEL_PACK_BUFFER,e),s.getBufferSubData(s.PIXEL_PACK_BUFFER,0,r),s.bindBuffer(s.PIXEL_PACK_BUFFER,null),r}function fB(n,e,t,s){let[r,a]=Do(e,t),i=4,o=new Uint8Array(Mz(e*t,i));return se(n,()=>n.readPixels(0,0,r,a,s.downloadTextureFormat,n.UNSIGNED_BYTE,o)),new Float32Array(o.buffer)}function gB(n,e,t,s,r,a,i,o){let l=n,u=new Float32Array(Lz(a,i));return l.bindBuffer(l.PIXEL_PACK_BUFFER,e),l.getBufferSubData(l.PIXEL_PACK_BUFFER,0,u),l.bindBuffer(l.PIXEL_PACK_BUFFER,null),u}function mB(n,e,t){let s=new Float32Array(e*t*4);return se(n,()=>n.readPixels(0,0,t,e,n.RGBA,n.FLOAT,s)),s}var Va=class{constructor(e){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let t=z().getNumber("WEBGL_VERSION");if(e!=null?(this.gl=e,Dz(t,e)):this.gl=_n(t),e=this.gl,z().getNumber("WEBGL_VERSION")===2){let a=e;this.createVertexArray=()=>se(a,()=>a.createVertexArray()),this.bindVertexArray=i=>se(a,()=>a.bindVertexArray(i)),this.deleteVertexArray=i=>se(a,()=>a.deleteVertexArray(i)),this.getVertexArray=()=>se(a,()=>a.getParameter(a.VERTEX_ARRAY_BINDING))}else if(e!=null){let a=e.getExtension("OES_vertex_array_object");if(a==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>se(e,()=>a.createVertexArrayOES()),this.bindVertexArray=i=>se(e,()=>a.bindVertexArrayOES(i)),this.deleteVertexArray=i=>se(e,()=>a.deleteVertexArrayOES(i)),this.getVertexArray=()=>se(e,()=>e.getParameter(a.VERTEX_ARRAY_BINDING_OES))}let s="WEBGL_color_buffer_float",r="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),z().getNumber("WEBGL_VERSION")===1){let a="OES_texture_float",i="OES_texture_half_float";if(this.textureFloatExtension=qo(this.gl,a),bn(this.gl,i))this.textureHalfFloatExtension=qo(this.gl,i);else if(z().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(s),bn(this.gl,r))this.colorBufferHalfFloatExtension=qo(this.gl,r);else if(z().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(s="EXT_color_buffer_float",bn(this.gl,s))this.colorBufferFloatExtension=this.gl.getExtension(s);else if(bn(this.gl,r))this.colorBufferHalfFloatExtension=this.gl.getExtension(r);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=nB(this.gl),this.indexBuffer=sB(this.gl),this.framebuffer=Qz(this.gl),this.textureConfig=xx(this.gl,this.textureHalfFloatExtension)}get debug(){return z().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let e=this.gl;se(e,()=>e.finish()),se(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,null)),se(e,()=>e.deleteFramebuffer(this.framebuffer)),se(e,()=>e.bindBuffer(e.ARRAY_BUFFER,null)),se(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null)),se(e,()=>e.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(e,t){return this.throwIfDisposed(),rB(this.gl,e,t,this.textureConfig)}createFloat16MatrixTexture(e,t){return this.throwIfDisposed(),aB(this.gl,e,t,this.textureConfig)}createUnsignedBytesMatrixTexture(e,t){return this.throwIfDisposed(),iB(this.gl,e,t,this.textureConfig)}uploadPixelDataToTexture(e,t){this.throwIfDisposed(),hB(this.gl,e,t)}uploadDenseMatrixToTexture(e,t,s,r){this.throwIfDisposed(),cB(this.gl,e,t,s,r,this.textureConfig)}createFloat16PackedMatrixTexture(e,t){return this.throwIfDisposed(),lB(this.gl,e,t,this.textureConfig)}createPackedMatrixTexture(e,t){return this.throwIfDisposed(),oB(this.gl,e,t,this.textureConfig)}deleteMatrixTexture(e){this.throwIfDisposed(),this.outputTexture===e&&(W0(this.gl,this.framebuffer),this.outputTexture=null),se(this.gl,()=>this.gl.deleteTexture(e))}downloadByteEncodedFloatMatrixFromOutputTexture(e,t,s){return this.downloadMatrixDriver(e,()=>fB(this.gl,t,s,this.textureConfig))}downloadPackedMatrixFromBuffer(e,t,s,r,a,i){return gB(this.gl,e,t,s,r,a,i,this.textureConfig)}downloadFloat32MatrixFromBuffer(e,t){return pB(this.gl,e,t)}createBufferFromTexture(e,t,s){this.bindTextureToFrameBuffer(e);let r=dB(this.gl,t,s,this.textureConfig);return this.unbindTextureToFrameBuffer(),r}createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,s;if(z().getBool("WEBGL_FENCE_API_ENABLED")){let r=e,a=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush(),s=()=>{let i=r.clientWaitSync(a,0,0);return i===r.ALREADY_SIGNALED||i===r.CONDITION_SATISFIED},t=a}else z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(t=this.beginQuery(),this.endQuery(),s=()=>this.isQueryAvailable(t,z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):s=()=>!0;return{query:t,isFencePassed:s}}downloadMatrixFromPackedTexture(e,t,s){return this.downloadMatrixDriver(e,()=>mB(this.gl,t,s))}createProgram(e){this.throwIfDisposed();let t=this.gl;this.vertexShader==null&&(this.vertexShader=tB(t));let s=jz(t);se(t,()=>t.attachShader(s,this.vertexShader)),se(t,()=>t.attachShader(s,e)),Kz(t,s);let r=Object.assign(s,{vao:this.createVertexArray()});return this.debug&&Od(t,r),r}buildVao(e){this.setProgram(e),this.bindVertexArray(e.vao);let t=this.gl;se(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),uB(t,e,this.vertexBuffer)}deleteProgram(e){this.throwIfDisposed(),e===this.program&&(this.program=null),e!=null&&(se(this.gl,()=>this.gl.deleteProgram(e)),this.deleteVertexArray(e.vao))}setProgram(e){this.throwIfDisposed(),this.program=e,this.program!=null&&this.debug&&Od(this.gl,this.program),se(this.gl,()=>this.gl.useProgram(e))}getUniformLocation(e,t,s=!0){return this.throwIfDisposed(),s?eP(this.gl,e,t):tP(this.gl,e,t)}getAttributeLocation(e,t){return this.throwIfDisposed(),se(this.gl,()=>this.gl.getAttribLocation(e,t))}getUniformLocationNoThrow(e,t){return this.throwIfDisposed(),this.gl.getUniformLocation(e,t)}setInputMatrixTexture(e,t,s){this.throwIfDisposed(),this.throwIfNoProgram(),nP(this.gl,e,t,s)}setOutputMatrixTexture(e,t,s){this.setOutputMatrixTextureDriver(e,s,t)}setOutputPackedMatrixTexture(e,t,s){this.throwIfDisposed();let[r,a]=wa(t,s);this.setOutputMatrixTextureDriver(e,r,a)}setOutputMatrixWriteRegion(e,t,s,r){this.setOutputMatrixWriteRegionDriver(s,e,r,t)}setOutputPackedMatrixWriteRegion(e,t,s,r){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&Od(this.gl,this.program),Xo(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let e=this.gl;if(this.debug){let t=this.getVertexArray();console.assert(t===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}se(e,()=>e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),se(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=qo(this.gl,z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let s=this.gl,r=this.getQueryTimerExtensionWebGL2(),a=s.createQuery();return s.beginQuery(r.TIME_ELAPSED_EXT,a),a}let e=this.getQueryTimerExtensionWebGL1(),t=e.createQueryEXT();return e.beginQueryEXT(e.TIME_ELAPSED_EXT,t),t}endQuery(){if(z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let t=this.gl,s=this.getQueryTimerExtensionWebGL2();t.endQuery(s.TIME_ELAPSED_EXT);return}let e=this.getQueryTimerExtensionWebGL1();e.endQueryEXT(e.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(e){return await Tx(()=>this.disposed||this.isQueryAvailable(e,z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(e,z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(e,t){if(t===0)return null;if(t===2){let s=this.gl;return s.getQueryParameter(e,s.QUERY_RESULT)/1e6}else{let s=this.getQueryTimerExtensionWebGL1();return s.getQueryObjectEXT(e,s.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(e,t){if(t===0)return!0;if(t===2){let s=this.gl,r=this.getQueryTimerExtensionWebGL2(),a=s.getQueryParameter(e,s.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(r.GPU_DISJOINT_EXT)),a&&!this.disjoint}else{let s=this.getQueryTimerExtensionWebGL1(),r=s.getQueryObjectEXT(e,s.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(s.GPU_DISJOINT_EXT)),r&&!this.disjoint}}pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=bB(this.itemsToPoll.map(t=>t.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:s}=this.itemsToPoll[t];s()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}addItemToPoll(e,t){if(this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),this.itemsToPoll.length>1)return;let s;"setTimeoutCustom"in z().platform&&(s=z().platform.setTimeoutCustom.bind(z().platform)),Tx(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,s)}bindTextureToFrameBuffer(e){this.throwIfDisposed(),Md(this.gl,e,this.framebuffer),this.debug&&Xo(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(Md(this.gl,this.outputTexture,this.framebuffer),this.debug&&Xo(this.gl)):W0(this.gl,this.framebuffer)}downloadMatrixDriver(e,t){this.bindTextureToFrameBuffer(e);let s=t();return this.unbindTextureToFrameBuffer(),s}setOutputMatrixTextureDriver(e,t,s){this.throwIfDisposed();let r=this.gl;Md(r,e,this.framebuffer),this.debug&&Xo(r),this.outputTexture=e,se(r,()=>r.viewport(0,0,t,s)),se(r,()=>r.scissor(0,0,t,s))}setOutputMatrixWriteRegionDriver(e,t,s,r){this.throwIfDisposed(),se(this.gl,()=>this.gl.scissor(e,t,s,r))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function bB(n){let e=0;for(;e<n.length&&n[e]();++e);return e-1}var{addImpl:xB,bincountImpl:$k,bincountReduceImpl:yB,bitwiseAndImpl:wB,castImpl:vB,ceilImpl:kB,concatImpl:IB,equalImpl:SB,expImpl:CB,expm1Impl:$B,floorImpl:NB,gatherNdImpl:TB,gatherV2Impl:EB,greaterImpl:RB,greaterEqualImpl:AB,lessImpl:FB,lessEqualImpl:DB,linSpaceImpl:_B,logImpl:OB,maxImpl:MB,maximumImpl:LB,minimumImpl:zB,multiplyImpl:PB,negImpl:BB,notEqualImpl:WB,prodImpl:UB,raggedGatherImpl:VB,raggedRangeImpl:GB,raggedTensorToTensorImpl:HB,rangeImpl:jB,rsqrtImpl:KB,scatterImpl:qB,sigmoidImpl:XB,simpleAbsImpl:Nk,sliceImpl:YB,sparseFillEmptyRowsImpl:ZB,sparseReshapeImpl:QB,sparseSegmentReductionImpl:Tk,sqrtImpl:JB,staticRegexReplaceImpl:e4,stridedSliceImpl:t4,stringNGramsImpl:n4,stringSplitImpl:s4,stringToHashBucketFastImpl:r4,subImpl:a4,tileImpl:i4,topKImpl:o4,transposeImpl:kx,uniqueImpl:l4}=m_;function Ek(n,e){return["x","y","z","w","u","v"].slice(0,e).map(t=>`${n}.${t}`)}function At(n,e){return e===1?[n]:Ek(n,e)}function u4(n,e){if(n===1)return"rc";let t="";for(let s=0;s<n;s++)t+=e[s],s<n-1&&(t+=",");return t}var Sf=class{constructor(e){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.enableShapeUniforms=Nt(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let t=At("rc",this.rank),s=_e(this.rank),r=this.getOutOfBoundsCondition(t),a=this.getSetup(t),i=this.getOutput(t);this.userCode=`
        void main() {
          ${s} rc = getOutputCoords();

          if(${r}) {
            setOutput(vec4(0));
          } else {
            ${a}

            setOutput(vec4(${i}));
          }
        }
      `}}getSourceCoordsArr(e){let t=[];for(let s=0;s<=1;s++)for(let r=0;r<=1;r++){let a=`${s===0?"r":"rp1"}, ${r===0?"c":"cp1"}`;for(let i=2;i<this.rank;i++)a=`${e[e.length-1-i]},`+a;t.push(a)}return t}getOutOfBoundsCondition(e){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let t="";for(let s=this.rank-2;s<this.rank;s++)t+=`${e[s]} >= ${this.enableShapeUniforms?`outShape[${s}]`:this.outputShape[s]}`,s<this.rank-1&&(t+="||");return t}getSetup(e){if(this.rank===1)return"";let t=e.slice(-2),s=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],r=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${t[0]};
      int c = ${t[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${s};
      bool rEdge = rp1 >= ${r};
    `}getOutput(e){let t=this.getSourceCoordsArr(e);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${t[0]}),
            cEdge ? 0. : getA(${t[1]}),
            rEdge ? 0. : getA(${t[2]}),
            rEdge || cEdge ? 0. : getA(${t[3]})`}};var Mc=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=e,this.enableShapeUniforms=Nt(this.outputShape.length);let s="";for(let r=0;r<4;r++){let a="thisRC = rc;";r%2===1&&(a+="thisRC.z += 1;"),r>1&&(a+="thisRC.y += 1;"),s+=`
        ${a}
        ${r>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${r}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${r>0?"}":""}
      `}this.userCode=`
      ${c4(t,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?wx():yx(e)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":e[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":e[2]};

        ${s}

        setOutput(result);
      }
    `}};function c4(n,e){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${e?fP(["r","c","d"],"inputShape"):_r(["r","c","d"],n)}
      return ivec3(r, c, d);
    }
  `}var Cf=class{constructor(e){this.gpgpu=e,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(e,t,s){let r=H0(t,s),a=j0(e,r,s);a in this.freeTextures||(this.freeTextures[a]=[]),a in this.usedTextures||(this.usedTextures[a]=[]);let i=G0(e,r,this.gpgpu.gl,this.gpgpu.textureConfig,s);if(this.freeTextures[a].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=i,this.log();let l=this.freeTextures[a].pop();return this.usedTextures[a].push(l),l}let o;return r===yt.PACKED_2X2_FLOAT32?o=this.gpgpu.createPackedMatrixTexture(e[0],e[1]):r===yt.PACKED_2X2_FLOAT16?o=this.gpgpu.createFloat16PackedMatrixTexture(e[0],e[1]):r===yt.UNPACKED_FLOAT32?o=this.gpgpu.createFloat32MatrixTexture(e[0],e[1]):r===yt.UNPACKED_FLOAT16?o=this.gpgpu.createFloat16MatrixTexture(e[0],e[1]):r===yt.PACKED_4X1_UNSIGNED_BYTE&&(o=this.gpgpu.createUnsignedBytesMatrixTexture(e[0],e[1])),this.usedTextures[a].push(o),this.numUsedTextures++,this._numBytesAllocated+=i,this.log(),o}releaseTexture(e,t,s,r){if(this.freeTextures==null)return;let a=H0(s,r),i=j0(t,a,r);i in this.freeTextures||(this.freeTextures[i]=[]);let o=G0(t,a,this.gpgpu.gl,this.gpgpu.textureConfig,r),l=z().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");l!==-1&&this._numBytesAllocated>l?(this.gpgpu.deleteMatrixTexture(e.texture),this._numBytesAllocated-=o):(this.freeTextures[i].push(e),this.numFreeTextures++,this._numBytesFree+=o),this.numUsedTextures--;let u=this.usedTextures[i],c=u&&u.indexOf(e);if(c==null||c<0)throw new Error("Cannot release a texture that was never provided by this texture manager");u[c]=u[u.length-1],u.pop(),this.log()}log(){if(!this.logEnabled)return;let e=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${e})`);let t=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*t)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let e in this.freeTextures)this.freeTextures[e].forEach(t=>{this.gpgpu.deleteMatrixTexture(t.texture)});for(let e in this.usedTextures)this.usedTextures[e].forEach(t=>{this.gpgpu.deleteMatrixTexture(t.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function h4(n,e){let t=n;if(e===t.R32F)return 4;if(e===t.R16F)return 2;if(e===t.RGBA32F||e===n.RGBA)return 16;if(e===t.RGBA16F)return 8;if(e===t.RGBA8)return 4;throw new Error(`Unknown internal format ${e}`)}function G0(n,e,t,s,r){let a=d4(e,s),i;if(r){let[l,u]=wa(n[0],n[1]);i=l*u}else{let[l,u]=Do(n[0],n[1]);i=l*u}let o=h4(t,a);return i*o}function d4(n,e){switch(n){case yt.PACKED_2X2_FLOAT32:return Sk(e);case yt.PACKED_2X2_FLOAT16:return Ck(e);case yt.UNPACKED_FLOAT32:return vk(e);case yt.UNPACKED_FLOAT16:return kk(e);case yt.PACKED_4X1_UNSIGNED_BYTE:return Ik(e);default:throw new Error(`Unknown physical texture type ${n}`)}}function p4(n){return z().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?n?yt.PACKED_2X2_FLOAT32:yt.UNPACKED_FLOAT32:n?yt.PACKED_2X2_FLOAT16:yt.UNPACKED_FLOAT16}function H0(n,e){if(n===nn.UPLOAD)return yt.PACKED_2X2_FLOAT32;if(n===nn.RENDER||n==null)return p4(e);if(n===nn.DOWNLOAD||n===nn.PIXELS)return yt.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${n}`)}function j0(n,e,t){return`${n[0]}_${n[1]}_${e}_${t}`}var xn=class{constructor(e,t){this.variableNames=["A"],this.outputShape=e,this.enableShapeUniforms=Nt(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${t}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},kn="if (isnan(x)) return x;",f4="return x;",K0="return abs(x);",g4="return (x >= 0.0) ? x : (exp(x) - 1.0);",m4=kn+`
  return (x < 0.0) ? 0.0 : x;
`,b4=kn+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,ks="return x;",x4="return 1.0 / (1.0 + exp(-1.0 * x));";var y4="return x;",w4=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,v4=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,k4=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,I4="return 1.0 / (1.0 + exp(-1.0 * x));",Hn=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.enableShapeUniforms=Nt(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${t}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var $f=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=e,this.enableShapeUniforms=Nt(this.outputShape.length);let t=e.length,s=At("rc",t),r=_e(t),a=u4(t,s),i=s.slice(-2),o=t<=1?"rc":`vec2(${i.join(",")})`;this.userCode=`
      void main() {
        ${r} rc = getOutputCoords();
        vec4 packedInput = getA(${a});

        setOutput(getChannel(packedInput, ${o}));
      }
    `}};var S4=V1,C4=1e-7,$4=1e-4,Pd={};function N4(n){return n in Pd||(Pd[n]={}),Pd[n]}var T4=z().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),E4=600;function R4(){return z().global.screen==null?1024:z().global.screen.height*z().global.screen.width*window.devicePixelRatio*E4/1024/1024}var Lc=class n extends Ga{nextDataId(){return n.nextDataId++}constructor(e){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!z().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let t;if(e!=null){if(e instanceof Va)t=e;else{let s=_n(z().getNumber("WEBGL_VERSION"),e);t=new Va(s)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let s=_n(z().getNumber("WEBGL_VERSION"));t=new Va(s),this.binaryCache=N4(z().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=t,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new Cf(this.gpgpu),this.numMBBeforeWarning=R4(),this.texData=new al(this,ze())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(e,t,s,r,a,i){let o=this.makeTensorInfo(t,s),l=this.texData.get(o.dataId);l.isPacked=!1,l.texture={texture:e,texShape:[r,a]},l.texShape=[r,a];let u=Yo(t),c=new Oc(u,!1,i),h=this.runWebGLProgram(c,[o],s,[[r,a]]);return h.shape=t,l.texture=null,this.disposeIntermediateTensorInfo(o),h.dataId}write(e,t,s){if((z().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||z().getBool("DEBUG"))&&this.checkNumericalProblems(e),s==="complex64"&&e!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let r={id:this.nextDataId()};return this.texData.set(r,{shape:t,dtype:s,values:e,usage:nn.UPLOAD,refCount:1}),r}refCount(e){return this.texData.has(e)?this.texData.get(e).refCount:0}incRef(e){let t=this.texData.get(e);t.refCount++}decRef(e){if(this.texData.has(e)){let t=this.texData.get(e);t.refCount--}}move(e,t,s,r,a){if(z().getBool("DEBUG")&&this.checkNumericalProblems(t),r==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(e,{shape:s,dtype:r,values:t,usage:nn.UPLOAD,refCount:a})}disposeIntermediateTensorInfo(e){this.disposeData(e.dataId)}readSync(e){let t=this.texData.get(e),{values:s,dtype:r,complexTensorInfos:a,slice:i,shape:o,isPacked:l}=t;if(i!=null){let d;l?d=new Hn(o,ks):d=new xn(o,ks);let p=this.runWebGLProgram(d,[{dataId:e,shape:o,dtype:r}],r),f=this.readSync(p.dataId);return this.disposeIntermediateTensorInfo(p),f}if(s!=null)return this.convertAndCacheOnCPU(e);if(r==="string")return s;let u=this.activeTimers!=null,c;u&&(c=It());let h;if(r==="complex64"){let d=this.readSync(a.real.dataId),p=this.readSync(a.imag.dataId);h=hs(d,p)}else h=this.getValuesFromTexture(e);return u&&(this.downloadWaitMs+=It()-c),this.convertAndCacheOnCPU(e,h)}async read(e){if(this.pendingRead.has(e)){let f=this.pendingRead.get(e);return new Promise(g=>f.push(g))}let t=this.texData.get(e),{values:s,shape:r,slice:a,dtype:i,complexTensorInfos:o,isPacked:l}=t;if(a!=null){let f;l?f=new Hn(r,ks):f=new xn(r,ks);let g=this.runWebGLProgram(f,[{dataId:e,shape:r,dtype:i}],i),b=this.read(g.dataId);return this.disposeIntermediateTensorInfo(g),b}if(s!=null)return this.convertAndCacheOnCPU(e);if(z().getBool("DEBUG")&&!z().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&z().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let u=null,c;if(i!=="complex64"&&z().get("WEBGL_BUFFER_SUPPORTED")){c=this.decode(e);let f=this.texData.get(c.dataId);u=this.gpgpu.createBufferFromTexture(f.texture.texture,...Ko(r))}this.pendingRead.set(e,[]),i!=="complex64"&&await this.gpgpu.createAndWaitForFence();let h;if(i==="complex64"){let f=await Promise.all([this.read(o.real.dataId),this.read(o.imag.dataId)]),g=f[0],b=f[1];h=hs(g,b)}else if(u==null)h=this.getValuesFromTexture(e);else{let f=V(r);h=this.gpgpu.downloadFloat32MatrixFromBuffer(u,f)}if(c!=null&&this.disposeIntermediateTensorInfo(c),u!=null){let f=this.gpgpu.gl;se(f,()=>f.deleteBuffer(u))}let d=this.convertAndCacheOnCPU(e,h),p=this.pendingRead.get(e);return this.pendingRead.delete(e),p.forEach(f=>f(d)),this.pendingDisposal.has(e)&&(this.pendingDisposal.delete(e),this.disposeData(e)&&ze().removeDataId(e,this),this.pendingDeletes--),d}readToGPU(e,t={}){let s=this.texData.get(e),{values:r,shape:a,slice:i,dtype:o,isPacked:l,texture:u}=s;if(o==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(i!=null){let p;l?p=new Hn(a,ks):p=new xn(a,ks);let f=this.runWebGLProgram(p,[{dataId:e,shape:a,dtype:o}],o),g=this.readToGPU(f,t);return this.disposeIntermediateTensorInfo(f),g}if(u==null)throw r!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let c=this.decode(e,t.customTexShape),h=ze().makeTensorFromTensorInfo(c),d=this.texData.get(c.dataId);return Object.assign({tensorRef:h},d.texture)}bufferSync(e){let t=this.readSync(e.dataId);if(e.dtype==="string")try{let s=t.map(r=>As(r));return ve(e.shape,e.dtype,s)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return ve(e.shape,e.dtype,t)}checkNumericalProblems(e){if(e!=null)for(let t=0;t<e.length;t++){let s=e[t];if(!Wz(s))throw z().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${s} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${s} cannot be represented on this device.`)}}getValuesFromTexture(e){let{shape:t,dtype:s,isPacked:r}=this.texData.get(e),a=V(t);if(z().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let d=this.decode(e),p=this.texData.get(d.dataId),f=this.gpgpu.downloadMatrixFromPackedTexture(p.texture.texture,...Ko(t)).subarray(0,a);return this.disposeIntermediateTensorInfo(d),f}let i=z().getBool("WEBGL_PACK")&&r===!0,o=i?Yo(t):t,l=i?new kf(o):new vf(o),u=this.runWebGLProgram(l,[{shape:o,dtype:s,dataId:e}],"float32"),c=this.texData.get(u.dataId),h=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(c.texture.texture,c.texShape[0],c.texShape[1]).subarray(0,a);return this.disposeIntermediateTensorInfo(u),h}timerAvailable(){return z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(e){let t=this.activeTimers,s=[],r=!1;this.programTimersStack==null?(this.programTimersStack=s,r=!0):this.activeTimers.push(s),this.activeTimers=s,e();let a=hr(this.activeTimers.map(l=>l.query)).filter(l=>l!=null),i=hr(this.activeTimers.map(l=>l.name)).filter(l=>l!=null);this.activeTimers=t,r&&(this.programTimersStack=null);let o={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let l=await Promise.all(a);o.kernelMs=mI(l),o.getExtraProfileInfo=()=>l.map((u,c)=>({name:i[c],ms:u})).map(u=>`${u.name}: ${u.ms}`).join(", ")}else o.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,o})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:It(),endMs:null}}endTimer(e){return z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),e):(e.endMs=It(),e)}async getQueryTime(e){if(z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(e);let t=e;return t.endMs-t.startMs}disposeData(e,t=!1){if(this.pendingDisposal.has(e))return!1;if(!this.texData.has(e))return!0;if(t?this.texData.get(e).refCount=0:this.texData.get(e).refCount--,!t&&this.texData.get(e).refCount>0)return!1;if(this.pendingRead.has(e))return this.pendingDisposal.add(e),this.pendingDeletes++,!1;this.releaseGPUData(e);let{complexTensorInfos:s}=this.texData.get(e);return s!=null&&(this.disposeData(s.real.dataId,t),this.disposeData(s.imag.dataId,t)),this.texData.delete(e),!0}releaseGPUData(e){let{texture:t,dtype:s,texShape:r,usage:a,isPacked:i,slice:o}=this.texData.get(e),l=o&&o.origDataId||e,u=this.dataRefCount.get(l);u>1?this.dataRefCount.set(l,u-1):(this.dataRefCount.delete(l),t!=null&&(this.numBytesInGPU-=this.computeBytes(r,s),this.textureManager.releaseTexture(t,r,a,i)));let c=this.texData.get(e);c.texture=null,c.texShape=null,c.isPacked=!1,c.slice=null}getTexture(e){return this.uploadToGPU(e),this.texData.get(e).texture.texture}getDataInfo(e){return this.texData.get(e)}shouldExecuteOnCPU(e,t=T4){return z().getBool("WEBGL_CPU_FORWARD")&&e.every(s=>this.texData.get(s.dataId).texture==null&&V(s.shape)<t)}getGPGPUContext(){return this.gpgpu}where(e){tn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let t=e.dataSync();return S4(e.shape,t)}packedUnaryOp(e,t,s){let r=new Hn(e.shape,t),a=this.compileAndRun(r,[e],s);return ze().makeTensorFromTensorInfo(a)}abs(e){if(this.shouldExecuteOnCPU([e])&&e.dtype!=="complex64"){let r=Nk(this.texData.get(e.dataId).values);return this.makeOutput(e.shape,e.dtype,r)}if(z().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(e,K0,e.dtype);let t=new xn(e.shape,K0),s=this.compileAndRun(t,[e]);return ze().makeTensorFromTensorInfo(s)}makeTensorInfo(e,t,s){let r;if(t==="string"&&s!=null&&s.length>0&&wi(s[0])){let a=s.map(i=>Ns(i));r=this.write(a,e,t)}else r=this.write(s,e,t);return this.texData.get(r).usage=null,{dataId:r,shape:e,dtype:t}}makeOutput(e,t,s){return ze().makeTensorFromTensorInfo(this.makeTensorInfo(e,t,s),this)}unpackTensor(e){let t=new $f(e.shape);return this.runWebGLProgram(t,[e],e.dtype)}packTensor(e){let t=new Sf(e.shape);return this.runWebGLProgram(t,[e],e.dtype,null,!0)}packedReshape(e,t){let s=[da(e.shape),...pa(e.shape)],r={dtype:e.dtype,shape:s,dataId:e.dataId},a=[da(t),...pa(t)],i=new Mc(a,s),o=!0,l=[s],u=this.runWebGLProgram(i,[r],e.dtype,l,o);return{dataId:u.dataId,shape:t,dtype:u.dtype}}decode(e,t){let s=this.texData.get(e),{isPacked:r,shape:a,dtype:i}=s;if(t!=null){let d=V(a),p=t[0]*t[1]*4;k(d<=p,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let o=Yo(a),l;r?l=new wf(o):l=new yf(o);let u=!0,c=[t??Ko(o)],h=this.runWebGLProgram(l,[{shape:o,dtype:i,dataId:e}],i,c,u,t);return{dtype:i,shape:a,dataId:h.dataId}}runWebGLProgram(e,t,s,r,a=!1,i){let o=this.makeTensorInfo(e.outputShape,s),l=this.texData.get(o.dataId);if(e.packedOutput&&(l.isPacked=!0),e.outPackingScheme===gi.DENSE){let m=i??Ko(e.outputShape);l.texShape=m.map(x=>x*2)}if(e.outTexUsage!=null&&(l.usage=e.outTexUsage),V(o.shape)===0)return l.values=St(o.dtype,0),o;let u=[],c=t.map(m=>{if(m.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let x=this.texData.get(m.dataId);if(x.texture==null){if(!e.packedInputs&&V(m.shape)<=z().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:m.shape,texData:null,isUniform:!0,uniformValues:x.values};e.packedInputs&&(x.isPacked=!0,x.shape=m.shape)}if(this.uploadToGPU(m.dataId),!!x.isPacked!=!!e.packedInputs)m=x.isPacked?this.unpackTensor(m):this.packTensor(m),u.push(m),x=this.texData.get(m.dataId);else if(x.isPacked&&!_c(x.shape,m.shape)){let y=m,w=m.shape;m.shape=x.shape,m=this.packedReshape(m,w),u.push(m),x=this.texData.get(m.dataId),y.shape=w}return{shape:m.shape,texData:x,isUniform:!1}});this.uploadToGPU(o.dataId);let h={shape:o.shape,texData:l,isUniform:!1},d=JP(e,c,h),p=this.getAndSaveBinary(d,()=>ZP(this.gpgpu,e,c,h)),f=this.activeTimers!=null,g;f&&(g=this.startTimer()),z().get("ENGINE_COMPILE_ONLY")||QP(this.gpgpu,p,c,h,r),u.forEach(m=>this.disposeIntermediateTensorInfo(m)),f&&(g=this.endTimer(g),this.activeTimers.push({name:e.constructor.name,query:this.getQueryTime(g)}));let b=z().getNumber("WEBGL_FLUSH_THRESHOLD");if(b>0){let m=It();m-this.lastGlFlushTime>b&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=m)}if(!z().getBool("WEBGL_LAZILY_UNPACK")&&l.isPacked&&a===!1){let m=this.unpackTensor(o);return this.disposeIntermediateTensorInfo(o),m}return o}compileAndRun(e,t,s,r,a=!1){return s=s||t[0].dtype,this.runWebGLProgram(e,t,s,r,a)}getAndSaveBinary(e,t){return e in this.binaryCache||(this.binaryCache[e]=t()),this.binaryCache[e]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(z().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=F(()=>{if(!z().get("WEBGL_RENDER_FLOAT32_ENABLED")){let e=z().getBool("DEBUG");z().set("DEBUG",!1);let t=this.abs(Re(1e-8)).dataSync()[0];if(z().set("DEBUG",e),t>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?C4:$4}uploadToGPU(e){let t=this.texData.get(e),{shape:s,dtype:r,values:a,texture:i,usage:o,isPacked:l}=t;if(i!=null)return;let u=this.activeTimers!=null,c;u&&(c=It());let h=t.texShape;if(h==null&&(h=aP(s,l),t.texShape=h),a!=null){let d=Yo(s),p,f=h[1],g=h[0],b=a instanceof Uint8Array||a instanceof Uint8ClampedArray;(l||!b)&&([f,g]=wa(h[0],h[1])),l?p=new If(d,b):p=new Oc(d,b);let m=b?[g,f]:h,x=this.makeTensorInfo(m,r),y=this.texData.get(x.dataId);b?y.usage=nn.PIXELS:y.usage=nn.UPLOAD,y.texShape=m,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(x.dataId),f,g,a);let w=[[g,f]],v=this.runWebGLProgram(p,[x],r,w,!0),I=this.texData.get(v.dataId);t.texShape=I.texShape,t.isPacked=I.isPacked,t.usage=I.usage,z().get("ENGINE_COMPILE_ONLY")?this.disposeData(v.dataId):(t.texture=I.texture,t.values=null,this.texData.delete(v.dataId)),this.disposeIntermediateTensorInfo(x),u&&(this.uploadWaitMs+=It()-c)}else{let d=this.acquireTexture(h,o,r,l);t.texture=d}}convertAndCacheOnCPU(e,t){let s=this.texData.get(e),{dtype:r}=s;return t!=null&&(s.values=A4(t,r)),s.values}acquireTexture(e,t,s,r){if(this.numBytesInGPU+=this.computeBytes(e,s),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let a=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${a} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(e,t,r)}computeBytes(e,t){return e[0]*e[1]*il(t)}checkCompileCompletion(){for(let[,e]of Object.entries(this.binaryCache))this.checkCompletion_(e)}async checkCompileCompletionAsync(){let e=[];if(this.gpgpu.parallelCompilationExtension){for(let[,t]of Object.entries(this.binaryCache))e.push(this.checkCompletionAsync_(t));return Promise.all(e)}else{for(let[,t]of Object.entries(this.binaryCache)){let s=new Promise(r=>{try{this.checkCompletion_(t),r(!0)}catch(a){throw a}});e.push(s)}return Promise.all(e)}}async checkCompletionAsync_(e){return this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(e):(await id(),this.checkCompletionAsync_(e))}checkCompletion_(e){if(this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(e.webGLProgram)),this.gpgpu.gl.getShaderParameter(e.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(gk(e.source,this.gpgpu.gl.getShaderInfoLog(e.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let e of Object.values(this.binaryCache)){this.gpgpu.buildVao(e.webGLProgram);let{variablesLocations:t,customUniformLocations:s,infLoc:r,nanLoc:a,outShapeLocation:i,outShapeStridesLocation:o,outTexShapeLocation:l}=wk(this.gpgpu,e.program,e.webGLProgram);e.variablesLocations=t,e.customUniformLocations=s,e.infLoc=r,e.nanLoc=a,e.outShapeLocation=i,e.outShapeStridesLocation=o,e.outTexShapeLocation=l}}createTensorFromGPUData(e,t,s){e.channels=e.channels||"RGBA";let{texture:r,height:a,width:i,channels:o}=e,l=ze().backend;if(!l.gpgpu.gl.isTexture(r))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let u=l.writeTexture(r,t,s,a,i,o);return ze().makeTensorFromDataId(u,t,s,l)}};Lc.nextDataId=0;function A4(n,e){if(e==="float32"||e==="complex64")return n;if(e==="int32"||e==="bool"){let t=e==="int32"?new Int32Array(n.length):new Uint8Array(n.length);for(let s=0;s<t.length;++s)t[s]=Math.round(n[s]);return t}else throw new Error(`Unknown dtype ${e}`)}a1()&&l1("webgl",()=>new Lc,2);var Ix=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`,gs=class{constructor(e,t,s){this.variableNames=["A","B"],this.outputShape=be(t,s),this.enableShapeUniforms=Nt(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${e}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var Mr=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`,Ws=class{constructor(e,t,s,r=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=be(t,s);let a=this.outputShape.length;this.enableShapeUniforms=Nt(a);let i="";if(r)if(a===0||V(this.outputShape)===1)i=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(i=`
          ${_e(a)} coords = getOutputCoords();
        `,a===1)this.enableShapeUniforms?i+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:i+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let o=At("coords",a);this.enableShapeUniforms?i+=`
            bool nextRowOutOfBounds =
              (${o[a-2]} + 1) >= outShape[${a} - 2];
            bool nextColOutOfBounds =
              (${o[a-1]} + 1) >= outShape[${a} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:i+=`
            bool nextRowOutOfBounds =
              (${o[a-2]} + 1) >= ${this.outputShape[a-2]};
            bool nextColOutOfBounds =
              (${o[a-1]} + 1) >= ${this.outputShape[a-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${e}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${i}

        setOutput(result);
      }
    `}};function Qt(n){let{inputs:e,backend:t}=n,{x:s}=e;return t.incRef(s.dataId),{dataId:s.dataId,shape:s.shape,dtype:s.dtype}}var F4={kernelName:Wi,backendName:"webgl",kernelFunc:Qt};function Xs(n){let{inputs:e,backend:t}=n,{real:s,imag:r}=e,a=t.makeTensorInfo(s.shape,"complex64"),i=t.texData.get(a.dataId),o=Qt({inputs:{x:s},backend:t}),l=Qt({inputs:{x:r},backend:t});return i.complexTensorInfos={real:o,imag:l},a}var D4={kernelName:um,backendName:"webgl",kernelFunc:Xs};var Rk="return (a < 0.) ? b * a : a;",Ak=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function _4(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{alpha:a}=s,i=t.makeTensorInfo([],"float32",Vs(a,"float32")),o=z().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Ws(Ak,r.shape,i.shape):new gs(Rk,r.shape,i.shape),l=t.runWebGLProgram(o,[r,i],"float32");return t.disposeIntermediateTensorInfo(i),l}var O4={kernelName:yh,backendName:"webgl",kernelFunc:_4};var Fk="return (a < 0.) ? b * a : a;",Dk=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function M4(n){let{inputs:e,backend:t}=n,{x:s,alpha:r}=e,a=z().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Ws(Dk,s.shape,r.shape):new gs(Fk,s.shape,r.shape);return t.runWebGLProgram(a,[s,r],"float32")}var L4={kernelName:zh,backendName:"webgl",kernelFunc:M4};var Ca="if (isnan(x)) return x;";function $e({opSnippet:n,packedOpSnippet:e,cpuKernelImpl:t,dtype:s}){return({inputs:r,backend:a})=>{let{x:i}=r,o=a,l=s||i.dtype;if(o.shouldExecuteOnCPU([i])&&t!=null){let h=o.texData.get(i.dataId),d=t(h.values,l);return o.makeTensorInfo(i.shape,l,d)}let u=z().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&e!=null,c;return u?c=new Hn(i.shape,e):c=new xn(i.shape,n),o.runWebGLProgram(c,[i],l)}}function kt({opSnippet:n,packedOpSnippet:e,checkOutOfBounds:t=!1,supportsComplex:s=!1,cpuKernelImpl:r,dtype:a}){return({inputs:i,backend:o})=>{let{a:l,b:u}=i,c=o;if(s&&l.dtype==="complex64"){let f=c.texData.get(l.dataId),g=c.texData.get(u.dataId),[b,m]=[[f.complexTensorInfos.real,g.complexTensorInfos.real],[f.complexTensorInfos.imag,g.complexTensorInfos.imag]].map(y=>{let[w,v]=y,I={dataId:w.dataId,dtype:w.dtype,shape:l.shape},S={dataId:v.dataId,dtype:v.dtype,shape:u.shape},C=new gs(n,l.shape,u.shape);return c.runWebGLProgram(C,[I,S],Yt(w.dtype,v.dtype))}),x=Xs({inputs:{real:b,imag:m},backend:c});return c.disposeIntermediateTensorInfo(b),c.disposeIntermediateTensorInfo(m),x}let h=a||Yt(l.dtype,u.dtype);if((l.dtype==="string"||u.dtype==="string"||c.shouldExecuteOnCPU([l,u]))&&r!=null){let f=c.texData.get(l.dataId).values,g=c.texData.get(u.dataId).values,b=l.dtype==="string"?ds(f):f,m=l.dtype==="string"?ds(g):g,[x,y]=r(l.shape,u.shape,b,m,h),w=c.makeTensorInfo(y,h),v=c.texData.get(w.dataId);return v.values=x,w}let d=z().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&e!=null,p;return d?p=new Ws(e,l.shape,u.shape,t):p=new gs(n,l.shape,u.shape),c.runWebGLProgram(p,[l,u],h)}}function mi(n,e=!1){if(n==="linear")return e?y4:f4;if(n==="relu")return e?v4:m4;if(n==="elu")return e?w4:g4;if(n==="relu6")return e?k4:b4;if(n==="prelu")return e?Dk:Fk;if(n==="leakyrelu")return e?Ak:Rk;if(n==="sigmoid")return e?I4:x4;throw new Error(`Activation ${n} has not been implemented for the WebGL backend.`)}var zc=class{constructor(e,t,s,r=!1,a=!1,i=!1,o=null,l=!1,u=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=s,this.enableShapeUniforms=Nt(this.outputShape.length);let c=r?e[1]:e[2],h=Math.ceil(c/2),d=r?"i * 2, rc.y":"rc.y, i * 2",p=a?"rc.z, i * 2":"i * 2, rc.z",f=r?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],g=a?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],b="",m="";o&&(l?b=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:u?b=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:b=`vec4 activation(vec4 x) {
          ${o}
        }`,m="result = activation(result);");let x=i?"result += getBiasAtOutCoords();":"";i&&this.variableNames.push("bias"),l&&this.variableNames.push("preluActivationWeights"),u&&this.variableNames.push("leakyreluAlpha");let y="rc.x",w="rc.x";e[0]<t[0]?y=`imod(rc.x, ${e[0]})`:t[0]<e[0]&&(w=`imod(rc.x, ${t[0]})`),this.userCode=`
      ${b}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${h}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${y};
        int batchB = ${w};
        for (int i = 0; i < ${h}; i++) {
          vec4 a = getMatrixA(batchA, ${d});
          vec4 b = getMatrixB(batchB, ${p});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${f[0]} * ${g[0]});
          result += (${f[1]} * ${g[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${x}

        ${m}

        setOutput(result);
      }
    `}};var q0={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},Pc=class{constructor(e,t,s){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=be(t,s),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${e}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var X0="return a * b;";function Sx(n){let{inputs:e,backend:t}=n,{a:s,b:r}=e,a=Yt(s.dtype,r.dtype);if(s.dtype==="complex64"){let o=t.texData.get(s.dataId),l=t.texData.get(r.dataId),u=new Pc(q0.REAL,s.shape,r.shape),c=new Pc(q0.IMAG,s.shape,r.shape),h=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:s.shape},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:s.shape},{dataId:l.complexTensorInfos.real.dataId,dtype:l.complexTensorInfos.real.dtype,shape:r.shape},{dataId:l.complexTensorInfos.imag.dataId,dtype:l.complexTensorInfos.imag.dtype,shape:r.shape}],d=t.runWebGLProgram(u,h,"float32"),p=t.runWebGLProgram(c,h,"float32"),f=Xs({inputs:{real:d,imag:p},backend:t});return t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(p),f}if(t.shouldExecuteOnCPU([s,r])){let o=t.texData.get(s.dataId),l=t.texData.get(r.dataId),[u,c]=PB(s.shape,r.shape,o.values,l.values,a),h=t.makeTensorInfo(c,a),d=t.texData.get(h.dataId);return d.values=u,h}let i;return z().getBool("WEBGL_PACK_BINARY_OPERATIONS")?i=new Ws(X0,s.shape,r.shape):i=new gs(X0,s.shape,r.shape),t.runWebGLProgram(i,[s,r],a)}var z4={kernelName:Yi,backendName:"webgl",kernelFunc:Sx};function P4(n,e,t){let s=[da(n.shape),...pa(n.shape)],r={dtype:n.dtype,shape:s,dataId:n.dataId},a=[da(e),...pa(e)],i=new Mc(a,s),o=!0,l=[s],u=t.runWebGLProgram(i,[r],n.dtype,l,o);return{dataId:u.dataId,shape:e,dtype:u.dtype}}function ee(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{shape:a}=s,i=t,o=V(r.shape),l=my(a,o),u=V(l);k(o===u,()=>`The new shape (${l}) has ${u} elements and the old shape (${r.shape}) has ${o} elements. The new shape and old shape must have the same number of elements.`);let c=i.texData.get(r.dataId);return c.isPacked&&!_c(r.shape,l)&&!(c.texture!==null&&_c(c.shape,l))?P4(r,l,i):(i.incRef(r.dataId),{dataId:r.dataId,shape:l,dtype:r.dtype})}var B4={kernelName:Bh,backendName:"webgl",kernelFunc:ee};var Bc=class{constructor(e,t){this.variableNames=["x"];let{windowSize:s,batchSize:r,inSize:a,outSize:i}=e;this.outputShape=[r,i];let o=Math.floor(s/4)*4,l=s%4,u="sumValue += dot(values, ones);";if(t!=null){let h=1/t;u=`sumValue += dot(values * ${Zr(h)?h.toPrecision(2):h}, ones);`}let c="";a%s>0&&(c=`
        if (inIdx < 0 || inIdx >= ${a}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${c}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${s};

        float sumValue = 0.0;

        for (int i = 0; i < ${o}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${u}
        }

        int inIdx = inOffset + ${o};
        if (${l===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${u}
        } else if (${l===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${u}
        } else if (${l===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${u}
        }
        setOutput(sumValue);
      }
    `}};var Nf=class{constructor(e,t){this.variableNames=["x"];let{windowSize:s,batchSize:r,inSize:a,outSize:i}=e;this.outputShape=[r,i];let o="0.0",l="";t==="prod"?o="1.0":t==="min"?(o="1.0 / 1e-20",l="min"):t==="max"&&(o="-1.0 / 1e-20",l="max");let u=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="sum"?u="sumValue":t==="prod"?u="prodValue":t==="all"?u="allValue":t==="any"&&(u="anyValue");let c=Math.floor(s/4)*4,h=s%4,d=`
      if (${t==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${t==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${l}(values, minMaxValue);
        if (${t==="min"} || ${t==="max"}) {
          minMaxValue = ${l}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,p="vec4";t==="all"?(o="1.0",d=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,p="bvec4"):t==="any"&&(o="0.0",d=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,p="bvec4");let f="";a%s>0&&(f=`
        if (inIdx < 0 || inIdx >= ${a}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${o};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${s};

        vec4 minMaxValue = vec4(${o});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          ${p} values = ${p}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${d}
        }

        int inIdx = inOffset + ${c};
        if (${h===1}) {
          ${p} values = ${p}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${d}
        } else if (${h===2}) {
          ${p} values = ${p}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${d}
        } else if (${h===3}) {
          ${p} values = ${p}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${d}
        }
        setOutput(${u});
      }
    `}};function W4(n){let e=[];for(;e.length===0||e[e.length-1].outSize!==1;){let t=e.length?e[e.length-1].outSize:n[1],s=od(t);e.push({inSize:t,windowSize:s,outSize:Math.ceil(t/s)})}return e}function Lr(n,e,t,s){let r=W4(n.shape),a=n;for(let i=0;i<r.length;i++){let{inSize:o,windowSize:l,outSize:u}=r[i],c,h;t==="mean"?c=i===0?new Bc({windowSize:l,inSize:o,batchSize:n.shape[0],outSize:u},o):new Bc({windowSize:l,inSize:o,batchSize:n.shape[0],outSize:u}):c=new Nf({windowSize:l,inSize:o,batchSize:n.shape[0],outSize:u},t),h=a,a=s.runWebGLProgram(c,[a],e),h.dataId!==n.dataId&&s.disposeIntermediateTensorInfo(h)}return a}var Tf=class{constructor(e,t){this.variableNames=["A"];let s=new Array(e.length);for(let i=0;i<s.length;i++)s[i]=e[t[i]];this.outputShape=s,this.rank=s.length;let r=_e(this.rank),a=U4(t);this.userCode=`
    void main() {
      ${r} resRC = getOutputCoords();
      setOutput(getA(${a}));
    }
    `}};function U4(n){let e=n.length;if(e>6)throw Error(`Transpose for rank ${e} is not yet supported`);let t=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],s=new Array(e);for(let r=0;r<n.length;r++)s[n[r]]=t[r];return s.join()}var Ef=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let s=new Array(e.length);for(let c=0;c<s.length;c++)s[c]=e[t[c]];if(this.outputShape=s,this.rank=s.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let r=_e(this.rank),a=Ek("rc",this.rank),i=new Array(this.rank);for(let c=0;c<t.length;c++)i[t[c]]=a[c];let o=`vec2(${i.slice(-2).join()})`,l=`++${a[this.rank-1]} < ${s[this.rank-1]}`,u=`getChannel(getA(${i.join()}), ${o})`;this.userCode=`
    void main() {
      ${r} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${u};
      if(${l}) {
        result[1] = ${u};
      }
      --${a[this.rank-1]};
      if(++${a[this.rank-2]} < ${s[this.rank-2]}) {
        result[2] = ${u};
        if(${l}) {
          result[3] = ${u};
        }
      }
      setOutput(result);
    }
    `}};function xd(n,e,t){let s=z().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Ef(n.shape,e):new Tf(n.shape,e);return t.runWebGLProgram(s,[n],n.dtype)}function V4(n,e,t,s){let r=e,a=n.shape.length,i=ke(r,n.shape),o=i,l=Qe(o,a),u=l!=null,c=n;u&&(c=xd(n,l,s),o=rt(o.length,a)),vt("sum",o,a);let[h,d]=xt(c.shape,o),p=h;t&&(p=lt(h,i));let f=V(d),g=V(n.shape)/f,b=ee({inputs:{x:c},attrs:{shape:[g,f]},backend:s}),m=Gm(n.dtype),x=Lr(b,m,"sum",s),y=ee({inputs:{x},attrs:{shape:p},backend:s});return s.disposeIntermediateTensorInfo(b),s.disposeIntermediateTensorInfo(x),u&&s.disposeIntermediateTensorInfo(c),y}function yd(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,keepDims:i}=s;return V4(r,a,i,t)}var G4={kernelName:jh,backendName:"webgl",kernelFunc:yd};function Ot(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{perm:a}=s,i=t,o=r.shape.length,l=new Array(o);for(let c=0;c<l.length;c++)l[c]=r.shape[a[c]];let u;if(i.shouldExecuteOnCPU([r])){let c=i.texData.get(r.dataId).values,h=kx(c,r.shape,r.dtype,a,l);u=i.makeTensorInfo(l,r.dtype);let d=i.texData.get(u.dataId);d.values=h}else u=xd(r,a,i);return u}var H4={kernelName:Kr,backendName:"webgl",kernelFunc:Ot};var _k=1e3;function Wc({a:n,b:e,transposeA:t,transposeB:s,backend:r,bias:a=null,preluActivationWeights:i=null,leakyreluAlpha:o=0,activation:l=null}){let u=n.shape.length,c=e.shape.length,h=t?n.shape[u-2]:n.shape[u-1],d=s?e.shape[c-1]:e.shape[c-2],p=t?n.shape[u-1]:n.shape[u-2],f=s?e.shape[c-2]:e.shape[c-1],g=n.shape.slice(0,-2),b=e.shape.slice(0,-2),m=V(g),x=V(b),y=be(n.shape.slice(0,-2),e.shape.slice(0,-2)).concat([p,f]);k(h===d,()=>`Error in matMul: inner shapes (${h}) and (${d}) of Tensors with shapes ${n.shape} and ${e.shape} and transposeA=${t} and transposeB=${s} must match.`);let w=t?[m,h,p]:[m,p,h],v=s?[x,f,d]:[x,d,f],I=ee({inputs:{x:n},backend:r,attrs:{shape:w}}),S=ee({inputs:{x:e},backend:r,attrs:{shape:v}}),C=[I,S],$=Math.max(m,x),T=t?I.shape[1]:I.shape[2],O=a!=null,M=i!=null,L=l==="leakyrelu",B=l!=null?mi(l,!0):null,P=O||M||L||B!=null,U;if((p===1||f===1)&&T>_k&&P===!1){let G=I,j=S;t&&(G=Ot({inputs:{x:I},backend:r,attrs:{perm:[0,2,1]}}),C.push(G)),s&&(j=Ot({inputs:{x:S},backend:r,attrs:{perm:[0,2,1]}}),C.push(j));let Y=f!==1,q=f===1,Z=G;Y&&(Z=ee({inputs:{x:G},backend:r,attrs:{shape:[$,T,1]}}),C.push(Z));let Q=f===1?2:1,J=j;q&&(J=ee({inputs:{x:j},backend:r,attrs:{shape:[$,1,T]}}),C.push(J));let ne=Sx({inputs:{a:Z,b:J},backend:r});U=yd({inputs:{x:ne},backend:r,attrs:{axis:Q,keepDims:!0}}),C.push(ne)}else{let G=Yt(n.dtype,e.dtype),j=new zc(w,v,[$,p,f],t,s,O,B,M,L),Y=[I,S];if(a!=null&&Y.push(a),M&&Y.push(i),L){let q=r.makeTensorInfo([],"float32",Vs(o,"float32"));Y.push(q),C.push(q)}U=r.runWebGLProgram(j,Y,G)}let H=ee({inputs:{x:U},backend:r,attrs:{shape:y}});C.push(U);for(let G of C)r.disposeIntermediateTensorInfo(G);return H}function j4(n){let{inputs:e,backend:t,attrs:s}=n,{a:r,b:a,bias:i,preluActivationWeights:o}=e,{transposeA:l,transposeB:u,activation:c,leakyreluAlpha:h}=s;return Wc({a:r,b:a,transposeA:l,transposeB:u,backend:t,bias:i,preluActivationWeights:o,leakyreluAlpha:h,activation:c})}var K4={kernelName:ol,backendName:"webgl",kernelFunc:j4};var Y0="return abs(x);";function q4(n){let{inputs:e,backend:t}=n,{x:s}=e;if(t.shouldExecuteOnCPU([s])&&s.dtype!=="complex64"){let a=t.texData.get(s.dataId),i=Nk(a.values);return t.makeTensorInfo(s.shape,s.dtype,i)}let r;return z().getBool("WEBGL_PACK_UNARY_OPERATIONS")?r=new Hn(s.shape,Y0):r=new xn(s.shape,Y0),t.runWebGLProgram(r,[s],s.dtype)}var X4={kernelName:Jc,backendName:"webgl",kernelFunc:q4};var Y4=kn+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,Z4=$e({opSnippet:Y4}),Q4={kernelName:vi,backendName:"webgl",kernelFunc:Z4};var J4=kn+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,eW=$e({opSnippet:J4}),tW={kernelName:ki,backendName:"webgl",kernelFunc:eW};var Z0="return a + b;",nW=kt({opSnippet:Z0,packedOpSnippet:Z0,supportsComplex:!0,cpuKernelImpl:xB}),sW={kernelName:ma,backendName:"webgl",kernelFunc:nW};var Rf=class{constructor(e,t){this.outputShape=[],this.outputShape=e,this.variableNames=t.map((a,i)=>`T${i}`);let s=[];this.variableNames.forEach(a=>{s.push(`float v${a} = get${a}AtOutCoords();`)});let r=this.variableNames.map(a=>`v${a}`).join(" + ");this.userCode=`
      void main() {
        ${s.join(`
        `)}

        float result = ${r};
        setOutput(result);
      }
    `}};var Af=class{constructor(e,t){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.variableNames=t.map((a,i)=>`T${i}`);let s=[];this.variableNames.forEach(a=>{s.push(`vec4 v${a} = get${a}AtOutCoords();`)});let r=this.variableNames.map(a=>`v${a}`).join(" + ");this.userCode=`
      void main() {
        ${s.join(`
        `)}

        vec4 result = ${r};
        setOutput(result);
      }
    `}};function rl(n){let{inputs:e,backend:t}=n,s=e;if(s.length===1)return Qt({inputs:{x:s[0]},backend:t});if(s.length>z().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let o=Math.floor(s.length/2),l=rl({inputs:s.slice(0,o),backend:t}),u=rl({inputs:s.slice(o),backend:t});return rl({inputs:[l,u],backend:t})}let r=s.map(o=>o.dtype).reduce((o,l)=>Yt(o,l)),a=s.map(o=>o.shape),i=z().getBool("WEBGL_PACK")?new Af(s[0].shape,a):new Rf(s[0].shape,a);return t.runWebGLProgram(i,s,r)}var rW={kernelName:nm,backendName:"webgl",kernelFunc:rl};function aW(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,keepDims:i}=s,o=r.shape.length,l=ke(a,r.shape),u=l,c=Qe(u,o),h=r;c!=null&&(h=Ot({inputs:{x:r},backend:t,attrs:{perm:c}}),u=rt(u.length,o)),vt("all",u,o);let[d,p]=xt(h.shape,u),f=V(p),g=ee({inputs:{x:h},backend:t,attrs:{shape:[-1,f]}}),b=Lr(g,g.dtype,"all",t),m;if(i){let x=lt(d,l);m=ee({inputs:{x:b},backend:t,attrs:{shape:x}})}else m=ee({inputs:{x:b},backend:t,attrs:{shape:d}});return t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(b),c!=null&&t.disposeIntermediateTensorInfo(h),m}var iW={kernelName:sm,backendName:"webgl",kernelFunc:aW};function oW(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,keepDims:i}=s,o=r.shape.length,l=ke(a,r.shape),u=l,c=Qe(u,o),h=r;c!=null&&(h=Ot({inputs:{x:r},backend:t,attrs:{perm:c}}),u=rt(u.length,o)),vt("any",u,o);let[d,p]=xt(h.shape,u),f=V(p),g=ee({inputs:{x:h},backend:t,attrs:{shape:[-1,f]}}),b=Lr(g,g.dtype,"any",t),m;if(i){let x=lt(d,l);m=ee({inputs:{x:b},backend:t,attrs:{shape:x}})}else m=ee({inputs:{x:b},backend:t,attrs:{shape:d}});return t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(b),c!=null&&t.disposeIntermediateTensorInfo(h),m}var lW={kernelName:rm,backendName:"webgl",kernelFunc:oW};var Ff=class{constructor(e,t,s){this.variableNames=["A"];let{windowSize:r,batchSize:a,outSize:i}=e;s||this.variableNames.push("bestIndicesA"),this.outputShape=[a,i];let o=t==="max"?">":"<",l=s?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${r};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${r}; i++) {
          int inIdx = ${l};
          float candidate = getA(batch, inIdx);
          if (candidate ${o} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var Df=class{constructor(e,t,s,r){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,k(e.length>2,()=>`Packed arg${s.charAt(0).toUpperCase()+s.slice(1)} supports only inputs with rank above 2.`);let a=e[e.length-1],i=Math.ceil(a/t);this.outputShape=e.slice(0,-1),i>1&&this.outputShape.push(i),r||this.variableNames.push("bestIndicesA");let o=this.outputShape,l=o.length,u=_e(l),c=At("coords",l),h,d;if(i===1){d=l+1;let C=_e(d);h=`
        ${C} sourceLocR = ${C}(${c.join()}, 0);
        ++${c[l-1]};
        ${C} sourceLocG = ${C}(${c.join()}, 0);
        ++${c[l-2]};
        ${C} sourceLocA = ${C}(${c.join()}, 0);
        --${c[l-1]};
        ${C} sourceLocB = ${C}(${c.join()}, 0);
        --${c[l-2]};`}else d=l,h=`
        ${u} sourceLocR = coords;
        ++${c[l-1]};
        ${u} sourceLocG = coords;
        ++${c[l-2]};
        ${u} sourceLocA = coords;
        --${c[l-1]};
        ${u} sourceLocB = coords;
        --${c[l-2]};`;let p=["x","y","z","w","u","v"].slice(0,d),f="."+p[d-1],g=p.map(C=>"int "+C),b=At("sourceLocR",d-1).concat("inIdx.r"),m=At("sourceLocG",d-1).concat("inIdx.g"),x=At("sourceLocB",d-1).concat("inIdx.b"),y=At("sourceLocA",d-1).concat("inIdx.a"),w=s==="max"?"greaterThan":"lessThan",v=r?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${b.join()}),
                             getBestIndicesAChannel(${m.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${y.join()})));`,I=`vec4(
            getAChannel(${b.join()}),
            hasNextCol ? getAChannel(${m.join()}) : 0.,
            hasNextRow ? getAChannel(${x.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${y.join()}) : 0.)`,S=r?"":`
      float getBestIndicesAChannel(${g.join()}) {
        return getChannel(getBestIndicesA(${p.join()}),
                                          vec2(${p.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${g.join()}) {
        return getChannel(getA(${p.join()}),
                               vec2(${p.slice(-2).join()}));
      }
      ${S}
      void main() {
        ${u} coords = getOutputCoords();
        bool hasNextCol = ${c[l-1]} < ${o[l-1]-1};
        bool hasNextRow = ${c[l-2]} < ${o[l-2]-1};
        ${h}
        ivec4 srcIdx = ivec4(sourceLocR${f}, sourceLocG${f},
          sourceLocB${f}, sourceLocA${f}) * ${t};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${I};

        for (int i = 0; i < ${t}; i++) {
          inIdx = srcIdx;
          ${v}
          vec4 candidate = ${I};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${w}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function Ok(n,e,t,s=null){let r=e.shape[0],a=e.shape[1];s!=null&&(r=s.shape[0],a=s.shape[1]);let i=od(a),o={windowSize:i,inSize:a,batchSize:r,outSize:Math.ceil(a/i)},l=new Ff(o,t,s==null),u=[e];s!=null&&u.push(s);let c=n.runWebGLProgram(l,u,"int32");if(c.shape[1]===1)return c;let h=Ok(n,e,t,c);return n.disposeIntermediateTensorInfo(c),h}function Mk(n,e,t,s=null){let r=s!=null?s.shape:e.shape,a=r[r.length-1],i=od(a),o=new Df(r,i,t,s==null),l=s==null?[e]:[e,s],u=n.runWebGLProgram(o,l,"int32");if(u.shape.length===e.shape.length){let c=Mk(n,e,t,u);return n.disposeIntermediateTensorInfo(u),c}return u}function Lk(n,e,t,s){let r=[t];if(vt("arg"+s.charAt(0).toUpperCase()+s.slice(1),r,e.shape.length),!z().getBool("WEBGL_PACK_REDUCE")||e.shape.length<=2){let a=[],i=n.texData.get(e.dataId),o=i!==null&&i.isPacked,l=e;o&&(l=n.unpackTensor(e),a.push(l));let[u,c]=xt(l.shape,r),h=V(c),d=ee({inputs:{x:l},backend:n,attrs:{shape:[-1,h]}});a.push(d);let p=Ok(n,d,s);a.push(p);let f=ee({inputs:{x:p},backend:n,attrs:{shape:u}});return a.forEach(g=>n.disposeIntermediateTensorInfo(g)),f}return Mk(n,e,s)}function uW(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a}=s,i=ke(a,r.shape),o=Qe(i,r.shape.length),l=r,u=[];o!=null&&(l=Ot({inputs:{x:r},backend:t,attrs:{perm:o}}),u.push(l),i=rt(i.length,l.shape.length)),vt("argMax",[i[0]],l.shape.length);let c=Lk(t,l,i[0],"max");return u.forEach(h=>t.disposeIntermediateTensorInfo(h)),c}var cW={kernelName:eh,backendName:"webgl",kernelFunc:uW};function hW(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a}=s,i=ke(a,r.shape),o=Qe(i,r.shape.length),l=r,u=[];o!=null&&(l=Ot({inputs:{x:r},backend:t,attrs:{perm:o}}),u.push(l),i=rt(i.length,l.shape.length)),vt("argMin",[i[0]],l.shape.length);let c=Lk(t,l,i[0],"min");return u.forEach(h=>t.disposeIntermediateTensorInfo(h)),c}var dW={kernelName:th,backendName:"webgl",kernelFunc:hW};var pW=kn+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,fW=$e({opSnippet:pW}),gW={kernelName:Ii,backendName:"webgl",kernelFunc:fW};var mW=kn+"return log(x + sqrt(x * x + 1.0));",bW=$e({opSnippet:mW}),xW={kernelName:Si,backendName:"webgl",kernelFunc:bW};var yW=kn+`
  return atan(x);
`,wW=$e({opSnippet:yW}),vW={kernelName:Ci,backendName:"webgl",kernelFunc:wW};var kW=Ix+`
  return atan(a, b);
`,IW=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Mr+`
  return result;
`,SW=kt({opSnippet:kW,packedOpSnippet:IW}),CW={kernelName:Ni,backendName:"webgl",kernelFunc:SW};var $W=kn+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,NW=$e({opSnippet:$W}),TW={kernelName:$i,backendName:"webgl",kernelFunc:NW};var Sr=class{constructor(e,t,s,r=!1,a=!1){if(this.variableNames=["x"],t==="avg"&&s)throw new Error("Cannot compute positions for average pool.");let i=e.filterWidth,o=e.strideHeight,l=e.strideWidth,u=e.dilationHeight,c=e.dilationWidth,h=e.effectiveFilterHeight,d=e.effectiveFilterWidth,p=e.padInfo.top,f=e.padInfo.left;this.outputShape=e.outShape;let g=t==="avg",b=`((batch  * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + d`,m=`(xR * ${e.inWidth} + xC) * ${e.inChannels} + d`,x="0.0";if(g||(x="-1.0 / 1e-20"),s){this.userCode=`
        const ivec2 strides = ivec2(${o}, ${l});
        const ivec2 pads = ivec2(${p}, ${f});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${h};
              wR += ${u}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${d};
                wC += ${c}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${r?a?b:m:`wR * ${d} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let y="max",w=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="avg"&&(w="avgValue / max(count, 1.0)");let v=Math.floor(i/4)*4,I=i%4,S=`
      if (${g}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${y}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${o}, ${l});
      const ivec2 pads = ivec2(${p}, ${f});
      const float initializationValue = ${x};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${x});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${h};
            wR += ${u}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${v}; wC += 4) {
            int xC = xCCorner + wC * ${c};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              getValue(batch, xR, xC + 3 * ${c}, d)
            );

            ${S}
          }

          int xC = xCCorner + ${v};
          if (${I===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${S}
          } else if (${I===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              initializationValue,
              initializationValue
            );

            ${S}
          } else if (${I===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              initializationValue
            );

            ${S}
          }
        }
        setOutput(${w});
      }
    `}},bi=class{constructor(e,t,s,r=!1,a=!1){if(this.variableNames=["x"],t==="avg"&&s)throw new Error("Cannot compute positions for average pool.");let i=e.filterWidth,o=e.strideDepth,l=e.strideHeight,u=e.strideWidth,c=e.dilationDepth,h=e.dilationHeight,d=e.dilationWidth,p=e.effectiveFilterDepth,f=e.effectiveFilterHeight,g=e.effectiveFilterWidth,b=e.padInfo.front,m=e.padInfo.top,x=e.padInfo.left;this.outputShape=e.outShape;let y=t==="avg",w="0.0";if(y||(w="-1.0 / 1e-20"),s){this.userCode=`
        const ivec3 strides =
            ivec3(${o}, ${l}, ${u});
        const ivec3 pads = ivec3(${b}, ${m}, ${x});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${p};
              wD += ${c}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${e.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${f};
                wR += ${h}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${g};
                  wC += ${d}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${r?a?`(((batch * ${e.inDepth} + xD) * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`((xD * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`wD * ${f} * ${g} +
                      wR * ${g} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let v="max",I=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="avg"&&(I="avgValue / max(count, 1.0)");let S=Math.floor(i/4)*4,C=i%4,$=`
      if (${y}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${v}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${o}, ${l}, ${u});
      const ivec3 pads = ivec3(${b}, ${m}, ${x});
      const float initializationValue = ${w};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${w});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${p};
            wD += ${c}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${f};
            wR += ${h}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${S}; wC += 4) {
              int xC = xCCorner + wC * ${d};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${d}, ch),
                getValue(batch, xD, xR, xC + 2 * ${d}, ch),
                getValue(batch, xD, xR, xC + 3 * ${d}, ch)
              );

              ${$}
            }

            int xC = xCCorner + ${S};
            if (${C===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${$}
            } else if (${C===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${d}, ch),
                initializationValue,
                initializationValue
              );

              ${$}
            } else if (${C===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${d}, ch),
                getValue(batch, xD, xR, xC + 2 * ${d}, ch),
                initializationValue
              );

              ${$}
            }
          }
        }
        setOutput(${I});
      }
    `}};function EW(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e;_o(r,"avgPool");let{filterSize:a,strides:i,pad:o,dimRoundingMode:l}=s,u=1;k($t(i,u),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${u}'`);let c=vn(r.shape,a,i,u,o,l);if(c.filterWidth===1&&c.filterHeight===1&&Ae(c.inShape,c.outShape))return Qt({inputs:{x:r},backend:t});let h=new Sr(c,"avg",!1);return t.runWebGLProgram(h,[r],"float32")}var RW={kernelName:nh,backendName:"webgl",kernelFunc:EW};function AW(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{filterSize:a,strides:i,pad:o,dimRoundingMode:l,dataFormat:u}=s,c=[1,1,1],h=bs(r.shape,a,i,c,o,l,u),d=new bi(h,"avg",!1);return t.runWebGLProgram(d,[r],"float32")}var FW={kernelName:sh,backendName:"webgl",kernelFunc:AW};var _f=class{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;let t=e.filterHeight,s=e.filterWidth,r=e.strideHeight,a=e.strideWidth,i=e.dilationHeight,o=e.dilationWidth,l=e.effectiveFilterHeight,u=e.effectiveFilterWidth,c=l-1-e.padInfo.top,h=u-1-e.padInfo.left,d=1/(t*s);this.userCode=`
      const ivec2 pads = ivec2(${c}, ${h});
      const float avgMultiplier = float(${d});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${l};
            wR += ${i}) {
          float dyR = float(dyRCorner + wR) / ${r}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${u};
            wC+= ${o}) {
            float dyC = float(dyCCorner + wC) / ${a}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},Of=class{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;let t=e.filterDepth,s=e.filterHeight,r=e.filterWidth,a=e.strideDepth,i=e.strideHeight,o=e.strideWidth,l=e.dilationDepth,u=e.dilationHeight,c=e.dilationWidth,h=e.effectiveFilterDepth,d=e.effectiveFilterHeight,p=e.effectiveFilterWidth,f=h-1-e.padInfo.front,g=d-1-e.padInfo.top,b=p-1-e.padInfo.left,m=1/(t*s*r);this.userCode=`
      const ivec3 pads = ivec3(${f}, ${g}, ${b});
      const float avgMultiplier = float(${m});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${h};
            wD += ${l}) {
          float dyD = float(dyDCorner + wD) / ${a}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${d};
              wR += ${u}) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${p};
                wC += ${c}) {
              float dyC = float(dyCCorner + wC) / ${o}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function DW(n){let{inputs:e,backend:t,attrs:s}=n,{dy:r,input:a}=e,i=a,{filterSize:o,strides:l,pad:u,dimRoundingMode:c}=s,h=[1,1,1],d=bs(i.shape,o,l,h,u,c),p=new Of(d);return t.runWebGLProgram(p,[r],i.dtype)}var _W={kernelName:im,backendName:"webgl",kernelFunc:DW};function OW(n){let{inputs:e,backend:t,attrs:s}=n,{dy:r,input:a}=e,i=a;_o([r,a],"avgPoolGrad");let{filterSize:o,strides:l,pad:u}=s,c=vn(i.shape,o,l,1,u),h=new _f(c);return t.runWebGLProgram(h,[r],i.dtype)}var MW={kernelName:am,backendName:"webgl",kernelFunc:OW};function LW(n){let{inputs:e,backend:t,attrs:s}=n,{a:r,b:a}=e,{transposeA:i,transposeB:o}=s;return Wc({a:r,b:a,transposeA:i,transposeB:o,backend:t})}var zW={kernelName:rh,backendName:"webgl",kernelFunc:LW};var Mf=class{constructor(e,t,s,r,a,i){this.outputShape=[],this.variableNames=["x","mean","variance"],be(e,t),be(e,s);let o="0.0";r!=null&&(be(e,r),this.variableNames.push("offset"),o="getOffsetAtOutCoords()");let l="1.0";a!=null&&(be(e,a),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${o};
        float scale = ${l};
        float inv = scale * inversesqrt(variance + float(${i}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var Lf=class{constructor(e,t,s,r,a,i){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],be(e,t),be(e,s);let o="vec4(0.0)";r!=null&&(be(e,r),this.variableNames.push("offset"),o="getOffsetAtOutCoords()");let l="vec4(1.0)";a!=null&&(be(e,a),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        vec4 offset = ${o};
        vec4 scale = ${l};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${i}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var PW=({inputs:n,backend:e,attrs:t})=>{let{x:s,mean:r,variance:a,offset:i,scale:o}=n;k(r.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),k(i==null||r.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),k(o==null||r.shape.length===o.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:l}=t;l==null&&(l=.001);let u=[s,r,a],c=null;i!=null&&(c=i.shape,u.push(i));let h=null;o!=null&&(h=o.shape,u.push(o));let d=z().getBool("WEBGL_PACK_NORMALIZATION")?new Lf(s.shape,r.shape,a.shape,c,h,l):new Mf(s.shape,r.shape,a.shape,c,h,l);return e.runWebGLProgram(d,u,u[0].dtype)},BW={kernelName:mh,backendName:"webgl",kernelFunc:PW};var zf=class{constructor(e){this.variableNames=["source"],this.outputShape=e,this.rank=e.length;let t=_e(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let s=WW(this.rank),r,a=e.map((i,o)=>`sourceLoc.${Pf[o]} = start[${o}] + coords.${Pf[o]};`);r=`
        ${t} sourceLoc;
        ${t} coords = getOutputCoords();
        ${a.join(`
`)}
      `,this.userCode=`
      void main() {
        ${r}
        setOutput(getSource(${s}));
      }
    `}},Pf=["x","y","z","w","u","v"];function WW(n){if(n===1)return"sourceLoc";if(n<=6)return Pf.slice(0,n).map(e=>"sourceLoc."+e).join(",");throw Error(`Slicing for rank ${n} is not yet supported`)}var Bf=class{constructor(e){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let t=_e(this.rank),s=At("coords",this.rank),r=At("sourceLoc",this.rank),a=this.rank===1?"sourceLoc":`vec2(${r.slice(-2).join()})`,i=`getChannel(getSource(${r.join()}), ${a})`,o=`
      result.x = ${i};
      if (++${s[this.rank-1]} < ${e[this.rank-1]}) {
        ++${r[this.rank-1]};
        result.y = ${i};
        --${r[this.rank-1]};
      }
    `,l=this.rank===1?"":`
      --${s[this.rank-1]};
      if (++${s[this.rank-2]} < ${e[this.rank-2]}) {
        ++${r[this.rank-2]};
        result.z = ${i};
        if (++${s[this.rank-1]} < ${e[this.rank-1]}) {
          ++${r[this.rank-1]};
          result.w = ${i};
        }
      }
    `,u=this.rank<=4?`sourceLoc = coords +
            ${t}(${e.map((c,h)=>`start[${h}]`).join()});`:e.map((c,h)=>`${r[h]} = ${s[h]} + start[${h}];`).join(`
`);this.userCode=`
      void main() {
        ${t} coords = getOutputCoords();
        ${t} sourceLoc;
        ${u}
        vec4 result = vec4(0.);
        ${o}
        ${l}
        setOutput(result);
      }
    `}};function UW(n,e,t,s){let r=s.texData.get(n.dataId),a=s.makeTensorInfo(t,n.dtype),i=s.texData.get(a.dataId);Object.assign(i,r),i.refCount=1,i.shape=t,i.dtype=n.dtype;let o=Db(e,le(n.shape));r.slice&&(o+=r.slice.flatOffset),i.slice={flatOffset:o,origDataId:r.slice&&r.slice.origDataId||n.dataId};let l=s.dataRefCount.get(i.slice.origDataId)||1;return s.dataRefCount.set(i.slice.origDataId,l+1),a}function $a(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{begin:a,size:i}=s,[o,l]=ad(r,a,i);if(Rb(r,o,l),V(l)===0)return t.makeTensorInfo(l,r.dtype,[]);if(t.shouldExecuteOnCPU([r])||r.dtype==="string"){let h=t.texData.get(r.dataId),d=YB(h.values,o,l,r.shape,r.dtype);return t.makeTensorInfo(l,r.dtype,d)}let{isPacked:u}=t.texData.get(r.dataId),c=Fb(r.shape,o,l);if(u||!c){let h=z().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Bf(l):new zf(l),d=[o];return t.runWebGLProgram(h,[r],r.dtype,d)}return t.uploadToGPU(r.dataId),UW(r,o,l,t)}var VW={kernelName:Hh,backendName:"webgl",kernelFunc:$a};var GW=n=>{let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{blockShape:a,crops:i}=s;k(r.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let o=a.reduce((x,y)=>x*y),l=Co(r.shape,a,o),u=$o(l.length,a.length),c=No(r.shape,a,o),h=zb(i,a.length),d=Pb(c,i,a.length),p=[],f=ee({inputs:{x:r},backend:t,attrs:{shape:l}}),g=Ot({inputs:{x:f},backend:t,attrs:{perm:u}}),b=ee({inputs:{x:g},backend:t,attrs:{shape:c}}),m=$a({inputs:{x:b},backend:t,attrs:{begin:h,size:d}});return p.push(f),p.push(g),p.push(b),p.forEach(x=>t.disposeIntermediateTensorInfo(x)),m},HW={kernelName:ah,backendName:"webgl",kernelFunc:GW};function jW(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,weights:a}=e,{size:i}=s,o=t.readSync(r.dataId),l=t.readSync(a.dataId),u=$k(o,l,a.dtype,a.shape,i);return t.makeTensorInfo([i],a.dtype,u)}var KW={kernelName:om,backendName:"webgl",kernelFunc:jW};var qW=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,XW=`
  return float(int(a.r) & int(b.r));
`;function YW(n){let{inputs:e,backend:t}=n,{a:s,b:r}=e,a=z().getBool("WEBGL_PACK_BINARY_OPERATIONS"),i=z().getNumber("WEBGL_VERSION");if(t.shouldExecuteOnCPU([s,r])||i===1){let l=t.texData.get(s.dataId).values,u=t.texData.get(r.dataId).values,[c,h]=wB(s.shape,r.shape,l,u,s.dtype),d=t.makeTensorInfo(h,s.dtype),p=t.texData.get(d.dataId);return p.values=c,d}let o;return a?o=new Ws(qW,s.shape,r.shape,!1):o=new gs(XW,s.shape,r.shape),t.runWebGLProgram(o,[s,r],s.dtype)}var ZW={kernelName:lm,backendName:"webgl",kernelFunc:YW};function QW(n){let{inputs:e,backend:t}=n,{s0:s,s1:r}=e,a=t.readSync(s.dataId),i=t.readSync(r.dataId),o=be(Array.from(a),Array.from(i));return t.makeTensorInfo([o.length],"int32",Int32Array.from(o))}var JW={kernelName:ky,backendName:"webgl",kernelFunc:QW};var eU="return float(a != b);",zk=kt({opSnippet:eU,cpuKernelImpl:WB,dtype:"bool"}),tU={kernelName:Dh,backendName:"webgl",kernelFunc:zk};function Mo(n){let{inputs:e,backend:t}=n,{input:s}=e,r=t.texData.get(s.dataId);return Qt({inputs:{x:r.complexTensorInfos.real},backend:t})}var nU={kernelName:Dm,backendName:"webgl",kernelFunc:Mo};var sU="return float(int(x));";function rU(n,e){let t=new xn(n.shape,sU),s=e.runWebGLProgram(t,[n],"int32");return{dataId:s.dataId,shape:s.shape,dtype:s.dtype}}function Wf(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{dtype:a}=s;if(a==="complex64"){if(r.dtype==="complex64")return Qt({inputs:{x:r},backend:t});let i=mt(r.shape),o=Wf({inputs:{x:r},backend:t,attrs:{dtype:"float32"}}),l=Xs({inputs:{real:o,imag:i},backend:t});return i.dispose(),t.disposeIntermediateTensorInfo(o),l}if(r.dtype==="complex64"){let i=Mo({inputs:{input:r},backend:t}),o=Wf({inputs:{x:i},backend:t,attrs:{dtype:a}});return t.disposeIntermediateTensorInfo(i),o}if(!by(r.dtype,a)){let i=Qt({inputs:{x:r},backend:t});return{dataId:i.dataId,shape:i.shape,dtype:a}}if(t.shouldExecuteOnCPU([r])){let i=t.texData.get(r.dataId).values,[o,l,u]=vB(i,r.shape,r.dtype,a);return t.makeTensorInfo(o,l,u)}if(a==="int32")return rU(r,t);if(a==="bool"){let i=t.makeTensorInfo([],"bool",St("bool",1)),o=zk({inputs:{a:r,b:i},backend:t});return t.disposeIntermediateTensorInfo(i),o}throw new Error(`Error in Cast: failed to cast ${r.dtype} to ${a}`)}var aU={kernelName:Ti,backendName:"webgl",kernelFunc:Wf};var Q0="return ceil(x);",iU=$e({opSnippet:Q0,packedOpSnippet:Q0,cpuKernelImpl:kB}),oU={kernelName:Ei,backendName:"webgl",kernelFunc:iU};var Uf=class{constructor(e){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var Vf=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function lU(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{clipValueMin:a,clipValueMax:i}=s,o;z().getBool("WEBGL_PACK_CLIP")?o=new Vf(r.shape):o=new Uf(r.shape);let l=[[a],[i]];return t.runWebGLProgram(o,[r],r.dtype,l)}var uU={kernelName:Ri,backendName:"webgl",kernelFunc:lU};var Gf=class{constructor(e){this.variableNames=["real","imag"],this.outputShape=e,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function J0(n,e){return{dataId:e.dataId,dtype:e.dtype,shape:n.shape}}function cU(n){let{inputs:e,backend:t}=n,{x:s}=e,r=t.texData.get(s.dataId),a=new Gf(s.shape),i=[J0(s,r.complexTensorInfos.real),J0(s,r.complexTensorInfos.imag)];return t.runWebGLProgram(a,i,i[0].dtype)}var hU={kernelName:ih,backendName:"webgl",kernelFunc:cU};var Hf=class{constructor(e){this.outputShape=[],this.outputShape=Kn(e,1),this.variableNames=e.map((i,o)=>`T${o}`);let t=new Array(e.length-1);t[0]=e[0][1];for(let i=1;i<t.length;i++)t[i]=t[i-1]+e[i][1];let s=[`if (yC < ${t[0]}) setOutput(getT0(yR, yC));`];for(let i=1;i<t.length;i++){let o=t[i-1];s.push(`else if (yC < ${t[i]}) setOutput(getT${i}(yR, yC-${o}));`)}let r=t.length,a=t[t.length-1];s.push(`else setOutput(getT${r}(yR, yC-${a}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${s.join(`
        `)}
      }
    `}};var jf=class{constructor(e,t){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=Kn(e,t);let s=this.outputShape,r=s.length,a=_e(r),i=At("coords",r),o=["x","y","z","w","u","v"].slice(0,r);this.variableNames=e.map((g,b)=>`T${b}`);let l=new Array(e.length-1);l[0]=e[0][t];for(let g=1;g<l.length;g++)l[g]=l[g-1]+e[g][t];let u=o[t],c=o.slice(-2),h=o.join(),d=`if (${u} < ${l[0]}) {
        return getChannel(
            getT0(${h}), vec2(${c.join()}));
        }`;for(let g=1;g<l.length;g++){let b=l[g-1];d+=`
        if (${u} < ${l[g]}  && ${u} >= ${l[g-1]}) {
          return getChannel(
            getT${g}(${Qo(o,u,b)}),
            vec2(${Qo(c,u,b)}));
        }`}let p=l.length,f=l[l.length-1];d+=`
        return getChannel(
          getT${p}(${Qo(o,u,f)}),
          vec2(${Qo(c,u,f)}));`,this.userCode=`
      float getValue(${o.map(g=>"int "+g)}) {
        ${d}
      }

      void main() {
        ${a} coords = getOutputCoords();
        vec4 result = vec4(getValue(${i}), 0., 0., 0.);

        ${i[r-1]} = ${i[r-1]} + 1;
        if (${i[r-1]} < ${s[r-1]}) {
          result.g = getValue(${i});
        }

        ${i[r-2]} = ${i[r-2]} + 1;
        if (${i[r-2]} < ${s[r-2]}) {
          result.a = getValue(${i});
        }

        ${i[r-1]} = ${i[r-1]} - 1;
        if (${i[r-2]} < ${s[r-2]} &&
            ${i[r-1]} < ${s[r-1]}) {
          result.b = getValue(${i});
        }
        setOutput(result);
      }
    `}};function Qo(n,e,t){let s=n.indexOf(e);return n.map((r,a)=>a===s?`${r} - ${t}`:r).join()}function wd(n){let{inputs:e,backend:t}=n,{input:s}=e,r=t.texData.get(s.dataId);return Qt({inputs:{x:r.complexTensorInfos.imag},backend:t})}var dU={kernelName:Cm,backendName:"webgl",kernelFunc:wd};function Ba(n,e,t){let s=n[0].dtype;if(s==="complex64"){let p=n.map(x=>Mo({inputs:{input:x},backend:t})),f=n.map(x=>wd({inputs:{input:x},backend:t})),g=Ba(p,e,t),b=Ba(f,e,t),m=Xs({inputs:{real:g,imag:b},backend:t});return p.forEach(x=>t.disposeIntermediateTensorInfo(x)),f.forEach(x=>t.disposeIntermediateTensorInfo(x)),t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(b),m}let r=t.shouldExecuteOnCPU(n);if(s==="string"&&(r=!0),r){let p=n.map(w=>{let v=[-1,V(w.shape.slice(e))];return ee({inputs:{x:w},backend:t,attrs:{shape:v}})}),f=p.map(w=>({vals:t.readSync(w.dataId),shape:w.shape})),g=Kn(p.map(w=>w.shape),1),b=p[0].shape[0]===1,m=IB(f,g,s,b),x=Kn(n.map(w=>w.shape),e),y=t.makeTensorInfo(x,s,m);return p.forEach(w=>t.disposeIntermediateTensorInfo(w)),y}let a=n.filter(p=>V(p.shape)>0),i=z().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&a[0].shape.length>1;if(a.length===1){let p=i?new xn(n[0].shape,ks):new Hn(n[0].shape,ks);return t.runWebGLProgram(p,n,s)}let o=z().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(a.length>o){let p=[];for(let g=0;g<a.length;g+=o){let b=a.slice(g,g+o);p.push(Ba(b,e,t))}let f=Ba(p,e,t);for(let g of p)t.disposeIntermediateTensorInfo(g);return f}if(i){let p=new jf(a.map(f=>f.shape),e);return t.runWebGLProgram(p,a,s)}let{tensors2D:l,outShape:u}=pU(a,e,t),c=new Hf(l.map(p=>p.shape)),h=t.runWebGLProgram(c,l,s);l.forEach(p=>t.disposeIntermediateTensorInfo(p));let d=ee({inputs:{x:h},attrs:{shape:u},backend:t});return t.disposeIntermediateTensorInfo(h),d}function pU(n,e,t){let s=Kn(n.map(r=>r.shape),e);return{tensors2D:n.map(r=>ee({inputs:{x:r},attrs:{shape:[-1,V(r.shape.slice(e))]},backend:t})),outShape:s}}function Pk(n){let{inputs:e,backend:t,attrs:s}=n,{axis:r}=s,a=ke(r,e[0].shape)[0],i=e.map(u=>u.shape);Ob(i,a);let o=Kn(e.map(u=>u.shape),a);if(V(o)===0)return t.makeTensorInfo(o,e[0].dtype,[]);let l=e.filter(u=>V(u.shape)>0);return l.length===1?Qt({inputs:{x:l[0]},backend:t}):Ba(l,a,t)}var fU={kernelName:oh,backendName:"webgl",kernelFunc:Pk};var Uc=class{constructor(e,t=!1,s=null,r=!1,a=!1){this.variableNames=["x","W"],this.outputShape=e.outShape;let i=e.padInfo.top,o=e.padInfo.left,l=e.strideHeight,u=e.strideWidth,c=e.dilationHeight,h=e.dilationWidth,d=e.filterHeight,p=e.filterWidth,f=Math.floor(e.inChannels/4)*4,g=e.inChannels%4,b=e.dataFormat==="channelsLast",m=b?1:2,x=b?2:3,y=b?3:1,w="",v="";s&&(r?w=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${s}
        }`:a?w=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${s}
        }`:w=`
          float activation(float x) {
            ${s}
          }
        `,v="result = activation(result);");let I=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),r&&this.variableNames.push("preluActivationWeights"),a&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${w}

      const ivec2 strides = ivec2(${l}, ${u});
      const ivec2 pads = ivec2(${i}, ${o});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${y}];

        ivec2 xRCCorner =
            ivec2(coords[${m}], coords[${x}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${d}; wR++) {
          int xR = xRCorner + wR * ${c};

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${p}; wC++) {
            int xC = xCCorner + wC * ${h};

            if (xC < 0 || xC >= ${e.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${f}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${b}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${g===1}) {

              if (${b}) {
                dotProd +=
                    getX(batch, xR, xC, ${f}) *
                    getW(wR, wC, ${f}, d2);
              } else {
                dotProd +=
                    getX(batch, ${f}, xR, xC) *
                    getW(wR, wC, ${f}, d2);
              }

            } else if (${g===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${f}, d2),
                getW(wR, wC, ${f} + 1, d2)
              );

              if (${b}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${f}),
                  getX(batch, xR, xC, ${f} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${f}, xR, xC),
                  getX(batch, ${f} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${g===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${f}, d2),
                getW(wR, wC, ${f} + 1, d2),
                getW(wR, wC, ${f} + 2, d2)
              );

              if (${b}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${f}),
                  getX(batch, xR, xC, ${f} + 1),
                  getX(batch, xR, xC, ${f} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${f}, xR, xC),
                  getX(batch, ${f} + 1, xR, xC),
                  getX(batch, ${f} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${I}
        ${v}
        setOutput(result);
      }
    `}},Kf=class{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;let t=e.padInfo.front,s=e.padInfo.top,r=e.padInfo.left,a=e.strideDepth,i=e.strideHeight,o=e.strideWidth,l=e.dilationDepth,u=e.dilationHeight,c=e.dilationWidth,h=e.filterDepth,d=e.filterHeight,p=e.filterWidth,f=Math.floor(e.inChannels/4)*4,g=e.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${a}, ${i}, ${o});
      const ivec3 pads = ivec3(${t}, ${s}, ${r});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${h}; wF++) {
          int xF = xFCorner + wF * ${l};

          if (xF < 0 || xF >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d}; wR++) {
            int xR = xRCorner + wR * ${u};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${p}; wC++) {
              int xC = xCCorner + wC * ${c};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${f}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${g===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${f}) *
                  getW(wF, wR, wC, ${f}, d2);
              } else if (${g===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${f}),
                  getX(batch, xF, xR, xC, ${f} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${f}, d2),
                  getW(wF, wR, wC, ${f} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${g===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${f}),
                  getX(batch, xF, xR, xC, ${f} + 1),
                  getX(batch, xF, xR, xC, ${f} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${f}, d2),
                  getW(wF, wR, wC, ${f} + 1, d2),
                  getW(wF, wR, wC, ${f} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var Vc=class{constructor(e,t=!1,s=null,r=!1,a=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=Nt(this.outputShape.length);let i=e.padInfo.left,o=e.strideWidth,l=e.dilationWidth,u=e.filterHeight,c=e.filterWidth,h=c,d=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let b=0;b<c;b++)d+=`
           vec4 xTexelC${b*2};
           int xTexelC${b*2}Ready;
           vec4 xTexelC${b*2+1};
           int xTexelC${b*2+1}Ready;
           vec4 xC${b};`;d+=`
     for (int r = 0; r < ${u}; r++) {
      for (int d1 = 0; d1 < ${e.inChannels}; d1 += 2) {
       `;for(let b=0;b<c;b++)d+=`
           xTexelC${b*2} = vec4(0.0);
           xTexelC${b*2}Ready = 0;
           xTexelC${b*2+1} = vec4(0.0);
           xTexelC${b*2+1}Ready = 0;
           xC${b} = vec4(0.0);`;d+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let b=0;b<(h+1)/2;b++){let m=b*2;if(d+=`
           xC = xCCorner + ${m*l};
           `,o===1){if(m<c&&(i%2===1?(d+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${m}Ready == 0) {
                   xTexelC${m} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${m}.zw = vec2(0.0);
                   }
                   xTexelC${m}Ready = 1;
                 }
               `,l===1&&m>0?d+=`
                 xC${m} = vec4(xTexelC${m-2}.zw, xTexelC${m}.xy);
                 `:d+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${m} = vec4(previous.zw, xTexelC${m}.xy);
                   } else {
                     xC${m} = vec4(0.0, 0.0, xTexelC${m}.xy);
                   }
                   `):d+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${m}Ready == 0) {
                   xTexelC${m} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${m}.zw = vec2(0.0);
                   }
                   xTexelC${m}Ready = 1;
                 }

                 xC${m} = xTexelC${m};
                 `,m+1<c)){let x=i%2===0?Yg(l):l;l%2===0&&i%2===1||l%2!==0&&i%2!==1?(d+=`
                   xCOffset = xC + imod(pads[1], 2) + ${x};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${m+1}Ready == 0) {
                     xTexelC${m+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${m+1}.zw = vec2(0.0);
                     }
                     xTexelC${m+1}Ready = 1;
                   }
                   `,l>1?d+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${m+1} = vec4(previous.zw, xTexelC${m+1}.xy);
                     } else {
                      xC${m+1} = vec4(0.0, 0.0, xTexelC${m+1}.xy);
                     }
                     `:d+=`
                     xC${m+1} = vec4(xTexelC${m}.zw, xTexelC${m+1}.xy);
                     `):x===1?d+=`
                     xC${m+1} = xTexelC${m};
                     `:d+=`
                     xCOffset = xC + ${x};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${m+1}Ready == 0) {
                       xTexelC${m+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${m+1}.zw = vec2(0.0);
                       }
                       xTexelC${m+1}Ready = 1;
                     }

                     xC${m+1} = xTexelC${m+1};
                     `}}else m<c&&(i%2===1?(d+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${m}Ready == 0) {
                   xTexelC${m} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${m}.zw = vec2(0.0);
                   }
                   xTexelC${m}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${m+1}Ready == 0) {
                   xTexelC${m+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${m+1}.zw = vec2(0.0);
                   }
                   xTexelC${m+1}Ready = 1;
                 }

                 xC${m} = vec4(xTexelC${m}.zw, xTexelC${m+1}.zw);
               `,m+1<c&&(d+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${m+1} = vec4(xTexelC${m+1}.xy, final.xy);
                 `)):(d+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${m}Ready == 0) {
                   xTexelC${m} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${m}.zw = vec2(0.0);
                   }
                   xTexelC${m}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${m+1}Ready == 0) {
                   xTexelC${m+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${m+1}.zw = vec2(0.);
                   }
                   xTexelC${m+1}Ready = 1;
                 }

                 xC${m} = vec4(
                   xTexelC${m}.xy, xTexelC${m+1}.xy);
               `,m+1<c&&(d+=`
                   xC${m+1} = vec4(xTexelC${m}.zw, xTexelC${m+1}.zw);
                 `)));m<c&&(d+=`
             wTexel = getW(r, ${m}, d1, d2);
             dotProd += xC${m}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${e.inChannels}) {
               dotProd += xC${m}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,m+1<c&&(d+=`
               wTexel = getW(r, ${m+1}, d1, d2);
               dotProd += xC${m+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${e.inChannels}) {
                 dotProd += xC${m+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}d+=`
     }
   `,d+=`
     }
   `,d+=`
     }
   `;let p="",f="";s&&(r?p=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${s}
         }`:a?p=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${s}
         }`:p=`vec4 activation(vec4 x) {
           ${s}
         }`,f="result = activation(result);");let g=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),r&&this.variableNames.push("preluActivationWeights"),a&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${p}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${d}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${g}
         ${f}
         setOutput(result);
       }
     `}};var qf=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=e,this.enableShapeUniforms=Nt(this.outputShape.length);let{dataFormat:s}=t,r=Mt(),a=s==="channelsLast",i=a?1:2,o=a?2:3,l=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${e[2]} && pos < ${e[1]}) {`,u="";for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)u+=`
          blockIndex = rc.z + ${h};
          pos = rc.y + ${c};

          ${l}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${i}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${o}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${a}) {
                  innerDims = vec2(d1, ch);
                  result[${c*2+h}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${c*2+h}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${u}

        ${r.output} = result;
      }
    `}};function Gc(n,e){let t=n.length;return t>=3?e?[...n.slice(0,-3),n[t-3]*n[t-2],n[t-1]]:[...n.slice(0,-3),n[t-3],n[t-2]*n[t-1]]:!e&&t===1&&n[0]>1?[n[0],1]:null}function Bk({x:n,filter:e,convInfo:t,backend:s,bias:r=null,preluActivationWeights:a=null,leakyreluAlpha:i=0,activation:o=null}){let l=n.shape,u=s.texData.get(n.dataId),c=t.inChannels,h=l[0]*l[1]*l[2],d=t.outChannels,p=t.dataFormat==="channelsLast",f=!1,g=!1,b,m=[];if(a!=null){let x=Gc(a.shape,p);x!=null&&(a=ee({inputs:{x:a},backend:s,attrs:{shape:x}}),m.push(a))}if(r!=null){let x=Gc(r.shape,p);x!=null&&(r=ee({inputs:{x:r},backend:s,attrs:{shape:x}}),m.push(r))}if(!((h===1||d===1)&&c>_k)&&u.isPacked&&p&&u.texture!=null&&l[2]%2!==0&&Ae(u.shape.slice(-3),l.slice(-3))){let x=l[0]*l[1]*(l[2]+1),y={dataId:n.dataId,shape:[1,x,t.inChannels],dtype:n.dtype},w=u.shape;u.shape=u.shape.slice(),u.shape[u.shape.length-2]++,k(_c(u.shape,y.shape),()=>`packed reshape ${u.shape} to ${y.shape} isn't free`);let v=ee({inputs:{x:e},backend:s,attrs:{shape:[1,t.inChannels,t.outChannels]}});m.push(v);let I=Wc({a:y,b:v,backend:s,transposeA:f,transposeB:g,bias:r,activation:o,preluActivationWeights:a,leakyreluAlpha:i}),S=s.texData.get(I.dataId);k(S.isPacked,()=>"batchMatMul result is expected to be packed"),u.shape=w,S.shape=t.outShape,b=Qt({inputs:{x:I},backend:s}),b.shape=t.outShape,m.push(I)}else{let x=t.outHeight*t.outWidth,y=ee({inputs:{x:n},backend:s,attrs:{shape:p?[t.batchSize,x,t.inChannels]:[t.batchSize,t.inChannels,x]}}),w=ee({inputs:{x:e},backend:s,attrs:{shape:[1,t.inChannels,t.outChannels]}}),v=Wc({a:p?y:w,b:p?w:y,transposeA:!p,transposeB:g,backend:s,bias:r,activation:o,preluActivationWeights:a,leakyreluAlpha:i});b=ee({inputs:{x:v},backend:s,attrs:{shape:t.outShape}}),m.push(y),m.push(w),m.push(v)}for(let x of m)s.disposeIntermediateTensorInfo(x);return b}function Wk({x:n,filter:e,convInfo:t,backend:s,bias:r=null,preluActivationWeights:a=null,leakyreluAlpha:i=0,activation:o=null}){let{filterWidth:l,filterHeight:u,inChannels:c,outWidth:h,outHeight:d,dataFormat:p}=t,f=p==="channelsLast",g=l*u*c,b=d*h,m=[t.batchSize,g,b],x=!0,y=!1,w=[];if(a!=null){let G=Gc(a.shape,f);G!=null&&(a=ee({inputs:{x:a},backend:s,attrs:{shape:G}}),w.push(a))}if(r!=null){let G=Gc(r.shape,f);G!=null&&(r=ee({inputs:{x:r},backend:s,attrs:{shape:G}}),w.push(r))}let v=ee({inputs:{x:e},backend:s,attrs:{shape:[1,g,V(e.shape)/g]}});w.push(v);let I=new qf(m,t),S=[n.shape,[t.padInfo.top,t.padInfo.left],[t.strideHeight,t.strideWidth],[t.dilationHeight,t.dilationWidth],[t.inChannels],[t.filterWidth*t.inChannels],[t.outWidth]],C=s.runWebGLProgram(I,[n],"float32",S),$=ee({inputs:{x:C},backend:s,attrs:{shape:m}});w.push(C),w.push($);let T=r!=null,O=a!=null,M=o==="leakyrelu",L=o?mi(o,!0):null,B=new zc(f?$.shape:v.shape,f?v.shape:$.shape,f?[t.batchSize,b,t.outChannels]:[t.batchSize,t.outChannels,b],x,y,T,L,O,M),P=f?[$,v]:[v,$];if(r&&P.push(r),O&&P.push(a),M){let G=s.makeTensorInfo([],"float32",Vs(i,"float32"));P.push(G),w.push(G)}let U=s.runWebGLProgram(B,P,"float32"),H=ee({inputs:{x:U},backend:s,attrs:{shape:t.outShape}});w.push(U);for(let G of w)s.disposeIntermediateTensorInfo(G);return H}function gU(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,filter:a}=e,{strides:i,pad:o,dataFormat:l,dilations:u,dimRoundingMode:c}=s,h=xs(l),d=wt(r.shape,a.shape,i,u,o,c,!1,h),p;if(d.filterHeight===1&&d.filterWidth===1&&d.dilationHeight===1&&d.dilationWidth===1&&d.strideHeight===1&&d.strideWidth===1&&(d.padInfo.type==="SAME"||d.padInfo.type==="VALID"))p=Bk({x:r,filter:a,convInfo:d,backend:t});else if(d.strideWidth<=2&&h==="channelsLast"&&z().getBool("WEBGL_EXP_CONV")){let g=new Vc(d),b=[[d.padInfo.top,d.padInfo.left],[d.strideHeight,d.strideWidth],[d.dilationHeight,d.dilationWidth],[d.inHeight,d.inWidth]];p=t.runWebGLProgram(g,[r,a],"float32",b)}else if(z().getBool("WEBGL_CONV_IM2COL"))p=Wk({x:r,filter:a,convInfo:d,backend:t});else{let g=new Uc(d);p=t.runWebGLProgram(g,[r,a],"float32")}let f=ee({inputs:{x:p},backend:t,attrs:{shape:d.outShape}});return t.disposeIntermediateTensorInfo(p),f}var mU={kernelName:lh,backendName:"webgl",kernelFunc:gU};var Xf=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideHeight,s=e.strideWidth,r=e.padInfo.top,a=e.padInfo.left,i=e.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${r};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${s} - ${a};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              ${i?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Yf=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterHeight,s=e.filterWidth,r=e.strideHeight,a=e.strideWidth,i=e.dataFormat==="channelsLast",o=t-1-e.padInfo.top,l=s-1-e.padInfo.left,u=i?1:2,c=i?2:3,h=i?3:1;this.userCode=`
      const ivec2 pads = ivec2(${o}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${h}];

        ivec2 dyCorner = ivec2(coords[${u}], coords[${c}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${r}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${s}; wC++) {
            float dyC = float(dyCCorner + wC) / ${a}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${s} - 1 - wC;

            for (int d2 = 0; d2 < ${e.outChannels}; d2++) {

              if (${i}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},Zf=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideDepth,s=e.strideHeight,r=e.strideWidth,a=e.padInfo.front,i=e.padInfo.top,o=e.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yF = 0; yF < ${e.outDepth}; yF++) {
            int xF = wF + yF * ${t} - ${a};

            if (xF < 0 || xF >= ${e.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${e.outHeight}; yR++) {
              int xR = wR + yR * ${s} - ${i};

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${e.outWidth}; yC++) {
                int xC = wC + yC * ${r} - ${o};

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Qf=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterDepth,s=e.filterHeight,r=e.filterWidth,a=e.strideDepth,i=e.strideHeight,o=e.strideWidth,l=t-1-e.padInfo.front,u=s-1-e.padInfo.top,c=r-1-e.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${l}, ${u}, ${c});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${t}; wF++) {
          float dyF = float(dyFCorner + wF) / ${a}.0;

          if (dyF < 0.0 || dyF >= ${e.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${t} - 1 - wF;

          for (int wR = 0; wR < ${s}; wR++) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${s} - 1 - wR;

            for (int wC = 0; wC < ${r}; wC++) {
              float dyC = float(dyCCorner + wC) / ${o}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${r} - 1 - wC;

              for (int d2 = 0; d2 < ${e.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function bU(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,dy:a}=e,{strides:i,pad:o,dataFormat:l,dimRoundingMode:u,filterShape:c}=s,h=xs(l),d=wt(r.shape,c,i,1,o,u,!1,h),p=new Xf(d);return t.runWebGLProgram(p,[r,a],"float32")}var xU={kernelName:cm,backendName:"webgl",kernelFunc:bU};var Jf=class{constructor(e){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=e.inShape,this.enableShapeUniforms=Nt(this.outputShape.length);let t=e.filterHeight,s=e.filterWidth,r=t-1-e.padInfo.top,a=s-1-e.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${r}, ${a});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${s}; wC++) {
            int wCPerm = ${s} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${e.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${e.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}};function yU(n){let{inputs:e,backend:t,attrs:s}=n,{dy:r,filter:a}=e,{inputShape:i,strides:o,pad:l,dataFormat:u,dimRoundingMode:c}=s,h=xs(u),d=wt(i,a.shape,o,1,l,c,!1,h);if(z().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&h==="channelsLast"){let p=[[d.strideHeight,d.strideWidth]],f=new Jf(d);return t.runWebGLProgram(f,[r,a],"float32",p)}else{let p=new Yf(d);return t.runWebGLProgram(p,[r,a],"float32")}}var wU={kernelName:uh,backendName:"webgl",kernelFunc:yU};function vU(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,filter:a}=e,{strides:i,pad:o,dilations:l}=s,u=Gs(r.shape,a.shape,i,l,o),c=new Kf(u);return t.runWebGLProgram(c,[r,a],"float32")}var kU={kernelName:ch,backendName:"webgl",kernelFunc:vU};function IU(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,dy:a}=e,{strides:i,pad:o,filterShape:l}=s,u=Gs(r.shape,l,i,1,o),c=new Zf(u);return t.runWebGLProgram(c,[r,a],"float32")}var SU={kernelName:hm,backendName:"webgl",kernelFunc:IU};function CU(n){let{inputs:e,backend:t,attrs:s}=n,{dy:r,filter:a}=e,{pad:i,strides:o,inputShape:l}=s,u=Gs(l,a.shape,o,1,i),c=new Qf(u);return t.runWebGLProgram(c,[r,a],"float32")}var $U={kernelName:dm,backendName:"webgl",kernelFunc:CU};var NU=Ca+`
  return cos(x);
`,TU=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${Mr}
  return result;
`,EU=$e({opSnippet:NU,packedOpSnippet:TU}),RU={kernelName:Ai,backendName:"webgl",kernelFunc:EU};var AU=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,FU=$e({opSnippet:AU}),DU={kernelName:Fi,backendName:"webgl",kernelFunc:FU};var eg=class{constructor(e,t,s,r,a){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[i,o,l,u]=e,[c]=t,[h,d]=s;this.outputShape=[c,h,d,u];let p=r==="bilinear"?1:0,[f,g]=[`${o-1}.0`,`${l-1}.0`],[b,m,x]=h>1?[`${(o-1)/(h-1)}`,"(y2-y1) * height_ratio",`y1*${f} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${f}`],[y,w,v]=d>1?[`${(l-1)/(d-1)}`,"(x2-x1) * width_ratio",`x1*${g} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${g}`];this.userCode=`
      const float height_ratio = float(${b});
      const float width_ratio = float(${y});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${i}) {
          return;
        }

        float height_scale = ${m};
        float width_scale = ${w};

        float in_y = ${x};
        if( in_y < 0.0 || in_y > ${f} ) {
          setOutput(float(${a}));
          return;
        }
        float in_x = ${v};
        if( in_x < 0.0 || in_x > ${g} ) {
          setOutput(float(${a}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${p} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var _U=n=>{let{inputs:e,backend:t,attrs:s}=n,{image:r,boxes:a,boxInd:i}=e,{cropSize:o,method:l,extrapolationValue:u}=s,c=new eg(r.shape,a.shape,o,l,u);return t.runWebGLProgram(c,[r,a,i],"float32")},OU={kernelName:fm,backendName:"webgl",kernelFunc:_U},xi;(function(n){n.Prod="*",n.Sum="+"})(xi||(xi={}));var Hc=class{constructor(e,t,s,r){this.op=e,this.outputShape=t,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let a=this.outputShape.length,i=this.op===xi.Prod?"1.0":"0.0",o=s?i:`getX(${ey(a,"coords",this.op)})`,l=this.outputShape[this.outputShape.length-1],u="",c="";s?(u=r?`end != ${l-1}`:"end != 0",c=r?"end + 1":"end - 1"):(u=r?`end + pow2 < ${l}`:"end >= pow2",c=r?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${_e(a)} coords = getOutputCoords();
        int end = ${ty(a,"coords",this.op)};
        float val = ${o};
        int pow2 = int(pow(2.0, index));
        if (${u}) {
          int idx = ${c};
          ${ty(a,"coords",this.op)} = idx;
          val ${this.op}= getX(${ey(a,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function ey(n,e,t){if(n===1)return`${e}`;if(n===2)return`${e}.x, ${e}.y`;if(n===3)return`${e}.x, ${e}.y, ${e}.z`;if(n===4)return`${e}.x, ${e}.y, ${e}.z, ${e}.w`;throw new Error(`Cumulative ${t} for rank ${n} is not yet supported`)}function ty(n,e,t){if(n===1)return`${e}`;if(n===2)return`${e}.y`;if(n===3)return`${e}.z`;if(n===4)return`${e}.w`;throw new Error(`Cumulative ${t} for rank ${n} is not yet supported`)}function Uk(n,e,t,s,r,a){let i=e.shape.length,o=Qe([s],i),l=e;o!=null&&(l=Ot({inputs:{x:e},backend:t,attrs:{perm:o}}));let u=rt(1,i)[0];if(u!==i-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${e.shape.length-1} but got axis=${s}`);let c=l.shape[u],h=Qt({inputs:{x:l},backend:t});for(let d=0;d<=Math.ceil(Math.log2(c))-1;d++){let p=new Hc(n,l.shape,!1,a),f=[[d]],g=h;h=t.runWebGLProgram(p,[h],h.dtype,f),t.disposeIntermediateTensorInfo(g)}if(r){let d=new Hc(n,l.shape,r,a),p=h;h=t.runWebGLProgram(d,[h],h.dtype),t.disposeIntermediateTensorInfo(p)}if(o!=null){let d=Hs(o),p=Ot({inputs:{x:h},backend:t,attrs:{perm:d}});return t.disposeIntermediateTensorInfo(h),t.disposeIntermediateTensorInfo(l),p}return h}function MU(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,exclusive:i,reverse:o}=s;return Uk(xi.Prod,r,t,a,i,o)}var LU={kernelName:pm,backendName:"webgl",kernelFunc:MU};function zU(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,exclusive:i,reverse:o}=s;return Uk(xi.Sum,r,t,a,i,o)}var PU={kernelName:hh,backendName:"webgl",kernelFunc:zU};function BU(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,weights:a}=e,{size:i,binaryOutput:o}=s;if(r.shape.length===1){let l=t.readSync(r.dataId),u=t.readSync(a.dataId),c=$k(l,u,a.dtype,a.shape,i);return t.makeTensorInfo([i],a.dtype,c)}else if(r.shape.length===2){let l=t.bufferSync(r),u=t.bufferSync(a),c=yB(l,u,i,o);return t.makeTensorInfo(c.shape,a.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${r.shape.length}.`)}var WU={kernelName:gm,backendName:"webgl",kernelFunc:BU};var tg=class{constructor(e,t,s){this.variableNames=["x"],this.outputShape=[],this.outputShape=e,this.blockSize=t,this.dataFormat=s,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${t};
      int offset_h = imod(h, ${t});
      int in_w = w / ${t};
      int offset_w = imod(w, ${t});
      int offset_d = (offset_h * ${t} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function UU(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{blockSize:a,dataFormat:i}=s,o=r.shape[0],l=i==="NHWC"?r.shape[1]:r.shape[2],u=i==="NHWC"?r.shape[2]:r.shape[3],c=i==="NHWC"?r.shape[3]:r.shape[1],h=l*a,d=u*a,p=c/(a*a),f=i==="NHWC"?[o,h,d,p]:[o,p,h,d],g=new tg(f,a,i);return t.runWebGLProgram(g,[r],r.dtype)}var VU={kernelName:mm,backendName:"webgl",kernelFunc:UU};var jc=class{constructor(e,t=!1,s=null,r=!1,a=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=Nt(this.outputShape.length);let i=e.filterHeight,o=e.filterWidth,l=e.outChannels/e.inChannels,u="",c="";s&&(r?u=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${s}
        }`:a?u=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${s}
        }`:u=`
          float activation(float x) {
            ${s}
          }
        `,c="result = activation(result);");let h=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),r&&this.variableNames.push("preluActivationWeights"),a&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${u}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${l};
        int q = d2 - d1 * ${l};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${i}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${o}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${h}
        ${c}
        setOutput(result);
      }
    `}};var Kc=class{constructor(e,t=!1,s=null,r=!1,a=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=Nt(this.outputShape.length);let i=e.outChannels/e.inChannels,o=e.padInfo.left,l=e.strideWidth,u=e.dilationWidth,c=e.filterHeight,h=e.filterWidth,d=h,p=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let m=0;m<h;m++)p+=`
          vec4 xTexelC${m*2};
          int xTexelC${m*2}Ready;
          vec4 xTexelC${m*2+1};
          int xTexelC${m*2+1}Ready;
          vec4 xC${m};`;p+=`
    for (int r = 0; r < ${c}; r++) {
      `;for(let m=0;m<h;m++)p+=`
          xTexelC${m*2} = vec4(0.0);
          xTexelC${m*2}Ready = 0;
          xTexelC${m*2+1} = vec4(0.0);
          xTexelC${m*2+1}Ready = 0;
          xC${m} = vec4(0.0);`;p+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let m=0;m<(d+1)/2;m++){let x=m*2;if(p+=`
          xC = xCCorner + ${x*u};
          `,l===1){if(x<h&&(o%2===1?(p+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                  xTexelC${x} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${x}.zw = vec2(0.0);
                  }
                  xTexelC${x}Ready = 1;
                }
              `,u===1&&x>0?p+=`
                xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                `:p+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                  } else {
                    xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                  }
                  `):p+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                  xTexelC${x} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${x}.zw = vec2(0.0);
                  }
                  xTexelC${x}Ready = 1;
                }

                xC${x} = xTexelC${x};
                `,x+1<h)){let y=o%2===0?Yg(u):u;u%2===0&&o%2===1||u%2!==0&&o%2!==1?(p+=`
                  xCOffset = xC + imod(pads[1], 2) + ${y};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                    xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${x+1}.zw = vec2(0.0);
                    }
                    xTexelC${x+1}Ready = 1;
                  }
                  `,u>1?p+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                    } else {
                     xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                    }
                    `:p+=`
                    xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                    `):y===1?p+=`
                    xC${x+1} = xTexelC${x};
                    `:p+=`
                    xCOffset = xC + ${y};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                      xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${x+1}.zw = vec2(0.0);
                      }
                      xTexelC${x+1}Ready = 1;
                    }

                    xC${x+1} = xTexelC${x+1};
                    `}}else x<h&&(o%2===1?(p+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                  xTexelC${x} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${x}.zw = vec2(0.0);
                  }
                  xTexelC${x}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                  xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${x+1}.zw = vec2(0.0);
                  }
                  xTexelC${x+1}Ready = 1;
                }

                xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
              `,x+1<h&&(p+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                `)):(p+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                  xTexelC${x} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${x}.zw = vec2(0.0);
                  }
                  xTexelC${x}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                  xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${x+1}.zw = vec2(0.);
                  }
                  xTexelC${x+1}Ready = 1;
                }

                xC${x} = vec4(
                  xTexelC${x}.xy, xTexelC${x+1}.xy);
              `,x+1<h&&(p+=`
                  xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                `)));x<h&&(p+=`
            wTexel = getW(r, ${x}, d1, q);
            dotProd += xC${x} * vec4(wTexel.xz, wTexel.xz);
          `,x+1<h&&(p+=`
              wTexel = getW(r, ${x+1}, d1, q);
              dotProd += xC${x+1} * vec4(wTexel.xz, wTexel.xz);
            `))}p+=`
    }
  `,p+=`
      }
    `;let f="",g="";s&&(r?f=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${s}
        }`:a?f=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${s}
        }`:f=`vec4 activation(vec4 x) {
          ${s}
        }`,g="result = activation(result);");let b=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),r&&this.variableNames.push("preluActivationWeights"),a&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${f}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${i};
        int q = d2 - d1 * ${i};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${p}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${b}
        ${g}
        setOutput(result);
      }
    `}};function GU(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,filter:a}=e,{strides:i,pad:o,dilations:l,dimRoundingMode:u}=s,c=l;c==null&&(c=[1,1]),k($t(i,c),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let h=wt(r.shape,a.shape,i,c,o,u,!0),d;z().getBool("WEBGL_PACK_DEPTHWISECONV")&&h.strideWidth<=2&&h.outChannels/h.inChannels===1?d=new Kc(h):d=new jc(h);let p=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]];return t.runWebGLProgram(d,[r,a],"float32",p)}var HU={kernelName:dh,backendName:"webgl",kernelFunc:GU};var ng=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideHeight,s=e.strideWidth,r=e.padInfo.top,a=e.padInfo.left,i=e.outChannels/e.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${i} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${r};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${s} - ${a};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},sg=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterHeight,s=e.filterWidth,r=e.strideHeight,a=e.strideWidth,i=t-1-e.padInfo.top,o=s-1-e.padInfo.left,l=e.outChannels/e.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${o});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${r}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${s}; wC++) {
            float dyC = float(dyCCorner + wC) / ${a}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${s} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${l}; dm++) {
              int d2 = d1 * ${l} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function jU(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,dy:a}=e,{strides:i,dilations:o,pad:l,dimRoundingMode:u,filterShape:c}=s,h=wt(r.shape,c,i,o,l,u,!0),d=new ng(h);return t.runWebGLProgram(d,[r,a],"float32")}var KU={kernelName:bm,backendName:"webgl",kernelFunc:jU};function qU(n){let{inputs:e,backend:t,attrs:s}=n,{dy:r,filter:a}=e,{strides:i,dilations:o,pad:l,dimRoundingMode:u,inputShape:c}=s,h=wt(c,a.shape,i,o,l,u,!0),d=new sg(h);return t.runWebGLProgram(d,[r,a],"float32")}var XU={kernelName:xm,backendName:"webgl",kernelFunc:qU};var rg=class{constructor(e){this.variableNames=["X"],this.outputShape=[e,e],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function YU(n){let{inputs:e,backend:t}=n,{x:s}=e,r=[...s.shape,...s.shape],a=V(s.shape),i=ee({inputs:{x:s},backend:t,attrs:{shape:[a]}}),o=new rg(a),l=t.runWebGLProgram(o,[i],i.dtype),u=ee({inputs:{x:l},backend:t,attrs:{shape:r}});return t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(l),u}var ZU={kernelName:Iy,backendName:"webgl",kernelFunc:YU};var ag=class{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;let{inHeight:t,inWidth:s,padInfo:r,strideHeight:a,strideWidth:i,filterHeight:o,filterWidth:l,dilationHeight:u,dilationWidth:c}=e,{top:h,left:d}=r;this.userCode=`
      const ivec2 strides = ivec2(${a}, ${i});
      const ivec2 pads = ivec2(${h}, ${d});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${o}; h++) {
          int hIn = hBeg + h * ${u};

          if (hIn >= 0 && hIn < ${t}) {
            for (int w = 0; w < ${l}; w++) {
              int wIn = wBeg + w * ${c};

              if (wIn >= 0 && wIn < ${s}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function QU(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,filter:a}=e,{strides:i,pad:o,dilations:l}=s,u=yo(r.shape,a.shape,i,o,"NHWC",l),c,h=new ag(u);c=t.runWebGLProgram(h,[r,a],"float32");let d=ee({inputs:{x:c},backend:t,attrs:{shape:u.outShape}});return t.disposeIntermediateTensorInfo(c),d}var JU={kernelName:ph,backendName:"webgl",kernelFunc:QU};function eV(n){let{inputs:e,backend:t,attrs:s}=n,{equation:r}=s,a=e,{allDims:i,summedDims:o,idDims:l}=Kb(r,a.length);Xb(i.length,l,a);let{path:u,steps:c}=Yb(o,l),h=c.length,d=null,p=i.length,f=[];for(let g=0;g<h;++g){for(let b of c[g]){let{permutationIndices:m,expandDims:x}=qb(p,l[b]),y;Zb(m)?y=a[b]:(y=Ot({inputs:{x:a[b]},backend:t,attrs:{perm:m}}),f.push(y));let w=y.shape.slice();for(let v=0;v<x.length;++v)w.splice(x[v],0,1);Ae(y.shape,w)||(y=ee({inputs:{x:y},backend:t,attrs:{shape:w}}),f.push(y)),d===null?d=y:(d=Sx({inputs:{a:y,b:d},backend:t}),f.push(d))}g<h-1&&(u[g]>=0&&(d=yd({inputs:{x:d},backend:t,attrs:{axis:u[g]-(i.length-p),keepDims:!1}}),f.push(d)),p--)}for(let g of f)g!==d&&t.disposeIntermediateTensorInfo(g);return d}var tV={kernelName:ym,backendName:"webgl",kernelFunc:eV};var nV="return (x >= 0.0) ? x : (exp(x) - 1.0);",sV=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,rV=$e({opSnippet:nV,packedOpSnippet:sV}),aV={kernelName:_i,backendName:"webgl",kernelFunc:rV};var iV="return (b >= 0.0) ? a : a * (b + 1.0);",oV=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,lV=n=>{let{inputs:e,backend:t}=n,{dy:s,y:r}=e,a=z().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Ws(oV,s.shape,r.shape):new gs(iV,s.shape,r.shape);return t.runWebGLProgram(a,[s,r],s.dtype)},uV={kernelName:wm,backendName:"webgl",kernelFunc:lV};var cV=`
  return vec4(equal(a, b));
`,hV="return float(a == b);",dV=kt({opSnippet:hV,packedOpSnippet:cV,dtype:"bool",cpuKernelImpl:SB}),pV={kernelName:fh,backendName:"webgl",kernelFunc:dV};var fV=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${Bb};
  float a1 = ${Wb};
  float a2 = ${Ub};
  float a3 = ${Vb};
  float a4 = ${Gb};
  float a5 = ${Hb};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,gV=$e({opSnippet:fV}),mV={kernelName:Oi,backendName:"webgl",kernelFunc:gV};var bV=Ca+`
  return exp(x);
`,xV=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Vk=$e({opSnippet:bV,packedOpSnippet:xV,cpuKernelImpl:CB,dtype:"float32"}),yV={kernelName:Mi,backendName:"webgl",kernelFunc:Vk};function ig(n){let{inputs:e,attrs:t,backend:s}=n,{dim:r}=t,{input:a}=e,i=a.shape.length,o=a.shape.slice(),l=r;return r<0&&(k(-(i+1)<=r,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+r+1),o.splice(l,0,1),ee({inputs:{x:a},backend:s,attrs:{shape:o}})}var wV={kernelName:gh,backendName:"webgl",kernelFunc:ig};var ny="return exp(x) - 1.0;",vV=$e({opSnippet:ny,packedOpSnippet:ny,cpuKernelImpl:$B}),kV={kernelName:Li,backendName:"webgl",kernelFunc:vV};var qc=class{constructor(e,t,s){this.variableNames=["real","imag"];let r=t[1];this.outputShape=t;let a=s?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,i=s?`${r}.0`:"1.0",o;if(e==="real")o="return real * expR - imag * expI;";else if(e==="imag")o="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${e}.`);this.userCode=`
      const float exponentMultiplier = ${a};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${o}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${r});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${r}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${i};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function Gk(n,e,t){let s=t.texData.get(n.dataId),r=V(n.shape),a=n.shape[n.shape.length-1],i=r/a,o=ee({inputs:{x:n},backend:t,attrs:{shape:[i,a]}}),l=o.shape,u=new qc("real",l,e),c=new qc("imag",l,e),h=[{dataId:s.complexTensorInfos.real.dataId,dtype:s.complexTensorInfos.real.dtype,shape:l},{dataId:s.complexTensorInfos.imag.dataId,dtype:s.complexTensorInfos.imag.dtype,shape:l}],d=t.runWebGLProgram(u,h,"float32"),p=t.runWebGLProgram(c,h,"float32"),f=Xs({inputs:{real:d,imag:p},backend:t});t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(p);let g=ee({inputs:{x:f},backend:t,attrs:{shape:n.shape}});return t.disposeIntermediateTensorInfo(o),t.disposeIntermediateTensorInfo(f),g}function IV(n){let{inputs:e,backend:t}=n,{input:s}=e;return Gk(s,!1,t)}var SV={kernelName:vm,backendName:"webgl",kernelFunc:IV};var og=class{constructor(e,t){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=e,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function Lo(n){let{backend:e,attrs:t}=n,{shape:s,value:r}=t,{dtype:a}=t;if(a=a||fa(r),a==="string"){let i=et(a,V(s));return i.fill(r),e.makeTensorInfo(s,a,i)}else{let i=new og(s,r),o=[[r]];return e.runWebGLProgram(i,[],a,o)}}var CV={kernelName:km,backendName:"webgl",kernelFunc:Lo};var lg=class{constructor(e){this.variableNames=["Image"],this.outputShape=[];let t=e[2];this.outputShape=e,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${t} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${t}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var $V={kernelName:Im,backendName:"webgl",kernelFunc:({inputs:n,backend:e})=>{let{image:t}=n,s=e,r=new lg(t.shape);return s.runWebGLProgram(r,[t],t.dtype)}};var sy="return floor(x);",NV=$e({opSnippet:sy,packedOpSnippet:sy,cpuKernelImpl:NB}),TV={kernelName:zi,backendName:"webgl",kernelFunc:NV};var EV=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,RV=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,AV=kt({opSnippet:EV,packedOpSnippet:RV,dtype:"int32"}),FV={kernelName:Pi,backendName:"webgl",kernelFunc:AV};var ug=class{constructor(e){this.variableNames=["A"];let t=Mt(),[s,r]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${r}.0, ${s}.0);

        vec4 values = ${t.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var cg=class{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let t=Mt(),[s,r]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${r}.0, ${s}.0);
            vec4 values = ${t.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${t.output} = result;
      }
    `}};var DV={kernelName:dp,backendName:"webgl",kernelFunc:_V},Br,Bd=z().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function _V(n){let{inputs:e,backend:t,attrs:s}=n,{pixels:r}=e,{numChannels:a}=s,i=typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement,o=typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement,[l,u]=i?[r.videoWidth,r.videoHeight]:[r.width,r.height],c=[u,l],h=[u,l,a];if(o||i){let g=z().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(Br==null||g!==Bd)&&(Bd=g,Br=document.createElement("canvas").getContext("2d",{willReadFrequently:Bd})),Br.canvas.width=l,Br.canvas.height=u,Br.drawImage(r,0,0,l,u),r=Br.canvas}let d=t.makeTensorInfo(c,"int32");t.texData.get(d.dataId).usage=nn.PIXELS,t.gpgpu.uploadPixelDataToTexture(t.getTexture(d.dataId),r);let p=z().getBool("WEBGL_PACK")?new cg(h):new ug(h),f=t.runWebGLProgram(p,[d],"int32");return t.disposeData(d.dataId),f}function OV(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,filter:a,bias:i,preluActivationWeights:o}=e,{strides:l,pad:u,dataFormat:c,dilations:h,dimRoundingMode:d,activation:p,leakyreluAlpha:f}=s,g=xs(c),b=wt(r.shape,a.shape,l,h,u,d,!1,g),m,x=[],y=i!=null,w=o!=null,v=p==="leakyrelu",I=()=>{let C=[r,a],$=(T,O)=>{if(O==="NCHW"&&T.shape.length===1&&T.shape[0]!==1){let M=ee({inputs:{x:T},backend:t,attrs:{shape:[T.shape[0],1,1]}});return x.push(M),M}return T};if(y&&C.push($(i,c)),w&&C.push($(o,c)),v){let T=t.makeTensorInfo([],"float32",Vs(f,"float32"));C.push(T),x.push(T)}return C};if(b.filterHeight===1&&b.filterWidth===1&&b.dilationHeight===1&&b.dilationWidth===1&&b.strideHeight===1&&b.strideWidth===1&&(b.padInfo.type==="SAME"||b.padInfo.type==="VALID"))m=Bk({x:r,filter:a,convInfo:b,backend:t,bias:i,activation:p,preluActivationWeights:o,leakyreluAlpha:f});else if(b.strideWidth<=2&&g==="channelsLast"&&z().getBool("WEBGL_EXP_CONV")){let C=p?mi(p,!0):null,$=new Vc(b,y,C,w,v),T=[[b.padInfo.top,b.padInfo.left],[b.strideHeight,b.strideWidth],[b.dilationHeight,b.dilationWidth],[b.inHeight,b.inWidth]],O=I();m=t.runWebGLProgram($,O,"float32",T)}else if(z().getBool("WEBGL_CONV_IM2COL"))m=Wk({x:r,filter:a,convInfo:b,backend:t,bias:i,activation:p,preluActivationWeights:o,leakyreluAlpha:f});else{let C=p?mi(p,!1):null,$=new Uc(b,y,C,w,v),T=I();m=t.runWebGLProgram($,T,"float32")}let S=ee({inputs:{x:m},backend:t,attrs:{shape:b.outShape}});return x.push(m),x.forEach(C=>t.disposeIntermediateTensorInfo(C)),S}var MV={kernelName:ll,backendName:"webgl",kernelFunc:OV};function LV(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,filter:a,bias:i,preluActivationWeights:o}=e,{strides:l,pad:u,dilations:c,dimRoundingMode:h,activation:d,leakyreluAlpha:p}=s,f=[],g=c;g==null&&(g=[1,1]),k($t(l,g),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${l} and dilations '${g}'`);let b=wt(r.shape,a.shape,l,g,u,h,!0),m=z().getBool("WEBGL_PACK_DEPTHWISECONV")&&b.strideWidth<=2&&b.outChannels/b.inChannels===1,x=d?mi(d,m):null,y=[r,a],w=i!=null,v=o!=null,I=d==="leakyrelu";if(w&&y.push(i),v&&y.push(o),I){let T=t.makeTensorInfo([],"float32",Vs(p,"float32"));y.push(T),f.push(T)}let S;m?S=new Kc(b,w,x,v,I):S=new jc(b,w,x,v,I);let C=[[b.padInfo.top,b.padInfo.left],[b.strideHeight,b.strideWidth],[b.dilationHeight,b.dilationWidth],[b.inHeight,b.inWidth]],$=t.runWebGLProgram(S,y,"float32",C);return f.forEach(T=>t.disposeIntermediateTensorInfo(T)),$}var zV={kernelName:Uy,backendName:"webgl",kernelFunc:LV},hg=class{constructor(e,t,s,r){this.sliceDim=e,this.strides=t,this.paramsShape=r,this.variableNames=["x","indices"],this.outputShape=s;let a=_e(s.length),i=`
    int index;`;for(let o=0;o<this.sliceDim;o++)i+=`
          index = round(getIndices(coords[0], ${o}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[o]};
          flattenIndex += index * ${this.strides[o]};`;this.userCode=`
         void main() {
          ${a} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${i}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function PV(n){let{inputs:e,backend:t}=n,{params:s,indices:r}=e,a=r.shape,i=a[a.length-1],o=V(s.shape),[l,u,c,h]=Eb(s,r),d=ee({inputs:{x:r},backend:t,attrs:{shape:[u,i]}}),p=ee({inputs:{x:s},backend:t,attrs:{shape:[V(s.shape)/c,c]}});if(t.shouldExecuteOnCPU([s,r])||s.dtype==="string"){let m=t.readSync(r.dataId),x=t.bufferSync(s),y=TB(m,x,s.dtype,u,i,c,h,s.shape,o);return t.makeTensorInfo(l,s.dtype,y.values)}let f=new hg(i,h,[u,c],s.shape),g=t.runWebGLProgram(f,[p,d],p.dtype),b=ee({inputs:{x:g},backend:t,attrs:{shape:l}});return t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(g),b}var BV={kernelName:Sy,backendName:"webgl",kernelFunc:PV};var dg=class{constructor(e,t){this.variableNames=["A","indices"],this.outputShape=t,this.rank=t.length;let s=_e(this.rank),r=WV(e);this.userCode=`
      void main() {
        ${s} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${e[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${r}));
      }
    `}};function WV(n,e){let t=["resRC.x","resRC.y","resRC.z","resRC.w"],s=[];for(let r=0;r<n.length;r++)r===2?s.push("index"):s.push(`${t[r]}`);return s.join()}function Hk(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,indices:a}=e,{axis:i,batchDims:o}=s,l=ke(i,r.shape)[0];if(z().get("DEBUG")){let x=t.readSync(a.dataId),y=r.shape[l];for(let w=0;w<x.length;++w){let v=x[w];k(v<=y-1&&v>=0,()=>`GatherV2: the index value ${v} is not in [0, ${y-1}]`)}}let u=Jb(r,a,l,o),c=V(a.shape),h=[],d=ee({inputs:{x:r},backend:t,attrs:{shape:[u.batchSize,u.outerSize,u.dimSize,u.sliceSize]}}),p=ee({inputs:{x:a},backend:t,attrs:{shape:[u.batchSize,c/u.batchSize]}});h.push(d),h.push(p);let f=[u.batchSize,u.outerSize,c/u.batchSize,u.sliceSize];if(t.shouldExecuteOnCPU([r,a])||r.dtype==="string"){let x=t.bufferSync(p),y=t.bufferSync(d),w=EB(y,x,f);return h.forEach(v=>t.disposeIntermediateTensorInfo(v)),t.makeTensorInfo(u.outputShape,w.dtype,w.values)}let g=new dg(d.shape,f),b=t.runWebGLProgram(g,[d,p],d.dtype);h.push(b);let m=ee({inputs:{x:b},backend:t,attrs:{shape:u.outputShape}});return h.forEach(x=>t.disposeIntermediateTensorInfo(x)),m}var UV={kernelName:bh,backendName:"webgl",kernelFunc:Hk};var VV="return float(a > b);",GV=`
  return vec4(greaterThan(a, b));
`,HV=kt({opSnippet:VV,packedOpSnippet:GV,cpuKernelImpl:RB,dtype:"bool"}),jV={kernelName:xh,backendName:"webgl",kernelFunc:HV};var KV="return float(a >= b);",qV=`
  return vec4(greaterThanEqual(a, b));
`,XV=kt({opSnippet:KV,packedOpSnippet:qV,dtype:"bool",cpuKernelImpl:AB}),YV={kernelName:Bi,backendName:"webgl",kernelFunc:XV};function ZV(n){let{inputs:e,backend:t}=n,{input:s}=e;return Gk(s,!0,t)}var QV={kernelName:Sm,backendName:"webgl",kernelFunc:ZV};var JV="return float(!isnan(x) && !isinf(x));",eG=$e({opSnippet:JV,dtype:"bool"}),tG={kernelName:Ui,backendName:"webgl",kernelFunc:eG};var nG="return float(isinf(x));",sG=$e({opSnippet:nG,dtype:"bool"}),rG={kernelName:Vi,backendName:"webgl",kernelFunc:sG};var aG="return float(isnan(x));",iG=$e({opSnippet:aG,dtype:"bool"}),oG={kernelName:Gi,backendName:"webgl",kernelFunc:iG};var lG="return float(a < b);",uG=`
  return vec4(lessThan(a, b));
`,cG=kt({opSnippet:lG,packedOpSnippet:uG,cpuKernelImpl:FB,dtype:"bool"}),hG={kernelName:wh,backendName:"webgl",kernelFunc:cG};var dG="return float(a <= b);",pG=`
  return vec4(lessThanEqual(a, b));
`,fG=kt({opSnippet:dG,packedOpSnippet:pG,cpuKernelImpl:DB,dtype:"bool"}),gG={kernelName:vh,backendName:"webgl",kernelFunc:fG};function mG(n){let{backend:e,attrs:t}=n,{start:s,stop:r,num:a}=t,i=_B(s,r,a);return e.makeTensorInfo([i.length],"float32",i)}var bG={kernelName:Cy,backendName:"webgl",kernelFunc:mG};var xG=Ca+`
  return x < 0.0 ? 0./0. : log(x);
`,yG=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,wG=$e({opSnippet:xG,packedOpSnippet:yG,cpuKernelImpl:OB}),vG={kernelName:Hi,backendName:"webgl",kernelFunc:wG};var kG=Ca+`
  return log(1.0 + x);
`,IG=$e({opSnippet:kG}),SG={kernelName:ji,backendName:"webgl",kernelFunc:IG};var CG="return float(a >= 1.0 && b >= 1.0);",$G=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,NG=kt({opSnippet:CG,packedOpSnippet:$G,dtype:"bool"}),TG={kernelName:kh,backendName:"webgl",kernelFunc:NG};var EG="return float(!(x >= 1.0));",RG=$e({opSnippet:EG}),AG={kernelName:Ih,backendName:"webgl",kernelFunc:RG};var FG="return float(a >= 1.0 || b >= 1.0);",DG=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,_G=kt({opSnippet:FG,packedOpSnippet:DG,dtype:"bool"}),OG={kernelName:Sh,backendName:"webgl",kernelFunc:_G};var pg=class{constructor(e,t,s,r,a){this.variableNames=["x"],this.outputShape=[];let i=t,o=e[3]-1;this.outputShape=e;let l,u=`float(${s}) + float(${r}) * sum`;a===.5?l=`inversesqrt(${u})`:a===1?l=`1.0/(${u})`:l=`exp(log(${u}) * float(-${a}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${i}; j <= ${i}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${o}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${l};
        setOutput(val);
      }
    `}};var fg=class{constructor(e,t,s,r,a){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let i=t,o=e[3]-1;this.outputShape=e;let l,u=`float(${s}) + float(${r}) * sum`;a===.5?l=`inversesqrt(${u})`:a===1?l=`1.0/(${u})`:l=`exp(log(${u}) * float(-${a}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${i};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${i}; j <= ${i}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${o}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${l};
        setOutput(result);
      }
    `}};var MG=n=>{let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{depthRadius:a,bias:i,alpha:o,beta:l}=s,u=z().getBool("WEBGL_PACK_NORMALIZATION")?new fg(r.shape,a,i,o,l):new pg(r.shape,a,i,o,l);return t.runWebGLProgram(u,[r],r.dtype)},LG={kernelName:Ch,backendName:"webgl",kernelFunc:MG};var gg=class{constructor(e,t,s,r,a){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=e,this.depth=e[3],this.depthRadius=t,this.bias=s,this.alpha=r,this.beta=a,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${t})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${t} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${r}) * norm + float(${s});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${r})
                * float(${a})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${a});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var zG=n=>{let{inputs:e,backend:t,attrs:s}=n,{x:r,y:a,dy:i}=e,{depthRadius:o,bias:l,alpha:u,beta:c}=s,h=new gg(r.shape,o,l,u,c);return t.runWebGLProgram(h,[r,a,i],r.dtype)},PG={kernelName:$m,backendName:"webgl",kernelFunc:zG};function BG(n,e,t,s){let r=V(e),a=V(n.shape)/r,i=ee({inputs:{x:n},attrs:{shape:[a,r]},backend:s}),o=Lr(i,n.dtype,"max",s),l=ee({inputs:{x:o},attrs:{shape:t},backend:s});return s.disposeIntermediateTensorInfo(i),s.disposeIntermediateTensorInfo(o),l}function jk(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{reductionIndices:a,keepDims:i}=s,o=r.shape.length,l=ke(a,r.shape),u=l,c=Qe(u,o),h=c!=null,d=t.shouldExecuteOnCPU([r]),p=r;if(h){if(d){let x=t.texData.get(p.dataId).values,y=new Array(o);for(let I=0;I<y.length;I++)y[I]=r.shape[c[I]];let w=kx(x,r.shape,r.dtype,c,y);p=t.makeTensorInfo(y,r.dtype);let v=t.texData.get(p.dataId);v.values=w}else p=xd(r,c,t);u=rt(u.length,o)}vt("max",u,o);let[f,g]=xt(p.shape,u),b=f;i&&(b=lt(f,l));let m;if(d){let x=t.texData.get(p.dataId).values,y=MB(x,V(g),b,r.dtype);m=t.makeTensorInfo(b,r.dtype);let w=t.texData.get(m.dataId);w.values=y}else m=BG(p,g,b,t);return h&&t.disposeIntermediateTensorInfo(p),m}var WG={kernelName:$h,backendName:"webgl",kernelFunc:jk};var UG=Ix+`
  return max(a, b);
`,VG=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Mr+`
  return result;
`,GG=kt({opSnippet:UG,packedOpSnippet:VG,cpuKernelImpl:LB}),HG={kernelName:Ki,backendName:"webgl",kernelFunc:GG};function jG(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e;_o(r,"maxPool");let{filterSize:a,strides:i,pad:o,dimRoundingMode:l}=s,u=1;k($t(i,u),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${u}'`);let c=vn(r.shape,a,i,u,o,l);if(c.filterWidth===1&&c.filterHeight===1&&Ae(c.inShape,c.outShape))return Qt({inputs:{x:r},backend:t});let h=new Sr(c,"max",!1);return t.runWebGLProgram(h,[r],r.dtype)}var KG={kernelName:Nh,backendName:"webgl",kernelFunc:jG};function qG(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{filterSize:a,strides:i,pad:o,dataFormat:l,dimRoundingMode:u}=s,c=[1,1,1],h=bs(r.shape,a,i,c,o,u,l),d=new bi(h,"max",!1);return t.runWebGLProgram(d,[r],r.dtype)}var XG={kernelName:Th,backendName:"webgl",kernelFunc:qG};var mg=class{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;let t=e.strideHeight,s=e.strideWidth,r=e.dilationHeight,a=e.effectiveFilterHeight,i=e.effectiveFilterWidth,o=a-1-e.padInfo.top,l=i-1-e.padInfo.left,u=a*i-1;this.userCode=`
      const ivec2 pads = ivec2(${o}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${a};
          wR += ${r}) {
          float dyR = float(dyRCorner + wR) / ${t}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${i}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${u} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${i} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},bg=class{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;let t=e.strideDepth,s=e.strideHeight,r=e.strideWidth,a=e.dilationDepth,i=e.dilationHeight,o=e.dilationWidth,l=e.effectiveFilterDepth,u=e.effectiveFilterHeight,c=e.effectiveFilterWidth,h=l-1-e.padInfo.front,d=u-1-e.padInfo.top,p=c-1-e.padInfo.left,f=l*u*c-1;this.userCode=`
      const ivec3 pads = ivec3(${h}, ${d}, ${p});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${l};
           wD += ${a}) {
          float dyD = float(dyDCorner + wD) / ${t}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${u};
              wR += ${i}) {
            float dyR = float(dyRCorner + wR) / ${s}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${c};
                wC += ${o}) {
              float dyC = float(dyCCorner + wC) / ${r}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${f} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${u} * ${c} +
                  wR * ${c} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function YG(n){let{inputs:e,backend:t,attrs:s}=n,{dy:r,input:a}=e,i=a,{filterSize:o,strides:l,pad:u,dimRoundingMode:c}=s,h=[1,1,1],d=bs(i.shape,o,l,h,u,c),p=new bi(d,"max",!0),f=t.runWebGLProgram(p,[i],i.dtype),g=new bg(d),b=t.runWebGLProgram(g,[r,f],i.dtype);return t.disposeIntermediateTensorInfo(f),b}var ZG={kernelName:Tm,backendName:"webgl",kernelFunc:YG};function QG(n){let{inputs:e,backend:t,attrs:s}=n,{dy:r,input:a,output:i}=e,o=a;_o([a,i],"maxPoolGrad");let{filterSize:l,strides:u,pad:c,dimRoundingMode:h}=s,d=vn(o.shape,l,u,1,c,h),p=!0,f=new Sr(d,"max",p),g=t.runWebGLProgram(f,[o],o.dtype),b=new mg(d),m=t.runWebGLProgram(b,[r,g],o.dtype);return t.disposeIntermediateTensorInfo(g),m}var JG={kernelName:Nm,backendName:"webgl",kernelFunc:QG};function eH(n,e,t,s){let r=new Sr(t,"max",!1),a=s.runWebGLProgram(r,[n],"float32");r=new Sr(t,"max",!0,!0,e);let i=s.runWebGLProgram(r,[n],"float32");return[a,i]}var tH={kernelName:$y,backendName:"webgl",kernelFunc:({inputs:n,attrs:e,backend:t})=>{let{x:s}=n,{filterSize:r,strides:a,pad:i,includeBatchInIndex:o}=e,l=t;k(s.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${s.shape.length}.`);let u=[1,1];k($t(a,u),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let c=vn(s.shape,r,a,u,i),[h,d]=eH(s,o,c,l);return[h,d]}};function nH(n,e,t,s){let r=V(e),a=V(n.shape)/r,i=ee({inputs:{x:n},attrs:{shape:[a,r]},backend:s}),o=Lr(i,"float32","mean",s),l=ee({inputs:{x:o},attrs:{shape:t},backend:s});return s.disposeIntermediateTensorInfo(i),s.disposeIntermediateTensorInfo(o),l}var sH={kernelName:Eh,backendName:"webgl",kernelFunc:({inputs:n,attrs:e,backend:t})=>{let{x:s}=n,{keepDims:r,axis:a}=e,i=t,o=s.shape.length,l=ke(a,s.shape),u=l,c=Qe(u,o),h=c!=null,d=i.shouldExecuteOnCPU([s]),p=[],f=s;if(h){if(d){let y=i.texData.get(f.dataId).values,w=new Array(o);for(let S=0;S<w.length;S++)w[S]=s.shape[c[S]];let v=kx(y,s.shape,s.dtype,c,w);f=i.makeTensorInfo(w,s.dtype);let I=i.texData.get(f.dataId);I.values=v}else f=xd(s,c,i);p.push(f),u=rt(u.length,o)}vt("sum",u,o);let[g,b]=xt(f.shape,u),m=g;r&&(m=lt(g,l));let x=nH(f,b,m,i);for(let y of p)i.disposeIntermediateTensorInfo(y);return x}};function rH(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,keepDims:i}=s,o=r.shape.length,l=ke(a,r.shape),u=l,c=Qe(u,o),h=r;c!=null&&(h=Ot({inputs:{x:r},backend:t,attrs:{perm:c}}),u=rt(u.length,r.shape.length)),vt("min",u,o);let[d,p]=xt(h.shape,u),f=V(p),g=ee({inputs:{x:h},backend:t,attrs:{shape:[-1,f]}}),b=Lr(g,g.dtype,"min",t),m;if(i){let x=lt(d,l);m=ee({inputs:{x:b},backend:t,attrs:{shape:x}})}else m=ee({inputs:{x:b},backend:t,attrs:{shape:d}});return t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(b),c!=null&&t.disposeIntermediateTensorInfo(h),m}var aH={kernelName:Rh,backendName:"webgl",kernelFunc:rH};var iH=Ix+`
  return min(a, b);
`,oH=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Mr+`
  return result;
`,lH=kt({opSnippet:iH,packedOpSnippet:oH,cpuKernelImpl:zB}),uH={kernelName:qi,backendName:"webgl",kernelFunc:lH};var xg=class{constructor(e,t,s){this.variableNames=["x"],this.outputShape=t.map((c,h)=>c[0]+e[h]+c[1]);let r=e.length,a=_e(r),i=t.map(c=>c[0]).join(","),o=t.map((c,h)=>c[0]+e[h]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,r),u=s==="reflect"?0:1;if(r===1){this.userCode=`
        int start = ${i};
        int end = ${o};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${u};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${u};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${a} start = ${a}(${i});
      ${a} end = ${a}(${o});

      void main() {
        ${a} outC = getOutputCoords();
        for (int i = 0; i < ${r}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${u};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${u};
          }
        }
        ${a} coords = outC - start;
        setOutput(getX(${l}));
      }
    `}};var yg=class{constructor(e,t,s){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t.map((f,g)=>f[0]+e[g]+f[1]);let r=e.length,a=_e(r),i=t.map(f=>f[0]).join(","),o=t.map((f,g)=>f[0]+e[g]).join(","),l=At("rc",r),u=At("source",r),c=`${l[r-1]} < ${this.outputShape[r-1]}`,h=r===1?"source":`vec2(${u.slice(-2).join()})`,d=s==="reflect"?0:1,p="";if(r===1){let f=`
        ${a} source = rc;
        if (source < start) {
          source = start * 2 - source - ${d};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${d};
        }
        source -= start;
      `;p=`
        ${a} rc = outputLoc;
        ${f}
        result[0] = getChannel(getX(${u.join()}), ${h});
        ${l[r-1]} += 1;
        if(${c}) {
          ${f}
          result[1] = getChannel(getX(${u.join()}), ${h});
        }
      `}else{let f=`
        ${a} source = rc;
        ${a} lt = ${a}(lessThan(source, start));
        ${a} gte = ${a}(greaterThanEqual(source, end));
        ${a} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${d}) +
                gte * ((end - 1) * 2 - source + ${d});
        source -= start;
      `;p=`
        ${a} rc = outputLoc;
        ${f}
        result[0] = getChannel(getX(${u.join()}), ${h});
        ${l[r-1]} += 1;
        if(${c}) {
          ${f}
          result[1] = getChannel(getX(${u.join()}), ${h});
        }
        rc = outputLoc;
        ${l[r-2]} += 1;
        if(${l[r-2]} < ${this.outputShape[r-2]}) {
          ${f}
          result[2] = getChannel(getX(${u.join()}), ${h});
          ${l[r-1]} += 1;
          if(${c}) {
            ${f}
            result[3] = getChannel(getX(${u.join()}), ${h});
          }
        }
      `}this.userCode=`
      const ${a} start = ${a}(${i});
      const ${a} end = ${a}(${o});

      void main() {
        ${a} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${p}
        setOutput(result);
      }
    `}};var cH=({inputs:n,backend:e,attrs:t})=>{let{x:s}=n,{paddings:r,mode:a}=t,i=z().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new yg(s.shape,r,a):new xg(s.shape,r,a);return e.runWebGLProgram(i,[s],s.dtype)},hH={kernelName:Ah,backendName:"webgl",kernelFunc:cH};var dH=`if (b == 0.0) return NAN;
  return mod(a, b);`,pH=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+Mr+`
  return result;
`,fH=kt({opSnippet:dH,packedOpSnippet:pH}),gH={kernelName:Xi,backendName:"webgl",kernelFunc:fH};var wg=class{constructor(e,t,s){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[e,s],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${t-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${t-1}));
      }
    `}};var mH=`
if (a == b) {
  return 1.0;
};
return a / b;`,bH=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,Kk=kt({opSnippet:mH,packedOpSnippet:bH,checkOutOfBounds:!0}),xH={kernelName:Di,backendName:"webgl",kernelFunc:Kk};var ry="return a - b;",qk=kt({opSnippet:ry,packedOpSnippet:ry,supportsComplex:!0,cpuKernelImpl:a4}),yH={kernelName:ho,backendName:"webgl",kernelFunc:qk};function Xk(n){let{inputs:e,backend:t,attrs:s}=n,{logits:r}=e,{dim:a}=s,i=ke([a],r.shape),o=jk({inputs:{x:r},backend:t,attrs:{reductionIndices:i,keepDims:!1}}),l=lt(o.shape,i),u=ee({inputs:{x:o},backend:t,attrs:{shape:l}}),c=qk({inputs:{a:r,b:u},backend:t}),h=Vk({inputs:{x:c},backend:t}),d=yd({inputs:{x:h},backend:t,attrs:{axis:i,keepDims:!1}}),p=ee({inputs:{x:d},backend:t,attrs:{shape:l}}),f=Kk({inputs:{a:h,b:p},backend:t});return t.disposeIntermediateTensorInfo(o),t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(c),t.disposeIntermediateTensorInfo(h),t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(p),f}var wH={kernelName:Xh,backendName:"webgl",kernelFunc:Xk};function vH(n){let{inputs:e,backend:t,attrs:s}=n,{logits:r}=e,{numSamples:a,seed:i,normalized:o}=s,l=o?r:Xk({inputs:{logits:r},backend:t,attrs:{dim:r.shape.length-1}}),u=l.shape[0],c=l.shape[1],h=new wg(u,c,a),d=[[i]],p=t.runWebGLProgram(h,[l],"int32",d);return o||t.disposeIntermediateTensorInfo(l),p}var kH={kernelName:Ny,backendName:"webgl",kernelFunc:vH};var IH=kn+`
  return -x;
`,SH=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function CH(n){let{inputs:e,backend:t}=n,{x:s}=e;if(t.shouldExecuteOnCPU([s])){let a=t.texData.get(s.dataId),[i,o]=BB(a.values,s.shape,s.dtype);return t.makeTensorInfo(o,s.dtype,i)}let r;return z().getBool("WEBGL_PACK_UNARY_OPERATIONS")?r=new Hn(s.shape,SH):r=new xn(s.shape,IH),t.runWebGLProgram(r,[s],s.dtype)}var $H={kernelName:Fh,backendName:"webgl",kernelFunc:CH};var NH=Cb;function TH(n){tn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:s}=n,{boxes:r,scores:a}=e,{maxOutputSize:i,iouThreshold:o,scoreThreshold:l}=s,u=t.readSync(r.dataId),c=t.readSync(a.dataId),{selectedIndices:h}=NH(u,c,i,o,l);return t.makeTensorInfo([h.length],"int32",new Int32Array(h))}var EH={kernelName:Em,backendName:"webgl",kernelFunc:TH};var RH=$b;function AH(n){tn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:s}=n,{boxes:r,scores:a}=e,{maxOutputSize:i,iouThreshold:o,scoreThreshold:l,padToMaxOutputSize:u}=s,c=t.readSync(r.dataId),h=t.readSync(a.dataId),{selectedIndices:d,validOutputs:p}=RH(c,h,i,o,l,u);return[t.makeTensorInfo([d.length],"int32",new Int32Array(d)),t.makeTensorInfo([],"int32",new Int32Array([p]))]}var FH={kernelName:Rm,backendName:"webgl",kernelFunc:AH};var DH=Nb;function _H(n){tn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:s}=n,{boxes:r,scores:a}=e,{maxOutputSize:i,iouThreshold:o,scoreThreshold:l,softNmsSigma:u}=s,c=t.readSync(r.dataId),h=t.readSync(a.dataId),d=i,p=o,f=l,g=u,{selectedIndices:b,selectedScores:m}=DH(c,h,d,p,f,g);return[t.makeTensorInfo([b.length],"int32",new Int32Array(b)),t.makeTensorInfo([m.length],"float32",new Float32Array(m))]}var OH={kernelName:Am,backendName:"webgl",kernelFunc:_H};var vg=class{constructor(e,t,s,r){this.variableNames=["indices"],this.outputShape=[e,t],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${r}), float(${s}),
                      float(index == coords.y)));
      }
    `}};var MH=n=>{let{inputs:e,backend:t,attrs:s}=n,{indices:r}=e,{dtype:a,depth:i,onValue:o,offValue:l}=s,u=V(r.shape),c=new vg(u,i,o,l),h=ee({inputs:{x:r},backend:t,attrs:{shape:[u]}}),d=t.runWebGLProgram(c,[h],a);t.disposeIntermediateTensorInfo(h);let p=[...r.shape,i],f=ee({inputs:{x:d},backend:t,attrs:{shape:p}});return t.disposeIntermediateTensorInfo(d),f},LH={kernelName:Oh,backendName:"webgl",kernelFunc:MH};function Xc(n){let{inputs:e,backend:t}=n,{x:s}=e;if(s.dtype==="complex64"){let r=Mo({inputs:{input:s},backend:t}),a=Xc({inputs:{x:r},backend:t}),i=wd({inputs:{input:s},backend:t}),o=Xc({inputs:{x:i},backend:t}),l=Xs({inputs:{real:a,imag:o},backend:t});return t.disposeIntermediateTensorInfo(r),t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(o),l}else return Lo({attrs:{shape:s.shape,dtype:s.dtype,value:s.dtype==="string"?"":0},backend:t})}var zH={kernelName:Qh,backendName:"webgl",kernelFunc:Xc};function Yk(n){let{inputs:e,backend:t}=n,{x:s}=e;if(s.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(s.dtype==="complex64"){let r=Mo({inputs:{input:s},backend:t}),a=Yk({inputs:{x:r},backend:t}),i=wd({inputs:{input:s},backend:t}),o=Xc({inputs:{x:i},backend:t}),l=Xs({inputs:{real:a,imag:o},backend:t});return t.disposeIntermediateTensorInfo(r),t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(o),l}else return Lo({attrs:{shape:s.shape,dtype:s.dtype,value:1},backend:t})}var PH={kernelName:_h,backendName:"webgl",kernelFunc:Yk};function BH(n){let{inputs:e,backend:t,attrs:s}=n,{axis:r}=s;if(e.length===1)return ig({inputs:{input:e[0]},backend:t,attrs:{dim:r}});let a=e[0].shape,i=e[0].dtype;e.forEach(c=>{Zg(a,c.shape,"All tensors passed to stack must have matching shapes"),k(i===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let o=[],l=e.map(c=>{let h=ig({inputs:{input:c},backend:t,attrs:{dim:r}});return o.push(h),h}),u=Pk({inputs:l,backend:t,attrs:{axis:r}});return o.forEach(c=>t.disposeIntermediateTensorInfo(c)),u}var WH={kernelName:Mh,backendName:"webgl",kernelFunc:BH};var kg=class{constructor(e,t,s){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((u,c)=>u[0]+e[c]+u[1]);let r=e.length,a=_e(r),i=t.map(u=>u[0]).join(","),o=t.map((u,c)=>u[0]+e[c]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,r);if(r===1){this.userCode=`
        int start = ${i};
        int end = ${o};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${a} start = ${a}(${i});
      ${a} end = ${a}(${o});

      void main() {
        ${a} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${a} coords = outC - start;
          setOutput(getX(${l}));
        }
      }
    `}};var Ig=class{constructor(e,t,s){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((g,b)=>g[0]+e[b]+g[1]);let r=e.length,a=_e(r),i=t.map(g=>g[0]).join(","),o=t.map((g,b)=>g[0]+e[b]).join(","),l=At("rc",r),u=At("source",r),c=`${l[r-1]} < ${this.outputShape[r-1]}`,h=r===1?"source":`vec2(${u.slice(-2).join()})`,d=[`${a} rc = outputLoc;`,`${l[r-1]} += 1;
       if(${c}) {
      `,r===1?"":`}
       rc = outputLoc;
       ${l[r-2]} += 1;
       if(${l[r-2]} < ${this.outputShape[r-2]}) {`,r===1?"":`  ${l[r-1]} += 1;
         if(${c}) {`],p=r===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",f="";for(let g=0,b=r===1?2:4;g<b;g++)f+=`
        ${d[g]}
        if (${p}) {
          result[${g}] = float(value);
        } else {
          ${a} source = rc - start;
          result[${g}] = getChannel(getX(${u.join()}), ${h});
        }
      `;f+=r===1?"} ":"}}",this.userCode=`
      const ${a} start = ${a}(${i});
      const ${a} end = ${a}(${o});

      void main() {
        ${a} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var Zk=n=>{let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{paddings:a,constantValue:i}=s;if(V(r.shape)===0){let u=a.map((c,h)=>c[0]+r.shape[h]+c[1]);return Lo({backend:t,attrs:{shape:u,value:i,dtype:r.dtype}})}let o=z().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Ig(r.shape,a,i):new kg(r.shape,a,i),l=[[i]];return t.runWebGLProgram(o,[r],r.dtype,l)},UH={kernelName:Lh,backendName:"webgl",kernelFunc:Zk};var VH=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,GH=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+Mr+`
  return result;
`,HH=kt({opSnippet:VH,packedOpSnippet:GH}),jH={kernelName:Zi,backendName:"webgl",kernelFunc:HH};function KH(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{axis:a,keepDims:i}=s,o=r.shape.length,l=[],u=ke(a,r.shape),c=u,h=Qe(c,o),d=r;h!=null&&(d=Ot({inputs:{x:r},backend:t,attrs:{perm:h}}),c=rt(c.length,o),l.push(d)),vt("prod",c,o);let p;if(t.shouldExecuteOnCPU([d])){let f=t.texData.get(d.dataId).values,{outVals:g,outShape:b,outDtype:m}=UB(d.shape,d.dtype,f,c);p=t.makeTensorInfo(b,m,g)}else{let[f,g]=xt(d.shape,c),b=V(g),m=ee({inputs:{x:d},backend:t,attrs:{shape:[-1,b]}}),x=Gm(r.dtype),y=Lr(m,x,"prod",t);p=ee({inputs:{x:y},backend:t,attrs:{shape:f}}),l.push(m),l.push(y)}if(i){l.push(p);let f=lt(p.shape,u);p=ee({inputs:{x:p},backend:t,attrs:{shape:f}})}return l.forEach(f=>t.disposeIntermediateTensorInfo(f)),p}var qH={kernelName:Ph,backendName:"webgl",kernelFunc:KH};function XH(n){let{inputs:e,backend:t,attrs:s}=n,{paramsNestedSplits:r,paramsDenseValues:a,indices:i}=e,{outputRaggedRank:o}=s,l=r.map(m=>t.readSync(m.dataId)),u=r.map(m=>m.shape),c=t.readSync(a.dataId),h=t.readSync(i.dataId),[d,p,f]=VB(l,u,c,a.shape,a.dtype,h,i.shape,o),g=d.map(m=>t.makeTensorInfo([m.length],"int32",m)),b=t.makeTensorInfo(f,a.dtype,p);return g.concat([b])}var YH={kernelName:Ty,backendName:"webgl",kernelFunc:XH};function ZH(n){let{inputs:e,backend:t}=n,{starts:s,limits:r,deltas:a}=e,i=t.readSync(s.dataId),o=t.readSync(r.dataId),l=t.readSync(a.dataId),[u,c]=GB(i,s.shape,s.dtype,o,r.shape,l,a.shape),h=t.makeTensorInfo([u.length],"int32",u),d=t.makeTensorInfo([c.length],s.dtype,c);return[h,d]}var QH={kernelName:Ey,backendName:"webgl",kernelFunc:ZH};function JH(n){let{inputs:e,backend:t,attrs:s}=n,{shape:r,values:a,defaultValue:i,rowPartitionTensors:o}=e,{rowPartitionTypes:l}=s,u=t.readSync(r.dataId),c=t.readSync(a.dataId),h=t.readSync(i.dataId),d=o.map(b=>t.readSync(b.dataId)),p=o.map(b=>b.shape),[f,g]=HB(u,r.shape,c,a.shape,a.dtype,h,i.shape,d,p,l);return t.makeTensorInfo(f,a.dtype,g)}var e6={kernelName:Ry,backendName:"webgl",kernelFunc:JH};var Qk=n=>{let{backend:e,attrs:t}=n,{start:s,stop:r,step:a,dtype:i}=t,o=jB(s,r,a,i);return e.makeTensorInfo([o.length],i,o)},t6={kernelName:Fm,backendName:"webgl",kernelFunc:Qk};var n6="return 1.0 / x;",s6=$e({opSnippet:n6}),r6={kernelName:Qi,backendName:"webgl",kernelFunc:s6};var a6=kn+`
  return (x < 0.0) ? 0.0 : x;
`,i6=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,o6=$e({opSnippet:a6,packedOpSnippet:i6}),l6={kernelName:Ji,backendName:"webgl",kernelFunc:o6};var u6=kn+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,c6=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,h6=$e({opSnippet:u6,packedOpSnippet:c6}),d6={kernelName:eo,backendName:"webgl",kernelFunc:h6};var Sg=class{constructor(e,t,s,r,a){this.variableNames=["A"],this.outputShape=[];let[i,o,l,u]=e;this.outputShape=[i,t,s,u];let c=[r&&t>1?o-1:o,r&&s>1?l-1:l],h=[r&&t>1?t-1:t,r&&s>1?s-1:s],d;a?d="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":d="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/h[0]},
          ${c[1]/h[1]});
      const vec2 inputShapeRC = vec2(${o}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${d};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var Cg=class{constructor(e,t,s,r,a){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,o,l,u]=e;this.outputShape=[i,t,s,u];let c=[r&&t>1?o-1:o,r&&s>1?l-1:l],h=[r&&t>1?t-1:t,r&&s>1?s-1:s],d;a?d="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":d="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/h[0]},
          ${c[1]/h[1]},
          ${c[1]/h[1]});
      const vec3 inputShapeRC = vec3(${o}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${d};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${u-1};
        bool hasNextRow = coords.z < ${s-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function p6(n){let{inputs:e,backend:t,attrs:s}=n,{images:r}=e,{alignCorners:a,halfPixelCenters:i,size:o}=s,[l,u]=o,c=z().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Cg(r.shape,l,u,a,i):new Sg(r.shape,l,u,a,i);return t.runWebGLProgram(c,[r],"float32")}var f6={kernelName:Uh,backendName:"webgl",kernelFunc:p6};var $g=class{constructor(e,t,s){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;let[,r,a]=t,[,i,o]=e,l=[s&&i>1?r-1:r,s&&o>1?a-1:a],u=[s&&i>1?i-1:i,s&&o>1?o-1:o],c=l[0]/u[0],h=l[1]/u[1],d=1/c,p=1/h,f=Math.ceil(d)*2+2,g=Math.ceil(p)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${h});

        const float invHeightScale = float(${d});
        const float invWidthScale = float(${p});

        const int winHeight = int(${f});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${o}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${r-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${a-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function g6(n){let{inputs:e,backend:t,attrs:s}=n,{images:r,dy:a}=e,{alignCorners:i}=s,o=new $g(a.shape,r.shape,i);return t.runWebGLProgram(o,[a],a.dtype)}var m6={kernelName:Om,backendName:"webgl",kernelFunc:g6};var Ng=class{constructor(e,t,s,r,a){this.variableNames=["A"],this.outputShape=[];let[i,o,l,u]=e;this.outputShape=[i,t,s,u];let c=[r&&t>1?o-1:o,r&&s>1?l-1:l],h=[r&&t>1?t-1:t,r&&s>1?s-1:s],d=r?"0.5":"0.0",p;a?p="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":p="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/h[0]},
          ${c[1]/h[1]});
      const vec2 inputShapeRC = vec2(${o}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${p};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${d})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var Tg=class{constructor(e,t,s,r,a){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,o,l,u]=e;this.outputShape=[i,t,s,u];let c=[r&&t>1?o-1:o,r&&s>1?l-1:l],h=[r&&t>1?t-1:t,r&&s>1?s-1:s],d=r?"0.5":"0.0",p;a?p="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":p="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/h[0]},
          ${c[1]/h[1]},
          ${c[1]/h[1]});
      const vec3 inputShapeRC = vec3(${o}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${p};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${d})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${u-1};
        bool hasNextRow = coords.z < ${s-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function b6(n){let{inputs:e,backend:t,attrs:s}=n,{images:r}=e,{alignCorners:a,halfPixelCenters:i,size:o}=s,[l,u]=o,c=z().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Tg(r.shape,l,u,a,i):new Ng(r.shape,l,u,a,i);return t.runWebGLProgram(c,[r],r.dtype)}var x6={kernelName:Wh,backendName:"webgl",kernelFunc:b6};var Eg=class{constructor(e,t,s){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;let[,r,a]=t,[,i,o]=e,l=[s&&i>1?r-1:r,s&&o>1?a-1:a],u=[s&&i>1?i-1:i,s&&o>1?o-1:o],c=l[0]/u[0],h=l[1]/u[1],d=1/c,p=1/h,f=Math.ceil(d)*2+2,g=Math.ceil(p)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${h});

        const float invHeightScale = float(${d});
        const float invWidthScale = float(${p});

        const int winHeight = int(${f});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${o}) {
              continue;
            }

            float sourceFracRow =
              float(${l[0]}) *
                (float(dyR) / float(${u[0]}));

            float sourceFracCol =
                float(${l[1]}) *
                  (float(dyC) / float(${u[1]}));

            int sourceNearestRow = int(min(
                float(int(${r}) - 1),
                ${s} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${a}) - 1),
                ${s} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function y6(n){let{inputs:e,backend:t,attrs:s}=n,{images:r,dy:a}=e,{alignCorners:i}=s,o=new Eg(a.shape,r.shape,i);return t.runWebGLProgram(o,[a],a.dtype)}var w6={kernelName:_m,backendName:"webgl",kernelFunc:y6};var Rg=class{constructor(e,t){this.variableNames=["x"];let s=e.length;if(s>4)throw new Error(`WebGL backend: Reverse of rank-${s} tensor is not yet supported`);if(this.outputShape=e,s===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${e[0]} - coord - 1));
        }
      `;return}let r=o=>t.indexOf(o)!==-1&&e[o]!==1?`${e[o]} - coords[${o}] - 1`:`coords[${o}]`,a=e.map((o,l)=>r(l)).join(","),i=_e(s);this.userCode=`
      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${a}));
      }
    `}};var Ag=class{constructor(e,t){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let s=e.length;if(s>4)throw new Error(`WebGL backend: Reverse of rank-${s} tensor is not yet supported`);this.outputShape=e;let r=At("rc",s),a=`${r[s-1]} + 1 < ${this.outputShape[s-1]}`,i=`${r[s-2]} + 1 < ${this.outputShape[s-2]}`,o=_e(s);s===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${e[0]} - rc - 1),
            ${e[0]} - rc - 1);
          if(${a}){
              result.g = getChannel(getX(${e[0]} - (rc  + 1) - 1),
                ${e[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${o} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${l(r.slice())};
          if(${a}){
            result.g = ${u(r.slice())};
          }
          if(${i}) {
            result.b = ${c(r.slice())};
            if(${a}) {
              result.a = ${h(r.slice())};
            }
          }
          setOutput(result);
        }
    `;function l(f){return d(f)}function u(f){return f[s-1]="("+f[s-1]+" + 1)",d(f)}function c(f){return f[s-2]="("+f[s-2]+" + 1)",d(f)}function h(f){return f[s-1]="("+f[s-1]+" + 1)",f[s-2]="("+f[s-2]+" + 1)",d(f)}function d(f){let g=e.map((x,y)=>p(y,f)),b=g.join(","),m=g.slice(-2).join(",");return`getChannel(getX(${b}), vec2(${m}))`}function p(f,g){return t.indexOf(f)!==-1&&e[f]!==1?`${e[f]} - ${g[f]} - 1`:`${g[f]}`}}};function v6(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{dims:a}=s,i=r.shape.length,o=ke(a,r.shape);if(i===0)return Qt({inputs:{x:r},backend:t});let l=z().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Ag(r.shape,o):new Rg(r.shape,o);return t.runWebGLProgram(l,[r],r.dtype)}var k6={kernelName:Vh,backendName:"webgl",kernelFunc:v6};var Fg=class{constructor(e,t){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let s=e[1],r=e[2];this.outputShape=e;let a="";typeof t=="number"?a=`float outputValue = ${t.toFixed(2)};`:a=`
        vec3 fill = vec3(${t.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${a}
          if(coordX >= 0 && coordX < ${r} && coordY >= 0 && coordY < ${s}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var I6={kernelName:Um,backendName:"webgl",kernelFunc:({inputs:n,attrs:e,backend:t})=>{let{image:s}=n,{radians:r,fillValue:a,center:i}=e,o=t,l=new Fg(s.shape,a),[u,c]=Lb(i,s.shape[1],s.shape[2]),h=[[u,c,Math.sin(r),Math.cos(r)]];return o.runWebGLProgram(l,[s],s.dtype,h)}};var S6=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,C6=$e({opSnippet:S6}),$6={kernelName:to,backendName:"webgl",kernelFunc:C6};var N6="return inversesqrt(x);",T6=$e({opSnippet:N6,cpuKernelImpl:KB}),E6={kernelName:no,backendName:"webgl",kernelFunc:T6};var yi=class{constructor(e,t,s,r,a,i,o=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=i;let u=_e(a.length),c=_e(i.length),h="";s===1?h="i":s===2&&(h="i, j");let d=`getIndices(${h})`,p="";r===1?p="i":r===2&&(p="i, coords[1]");let f=`getUpdates(${p})`,g="";l&&(g="coords[0], coords[1]");let b=`getDefaultValue(${g})`,m=t>1?"strides[j]":"strides";this.userCode=`
        ${u} strides = ${u}(${a});

        void main() {
          ${c} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${e}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${t}; j++) {
              int index = round(${d});
              flattenedIndex += index * ${m};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${f};
              found = true;
            }
          }
          setOutput(mix(${b}, sum, float(found)));
        }
      `}};var Dg=class{constructor(e,t,s,r,a,i,o=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=i;let u=_e(a.length),c=_e(i.length),h="";s===1?h="i":s===2&&(h="i, j");let d=`getIndices(${h})`,p="";r===1?p="i":r===2&&(p="i, coords[1]");let f=`getUpdates(${p})`,g="";l&&(g="coords[0], coords[1]");let b=`getDefaultValue(${g})`,m=t>1?"strides[j]":"strides",x=t>1?"strides[j + 1]":"strides";this.userCode=`
        ${u} strides = ${u}(${a});

        void main() {
          ${c} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${e}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${t}; j+=2) {
              ivec4 index = round(${d});
              flattenedIndex += index.xz * ${m};
              if (j + 1 < ${t}) {
                flattenedIndex += index.yw * ${x};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${f};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${b}, sum, found));
        }
      `}};function R6(n){let{inputs:e,backend:t,attrs:s}=n,{indices:r,updates:a}=e,{shape:i}=s,{sliceRank:o,numUpdates:l,sliceSize:u,strides:c,outputSize:h}=Fr(a,r,i),d=[h/u,u];if(h===0)return t.makeTensorInfo(i,r.dtype);let p=ee({inputs:{x:r},backend:t,attrs:{shape:[l,o]}}),f=ee({inputs:{x:a},backend:t,attrs:{shape:[l,u]}}),g=t.makeTensorInfo([],"float32",new Float32Array([0])),b;z().getBool("WEBGL_PACK")?b=new Dg(l,o,p.shape.length,f.shape.length,c,d):b=new yi(l,o,p.shape.length,f.shape.length,c,d);let m=t.runWebGLProgram(b,[f,p,g],f.dtype),x=ee({inputs:{x:m},backend:t,attrs:{shape:i}});return t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(g),x}var A6={kernelName:Ay,backendName:"webgl",kernelFunc:R6};var _g=class{constructor(e,t,s,r){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[e,s];let a="while (left < right) {",i=`for (int i = 0; i < ${Math.ceil(Math.log2(t+1))}; ++i) { if (left >= right) break;`,o=z().getNumber("WEBGL_VERSION")===2?a:i,l=r==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${o}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${l} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function F6(n){let{inputs:e,backend:t,attrs:s}=n,{sortedSequence:r,values:a}=e,{side:i}=s,o=new _g(r.shape[0],r.shape[1],a.shape[1],i),l=[[r.shape[1]]];return t.runWebGLProgram(o,[r,a],"int32",l)}var D6={kernelName:Dy,backendName:"webgl",kernelFunc:F6};var Og=class{constructor(e,t,s){this.variableNames=["c","a","b"],this.outputShape=t;let r,a;if(s>4)throw Error(`Where for rank ${s} is not yet supported`);if(s===1)a="resRC",r="resRC";else{let o=["resRC.x","resRC.y","resRC.z","resRC.w"],l=[],u=[];for(let c=0;c<t.length;c++)u.push(`${o[c]}`),c<e&&l.push(`${o[c]}`);r=l.join(),a=u.join()}let i=_e(s);this.userCode=`
      void main() {
        ${i} resRC = getOutputCoords();
        float cVal = getC(${r});
        if (cVal >= 1.0) {
          setOutput(getA(${a}));
        } else {
          setOutput(getB(${a}));
        }
      }
    `}};function _6(n){let{inputs:e,backend:t}=n,{condition:s,t:r,e:a}=e,i=new Og(s.shape.length,r.shape,r.shape.length);return t.runWebGLProgram(i,[s,r,a],Yt(r.dtype,a.dtype))}var O6={kernelName:Gh,backendName:"webgl",kernelFunc:_6};var M6=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${ld};
  float scale = ${ud};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,L6=$e({opSnippet:M6}),z6={kernelName:so,backendName:"webgl",kernelFunc:L6};var P6=Ca+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,B6=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,W6=$e({opSnippet:P6,packedOpSnippet:B6,cpuKernelImpl:XB}),U6={kernelName:oo,backendName:"webgl",kernelFunc:W6};var V6=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,G6=$e({opSnippet:V6}),H6={kernelName:io,backendName:"webgl",kernelFunc:G6};var j6=Ca+`
  return sin(x);
`,K6=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${Mr}
  return result;
`,q6=$e({opSnippet:j6,packedOpSnippet:K6}),X6={kernelName:ro,backendName:"webgl",kernelFunc:q6};var Y6=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,Z6=$e({opSnippet:Y6}),Q6={kernelName:ao,backendName:"webgl",kernelFunc:Z6};var J6=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,e5=$e({opSnippet:J6}),t5={kernelName:lo,backendName:"webgl",kernelFunc:e5};var n5=n=>{let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{blockShape:a,paddings:i}=s;k(r.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let o=a.reduce((m,x)=>m*x),l=[[0,0]];l.push(...i);for(let m=1+a.length;m<r.shape.length;++m)l.push([0,0]);let u=[],c=Zk({inputs:{x:r},backend:t,attrs:{paddings:l,constantValue:0}}),h=Co(c.shape,a,o,!1),d=$o(h.length,a.length,!1),p=No(c.shape,a,o,!1),f=ee({inputs:{x:c},backend:t,attrs:{shape:h}}),g=Ot({inputs:{x:f},backend:t,attrs:{perm:d}}),b=ee({inputs:{x:g},backend:t,attrs:{shape:p}});return u.push(c),u.push(f),u.push(g),u.forEach(m=>t.disposeIntermediateTensorInfo(m)),b},s5={kernelName:Kh,backendName:"webgl",kernelFunc:n5};function r5(n){let{inputs:e,backend:t}=n,{indices:s,values:r,denseShape:a,defaultValue:i}=e;if(a.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${a.shape}`);if(s.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${s.shape}`);if(r.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${r.shape}`);if(i.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${i.shape}`);let o=t.readSync(s.dataId),l=t.readSync(r.dataId),u=t.readSync(a.dataId),c=t.readSync(i.dataId)[0],[h,d,p,f,g]=ZB(o,s.shape,s.dtype,l,r.dtype,u,c);return[t.makeTensorInfo(d,s.dtype,h),t.makeTensorInfo([d[0]],r.dtype,p),t.makeTensorInfo([f.length],"bool",new Uint8Array(f.map(b=>Number(b)))),t.makeTensorInfo([g.length],s.dtype,new Int32Array(g))]}var a5={kernelName:_y,backendName:"webgl",kernelFunc:r5};function i5(n){let{inputs:e,backend:t}=n,{inputIndices:s,inputShape:r,newShape:a}=e;if(s.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${s.shape}`);if(r.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${r.shape}`);if(a.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${a.shape}`);let i=Array.from(t.readSync(r.dataId)),o=t.readSync(s.dataId),l=Array.from(t.readSync(a.dataId)),[u,c,h]=QB(o,s.shape,s.dtype,i,l);return[t.makeTensorInfo(c,s.dtype,u),t.makeTensorInfo([h.length],a.dtype,new Int32Array(h))]}var o5={kernelName:Oy,backendName:"webgl",kernelFunc:i5};function l5(n){let{inputs:e,backend:t}=n,{data:s,indices:r,segmentIds:a}=e;if(s.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(r.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${r.shape}`);if(a.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${a.shape}`);let i=t.readSync(s.dataId),o=t.readSync(r.dataId),l=t.readSync(a.dataId),[u,c]=Tk(i,s.shape,s.dtype,o,l,!0);return t.makeTensorInfo(c,s.dtype,u)}var u5={kernelName:My,backendName:"webgl",kernelFunc:l5};function c5(n){let{inputs:e,backend:t}=n,{data:s,indices:r,segmentIds:a}=e;if(s.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(r.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${r.shape}`);if(a.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${a.shape}`);let i=t.readSync(s.dataId),o=t.readSync(r.dataId),l=t.readSync(a.dataId),[u,c]=Tk(i,s.shape,s.dtype,o,l);return t.makeTensorInfo(c,s.dtype,u)}var h5={kernelName:Ly,backendName:"webgl",kernelFunc:c5};function d5(n){let{inputs:e,backend:t,attrs:s}=n,{sparseIndices:r,sparseValues:a,defaultValue:i}=e,{outputShape:o}=s,{sliceRank:l,numUpdates:u,sliceSize:c,strides:h,outputSize:d}=Fr(a,r,o),p=!1;if(a.dtype==="string"){let m=t.bufferSync(r),x=t.bufferSync(a),y=As(t.readSync(i.dataId)[0]),w=qB(m,x,o,d,c,u,l,h,y,p);return t.makeTensorInfo(o,w.dtype,w.values)}let f=new yi(u,l,r.shape.length,a.shape.length,h,[d,1],p),g=t.runWebGLProgram(f,[a,r,i],a.dtype),b=ee({inputs:{x:g},backend:t,attrs:{shape:o}});return t.disposeIntermediateTensorInfo(g),b}var p5={kernelName:zy,backendName:"webgl",kernelFunc:d5};function f5(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{numOrSizeSplits:a,axis:i}=s,o=ke(i,r.shape)[0],l=Qb(r,a,o),u=r.shape.length,c=new Array(u).fill(0),h=r.shape.slice();return l.map(d=>{let p=[...h];p[o]=d;let f=$a({inputs:{x:r},backend:t,attrs:{begin:c,size:p}});return c[o]+=d,f})}var g5={kernelName:qh,backendName:"webgl",kernelFunc:f5};var ay="return sqrt(x);",m5=$e({opSnippet:ay,packedOpSnippet:ay,cpuKernelImpl:JB}),b5={kernelName:uo,backendName:"webgl",kernelFunc:m5};var x5="return x * x;",y5=$e({opSnippet:x5}),w5={kernelName:Mm,backendName:"webgl",kernelFunc:y5};var iy="return (a - b) * (a - b);",v5=kt({opSnippet:iy,packedOpSnippet:iy}),k5={kernelName:co,backendName:"webgl",kernelFunc:v5};function I5(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e;if(r.dtype!=="string")throw new Error("Input must be of datatype string");let a=t.readSync(r.dataId),i=ds(a),o=e4(i,"string",s);return t.makeTensorInfo(r.shape,"string",o)}var S5={kernelName:Lm,backendName:"webgl",kernelFunc:I5};function C5({inputs:n,attrs:e,backend:t}){let{x:s}=n,r=kn+`
    return x > 0.0 ? 1.0 : float(${e.alpha});
  `,a=new xn(s.shape,r);return t.runWebGLProgram(a,[s],s.dtype)}var $5={kernelName:mo,backendName:"webgl",kernelFunc:C5};var Mg=class{constructor(e,t,s){this.variableNames=["x"],this.outputShape=s;let r=s.length,a=_e(s.length),i=_e(s.length),o="";if(r===1)o="coords * strides + begin";else{let l=0;o=s.map((u,c)=>(l++,s.length===1?`coords * strides[${c}] + begin[${c}]`:`coords[${l-1}] * strides[${c}] + begin[${c}]`)).join(",")}this.userCode=`
      ${a} begin = ${a}(${e});
      ${a} strides = ${a}(${t});

      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${o}));
      }
    `}};function N5(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{begin:a,end:i,strides:o,beginMask:l,endMask:u,ellipsisMask:c,newAxisMask:h,shrinkAxisMask:d}=s,{finalShapeSparse:p,finalShape:f,isIdentity:g,sliceDim0:b,isSimpleSlice:m,begin:x,end:y,strides:w}=_b(r.shape,a,i,o,l,u,c,h,d),v;if(g)v=ee({inputs:{x:r},backend:t,attrs:{shape:f}});else if(b||m){k(r.shape.length>=1,()=>`Input must have rank at least 1, got: ${r.shape.length}`);let S=Ab(x,y,w),C=$a({inputs:{x:r},backend:t,attrs:{begin:x,size:S}});v=ee({inputs:{x:C},backend:t,attrs:{shape:f}}),t.disposeIntermediateTensorInfo(C)}else if(t.shouldExecuteOnCPU([r])){let S=t.readSync(r.dataId),C=ve(r.shape,r.dtype,S),$=t4(p,C,w,x);v=t.makeTensorInfo(f,r.dtype,$.values)}else{let S=new Mg(x,w,p);v=t.runWebGLProgram(S,[r],r.dtype)}let I=ee({inputs:{x:v},backend:t,attrs:{shape:f}});return t.disposeIntermediateTensorInfo(v),I}var T5={kernelName:zm,backendName:"webgl",kernelFunc:N5};function E5(n){let{inputs:e,backend:t,attrs:s}=n,{separator:r,nGramWidths:a,leftPad:i,rightPad:o,padWidth:l,preserveShortSequences:u}=s,{data:c,dataSplits:h}=e,d=t.readSync(c.dataId),p=t.readSync(h.dataId),[f,g]=n4(d,p,r,a,i,o,l,u);return[t.makeTensorInfo([f.length],"string",f),t.makeTensorInfo(h.shape,"int32",g)]}var R5={kernelName:Py,backendName:"webgl",kernelFunc:E5};function A5(n){let{inputs:e,backend:t,attrs:s}=n,{skipEmpty:r}=s,{input:a,delimiter:i}=e;if(a.dtype!=="string")throw new Error("Input must be of datatype string");if(a.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${a.shape}`);if(i.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let o=t.readSync(a.dataId),l=t.readSync(i.dataId)[0],[u,c,h]=s4(o,l,r),d=c.length;return[t.makeTensorInfo([d,2],"int32",u),t.makeTensorInfo([d],"string",c),t.makeTensorInfo([2],"int32",new Int32Array(h))]}var F5={kernelName:By,backendName:"webgl",kernelFunc:A5};function D5(n){let{inputs:e,backend:t,attrs:s}=n,{numBuckets:r}=s,{input:a}=e;if(a.dtype!=="string")throw new Error("Input must be of datatype string");if(r<=0)throw new Error("Number of buckets must be at least 1");let i=t.readSync(a.dataId),o=r4(i,r);return t.makeTensorInfo(a.shape,"int32",o)}var _5={kernelName:Wy,backendName:"webgl",kernelFunc:D5};var O5="return tan(x);",M5=$e({opSnippet:O5}),L5={kernelName:po,backendName:"webgl",kernelFunc:M5};var z5=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,P5=$e({opSnippet:z5}),B5={kernelName:fo,backendName:"webgl",kernelFunc:P5};function W5(n){let{inputs:e,backend:t,attrs:s}=n,{tensor:r,indices:a,updates:i}=e,{sliceRank:o,numUpdates:l,sliceSize:u,strides:c,outputSize:h}=Fr(i,a,r.shape),d=[h/u,u];if(h===0)return t.makeTensorInfo(r.shape,a.dtype);let p=ee({inputs:{x:a},backend:t,attrs:{shape:[l,o]}}),f=ee({inputs:{x:i},backend:t,attrs:{shape:[l,u]}}),g=ee({inputs:{x:r},backend:t,attrs:{shape:d}}),b=new yi(l,o,p.shape.length,f.shape.length,c,d,!1,!0),m=t.runWebGLProgram(b,[f,p,g],g.dtype),x=ee({inputs:{x:m},backend:t,attrs:{shape:r.shape}});return t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(m),x}var U5={kernelName:Fy,backendName:"webgl",kernelFunc:W5};var Lg=class{constructor(e,t){this.variableNames=["A"];let s=new Array(e.length);for(let i=0;i<s.length;i++)s[i]=e[i]*t[i];this.outputShape=s,this.rank=s.length;let r=_e(this.rank),a=V5(e);this.userCode=`
      void main() {
        ${r} resRC = getOutputCoords();
        setOutput(getA(${a}));
      }
    `}};function V5(n){let e=n.length;if(e>5)throw Error(`Tile for rank ${e} is not yet supported`);if(e===1)return`imod(resRC, ${n[0]})`;let t=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],s=[];for(let r=0;r<n.length;r++)s.push(`imod(${t[r]}, ${n[r]})`);return s.join()}function Jk(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{reps:a}=s;if(r.dtype==="string"||r.shape.length>5){let o=t.readSync(r.dataId),l=r.dtype==="string"?o.map(h=>As(h)):o,u=ve(r.shape,r.dtype,l),c=i4(u,a);return t.makeTensorInfo(c.shape,c.dtype,c.values)}let i=new Lg(r.shape,a);return t.runWebGLProgram(i,[r],r.dtype)}var G5={kernelName:go,backendName:"webgl",kernelFunc:Jk},zg=class{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=e,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},Pg=class{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=e,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function Qs(n,e){e!==null&&n.disposeIntermediateTensorInfo(e)}function oy(n){let e=1;for(;e<n;)e*=2;return e}function H5(n){let{inputs:e,backend:t,attrs:s}=n,{x:r}=e,{k:a,sorted:i}=s,o=z().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),l=z().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),u=r.shape,c=u[u.length-1];if(t.shouldExecuteOnCPU([r])||c<o||a>l){let $=t.readSync(r.dataId),[T,O]=o4($,u,r.dtype,a,i);return[t.makeTensorInfo(T.shape,T.dtype,T.values),t.makeTensorInfo(O.shape,O.dtype,O.values)]}if(a===0)return u[u.length-1]=0,[t.makeTensorInfo(u,r.dtype,[]),t.makeTensorInfo(u,"int32",[])];if(c===1)return[r,Lo({attrs:{shape:u,dtype:"int32",value:0},backend:t})];let h=t.texData.get(r.dataId),d=h!==null&&h.isPacked,p=d?t.unpackTensor(r):r,f=V(u)/c,g=ee({inputs:{x:p},attrs:{shape:[f,c]},backend:t});d&&Qs(t,p);let b=oy(a),m=oy(c),x=null,y=()=>x===null?[g,g]:[g,x],w=($,T,O)=>{let M=y(),L=new zg(O),B=[[c],[x===null?1:0],[Number.NEGATIVE_INFINITY],[$],[T]],P=x;x=t.runWebGLProgram(L,M,"int32",B),Qs(t,P)};for(let $=1;$<b;$*=2){let T=$*2;for(let O=$;O>=1;O/=2)w(T,O,[f,m])}for(let $=m;$>b;$/=2){let T=y(),O=new Pg([f,$/2]),M=[[c],[x===null?1:0],[b]],L=x;x=t.runWebGLProgram(O,T,"int32",M),Qs(t,L);let B=b/2,P=B*2;for(let U=B;U>=1;U/=2)w(P,U,x.shape)}let v=x;x=$a({inputs:{x},backend:t,attrs:{begin:0,size:[f,a]}}),Qs(t,v);let I=Hk({inputs:{x:g,indices:x},backend:t,attrs:{axis:1,batchDims:1}});Qs(t,g);let S=u.slice(0,-1);S.push(a),v=x,x=ee({inputs:{x},attrs:{shape:S},backend:t}),Qs(t,v);let C=I;return I=ee({inputs:{x:I},attrs:{shape:S},backend:t}),Qs(t,C),[I,x]}var j5={kernelName:Pm,backendName:"webgl",kernelFunc:H5};var Bg=class{constructor(e,t,s,r,a,i){this.variableNames=["Image","Transforms"],this.outputShape=i;let o=s==="nearest"?1:2,l;switch(r){case"constant":l=1;break;case"reflect":l=2;break;case"wrap":l=3;break;case"nearest":l=4;break;default:l=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${l} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${e} && 0 <= coordX && coordX < ${t}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${a});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${a});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${t}));
                float mapY = mapCoord(inY, float(${e}));

                if (${o} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function K5(n){let{inputs:e,backend:t,attrs:s}=n,{image:r,transforms:a}=e,{interpolation:i,fillMode:o,fillValue:l,outputShape:u}=s,[c,h,d,p]=r.shape,[f,g]=u??[h,d],b=[c,f,g,p],m=new Bg(h,d,i,o,l,b);return t.runWebGLProgram(m,[r,a],"float32")}var q5={kernelName:Bm,backendName:"webgl",kernelFunc:K5};function X5(n){let{inputs:e,attrs:t,backend:s}=n,{axis:r}=t,{x:a}=e;_o(a,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let i=s.readSync(a.dataId),{outputValues:o,outputShape:l,indices:u}=l4(i,r,a.shape,a.dtype);return[s.makeTensorInfo(l,a.dtype,o),s.makeTensorInfo([u.length],"int32",u)]}var Y5={kernelName:Wm,backendName:"webgl",kernelFunc:X5};function Z5(n){let{inputs:e,backend:t,attrs:s}=n,{value:r}=e,{axis:a}=s;a<0&&(a+=r.shape.length);let i=r,o=i.shape.length,l=r.shape[a],u=new Array(o-1),c=0;for(let g=0;g<o;g++)g!==a&&(u[c++]=i.shape[g]);let h=[],d=new Array(o).fill(0),p=i.shape.slice();p[a]=1;let f=new Array(l);for(let g=0;g<f.length;g++){d[a]=g;let b=$a({inputs:{x:i},backend:t,attrs:{begin:d,size:p}}),m=ee({inputs:{x:b},backend:t,attrs:{shape:u}});f[g]=m,h.push(b)}return h.forEach(g=>t.disposeIntermediateTensorInfo(g)),f}var Q5={kernelName:Yh,backendName:"webgl",kernelFunc:Z5};var Wg=class{constructor(e,t){this.variableNames=["x","segmentIds"];let s=e.windowSize,r=e.batchSize,a=e.inSize,i=e.numSegments,o=i*Math.ceil(a/s);this.outputShape=[r,o];let l="0.0",u="sumValue",c=Math.floor(s/4)*4,h=s%4,d=`
        sumValue += dot(values, segFilter);
    `,p="";a%s>0&&(p=`
        if (inIdx < 0 || inIdx >= ${a}) {
          return initializationValue;
        }
      `);let f="";a%s>0&&(f=`
        if (inIdx < 0 || inIdx >= ${a}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${l};

      float getValue(int batch, int inIdx) {
        ${p}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${f}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${i})) * float(${s}));
        int currentSeg = int(mod(float(outIdx), float(${i})));

        float sumValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${d}
        }

        int inIdx = inOffset + ${c};
        if (${h===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${d}
        } else if (${h===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${d}
        } else if (${h===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${d}
        }
        setOutput(${u});
      }
    `}};function J5(n){let{inputs:e,backend:t,attrs:s}=n,{x:r,segmentIds:a}=e,{numSegments:i}=s,o=r.shape.length,l=[],u=0,c=Qe([u],o),h=r;c!=null&&(h=Ot({inputs:{x:r},backend:t,attrs:{perm:c}}),l.push(h),u=rt(1,o)[0]);let d=Iw(h.shape,u,i),p=V([h.shape[u]]),f=ee({inputs:{x:h},backend:t,attrs:{shape:[-1,p]}});l.push(f);let g=Gm(r.dtype),b=(w,v,I,S,C)=>{let $=w.shape[0],T=w.shape[1],O=kw(T,C),M={windowSize:O,inSize:T,batchSize:$,numSegments:C},L=new Wg(M,v),B=t.compileAndRun(L,[w,I],S);if(l.push(B),B.shape[1]===C)return B;let P=Qk({backend:t,attrs:{start:0,stop:C,step:1,dtype:"float32"}}),U=Jk({inputs:{x:P},backend:t,attrs:{reps:[T/O]}});return l.push(P),l.push(U),b(B,v,U,S,C)},m=b(f,"unsortedSegmentSum",a,g,i),x=ee({inputs:{x:m},backend:t,attrs:{shape:d}}),y=x;if(c!=null){l.push(x);let w=Hs(c);y=Ot({inputs:{x:y},backend:t,attrs:{perm:w}})}return l.forEach(w=>t.disposeIntermediateTensorInfo(w)),y}var ej={kernelName:Zh,backendName:"webgl",kernelFunc:J5};var tj=[K4,X4,Q4,tW,sW,rW,iW,lW,cW,dW,gW,xW,vW,CW,TW,RW,FW,_W,MW,zW,BW,HW,KW,ZW,JW,aU,oU,uU,D4,hU,fU,mU,xU,wU,kU,SU,$U,RU,DU,OU,LU,PU,WU,VU,HU,KU,XU,ZU,JU,tV,aV,uV,pV,mV,yV,wV,kV,SV,CV,$V,TV,FV,DV,MV,zV,BV,UV,jV,YV,F4,QV,dU,tG,rG,oG,O4,hG,gG,bG,vG,SG,TG,AG,OG,LG,PG,WG,HG,KG,XG,ZG,JG,tH,sH,aH,uH,hH,gH,kH,z4,$H,EH,FH,OH,tU,LH,PH,WH,UH,jH,L4,qH,YH,QH,e6,t6,nU,xH,r6,l6,d6,B4,f6,m6,x6,w6,k6,I6,$6,E6,A6,D6,O6,z6,U6,H6,X6,Q6,VW,wH,t5,s5,a5,o5,u5,h5,p5,g5,b5,w5,k5,S5,$5,T5,R5,F5,_5,yH,G4,L5,B5,U5,G5,j5,q5,H4,Y5,Q5,ej,zH];for(let n of tj)ln(n);function nj(){return new Worker(new URL("./match.js",import.meta.url))}var sj=(n,e)=>[[n[0][0]*e[0][0]+n[0][2]*e[2][0],n[0][0]*e[0][1]+n[0][2]*e[2][1],n[0][0]*e[0][2]+n[0][2]*e[2][2],n[0][0]*e[0][3]+n[0][2]*e[2][3]],[n[1][1]*e[1][0]+n[1][2]*e[2][0],n[1][1]*e[1][1]+n[1][2]*e[2][1],n[1][1]*e[1][2]+n[1][2]*e[2][2],n[1][1]*e[1][3]+n[1][2]*e[2][3]],[e[2][0],e[2][1],e[2][2],e[2][3]]],rj=(n,e,t,s)=>{let r=n[0][0]*e+n[0][1]*t+n[0][3],a=n[1][0]*e+n[1][1]*t+n[1][3],i=n[2][0]*e+n[2][1]*t+n[2][3];return{x:r,y:a,z:i}},aj=(n,e,t,s)=>{let{x:r,y:a,z:i}=rj(n,e,t);return{x:r/i,y:a/i}},ij=6,oj=1,lj=10,uj=1,cj=.8,hj=1,Bn=1e3,Ug=class{constructor(e,t,s,r,a,i=!1){this.markerDimensions=e,this.trackingDataList=t,this.projectionTransform=s,this.debugMode=i,this.trackingKeyframeList=[];for(let l=0;l<t.length;l++)this.trackingKeyframeList.push(t[l][hj]);let o=0;for(let l=0;l<this.trackingKeyframeList.length;l++)o=Math.max(o,this.trackingKeyframeList[l].points.length);this.featurePointsListT=[],this.imagePixelsListT=[],this.imagePropertiesListT=[];for(let l=0;l<this.trackingKeyframeList.length;l++){let{featurePoints:u,imagePixels:c,imageProperties:h}=this._prebuild(this.trackingKeyframeList[l],o);this.featurePointsListT[l]=u,this.imagePixelsListT[l]=c,this.imagePropertiesListT[l]=h}this.kernelCaches={}}dummyRun(e){let t=[[1,1,1,1],[1,1,1,1],[1,1,1,1]];for(let s=0;s<this.featurePointsListT.length;s++)this.track(e,t,s)}track(e,t,s){let r={},a=sj(this.projectionTransform,t),i=this._buildAdjustedModelViewTransform(a);this.markerDimensions[s][0],this.markerDimensions[s][1],this.trackingKeyframeList[s].width,this.trackingKeyframeList[s].height;let o=this.featurePointsListT[s],l=this.imagePixelsListT[s],u=this.imagePropertiesListT[s],c=this._computeProjection(i,e,s),{matchingPointsT:h,simT:d}=this._computeMatching(o,l,u,c),p=h.arraySync(),f=d.arraySync(),g=this.trackingKeyframeList[s],b=[],m=[],x=[];for(let y=0;y<p.length;y++)if(f[y]>cj&&y<g.points.length){x.push(y);let w=aj(a,p[y][0],p[y][1]);m.push(w),b.push({x:g.points[y].x/g.scale,y:g.points[y].y/g.scale,z:0})}return this.debugMode&&(r={projectedImage:c.arraySync(),matchingPoints:h.arraySync(),goodTrack:x,trackedPoints:m}),i.dispose(),c.dispose(),h.dispose(),d.dispose(),{worldCoords:b,screenCoords:m,debugExtra:r}}_computeMatching(e,t,s,r){let a=ij,i=a*2+1,o=lj*oj,l=uj,u=o*2+1,c=r.shape[0],h=r.shape[1],d=e.shape[0];if(!this.kernelCaches.computeMatching){let p={variableNames:["features","markerPixels","markerProperties","targetPixels"],outputShape:[d,u*u],userCode:`
	  void main() {
	    ivec2 coords = getOutputCoords();

	    int featureIndex = coords[0];
	    int searchOffsetIndex = coords[1];

	    int markerWidth = int(getMarkerProperties(0));
	    int markerHeight = int(getMarkerProperties(1));
	    float markerScale = getMarkerProperties(2);

	    int searchOffsetX = imod(searchOffsetIndex, ${u}) * ${l};
	    int searchOffsetY = searchOffsetIndex / ${u} * ${l};

	    int sCenterX = int(getFeatures(featureIndex, 0) * markerScale);
	    int sCenterY = int(getFeatures(featureIndex, 1) * markerScale);

	    int sx = sCenterX + searchOffsetX - ${o};
	    int sy = sCenterY + searchOffsetY - ${o};

	    if (sx < ${a} || sx >= (${h} - ${a}) || sy < ${a} || sy >= (${c} - ${a})) {
	      setOutput(-2.);
	    } 
	    else {
	      float sumPoint = 0.;
	      float sumPointSquare = 0.;
	      float sumTemplate = 0.;
	      float sumTemplateSquare = 0.;
	      float sumPointTemplate = 0.;

	      for (int templateOffsetY = 0; templateOffsetY < ${i}; templateOffsetY++) {
		for (int templateOffsetX = 0; templateOffsetX < ${i}; templateOffsetX++) {
		  int fx2 = sCenterX + templateOffsetX - ${a};
		  int fy2 = sCenterY + templateOffsetY - ${a};

		  int sx2 = sx + templateOffsetX - ${a};
		  int sy2 = sy + templateOffsetY - ${a};

		  int markerPixelIndex = fy2 * markerWidth + fx2;
		  float markerPixel = getMarkerPixels(markerPixelIndex);
		  float targetPixel = getTargetPixels(sy2, sx2);

		  sumTemplate += markerPixel;
		  sumTemplateSquare += markerPixel * markerPixel;
		  sumPoint += targetPixel;
		  sumPointSquare += targetPixel * targetPixel;
		  sumPointTemplate += targetPixel * markerPixel;
		}
	      }

	      // Normalized cross-correlation
	      // !important divide first avoid overflow (e.g. sumPoint / count * sumPoint)
	      float count = float(${i} * ${i});
	      float pointVariance = sqrt(sumPointSquare - sumPoint / count * sumPoint);
	      float templateVariance = sqrt(sumTemplateSquare - sumTemplate / count * sumTemplate);

	      if (pointVariance < 0.0000001) {
		setOutput(-3.);
	      } else if (templateVariance < 0.0000001) {
		//setOutput(sumTemplate);
		setOutput(-4.);
	      } else {
		sumPointTemplate -= sumPoint / count * sumTemplate;
		float sim = sumPointTemplate / pointVariance / templateVariance;  
		setOutput(sim);
	      }
	    }
	  }
	`},f={variableNames:["featurePoints","markerProperties","maxIndex"],outputShape:[d,2],userCode:`
	  void main() {
	    ivec2 coords = getOutputCoords();

	    float markerScale = getMarkerProperties(2);

	    int featureIndex = coords[0];

	    int maxIndex = int(getMaxIndex(featureIndex));
	    int searchLocationIndex = maxIndex / ${u*u};
	    int searchOffsetIndex = imod(maxIndex, ${u*u});

	    if (coords[1] == 0) {
	      int searchOffsetX = imod(searchOffsetIndex, ${u}) * ${l};
	      setOutput(getFeaturePoints(featureIndex, 0) + float(searchOffsetX - ${o}) / markerScale);
	    }
	    else if (coords[1] == 1) {
	      int searchOffsetY = searchOffsetIndex / ${u} * ${l};
	      setOutput(getFeaturePoints(featureIndex, 1) + float(searchOffsetY - ${o}) / markerScale);
	    }
	  }
	`},g={variableNames:["sims","maxIndex"],outputShape:[d],userCode:`
	  void main() {
	    int featureIndex = getOutputCoords();
	    int maxIndex = int(getMaxIndex(featureIndex));
	    setOutput(getSims(featureIndex, maxIndex));
	  }
	`};this.kernelCaches.computeMatching=[p,f,g]}return F(()=>{let p=this.kernelCaches.computeMatching,f=this._compileAndRun(p[0],[e,t,s,r]),g=f.argMax(1),b=this._compileAndRun(p[1],[e,s,g]),m=this._compileAndRun(p[2],[f,g]);return{matchingPointsT:b,simT:m}})}_computeProjection(e,t,s){let r=this.trackingKeyframeList[s].width,a=this.trackingKeyframeList[s].height,i=this.trackingKeyframeList[s].scale,o=r+"-"+a+"-"+i;if(this.kernelCaches.computeProjection||(this.kernelCaches.computeProjection={}),!this.kernelCaches.computeProjection[o]){let l={variableNames:["M","pixel"],outputShape:[a,r],userCode:`
	  void main() {
	      ivec2 coords = getOutputCoords();

	      float m00 = getM(0, 0) * ${Bn}.;
	      float m01 = getM(0, 1) * ${Bn}.;
	      float m03 = getM(0, 3) * ${Bn}.;
	      float m10 = getM(1, 0) * ${Bn}.;
	      float m11 = getM(1, 1) * ${Bn}.;
	      float m13 = getM(1, 3) * ${Bn}.;
	      float m20 = getM(2, 0) * ${Bn}.;
	      float m21 = getM(2, 1) * ${Bn}.;
	      float m23 = getM(2, 3) * ${Bn}.;

	      float y = float(coords[0]) / float(${i});
	      float x = float(coords[1]) / float(${i});
	      float uz = (x * m20) + (y * m21) + m23;
	      float oneOverUz = 1. / uz;

	      float ux = (x * m00) + (y * m01) + m03;
	      float uy = (x * m10) + (y * m11) + m13;

	      ux = floor(ux * oneOverUz + 0.5);
	      uy = floor(uy * oneOverUz + 0.5);
	      setOutput(getPixel(int(uy), int(ux)));
	    }
	`};this.kernelCaches.computeProjection[o]=l}return F(()=>{let l=this.kernelCaches.computeProjection[o];return this._compileAndRun(l,[e,t])})}_buildAdjustedModelViewTransform(e){return F(()=>{let t=[];for(let s=0;s<e.length;s++){t.push([]);for(let r=0;r<e[s].length;r++)t[s].push(e[s][r]/Bn)}return jt(t,[3,4])})}_prebuild(e,t){return F(()=>{let s=e.scale,r=[];for(let o=0;o<t;o++)o<e.points.length?r.push([e.points[o].x/s,e.points[o].y/s]):r.push([-1,-1]);let a=jt(e.data,[e.width*e.height]),i=jt([e.width,e.height,e.scale],[3]);return{featurePoints:jt(r,[r.length,2],"float32"),imagePixels:a,imageProperties:i}})}_compileAndRun(e,t){let s=Is().compileAndRun(e,t);return ze().makeTensorFromDataId(s.dataId,s.shape,s.dtype)}},Jo=[{sigma:.55,points:[[-1,0],[-.5,-.866025],[.5,-.866025],[1,-0],[.5,.866025],[-.5,.866025]]},{sigma:.475,points:[[0,.930969],[-.806243,.465485],[-.806243,-.465485],[-0,-.930969],[.806243,-.465485],[.806243,.465485]]},{sigma:.4,points:[[.847306,-0],[.423653,.733789],[-.423653,.733789],[-.847306,0],[-.423653,-.733789],[.423653,-.733789]]},{sigma:.325,points:[[-0,-.741094],[.641806,-.370547],[.641806,.370547],[0,.741094],[-.641806,.370547],[-.641806,-.370547]]},{sigma:.25,points:[[-.595502,0],[-.297751,-.51572],[.297751,-.51572],[.595502,-0],[.297751,.51572],[-.297751,.51572]]},{sigma:.175,points:[[0,.362783],[-.314179,.181391],[-.314179,-.181391],[-0,-.362783],[.314179,-.181391],[.314179,.181391]]},{sigma:.1,points:[[0,0]]}],Cr=[];for(let n=0;n<Jo.length;n++){let e=Jo[n].sigma;for(let t=0;t<Jo[n].points.length;t++){let s=Jo[n].points[t];Cr.push([e,s[0],s[1]])}}var Wd={};function dj(n){let e=n.shape[1],t=n.shape[0],s="w"+e+"h"+t;if(!Wd.hasOwnProperty(s)){let r={variableNames:["p"],outputShape:[t,e],userCode:`
        void main() {
          ivec2 coords = getOutputCoords();

          float sum = getP(coords[0], coords[1]-2);
          sum += getP(coords[0], coords[1]-1) * 4.;
          sum += getP(coords[0], coords[1]) * 6.;
          sum += getP(coords[0], coords[1]+1) * 4.;
          sum += getP(coords[0], coords[1]+2);
          setOutput(sum);
        }
      `},a={variableNames:["p"],outputShape:[t,e],userCode:`
        void main() {
          ivec2 coords = getOutputCoords();

          float sum = getP(coords[0]-2, coords[1]);
          sum += getP(coords[0]-1, coords[1]) * 4.;
          sum += getP(coords[0], coords[1]) * 6.;
          sum += getP(coords[0]+1, coords[1]) * 4.;
          sum += getP(coords[0]+2, coords[1]);
          sum /= 256.;
          setOutput(sum);
        }
      `};Wd[s]=[r,a]}return Wd[s]}var pj=n=>{let e=n.inputs.image,t=n.backend,[s,r]=dj(e),a=t.runWebGLProgram(s,[e],e.dtype),i=t.runWebGLProgram(r,[a],e.dtype);return t.disposeIntermediateTensorInfo(a),i},fj={kernelName:"BinomialFilter",backendName:"webgl",kernelFunc:pj},el=7,ly=3,gj=ly*ly,Ud=4,mj=(Ud+1)*(Ud+1)/Ud,Vd={};function bj(n){let e=n.shape[1],t=n.shape[0],s="w"+e+"h"+t;if(!Vd.hasOwnProperty(s)){let r={variableNames:["image0","image1","image2"],outputShape:[t,e],userCode:`
        void main() {
          ivec2 coords = getOutputCoords();
    
          int y = coords[0];
          int x = coords[1];
    
          float value = getImage1(y, x);
    
          // Step 1: find local maxima/minima
          if (value * value < ${gj}.) {
            setOutput(0.);
            return;
          }
          if (y < ${el} || y > ${t-1-el}) {
            setOutput(0.);
            return;
          }
          if (x < ${el} || x > ${e-1-el}) {
            setOutput(0.);
            return;
          }
    
          bool isMax = true;
          bool isMin = true;
          for (int dy = -1; dy <= 1; dy++) {
            for (int dx = -1; dx <= 1; dx++) {
              float value0 = getImage0(y+dy, x+dx);
              float value1 = getImage1(y+dy, x+dx);
              float value2 = getImage2(y+dy, x+dx);
    
        if (value < value0 || value < value1 || value < value2) {
          isMax = false;
        }
        if (value > value0 || value > value1 || value > value2) {
          isMin = false;
        }
            }
          }
    
          if (!isMax && !isMin) {
            setOutput(0.);
            return;
          }
    
          // compute edge score and reject based on threshold
          float dxx = getImage1(y, x+1) + getImage1(y, x-1) - 2. * getImage1(y, x);
          float dyy = getImage1(y+1, x) + getImage1(y-1, x) - 2. * getImage1(y, x);
          float dxy = 0.25 * (getImage1(y-1,x-1) + getImage1(y+1,x+1) - getImage1(y-1,x+1) - getImage1(y+1,x-1));
    
          float det = (dxx * dyy) - (dxy * dxy);
    
          if (abs(det) < 0.0001) { // determinant undefined. no solution
            setOutput(0.);
            return;
          }
    
          float edgeScore = (dxx + dyy) * (dxx + dyy) / det;
    
          if (abs(edgeScore) >= ${mj} ) {
            setOutput(0.);
            return;
          }
          setOutput(getImage1(y,x));
        }
      `};Vd[s]=r}return Vd[s]}var xj=n=>{let{image0:e,image1:t,image2:s}=n.inputs,r=n.backend,a=bj(t);return e=ze().runKernel("DownsampleBilinear",{image:e}),s=ze().runKernel("UpsampleBilinear",{image:s,targetImage:t}),r.runWebGLProgram(a,[e,t,s],t.dtype)},yj={kernelName:"BuildExtremas",backendName:"webgl",kernelFunc:xj},Fa=36,Gd={};function wj(n){let e=n.shape[0];if(!Gd.hasOwnProperty(e)){let t={variableNames:["histogram"],outputShape:[n.shape[0]],userCode:`
            void main() {
                int featureIndex = getOutputCoords();

                int maxIndex = 0;
                for (int i = 1; i < ${Fa}; i++) {
                    if (getHistogram(featureIndex, i) > getHistogram(featureIndex, maxIndex)) {
                        maxIndex = i;
                    }
                }

                int prev = imod(maxIndex - 1 + ${Fa}, ${Fa});
                int next = imod(maxIndex + 1, ${Fa});

                /**
                 * Fit a quatratic to 3 points. The system of equations is:
                 *
                 * y0 = A*x0^2 + B*x0 + C
                 * y1 = A*x1^2 + B*x1 + C
                 * y2 = A*x2^2 + B*x2 + C
                 *
                 * This system of equations is solved for A,B,C.
                 */
                float p10 = float(maxIndex - 1);
                float p11 = getHistogram(featureIndex, prev); 
                float p20 = float(maxIndex);
                float p21 = getHistogram(featureIndex, maxIndex); 
                float p30 = float(maxIndex + 1);
                float p31 = getHistogram(featureIndex, next); 

                float d1 = (p30-p20)*(p30-p10);
                float d2 = (p10-p20)*(p30-p10);
                float d3 = p10-p20;

                // If any of the denominators are zero then, just use maxIndex.
                    float fbin = float(maxIndex);
                if ( abs(d1) > 0.00001 && abs(d2) > 0.00001 && abs(d3) > 0.00001) {
                float a = p10*p10;
                float b = p20*p20;

                // Solve for the coefficients A,B,C
                float A = ((p31-p21)/d1)-((p11-p21)/d2);
                float B = ((p11-p21)+(A*(b-a)))/d3;
                float C = p11-(A*a)-(B*p10);
                fbin = -B / (2. * A);
                }

                float an = 2.0 *${Math.PI} * (fbin + 0.5) / ${Fa}. - ${Math.PI};
                setOutput(an);
            }
            `};Gd[e]=t}return Gd[e]}var vj=n=>{let{histograms:e}=n.inputs,t=n.backend,s=wj(e);return t.runWebGLProgram(s,[e],e.dtype)},kj={kernelName:"ComputeExtremaAngles",backendName:"webgl",kernelFunc:vj},uy=7,Hd={};function Ij(n,e){let t=`${n}|${e.shape[0]}`;if(!Hd.hasOwnProperty(t)){let s=[];for(let i=1;i<n;i++)s.push("image"+i);let r="float getPixel(int octave, int y, int x) {";for(let i=1;i<n;i++)r+=`
  if (octave == ${i}) {
	return getImage${i}(y, x);
  }
`;r+="}";let a={variableNames:[...s,"extrema","angles","freakPoints"],outputShape:[e.shape[0],Cr.length],userCode:`
  ${r}
  void main() {
	ivec2 coords = getOutputCoords();
	int featureIndex = coords[0];
	int freakIndex = coords[1];

	float freakSigma = getFreakPoints(freakIndex, 0);
	float freakX = getFreakPoints(freakIndex, 1);
	float freakY = getFreakPoints(freakIndex, 2);

	int octave = int(getExtrema(featureIndex, 1));
	float inputY = getExtrema(featureIndex, 2);
	float inputX = getExtrema(featureIndex, 3);
	float inputAngle = getAngles(featureIndex);
	float cos = ${uy}. * cos(inputAngle);
	float sin = ${uy}. * sin(inputAngle);

	float yp = inputY + freakX * sin + freakY * cos;
	float xp = inputX + freakX * cos + freakY * -sin;

	int x0 = int(floor(xp));
	int x1 = x0 + 1;
	int y0 = int(floor(yp));
	int y1 = y0 + 1;

	float f1 = getPixel(octave, y0, x0);
	float f2 = getPixel(octave, y0, x1);
	float f3 = getPixel(octave, y1, x0);
	float f4 = getPixel(octave, y1, x1);

	float x1f = float(x1);
	float y1f = float(y1);
	float x0f = float(x0);
	float y0f = float(y0);

	// ratio for interpolation between four neighbouring points
	float value = (x1f - xp) * (y1f - yp) * f1
		+ (xp - x0f) * (y1f - yp) * f2
		+ (x1f - xp) * (yp - y0f) * f3
		+ (xp - x0f) * (yp - y0f) * f4;

	setOutput(value);
  }
`};Hd[t]=a}return Hd[t]}var Sj=n=>{let{gaussianImagesT:e,prunedExtremas:t,prunedExtremasAngles:s,freakPointsT:r,pyramidImagesLength:a}=n.inputs,i=n.backend,o=Ij(a,t);return i.runWebGLProgram(o,[...e,t,s,r],"float32")},Cj={kernelName:"ComputeExtremaFreak",backendName:"webgl",kernelFunc:Sj},eI=(Cr.length-1)*Cr.length/2,$j=Math.ceil(eI/8),jd={};function Nj(n){let e=`${n.shape[0]}`;if(!jd.hasOwnProperty(e)){let t={variableNames:["freak","p"],outputShape:[n.shape[0],$j],userCode:`
  void main() {
    ivec2 coords = getOutputCoords();
    int featureIndex = coords[0];
    int descIndex = coords[1] * 8;

    int sum = 0;
    for (int i = 0; i < 8; i++) {
      if (descIndex + i >= ${eI}) {
        continue;
      }

      int p1 = int(getP(descIndex + i, 0));
      int p2 = int(getP(descIndex + i, 1));

      float v1 = getFreak(featureIndex, p1);
      float v2 = getFreak(featureIndex, p2);

      if (v1 < v2 + 0.01) {
        sum += int(pow(2.0, float(7 - i)));
      }
    }
    setOutput(float(sum));
  }
`};jd[e]=t}return jd[e]}var Tj=n=>{let{extremaFreaks:e,positionT:t}=n.inputs,{backend:s}=n,r=Nj(e);return s.runWebGLProgram(r,[e,t],"int32")},Ej={kernelName:"ComputeFreakDescriptors",backendName:"webgl",kernelFunc:Tj},Kd={};function Rj(n,e){let t=`${n}|${e}`;if(!Kd.hasOwnProperty(t)){let s=[],r="float getPixel(int octave, int y, int x) {";for(let a=1;a<n;a++)s.push("image"+a),r+=`
				if (octave == ${a}) {
					return getImage${a}(y, x);
				}
			`;r+="}",Kd[t]={variableNames:[...s,"extrema"],outputShape:[e,3,3],userCode:`
			${r}
		
			void main() {
				ivec3 coords = getOutputCoords();
				int featureIndex = coords[0];
				float score = getExtrema(featureIndex, 0);
				if (score == 0.0) {
					return;
				}
		
				int dy = coords[1]-1;
				int dx = coords[2]-1;
				int octave = int(getExtrema(featureIndex, 1));
				int y = int(getExtrema(featureIndex, 2));
				int x = int(getExtrema(featureIndex, 3));
				setOutput(getPixel(octave, y+dy, x+dx));
			}
			`}}return Kd[t]}var Aj=n=>{let{prunedExtremasList:e,dogPyramidImagesT:t}=n.inputs,s=n.backend,r=Rj(t.length,e.length),a=jt(e,[e.length,e[0].length],"int32");return s.runWebGLProgram(r,[...t.slice(1),a],t[0].dtype)},Fj={kernelName:"ComputeLocalization",backendName:"webgl",kernelFunc:Aj},Dj=.159154943091895,Wr=36,qd={};function _j(n,e,t){let s=`${t}|${n.shape[0]}|${e.shape[0]}`;if(!qd.hasOwnProperty(s)){let r=[];for(let l=1;l<t;l++)r.push("image"+l);let a="float getPixel(int octave, int y, int x) {";for(let l=1;l<t;l++)a+=`
            if (octave == ${l}) {
                return getImage${l}(y, x);
            }
            `;a+="}";let i={variableNames:[...r,"extrema","radial"],outputShape:[n.shape[0],e.shape[0],2],userCode:`
                ${a}

                void main() {
                    ivec3 coords = getOutputCoords();
                    int featureIndex = coords[0];
                    int radialIndex = coords[1];
                    int propertyIndex = coords[2];

                    int radialY = int(getRadial(radialIndex, 0));
                    int radialX = int(getRadial(radialIndex, 1));
                    float radialW = getRadial(radialIndex, 2);

                    int octave = int(getExtrema(featureIndex, 1));
                    int y = int(getExtrema(featureIndex, 2));
                    int x = int(getExtrema(featureIndex, 3));

                    int xp = x + radialX;
                    int yp = y + radialY;

                    float dy = getPixel(octave, yp+1, xp) - getPixel(octave, yp-1, xp);
                    float dx = getPixel(octave, yp, xp+1) - getPixel(octave, yp, xp-1);

                    if (propertyIndex == 0) {
                    // be careful that atan(0, 0) gives 1.57 instead of 0 (different from js), but doesn't matter here, coz magnitude is 0
                    
                    float angle = atan(dy, dx) + ${Math.PI};
                    float fbin = angle * ${Wr}. * ${Dj};
                    setOutput(fbin);
                    return;
                    }

                    if (propertyIndex == 1) {
                        float mag = sqrt(dx * dx + dy * dy);
                        float magnitude = radialW * mag;
                        setOutput(magnitude);
                        return;
                    }
                }

                `},o={variableNames:["fbinMag"],outputShape:[n.shape[0],Wr],userCode:`
            void main() {
                ivec2 coords = getOutputCoords();
                int featureIndex = coords[0];
                int binIndex = coords[1];

                float sum = 0.;
                for (int i = 0; i < ${e.shape[0]}; i++) {
                    float fbin = getFbinMag(featureIndex, i, 0);
                    int bin = int(floor(fbin - 0.5));
                    int b1 = imod(bin + ${Wr}, ${Wr});
                    int b2 = imod(bin + 1 + ${Wr}, ${Wr});

                    if (b1 == binIndex || b2 == binIndex) {
                        float magnitude = getFbinMag(featureIndex, i, 1);
                        float w2 = fbin - float(bin) - 0.5;
                        float w1 = w2 * -1. + 1.;

                        if (b1 == binIndex) {
                            sum += w1 * magnitude;
                        }
                        if (b2 == binIndex) {
                            sum += w2 * magnitude;
                        }
                    }
                }
                setOutput(sum);
            }
            `};qd[s]=[i,o]}return qd[s]}var Oj=n=>{let{gaussianImagesT:e,prunedExtremasT:t,radialPropertiesT:s,pyramidImagesLength:r}=n.inputs,a=n.backend,[i,o]=_j(t,s,r),l=a.runWebGLProgram(i,[...e,t,s],s.dtype),u=a.runWebGLProgram(o,[l],s.dtype);return a.disposeIntermediateTensorInfo(l),u},Mj={kernelName:"ComputeOrientationHistograms",backendName:"webgl",kernelFunc:Oj},Xd={};function Lj(n){let e=n.shape[1],t=n.shape[0],s="w"+e+"h"+t;if(!Xd.hasOwnProperty(s)){let r={variableNames:["p"],outputShape:[Math.floor(t/2),Math.floor(e/2)],userCode:`
            void main() {
                ivec2 coords = getOutputCoords();
                int y = coords[0] * 2;
                int x = coords[1] * 2;
        
                float sum = getP(y, x) * 0.25;
                sum += getP(y+1,x) * 0.25; 
                sum += getP(y, x+1) * 0.25; 
                sum += getP(y+1,x+1) * 0.25;
                setOutput(sum);
            }
            `};Xd[s]=r}return Xd[s]}var zj=n=>{let e=n.inputs.image,t=n.backend,s=Lj(e);return t.runWebGLProgram(s,[e],e.dtype)},Pj={kernelName:"DownsampleBilinear",backendName:"webgl",kernelFunc:zj},Bj=n=>{let{extremasResultT:e}=n.inputs,t=n.backend,s=e.shape[0],r=e.shape[1],a={variableNames:["extrema"],outputShape:[Math.floor(s/2),Math.floor(r/2)],userCode:`
		  void main() {
			ivec2 coords = getOutputCoords();
			int y = coords[0] * 2;
			int x = coords[1] * 2;
  
			float location = 0.0;
			float values = getExtrema(y, x);
  
			if (getExtrema(y+1, x) != 0.0) {
			  location = 1.0;
		  values = getExtrema(y+1, x);
			}
			else if (getExtrema(y, x+1) != 0.0) {
			  location = 2.0;
		  values = getExtrema(y, x+1);
			}
			else if (getExtrema(y+1, x+1) != 0.0) {
			  location = 3.0;
		  values = getExtrema(y+1, x+1);
			}
  
			if (values < 0.0) {
			  setOutput(location * -1000.0 + values);
			} else {
			  setOutput(location * 1000.0 + values);
			}
		  }
		`};return t.runWebGLProgram(a,[e],e.dtype)},Wj={kernelName:"ExtremaReduction",backendName:"webgl",kernelFunc:Bj},tl=36,Uj=5,Yd={};function Vj(n){let e=`h${n.shape[0]}`;if(!Yd.hasOwnProperty(e)){let t={variableNames:["histogram"],outputShape:[n.shape[0],tl],userCode:`
            void main() {
                ivec2 coords = getOutputCoords();

                int featureIndex = coords[0];
                int binIndex = coords[1];

                int prevBin = imod(binIndex - 1 + ${tl}, ${tl});
                int nextBin = imod(binIndex + 1, ${tl});
                float result = 0.274068619061197 * getHistogram(featureIndex, prevBin) + 0.451862761877606 * getHistogram(featureIndex, binIndex) + 0.274068619061197 * getHistogram(featureIndex, nextBin);

                setOutput(result);
            }
            `};Yd[e]=t}return Yd[e]}var Gj=n=>{let{histograms:e}=n.inputs,t=n.backend,s=Vj(e);for(let r=0;r<Uj;r++){let a=e;e=t.runWebGLProgram(s,[e],e.dtype),r>0&&t.disposeIntermediateTensorInfo(a)}return e},Hj={kernelName:"SmoothHistograms",backendName:"webgl",kernelFunc:Gj},Zd={};function jj(n,e){let t=e.shape[1],s=e.shape[0],r="w"+t+"h"+s;if(!Zd.hasOwnProperty(r)){let a={variableNames:["p"],outputShape:[s,t],userCode:`
              void main() {
                ivec2 coords = getOutputCoords();
                int j = coords[0];
                int i = coords[1];
        
                float sj = 0.5 * float(j) - 0.25; 
                float si = 0.5 * float(i) - 0.25;
        
                float sj0 = floor(sj);
                float sj1 = ceil(sj);
                float si0 = floor(si);
                float si1 = ceil(si);
        
                int sj0I = int(sj0);
                int sj1I = int(sj1);
                int si0I = int(si0);
                int si1I = int(si1);
        
                float sum = 0.0;
                sum += getP(sj0I, si0I) * (si1 - si) * (sj1 - sj);
                sum += getP(sj1I, si0I) * (si1 - si) * (sj - sj0);
                sum += getP(sj0I, si1I) * (si - si0) * (sj1 - sj);
                sum += getP(sj1I, si1I) * (si - si0) * (sj - sj0);
                setOutput(sum);
              }
            `};Zd[r]=a}return Zd[r]}var Kj=n=>{let{image:e,targetImage:t}=n.inputs,s=n.backend,r=jj(e,t);return s.runWebGLProgram(r,[e],e.dtype)},qj={kernelName:"UpsampleBilinear",backendName:"webgl",kernelFunc:Kj};ln(fj);ln(yj);ln(kj);ln(Cj);ln(Ej);ln(Fj);ln(Mj);ln(Pj);ln(Wj);ln(Hj);ln(qj);var cy=8,Xj=5,Da=10,Yj=5,Qd=3,Zj=1.5;(Cr.length-1)*Cr.length/2;var Yc=class{constructor(e,t,s=!1){this.debugMode=s,this.width=e,this.height=t;let r=0;for(;e>=cy&&t>=cy&&(e/=2,t/=2,r++,r!==Xj););this.numOctaves=r,this.tensorCaches={},this.kernelCaches={}}detectImageData(e){let t=new Uint8ClampedArray(4*e.length);for(let r=0;r<e.length;r++)t[4*r]=e[r],t[4*r+1]=e[r],t[4*r+2]=e[r],t[4*r+3]=255;let s=new ImageData(t,this.width,this.height);return this.detect(s)}detect(e){let t=null,s=[];for(let m=0;m<this.numOctaves;m++){let x,y;m===0?x=this._applyFilter(e):x=this._downsampleBilinear(s[m-1][s[m-1].length-1]),y=this._applyFilter(x),s.push([x,y])}let r=[];for(let m=0;m<this.numOctaves;m++){let x=this._differenceImageBinomial(s[m][0],s[m][1]);r.push(x)}let a=[];for(let m=1;m<this.numOctaves-1;m++){let x=this._buildExtremas(r[m-1],r[m],r[m+1]);a.push(x)}let i=this._applyPrune(a),o=this._computeLocalization(i,r),l=this._computeOrientationHistograms(o,s),u=this._smoothHistograms(l),c=this._computeExtremaAngles(u),h=this._computeExtremaFreak(s,o,c),d=this._computeFreakDescriptors(h),p=o.arraySync(),f=c.arraySync(),g=d.arraySync();this.debugMode&&(t={pyramidImages:s.map(m=>m.map(x=>x.arraySync())),dogPyramidImages:r.map(m=>m?m.arraySync():null),extremasResults:a.map(m=>m.arraySync()),extremaAngles:c.arraySync(),prunedExtremas:i,localizedExtremas:o.arraySync()}),s.forEach(m=>m.forEach(x=>x.dispose())),r.forEach(m=>m&&m.dispose()),a.forEach(m=>m.dispose()),o.dispose(),l.dispose(),u.dispose(),c.dispose(),h.dispose(),d.dispose();let b=[];for(let m=0;m<p.length;m++){if(p[m][0]==0)continue;let x=[];for(let C=0;C<g[m].length;C+=4){let $=g[m][C],T=g[m][C+1],O=g[m][C+2],M=g[m][C+3],L=$*16777216+T*65536+O*256+M;x.push(L)}let y=p[m][1],w=p[m][2],v=p[m][3]*Math.pow(2,y)+Math.pow(2,y-1)-.5,I=w*Math.pow(2,y)+Math.pow(2,y-1)-.5,S=Math.pow(2,y);b.push({maxima:p[m][0]>0,x:v,y:I,scale:S,angle:f[m],descriptors:x})}return{featurePoints:b,debugExtra:t}}_computeFreakDescriptors(e){if(!this.tensorCaches.computeFreakDescriptors){let s=[],r=[];for(let o=0;o<e.shape[1];o++)for(let l=o+1;l<e.shape[1];l++)s.push(o),r.push(l);let a=jt(s,[s.length]).cast("int32"),i=jt(r,[r.length]).cast("int32");this.tensorCaches.computeFreakDescriptors={positionT:sn(An([a,i],1))}}let{positionT:t}=this.tensorCaches.computeFreakDescriptors;return F(()=>ze().runKernel("ComputeFreakDescriptors",{extremaFreaks:e,positionT:t}))}_computeExtremaFreak(e,t,s){this.tensorCaches._computeExtremaFreak||F(()=>{let i=jt(Cr);this.tensorCaches._computeExtremaFreak={freakPointsT:sn(i)}});let{freakPointsT:r}=this.tensorCaches._computeExtremaFreak,a=[];for(let i=1;i<e.length;i++)a.push(e[i][1]);return F(()=>ze().runKernel("ComputeExtremaFreak",{gaussianImagesT:a,prunedExtremas:t,prunedExtremasAngles:s,freakPointsT:r,pyramidImagesLength:e.length}))}_computeExtremaAngles(e){return F(()=>ze().runKernel("ComputeExtremaAngles",{histograms:e}))}_computeOrientationHistograms(e,t){let s=[];for(let a=1;a<t.length;a++)s.push(t[a][1]);this.tensorCaches.orientationHistograms||F(()=>{let a=-1/(2*Qd*Qd),i=Qd*Zj,o=Math.ceil(i),l=[];for(let u=-o;u<=o;u++)for(let c=-o;c<=o;c++){let h=c*c+u*u;if(h<=i*i){let d=h*a,p=(720+d*(720+d*(360+d*(120+d*(30+d*(6+d))))))*.0013888888;l.push([u,c,p])}}this.tensorCaches.orientationHistograms={radialPropertiesT:sn(jt(l,[l.length,3]))}});let{radialPropertiesT:r}=this.tensorCaches.orientationHistograms;return F(()=>ze().runKernel("ComputeOrientationHistograms",{gaussianImagesT:s,prunedExtremasT:e,radialPropertiesT:r,pyramidImagesLength:t.length}))}_smoothHistograms(e){return F(()=>ze().runKernel("SmoothHistograms",{histograms:e}))}_computeLocalization(e,t){return F(()=>{let s=ze().runKernel("ComputeLocalization",{prunedExtremasList:e,dogPyramidImagesT:t}).arraySync(),r=[];for(let i=0;i<s.length;i++){r.push([]);for(let o=0;o<s[i].length;o++)r[i].push([])}let a=[];for(let i=0;i<e.length;i++)a[i]=[e[i][0],e[i][1],e[i][2],e[i][3]];for(let i=0;i<a.length;i++){if(a[i][0]===0)continue;let o=s[i],l=.5*(o[1][2]-o[1][0]),u=.5*(o[2][1]-o[0][1]),c=o[1][2]+o[1][0]-2*o[1][1],h=o[2][1]+o[0][1]-2*o[1][1],d=.25*(o[0][0]+o[2][2]-o[0][2]-o[2][0]),p=c*h-d*d,f=(h*-l+-d*-u)/p,g=(-d*-l+c*-u)/p,b=a[i][2]+g,m=a[i][3]+f;Math.abs(p)<1e-4||(a[i][2]=b,a[i][3]=m)}return jt(a,[a.length,a[0].length],"float32")})}_applyPrune(e){let t=Da*Da,s=Yj,r=[],a=[];for(let o=0;o<t;o++){a.push([]),r.push([]);for(let l=0;l<s;l++)a[o].push([0,0,0,0]),r[o].push(0)}F(()=>{for(let o=0;o<e.length;o++){let l=ze().runKernel("ExtremaReduction",{extremasResultT:e[o]}),u=o+1,c=l.arraySync(),h=l.shape[0],d=l.shape[1],p=d*2/Da,f=h*2/Da;for(let g=0;g<h;g++)for(let b=0;b<d;b++){let m=c[g][b];if(m==0)continue;let x=m%1e3,y=Math.floor(Math.abs(m)/1e3),w=b*2+(y===2||y===3?1:0),v=g*2+(y===1||y===3?1:0),I=Math.floor(w/p),S=Math.floor(v/f)*Da+I,C=Math.abs(x),$=s;for(;$>=1&&C>r[S][$-1];)$-=1;if($<s){for(let T=s-1;T>=$+1;T--)r[S][T]=r[S][T-1],a[S][T][0]=a[S][T-1][0],a[S][T][1]=a[S][T-1][1],a[S][T][2]=a[S][T-1][2],a[S][T][3]=a[S][T-1][3];r[S][$]=C,a[S][$][0]=x,a[S][$][1]=u,a[S][$][2]=v,a[S][$][3]=w}}}});let i=[];for(let o=0;o<t;o++)for(let l=0;l<s;l++)i.push(a[o][l]);return i}_buildExtremas(e,t,s){return F(()=>ze().runKernel("BuildExtremas",{image0:e,image1:t,image2:s}))}_differenceImageBinomial(e,t){return F(()=>e.sub(t))}_applyFilter(e){return F(()=>ze().runKernel("BinomialFilter",{image:e}))}_downsampleBilinear(e){return F(()=>ze().runKernel("DownsampleBilinear",{image:e}))}_compileAndRun(e,t){let s=Is().compileAndRun(e,t);return ze().makeTensorFromDataId(s.dataId,s.shape,s.dtype)}_runWebGLProgram(e,t,s){let r=Is().runWebGLProgram(e,t,s);return ze().makeTensorFromDataId(r.dataId,r.shape,r.dtype)}},Vg=class{constructor(e,t,s=!1){this.debugMode=s,this.width=e,this.height=t;let r=Math.min(e,t)/2,a=Math.pow(2,Math.round(Math.log(r)/Math.log(2)));this.cropSize=a,this.detector=new Yc(a,a,s),this.kernelCaches={},this.lastRandomIndex=4}detect(e){let t=Math.floor(this.height/2-this.cropSize/2),s=Math.floor(this.width/2-this.cropSize/2),r=this._detect(e,s,t);return this.debugMode&&(r.debugExtra.crop={startX:s,startY:t,cropSize:this.cropSize}),r}detectMoving(e){let t=this.lastRandomIndex%3,s=Math.floor(this.lastRandomIndex/3),r=Math.floor(this.height/2-this.cropSize+s*this.cropSize/2),a=Math.floor(this.width/2-this.cropSize+t*this.cropSize/2);return a<0&&(a=0),r<0&&(r=0),a>=this.width-this.cropSize&&(a=this.width-this.cropSize-1),r>=this.height-this.cropSize&&(r=this.height-this.cropSize-1),this.lastRandomIndex=(this.lastRandomIndex+1)%9,this._detect(e,a,r)}_detect(e,t,s){let r=e.slice([s,t],[this.cropSize,this.cropSize]),{featurePoints:a,debugExtra:i}=this.detector.detect(r);return a.forEach(o=>{o.x+=t,o.y+=s}),this.debugMode&&(i.projectedImage=r.arraySync()),r.dispose(),{featurePoints:a,debugExtra:i}}},tI=({image:n,ratio:e})=>{let t=Math.round(n.width*e),s=Math.round(n.height*e),r=new Uint8Array(t*s);for(let a=0;a<t;a++){let i=Math.round(1*a/e),o=Math.round(1*(a+1)/e)-1;o>=n.width&&(o=n.width-1);for(let l=0;l<s;l++){let u=Math.round(1*l/e),c=Math.round(1*(l+1)/e)-1;c>=n.height&&(c=n.height-1);let h=0,d=0;for(let p=i;p<=o;p++)for(let f=u;f<=c;f++)h+=1*n.data[f*n.width+p],d+=1;r[l*t+a]=Math.floor(h/d)}}return{data:r,width:t,height:s}},Qj=100,Jj=n=>{let e=Qj/Math.min(n.width,n.height),t=[],s=e;for(;;)if(t.push(s),s*=Math.pow(2,1/3),s>=.95){s=1;break}t.push(s),t.reverse();let r=[];for(let a=0;a<t.length;a++)n.width*t[a],n.height*t[a],r.push(Object.assign(tI({image:n,ratio:t[a]}),{scale:t[a]}));return r},eK=n=>{let e=Math.min(n.width,n.height),t=[],s=[];t.push(256/e),t.push(128/e);for(let r=0;r<t.length;r++)s.push(Object.assign(tI({image:n,ratio:t[r]}),{scale:t[r]}));return s},tK=n=>{let{v1:e,v2:t}=n,s=0;for(let r=0;r<e.length;r++){let a=(e[r]^t[r])>>>0;s+=nK(a)}return s},nK=n=>{var e=n-(n>>1&1431655765);return e=(e>>2&858993459)+(e&858993459),e=(e>>4)+e&252645135,e=(e>>8)+e&16711935,e=(e>>16)+e&65535,e},sK=1234,rK=()=>({seed:sK,arrayShuffle(n){let{arr:e,sampleSize:t}=n;for(let s=0;s<t;s++){this.seed=(214013*this.seed+2531011)%-2147483648;let r=this.seed>>16&32767;r=r%e.length;let a=e[s];e[s]=e[r],e[r]=a}},nextInt(n){this.seed=(214013*this.seed+2531011)%-2147483648;let e=this.seed>>16&32767;return e=e%n,e}}),aK=16,iK=128,Gg=8,oK=n=>{let{points:e,pointIndexes:t,randomizer:s}=n,r=[];for(let l=0;l<t.length;l++)r.push(l);let a=Number.MAX_SAFE_INTEGER,i=-1,o=[];for(let l=0;l<iK;l++){s.arrayShuffle({arr:r,sampleSize:Gg});let u=0,c=[];for(let h=0;h<t.length;h++){let d=Number.MAX_SAFE_INTEGER;for(let p=0;p<Gg;p++){let f=t[r[p]],g=tK({v1:e[t[h]].descriptors,v2:e[f].descriptors});g<d&&(c[h]=r[p],d=g)}u+=d}o.push(c),u<a&&(a=u,i=l)}return o[i]},hy=({points:n})=>{let e=[];for(let s=0;s<n.length;s++)e.push(s);let t=rK();return{rootNode:nI({points:n,pointIndexes:e,centerPointIndex:null,randomizer:t})}},nI=n=>{let{points:e,pointIndexes:t,centerPointIndex:s,randomizer:r}=n,a=!1;(t.length<=Gg||t.length<=aK)&&(a=!0);let i={};if(!a){let l=oK({points:e,pointIndexes:t,randomizer:r});for(let u=0;u<l.length;u++)i[t[l[u]]]===void 0&&(i[t[l[u]]]=[]),i[t[l[u]]].push(t[u])}Object.keys(i).length===1&&(a=!0);let o={centerPointIndex:s};if(a){o.leaf=!0,o.pointIndexes=[];for(let l=0;l<t.length;l++)o.pointIndexes.push(t[l]);return o}return o.leaf=!1,o.children=[],Object.keys(i).forEach(l=>{o.children.push(nI({points:e,pointIndexes:i[l],centerPointIndex:l,randomizer:r}))}),o},sr=4294967295;function lK(n,e,t){var s=t/4294967296,r=t;n.setUint32(e,s),n.setUint32(e+4,r)}function sI(n,e,t){var s=Math.floor(t/4294967296),r=t;n.setUint32(e,s),n.setUint32(e+4,r)}function rI(n,e){var t=n.getInt32(e),s=n.getUint32(e+4);return t*4294967296+s}function uK(n,e){var t=n.getUint32(e),s=n.getUint32(e+4);return t*4294967296+s}var Jd,ep,tp,vd=(typeof process>"u"||((Jd=process==null?void 0:process.env)===null||Jd===void 0?void 0:Jd.TEXT_ENCODING)!=="never")&&typeof TextEncoder<"u"&&typeof TextDecoder<"u";function dy(n){for(var e=n.length,t=0,s=0;s<e;){var r=n.charCodeAt(s++);if(r&4294967168)if(!(r&4294965248))t+=2;else{if(r>=55296&&r<=56319&&s<e){var a=n.charCodeAt(s);(a&64512)===56320&&(++s,r=((r&1023)<<10)+(a&1023)+65536)}r&4294901760?t+=4:t+=3}else{t++;continue}}return t}function cK(n,e,t){for(var s=n.length,r=t,a=0;a<s;){var i=n.charCodeAt(a++);if(i&4294967168)if(!(i&4294965248))e[r++]=i>>6&31|192;else{if(i>=55296&&i<=56319&&a<s){var o=n.charCodeAt(a);(o&64512)===56320&&(++a,i=((i&1023)<<10)+(o&1023)+65536)}i&4294901760?(e[r++]=i>>18&7|240,e[r++]=i>>12&63|128,e[r++]=i>>6&63|128):(e[r++]=i>>12&15|224,e[r++]=i>>6&63|128)}else{e[r++]=i;continue}e[r++]=i&63|128}}var Zc=vd?new TextEncoder:void 0,hK=vd?typeof process<"u"&&((ep=process==null?void 0:process.env)===null||ep===void 0?void 0:ep.TEXT_ENCODING)!=="force"?200:0:sr;function dK(n,e,t){e.set(Zc.encode(n),t)}function pK(n,e,t){Zc.encodeInto(n,e.subarray(t))}var fK=Zc!=null&&Zc.encodeInto?pK:dK,gK=4096;function aI(n,e,t){for(var s=e,r=s+t,a=[],i="";s<r;){var o=n[s++];if(!(o&128))a.push(o);else if((o&224)===192){var l=n[s++]&63;a.push((o&31)<<6|l)}else if((o&240)===224){var l=n[s++]&63,u=n[s++]&63;a.push((o&31)<<12|l<<6|u)}else if((o&248)===240){var l=n[s++]&63,u=n[s++]&63,c=n[s++]&63,h=(o&7)<<18|l<<12|u<<6|c;h>65535&&(h-=65536,a.push(h>>>10&1023|55296),h=56320|h&1023),a.push(h)}else a.push(o);a.length>=gK&&(i+=String.fromCharCode.apply(String,a),a.length=0)}return a.length>0&&(i+=String.fromCharCode.apply(String,a)),i}var mK=vd?new TextDecoder:null,bK=vd?typeof process<"u"&&((tp=process==null?void 0:process.env)===null||tp===void 0?void 0:tp.TEXT_DECODER)!=="force"?200:0:sr;function xK(n,e,t){var s=n.subarray(e,e+t);return mK.decode(s)}var nl=(function(){function n(e,t){this.type=e,this.data=t}return n})(),yK=(function(){var n=function(e,t){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(s,r){s.__proto__=r}||function(s,r){for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(s[a]=r[a])},n(e,t)};return function(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Class extends value "+String(t)+" is not a constructor or null");n(e,t);function s(){this.constructor=e}e.prototype=t===null?Object.create(t):(s.prototype=t.prototype,new s)}})(),Wn=(function(n){yK(e,n);function e(t){var s=n.call(this,t)||this,r=Object.create(e.prototype);return Object.setPrototypeOf(s,r),Object.defineProperty(s,"name",{configurable:!0,enumerable:!1,value:e.name}),s}return e})(Error),wK=-1,vK=4294967296-1,kK=17179869184-1;function IK(n){var e=n.sec,t=n.nsec;if(e>=0&&t>=0&&e<=kK)if(t===0&&e<=vK){var s=new Uint8Array(4),r=new DataView(s.buffer);return r.setUint32(0,e),s}else{var a=e/4294967296,i=e&4294967295,s=new Uint8Array(8),r=new DataView(s.buffer);return r.setUint32(0,t<<2|a&3),r.setUint32(4,i),s}else{var s=new Uint8Array(12),r=new DataView(s.buffer);return r.setUint32(0,t),sI(r,4,e),s}}function SK(n){var e=n.getTime(),t=Math.floor(e/1e3),s=(e-t*1e3)*1e6,r=Math.floor(s/1e9);return{sec:t+r,nsec:s-r*1e9}}function CK(n){if(n instanceof Date){var e=SK(n);return IK(e)}else return null}function $K(n){var e=new DataView(n.buffer,n.byteOffset,n.byteLength);switch(n.byteLength){case 4:{var t=e.getUint32(0),s=0;return{sec:t,nsec:s}}case 8:{var r=e.getUint32(0),a=e.getUint32(4),t=(r&3)*4294967296+a,s=r>>>2;return{sec:t,nsec:s}}case 12:{var t=rI(e,4),s=e.getUint32(0);return{sec:t,nsec:s}}default:throw new Wn("Unrecognized data size for timestamp (expected 4, 8, or 12): ".concat(n.length))}}function NK(n){var e=$K(n);return new Date(e.sec*1e3+e.nsec/1e6)}var TK={type:wK,encode:CK,decode:NK},iI=(function(){function n(){this.builtInEncoders=[],this.builtInDecoders=[],this.encoders=[],this.decoders=[],this.register(TK)}return n.prototype.register=function(e){var t=e.type,s=e.encode,r=e.decode;if(t>=0)this.encoders[t]=s,this.decoders[t]=r;else{var a=1+t;this.builtInEncoders[a]=s,this.builtInDecoders[a]=r}},n.prototype.tryToEncode=function(e,t){for(var s=0;s<this.builtInEncoders.length;s++){var r=this.builtInEncoders[s];if(r!=null){var a=r(e,t);if(a!=null){var i=-1-s;return new nl(i,a)}}}for(var s=0;s<this.encoders.length;s++){var r=this.encoders[s];if(r!=null){var a=r(e,t);if(a!=null){var i=s;return new nl(i,a)}}}return e instanceof nl?e:null},n.prototype.decode=function(e,t,s){var r=t<0?this.builtInDecoders[-1-t]:this.decoders[t];return r?r(e,t,s):new nl(t,e)},n.defaultCodec=new n,n})();function Qc(n){return n instanceof Uint8Array?n:ArrayBuffer.isView(n)?new Uint8Array(n.buffer,n.byteOffset,n.byteLength):n instanceof ArrayBuffer?new Uint8Array(n):Uint8Array.from(n)}function EK(n){if(n instanceof ArrayBuffer)return new DataView(n);var e=Qc(n);return new DataView(e.buffer,e.byteOffset,e.byteLength)}var RK=100,AK=2048,FK=(function(){function n(e,t,s,r,a,i,o,l){e===void 0&&(e=iI.defaultCodec),t===void 0&&(t=void 0),s===void 0&&(s=RK),r===void 0&&(r=AK),a===void 0&&(a=!1),i===void 0&&(i=!1),o===void 0&&(o=!1),l===void 0&&(l=!1),this.extensionCodec=e,this.context=t,this.maxDepth=s,this.initialBufferSize=r,this.sortKeys=a,this.forceFloat32=i,this.ignoreUndefined=o,this.forceIntegerToFloat=l,this.pos=0,this.view=new DataView(new ArrayBuffer(this.initialBufferSize)),this.bytes=new Uint8Array(this.view.buffer)}return n.prototype.reinitializeState=function(){this.pos=0},n.prototype.encodeSharedRef=function(e){return this.reinitializeState(),this.doEncode(e,1),this.bytes.subarray(0,this.pos)},n.prototype.encode=function(e){return this.reinitializeState(),this.doEncode(e,1),this.bytes.slice(0,this.pos)},n.prototype.doEncode=function(e,t){if(t>this.maxDepth)throw new Error("Too deep objects in depth ".concat(t));e==null?this.encodeNil():typeof e=="boolean"?this.encodeBoolean(e):typeof e=="number"?this.encodeNumber(e):typeof e=="string"?this.encodeString(e):this.encodeObject(e,t)},n.prototype.ensureBufferSizeToWrite=function(e){var t=this.pos+e;this.view.byteLength<t&&this.resizeBuffer(t*2)},n.prototype.resizeBuffer=function(e){var t=new ArrayBuffer(e),s=new Uint8Array(t),r=new DataView(t);s.set(this.bytes),this.view=r,this.bytes=s},n.prototype.encodeNil=function(){this.writeU8(192)},n.prototype.encodeBoolean=function(e){e===!1?this.writeU8(194):this.writeU8(195)},n.prototype.encodeNumber=function(e){Number.isSafeInteger(e)&&!this.forceIntegerToFloat?e>=0?e<128?this.writeU8(e):e<256?(this.writeU8(204),this.writeU8(e)):e<65536?(this.writeU8(205),this.writeU16(e)):e<4294967296?(this.writeU8(206),this.writeU32(e)):(this.writeU8(207),this.writeU64(e)):e>=-32?this.writeU8(224|e+32):e>=-128?(this.writeU8(208),this.writeI8(e)):e>=-32768?(this.writeU8(209),this.writeI16(e)):e>=-2147483648?(this.writeU8(210),this.writeI32(e)):(this.writeU8(211),this.writeI64(e)):this.forceFloat32?(this.writeU8(202),this.writeF32(e)):(this.writeU8(203),this.writeF64(e))},n.prototype.writeStringHeader=function(e){if(e<32)this.writeU8(160+e);else if(e<256)this.writeU8(217),this.writeU8(e);else if(e<65536)this.writeU8(218),this.writeU16(e);else if(e<4294967296)this.writeU8(219),this.writeU32(e);else throw new Error("Too long string: ".concat(e," bytes in UTF-8"))},n.prototype.encodeString=function(e){var t=5,s=e.length;if(s>hK){var r=dy(e);this.ensureBufferSizeToWrite(t+r),this.writeStringHeader(r),fK(e,this.bytes,this.pos),this.pos+=r}else{var r=dy(e);this.ensureBufferSizeToWrite(t+r),this.writeStringHeader(r),cK(e,this.bytes,this.pos),this.pos+=r}},n.prototype.encodeObject=function(e,t){var s=this.extensionCodec.tryToEncode(e,this.context);if(s!=null)this.encodeExtension(s);else if(Array.isArray(e))this.encodeArray(e,t);else if(ArrayBuffer.isView(e))this.encodeBinary(e);else if(typeof e=="object")this.encodeMap(e,t);else throw new Error("Unrecognized object: ".concat(Object.prototype.toString.apply(e)))},n.prototype.encodeBinary=function(e){var t=e.byteLength;if(t<256)this.writeU8(196),this.writeU8(t);else if(t<65536)this.writeU8(197),this.writeU16(t);else if(t<4294967296)this.writeU8(198),this.writeU32(t);else throw new Error("Too large binary: ".concat(t));var s=Qc(e);this.writeU8a(s)},n.prototype.encodeArray=function(e,t){var s=e.length;if(s<16)this.writeU8(144+s);else if(s<65536)this.writeU8(220),this.writeU16(s);else if(s<4294967296)this.writeU8(221),this.writeU32(s);else throw new Error("Too large array: ".concat(s));for(var r=0,a=e;r<a.length;r++){var i=a[r];this.doEncode(i,t+1)}},n.prototype.countWithoutUndefined=function(e,t){for(var s=0,r=0,a=t;r<a.length;r++){var i=a[r];e[i]!==void 0&&s++}return s},n.prototype.encodeMap=function(e,t){var s=Object.keys(e);this.sortKeys&&s.sort();var r=this.ignoreUndefined?this.countWithoutUndefined(e,s):s.length;if(r<16)this.writeU8(128+r);else if(r<65536)this.writeU8(222),this.writeU16(r);else if(r<4294967296)this.writeU8(223),this.writeU32(r);else throw new Error("Too large map object: ".concat(r));for(var a=0,i=s;a<i.length;a++){var o=i[a],l=e[o];this.ignoreUndefined&&l===void 0||(this.encodeString(o),this.doEncode(l,t+1))}},n.prototype.encodeExtension=function(e){var t=e.data.length;if(t===1)this.writeU8(212);else if(t===2)this.writeU8(213);else if(t===4)this.writeU8(214);else if(t===8)this.writeU8(215);else if(t===16)this.writeU8(216);else if(t<256)this.writeU8(199),this.writeU8(t);else if(t<65536)this.writeU8(200),this.writeU16(t);else if(t<4294967296)this.writeU8(201),this.writeU32(t);else throw new Error("Too large extension object: ".concat(t));this.writeI8(e.type),this.writeU8a(e.data)},n.prototype.writeU8=function(e){this.ensureBufferSizeToWrite(1),this.view.setUint8(this.pos,e),this.pos++},n.prototype.writeU8a=function(e){var t=e.length;this.ensureBufferSizeToWrite(t),this.bytes.set(e,this.pos),this.pos+=t},n.prototype.writeI8=function(e){this.ensureBufferSizeToWrite(1),this.view.setInt8(this.pos,e),this.pos++},n.prototype.writeU16=function(e){this.ensureBufferSizeToWrite(2),this.view.setUint16(this.pos,e),this.pos+=2},n.prototype.writeI16=function(e){this.ensureBufferSizeToWrite(2),this.view.setInt16(this.pos,e),this.pos+=2},n.prototype.writeU32=function(e){this.ensureBufferSizeToWrite(4),this.view.setUint32(this.pos,e),this.pos+=4},n.prototype.writeI32=function(e){this.ensureBufferSizeToWrite(4),this.view.setInt32(this.pos,e),this.pos+=4},n.prototype.writeF32=function(e){this.ensureBufferSizeToWrite(4),this.view.setFloat32(this.pos,e),this.pos+=4},n.prototype.writeF64=function(e){this.ensureBufferSizeToWrite(8),this.view.setFloat64(this.pos,e),this.pos+=8},n.prototype.writeU64=function(e){this.ensureBufferSizeToWrite(8),lK(this.view,this.pos,e),this.pos+=8},n.prototype.writeI64=function(e){this.ensureBufferSizeToWrite(8),sI(this.view,this.pos,e),this.pos+=8},n})(),DK={};function _K(n,e){e===void 0&&(e=DK);var t=new FK(e.extensionCodec,e.context,e.maxDepth,e.initialBufferSize,e.sortKeys,e.forceFloat32,e.ignoreUndefined,e.forceIntegerToFloat);return t.encodeSharedRef(n)}function np(n){return"".concat(n<0?"-":"","0x").concat(Math.abs(n).toString(16).padStart(2,"0"))}var OK=16,MK=16,LK=(function(){function n(e,t){e===void 0&&(e=OK),t===void 0&&(t=MK),this.maxKeyLength=e,this.maxLengthPerKey=t,this.hit=0,this.miss=0,this.caches=[];for(var s=0;s<this.maxKeyLength;s++)this.caches.push([])}return n.prototype.canBeCached=function(e){return e>0&&e<=this.maxKeyLength},n.prototype.find=function(e,t,s){var r=this.caches[s-1];e:for(var a=0,i=r;a<i.length;a++){for(var o=i[a],l=o.bytes,u=0;u<s;u++)if(l[u]!==e[t+u])continue e;return o.str}return null},n.prototype.store=function(e,t){var s=this.caches[e.length-1],r={bytes:e,str:t};s.length>=this.maxLengthPerKey?s[Math.random()*s.length|0]=r:s.push(r)},n.prototype.decode=function(e,t,s){var r=this.find(e,t,s);if(r!=null)return this.hit++,r;this.miss++;var a=aI(e,t,s),i=Uint8Array.prototype.slice.call(e,t,t+s);return this.store(i,a),a},n})(),zK=function(n,e,t,s){function r(a){return a instanceof t?a:new t(function(i){i(a)})}return new(t||(t=Promise))(function(a,i){function o(c){try{u(s.next(c))}catch(h){i(h)}}function l(c){try{u(s.throw(c))}catch(h){i(h)}}function u(c){c.done?a(c.value):r(c.value).then(o,l)}u((s=s.apply(n,e||[])).next())})},sp=function(n,e){var t={label:0,sent:function(){if(a[0]&1)throw a[1];return a[1]},trys:[],ops:[]},s,r,a,i;return i={next:o(0),throw:o(1),return:o(2)},typeof Symbol=="function"&&(i[Symbol.iterator]=function(){return this}),i;function o(u){return function(c){return l([u,c])}}function l(u){if(s)throw new TypeError("Generator is already executing.");for(;t;)try{if(s=1,r&&(a=u[0]&2?r.return:u[0]?r.throw||((a=r.return)&&a.call(r),0):r.next)&&!(a=a.call(r,u[1])).done)return a;switch(r=0,a&&(u=[u[0]&2,a.value]),u[0]){case 0:case 1:a=u;break;case 4:return t.label++,{value:u[1],done:!1};case 5:t.label++,r=u[1],u=[0];continue;case 7:u=t.ops.pop(),t.trys.pop();continue;default:if(a=t.trys,!(a=a.length>0&&a[a.length-1])&&(u[0]===6||u[0]===2)){t=0;continue}if(u[0]===3&&(!a||u[1]>a[0]&&u[1]<a[3])){t.label=u[1];break}if(u[0]===6&&t.label<a[1]){t.label=a[1],a=u;break}if(a&&t.label<a[2]){t.label=a[2],t.ops.push(u);break}a[2]&&t.ops.pop(),t.trys.pop();continue}u=e.call(n,t)}catch(c){u=[6,c],r=0}finally{s=a=0}if(u[0]&5)throw u[1];return{value:u[0]?u[1]:void 0,done:!0}}},py=function(n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=n[Symbol.asyncIterator],t;return e?e.call(n):(n=typeof __values=="function"?__values(n):n[Symbol.iterator](),t={},s("next"),s("throw"),s("return"),t[Symbol.asyncIterator]=function(){return this},t);function s(a){t[a]=n[a]&&function(i){return new Promise(function(o,l){i=n[a](i),r(o,l,i.done,i.value)})}}function r(a,i,o,l){Promise.resolve(l).then(function(u){a({value:u,done:o})},i)}},Yr=function(n){return this instanceof Yr?(this.v=n,this):new Yr(n)},PK=function(n,e,t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var s=t.apply(n,e||[]),r,a=[];return r={},i("next"),i("throw"),i("return"),r[Symbol.asyncIterator]=function(){return this},r;function i(d){s[d]&&(r[d]=function(p){return new Promise(function(f,g){a.push([d,p,f,g])>1||o(d,p)})})}function o(d,p){try{l(s[d](p))}catch(f){h(a[0][3],f)}}function l(d){d.value instanceof Yr?Promise.resolve(d.value.v).then(u,c):h(a[0][2],d)}function u(d){o("next",d)}function c(d){o("throw",d)}function h(d,p){d(p),a.shift(),a.length&&o(a[0][0],a[0][1])}},BK=function(n){var e=typeof n;return e==="string"||e==="number"},_a=-1,Cx=new DataView(new ArrayBuffer(0)),WK=new Uint8Array(Cx.buffer),Hg=(function(){try{Cx.getInt8(0)}catch(n){return n.constructor}throw new Error("never reached")})(),fy=new Hg("Insufficient data"),UK=new LK,VK=(function(){function n(e,t,s,r,a,i,o,l){e===void 0&&(e=iI.defaultCodec),t===void 0&&(t=void 0),s===void 0&&(s=sr),r===void 0&&(r=sr),a===void 0&&(a=sr),i===void 0&&(i=sr),o===void 0&&(o=sr),l===void 0&&(l=UK),this.extensionCodec=e,this.context=t,this.maxStrLength=s,this.maxBinLength=r,this.maxArrayLength=a,this.maxMapLength=i,this.maxExtLength=o,this.keyDecoder=l,this.totalPos=0,this.pos=0,this.view=Cx,this.bytes=WK,this.headByte=_a,this.stack=[]}return n.prototype.reinitializeState=function(){this.totalPos=0,this.headByte=_a,this.stack.length=0},n.prototype.setBuffer=function(e){this.bytes=Qc(e),this.view=EK(this.bytes),this.pos=0},n.prototype.appendBuffer=function(e){if(this.headByte===_a&&!this.hasRemaining(1))this.setBuffer(e);else{var t=this.bytes.subarray(this.pos),s=Qc(e),r=new Uint8Array(t.length+s.length);r.set(t),r.set(s,t.length),this.setBuffer(r)}},n.prototype.hasRemaining=function(e){return this.view.byteLength-this.pos>=e},n.prototype.createExtraByteError=function(e){var t=this,s=t.view,r=t.pos;return new RangeError("Extra ".concat(s.byteLength-r," of ").concat(s.byteLength," byte(s) found at buffer[").concat(e,"]"))},n.prototype.decode=function(e){this.reinitializeState(),this.setBuffer(e);var t=this.doDecodeSync();if(this.hasRemaining(1))throw this.createExtraByteError(this.pos);return t},n.prototype.decodeMulti=function(e){return sp(this,function(t){switch(t.label){case 0:this.reinitializeState(),this.setBuffer(e),t.label=1;case 1:return this.hasRemaining(1)?[4,this.doDecodeSync()]:[3,3];case 2:return t.sent(),[3,1];case 3:return[2]}})},n.prototype.decodeAsync=function(e){var t,s,r,a;return zK(this,void 0,void 0,function(){var i,o,l,u,c,h,d,p;return sp(this,function(f){switch(f.label){case 0:i=!1,f.label=1;case 1:f.trys.push([1,6,7,12]),t=py(e),f.label=2;case 2:return[4,t.next()];case 3:if(s=f.sent(),!!s.done)return[3,5];if(l=s.value,i)throw this.createExtraByteError(this.totalPos);this.appendBuffer(l);try{o=this.doDecodeSync(),i=!0}catch(g){if(!(g instanceof Hg))throw g}this.totalPos+=this.pos,f.label=4;case 4:return[3,2];case 5:return[3,12];case 6:return u=f.sent(),r={error:u},[3,12];case 7:return f.trys.push([7,,10,11]),s&&!s.done&&(a=t.return)?[4,a.call(t)]:[3,9];case 8:f.sent(),f.label=9;case 9:return[3,11];case 10:if(r)throw r.error;return[7];case 11:return[7];case 12:if(i){if(this.hasRemaining(1))throw this.createExtraByteError(this.totalPos);return[2,o]}throw c=this,h=c.headByte,d=c.pos,p=c.totalPos,new RangeError("Insufficient data in parsing ".concat(np(h)," at ").concat(p," (").concat(d," in the current buffer)"))}})})},n.prototype.decodeArrayStream=function(e){return this.decodeMultiAsync(e,!0)},n.prototype.decodeStream=function(e){return this.decodeMultiAsync(e,!1)},n.prototype.decodeMultiAsync=function(e,t){return PK(this,arguments,function(){var s,r,a,i,o,l,u,c,h;return sp(this,function(d){switch(d.label){case 0:s=t,r=-1,d.label=1;case 1:d.trys.push([1,13,14,19]),a=py(e),d.label=2;case 2:return[4,Yr(a.next())];case 3:if(i=d.sent(),!!i.done)return[3,12];if(o=i.value,t&&r===0)throw this.createExtraByteError(this.totalPos);this.appendBuffer(o),s&&(r=this.readArraySize(),s=!1,this.complete()),d.label=4;case 4:d.trys.push([4,9,,10]),d.label=5;case 5:return[4,Yr(this.doDecodeSync())];case 6:return[4,d.sent()];case 7:return d.sent(),--r===0?[3,8]:[3,5];case 8:return[3,10];case 9:if(l=d.sent(),!(l instanceof Hg))throw l;return[3,10];case 10:this.totalPos+=this.pos,d.label=11;case 11:return[3,2];case 12:return[3,19];case 13:return u=d.sent(),c={error:u},[3,19];case 14:return d.trys.push([14,,17,18]),i&&!i.done&&(h=a.return)?[4,Yr(h.call(a))]:[3,16];case 15:d.sent(),d.label=16;case 16:return[3,18];case 17:if(c)throw c.error;return[7];case 18:return[7];case 19:return[2]}})})},n.prototype.doDecodeSync=function(){e:for(;;){var e=this.readHeadByte(),t=void 0;if(e>=224)t=e-256;else if(e<192)if(e<128)t=e;else if(e<144){var s=e-128;if(s!==0){this.pushMapState(s),this.complete();continue e}else t={}}else if(e<160){var s=e-144;if(s!==0){this.pushArrayState(s),this.complete();continue e}else t=[]}else{var r=e-160;t=this.decodeUtf8String(r,0)}else if(e===192)t=null;else if(e===194)t=!1;else if(e===195)t=!0;else if(e===202)t=this.readF32();else if(e===203)t=this.readF64();else if(e===204)t=this.readU8();else if(e===205)t=this.readU16();else if(e===206)t=this.readU32();else if(e===207)t=this.readU64();else if(e===208)t=this.readI8();else if(e===209)t=this.readI16();else if(e===210)t=this.readI32();else if(e===211)t=this.readI64();else if(e===217){var r=this.lookU8();t=this.decodeUtf8String(r,1)}else if(e===218){var r=this.lookU16();t=this.decodeUtf8String(r,2)}else if(e===219){var r=this.lookU32();t=this.decodeUtf8String(r,4)}else if(e===220){var s=this.readU16();if(s!==0){this.pushArrayState(s),this.complete();continue e}else t=[]}else if(e===221){var s=this.readU32();if(s!==0){this.pushArrayState(s),this.complete();continue e}else t=[]}else if(e===222){var s=this.readU16();if(s!==0){this.pushMapState(s),this.complete();continue e}else t={}}else if(e===223){var s=this.readU32();if(s!==0){this.pushMapState(s),this.complete();continue e}else t={}}else if(e===196){var s=this.lookU8();t=this.decodeBinary(s,1)}else if(e===197){var s=this.lookU16();t=this.decodeBinary(s,2)}else if(e===198){var s=this.lookU32();t=this.decodeBinary(s,4)}else if(e===212)t=this.decodeExtension(1,0);else if(e===213)t=this.decodeExtension(2,0);else if(e===214)t=this.decodeExtension(4,0);else if(e===215)t=this.decodeExtension(8,0);else if(e===216)t=this.decodeExtension(16,0);else if(e===199){var s=this.lookU8();t=this.decodeExtension(s,1)}else if(e===200){var s=this.lookU16();t=this.decodeExtension(s,2)}else if(e===201){var s=this.lookU32();t=this.decodeExtension(s,4)}else throw new Wn("Unrecognized type byte: ".concat(np(e)));this.complete();for(var a=this.stack;a.length>0;){var i=a[a.length-1];if(i.type===0)if(i.array[i.position]=t,i.position++,i.position===i.size)a.pop(),t=i.array;else continue e;else if(i.type===1){if(!BK(t))throw new Wn("The type of key must be string or number but "+typeof t);if(t==="__proto__")throw new Wn("The key __proto__ is not allowed");i.key=t,i.type=2;continue e}else if(i.map[i.key]=t,i.readCount++,i.readCount===i.size)a.pop(),t=i.map;else{i.key=null,i.type=1;continue e}}return t}},n.prototype.readHeadByte=function(){return this.headByte===_a&&(this.headByte=this.readU8()),this.headByte},n.prototype.complete=function(){this.headByte=_a},n.prototype.readArraySize=function(){var e=this.readHeadByte();switch(e){case 220:return this.readU16();case 221:return this.readU32();default:{if(e<160)return e-144;throw new Wn("Unrecognized array type byte: ".concat(np(e)))}}},n.prototype.pushMapState=function(e){if(e>this.maxMapLength)throw new Wn("Max length exceeded: map length (".concat(e,") > maxMapLengthLength (").concat(this.maxMapLength,")"));this.stack.push({type:1,size:e,key:null,readCount:0,map:{}})},n.prototype.pushArrayState=function(e){if(e>this.maxArrayLength)throw new Wn("Max length exceeded: array length (".concat(e,") > maxArrayLength (").concat(this.maxArrayLength,")"));this.stack.push({type:0,size:e,array:new Array(e),position:0})},n.prototype.decodeUtf8String=function(e,t){var s;if(e>this.maxStrLength)throw new Wn("Max length exceeded: UTF-8 byte length (".concat(e,") > maxStrLength (").concat(this.maxStrLength,")"));if(this.bytes.byteLength<this.pos+t+e)throw fy;var r=this.pos+t,a;return this.stateIsMapKey()&&!((s=this.keyDecoder)===null||s===void 0)&&s.canBeCached(e)?a=this.keyDecoder.decode(this.bytes,r,e):e>bK?a=xK(this.bytes,r,e):a=aI(this.bytes,r,e),this.pos+=t+e,a},n.prototype.stateIsMapKey=function(){if(this.stack.length>0){var e=this.stack[this.stack.length-1];return e.type===1}return!1},n.prototype.decodeBinary=function(e,t){if(e>this.maxBinLength)throw new Wn("Max length exceeded: bin length (".concat(e,") > maxBinLength (").concat(this.maxBinLength,")"));if(!this.hasRemaining(e+t))throw fy;var s=this.pos+t,r=this.bytes.subarray(s,s+e);return this.pos+=t+e,r},n.prototype.decodeExtension=function(e,t){if(e>this.maxExtLength)throw new Wn("Max length exceeded: ext length (".concat(e,") > maxExtLength (").concat(this.maxExtLength,")"));var s=this.view.getInt8(this.pos+t),r=this.decodeBinary(e,t+1);return this.extensionCodec.decode(r,s,this.context)},n.prototype.lookU8=function(){return this.view.getUint8(this.pos)},n.prototype.lookU16=function(){return this.view.getUint16(this.pos)},n.prototype.lookU32=function(){return this.view.getUint32(this.pos)},n.prototype.readU8=function(){var e=this.view.getUint8(this.pos);return this.pos++,e},n.prototype.readI8=function(){var e=this.view.getInt8(this.pos);return this.pos++,e},n.prototype.readU16=function(){var e=this.view.getUint16(this.pos);return this.pos+=2,e},n.prototype.readI16=function(){var e=this.view.getInt16(this.pos);return this.pos+=2,e},n.prototype.readU32=function(){var e=this.view.getUint32(this.pos);return this.pos+=4,e},n.prototype.readI32=function(){var e=this.view.getInt32(this.pos);return this.pos+=4,e},n.prototype.readU64=function(){var e=uK(this.view,this.pos);return this.pos+=8,e},n.prototype.readI64=function(){var e=rI(this.view,this.pos);return this.pos+=8,e},n.prototype.readF32=function(){var e=this.view.getFloat32(this.pos);return this.pos+=4,e},n.prototype.readF64=function(){var e=this.view.getFloat64(this.pos);return this.pos+=8,e},n})(),GK={};function HK(n,e){e===void 0&&(e=GK);var t=new VK(e.extensionCodec,e.context,e.maxStrLength,e.maxBinLength,e.maxArrayLength,e.maxMapLength,e.maxExtLength);return t.decode(n)}var gy=2,jg=class{constructor(){this.data=null}compileImageTargets(e,t){return new Promise(async(s,r)=>{let a=[];for(let u=0;u<e.length;u++){let c=e[u],h=this.createProcessCanvas(c).getContext("2d");h.drawImage(c,0,0,c.width,c.height);let d=h.getImageData(0,0,c.width,c.height),p=new Uint8Array(c.width*c.height);for(let g=0;g<p.length;g++){let b=g*4;p[g]=Math.floor((d.data[b]+d.data[b+1]+d.data[b+2])/3)}let f={data:p,height:c.height,width:c.width};a.push(f)}let i=50/a.length,o=0;this.data=[];for(let u=0;u<a.length;u++){let c=a[u],h=Jj(c),d=i/h.length,p=await jK(h,()=>{o+=d,t(o)});this.data.push({targetImage:c,imageList:h,matchingData:p})}for(let u=0;u<a.length;u++){let c=eK(a[u]);this.data[u].trackingImageList=c}let l=await this.compileTrack({progressCallback:t,targetImages:a,basePercent:50});for(let u=0;u<a.length;u++)this.data[u].trackingData=l[u];s(this.data)})}exportData(){let e=[];for(let t=0;t<this.data.length;t++)e.push({targetImage:{width:this.data[t].targetImage.width,height:this.data[t].targetImage.height},trackingData:this.data[t].trackingData,matchingData:this.data[t].matchingData});return _K({v:gy,dataList:e})}importData(e){let t=HK(new Uint8Array(e));if(!t.v||t.v!==gy)return console.error("Your compiled .mind might be outdated. Please recompile"),[];let{dataList:s}=t;this.data=[];for(let r=0;r<s.length;r++)this.data.push({targetImage:s[r].targetImage,trackingData:s[r].trackingData,matchingData:s[r].matchingData});return this.data}createProcessCanvas(e){console.warn("missing createProcessCanvas implementation")}compileTrack({progressCallback:e,targetImages:t,basePercent:s}){console.warn("missing compileTrack implementation")}},jK=async(n,e)=>{let t=[];for(let s=0;s<n.length;s++){let r=n[s],a=new Yc(r.width,r.height);await id(),F(()=>{let i=jt(r.data,[r.data.length],"float32").reshape([r.height,r.width]),{featurePoints:o}=a.detect(i),l=o.filter(d=>d.maxima),u=o.filter(d=>!d.maxima),c=hy({points:l}),h=hy({points:u});t.push({maximaPoints:l,minimaPoints:u,maximaPointsCluster:c,minimaPointsCluster:h,width:r.width,height:r.height,scale:r.scale}),e(s)})}return t};function KK(){throw Error("Compile the image target offline")}var Kg=class extends jg{createProcessCanvas(e){let t=document.createElement("canvas");return t.width=e.width,t.height=e.height,t}compileTrack({progressCallback:e,targetImages:t,basePercent:s}){return new Promise((r,a)=>{let i=new KK;i.onmessage=o=>{o.data.type==="progress"?e(s+o.data.percent*s/100):o.data.type==="compileDone"&&r(o.data.list)},i.postMessage({type:"compile",targetImages:t})})}},qg=class{constructor(e,t){this.width=e,this.height=t,this.texShape=[t,e];let s=document.createElement("canvas").getContext("2d");s.canvas.width=e,s.canvas.height=t,this.context=s,this.program=this.buildProgram(e,t);let r=Is();this.tempPixelHandle=r.makeTensorInfo(this.texShape,"float32"),r.texData.get(this.tempPixelHandle.dataId).usage=2}_loadInput(e){return F(()=>{let t=VT(e);return t=t.mean(2),t})}loadInput(e){let t=this.context;if(t.clearRect(0,0,this.context.canvas.width,this.context.canvas.height),e.width===this.height&&e.height===this.width){let r=this.context.canvas.width/2,a=this.context.canvas.height/2;t.save(),t.translate(r,a),t.rotate(90*Math.PI/180),t.drawImage(e,-e.width/2,-e.height/2),t.restore()}else this.context.drawImage(e,0,0,e.width,e.height);let s=Is();return s.gpgpu.uploadPixelDataToTexture(s.getTexture(this.tempPixelHandle.dataId),this.context.canvas),this._compileAndRun(this.program,[this.tempPixelHandle])}buildProgram(e,t){let s=z().getNumber("WEBGL_VERSION")===2?"texture":"texture2D";return{variableNames:["A"],outputShape:this.texShape,userCode:`
	void main() {
	  ivec2 coords = getOutputCoords();
	  int texR = coords[0];
	  int texC = coords[1];
	  vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${e}.0, ${t}.0);

	  vec4 values = ${s}(A, uv);
	  setOutput((0.299 * values.r + 0.587 * values.g + 0.114 * values.b) * 255.0);
	}
      `}}_compileAndRun(e,t){let s=Is().compileAndRun(e,t);return ze().makeTensorFromDataId(s.dataId,s.shape,s.dtype)}_runWebGLProgram(e,t,s){let r=Is().runWebGLProgram(e,t,s);return ze().makeTensorFromDataId(r.dataId,r.shape,r.dtype)}},rp={memory:dl,nextFrame:id},qK=.001,XK=1e3,YK=5,ZK=5,Xg=class{constructor({inputWidth:e,inputHeight:t,onUpdate:s=null,debugMode:r=!1,maxTrack:a=1,warmupTolerance:i=null,missTolerance:o=null,filterMinCF:l=null,filterBeta:u=null}){this.inputWidth=e,this.inputHeight=t,this.maxTrack=a,this.filterMinCF=l===null?qK:l,this.filterBeta=u===null?XK:u,this.warmupTolerance=i===null?YK:i,this.missTolerance=o===null?ZK:o,this.cropDetector=new Vg(this.inputWidth,this.inputHeight,r),this.inputLoader=new qg(this.inputWidth,this.inputHeight),this.markerDimensions=null,this.onUpdate=s,this.debugMode=r,this.processingVideo=!1,this.interestedTargetIndex=-1,this.trackingStates=[];let c=10,h=1e5,d=45*Math.PI/180,p=this.inputHeight/2/Math.tan(d/2);this.projectionTransform=[[p,0,this.inputWidth/2],[0,p,this.inputHeight/2],[0,0,1]],this.projectionMatrix=this._glProjectionMatrix({projectionTransform:this.projectionTransform,width:this.inputWidth,height:this.inputHeight,near:c,far:h}),this.worker=new nj,this.workerMatchDone=null,this.workerTrackDone=null,this.worker.onmessage=f=>{f.data.type==="matchDone"&&this.workerMatchDone!==null&&this.workerMatchDone(f.data),f.data.type==="trackUpdateDone"&&this.workerTrackDone!==null&&this.workerTrackDone(f.data)}}showTFStats(){console.log(rp.memory().numTensors),console.table(rp.memory())}addImageTargets(e){return new Promise(async(t,s)=>{let r=await(await fetch(e)).arrayBuffer(),a=this.addImageTargetsFromBuffer(r);t(a)})}addImageTargetsFromBuffer(e){let t=new Kg().importData(e),s=[],r=[],a=[];for(let i=0;i<t.length;i++)r.push(t[i].matchingData),s.push(t[i].trackingData),a.push([t[i].targetImage.width,t[i].targetImage.height]);return this.tracker=new Ug(a,s,this.projectionTransform,this.inputWidth,this.inputHeight,this.debugMode),this.worker.postMessage({type:"setup",inputWidth:this.inputWidth,inputHeight:this.inputHeight,projectionTransform:this.projectionTransform,debugMode:this.debugMode,matchingDataList:r}),this.markerDimensions=a,{dimensions:a,matchingDataList:r,trackingDataList:s}}dispose(){this.stopProcessVideo(),this.worker.postMessage({type:"dispose"})}dummyRun(e){let t=this.inputLoader.loadInput(e);this.cropDetector.detect(t),this.tracker.dummyRun(t),t.dispose()}getProjectionMatrix(){return this.projectionMatrix}getRotatedZ90Matrix(e){return[-e[1],e[0],e[2],e[3],-e[5],e[4],e[6],e[7],-e[9],e[8],e[10],e[11],-e[13],e[12],e[14],e[15]]}getWorldMatrix(e,t){return this._glModelViewMatrix(e,t)}async _detectAndMatch(e,t){let{featurePoints:s}=this.cropDetector.detectMoving(e),{targetIndex:r,modelViewTransform:a}=await this._workerMatch(s,t);return{targetIndex:r,modelViewTransform:a}}async _trackAndUpdate(e,t,s){let{worldCoords:r,screenCoords:a}=this.tracker.track(e,t,s);return r.length<4?null:await this._workerTrackUpdate(t,{worldCoords:r,screenCoords:a})}processVideo(e){if(!this.processingVideo){this.processingVideo=!0,this.trackingStates=[];for(let t=0;t<this.markerDimensions.length;t++)this.trackingStates.push({showing:!1,isTracking:!1,currentModelViewTransform:null,trackCount:0,trackMiss:0,filter:new Bo({minCutOff:this.filterMinCF,beta:this.filterBeta})});(async()=>{for(;this.processingVideo;){let t=this.inputLoader.loadInput(e);if(this.trackingStates.reduce((s,r)=>s+(r.isTracking?1:0),0)<this.maxTrack){let s=[];for(let i=0;i<this.trackingStates.length;i++)this.trackingStates[i].isTracking!==!0&&(this.interestedTargetIndex!==-1&&this.interestedTargetIndex!==i||s.push(i));let{targetIndex:r,modelViewTransform:a}=await this._detectAndMatch(t,s);r!==-1&&(this.trackingStates[r].isTracking=!0,this.trackingStates[r].currentModelViewTransform=a)}for(let s=0;s<this.trackingStates.length;s++){let r=this.trackingStates[s];if(r.isTracking){let a=await this._trackAndUpdate(t,r.currentModelViewTransform,s);a===null?r.isTracking=!1:r.currentModelViewTransform=a}if(r.showing||r.isTracking&&(r.trackMiss=0,r.trackCount+=1,r.trackCount>this.warmupTolerance&&(r.showing=!0,r.trackingMatrix=null,r.filter.reset())),r.showing&&(r.isTracking?r.trackMiss=0:(r.trackCount=0,r.trackMiss+=1,r.trackMiss>this.missTolerance&&(r.showing=!1,r.trackingMatrix=null,this.onUpdate&&this.onUpdate({type:"updateMatrix",targetIndex:s,worldMatrix:null})))),r.showing){let a=this._glModelViewMatrix(r.currentModelViewTransform,s);r.trackingMatrix=r.filter.filter(Date.now(),a);let i=[];for(let o=0;o<r.trackingMatrix.length;o++)i[o]=r.trackingMatrix[o];e.width===this.inputHeight&&e.height===this.inputWidth&&(i=this.getRotatedZ90Matrix(i)),this.onUpdate&&this.onUpdate({type:"updateMatrix",targetIndex:s,worldMatrix:i})}}t.dispose(),this.onUpdate&&this.onUpdate({type:"processDone"}),await rp.nextFrame()}})()}}stopProcessVideo(){this.processingVideo=!1}async detect(e){let t=this.inputLoader.loadInput(e),{featurePoints:s,debugExtra:r}=await this.cropDetector.detect(t);return t.dispose(),{featurePoints:s,debugExtra:r}}async match(e,t){let{modelViewTransform:s,debugExtra:r}=await this._workerMatch(e,[t]);return{modelViewTransform:s,debugExtra:r}}async track(e,t,s){let r=this.inputLoader.loadInput(e),a=this.tracker.track(r,t,s);return r.dispose(),a}async trackUpdate(e,t){return t.worldCoords.length<4?null:await this._workerTrackUpdate(e,t)}_workerMatch(e,t){return new Promise(async(s,r)=>{this.workerMatchDone=a=>{s({targetIndex:a.targetIndex,modelViewTransform:a.modelViewTransform,debugExtra:a.debugExtra})},this.worker.postMessage({type:"match",featurePoints:e,targetIndexes:t})})}_workerTrackUpdate(e,t){return new Promise(async(s,r)=>{this.workerTrackDone=o=>{s(o.modelViewTransform)};let{worldCoords:a,screenCoords:i}=t;this.worker.postMessage({type:"trackUpdate",modelViewTransform:e,worldCoords:a,screenCoords:i})})}_glModelViewMatrix(e,t){let s=this.markerDimensions[t][1];return[e[0][0],-e[1][0],-e[2][0],0,-e[0][1],e[1][1],e[2][1],0,-e[0][2],e[1][2],e[2][2],0,e[0][1]*s+e[0][3],-(e[1][1]*s+e[1][3]),-(e[2][1]*s+e[2][3]),1]}_glProjectionMatrix({projectionTransform:e,width:t,height:s,near:r,far:a}){let i=[[2*e[0][0]/t,0,-(2*e[0][2]/t-1),0],[0,2*e[1][1]/s,-(2*e[1][2]/s-1),0],[0,0,-(a+r)/(a-r),-2*a*r/(a-r)],[0,0,-1,0]],o=[];for(let l=0;l<4;l++)for(let u=0;u<4;u++)o.push(i[u][l]);return o}};export{Xg as Controller};
/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2017 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2023 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the 'License');
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an 'AS IS' BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2021 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2022 Google LLC.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2022 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */
/** @license See the LICENSE file. */
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2022 CodeSmith LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2023 CodeSmith LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */
/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * =============================================================================
 */
/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the License);
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an AS IS BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */
