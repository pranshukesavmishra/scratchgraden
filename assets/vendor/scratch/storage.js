(function(s,o){typeof exports=="object"&&typeof module=="object"?module.exports=o():typeof define=="function"&&define.amd?define([],o):typeof exports=="object"?exports.ScratchStorage=o():s.ScratchStorage=o()})(window,function(){return(function(r){var s={};function o(n){if(s[n])return s[n].exports;var f=s[n]={i:n,l:!1,exports:{}};return r[n].call(f.exports,f,f.exports,o),f.l=!0,f.exports}return o.m=r,o.c=s,o.d=function(n,f,i){o.o(n,f)||Object.defineProperty(n,f,{enumerable:!0,get:i})},o.r=function(n){typeof Symbol!="undefined"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})},o.t=function(n,f){if(f&1&&(n=o(n)),f&8||f&4&&typeof n=="object"&&n&&n.__esModule)return n;var i=Object.create(null);if(o.r(i),Object.defineProperty(i,"default",{enumerable:!0,value:n}),f&2&&typeof n!="string")for(var u in n)o.d(i,u,function(c){return n[c]}.bind(null,u));return i},o.n=function(n){var f=n&&n.__esModule?function(){return n.default}:function(){return n};return o.d(f,"a",f),f},o.o=function(n,f){return Object.prototype.hasOwnProperty.call(n,f)},o.p="",o(o.s="./src/index.js")})({"./node_modules/@babel/runtime/helpers/arrayLikeToArray.js":(function(r,s){function o(n,f){(f==null||f>n.length)&&(f=n.length);for(var i=0,u=new Array(f);i<f;i++)u[i]=n[i];return u}r.exports=o,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/arrayWithHoles.js":(function(r,s){function o(n){if(Array.isArray(n))return n}r.exports=o,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/assertThisInitialized.js":(function(r,s){function o(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}r.exports=o,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/classCallCheck.js":(function(r,s){function o(n,f){if(!(n instanceof f))throw new TypeError("Cannot call a class as a function")}r.exports=o,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/createClass.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/toPropertyKey.js");function f(u,c){for(var d=0;d<c.length;d++){var x=c[d];x.enumerable=x.enumerable||!1,x.configurable=!0,"value"in x&&(x.writable=!0),Object.defineProperty(u,n(x.key),x)}}function i(u,c,d){return c&&f(u.prototype,c),d&&f(u,d),Object.defineProperty(u,"prototype",{writable:!1}),u}r.exports=i,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/getPrototypeOf.js":(function(r,s){function o(n){return r.exports=o=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(i){return i.__proto__||Object.getPrototypeOf(i)},r.exports.__esModule=!0,r.exports.default=r.exports,o(n)}r.exports=o,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/inherits.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/setPrototypeOf.js");function f(i,u){if(typeof u!="function"&&u!==null)throw new TypeError("Super expression must either be null or a function");i.prototype=Object.create(u&&u.prototype,{constructor:{value:i,writable:!0,configurable:!0}}),Object.defineProperty(i,"prototype",{writable:!1}),u&&n(i,u)}r.exports=f,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/iterableToArrayLimit.js":(function(r,s){function o(n,f){var i=n==null?null:typeof Symbol!="undefined"&&n[Symbol.iterator]||n["@@iterator"];if(i!=null){var u,c,d,x,h=[],P=!0,B=!1;try{if(d=(i=i.call(n)).next,f===0){if(Object(i)!==i)return;P=!1}else for(;!(P=(u=d.call(i)).done)&&(h.push(u.value),h.length!==f);P=!0);}catch(C){B=!0,c=C}finally{try{if(!P&&i.return!=null&&(x=i.return(),Object(x)!==x))return}finally{if(B)throw c}}return h}}r.exports=o,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/nonIterableRest.js":(function(r,s){function o(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}r.exports=o,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/objectWithoutProperties.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/objectWithoutPropertiesLoose.js");function f(i,u){if(i==null)return{};var c=n(i,u),d,x;if(Object.getOwnPropertySymbols){var h=Object.getOwnPropertySymbols(i);for(x=0;x<h.length;x++)d=h[x],!(u.indexOf(d)>=0)&&Object.prototype.propertyIsEnumerable.call(i,d)&&(c[d]=i[d])}return c}r.exports=f,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/objectWithoutPropertiesLoose.js":(function(r,s){function o(n,f){if(n==null)return{};var i={},u=Object.keys(n),c,d;for(d=0;d<u.length;d++)c=u[d],!(f.indexOf(c)>=0)&&(i[c]=n[c]);return i}r.exports=o,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/possibleConstructorReturn.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/typeof.js").default,f=o("./node_modules/@babel/runtime/helpers/assertThisInitialized.js");function i(u,c){if(c&&(n(c)==="object"||typeof c=="function"))return c;if(c!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return f(u)}r.exports=i,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/setPrototypeOf.js":(function(r,s){function o(n,f){return r.exports=o=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(u,c){return u.__proto__=c,u},r.exports.__esModule=!0,r.exports.default=r.exports,o(n,f)}r.exports=o,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/slicedToArray.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/arrayWithHoles.js"),f=o("./node_modules/@babel/runtime/helpers/iterableToArrayLimit.js"),i=o("./node_modules/@babel/runtime/helpers/unsupportedIterableToArray.js"),u=o("./node_modules/@babel/runtime/helpers/nonIterableRest.js");function c(d,x){return n(d)||f(d,x)||i(d,x)||u()}r.exports=c,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/toPrimitive.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/typeof.js").default;function f(i,u){if(n(i)!=="object"||i===null)return i;var c=i[Symbol.toPrimitive];if(c!==void 0){var d=c.call(i,u||"default");if(n(d)!=="object")return d;throw new TypeError("@@toPrimitive must return a primitive value.")}return(u==="string"?String:Number)(i)}r.exports=f,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/toPropertyKey.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/typeof.js").default,f=o("./node_modules/@babel/runtime/helpers/toPrimitive.js");function i(u){var c=f(u,"string");return n(c)==="symbol"?c:String(c)}r.exports=i,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/typeof.js":(function(r,s){function o(n){"@babel/helpers - typeof";return r.exports=o=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(f){return typeof f}:function(f){return f&&typeof Symbol=="function"&&f.constructor===Symbol&&f!==Symbol.prototype?"symbol":typeof f},r.exports.__esModule=!0,r.exports.default=r.exports,o(n)}r.exports=o,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/@babel/runtime/helpers/unsupportedIterableToArray.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/arrayLikeToArray.js");function f(i,u){if(i){if(typeof i=="string")return n(i,u);var c=Object.prototype.toString.call(i).slice(8,-1);if(c==="Object"&&i.constructor&&(c=i.constructor.name),c==="Map"||c==="Set")return Array.from(i);if(c==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(c))return n(i,u)}}r.exports=f,r.exports.__esModule=!0,r.exports.default=r.exports}),"./node_modules/arraybuffer-loader/lib/to-array-buffer.js":(function(r,s,o){"use strict";(function(n){r.exports=function(f){for(var i=typeof window!="undefined"&&typeof window.atob=="function",u=i?window.atob(f):n.from(f,"base64").toString("binary"),c=new Uint8Array(u.length),d=0;d<u.length;++d)c[d]=u.charCodeAt(d);return c.buffer}}).call(this,o("./node_modules/buffer/index.js").Buffer)}),"./node_modules/base64-js/index.js":(function(r,s,o){"use strict";s.byteLength=h,s.toByteArray=B,s.fromByteArray=w;for(var n=[],f=[],i=typeof Uint8Array!="undefined"?Uint8Array:Array,u="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",c=0,d=u.length;c<d;++c)n[c]=u[c],f[u.charCodeAt(c)]=c;f[45]=62,f[95]=63;function x(y){var p=y.length;if(p%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var v=y.indexOf("=");v===-1&&(v=p);var S=v===p?0:4-v%4;return[v,S]}function h(y){var p=x(y),v=p[0],S=p[1];return(v+S)*3/4-S}function P(y,p,v){return(p+v)*3/4-v}function B(y){for(var p,v=x(y),S=v[0],j=v[1],g=new i(P(y,S,j)),T=0,I=j>0?S-4:S,E=0;E<I;E+=4)p=f[y.charCodeAt(E)]<<18|f[y.charCodeAt(E+1)]<<12|f[y.charCodeAt(E+2)]<<6|f[y.charCodeAt(E+3)],g[T++]=p>>16&255,g[T++]=p>>8&255,g[T++]=p&255;return j===2&&(p=f[y.charCodeAt(E)]<<2|f[y.charCodeAt(E+1)]>>4,g[T++]=p&255),j===1&&(p=f[y.charCodeAt(E)]<<10|f[y.charCodeAt(E+1)]<<4|f[y.charCodeAt(E+2)]>>2,g[T++]=p>>8&255,g[T++]=p&255),g}function C(y){return n[y>>18&63]+n[y>>12&63]+n[y>>6&63]+n[y&63]}function O(y,p,v){for(var S,j=[],g=p;g<v;g+=3)S=(y[g]<<16&16711680)+(y[g+1]<<8&65280)+(y[g+2]&255),j.push(C(S));return j.join("")}function w(y){for(var p,v=y.length,S=v%3,j=[],g=16383,T=0,I=v-S;T<I;T+=g)j.push(O(y,T,T+g>I?I:T+g));return S===1?(p=y[v-1],j.push(n[p>>2]+n[p<<4&63]+"==")):S===2&&(p=(y[v-2]<<8)+y[v-1],j.push(n[p>>10]+n[p>>4&63]+n[p<<2&63]+"=")),j.join("")}}),"./node_modules/buffer/index.js":(function(r,s,o){"use strict";(function(n){var f=o("./node_modules/base64-js/index.js"),i=o("./node_modules/ieee754/index.js"),u=o("./node_modules/isarray/index.js");s.Buffer=h,s.SlowBuffer=j,s.INSPECT_MAX_BYTES=50,h.TYPED_ARRAY_SUPPORT=n.TYPED_ARRAY_SUPPORT!==void 0?n.TYPED_ARRAY_SUPPORT:c(),s.kMaxLength=d();function c(){try{var a=new Uint8Array(1);return a.__proto__={__proto__:Uint8Array.prototype,foo:function(){return 42}},a.foo()===42&&typeof a.subarray=="function"&&a.subarray(1,1).byteLength===0}catch{return!1}}function d(){return h.TYPED_ARRAY_SUPPORT?2147483647:1073741823}function x(a,e){if(d()<e)throw new RangeError("Invalid typed array length");return h.TYPED_ARRAY_SUPPORT?(a=new Uint8Array(e),a.__proto__=h.prototype):(a===null&&(a=new h(e)),a.length=e),a}function h(a,e,t){if(!h.TYPED_ARRAY_SUPPORT&&!(this instanceof h))return new h(a,e,t);if(typeof a=="number"){if(typeof e=="string")throw new Error("If encoding is specified then the first argument must be a string");return O(this,a)}return P(this,a,e,t)}h.poolSize=8192,h._augment=function(a){return a.__proto__=h.prototype,a};function P(a,e,t,l){if(typeof e=="number")throw new TypeError('"value" argument must not be a number');return typeof ArrayBuffer!="undefined"&&e instanceof ArrayBuffer?p(a,e,t,l):typeof e=="string"?w(a,e,t):v(a,e)}h.from=function(a,e,t){return P(null,a,e,t)},h.TYPED_ARRAY_SUPPORT&&(h.prototype.__proto__=Uint8Array.prototype,h.__proto__=Uint8Array,typeof Symbol!="undefined"&&Symbol.species&&h[Symbol.species]===h&&Object.defineProperty(h,Symbol.species,{value:null,configurable:!0}));function B(a){if(typeof a!="number")throw new TypeError('"size" argument must be a number');if(a<0)throw new RangeError('"size" argument must not be negative')}function C(a,e,t,l){return B(e),e<=0?x(a,e):t!==void 0?typeof l=="string"?x(a,e).fill(t,l):x(a,e).fill(t):x(a,e)}h.alloc=function(a,e,t){return C(null,a,e,t)};function O(a,e){if(B(e),a=x(a,e<0?0:S(e)|0),!h.TYPED_ARRAY_SUPPORT)for(var t=0;t<e;++t)a[t]=0;return a}h.allocUnsafe=function(a){return O(null,a)},h.allocUnsafeSlow=function(a){return O(null,a)};function w(a,e,t){if((typeof t!="string"||t==="")&&(t="utf8"),!h.isEncoding(t))throw new TypeError('"encoding" must be a valid string encoding');var l=g(e,t)|0;a=x(a,l);var m=a.write(e,t);return m!==l&&(a=a.slice(0,m)),a}function y(a,e){var t=e.length<0?0:S(e.length)|0;a=x(a,t);for(var l=0;l<t;l+=1)a[l]=e[l]&255;return a}function p(a,e,t,l){if(e.byteLength,t<0||e.byteLength<t)throw new RangeError("'offset' is out of bounds");if(e.byteLength<t+(l||0))throw new RangeError("'length' is out of bounds");return t===void 0&&l===void 0?e=new Uint8Array(e):l===void 0?e=new Uint8Array(e,t):e=new Uint8Array(e,t,l),h.TYPED_ARRAY_SUPPORT?(a=e,a.__proto__=h.prototype):a=y(a,e),a}function v(a,e){if(h.isBuffer(e)){var t=S(e.length)|0;return a=x(a,t),a.length===0||e.copy(a,0,0,t),a}if(e){if(typeof ArrayBuffer!="undefined"&&e.buffer instanceof ArrayBuffer||"length"in e)return typeof e.length!="number"||be(e.length)?x(a,0):y(a,e);if(e.type==="Buffer"&&u(e.data))return y(a,e.data)}throw new TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.")}function S(a){if(a>=d())throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+d().toString(16)+" bytes");return a|0}function j(a){return+a!=a&&(a=0),h.alloc(+a)}h.isBuffer=function(e){return!!(e!=null&&e._isBuffer)},h.compare=function(e,t){if(!h.isBuffer(e)||!h.isBuffer(t))throw new TypeError("Arguments must be Buffers");if(e===t)return 0;for(var l=e.length,m=t.length,A=0,_=Math.min(l,m);A<_;++A)if(e[A]!==t[A]){l=e[A],m=t[A];break}return l<m?-1:m<l?1:0},h.isEncoding=function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}},h.concat=function(e,t){if(!u(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return h.alloc(0);var l;if(t===void 0)for(t=0,l=0;l<e.length;++l)t+=e[l].length;var m=h.allocUnsafe(t),A=0;for(l=0;l<e.length;++l){var _=e[l];if(!h.isBuffer(_))throw new TypeError('"list" argument must be an Array of Buffers');_.copy(m,A),A+=_.length}return m};function g(a,e){if(h.isBuffer(a))return a.length;if(typeof ArrayBuffer!="undefined"&&typeof ArrayBuffer.isView=="function"&&(ArrayBuffer.isView(a)||a instanceof ArrayBuffer))return a.byteLength;typeof a!="string"&&(a=""+a);var t=a.length;if(t===0)return 0;for(var l=!1;;)switch(e){case"ascii":case"latin1":case"binary":return t;case"utf8":case"utf-8":case void 0:return re(a).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return t*2;case"hex":return t>>>1;case"base64":return ue(a).length;default:if(l)return re(a).length;e=(""+e).toLowerCase(),l=!0}}h.byteLength=g;function T(a,e,t){var l=!1;if((e===void 0||e<0)&&(e=0),e>this.length||((t===void 0||t>this.length)&&(t=this.length),t<=0)||(t>>>=0,e>>>=0,t<=e))return"";for(a||(a="utf8");;)switch(a){case"hex":return K(this,e,t);case"utf8":case"utf-8":return D(this,e,t);case"ascii":return N(this,e,t);case"latin1":case"binary":return Z(this,e,t);case"base64":return F(this,e,t);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return $(this,e,t);default:if(l)throw new TypeError("Unknown encoding: "+a);a=(a+"").toLowerCase(),l=!0}}h.prototype._isBuffer=!0;function I(a,e,t){var l=a[e];a[e]=a[t],a[t]=l}h.prototype.swap16=function(){var e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(var t=0;t<e;t+=2)I(this,t,t+1);return this},h.prototype.swap32=function(){var e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(var t=0;t<e;t+=4)I(this,t,t+3),I(this,t+1,t+2);return this},h.prototype.swap64=function(){var e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(var t=0;t<e;t+=8)I(this,t,t+7),I(this,t+1,t+6),I(this,t+2,t+5),I(this,t+3,t+4);return this},h.prototype.toString=function(){var e=this.length|0;return e===0?"":arguments.length===0?D(this,0,e):T.apply(this,arguments)},h.prototype.equals=function(e){if(!h.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:h.compare(this,e)===0},h.prototype.inspect=function(){var e="",t=s.INSPECT_MAX_BYTES;return this.length>0&&(e=this.toString("hex",0,t).match(/.{2}/g).join(" "),this.length>t&&(e+=" ... ")),"<Buffer "+e+">"},h.prototype.compare=function(e,t,l,m,A){if(!h.isBuffer(e))throw new TypeError("Argument must be a Buffer");if(t===void 0&&(t=0),l===void 0&&(l=e?e.length:0),m===void 0&&(m=0),A===void 0&&(A=this.length),t<0||l>e.length||m<0||A>this.length)throw new RangeError("out of range index");if(m>=A&&t>=l)return 0;if(m>=A)return-1;if(t>=l)return 1;if(t>>>=0,l>>>=0,m>>>=0,A>>>=0,this===e)return 0;for(var _=A-m,H=l-t,L=Math.min(_,H),Y=this.slice(m,A),Q=e.slice(t,l),X=0;X<L;++X)if(Y[X]!==Q[X]){_=Y[X],H=Q[X];break}return _<H?-1:H<_?1:0};function E(a,e,t,l,m){if(a.length===0)return-1;if(typeof t=="string"?(l=t,t=0):t>2147483647?t=2147483647:t<-2147483648&&(t=-2147483648),t=+t,isNaN(t)&&(t=m?0:a.length-1),t<0&&(t=a.length+t),t>=a.length){if(m)return-1;t=a.length-1}else if(t<0)if(m)t=0;else return-1;if(typeof e=="string"&&(e=h.from(e,l)),h.isBuffer(e))return e.length===0?-1:R(a,e,t,l,m);if(typeof e=="number")return e=e&255,h.TYPED_ARRAY_SUPPORT&&typeof Uint8Array.prototype.indexOf=="function"?m?Uint8Array.prototype.indexOf.call(a,e,t):Uint8Array.prototype.lastIndexOf.call(a,e,t):R(a,[e],t,l,m);throw new TypeError("val must be string, number or Buffer")}function R(a,e,t,l,m){var A=1,_=a.length,H=e.length;if(l!==void 0&&(l=String(l).toLowerCase(),l==="ucs2"||l==="ucs-2"||l==="utf16le"||l==="utf-16le")){if(a.length<2||e.length<2)return-1;A=2,_/=2,H/=2,t/=2}function L(le,fe){return A===1?le[fe]:le.readUInt16BE(fe*A)}var Y;if(m){var Q=-1;for(Y=t;Y<_;Y++)if(L(a,Y)===L(e,Q===-1?0:Y-Q)){if(Q===-1&&(Q=Y),Y-Q+1===H)return Q*A}else Q!==-1&&(Y-=Y-Q),Q=-1}else for(t+H>_&&(t=_-H),Y=t;Y>=0;Y--){for(var X=!0,oe=0;oe<H;oe++)if(L(a,Y+oe)!==L(e,oe)){X=!1;break}if(X)return Y}return-1}h.prototype.includes=function(e,t,l){return this.indexOf(e,t,l)!==-1},h.prototype.indexOf=function(e,t,l){return E(this,e,t,l,!0)},h.prototype.lastIndexOf=function(e,t,l){return E(this,e,t,l,!1)};function M(a,e,t,l){t=Number(t)||0;var m=a.length-t;l?(l=Number(l),l>m&&(l=m)):l=m;var A=e.length;if(A%2!==0)throw new TypeError("Invalid hex string");l>A/2&&(l=A/2);for(var _=0;_<l;++_){var H=parseInt(e.substr(_*2,2),16);if(isNaN(H))return _;a[t+_]=H}return _}function U(a,e,t,l){return ne(re(e,a.length-t),a,t,l)}function k(a,e,t,l){return ne(ye(e),a,t,l)}function W(a,e,t,l){return k(a,e,t,l)}function V(a,e,t,l){return ne(ue(e),a,t,l)}function b(a,e,t,l){return ne(me(e,a.length-t),a,t,l)}h.prototype.write=function(e,t,l,m){if(t===void 0)m="utf8",l=this.length,t=0;else if(l===void 0&&typeof t=="string")m=t,l=this.length,t=0;else if(isFinite(t))t=t|0,isFinite(l)?(l=l|0,m===void 0&&(m="utf8")):(m=l,l=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");var A=this.length-t;if((l===void 0||l>A)&&(l=A),e.length>0&&(l<0||t<0)||t>this.length)throw new RangeError("Attempt to write outside buffer bounds");m||(m="utf8");for(var _=!1;;)switch(m){case"hex":return M(this,e,t,l);case"utf8":case"utf-8":return U(this,e,t,l);case"ascii":return k(this,e,t,l);case"latin1":case"binary":return W(this,e,t,l);case"base64":return V(this,e,t,l);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return b(this,e,t,l);default:if(_)throw new TypeError("Unknown encoding: "+m);m=(""+m).toLowerCase(),_=!0}},h.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function F(a,e,t){return e===0&&t===a.length?f.fromByteArray(a):f.fromByteArray(a.slice(e,t))}function D(a,e,t){t=Math.min(a.length,t);for(var l=[],m=e;m<t;){var A=a[m],_=null,H=A>239?4:A>223?3:A>191?2:1;if(m+H<=t){var L,Y,Q,X;switch(H){case 1:A<128&&(_=A);break;case 2:L=a[m+1],(L&192)===128&&(X=(A&31)<<6|L&63,X>127&&(_=X));break;case 3:L=a[m+1],Y=a[m+2],(L&192)===128&&(Y&192)===128&&(X=(A&15)<<12|(L&63)<<6|Y&63,X>2047&&(X<55296||X>57343)&&(_=X));break;case 4:L=a[m+1],Y=a[m+2],Q=a[m+3],(L&192)===128&&(Y&192)===128&&(Q&192)===128&&(X=(A&15)<<18|(L&63)<<12|(Y&63)<<6|Q&63,X>65535&&X<1114112&&(_=X))}}_===null?(_=65533,H=1):_>65535&&(_-=65536,l.push(_>>>10&1023|55296),_=56320|_&1023),l.push(_),m+=H}return z(l)}var G=4096;function z(a){var e=a.length;if(e<=G)return String.fromCharCode.apply(String,a);for(var t="",l=0;l<e;)t+=String.fromCharCode.apply(String,a.slice(l,l+=G));return t}function N(a,e,t){var l="";t=Math.min(a.length,t);for(var m=e;m<t;++m)l+=String.fromCharCode(a[m]&127);return l}function Z(a,e,t){var l="";t=Math.min(a.length,t);for(var m=e;m<t;++m)l+=String.fromCharCode(a[m]);return l}function K(a,e,t){var l=a.length;(!e||e<0)&&(e=0),(!t||t<0||t>l)&&(t=l);for(var m="",A=e;A<t;++A)m+=de(a[A]);return m}function $(a,e,t){for(var l=a.slice(e,t),m="",A=0;A<l.length;A+=2)m+=String.fromCharCode(l[A]+l[A+1]*256);return m}h.prototype.slice=function(e,t){var l=this.length;e=~~e,t=t===void 0?l:~~t,e<0?(e+=l,e<0&&(e=0)):e>l&&(e=l),t<0?(t+=l,t<0&&(t=0)):t>l&&(t=l),t<e&&(t=e);var m;if(h.TYPED_ARRAY_SUPPORT)m=this.subarray(e,t),m.__proto__=h.prototype;else{var A=t-e;m=new h(A,void 0);for(var _=0;_<A;++_)m[_]=this[_+e]}return m};function J(a,e,t){if(a%1!==0||a<0)throw new RangeError("offset is not uint");if(a+e>t)throw new RangeError("Trying to access beyond buffer length")}h.prototype.readUIntLE=function(e,t,l){e=e|0,t=t|0,l||J(e,t,this.length);for(var m=this[e],A=1,_=0;++_<t&&(A*=256);)m+=this[e+_]*A;return m},h.prototype.readUIntBE=function(e,t,l){e=e|0,t=t|0,l||J(e,t,this.length);for(var m=this[e+--t],A=1;t>0&&(A*=256);)m+=this[e+--t]*A;return m},h.prototype.readUInt8=function(e,t){return t||J(e,1,this.length),this[e]},h.prototype.readUInt16LE=function(e,t){return t||J(e,2,this.length),this[e]|this[e+1]<<8},h.prototype.readUInt16BE=function(e,t){return t||J(e,2,this.length),this[e]<<8|this[e+1]},h.prototype.readUInt32LE=function(e,t){return t||J(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216},h.prototype.readUInt32BE=function(e,t){return t||J(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])},h.prototype.readIntLE=function(e,t,l){e=e|0,t=t|0,l||J(e,t,this.length);for(var m=this[e],A=1,_=0;++_<t&&(A*=256);)m+=this[e+_]*A;return A*=128,m>=A&&(m-=Math.pow(2,8*t)),m},h.prototype.readIntBE=function(e,t,l){e=e|0,t=t|0,l||J(e,t,this.length);for(var m=t,A=1,_=this[e+--m];m>0&&(A*=256);)_+=this[e+--m]*A;return A*=128,_>=A&&(_-=Math.pow(2,8*t)),_},h.prototype.readInt8=function(e,t){return t||J(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]},h.prototype.readInt16LE=function(e,t){t||J(e,2,this.length);var l=this[e]|this[e+1]<<8;return l&32768?l|4294901760:l},h.prototype.readInt16BE=function(e,t){t||J(e,2,this.length);var l=this[e+1]|this[e]<<8;return l&32768?l|4294901760:l},h.prototype.readInt32LE=function(e,t){return t||J(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24},h.prototype.readInt32BE=function(e,t){return t||J(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]},h.prototype.readFloatLE=function(e,t){return t||J(e,4,this.length),i.read(this,e,!0,23,4)},h.prototype.readFloatBE=function(e,t){return t||J(e,4,this.length),i.read(this,e,!1,23,4)},h.prototype.readDoubleLE=function(e,t){return t||J(e,8,this.length),i.read(this,e,!0,52,8)},h.prototype.readDoubleBE=function(e,t){return t||J(e,8,this.length),i.read(this,e,!1,52,8)};function q(a,e,t,l,m,A){if(!h.isBuffer(a))throw new TypeError('"buffer" argument must be a Buffer instance');if(e>m||e<A)throw new RangeError('"value" argument is out of bounds');if(t+l>a.length)throw new RangeError("Index out of range")}h.prototype.writeUIntLE=function(e,t,l,m){if(e=+e,t=t|0,l=l|0,!m){var A=Math.pow(2,8*l)-1;q(this,e,t,l,A,0)}var _=1,H=0;for(this[t]=e&255;++H<l&&(_*=256);)this[t+H]=e/_&255;return t+l},h.prototype.writeUIntBE=function(e,t,l,m){if(e=+e,t=t|0,l=l|0,!m){var A=Math.pow(2,8*l)-1;q(this,e,t,l,A,0)}var _=l-1,H=1;for(this[t+_]=e&255;--_>=0&&(H*=256);)this[t+_]=e/H&255;return t+l},h.prototype.writeUInt8=function(e,t,l){return e=+e,t=t|0,l||q(this,e,t,1,255,0),h.TYPED_ARRAY_SUPPORT||(e=Math.floor(e)),this[t]=e&255,t+1};function ee(a,e,t,l){e<0&&(e=65535+e+1);for(var m=0,A=Math.min(a.length-t,2);m<A;++m)a[t+m]=(e&255<<8*(l?m:1-m))>>>(l?m:1-m)*8}h.prototype.writeUInt16LE=function(e,t,l){return e=+e,t=t|0,l||q(this,e,t,2,65535,0),h.TYPED_ARRAY_SUPPORT?(this[t]=e&255,this[t+1]=e>>>8):ee(this,e,t,!0),t+2},h.prototype.writeUInt16BE=function(e,t,l){return e=+e,t=t|0,l||q(this,e,t,2,65535,0),h.TYPED_ARRAY_SUPPORT?(this[t]=e>>>8,this[t+1]=e&255):ee(this,e,t,!1),t+2};function te(a,e,t,l){e<0&&(e=4294967295+e+1);for(var m=0,A=Math.min(a.length-t,4);m<A;++m)a[t+m]=e>>>(l?m:3-m)*8&255}h.prototype.writeUInt32LE=function(e,t,l){return e=+e,t=t|0,l||q(this,e,t,4,4294967295,0),h.TYPED_ARRAY_SUPPORT?(this[t+3]=e>>>24,this[t+2]=e>>>16,this[t+1]=e>>>8,this[t]=e&255):te(this,e,t,!0),t+4},h.prototype.writeUInt32BE=function(e,t,l){return e=+e,t=t|0,l||q(this,e,t,4,4294967295,0),h.TYPED_ARRAY_SUPPORT?(this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255):te(this,e,t,!1),t+4},h.prototype.writeIntLE=function(e,t,l,m){if(e=+e,t=t|0,!m){var A=Math.pow(2,8*l-1);q(this,e,t,l,A-1,-A)}var _=0,H=1,L=0;for(this[t]=e&255;++_<l&&(H*=256);)e<0&&L===0&&this[t+_-1]!==0&&(L=1),this[t+_]=(e/H>>0)-L&255;return t+l},h.prototype.writeIntBE=function(e,t,l,m){if(e=+e,t=t|0,!m){var A=Math.pow(2,8*l-1);q(this,e,t,l,A-1,-A)}var _=l-1,H=1,L=0;for(this[t+_]=e&255;--_>=0&&(H*=256);)e<0&&L===0&&this[t+_+1]!==0&&(L=1),this[t+_]=(e/H>>0)-L&255;return t+l},h.prototype.writeInt8=function(e,t,l){return e=+e,t=t|0,l||q(this,e,t,1,127,-128),h.TYPED_ARRAY_SUPPORT||(e=Math.floor(e)),e<0&&(e=255+e+1),this[t]=e&255,t+1},h.prototype.writeInt16LE=function(e,t,l){return e=+e,t=t|0,l||q(this,e,t,2,32767,-32768),h.TYPED_ARRAY_SUPPORT?(this[t]=e&255,this[t+1]=e>>>8):ee(this,e,t,!0),t+2},h.prototype.writeInt16BE=function(e,t,l){return e=+e,t=t|0,l||q(this,e,t,2,32767,-32768),h.TYPED_ARRAY_SUPPORT?(this[t]=e>>>8,this[t+1]=e&255):ee(this,e,t,!1),t+2},h.prototype.writeInt32LE=function(e,t,l){return e=+e,t=t|0,l||q(this,e,t,4,2147483647,-2147483648),h.TYPED_ARRAY_SUPPORT?(this[t]=e&255,this[t+1]=e>>>8,this[t+2]=e>>>16,this[t+3]=e>>>24):te(this,e,t,!0),t+4},h.prototype.writeInt32BE=function(e,t,l){return e=+e,t=t|0,l||q(this,e,t,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),h.TYPED_ARRAY_SUPPORT?(this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255):te(this,e,t,!1),t+4};function ie(a,e,t,l,m,A){if(t+l>a.length)throw new RangeError("Index out of range");if(t<0)throw new RangeError("Index out of range")}function se(a,e,t,l,m){return m||ie(a,e,t,4,34028234663852886e22,-34028234663852886e22),i.write(a,e,t,l,23,4),t+4}h.prototype.writeFloatLE=function(e,t,l){return se(this,e,t,!0,l)},h.prototype.writeFloatBE=function(e,t,l){return se(this,e,t,!1,l)};function ae(a,e,t,l,m){return m||ie(a,e,t,8,17976931348623157e292,-17976931348623157e292),i.write(a,e,t,l,52,8),t+8}h.prototype.writeDoubleLE=function(e,t,l){return ae(this,e,t,!0,l)},h.prototype.writeDoubleBE=function(e,t,l){return ae(this,e,t,!1,l)},h.prototype.copy=function(e,t,l,m){if(l||(l=0),!m&&m!==0&&(m=this.length),t>=e.length&&(t=e.length),t||(t=0),m>0&&m<l&&(m=l),m===l||e.length===0||this.length===0)return 0;if(t<0)throw new RangeError("targetStart out of bounds");if(l<0||l>=this.length)throw new RangeError("sourceStart out of bounds");if(m<0)throw new RangeError("sourceEnd out of bounds");m>this.length&&(m=this.length),e.length-t<m-l&&(m=e.length-t+l);var A=m-l,_;if(this===e&&l<t&&t<m)for(_=A-1;_>=0;--_)e[_+t]=this[_+l];else if(A<1e3||!h.TYPED_ARRAY_SUPPORT)for(_=0;_<A;++_)e[_+t]=this[_+l];else Uint8Array.prototype.set.call(e,this.subarray(l,l+A),t);return A},h.prototype.fill=function(e,t,l,m){if(typeof e=="string"){if(typeof t=="string"?(m=t,t=0,l=this.length):typeof l=="string"&&(m=l,l=this.length),e.length===1){var A=e.charCodeAt(0);A<256&&(e=A)}if(m!==void 0&&typeof m!="string")throw new TypeError("encoding must be a string");if(typeof m=="string"&&!h.isEncoding(m))throw new TypeError("Unknown encoding: "+m)}else typeof e=="number"&&(e=e&255);if(t<0||this.length<t||this.length<l)throw new RangeError("Out of range index");if(l<=t)return this;t=t>>>0,l=l===void 0?this.length:l>>>0,e||(e=0);var _;if(typeof e=="number")for(_=t;_<l;++_)this[_]=e;else{var H=h.isBuffer(e)?e:re(new h(e,m).toString()),L=H.length;for(_=0;_<l-t;++_)this[_+t]=H[_%L]}return this};var ce=/[^+\/0-9A-Za-z-_]/g;function he(a){if(a=pe(a).replace(ce,""),a.length<2)return"";for(;a.length%4!==0;)a=a+"=";return a}function pe(a){return a.trim?a.trim():a.replace(/^\s+|\s+$/g,"")}function de(a){return a<16?"0"+a.toString(16):a.toString(16)}function re(a,e){e=e||1/0;for(var t,l=a.length,m=null,A=[],_=0;_<l;++_){if(t=a.charCodeAt(_),t>55295&&t<57344){if(!m){if(t>56319){(e-=3)>-1&&A.push(239,191,189);continue}else if(_+1===l){(e-=3)>-1&&A.push(239,191,189);continue}m=t;continue}if(t<56320){(e-=3)>-1&&A.push(239,191,189),m=t;continue}t=(m-55296<<10|t-56320)+65536}else m&&(e-=3)>-1&&A.push(239,191,189);if(m=null,t<128){if((e-=1)<0)break;A.push(t)}else if(t<2048){if((e-=2)<0)break;A.push(t>>6|192,t&63|128)}else if(t<65536){if((e-=3)<0)break;A.push(t>>12|224,t>>6&63|128,t&63|128)}else if(t<1114112){if((e-=4)<0)break;A.push(t>>18|240,t>>12&63|128,t>>6&63|128,t&63|128)}else throw new Error("Invalid code point")}return A}function ye(a){for(var e=[],t=0;t<a.length;++t)e.push(a.charCodeAt(t)&255);return e}function me(a,e){for(var t,l,m,A=[],_=0;_<a.length&&!((e-=2)<0);++_)t=a.charCodeAt(_),l=t>>8,m=t%256,A.push(m),A.push(l);return A}function ue(a){return f.toByteArray(he(a))}function ne(a,e,t,l){for(var m=0;m<l&&!(m+t>=e.length||m>=a.length);++m)e[m+t]=a[m];return m}function be(a){return a!==a}}).call(this,o("./node_modules/webpack/buildin/global.js"))}),"./node_modules/cross-fetch/dist/browser-ponyfill.js":(function(r,s){var o=typeof self!="undefined"?self:this,n=(function(){function i(){this.fetch=!1,this.DOMException=o.DOMException}return i.prototype=o,new i})();(function(i){var u=(function(c){var d={searchParams:"URLSearchParams"in i,iterable:"Symbol"in i&&"iterator"in Symbol,blob:"FileReader"in i&&"Blob"in i&&(function(){try{return new Blob,!0}catch{return!1}})(),formData:"FormData"in i,arrayBuffer:"ArrayBuffer"in i};function x(b){return b&&DataView.prototype.isPrototypeOf(b)}if(d.arrayBuffer)var h=["[object Int8Array]","[object Uint8Array]","[object Uint8ClampedArray]","[object Int16Array]","[object Uint16Array]","[object Int32Array]","[object Uint32Array]","[object Float32Array]","[object Float64Array]"],P=ArrayBuffer.isView||function(b){return b&&h.indexOf(Object.prototype.toString.call(b))>-1};function B(b){if(typeof b!="string"&&(b=String(b)),/[^a-z0-9\-#$%&'*+.^_`|~]/i.test(b))throw new TypeError("Invalid character in header field name");return b.toLowerCase()}function C(b){return typeof b!="string"&&(b=String(b)),b}function O(b){var F={next:function(){var D=b.shift();return{done:D===void 0,value:D}}};return d.iterable&&(F[Symbol.iterator]=function(){return F}),F}function w(b){this.map={},b instanceof w?b.forEach(function(F,D){this.append(D,F)},this):Array.isArray(b)?b.forEach(function(F){this.append(F[0],F[1])},this):b&&Object.getOwnPropertyNames(b).forEach(function(F){this.append(F,b[F])},this)}w.prototype.append=function(b,F){b=B(b),F=C(F);var D=this.map[b];this.map[b]=D?D+", "+F:F},w.prototype.delete=function(b){delete this.map[B(b)]},w.prototype.get=function(b){return b=B(b),this.has(b)?this.map[b]:null},w.prototype.has=function(b){return this.map.hasOwnProperty(B(b))},w.prototype.set=function(b,F){this.map[B(b)]=C(F)},w.prototype.forEach=function(b,F){for(var D in this.map)this.map.hasOwnProperty(D)&&b.call(F,this.map[D],D,this)},w.prototype.keys=function(){var b=[];return this.forEach(function(F,D){b.push(D)}),O(b)},w.prototype.values=function(){var b=[];return this.forEach(function(F){b.push(F)}),O(b)},w.prototype.entries=function(){var b=[];return this.forEach(function(F,D){b.push([D,F])}),O(b)},d.iterable&&(w.prototype[Symbol.iterator]=w.prototype.entries);function y(b){if(b.bodyUsed)return Promise.reject(new TypeError("Already read"));b.bodyUsed=!0}function p(b){return new Promise(function(F,D){b.onload=function(){F(b.result)},b.onerror=function(){D(b.error)}})}function v(b){var F=new FileReader,D=p(F);return F.readAsArrayBuffer(b),D}function S(b){var F=new FileReader,D=p(F);return F.readAsText(b),D}function j(b){for(var F=new Uint8Array(b),D=new Array(F.length),G=0;G<F.length;G++)D[G]=String.fromCharCode(F[G]);return D.join("")}function g(b){if(b.slice)return b.slice(0);var F=new Uint8Array(b.byteLength);return F.set(new Uint8Array(b)),F.buffer}function T(){return this.bodyUsed=!1,this._initBody=function(b){this._bodyInit=b,b?typeof b=="string"?this._bodyText=b:d.blob&&Blob.prototype.isPrototypeOf(b)?this._bodyBlob=b:d.formData&&FormData.prototype.isPrototypeOf(b)?this._bodyFormData=b:d.searchParams&&URLSearchParams.prototype.isPrototypeOf(b)?this._bodyText=b.toString():d.arrayBuffer&&d.blob&&x(b)?(this._bodyArrayBuffer=g(b.buffer),this._bodyInit=new Blob([this._bodyArrayBuffer])):d.arrayBuffer&&(ArrayBuffer.prototype.isPrototypeOf(b)||P(b))?this._bodyArrayBuffer=g(b):this._bodyText=b=Object.prototype.toString.call(b):this._bodyText="",this.headers.get("content-type")||(typeof b=="string"?this.headers.set("content-type","text/plain;charset=UTF-8"):this._bodyBlob&&this._bodyBlob.type?this.headers.set("content-type",this._bodyBlob.type):d.searchParams&&URLSearchParams.prototype.isPrototypeOf(b)&&this.headers.set("content-type","application/x-www-form-urlencoded;charset=UTF-8"))},d.blob&&(this.blob=function(){var b=y(this);if(b)return b;if(this._bodyBlob)return Promise.resolve(this._bodyBlob);if(this._bodyArrayBuffer)return Promise.resolve(new Blob([this._bodyArrayBuffer]));if(this._bodyFormData)throw new Error("could not read FormData body as blob");return Promise.resolve(new Blob([this._bodyText]))},this.arrayBuffer=function(){return this._bodyArrayBuffer?y(this)||Promise.resolve(this._bodyArrayBuffer):this.blob().then(v)}),this.text=function(){var b=y(this);if(b)return b;if(this._bodyBlob)return S(this._bodyBlob);if(this._bodyArrayBuffer)return Promise.resolve(j(this._bodyArrayBuffer));if(this._bodyFormData)throw new Error("could not read FormData body as text");return Promise.resolve(this._bodyText)},d.formData&&(this.formData=function(){return this.text().then(M)}),this.json=function(){return this.text().then(JSON.parse)},this}var I=["DELETE","GET","HEAD","OPTIONS","POST","PUT"];function E(b){var F=b.toUpperCase();return I.indexOf(F)>-1?F:b}function R(b,F){F=F||{};var D=F.body;if(b instanceof R){if(b.bodyUsed)throw new TypeError("Already read");this.url=b.url,this.credentials=b.credentials,F.headers||(this.headers=new w(b.headers)),this.method=b.method,this.mode=b.mode,this.signal=b.signal,!D&&b._bodyInit!=null&&(D=b._bodyInit,b.bodyUsed=!0)}else this.url=String(b);if(this.credentials=F.credentials||this.credentials||"same-origin",(F.headers||!this.headers)&&(this.headers=new w(F.headers)),this.method=E(F.method||this.method||"GET"),this.mode=F.mode||this.mode||null,this.signal=F.signal||this.signal,this.referrer=null,(this.method==="GET"||this.method==="HEAD")&&D)throw new TypeError("Body not allowed for GET or HEAD requests");this._initBody(D)}R.prototype.clone=function(){return new R(this,{body:this._bodyInit})};function M(b){var F=new FormData;return b.trim().split("&").forEach(function(D){if(D){var G=D.split("="),z=G.shift().replace(/\+/g," "),N=G.join("=").replace(/\+/g," ");F.append(decodeURIComponent(z),decodeURIComponent(N))}}),F}function U(b){var F=new w,D=b.replace(/\r?\n[\t ]+/g," ");return D.split(/\r?\n/).forEach(function(G){var z=G.split(":"),N=z.shift().trim();if(N){var Z=z.join(":").trim();F.append(N,Z)}}),F}T.call(R.prototype);function k(b,F){F||(F={}),this.type="default",this.status=F.status===void 0?200:F.status,this.ok=this.status>=200&&this.status<300,this.statusText="statusText"in F?F.statusText:"OK",this.headers=new w(F.headers),this.url=F.url||"",this._initBody(b)}T.call(k.prototype),k.prototype.clone=function(){return new k(this._bodyInit,{status:this.status,statusText:this.statusText,headers:new w(this.headers),url:this.url})},k.error=function(){var b=new k(null,{status:0,statusText:""});return b.type="error",b};var W=[301,302,303,307,308];k.redirect=function(b,F){if(W.indexOf(F)===-1)throw new RangeError("Invalid status code");return new k(null,{status:F,headers:{location:b}})},c.DOMException=i.DOMException;try{new c.DOMException}catch{c.DOMException=function(F,D){this.message=F,this.name=D;var G=Error(F);this.stack=G.stack},c.DOMException.prototype=Object.create(Error.prototype),c.DOMException.prototype.constructor=c.DOMException}function V(b,F){return new Promise(function(D,G){var z=new R(b,F);if(z.signal&&z.signal.aborted)return G(new c.DOMException("Aborted","AbortError"));var N=new XMLHttpRequest;function Z(){N.abort()}N.onload=function(){var K={status:N.status,statusText:N.statusText,headers:U(N.getAllResponseHeaders()||"")};K.url="responseURL"in N?N.responseURL:K.headers.get("X-Request-URL");var $="response"in N?N.response:N.responseText;D(new k($,K))},N.onerror=function(){G(new TypeError("Network request failed"))},N.ontimeout=function(){G(new TypeError("Network request failed"))},N.onabort=function(){G(new c.DOMException("Aborted","AbortError"))},N.open(z.method,z.url,!0),z.credentials==="include"?N.withCredentials=!0:z.credentials==="omit"&&(N.withCredentials=!1),"responseType"in N&&d.blob&&(N.responseType="blob"),z.headers.forEach(function(K,$){N.setRequestHeader($,K)}),z.signal&&(z.signal.addEventListener("abort",Z),N.onreadystatechange=function(){N.readyState===4&&z.signal.removeEventListener("abort",Z)}),N.send(typeof z._bodyInit=="undefined"?null:z._bodyInit)})}return V.polyfill=!0,i.fetch||(i.fetch=V,i.Headers=w,i.Request=R,i.Response=k),c.Headers=w,c.Request=R,c.Response=k,c.fetch=V,Object.defineProperty(c,"__esModule",{value:!0}),c})({})})(n),n.fetch.ponyfill=!0,delete n.fetch.polyfill;var f=n;s=f.fetch,s.default=f.fetch,s.fetch=f.fetch,s.Headers=f.Headers,s.Request=f.Request,s.Response=f.Response,r.exports=s}),"./node_modules/fastestsmallesttextencoderdecoder/EncoderDecoderTogether.min.js":(function(r,s,o){"use strict";(function(n){(function(f){function i(){}function u(){}var c=String.fromCharCode,d={}.toString,x=d.call(f.SharedArrayBuffer),h=d(),P=f.Uint8Array,B=P||Array,C=P?ArrayBuffer:B,O=C.isView||function(v){return v&&"length"in v},w=d.call(C.prototype);C=u.prototype;var y=f.TextEncoder,p=new(P?Uint16Array:B)(32);i.prototype.decode=function(v){if(!O(v)){var S=d.call(v);if(S!==w&&S!==x&&S!==h)throw TypeError("Failed to execute 'decode' on 'TextDecoder': The provided value is not of type '(ArrayBuffer or ArrayBufferView)'");v=P?new B(v):v||[]}for(var j=S="",g=0,T=v.length|0,I=T-32|0,E,R,M=0,U=0,k,W=0,V=-1;g<T;){for(E=g<=I?32:T-g|0;W<E;g=g+1|0,W=W+1|0){switch(R=v[g]&255,R>>4){case 15:if(k=v[g=g+1|0]&255,k>>6!==2||247<R){g=g-1|0;break}M=(R&7)<<6|k&63,U=5,R=256;case 14:k=v[g=g+1|0]&255,M<<=6,M|=(R&15)<<6|k&63,U=k>>6===2?U+4|0:24,R=R+256&768;case 13:case 12:k=v[g=g+1|0]&255,M<<=6,M|=(R&31)<<6|k&63,U=U+7|0,g<T&&k>>6===2&&M>>U&&1114112>M?(R=M,M=M-65536|0,0<=M&&(V=(M>>10)+55296|0,R=(M&1023)+56320|0,31>W?(p[W]=V,W=W+1|0,V=-1):(k=V,V=R,R=k))):(R>>=8,g=g-R-1|0,R=65533),M=U=0,E=g<=I?32:T-g|0;default:p[W]=R;continue;case 11:case 10:case 9:case 8:}p[W]=65533}if(j+=c(p[0],p[1],p[2],p[3],p[4],p[5],p[6],p[7],p[8],p[9],p[10],p[11],p[12],p[13],p[14],p[15],p[16],p[17],p[18],p[19],p[20],p[21],p[22],p[23],p[24],p[25],p[26],p[27],p[28],p[29],p[30],p[31]),32>W&&(j=j.slice(0,W-32|0)),g<T){if(p[0]=V,W=~V>>>31,V=-1,j.length<S.length)continue}else V!==-1&&(j+=c(V));S+=j,j=""}return S},C.encode=function(v){v=v===void 0?"":""+v;var S=v.length|0,j=new B((S<<1)+8|0),g,T=0,I=!P;for(g=0;g<S;g=g+1|0,T=T+1|0){var E=v.charCodeAt(g)|0;if(127>=E)j[T]=E;else{if(2047>=E)j[T]=192|E>>6;else{e:{if(55296<=E)if(56319>=E){var R=v.charCodeAt(g=g+1|0)|0;if(56320<=R&&57343>=R){if(E=(E<<10)+R-56613888|0,65535<E){j[T]=240|E>>18,j[T=T+1|0]=128|E>>12&63,j[T=T+1|0]=128|E>>6&63,j[T=T+1|0]=128|E&63;continue}break e}E=65533}else 57343>=E&&(E=65533);!I&&g<<1<T&&g<<1<(T-7|0)&&(I=!0,R=new B(3*S),R.set(j),j=R)}j[T]=224|E>>12,j[T=T+1|0]=128|E>>6&63}j[T=T+1|0]=128|E&63}}return P?j.subarray(0,T):j.slice(0,T)},y||(f.TextDecoder=i,f.TextEncoder=u)})(typeof n=="undefined"?typeof self=="undefined"?this:self:n)}).call(this,o("./node_modules/webpack/buildin/global.js"))}),"./node_modules/ieee754/index.js":(function(r,s){s.read=function(o,n,f,i,u){var c,d,x=u*8-i-1,h=(1<<x)-1,P=h>>1,B=-7,C=f?u-1:0,O=f?-1:1,w=o[n+C];for(C+=O,c=w&(1<<-B)-1,w>>=-B,B+=x;B>0;c=c*256+o[n+C],C+=O,B-=8);for(d=c&(1<<-B)-1,c>>=-B,B+=i;B>0;d=d*256+o[n+C],C+=O,B-=8);if(c===0)c=1-P;else{if(c===h)return d?NaN:(w?-1:1)*(1/0);d=d+Math.pow(2,i),c=c-P}return(w?-1:1)*d*Math.pow(2,c-i)},s.write=function(o,n,f,i,u,c){var d,x,h,P=c*8-u-1,B=(1<<P)-1,C=B>>1,O=u===23?Math.pow(2,-24)-Math.pow(2,-77):0,w=i?0:c-1,y=i?1:-1,p=n<0||n===0&&1/n<0?1:0;for(n=Math.abs(n),isNaN(n)||n===1/0?(x=isNaN(n)?1:0,d=B):(d=Math.floor(Math.log(n)/Math.LN2),n*(h=Math.pow(2,-d))<1&&(d--,h*=2),d+C>=1?n+=O/h:n+=O*Math.pow(2,1-C),n*h>=2&&(d++,h/=2),d+C>=B?(x=0,d=B):d+C>=1?(x=(n*h-1)*Math.pow(2,u),d=d+C):(x=n*Math.pow(2,C-1)*Math.pow(2,u),d=0));u>=8;o[f+w]=x&255,w+=y,x/=256,u-=8);for(d=d<<u|x,P+=u;P>0;o[f+w]=d&255,w+=y,d/=256,P-=8);o[f+w-y]|=p*128}}),"./node_modules/isarray/index.js":(function(r,s){var o={}.toString;r.exports=Array.isArray||function(n){return o.call(n)=="[object Array]"}}),"./node_modules/js-md5/src/md5.js":(function(module,exports,__webpack_require__){(function(process,global){var __WEBPACK_AMD_DEFINE_RESULT__;(function(){"use strict";var ERROR="input is invalid type",WINDOW=typeof window=="object",root=WINDOW?window:{};root.JS_MD5_NO_WINDOW&&(WINDOW=!1);var WEB_WORKER=!WINDOW&&typeof self=="object",NODE_JS=!root.JS_MD5_NO_NODE_JS&&typeof process=="object"&&process.versions&&process.versions.node;NODE_JS?root=global:WEB_WORKER&&(root=self);var COMMON_JS=!root.JS_MD5_NO_COMMON_JS&&typeof module=="object"&&module.exports,AMD=__webpack_require__("./node_modules/webpack/buildin/amd-options.js"),ARRAY_BUFFER=!root.JS_MD5_NO_ARRAY_BUFFER&&typeof ArrayBuffer!="undefined",HEX_CHARS="0123456789abcdef".split(""),EXTRA=[128,32768,8388608,-2147483648],SHIFT=[0,8,16,24],OUTPUT_TYPES=["hex","array","digest","buffer","arrayBuffer","base64"],BASE64_ENCODE_CHAR="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""),blocks=[],buffer8;if(ARRAY_BUFFER){var buffer=new ArrayBuffer(68);buffer8=new Uint8Array(buffer),blocks=new Uint32Array(buffer)}(root.JS_MD5_NO_NODE_JS||!Array.isArray)&&(Array.isArray=function(r){return Object.prototype.toString.call(r)==="[object Array]"}),ARRAY_BUFFER&&(root.JS_MD5_NO_ARRAY_BUFFER_IS_VIEW||!ArrayBuffer.isView)&&(ArrayBuffer.isView=function(r){return typeof r=="object"&&r.buffer&&r.buffer.constructor===ArrayBuffer});var createOutputMethod=function(r){return function(s){return new Md5(!0).update(s)[r]()}},createMethod=function(){var r=createOutputMethod("hex");NODE_JS&&(r=nodeWrap(r)),r.create=function(){return new Md5},r.update=function(n){return r.create().update(n)};for(var s=0;s<OUTPUT_TYPES.length;++s){var o=OUTPUT_TYPES[s];r[o]=createOutputMethod(o)}return r},nodeWrap=function(method){var crypto=eval("require('crypto')"),Buffer=eval("require('buffer').Buffer"),nodeMethod=function(r){if(typeof r=="string")return crypto.createHash("md5").update(r,"utf8").digest("hex");if(r==null)throw ERROR;return r.constructor===ArrayBuffer&&(r=new Uint8Array(r)),Array.isArray(r)||ArrayBuffer.isView(r)||r.constructor===Buffer?crypto.createHash("md5").update(new Buffer(r)).digest("hex"):method(r)};return nodeMethod};function Md5(r){if(r)blocks[0]=blocks[16]=blocks[1]=blocks[2]=blocks[3]=blocks[4]=blocks[5]=blocks[6]=blocks[7]=blocks[8]=blocks[9]=blocks[10]=blocks[11]=blocks[12]=blocks[13]=blocks[14]=blocks[15]=0,this.blocks=blocks,this.buffer8=buffer8;else if(ARRAY_BUFFER){var s=new ArrayBuffer(68);this.buffer8=new Uint8Array(s),this.blocks=new Uint32Array(s)}else this.blocks=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];this.h0=this.h1=this.h2=this.h3=this.start=this.bytes=this.hBytes=0,this.finalized=this.hashed=!1,this.first=!0}Md5.prototype.update=function(r){if(!this.finalized){var s,o=typeof r;if(o!=="string"){if(o==="object"){if(r===null)throw ERROR;if(ARRAY_BUFFER&&r.constructor===ArrayBuffer)r=new Uint8Array(r);else if(!Array.isArray(r)&&(!ARRAY_BUFFER||!ArrayBuffer.isView(r)))throw ERROR}else throw ERROR;s=!0}for(var n,f=0,i,u=r.length,c=this.blocks,d=this.buffer8;f<u;){if(this.hashed&&(this.hashed=!1,c[0]=c[16],c[16]=c[1]=c[2]=c[3]=c[4]=c[5]=c[6]=c[7]=c[8]=c[9]=c[10]=c[11]=c[12]=c[13]=c[14]=c[15]=0),s)if(ARRAY_BUFFER)for(i=this.start;f<u&&i<64;++f)d[i++]=r[f];else for(i=this.start;f<u&&i<64;++f)c[i>>2]|=r[f]<<SHIFT[i++&3];else if(ARRAY_BUFFER)for(i=this.start;f<u&&i<64;++f)n=r.charCodeAt(f),n<128?d[i++]=n:n<2048?(d[i++]=192|n>>6,d[i++]=128|n&63):n<55296||n>=57344?(d[i++]=224|n>>12,d[i++]=128|n>>6&63,d[i++]=128|n&63):(n=65536+((n&1023)<<10|r.charCodeAt(++f)&1023),d[i++]=240|n>>18,d[i++]=128|n>>12&63,d[i++]=128|n>>6&63,d[i++]=128|n&63);else for(i=this.start;f<u&&i<64;++f)n=r.charCodeAt(f),n<128?c[i>>2]|=n<<SHIFT[i++&3]:n<2048?(c[i>>2]|=(192|n>>6)<<SHIFT[i++&3],c[i>>2]|=(128|n&63)<<SHIFT[i++&3]):n<55296||n>=57344?(c[i>>2]|=(224|n>>12)<<SHIFT[i++&3],c[i>>2]|=(128|n>>6&63)<<SHIFT[i++&3],c[i>>2]|=(128|n&63)<<SHIFT[i++&3]):(n=65536+((n&1023)<<10|r.charCodeAt(++f)&1023),c[i>>2]|=(240|n>>18)<<SHIFT[i++&3],c[i>>2]|=(128|n>>12&63)<<SHIFT[i++&3],c[i>>2]|=(128|n>>6&63)<<SHIFT[i++&3],c[i>>2]|=(128|n&63)<<SHIFT[i++&3]);this.lastByteIndex=i,this.bytes+=i-this.start,i>=64?(this.start=i-64,this.hash(),this.hashed=!0):this.start=i}return this.bytes>4294967295&&(this.hBytes+=this.bytes/4294967296<<0,this.bytes=this.bytes%4294967296),this}},Md5.prototype.finalize=function(){if(!this.finalized){this.finalized=!0;var r=this.blocks,s=this.lastByteIndex;r[s>>2]|=EXTRA[s&3],s>=56&&(this.hashed||this.hash(),r[0]=r[16],r[16]=r[1]=r[2]=r[3]=r[4]=r[5]=r[6]=r[7]=r[8]=r[9]=r[10]=r[11]=r[12]=r[13]=r[14]=r[15]=0),r[14]=this.bytes<<3,r[15]=this.hBytes<<3|this.bytes>>>29,this.hash()}},Md5.prototype.hash=function(){var r,s,o,n,f,i,u=this.blocks;this.first?(r=u[0]-680876937,r=(r<<7|r>>>25)-271733879<<0,n=(-1732584194^r&2004318071)+u[1]-117830708,n=(n<<12|n>>>20)+r<<0,o=(-271733879^n&(r^-271733879))+u[2]-1126478375,o=(o<<17|o>>>15)+n<<0,s=(r^o&(n^r))+u[3]-1316259209,s=(s<<22|s>>>10)+o<<0):(r=this.h0,s=this.h1,o=this.h2,n=this.h3,r+=(n^s&(o^n))+u[0]-680876936,r=(r<<7|r>>>25)+s<<0,n+=(o^r&(s^o))+u[1]-389564586,n=(n<<12|n>>>20)+r<<0,o+=(s^n&(r^s))+u[2]+606105819,o=(o<<17|o>>>15)+n<<0,s+=(r^o&(n^r))+u[3]-1044525330,s=(s<<22|s>>>10)+o<<0),r+=(n^s&(o^n))+u[4]-176418897,r=(r<<7|r>>>25)+s<<0,n+=(o^r&(s^o))+u[5]+1200080426,n=(n<<12|n>>>20)+r<<0,o+=(s^n&(r^s))+u[6]-1473231341,o=(o<<17|o>>>15)+n<<0,s+=(r^o&(n^r))+u[7]-45705983,s=(s<<22|s>>>10)+o<<0,r+=(n^s&(o^n))+u[8]+1770035416,r=(r<<7|r>>>25)+s<<0,n+=(o^r&(s^o))+u[9]-1958414417,n=(n<<12|n>>>20)+r<<0,o+=(s^n&(r^s))+u[10]-42063,o=(o<<17|o>>>15)+n<<0,s+=(r^o&(n^r))+u[11]-1990404162,s=(s<<22|s>>>10)+o<<0,r+=(n^s&(o^n))+u[12]+1804603682,r=(r<<7|r>>>25)+s<<0,n+=(o^r&(s^o))+u[13]-40341101,n=(n<<12|n>>>20)+r<<0,o+=(s^n&(r^s))+u[14]-1502002290,o=(o<<17|o>>>15)+n<<0,s+=(r^o&(n^r))+u[15]+1236535329,s=(s<<22|s>>>10)+o<<0,r+=(o^n&(s^o))+u[1]-165796510,r=(r<<5|r>>>27)+s<<0,n+=(s^o&(r^s))+u[6]-1069501632,n=(n<<9|n>>>23)+r<<0,o+=(r^s&(n^r))+u[11]+643717713,o=(o<<14|o>>>18)+n<<0,s+=(n^r&(o^n))+u[0]-373897302,s=(s<<20|s>>>12)+o<<0,r+=(o^n&(s^o))+u[5]-701558691,r=(r<<5|r>>>27)+s<<0,n+=(s^o&(r^s))+u[10]+38016083,n=(n<<9|n>>>23)+r<<0,o+=(r^s&(n^r))+u[15]-660478335,o=(o<<14|o>>>18)+n<<0,s+=(n^r&(o^n))+u[4]-405537848,s=(s<<20|s>>>12)+o<<0,r+=(o^n&(s^o))+u[9]+568446438,r=(r<<5|r>>>27)+s<<0,n+=(s^o&(r^s))+u[14]-1019803690,n=(n<<9|n>>>23)+r<<0,o+=(r^s&(n^r))+u[3]-187363961,o=(o<<14|o>>>18)+n<<0,s+=(n^r&(o^n))+u[8]+1163531501,s=(s<<20|s>>>12)+o<<0,r+=(o^n&(s^o))+u[13]-1444681467,r=(r<<5|r>>>27)+s<<0,n+=(s^o&(r^s))+u[2]-51403784,n=(n<<9|n>>>23)+r<<0,o+=(r^s&(n^r))+u[7]+1735328473,o=(o<<14|o>>>18)+n<<0,s+=(n^r&(o^n))+u[12]-1926607734,s=(s<<20|s>>>12)+o<<0,f=s^o,r+=(f^n)+u[5]-378558,r=(r<<4|r>>>28)+s<<0,n+=(f^r)+u[8]-2022574463,n=(n<<11|n>>>21)+r<<0,i=n^r,o+=(i^s)+u[11]+1839030562,o=(o<<16|o>>>16)+n<<0,s+=(i^o)+u[14]-35309556,s=(s<<23|s>>>9)+o<<0,f=s^o,r+=(f^n)+u[1]-1530992060,r=(r<<4|r>>>28)+s<<0,n+=(f^r)+u[4]+1272893353,n=(n<<11|n>>>21)+r<<0,i=n^r,o+=(i^s)+u[7]-155497632,o=(o<<16|o>>>16)+n<<0,s+=(i^o)+u[10]-1094730640,s=(s<<23|s>>>9)+o<<0,f=s^o,r+=(f^n)+u[13]+681279174,r=(r<<4|r>>>28)+s<<0,n+=(f^r)+u[0]-358537222,n=(n<<11|n>>>21)+r<<0,i=n^r,o+=(i^s)+u[3]-722521979,o=(o<<16|o>>>16)+n<<0,s+=(i^o)+u[6]+76029189,s=(s<<23|s>>>9)+o<<0,f=s^o,r+=(f^n)+u[9]-640364487,r=(r<<4|r>>>28)+s<<0,n+=(f^r)+u[12]-421815835,n=(n<<11|n>>>21)+r<<0,i=n^r,o+=(i^s)+u[15]+530742520,o=(o<<16|o>>>16)+n<<0,s+=(i^o)+u[2]-995338651,s=(s<<23|s>>>9)+o<<0,r+=(o^(s|~n))+u[0]-198630844,r=(r<<6|r>>>26)+s<<0,n+=(s^(r|~o))+u[7]+1126891415,n=(n<<10|n>>>22)+r<<0,o+=(r^(n|~s))+u[14]-1416354905,o=(o<<15|o>>>17)+n<<0,s+=(n^(o|~r))+u[5]-57434055,s=(s<<21|s>>>11)+o<<0,r+=(o^(s|~n))+u[12]+1700485571,r=(r<<6|r>>>26)+s<<0,n+=(s^(r|~o))+u[3]-1894986606,n=(n<<10|n>>>22)+r<<0,o+=(r^(n|~s))+u[10]-1051523,o=(o<<15|o>>>17)+n<<0,s+=(n^(o|~r))+u[1]-2054922799,s=(s<<21|s>>>11)+o<<0,r+=(o^(s|~n))+u[8]+1873313359,r=(r<<6|r>>>26)+s<<0,n+=(s^(r|~o))+u[15]-30611744,n=(n<<10|n>>>22)+r<<0,o+=(r^(n|~s))+u[6]-1560198380,o=(o<<15|o>>>17)+n<<0,s+=(n^(o|~r))+u[13]+1309151649,s=(s<<21|s>>>11)+o<<0,r+=(o^(s|~n))+u[4]-145523070,r=(r<<6|r>>>26)+s<<0,n+=(s^(r|~o))+u[11]-1120210379,n=(n<<10|n>>>22)+r<<0,o+=(r^(n|~s))+u[2]+718787259,o=(o<<15|o>>>17)+n<<0,s+=(n^(o|~r))+u[9]-343485551,s=(s<<21|s>>>11)+o<<0,this.first?(this.h0=r+1732584193<<0,this.h1=s-271733879<<0,this.h2=o-1732584194<<0,this.h3=n+271733878<<0,this.first=!1):(this.h0=this.h0+r<<0,this.h1=this.h1+s<<0,this.h2=this.h2+o<<0,this.h3=this.h3+n<<0)},Md5.prototype.hex=function(){this.finalize();var r=this.h0,s=this.h1,o=this.h2,n=this.h3;return HEX_CHARS[r>>4&15]+HEX_CHARS[r&15]+HEX_CHARS[r>>12&15]+HEX_CHARS[r>>8&15]+HEX_CHARS[r>>20&15]+HEX_CHARS[r>>16&15]+HEX_CHARS[r>>28&15]+HEX_CHARS[r>>24&15]+HEX_CHARS[s>>4&15]+HEX_CHARS[s&15]+HEX_CHARS[s>>12&15]+HEX_CHARS[s>>8&15]+HEX_CHARS[s>>20&15]+HEX_CHARS[s>>16&15]+HEX_CHARS[s>>28&15]+HEX_CHARS[s>>24&15]+HEX_CHARS[o>>4&15]+HEX_CHARS[o&15]+HEX_CHARS[o>>12&15]+HEX_CHARS[o>>8&15]+HEX_CHARS[o>>20&15]+HEX_CHARS[o>>16&15]+HEX_CHARS[o>>28&15]+HEX_CHARS[o>>24&15]+HEX_CHARS[n>>4&15]+HEX_CHARS[n&15]+HEX_CHARS[n>>12&15]+HEX_CHARS[n>>8&15]+HEX_CHARS[n>>20&15]+HEX_CHARS[n>>16&15]+HEX_CHARS[n>>28&15]+HEX_CHARS[n>>24&15]},Md5.prototype.toString=Md5.prototype.hex,Md5.prototype.digest=function(){this.finalize();var r=this.h0,s=this.h1,o=this.h2,n=this.h3;return[r&255,r>>8&255,r>>16&255,r>>24&255,s&255,s>>8&255,s>>16&255,s>>24&255,o&255,o>>8&255,o>>16&255,o>>24&255,n&255,n>>8&255,n>>16&255,n>>24&255]},Md5.prototype.array=Md5.prototype.digest,Md5.prototype.arrayBuffer=function(){this.finalize();var r=new ArrayBuffer(16),s=new Uint32Array(r);return s[0]=this.h0,s[1]=this.h1,s[2]=this.h2,s[3]=this.h3,r},Md5.prototype.buffer=Md5.prototype.arrayBuffer,Md5.prototype.base64=function(){for(var r,s,o,n="",f=this.array(),i=0;i<15;)r=f[i++],s=f[i++],o=f[i++],n+=BASE64_ENCODE_CHAR[r>>>2]+BASE64_ENCODE_CHAR[(r<<4|s>>>4)&63]+BASE64_ENCODE_CHAR[(s<<2|o>>>6)&63]+BASE64_ENCODE_CHAR[o&63];return r=f[i],n+=BASE64_ENCODE_CHAR[r>>>2]+BASE64_ENCODE_CHAR[r<<4&63]+"==",n};var exports=createMethod();COMMON_JS?module.exports=exports:(root.md5=exports,AMD&&(__WEBPACK_AMD_DEFINE_RESULT__=(function(){return exports}).call(exports,__webpack_require__,exports,module),__WEBPACK_AMD_DEFINE_RESULT__!==void 0&&(module.exports=__WEBPACK_AMD_DEFINE_RESULT__)))})()}).call(this,__webpack_require__("./node_modules/process/browser.js"),__webpack_require__("./node_modules/webpack/buildin/global.js"))}),"./node_modules/microee/index.js":(function(r,s){function o(){this._events={}}o.prototype={on:function(n,f){this._events||(this._events={});var i=this._events;return(i[n]||(i[n]=[])).push(f),this},removeListener:function(n,f){var i=this._events[n]||[],u;for(u=i.length-1;u>=0&&i[u];u--)(i[u]===f||i[u].cb===f)&&i.splice(u,1)},removeAllListeners:function(n){n?this._events[n]&&(this._events[n]=[]):this._events={}},listeners:function(n){return this._events?this._events[n]||[]:[]},emit:function(n){this._events||(this._events={});var f=Array.prototype.slice.call(arguments,1),i,u=this._events[n]||[];for(i=u.length-1;i>=0&&u[i];i--)u[i].apply(this,f);return this},when:function(n,f){return this.once(n,f,!0)},once:function(n,f,i){if(!f)return this;function u(){i||this.removeListener(n,u),f.apply(this,arguments)&&i&&this.removeListener(n,u)}return u.cb=f,this.on(n,u),this}},o.mixin=function(n){var f=o.prototype,i;for(i in f)f.hasOwnProperty(i)&&(n.prototype[i]=f[i])},r.exports=o}),"./node_modules/minilog/lib/common/filter.js":(function(r,s,o){var n=o("./node_modules/minilog/lib/common/transform.js"),f={debug:1,info:2,warn:3,error:4};function i(){this.enabled=!0,this.defaultResult=!0,this.clear()}n.mixin(i),i.prototype.allow=function(c,d){return this._white.push({n:c,l:f[d]}),this},i.prototype.deny=function(c,d){return this._black.push({n:c,l:f[d]}),this},i.prototype.clear=function(){return this._white=[],this._black=[],this};function u(c,d){return c.n.test?c.n.test(d):c.n==d}i.prototype.test=function(c,d){var x,h=Math.max(this._white.length,this._black.length);for(x=0;x<h;x++){if(this._white[x]&&u(this._white[x],c)&&f[d]>=this._white[x].l)return!0;if(this._black[x]&&u(this._black[x],c)&&f[d]<=this._black[x].l)return!1}return this.defaultResult},i.prototype.write=function(c,d,x){if(!this.enabled||this.test(c,d))return this.emit("item",c,d,x)},r.exports=i}),"./node_modules/minilog/lib/common/minilog.js":(function(r,s,o){var n=o("./node_modules/minilog/lib/common/transform.js"),f=o("./node_modules/minilog/lib/common/filter.js"),i=new n,u=Array.prototype.slice;s=r.exports=function(d){var x=function(){return i.write(d,void 0,u.call(arguments)),x};return x.debug=function(){return i.write(d,"debug",u.call(arguments)),x},x.info=function(){return i.write(d,"info",u.call(arguments)),x},x.warn=function(){return i.write(d,"warn",u.call(arguments)),x},x.error=function(){return i.write(d,"error",u.call(arguments)),x},x.log=x.debug,x.suggest=s.suggest,x.format=i.format,x},s.defaultBackend=s.defaultFormatter=null,s.pipe=function(c){return i.pipe(c)},s.end=s.unpipe=s.disable=function(c){return i.unpipe(c)},s.Transform=n,s.Filter=f,s.suggest=new f,s.enable=function(){return s.defaultFormatter?i.pipe(s.suggest).pipe(s.defaultFormatter).pipe(s.defaultBackend):i.pipe(s.suggest).pipe(s.defaultBackend)}}),"./node_modules/minilog/lib/common/transform.js":(function(r,s,o){var n=o("./node_modules/microee/index.js");function f(){}n.mixin(f),f.prototype.write=function(i,u,c){this.emit("item",i,u,c)},f.prototype.end=function(){this.emit("end"),this.removeAllListeners()},f.prototype.pipe=function(i){var u=this;u.emit("unpipe",i),i.emit("pipe",u);function c(){i.write.apply(i,Array.prototype.slice.call(arguments))}function d(){!i._isStdio&&i.end()}return u.on("item",c),u.on("end",d),u.when("unpipe",function(x){var h=x===i||typeof x=="undefined";return h&&(u.removeListener("item",c),u.removeListener("end",d),i.emit("unpipe")),h}),i},f.prototype.unpipe=function(i){return this.emit("unpipe",i),this},f.prototype.format=function(i){throw new Error(["Warning: .format() is deprecated in Minilog v2! Use .pipe() instead. For example:","var Minilog = require('minilog');","Minilog","  .pipe(Minilog.backends.console.formatClean)","  .pipe(Minilog.backends.console);"].join(`
`))},f.mixin=function(i){var u=f.prototype,c;for(c in u)u.hasOwnProperty(c)&&(i.prototype[c]=u[c])},r.exports=f}),"./node_modules/minilog/lib/web/array.js":(function(r,s,o){var n=o("./node_modules/minilog/lib/common/transform.js"),f=[],i=new n;i.write=function(u,c,d){f.push([u,c,d])},i.get=function(){return f},i.empty=function(){f=[]},r.exports=i}),"./node_modules/minilog/lib/web/console.js":(function(r,s,o){var n=o("./node_modules/minilog/lib/common/transform.js"),f=/\n+$/,i=new n;i.write=function(u,c,d){var x=d.length-1;if(!(typeof console=="undefined"||!console.log)){if(console.log.apply)return console.log.apply(console,[u,c].concat(d));if(JSON&&JSON.stringify){d[x]&&typeof d[x]=="string"&&(d[x]=d[x].replace(f,""));try{for(x=0;x<d.length;x++)d[x]=JSON.stringify(d[x])}catch{}console.log(d.join(" "))}}},i.formatters=["color","minilog"],i.color=o("./node_modules/minilog/lib/web/formatters/color.js"),i.minilog=o("./node_modules/minilog/lib/web/formatters/minilog.js"),r.exports=i}),"./node_modules/minilog/lib/web/formatters/color.js":(function(r,s,o){var n=o("./node_modules/minilog/lib/common/transform.js"),f=o("./node_modules/minilog/lib/web/formatters/util.js"),i={debug:["cyan"],info:["purple"],warn:["yellow",!0],error:["red",!0]},u=new n;u.write=function(c,d,x){var h=console.log;console[d]&&console[d].apply&&(h=console[d],h.apply(console,["%c"+c+" %c"+d,f("gray"),f.apply(f,i[d])].concat(x)))},u.pipe=function(){},r.exports=u}),"./node_modules/minilog/lib/web/formatters/minilog.js":(function(r,s,o){var n=o("./node_modules/minilog/lib/common/transform.js"),f=o("./node_modules/minilog/lib/web/formatters/util.js"),i={debug:["gray"],info:["purple"],warn:["yellow",!0],error:["red",!0]},u=new n;u.write=function(c,d,x){var h=console.log;d!="debug"&&console[d]&&(h=console[d]);var P=[],B=0;if(d!="info"){for(;B<x.length&&typeof x[B]=="string";B++);h.apply(console,["%c"+c+" "+x.slice(0,B).join(" "),f.apply(f,i[d])].concat(x.slice(B)))}else h.apply(console,["%c"+c,f.apply(f,i[d])].concat(x))},u.pipe=function(){},r.exports=u}),"./node_modules/minilog/lib/web/formatters/util.js":(function(r,s){var o={black:"#000",red:"#c23621",green:"#25bc26",yellow:"#bbbb00",blue:"#492ee1",magenta:"#d338d3",cyan:"#33bbc8",gray:"#808080",purple:"#708"};function n(f,i){return i?"color: #fff; background: "+o[f]+";":"color: "+o[f]+";"}r.exports=n}),"./node_modules/minilog/lib/web/index.js":(function(r,s,o){var n=o("./node_modules/minilog/lib/common/minilog.js"),f=n.enable,i=n.disable,u=typeof navigator!="undefined"&&/chrome/i.test(navigator.userAgent),c=o("./node_modules/minilog/lib/web/console.js");if(n.defaultBackend=u?c.minilog:c,typeof window!="undefined"){try{n.enable(JSON.parse(window.localStorage.minilogSettings))}catch{}if(window.location&&window.location.search){var d=RegExp("[?&]minilog=([^&]*)").exec(window.location.search);d&&n.enable(decodeURIComponent(d[1]))}}n.enable=function(){f.call(n,!0);try{window.localStorage.minilogSettings=JSON.stringify(!0)}catch{}return this},n.disable=function(){i.call(n);try{delete window.localStorage.minilogSettings}catch{}return this},s=r.exports=n,s.backends={array:o("./node_modules/minilog/lib/web/array.js"),browser:n.defaultBackend,localStorage:o("./node_modules/minilog/lib/web/localstorage.js"),jQuery:o("./node_modules/minilog/lib/web/jquery_simple.js")}}),"./node_modules/minilog/lib/web/jquery_simple.js":(function(r,s,o){var n=o("./node_modules/minilog/lib/common/transform.js"),f=new Date().valueOf().toString(36);function i(u){this.url=u.url||"",this.cache=[],this.timer=null,this.interval=u.interval||30*1e3,this.enabled=!0,this.jQuery=window.jQuery,this.extras={}}n.mixin(i),i.prototype.write=function(u,c,d){this.timer||this.init(),this.cache.push([u,c].concat(d))},i.prototype.init=function(){if(!(!this.enabled||!this.jQuery)){var u=this;this.timer=setTimeout(function(){var c,d=[],x,h=u.url;if(u.cache.length==0)return u.init();for(c=0;c<u.cache.length;c++)try{JSON.stringify(u.cache[c]),d.push(u.cache[c])}catch{}u.jQuery.isEmptyObject(u.extras)?(x=JSON.stringify({logs:d}),h=u.url+"?client_id="+f):x=JSON.stringify(u.jQuery.extend({logs:d},u.extras)),u.jQuery.ajax(h,{type:"POST",cache:!1,processData:!1,data:x,contentType:"application/json",timeout:1e4}).success(function(P,B,C){P.interval&&(u.interval=Math.max(1e3,P.interval))}).error(function(){u.interval=3e4}).always(function(){u.init()}),u.cache=[]},this.interval)}},i.prototype.end=function(){},i.jQueryWait=function(u){if(typeof window!="undefined"&&(window.jQuery||window.$))return u(window.jQuery||window.$);typeof window!="undefined"&&setTimeout(function(){i.jQueryWait(u)},200)},r.exports=i}),"./node_modules/minilog/lib/web/localstorage.js":(function(r,s,o){var n=o("./node_modules/minilog/lib/common/transform.js"),f=!1,i=new n;i.write=function(u,c,d){if(!(typeof window=="undefined"||typeof JSON=="undefined"||!JSON.stringify||!JSON.parse))try{f||(f=window.localStorage.minilog?JSON.parse(window.localStorage.minilog):[]),f.push([new Date().toString(),u,c,d]),window.localStorage.minilog=JSON.stringify(f)}catch{}},r.exports=i}),"./node_modules/process/browser.js":(function(r,s){var o=r.exports={},n,f;function i(){throw new Error("setTimeout has not been defined")}function u(){throw new Error("clearTimeout has not been defined")}(function(){try{typeof setTimeout=="function"?n=setTimeout:n=i}catch{n=i}try{typeof clearTimeout=="function"?f=clearTimeout:f=u}catch{f=u}})();function c(p){if(n===setTimeout)return setTimeout(p,0);if((n===i||!n)&&setTimeout)return n=setTimeout,setTimeout(p,0);try{return n(p,0)}catch{try{return n.call(null,p,0)}catch{return n.call(this,p,0)}}}function d(p){if(f===clearTimeout)return clearTimeout(p);if((f===u||!f)&&clearTimeout)return f=clearTimeout,clearTimeout(p);try{return f(p)}catch{try{return f.call(null,p)}catch{return f.call(this,p)}}}var x=[],h=!1,P,B=-1;function C(){!h||!P||(h=!1,P.length?x=P.concat(x):B=-1,x.length&&O())}function O(){if(!h){var p=c(C);h=!0;for(var v=x.length;v;){for(P=x,x=[];++B<v;)P&&P[B].run();B=-1,v=x.length}P=null,h=!1,d(p)}}o.nextTick=function(p){var v=new Array(arguments.length-1);if(arguments.length>1)for(var S=1;S<arguments.length;S++)v[S-1]=arguments[S];x.push(new w(p,v)),x.length===1&&!h&&c(O)};function w(p,v){this.fun=p,this.array=v}w.prototype.run=function(){this.fun.apply(null,this.array)},o.title="browser",o.browser=!0,o.env={},o.argv=[],o.version="",o.versions={};function y(){}o.on=y,o.addListener=y,o.once=y,o.off=y,o.removeListener=y,o.removeAllListeners=y,o.emit=y,o.prependListener=y,o.prependOnceListener=y,o.listeners=function(p){return[]},o.binding=function(p){throw new Error("process.binding is not supported")},o.cwd=function(){return"/"},o.chdir=function(p){throw new Error("process.chdir is not supported")},o.umask=function(){return 0}}),"./node_modules/webpack/buildin/amd-options.js":(function(r,s){(function(o){r.exports=o}).call(this,{})}),"./node_modules/webpack/buildin/global.js":(function(r,s){var o;o=(function(){return this})();try{o=o||new Function("return this")()}catch{typeof window=="object"&&(o=window)}r.exports=o}),'./node_modules/worker-loader/dist/cjs.js?{"inline":true,"fallback":true}!./src/FetchWorkerTool.worker.js':(function(r,s,o){r.exports=function(){return o("./node_modules/worker-loader/dist/workers/InlineWorker.js")(`/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "./node_modules/babel-loader/lib/index.js?!./src/FetchWorkerTool.worker.js");
/******/ })
/************************************************************************/
/******/ ({

/***/ "./node_modules/babel-loader/lib/index.js?!./src/FetchWorkerTool.worker.js":
/*!*******************************************************************************!*\\
  !*** ./node_modules/babel-loader/lib??ref--4!./src/FetchWorkerTool.worker.js ***!
  \\*******************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

/* eslint-env worker */
var crossFetch = __webpack_require__(/*! cross-fetch */ "./node_modules/cross-fetch/dist/browser-ponyfill.js").default;

var jobsActive = 0;
var complete = [];
var intervalId = null;
/**
 * Register a step function.
 *
 * Step checks if there are completed jobs and if there are sends them to the
 * parent. Then it checks the jobs count. If there are no further jobs, clear
 * the step.
 */

var registerStep = function registerStep() {
  intervalId = setInterval(function () {
    if (complete.length) {
      // Send our chunk of completed requests and instruct postMessage to
      // transfer the buffers instead of copying them.
      postMessage(complete.slice(), // Instruct postMessage that these buffers in the sent message
      // should use their Transferable trait. After the postMessage
      // call the "buffers" will still be in complete if you looked,
      // but they will all be length 0 as the data they reference has
      // been sent to the window. This lets us send a lot of data
      // without the normal postMessage behaviour of making a copy of
      // all of the data for the window.
      complete.map(function (response) {
        return response.buffer;
      }).filter(Boolean));
      complete.length = 0;
    }

    if (jobsActive === 0) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1);
};
/**
 * Receive a job from the parent and fetch the requested data.
 * @param {object} options.job A job id, url, and options descriptor to perform.
 */


var onMessage = function onMessage(_ref) {
  var job = _ref.data;

  if (jobsActive === 0 && !intervalId) {
    registerStep();
  }

  jobsActive++;
  crossFetch(job.url, job.options).then(function (result) {
    if (result.ok) return result.arrayBuffer();
    if (result.status === 404) return null;
    return Promise.reject(result.status);
  }).then(function (buffer) {
    return complete.push({
      id: job.id,
      buffer: buffer
    });
  }).catch(function (error) {
    return complete.push({
      id: job.id,
      error: error && error.message || "Failed request: ".concat(job.url)
    });
  }).then(function () {
    return jobsActive--;
  });
}; // crossFetch means "fetch" is now always supported


postMessage({
  support: {
    fetch: true
  }
});
self.addEventListener('message', onMessage);

/***/ }),

/***/ "./node_modules/cross-fetch/dist/browser-ponyfill.js":
/*!***********************************************************!*\\
  !*** ./node_modules/cross-fetch/dist/browser-ponyfill.js ***!
  \\***********************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

var global = typeof self !== 'undefined' ? self : this;
var __self__ = (function () {
function F() {
this.fetch = false;
this.DOMException = global.DOMException
}
F.prototype = global;
return new F();
})();
(function(self) {

var irrelevant = (function (exports) {

  var support = {
    searchParams: 'URLSearchParams' in self,
    iterable: 'Symbol' in self && 'iterator' in Symbol,
    blob:
      'FileReader' in self &&
      'Blob' in self &&
      (function() {
        try {
          new Blob();
          return true
        } catch (e) {
          return false
        }
      })(),
    formData: 'FormData' in self,
    arrayBuffer: 'ArrayBuffer' in self
  };

  function isDataView(obj) {
    return obj && DataView.prototype.isPrototypeOf(obj)
  }

  if (support.arrayBuffer) {
    var viewClasses = [
      '[object Int8Array]',
      '[object Uint8Array]',
      '[object Uint8ClampedArray]',
      '[object Int16Array]',
      '[object Uint16Array]',
      '[object Int32Array]',
      '[object Uint32Array]',
      '[object Float32Array]',
      '[object Float64Array]'
    ];

    var isArrayBufferView =
      ArrayBuffer.isView ||
      function(obj) {
        return obj && viewClasses.indexOf(Object.prototype.toString.call(obj)) > -1
      };
  }

  function normalizeName(name) {
    if (typeof name !== 'string') {
      name = String(name);
    }
    if (/[^a-z0-9\\-#$%&'*+.^_\`|~]/i.test(name)) {
      throw new TypeError('Invalid character in header field name')
    }
    return name.toLowerCase()
  }

  function normalizeValue(value) {
    if (typeof value !== 'string') {
      value = String(value);
    }
    return value
  }

  // Build a destructive iterator for the value list
  function iteratorFor(items) {
    var iterator = {
      next: function() {
        var value = items.shift();
        return {done: value === undefined, value: value}
      }
    };

    if (support.iterable) {
      iterator[Symbol.iterator] = function() {
        return iterator
      };
    }

    return iterator
  }

  function Headers(headers) {
    this.map = {};

    if (headers instanceof Headers) {
      headers.forEach(function(value, name) {
        this.append(name, value);
      }, this);
    } else if (Array.isArray(headers)) {
      headers.forEach(function(header) {
        this.append(header[0], header[1]);
      }, this);
    } else if (headers) {
      Object.getOwnPropertyNames(headers).forEach(function(name) {
        this.append(name, headers[name]);
      }, this);
    }
  }

  Headers.prototype.append = function(name, value) {
    name = normalizeName(name);
    value = normalizeValue(value);
    var oldValue = this.map[name];
    this.map[name] = oldValue ? oldValue + ', ' + value : value;
  };

  Headers.prototype['delete'] = function(name) {
    delete this.map[normalizeName(name)];
  };

  Headers.prototype.get = function(name) {
    name = normalizeName(name);
    return this.has(name) ? this.map[name] : null
  };

  Headers.prototype.has = function(name) {
    return this.map.hasOwnProperty(normalizeName(name))
  };

  Headers.prototype.set = function(name, value) {
    this.map[normalizeName(name)] = normalizeValue(value);
  };

  Headers.prototype.forEach = function(callback, thisArg) {
    for (var name in this.map) {
      if (this.map.hasOwnProperty(name)) {
        callback.call(thisArg, this.map[name], name, this);
      }
    }
  };

  Headers.prototype.keys = function() {
    var items = [];
    this.forEach(function(value, name) {
      items.push(name);
    });
    return iteratorFor(items)
  };

  Headers.prototype.values = function() {
    var items = [];
    this.forEach(function(value) {
      items.push(value);
    });
    return iteratorFor(items)
  };

  Headers.prototype.entries = function() {
    var items = [];
    this.forEach(function(value, name) {
      items.push([name, value]);
    });
    return iteratorFor(items)
  };

  if (support.iterable) {
    Headers.prototype[Symbol.iterator] = Headers.prototype.entries;
  }

  function consumed(body) {
    if (body.bodyUsed) {
      return Promise.reject(new TypeError('Already read'))
    }
    body.bodyUsed = true;
  }

  function fileReaderReady(reader) {
    return new Promise(function(resolve, reject) {
      reader.onload = function() {
        resolve(reader.result);
      };
      reader.onerror = function() {
        reject(reader.error);
      };
    })
  }

  function readBlobAsArrayBuffer(blob) {
    var reader = new FileReader();
    var promise = fileReaderReady(reader);
    reader.readAsArrayBuffer(blob);
    return promise
  }

  function readBlobAsText(blob) {
    var reader = new FileReader();
    var promise = fileReaderReady(reader);
    reader.readAsText(blob);
    return promise
  }

  function readArrayBufferAsText(buf) {
    var view = new Uint8Array(buf);
    var chars = new Array(view.length);

    for (var i = 0; i < view.length; i++) {
      chars[i] = String.fromCharCode(view[i]);
    }
    return chars.join('')
  }

  function bufferClone(buf) {
    if (buf.slice) {
      return buf.slice(0)
    } else {
      var view = new Uint8Array(buf.byteLength);
      view.set(new Uint8Array(buf));
      return view.buffer
    }
  }

  function Body() {
    this.bodyUsed = false;

    this._initBody = function(body) {
      this._bodyInit = body;
      if (!body) {
        this._bodyText = '';
      } else if (typeof body === 'string') {
        this._bodyText = body;
      } else if (support.blob && Blob.prototype.isPrototypeOf(body)) {
        this._bodyBlob = body;
      } else if (support.formData && FormData.prototype.isPrototypeOf(body)) {
        this._bodyFormData = body;
      } else if (support.searchParams && URLSearchParams.prototype.isPrototypeOf(body)) {
        this._bodyText = body.toString();
      } else if (support.arrayBuffer && support.blob && isDataView(body)) {
        this._bodyArrayBuffer = bufferClone(body.buffer);
        // IE 10-11 can't handle a DataView body.
        this._bodyInit = new Blob([this._bodyArrayBuffer]);
      } else if (support.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(body) || isArrayBufferView(body))) {
        this._bodyArrayBuffer = bufferClone(body);
      } else {
        this._bodyText = body = Object.prototype.toString.call(body);
      }

      if (!this.headers.get('content-type')) {
        if (typeof body === 'string') {
          this.headers.set('content-type', 'text/plain;charset=UTF-8');
        } else if (this._bodyBlob && this._bodyBlob.type) {
          this.headers.set('content-type', this._bodyBlob.type);
        } else if (support.searchParams && URLSearchParams.prototype.isPrototypeOf(body)) {
          this.headers.set('content-type', 'application/x-www-form-urlencoded;charset=UTF-8');
        }
      }
    };

    if (support.blob) {
      this.blob = function() {
        var rejected = consumed(this);
        if (rejected) {
          return rejected
        }

        if (this._bodyBlob) {
          return Promise.resolve(this._bodyBlob)
        } else if (this._bodyArrayBuffer) {
          return Promise.resolve(new Blob([this._bodyArrayBuffer]))
        } else if (this._bodyFormData) {
          throw new Error('could not read FormData body as blob')
        } else {
          return Promise.resolve(new Blob([this._bodyText]))
        }
      };

      this.arrayBuffer = function() {
        if (this._bodyArrayBuffer) {
          return consumed(this) || Promise.resolve(this._bodyArrayBuffer)
        } else {
          return this.blob().then(readBlobAsArrayBuffer)
        }
      };
    }

    this.text = function() {
      var rejected = consumed(this);
      if (rejected) {
        return rejected
      }

      if (this._bodyBlob) {
        return readBlobAsText(this._bodyBlob)
      } else if (this._bodyArrayBuffer) {
        return Promise.resolve(readArrayBufferAsText(this._bodyArrayBuffer))
      } else if (this._bodyFormData) {
        throw new Error('could not read FormData body as text')
      } else {
        return Promise.resolve(this._bodyText)
      }
    };

    if (support.formData) {
      this.formData = function() {
        return this.text().then(decode)
      };
    }

    this.json = function() {
      return this.text().then(JSON.parse)
    };

    return this
  }

  // HTTP methods whose capitalization should be normalized
  var methods = ['DELETE', 'GET', 'HEAD', 'OPTIONS', 'POST', 'PUT'];

  function normalizeMethod(method) {
    var upcased = method.toUpperCase();
    return methods.indexOf(upcased) > -1 ? upcased : method
  }

  function Request(input, options) {
    options = options || {};
    var body = options.body;

    if (input instanceof Request) {
      if (input.bodyUsed) {
        throw new TypeError('Already read')
      }
      this.url = input.url;
      this.credentials = input.credentials;
      if (!options.headers) {
        this.headers = new Headers(input.headers);
      }
      this.method = input.method;
      this.mode = input.mode;
      this.signal = input.signal;
      if (!body && input._bodyInit != null) {
        body = input._bodyInit;
        input.bodyUsed = true;
      }
    } else {
      this.url = String(input);
    }

    this.credentials = options.credentials || this.credentials || 'same-origin';
    if (options.headers || !this.headers) {
      this.headers = new Headers(options.headers);
    }
    this.method = normalizeMethod(options.method || this.method || 'GET');
    this.mode = options.mode || this.mode || null;
    this.signal = options.signal || this.signal;
    this.referrer = null;

    if ((this.method === 'GET' || this.method === 'HEAD') && body) {
      throw new TypeError('Body not allowed for GET or HEAD requests')
    }
    this._initBody(body);
  }

  Request.prototype.clone = function() {
    return new Request(this, {body: this._bodyInit})
  };

  function decode(body) {
    var form = new FormData();
    body
      .trim()
      .split('&')
      .forEach(function(bytes) {
        if (bytes) {
          var split = bytes.split('=');
          var name = split.shift().replace(/\\+/g, ' ');
          var value = split.join('=').replace(/\\+/g, ' ');
          form.append(decodeURIComponent(name), decodeURIComponent(value));
        }
      });
    return form
  }

  function parseHeaders(rawHeaders) {
    var headers = new Headers();
    // Replace instances of \\r\\n and \\n followed by at least one space or horizontal tab with a space
    // https://tools.ietf.org/html/rfc7230#section-3.2
    var preProcessedHeaders = rawHeaders.replace(/\\r?\\n[\\t ]+/g, ' ');
    preProcessedHeaders.split(/\\r?\\n/).forEach(function(line) {
      var parts = line.split(':');
      var key = parts.shift().trim();
      if (key) {
        var value = parts.join(':').trim();
        headers.append(key, value);
      }
    });
    return headers
  }

  Body.call(Request.prototype);

  function Response(bodyInit, options) {
    if (!options) {
      options = {};
    }

    this.type = 'default';
    this.status = options.status === undefined ? 200 : options.status;
    this.ok = this.status >= 200 && this.status < 300;
    this.statusText = 'statusText' in options ? options.statusText : 'OK';
    this.headers = new Headers(options.headers);
    this.url = options.url || '';
    this._initBody(bodyInit);
  }

  Body.call(Response.prototype);

  Response.prototype.clone = function() {
    return new Response(this._bodyInit, {
      status: this.status,
      statusText: this.statusText,
      headers: new Headers(this.headers),
      url: this.url
    })
  };

  Response.error = function() {
    var response = new Response(null, {status: 0, statusText: ''});
    response.type = 'error';
    return response
  };

  var redirectStatuses = [301, 302, 303, 307, 308];

  Response.redirect = function(url, status) {
    if (redirectStatuses.indexOf(status) === -1) {
      throw new RangeError('Invalid status code')
    }

    return new Response(null, {status: status, headers: {location: url}})
  };

  exports.DOMException = self.DOMException;
  try {
    new exports.DOMException();
  } catch (err) {
    exports.DOMException = function(message, name) {
      this.message = message;
      this.name = name;
      var error = Error(message);
      this.stack = error.stack;
    };
    exports.DOMException.prototype = Object.create(Error.prototype);
    exports.DOMException.prototype.constructor = exports.DOMException;
  }

  function fetch(input, init) {
    return new Promise(function(resolve, reject) {
      var request = new Request(input, init);

      if (request.signal && request.signal.aborted) {
        return reject(new exports.DOMException('Aborted', 'AbortError'))
      }

      var xhr = new XMLHttpRequest();

      function abortXhr() {
        xhr.abort();
      }

      xhr.onload = function() {
        var options = {
          status: xhr.status,
          statusText: xhr.statusText,
          headers: parseHeaders(xhr.getAllResponseHeaders() || '')
        };
        options.url = 'responseURL' in xhr ? xhr.responseURL : options.headers.get('X-Request-URL');
        var body = 'response' in xhr ? xhr.response : xhr.responseText;
        resolve(new Response(body, options));
      };

      xhr.onerror = function() {
        reject(new TypeError('Network request failed'));
      };

      xhr.ontimeout = function() {
        reject(new TypeError('Network request failed'));
      };

      xhr.onabort = function() {
        reject(new exports.DOMException('Aborted', 'AbortError'));
      };

      xhr.open(request.method, request.url, true);

      if (request.credentials === 'include') {
        xhr.withCredentials = true;
      } else if (request.credentials === 'omit') {
        xhr.withCredentials = false;
      }

      if ('responseType' in xhr && support.blob) {
        xhr.responseType = 'blob';
      }

      request.headers.forEach(function(value, name) {
        xhr.setRequestHeader(name, value);
      });

      if (request.signal) {
        request.signal.addEventListener('abort', abortXhr);

        xhr.onreadystatechange = function() {
          // DONE (success or failure)
          if (xhr.readyState === 4) {
            request.signal.removeEventListener('abort', abortXhr);
          }
        };
      }

      xhr.send(typeof request._bodyInit === 'undefined' ? null : request._bodyInit);
    })
  }

  fetch.polyfill = true;

  if (!self.fetch) {
    self.fetch = fetch;
    self.Headers = Headers;
    self.Request = Request;
    self.Response = Response;
  }

  exports.Headers = Headers;
  exports.Request = Request;
  exports.Response = Response;
  exports.fetch = fetch;

  Object.defineProperty(exports, '__esModule', { value: true });

  return exports;

})({});
})(__self__);
__self__.fetch.ponyfill = true;
// Remove "polyfill" property added by whatwg-fetch
delete __self__.fetch.polyfill;
// Choose between native implementation (global) or custom implementation (__self__)
// var ctx = global.fetch ? global : __self__;
var ctx = __self__; // this line disable service worker support temporarily
exports = ctx.fetch // To enable: import fetch from 'cross-fetch'
exports.default = ctx.fetch // For TypeScript consumers without esModuleInterop.
exports.fetch = ctx.fetch // To enable: import {fetch} from 'cross-fetch'
exports.Headers = ctx.Headers
exports.Request = ctx.Request
exports.Response = ctx.Response
module.exports = exports


/***/ })

/******/ });
//# sourceMappingURL=90c5db0dff5ca2a36ff6.worker.js.map`,o.p+"90c5db0dff5ca2a36ff6.worker.js")}}),"./node_modules/worker-loader/dist/workers/InlineWorker.js":(function(r,s,o){"use strict";var n=window.URL||window.webkitURL;r.exports=function(f,i){try{try{var u;try{var c=window.BlobBuilder||window.WebKitBlobBuilder||window.MozBlobBuilder||window.MSBlobBuilder;u=new c,u.append(f),u=u.getBlob()}catch{u=new Blob([f])}return new Worker(n.createObjectURL(u))}catch{return new Worker("data:application/javascript,"+encodeURIComponent(f))}}catch{if(!i)throw Error("Inline worker is not supported");return new Worker(i)}}}),"./src/Asset.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/classCallCheck.js"),f=o("./node_modules/@babel/runtime/helpers/createClass.js"),i,u;if(typeof TextDecoder=="undefined"||typeof TextEncoder=="undefined"){var c=o("./node_modules/fastestsmallesttextencoderdecoder/EncoderDecoderTogether.min.js");i=c.TextDecoder,u=c.TextEncoder}else i=TextDecoder,u=TextEncoder;var d=o("./node_modules/js-md5/src/md5.js"),x=(function(){var P=32766,B=null,C={};return function(O,w){if(!Object.prototype.hasOwnProperty.call(C,O))if(typeof btoa=="undefined"){var y=o("./node_modules/base64-js/index.js");C[O]=y.fromByteArray(w)}else{if(B===null){B=new Array(256);for(var p=0;p<256;p++)B[p]=String.fromCharCode(p)}for(var v=w.length,S="",j=0,g=0;j<v;j=g){g=Math.min(g+P,v);for(var T="",I=j;I<g;I+=1)T+=B[w[I]];S+=btoa(T)}C[O]=S}return C[O]}})(),h=(function(){"use strict";function P(B,C,O,w,y){n(this,P),this.assetType=B,this.assetId=C,this.setData(w,O||B.runtimeFormat,y),this.dependencies=[]}return f(P,[{key:"setData",value:function(C,O,w){if(C&&!O)throw new Error("Data provided without specifying its format");this.dataFormat=O,this.data=C,w&&(this.assetId=d(C)),this.clean=!w}},{key:"decodeText",value:function(){var C=new i;return C.decode(this.data)}},{key:"encodeTextData",value:function(C,O,w){var y=new u;this.setData(y.encode(C),O,w)}},{key:"encodeDataURI",value:function(C){return C=C||this.assetType.contentType,"data:".concat(C,";base64,").concat(x(this.assetId,this.data))}}]),P})();r.exports=h}),"./src/AssetType.js":(function(r,s,o){var n=o("./src/DataFormat.js"),f={ImageBitmap:{contentType:"image/png",name:"ImageBitmap",runtimeFormat:n.PNG,immutable:!0},ImageVector:{contentType:"image/svg+xml",name:"ImageVector",runtimeFormat:n.SVG,immutable:!0},Project:{contentType:"application/json",name:"Project",runtimeFormat:n.JSON,immutable:!1},Sound:{contentType:"audio/x-wav",name:"Sound",runtimeFormat:n.WAV,immutable:!0},Sprite:{contentType:"application/json",name:"Sprite",runtimeFormat:n.JSON,immutable:!0}};r.exports=f}),"./src/BuiltinHelper.js":(function(r,s,o){(function(n){var f=o("./node_modules/@babel/runtime/helpers/classCallCheck.js"),i=o("./node_modules/@babel/runtime/helpers/createClass.js"),u=o("./node_modules/@babel/runtime/helpers/inherits.js"),c=o("./node_modules/@babel/runtime/helpers/possibleConstructorReturn.js"),d=o("./node_modules/@babel/runtime/helpers/getPrototypeOf.js");function x(j){var g=h();return function(){var I=d(j),E;if(g){var R=d(this).constructor;E=Reflect.construct(I,arguments,R)}else E=I.apply(this,arguments);return c(this,E)}}function h(){if(typeof Reflect=="undefined"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}}var P=o("./node_modules/js-md5/src/md5.js"),B=o("./src/log.js"),C=o("./src/Asset.js"),O=o("./src/AssetType.js"),w=o("./src/DataFormat.js"),y=o("./src/Helper.js"),p=[{type:O.ImageBitmap,format:w.PNG,id:null,data:n.from(o("./src/builtins/defaultBitmap.png"))},{type:O.Sound,format:w.WAV,id:null,data:n.from(o("./src/builtins/defaultSound.wav"))},{type:O.ImageVector,format:w.SVG,id:null,data:n.from(o("./src/builtins/defaultVector.svg"))}],v=p.concat([]),S=(function(j){"use strict";u(T,j);var g=x(T);function T(I){var E;return f(this,T),E=g.call(this,I),E.assets={},v.forEach(function(R){R.id=E._store(R.type,R.format,R.data,R.id)}),E}return i(T,[{key:"registerDefaultAssets",value:function(){for(var E=p.length,R=0;R<E;++R){var M=p[R];this.parent.setDefaultAssetId(M.type,M.id)}}},{key:"get",value:function(E){var R=null;if(Object.prototype.hasOwnProperty.call(this.assets,E)){var M=this.assets[E];R=new C(M.type,M.id,M.format,M.data)}return R}},{key:"cache",value:function(E,R,M,U){return B.warn("Deprecation: BuiltinHelper.cache has been replaced with BuiltinHelper.store."),this.store(E,R,M,U)}},{key:"store",value:function(E,R,M,U){return B.warn("Deprecation: use Storage.createAsset. BuiltinHelper is for internal use only."),this._store(E,R,M,U)}},{key:"_store",value:function(E,R,M,U){if(!R)throw new Error("Data cached without specifying its format");if(U!==""&&U!==null&&typeof U!="undefined"){if(Object.prototype.hasOwnProperty.call(this.assets,U)&&E.immutable)return U}else if(E.immutable)U=P(M);else throw new Error("Tried to cache data without an id");return this.assets[U]={type:E,format:R,id:U,data:M},U}},{key:"load",value:function(E,R){return this.get(R)?Promise.resolve(this.get(R)):null}}]),T})(y);r.exports=S}).call(this,o("./node_modules/buffer/index.js").Buffer)}),"./src/DataFormat.js":(function(r,s){var o={JPG:"jpg",JSON:"json",MP3:"mp3",PNG:"png",SB2:"sb2",SB3:"sb3",SVG:"svg",WAV:"wav"};r.exports=o}),"./src/FetchTool.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/objectWithoutProperties.js"),f=o("./node_modules/@babel/runtime/helpers/classCallCheck.js"),i=o("./node_modules/@babel/runtime/helpers/createClass.js"),u=["url"],c=["url","withCredentials"],d=o("./src/scratchFetch.js"),x=d.scratchFetch,h=(function(){"use strict";function P(){f(this,P)}return i(P,[{key:"isGetSupported",get:function(){return!0}},{key:"get",value:function(C){var O=C.url,w=n(C,u);return x(O,Object.assign({method:"GET"},w)).then(function(y){return y.ok?y.arrayBuffer().then(function(p){return new Uint8Array(p)}):y.status===404?null:Promise.reject(y.status)})}},{key:"isSendSupported",get:function(){return!0}},{key:"send",value:function(C){var O=C.url,w=C.withCredentials,y=w===void 0?!1:w,p=n(C,c);return x(O,Object.assign({credentials:y?"include":"omit"},p)).then(function(v){return v.ok?v.text():Promise.reject(v.status)})}}]),P})();r.exports=h}),"./src/FetchWorkerTool.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/objectWithoutProperties.js"),f=o("./node_modules/@babel/runtime/helpers/classCallCheck.js"),i=o("./node_modules/@babel/runtime/helpers/createClass.js"),u=["url"];function c(w,y){var p=typeof Symbol!="undefined"&&w[Symbol.iterator]||w["@@iterator"];if(!p){if(Array.isArray(w)||(p=d(w))||y&&w&&typeof w.length=="number"){p&&(w=p);var v=0,S=function(){};return{s:S,n:function(){return v>=w.length?{done:!0}:{done:!1,value:w[v++]}},e:function(E){throw E},f:S}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var j=!0,g=!1,T;return{s:function(){p=p.call(w)},n:function(){var E=p.next();return j=E.done,E},e:function(E){g=!0,T=E},f:function(){try{!j&&p.return!=null&&p.return()}finally{if(g)throw T}}}}function d(w,y){if(w){if(typeof w=="string")return x(w,y);var p=Object.prototype.toString.call(w).slice(8,-1);if(p==="Object"&&w.constructor&&(p=w.constructor.name),p==="Map"||p==="Set")return Array.from(w);if(p==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(p))return x(w,y)}}function x(w,y){(y==null||y>w.length)&&(y=w.length);for(var p=0,v=new Array(y);p<y;p++)v[p]=w[p];return v}var h=o("./src/scratchFetch.js"),P=h.Headers,B=h.applyMetadata,C=(function(){"use strict";function w(){var y=this;f(this,w),this._workerSupport={fetch:typeof fetch!="undefined"},this._supportError=null,this.worker=null,this.jobs={};try{if(this.isGetSupported){var p=o('./node_modules/worker-loader/dist/cjs.js?{"inline":true,"fallback":true}!./src/FetchWorkerTool.worker.js'),v=new p;v.addEventListener("message",function(S){var j=S.data;if(j.support){y._workerSupport=j.support;return}var g=c(j),T;try{for(g.s();!(T=g.n()).done;){var I=T.value;y.jobs[I.id]&&(I.error?y.jobs[I.id].reject(I.error):y.jobs[I.id].resolve(I.buffer),delete y.jobs[I.id])}}catch(E){g.e(E)}finally{g.f()}}),this.worker=v}}catch(S){this._supportError=S}}return i(w,[{key:"isGetSupported",get:function(){return typeof Worker!="undefined"&&this._workerSupport.fetch&&!this._supportError}},{key:"get",value:function(p){var v=this,S=p.url,j=n(p,u);return new Promise(function(g,T){var I=Math.random().toString(16).substring(2),E=B(Object.assign({method:"GET"},j));E&&E.headers instanceof P&&(E.headers=Array.from(E.headers.entries())),v.worker.postMessage({id:I,url:S,options:E}),v.jobs[I]={id:I,resolve:g,reject:T}}).then(function(g){return g?new Uint8Array(g):null})}},{key:"isSendSupported",get:function(){return!1}},{key:"send",value:function(){throw new Error("Not implemented.")}}],[{key:"instance",get:function(){return this._instance||(this._instance=new w),this._instance}}]),w})(),O=(function(){"use strict";function w(){f(this,w),this.inner=C.instance}return i(w,[{key:"isGetSupported",get:function(){return this.inner.isGetSupported}},{key:"get",value:function(p){return this.inner.get(p)}},{key:"isSendSupported",get:function(){return!1}},{key:"send",value:function(){throw new Error("Not implemented.")}}]),w})();r.exports=O}),"./src/Helper.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/classCallCheck.js"),f=o("./node_modules/@babel/runtime/helpers/createClass.js"),i=(function(){"use strict";function u(c){n(this,u),this.parent=c}return f(u,[{key:"load",value:function(d,x,h){return Promise.reject(new Error("No asset of type ".concat(d," for ID ").concat(x," with format ").concat(h)))}}]),u})();r.exports=i}),"./src/ProxyTool.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/classCallCheck.js"),f=o("./node_modules/@babel/runtime/helpers/createClass.js"),i=o("./src/FetchWorkerTool.js"),u=o("./src/FetchTool.js"),c=(function(){"use strict";function d(){var x=arguments.length>0&&arguments[0]!==void 0?arguments[0]:d.TOOL_FILTER.ALL;n(this,d);var h;x===d.TOOL_FILTER.READY?h=[new u]:h=[new i,new u],this.tools=h}return f(d,[{key:"isGetSupported",get:function(){return this.tools.some(function(h){return h.isGetSupported})}},{key:"get",value:function(h){var P=this,B=0,C=function O(w){var y=P.tools[B++];if(!y)throw w;return y.isGetSupported?y.get(h).catch(O):O(w)};return C()}},{key:"isSendSupported",get:function(){return this.tools.some(function(h){return h.isSendSupported})}},{key:"send",value:function(h){var P=this,B=0,C=function O(w){var y=P.tools[B++];if(!y)throw w;return y.isSendSupported?y.send(h).catch(O):O(w)};return C()}}]),d})();c.TOOL_FILTER={ALL:"all",READY:"ready"},r.exports=c}),"./src/ScratchStorage.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/classCallCheck.js"),f=o("./node_modules/@babel/runtime/helpers/createClass.js"),i=o("./src/log.js"),u=o("./src/BuiltinHelper.js"),c=o("./src/WebHelper.js"),d=o("./src/Asset.js"),x=o("./src/AssetType.js"),h=o("./src/DataFormat.js"),P=o("./src/scratchFetch.js"),B=(function(){"use strict";function C(){n(this,C),this.defaultAssetId={},this.builtinHelper=new u(this),this.webHelper=new c(this),this.builtinHelper.registerDefaultAssets(this),this._helpers=[{helper:this.builtinHelper,priority:100},{helper:this.webHelper,priority:-100}]}return f(C,[{key:"Asset",get:function(){return d}},{key:"AssetType",get:function(){return x}},{key:"DataFormat",get:function(){return h}},{key:"scratchFetch",get:function(){return P}},{key:"addHelper",value:function(w){var y=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;this._helpers.push({helper:w,priority:y}),this._helpers.sort(function(p,v){return v.priority-p.priority})}},{key:"get",value:function(w){return this.builtinHelper.get(w)}},{key:"cache",value:function(w,y,p,v){return i.warn("Deprecation: Storage.cache is deprecated. Use Storage.createAsset, and store assets externally."),this.builtinHelper._store(w,y,p,v)}},{key:"createAsset",value:function(w,y,p,v,S){if(!y)throw new Error("Tried to create asset without a dataFormat");return new d(w,v,y,p,S)}},{key:"addWebStore",value:function(w,y,p,v){this.webHelper.addStore(w,y,p,v)}},{key:"addWebSource",value:function(w,y){i.warn("Deprecation: Storage.addWebSource has been replaced by addWebStore."),this.addWebStore(w,y)}},{key:"getDefaultAssetId",value:function(w){if(Object.prototype.hasOwnProperty.call(this.defaultAssetId,w.name))return this.defaultAssetId[w.name]}},{key:"setDefaultAssetId",value:function(w,y){this.defaultAssetId[w.name]=y}},{key:"load",value:function(w,y,p){var v=this._helpers.map(function(I){return I.helper}),S=[];p=p||w.runtimeFormat;var j=0,g,T=function I(E){if(E&&S.push(E),g=v[j++],g){var R=g.load(w,y,p);return R===null?I():R.catch(I)}else if(S.length>0)return Promise.reject(S);return Promise.resolve(null)};return T()}},{key:"store",value:function(w,y,p,v){var S=this;return y=y||w.runtimeFormat,new Promise(function(j,g){return S.webHelper.store(w,y,p,v).then(function(T){return S.builtinHelper._store(w,y,p,T.id),j(T)}).catch(function(T){return g(T)})})}}],[{key:"Asset",get:function(){return d}},{key:"AssetType",get:function(){return x}}]),C})();r.exports=B}),"./src/WebHelper.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/classCallCheck.js"),f=o("./node_modules/@babel/runtime/helpers/createClass.js"),i=o("./node_modules/@babel/runtime/helpers/inherits.js"),u=o("./node_modules/@babel/runtime/helpers/possibleConstructorReturn.js"),c=o("./node_modules/@babel/runtime/helpers/getPrototypeOf.js");function d(y){var p=x();return function(){var S=c(y),j;if(p){var g=c(this).constructor;j=Reflect.construct(S,arguments,g)}else j=S.apply(this,arguments);return u(this,j)}}function x(){if(typeof Reflect=="undefined"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}}var h=o("./src/log.js"),P=o("./src/Asset.js"),B=o("./src/Helper.js"),C=o("./src/ProxyTool.js"),O=function(p){return typeof p=="string"?{url:p}:p},w=(function(y){"use strict";i(v,y);var p=d(v);function v(S){var j;return n(this,v),j=p.call(this,S),j.stores=[],j.assetTool=new C,j.projectTool=new C(C.TOOL_FILTER.READY),j}return f(v,[{key:"addSource",value:function(j,g){h.warn("Deprecation: WebHelper.addSource has been replaced with WebHelper.addStore."),this.addStore(j,g)}},{key:"addStore",value:function(j,g,T,I){this.stores.push({types:j.map(function(E){return E.name}),get:g,create:T,update:I})}},{key:"load",value:function(j,g,T){var I=[],E=this.stores.slice().filter(function(W){return W.types.indexOf(j.name)>=0}),R=new P(j,g,T),M=this.assetTool;j.name==="Project"&&(M=this.projectTool);var U=0,k=function W(V){V&&I.push(V);var b=E[U++],F=b&&b.get;if(F){var D=O(F(R));return D===!1?W():M.get(D).then(function(G){return G?(R.setData(G,T),R):W()}).catch(W)}else if(I.length>0)return Promise.reject(I);return Promise.resolve(null)};return k()}},{key:"store",value:function(j,g,T,I){var E=new P(j,I,g),R=I===""||I===null||typeof I=="undefined",M=this.stores.filter(function(b){return b.types.indexOf(j.name)!==-1&&(R&&b.create||b.update)})[0],U=R?"post":"put";if(!M)return Promise.reject(new Error("No appropriate stores"));var k=this.assetTool;j.name==="Project"&&(k=this.projectTool);var W=O(R?M.create(E):M.update(E)),V=Object.assign({body:T,method:U},W);return k.send(V).then(function(b){if(typeof b=="string")try{b=JSON.parse(b)}catch{return b}return Object.assign({id:b["content-name"]||I},b)})}}]),v})(B);r.exports=w}),"./src/builtins/defaultBitmap.png":(function(r,s,o){r.exports=o("./node_modules/arraybuffer-loader/lib/to-array-buffer.js")("iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAAAAADmVT4XAAADZElEQVR42u3a70vbQBgH8O/7vOibvsmbFUEEWUGGUhQ25nDuhSKIUFDxlYi0SAd94atRmFiHCH2x4W8iiNtwowXRgd1QipJYY3N/1F4kTQ6XLKS9yyHcvWyO8MnT5y53Tw5EcIMESIAESIAESIAESIAEPFVAq/6l8G4oAQCp4aniwbUVJ6BVzafwqKXy1VZMgNb+CHzbyK4ZB+Bi0nnk0VyhsDiSoAmvvnMHmGUVAF6UG+0ffsxRhsRHky/AyCsAUpumX0wAAIs6T4CxDADDtcdZsal6gjmdH8AsAEC6+s8Fa48SFExeAKusAEju+V367AmUCi9ANQ0AU3pwcOw2cMEH0FwAAKz5X228pRLR5AI4TgIAtIDL24oLUE94AB6W7LsH/cONN14Ilh44AOqD9s2LQR1KHiB9zgGgOSGeuA3ocPrME1Q4ANaceyePAzrcjHmAZYs9IBeW4/fzHiAwTCwAgTle9ACZK44ALDT9e6x7gL4aT0BQCHb4AqgA5/1TTOMLoJ7vZSMM0H/GHnCeDnu+CrU8vGYPcN5FADBYD0vCaYPDy+i0p337GSMsS1Z4vA3t9QgAZTt0IuIxFRPSKicAQHlvhk3FXF5GhBByMa8qo/sBO6BarwuYbYrYnFKDYEvE7phKgcxvEQBqnvhgiQCUOgoAO4C3JOS3L/hv23UXxVldBECfcueAqpAa0WGy/QeULREAY6aTXRFDgBuA13+ElOncAERMAGaA9hBQD4gQQHsIRE1AZoD2xrgQS5nOZyHgFKmWDSIG4GRAVidiAE4GRB6AzAB2AKIPQFaA5myHA5AV4ESNugZhC7BLR50lIBPAebrzBGQCKAFQNSIMcDvRTQIwAHxNApM3RBygGK0uyhxwOwGsPAgEnPWj5ycRCNiJtBHlAChGKQVwANzPY+CXSMDNWISiLA9AfRA5IhJQ68UnoQAt+AtOPIBKhJosF8B6UM0yLkAxQk2WCyDX9SiUh1gkQAIkoCuAvjGuquMbuijAtwG7MPL8yBICOHSPk3W8Ne8KcEUdmBi6FADYos+QleIH0N/ogOxd7AD6uAS6WRU8WcBdlgZMG/EnYUlwEpLLoQ4PjzGbiA5UsRMRsbQ+5ziDJmYqJuR6NaMomdXuFuZyPSABEiABEiABEiABEiAc8Bd6VyvCEKGqcQAAAABJRU5ErkJggg==")}),"./src/builtins/defaultSound.wav":(function(r,s,o){r.exports=o("./node_modules/arraybuffer-loader/lib/to-array-buffer.js")("UklGRiYAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQIAAAAAAA==")}),"./src/builtins/defaultVector.svg":(function(r,s,o){r.exports=o("./node_modules/arraybuffer-loader/lib/to-array-buffer.js")("PD94bWwgdmVyc2lvbj0iMS4wIj8+Cjxzdmcgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6c3ZnPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiA8Zz4KICA8cmVjdCBmaWxsPSIjQ0NDIiBoZWlnaHQ9IjEyOCIgd2lkdGg9IjEyOCIvPgogIDx0ZXh0IGZpbGw9ImJsYWNrIiB5PSIxMDciIHg9IjM1LjUiIGZvbnQtc2l6ZT0iMTI4Ij4/PC90ZXh0PgogPC9nPgo8L3N2Zz4K")}),"./src/index.js":(function(r,s,o){var n=o("./src/ScratchStorage.js");r.exports=n}),"./src/log.js":(function(r,s,o){var n=o("./node_modules/minilog/lib/web/index.js");n.enable(),r.exports=n("storage")}),"./src/scratchFetch.js":(function(r,s,o){var n=o("./node_modules/@babel/runtime/helpers/slicedToArray.js");function f(y,p){var v=typeof Symbol!="undefined"&&y[Symbol.iterator]||y["@@iterator"];if(!v){if(Array.isArray(y)||(v=i(y))||p&&y&&typeof y.length=="number"){v&&(y=v);var S=0,j=function(){};return{s:j,n:function(){return S>=y.length?{done:!0}:{done:!1,value:y[S++]}},e:function(R){throw R},f:j}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var g=!0,T=!1,I;return{s:function(){v=v.call(y)},n:function(){var R=v.next();return g=R.done,R},e:function(R){T=!0,I=R},f:function(){try{!g&&v.return!=null&&v.return()}finally{if(T)throw I}}}}function i(y,p){if(y){if(typeof y=="string")return u(y,p);var v=Object.prototype.toString.call(y).slice(8,-1);if(v==="Object"&&y.constructor&&(v=y.constructor.name),v==="Map"||v==="Set")return Array.from(y);if(v==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(v))return u(y,p)}}function u(y,p){(p==null||p>y.length)&&(p=y.length);for(var v=0,S=new Array(p);v<p;v++)S[v]=y[v];return S}var c=o("./node_modules/cross-fetch/dist/browser-ponyfill.js"),d={ProjectId:"X-Project-ID",RunId:"X-Run-ID"},x=new c.Headers,h=function(){var p=typeof self!="undefined"&&self&&self.location&&self.location.search&&self.location.search.split(/[?&]/)||[];if(!p.includes("scratchMetadata=1"))return!1;var v=f(x),S;try{for(v.s();!(S=v.n()).done;){var j=S.value;return!0}}catch(g){v.e(g)}finally{v.f()}return!1},P=function(p){if(h()){var v=Object.assign({},p);if(v.headers=new c.Headers(x),p&&p.headers){var S=p.headers instanceof c.Headers?p.headers:new c.Headers(p.headers),j=f(S.entries()),g;try{for(j.s();!(g=j.n()).done;){var T=n(g.value,2),I=T[0],E=T[1];v.headers.set(I,E)}}catch(R){j.e(R)}finally{j.f()}}return v}return p},B=function(p,v){var S=P(v);return c.fetch(p,S)},C=function(p,v){x.set(p,v)},O=function(p){x.delete(p)};r.exports={default:B,Headers:c.Headers,RequestMetadata:d,applyMetadata:P,scratchFetch:B,setMetadata:C,unsetMetadata:O};var w=function(p){return x.get(p)};r.exports.getMetadata=w})})});
