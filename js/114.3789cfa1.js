"use strict";(self["webpackChunkvue_portfolio"]=self["webpackChunkvue_portfolio"]||[]).push([[114],{114:function(t,e,o){o.r(e),o.d(e,{default:function(){return eo}});o(8111),o(1701);var n=o(6768),i=o(144),r=o(4232),a=o(5870),l=o(6843),d=(o(4114),o(2489),o(7588),o(8237),o(7497)),s=o(3408),u=(o(7642),o(8004),o(3853),o(5876),o(2475),o(5024),o(1698),{_loadedStyleNames:new Set,getLoadedStyleNames:function(){return this._loadedStyleNames},isStyleNameLoaded:function(t){return this._loadedStyleNames.has(t)},setLoadedStyleName:function(t){this._loadedStyleNames.add(t)},deleteLoadedStyleName:function(t){this._loadedStyleNames["delete"](t)},clearLoadedStyleNames:function(){this._loadedStyleNames.clear()}}),c=o(1191);function p(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"pc",e=(0,n.Bi)();return"".concat(t).concat(e.replace("v-","").replaceAll("-","_"))}var b=c.A.extend({name:"common"});function v(t){return v="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},v(t)}function h(t){return x(t)||g(t)||y(t)||m()}function g(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}function f(t,e){return x(t)||k(t,e)||y(t,e)||m()}function m(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function y(t,e){if(t){if("string"==typeof t)return S(t,e);var o={}.toString.call(t).slice(8,-1);return"Object"===o&&t.constructor&&(o=t.constructor.name),"Map"===o||"Set"===o?Array.from(t):"Arguments"===o||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?S(t,e):void 0}}function S(t,e){(null==e||e>t.length)&&(e=t.length);for(var o=0,n=Array(e);o<e;o++)n[o]=t[o];return n}function k(t,e){var o=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=o){var n,i,r,a,l=[],d=!0,s=!1;try{if(r=(o=o.call(t)).next,0===e){if(Object(o)!==o)return;d=!1}else for(;!(d=(n=r.call(o)).done)&&(l.push(n.value),l.length!==e);d=!0);}catch(t){s=!0,i=t}finally{try{if(!d&&null!=o["return"]&&(a=o["return"](),Object(a)!==a))return}finally{if(s)throw i}}return l}}function x(t){if(Array.isArray(t))return t}function w(t,e){var o=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),o.push.apply(o,n)}return o}function $(t){for(var e=1;e<arguments.length;e++){var o=null!=arguments[e]?arguments[e]:{};e%2?w(Object(o),!0).forEach((function(e){P(t,e,o[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):w(Object(o)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(o,e))}))}return t}function P(t,e,o){return(e=_(e))in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function _(t){var e=C(t,"string");return"symbol"==v(e)?e:e+""}function C(t,e){if("object"!=v(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e);if("object"!=v(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}var O={name:"BaseComponent",props:{pt:{type:Object,default:void 0},ptOptions:{type:Object,default:void 0},unstyled:{type:Boolean,default:void 0},dt:{type:Object,default:void 0}},inject:{$parentInstance:{default:void 0}},watch:{isUnstyled:{immediate:!0,handler:function(t){d.Fs.off("theme:change",this._loadCoreStyles),t||(this._loadCoreStyles(),this._themeChangeListener(this._loadCoreStyles))}},dt:{immediate:!0,handler:function(t,e){var o=this;d.Fs.off("theme:change",this._themeScopedListener),t?(this._loadScopedThemeStyles(t),this._themeScopedListener=function(){return o._loadScopedThemeStyles(t)},this._themeChangeListener(this._themeScopedListener)):this._unloadScopedThemeStyles()}}},scopedStyleEl:void 0,rootEl:void 0,uid:void 0,$attrSelector:void 0,beforeCreate:function(){var t,e,o,n,i,r,a,l,d,s,u,c=null===(t=this.pt)||void 0===t?void 0:t["_usept"],b=c?null===(e=this.pt)||void 0===e||null===(e=e.originalValue)||void 0===e?void 0:e[this.$.type.name]:void 0,v=c?null===(o=this.pt)||void 0===o||null===(o=o.value)||void 0===o?void 0:o[this.$.type.name]:this.pt;null===(n=v||b)||void 0===n||null===(n=n.hooks)||void 0===n||null===(i=n["onBeforeCreate"])||void 0===i||i.call(n);var h=null===(r=this.$primevueConfig)||void 0===r||null===(r=r.pt)||void 0===r?void 0:r["_usept"],g=h?null===(a=this.$primevue)||void 0===a||null===(a=a.config)||void 0===a||null===(a=a.pt)||void 0===a?void 0:a.originalValue:void 0,f=h?null===(l=this.$primevue)||void 0===l||null===(l=l.config)||void 0===l||null===(l=l.pt)||void 0===l?void 0:l.value:null===(d=this.$primevue)||void 0===d||null===(d=d.config)||void 0===d?void 0:d.pt;null===(s=f||g)||void 0===s||null===(s=s[this.$.type.name])||void 0===s||null===(s=s.hooks)||void 0===s||null===(u=s["onBeforeCreate"])||void 0===u||u.call(s),this.$attrSelector=p(),this.uid=this.$attrs.id||this.$attrSelector.replace("pc","pv_id_")},created:function(){this._hook("onCreated")},beforeMount:function(){var t;this.rootEl=(0,s.kc)((0,s.vq)(this.$el)?this.$el:null===(t=this.$el)||void 0===t?void 0:t.parentElement,"[".concat(this.$attrSelector,"]")),this.rootEl&&(this.rootEl.$pc=$({name:this.$.type.name,attrSelector:this.$attrSelector},this.$params)),this._loadStyles(),this._hook("onBeforeMount")},mounted:function(){this._hook("onMounted")},beforeUpdate:function(){this._hook("onBeforeUpdate")},updated:function(){this._hook("onUpdated")},beforeUnmount:function(){this._hook("onBeforeUnmount")},unmounted:function(){this._removeThemeListeners(),this._unloadScopedThemeStyles(),this._hook("onUnmounted")},methods:{_hook:function(t){if(!this.$options.hostName){var e=this._usePT(this._getPT(this.pt,this.$.type.name),this._getOptionValue,"hooks.".concat(t)),o=this._useDefaultPT(this._getOptionValue,"hooks.".concat(t));null===e||void 0===e||e(),null===o||void 0===o||o()}},_mergeProps:function(t){for(var e=arguments.length,o=new Array(e>1?e-1:0),i=1;i<e;i++)o[i-1]=arguments[i];return(0,l.Tn)(t)?t.apply(void 0,o):n.v6.apply(void 0,o)},_load:function(){u.isStyleNameLoaded("base")||(c.A.loadCSS(this.$styleOptions),this._loadGlobalStyles(),u.setLoadedStyleName("base")),this._loadThemeStyles()},_loadStyles:function(){this._load(),this._themeChangeListener(this._load)},_loadCoreStyles:function(){var t,e;!u.isStyleNameLoaded(null===(t=this.$style)||void 0===t?void 0:t.name)&&null!==(e=this.$style)&&void 0!==e&&e.name&&(b.loadCSS(this.$styleOptions),this.$options.style&&this.$style.loadCSS(this.$styleOptions),u.setLoadedStyleName(this.$style.name))},_loadGlobalStyles:function(){var t=this._useGlobalPT(this._getOptionValue,"global.css",this.$params);(0,l.hj)(t)&&c.A.load(t,$({name:"global"},this.$styleOptions))},_loadThemeStyles:function(){var t,e;if(!this.isUnstyled&&"none"!==this.$theme){if(!d.Sx.isStyleNameLoaded("common")){var o,n,i=(null===(o=this.$style)||void 0===o||null===(n=o.getCommonTheme)||void 0===n?void 0:n.call(o))||{},r=i.primitive,a=i.semantic,l=i.global,s=i.style;c.A.load(null===r||void 0===r?void 0:r.css,$({name:"primitive-variables"},this.$styleOptions)),c.A.load(null===a||void 0===a?void 0:a.css,$({name:"semantic-variables"},this.$styleOptions)),c.A.load(null===l||void 0===l?void 0:l.css,$({name:"global-variables"},this.$styleOptions)),c.A.loadStyle($({name:"global-style"},this.$styleOptions),s),d.Sx.setLoadedStyleName("common")}if(!d.Sx.isStyleNameLoaded(null===(t=this.$style)||void 0===t?void 0:t.name)&&null!==(e=this.$style)&&void 0!==e&&e.name){var u,p,b,v,h=(null===(u=this.$style)||void 0===u||null===(p=u.getComponentTheme)||void 0===p?void 0:p.call(u))||{},g=h.css,f=h.style;null===(b=this.$style)||void 0===b||b.load(g,$({name:"".concat(this.$style.name,"-variables")},this.$styleOptions)),null===(v=this.$style)||void 0===v||v.loadStyle($({name:"".concat(this.$style.name,"-style")},this.$styleOptions),f),d.Sx.setLoadedStyleName(this.$style.name)}if(!d.Sx.isStyleNameLoaded("layer-order")){var m,y,S=null===(m=this.$style)||void 0===m||null===(y=m.getLayerOrderThemeCSS)||void 0===y?void 0:y.call(m);c.A.load(S,$({name:"layer-order",first:!0},this.$styleOptions)),d.Sx.setLoadedStyleName("layer-order")}}},_loadScopedThemeStyles:function(t){var e,o,n,i=(null===(e=this.$style)||void 0===e||null===(o=e.getPresetTheme)||void 0===o?void 0:o.call(e,t,"[".concat(this.$attrSelector,"]")))||{},r=i.css,a=null===(n=this.$style)||void 0===n?void 0:n.load(r,$({name:"".concat(this.$attrSelector,"-").concat(this.$style.name)},this.$styleOptions));this.scopedStyleEl=a.el},_unloadScopedThemeStyles:function(){var t;null===(t=this.scopedStyleEl)||void 0===t||null===(t=t.value)||void 0===t||t.remove()},_themeChangeListener:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:function(){};u.clearLoadedStyleNames(),d.Fs.on("theme:change",t)},_removeThemeListeners:function(){d.Fs.off("theme:change",this._loadCoreStyles),d.Fs.off("theme:change",this._load),d.Fs.off("theme:change",this._themeScopedListener)},_getHostInstance:function(t){return t?this.$options.hostName?t.$.type.name===this.$options.hostName?t:this._getHostInstance(t.$parentInstance):t.$parentInstance:void 0},_getPropValue:function(t){var e;return this[t]||(null===(e=this._getHostInstance(this))||void 0===e?void 0:e[t])},_getOptionValue:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return(0,l.fm)(t,e,o)},_getPTValue:function(){var t,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i=!(arguments.length>3&&void 0!==arguments[3])||arguments[3],r=/./g.test(o)&&!!n[o.split(".")[0]],a=this._getPropValue("ptOptions")||(null===(t=this.$primevueConfig)||void 0===t?void 0:t.ptOptions)||{},l=a.mergeSections,d=void 0===l||l,s=a.mergeProps,u=void 0!==s&&s,c=i?r?this._useGlobalPT(this._getPTClassValue,o,n):this._useDefaultPT(this._getPTClassValue,o,n):void 0,p=r?void 0:this._getPTSelf(e,this._getPTClassValue,o,$($({},n),{},{global:c||{}})),b=this._getPTDatasets(o);return d||!d&&p?u?this._mergeProps(u,c,p,b):$($($({},c),p),b):$($({},p),b)},_getPTSelf:function(){for(var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=arguments.length,o=new Array(e>1?e-1:0),i=1;i<e;i++)o[i-1]=arguments[i];return(0,n.v6)(this._usePT.apply(this,[this._getPT(t,this.$name)].concat(o)),this._usePT.apply(this,[this.$_attrsPT].concat(o)))},_getPTDatasets:function(){var t,e,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n="data-pc-",i="root"===o&&(0,l.hj)(null===(t=this.pt)||void 0===t?void 0:t["data-pc-section"]);return"transition"!==o&&$($({},"root"===o&&$($(P({},"".concat(n,"name"),(0,l.qd)(i?null===(e=this.pt)||void 0===e?void 0:e["data-pc-section"]:this.$.type.name)),i&&P({},"".concat(n,"extend"),(0,l.qd)(this.$.type.name))),{},P({},"".concat(this.$attrSelector),""))),{},P({},"".concat(n,"section"),(0,l.qd)(o)))},_getPTClassValue:function(){var t=this._getOptionValue.apply(this,arguments);return(0,l.Kg)(t)||(0,l.cy)(t)?{class:t}:t},_getPT:function(t){var e=this,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments.length>2?arguments[2]:void 0,i=function(t){var i,r=arguments.length>1&&void 0!==arguments[1]&&arguments[1],a=n?n(t):t,d=(0,l.qd)(o),s=(0,l.qd)(e.$name);return null!==(i=r?d!==s?null===a||void 0===a?void 0:a[d]:void 0:null===a||void 0===a?void 0:a[d])&&void 0!==i?i:a};return null!==t&&void 0!==t&&t.hasOwnProperty("_usept")?{_usept:t["_usept"],originalValue:i(t.originalValue),value:i(t.value)}:i(t,!0)},_usePT:function(t,e,o,n){var i=function(t){return e(t,o,n)};if(null!==t&&void 0!==t&&t.hasOwnProperty("_usept")){var r,a=t["_usept"]||(null===(r=this.$primevueConfig)||void 0===r?void 0:r.ptOptions)||{},d=a.mergeSections,s=void 0===d||d,u=a.mergeProps,c=void 0!==u&&u,p=i(t.originalValue),b=i(t.value);if(void 0===p&&void 0===b)return;return(0,l.Kg)(b)?b:(0,l.Kg)(p)?p:s||!s&&b?c?this._mergeProps(c,p,b):$($({},p),b):b}return i(t)},_useGlobalPT:function(t,e,o){return this._usePT(this.globalPT,t,e,o)},_useDefaultPT:function(t,e,o){return this._usePT(this.defaultPT,t,e,o)},ptm:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return this._getPTValue(this.pt,t,$($({},this.$params),e))},ptmi:function(){var t,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=(0,n.v6)(this.$_attrsWithoutPT,this.ptm(e,o));return(null===i||void 0===i?void 0:i.hasOwnProperty("id"))&&(null!==(t=i.id)&&void 0!==t||(i.id=this.$id)),i},ptmo:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return this._getPTValue(t,e,$({instance:this},o),!1)},cx:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return this.isUnstyled?void 0:this._getOptionValue(this.$style.classes,t,$($({},this.$params),e))},sx:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};if(e){var n=this._getOptionValue(this.$style.inlineStyles,t,$($({},this.$params),o)),i=this._getOptionValue(b.inlineStyles,t,$($({},this.$params),o));return[i,n]}}},computed:{globalPT:function(){var t,e=this;return this._getPT(null===(t=this.$primevueConfig)||void 0===t?void 0:t.pt,void 0,(function(t){return(0,l.hd)(t,{instance:e})}))},defaultPT:function(){var t,e=this;return this._getPT(null===(t=this.$primevueConfig)||void 0===t?void 0:t.pt,void 0,(function(t){return e._getOptionValue(t,e.$name,$({},e.$params))||(0,l.hd)(t,$({},e.$params))}))},isUnstyled:function(){var t;return void 0!==this.unstyled?this.unstyled:null===(t=this.$primevueConfig)||void 0===t?void 0:t.unstyled},$id:function(){return this.$attrs.id||this.uid},$inProps:function(){var t,e=Object.keys((null===(t=this.$.vnode)||void 0===t?void 0:t.props)||{});return Object.fromEntries(Object.entries(this.$props).filter((function(t){var o=f(t,1),n=o[0];return null===e||void 0===e?void 0:e.includes(n)})))},$theme:function(){var t;return null===(t=this.$primevueConfig)||void 0===t?void 0:t.theme},$style:function(){return $($({classes:void 0,inlineStyles:void 0,load:function(){},loadCSS:function(){},loadStyle:function(){}},(this._getHostInstance(this)||{}).$style),this.$options.style)},$styleOptions:function(){var t;return{nonce:null===(t=this.$primevueConfig)||void 0===t||null===(t=t.csp)||void 0===t?void 0:t.nonce}},$primevueConfig:function(){var t;return null===(t=this.$primevue)||void 0===t?void 0:t.config},$name:function(){return this.$options.hostName||this.$.type.name},$params:function(){var t=this._getHostInstance(this)||this.$parent;return{instance:this,props:this.$props,state:this.$data,attrs:this.$attrs,parent:{instance:t,props:null===t||void 0===t?void 0:t.$props,state:null===t||void 0===t?void 0:t.$data,attrs:null===t||void 0===t?void 0:t.$attrs}}},$_attrsPT:function(){return Object.entries(this.$attrs||{}).filter((function(t){var e=f(t,1),o=e[0];return null===o||void 0===o?void 0:o.startsWith("pt:")})).reduce((function(t,e){var o=f(e,2),n=o[0],i=o[1],r=n.split(":"),a=h(r),l=a.slice(1);return null===l||void 0===l||l.reduce((function(t,e,o,n){return!t[e]&&(t[e]=o===n.length-1?i:{}),t[e]}),t),t}),{})},$_attrsWithoutPT:function(){return Object.entries(this.$attrs||{}).filter((function(t){var e=f(t,1),o=e[0];return!(null!==o&&void 0!==o&&o.startsWith("pt:"))})).reduce((function(t,e){var o=f(e,2),n=o[0],i=o[1];return t[n]=i,t}),{})}}},A="\n.p-icon {\n    display: inline-block;\n    vertical-align: baseline;\n}\n\n.p-icon-spin {\n    -webkit-animation: p-icon-spin 2s infinite linear;\n    animation: p-icon-spin 2s infinite linear;\n}\n\n@-webkit-keyframes p-icon-spin {\n    0% {\n        -webkit-transform: rotate(0deg);\n        transform: rotate(0deg);\n    }\n    100% {\n        -webkit-transform: rotate(359deg);\n        transform: rotate(359deg);\n    }\n}\n\n@keyframes p-icon-spin {\n    0% {\n        -webkit-transform: rotate(0deg);\n        transform: rotate(0deg);\n    }\n    100% {\n        -webkit-transform: rotate(359deg);\n        transform: rotate(359deg);\n    }\n}\n",T=c.A.extend({name:"baseicon",css:A});function j(t){return j="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},j(t)}function L(t,e){var o=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),o.push.apply(o,n)}return o}function q(t){for(var e=1;e<arguments.length;e++){var o=null!=arguments[e]?arguments[e]:{};e%2?L(Object(o),!0).forEach((function(e){E(t,e,o[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):L(Object(o)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(o,e))}))}return t}function E(t,e,o){return(e=z(e))in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function z(t){var e=I(t,"string");return"symbol"==j(e)?e:e+""}function I(t,e){if("object"!=j(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e);if("object"!=j(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}var V={name:"BaseIcon",extends:O,props:{label:{type:String,default:void 0},spin:{type:Boolean,default:!1}},style:T,provide:function(){return{$pcIcon:this,$parentInstance:this}},methods:{pti:function(){var t=(0,l.Im)(this.label);return q(q({},!this.isUnstyled&&{class:["p-icon",{"p-icon-spin":this.spin}]}),{},{role:t?void 0:"img","aria-label":t?void 0:this.label,"aria-hidden":t})}}},D={name:"SpinnerIcon",extends:V};function N(t,e,o,i,r,a){return(0,n.uX)(),(0,n.CE)("svg",(0,n.v6)({width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg"},t.pti()),e[0]||(e[0]=[(0,n.Lk)("path",{d:"M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",fill:"currentColor"},null,-1)]),16)}D.render=N;var B=d.AH`
    .p-badge {
        display: inline-flex;
        border-radius: dt('badge.border.radius');
        align-items: center;
        justify-content: center;
        padding: dt('badge.padding');
        background: dt('badge.primary.background');
        color: dt('badge.primary.color');
        font-size: dt('badge.font.size');
        font-weight: dt('badge.font.weight');
        min-width: dt('badge.min.width');
        height: dt('badge.height');
    }

    .p-badge-dot {
        width: dt('badge.dot.size');
        min-width: dt('badge.dot.size');
        height: dt('badge.dot.size');
        border-radius: 50%;
        padding: 0;
    }

    .p-badge-circle {
        padding: 0;
        border-radius: 50%;
    }

    .p-badge-secondary {
        background: dt('badge.secondary.background');
        color: dt('badge.secondary.color');
    }

    .p-badge-success {
        background: dt('badge.success.background');
        color: dt('badge.success.color');
    }

    .p-badge-info {
        background: dt('badge.info.background');
        color: dt('badge.info.color');
    }

    .p-badge-warn {
        background: dt('badge.warn.background');
        color: dt('badge.warn.color');
    }

    .p-badge-danger {
        background: dt('badge.danger.background');
        color: dt('badge.danger.color');
    }

    .p-badge-contrast {
        background: dt('badge.contrast.background');
        color: dt('badge.contrast.color');
    }

    .p-badge-sm {
        font-size: dt('badge.sm.font.size');
        min-width: dt('badge.sm.min.width');
        height: dt('badge.sm.height');
    }

    .p-badge-lg {
        font-size: dt('badge.lg.font.size');
        min-width: dt('badge.lg.min.width');
        height: dt('badge.lg.height');
    }

    .p-badge-xl {
        font-size: dt('badge.xl.font.size');
        min-width: dt('badge.xl.min.width');
        height: dt('badge.xl.height');
    }
`,F={root:function(t){var e=t.props,o=t.instance;return["p-badge p-component",{"p-badge-circle":(0,l.hj)(e.value)&&1===String(e.value).length,"p-badge-dot":(0,l.Im)(e.value)&&!o.$slots["default"],"p-badge-sm":"small"===e.size,"p-badge-lg":"large"===e.size,"p-badge-xl":"xlarge"===e.size,"p-badge-info":"info"===e.severity,"p-badge-success":"success"===e.severity,"p-badge-warn":"warn"===e.severity,"p-badge-danger":"danger"===e.severity,"p-badge-secondary":"secondary"===e.severity,"p-badge-contrast":"contrast"===e.severity}]}},R=c.A.extend({name:"badge",style:B,classes:F}),U={name:"BaseBadge",extends:O,props:{value:{type:[String,Number],default:null},severity:{type:String,default:null},size:{type:String,default:null}},style:R,provide:function(){return{$pcBadge:this,$parentInstance:this}}};function K(t){return K="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},K(t)}function H(t,e,o){return(e=X(e))in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function X(t){var e=W(t,"string");return"symbol"==K(e)?e:e+""}function W(t,e){if("object"!=K(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e);if("object"!=K(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}var M={name:"Badge",extends:U,inheritAttrs:!1,computed:{dataP:function(){return(0,a.cn)(H(H({circle:null!=this.value&&1===String(this.value).length,empty:null==this.value&&!this.$slots["default"]},this.severity,this.severity),this.size,this.size))}}},G=["data-p"];function Q(t,e,o,i,a,l){return(0,n.uX)(),(0,n.CE)("span",(0,n.v6)({class:t.cx("root"),"data-p":l.dataP},t.ptmi("root")),[(0,n.RG)(t.$slots,"default",{},(function(){return[(0,n.eW)((0,r.v_)(t.value),1)]}))],16,G)}M.render=Q;o(116);var Y=o(5619),Z=o(9767);function J(t){return J="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},J(t)}function tt(t,e){return rt(t)||it(t,e)||ot(t,e)||et()}function et(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function ot(t,e){if(t){if("string"==typeof t)return nt(t,e);var o={}.toString.call(t).slice(8,-1);return"Object"===o&&t.constructor&&(o=t.constructor.name),"Map"===o||"Set"===o?Array.from(t):"Arguments"===o||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?nt(t,e):void 0}}function nt(t,e){(null==e||e>t.length)&&(e=t.length);for(var o=0,n=Array(e);o<e;o++)n[o]=t[o];return n}function it(t,e){var o=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=o){var n,i,r,a,l=[],d=!0,s=!1;try{if(r=(o=o.call(t)).next,0===e);else for(;!(d=(n=r.call(o)).done)&&(l.push(n.value),l.length!==e);d=!0);}catch(t){s=!0,i=t}finally{try{if(!d&&null!=o["return"]&&(a=o["return"](),Object(a)!==a))return}finally{if(s)throw i}}return l}}function rt(t){if(Array.isArray(t))return t}function at(t,e){var o=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),o.push.apply(o,n)}return o}function lt(t){for(var e=1;e<arguments.length;e++){var o=null!=arguments[e]?arguments[e]:{};e%2?at(Object(o),!0).forEach((function(e){dt(t,e,o[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):at(Object(o)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(o,e))}))}return t}function dt(t,e,o){return(e=st(e))in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function st(t){var e=ut(t,"string");return"symbol"==J(e)?e:e+""}function ut(t,e){if("object"!=J(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e);if("object"!=J(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}var ct={_getMeta:function(){return[(0,l.Gv)(arguments.length<=0?void 0:arguments[0])||arguments.length<=0?void 0:arguments[0],(0,l.hd)((0,l.Gv)(arguments.length<=0?void 0:arguments[0])?arguments.length<=0?void 0:arguments[0]:arguments.length<=1?void 0:arguments[1])]},_getConfig:function(t,e){var o,n,i;return null===(o=(null===t||void 0===t||null===(n=t.instance)||void 0===n?void 0:n.$primevue)||(null===e||void 0===e||null===(i=e.ctx)||void 0===i||null===(i=i.appContext)||void 0===i||null===(i=i.config)||void 0===i||null===(i=i.globalProperties)||void 0===i?void 0:i.$primevue))||void 0===o?void 0:o.config},_getOptionValue:l.fm,_getPTValue:function(){var t,e,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},a=!(arguments.length>4&&void 0!==arguments[4])||arguments[4],d=function(){var t=ct._getOptionValue.apply(ct,arguments);return(0,l.Kg)(t)||(0,l.cy)(t)?{class:t}:t},s=(null===(t=o.binding)||void 0===t||null===(t=t.value)||void 0===t?void 0:t.ptOptions)||(null===(e=o.$primevueConfig)||void 0===e?void 0:e.ptOptions)||{},u=s.mergeSections,c=void 0===u||u,p=s.mergeProps,b=void 0!==p&&p,v=a?ct._useDefaultPT(o,o.defaultPT(),d,i,r):void 0,h=ct._usePT(o,ct._getPT(n,o.$name),d,i,lt(lt({},r),{},{global:v||{}})),g=ct._getPTDatasets(o,i);return c||!c&&h?b?ct._mergeProps(o,b,v,h,g):lt(lt(lt({},v),h),g):lt(lt({},h),g)},_getPTDatasets:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",o="data-pc-";return lt(lt({},"root"===e&&dt({},"".concat(o,"name"),(0,l.qd)(t.$name))),{},dt({},"".concat(o,"section"),(0,l.qd)(e)))},_getPT:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",o=arguments.length>2?arguments[2]:void 0,n=function(t){var n,i=o?o(t):t,r=(0,l.qd)(e);return null!==(n=null===i||void 0===i?void 0:i[r])&&void 0!==n?n:i};return t&&Object.hasOwn(t,"_usept")?{_usept:t["_usept"],originalValue:n(t.originalValue),value:n(t.value)}:n(t)},_usePT:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=arguments.length>1?arguments[1]:void 0,o=arguments.length>2?arguments[2]:void 0,n=arguments.length>3?arguments[3]:void 0,i=arguments.length>4?arguments[4]:void 0,r=function(t){return o(t,n,i)};if(e&&Object.hasOwn(e,"_usept")){var a,d=e["_usept"]||(null===(a=t.$primevueConfig)||void 0===a?void 0:a.ptOptions)||{},s=d.mergeSections,u=void 0===s||s,c=d.mergeProps,p=void 0!==c&&c,b=r(e.originalValue),v=r(e.value);if(void 0===b&&void 0===v)return;return(0,l.Kg)(v)?v:(0,l.Kg)(b)?b:u||!u&&v?p?ct._mergeProps(t,p,b,v):lt(lt({},b),v):v}return r(e)},_useDefaultPT:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=arguments.length>2?arguments[2]:void 0,n=arguments.length>3?arguments[3]:void 0,i=arguments.length>4?arguments[4]:void 0;return ct._usePT(t,e,o,n,i)},_loadStyles:function(){var t,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments.length>1?arguments[1]:void 0,n=arguments.length>2?arguments[2]:void 0,i=ct._getConfig(o,n),r={nonce:null===i||void 0===i||null===(t=i.csp)||void 0===t?void 0:t.nonce};ct._loadCoreStyles(e,r),ct._loadThemeStyles(e,r),ct._loadScopedThemeStyles(e,r),ct._removeThemeListeners(e),e.$loadStyles=function(){return ct._loadThemeStyles(e,r)},ct._themeChangeListener(e.$loadStyles)},_loadCoreStyles:function(){var t,e,o,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=arguments.length>1?arguments[1]:void 0;!u.isStyleNameLoaded(null===(t=n.$style)||void 0===t?void 0:t.name)&&null!==(e=n.$style)&&void 0!==e&&e.name&&(c.A.loadCSS(i),null===(o=n.$style)||void 0===o||o.loadCSS(i),u.setLoadedStyleName(n.$style.name))},_loadThemeStyles:function(){var t,e,o,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=arguments.length>1?arguments[1]:void 0;if(!(null!==n&&void 0!==n&&n.isUnstyled()||"none"===(null===n||void 0===n||null===(t=n.theme)||void 0===t?void 0:t.call(n)))){if(!d.Sx.isStyleNameLoaded("common")){var r,a,l=(null===(r=n.$style)||void 0===r||null===(a=r.getCommonTheme)||void 0===a?void 0:a.call(r))||{},s=l.primitive,u=l.semantic,p=l.global,b=l.style;c.A.load(null===s||void 0===s?void 0:s.css,lt({name:"primitive-variables"},i)),c.A.load(null===u||void 0===u?void 0:u.css,lt({name:"semantic-variables"},i)),c.A.load(null===p||void 0===p?void 0:p.css,lt({name:"global-variables"},i)),c.A.loadStyle(lt({name:"global-style"},i),b),d.Sx.setLoadedStyleName("common")}if(!d.Sx.isStyleNameLoaded(null===(e=n.$style)||void 0===e?void 0:e.name)&&null!==(o=n.$style)&&void 0!==o&&o.name){var v,h,g,f,m=(null===(v=n.$style)||void 0===v||null===(h=v.getDirectiveTheme)||void 0===h?void 0:h.call(v))||{},y=m.css,S=m.style;null===(g=n.$style)||void 0===g||g.load(y,lt({name:"".concat(n.$style.name,"-variables")},i)),null===(f=n.$style)||void 0===f||f.loadStyle(lt({name:"".concat(n.$style.name,"-style")},i),S),d.Sx.setLoadedStyleName(n.$style.name)}if(!d.Sx.isStyleNameLoaded("layer-order")){var k,x,w=null===(k=n.$style)||void 0===k||null===(x=k.getLayerOrderThemeCSS)||void 0===x?void 0:x.call(k);c.A.load(w,lt({name:"layer-order",first:!0},i)),d.Sx.setLoadedStyleName("layer-order")}}},_loadScopedThemeStyles:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=arguments.length>1?arguments[1]:void 0,o=t.preset();if(o&&t.$attrSelector){var n,i,r,a=(null===(n=t.$style)||void 0===n||null===(i=n.getPresetTheme)||void 0===i?void 0:i.call(n,o,"[".concat(t.$attrSelector,"]")))||{},l=a.css,d=null===(r=t.$style)||void 0===r?void 0:r.load(l,lt({name:"".concat(t.$attrSelector,"-").concat(t.$style.name)},e));t.scopedStyleEl=d.el}},_themeChangeListener:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:function(){};u.clearLoadedStyleNames(),d.Fs.on("theme:change",t)},_removeThemeListeners:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};d.Fs.off("theme:change",t.$loadStyles),t.$loadStyles=void 0},_hook:function(t,e,o,n,i,r){var a,d,s="on".concat((0,l.EZ)(e)),u=ct._getConfig(n,i),c=null===o||void 0===o?void 0:o.$instance,p=ct._usePT(c,ct._getPT(null===n||void 0===n||null===(a=n.value)||void 0===a?void 0:a.pt,t),ct._getOptionValue,"hooks.".concat(s)),b=ct._useDefaultPT(c,null===u||void 0===u||null===(d=u.pt)||void 0===d||null===(d=d.directives)||void 0===d?void 0:d[t],ct._getOptionValue,"hooks.".concat(s)),v={el:o,binding:n,vnode:i,prevVnode:r};null===p||void 0===p||p(c,v),null===b||void 0===b||b(c,v)},_mergeProps:function(){for(var t=arguments.length>1?arguments[1]:void 0,e=arguments.length,o=new Array(e>2?e-2:0),i=2;i<e;i++)o[i-2]=arguments[i];return(0,l.Tn)(t)?t.apply(void 0,o):n.v6.apply(void 0,o)},_extend:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=function(o,n,i,r,a){var d,s,u,c;n._$instances=n._$instances||{};var p=ct._getConfig(i,r),b=n._$instances[t]||{},v=(0,l.Im)(b)?lt(lt({},e),null===e||void 0===e?void 0:e.methods):{};n._$instances[t]=lt(lt({},b),{},{$name:t,$host:n,$binding:i,$modifiers:null===i||void 0===i?void 0:i.modifiers,$value:null===i||void 0===i?void 0:i.value,$el:b["$el"]||n||void 0,$style:lt({classes:void 0,inlineStyles:void 0,load:function(){},loadCSS:function(){},loadStyle:function(){}},null===e||void 0===e?void 0:e.style),$primevueConfig:p,$attrSelector:null===(d=n.$pd)||void 0===d||null===(d=d[t])||void 0===d?void 0:d.attrSelector,defaultPT:function(){return ct._getPT(null===p||void 0===p?void 0:p.pt,void 0,(function(e){var o;return null===e||void 0===e||null===(o=e.directives)||void 0===o?void 0:o[t]}))},isUnstyled:function(){var e,o;return void 0!==(null===(e=n._$instances[t])||void 0===e||null===(e=e.$binding)||void 0===e||null===(e=e.value)||void 0===e?void 0:e.unstyled)?null===(o=n._$instances[t])||void 0===o||null===(o=o.$binding)||void 0===o||null===(o=o.value)||void 0===o?void 0:o.unstyled:null===p||void 0===p?void 0:p.unstyled},theme:function(){var e;return null===(e=n._$instances[t])||void 0===e||null===(e=e.$primevueConfig)||void 0===e?void 0:e.theme},preset:function(){var e;return null===(e=n._$instances[t])||void 0===e||null===(e=e.$binding)||void 0===e||null===(e=e.value)||void 0===e?void 0:e.dt},ptm:function(){var e,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return ct._getPTValue(n._$instances[t],null===(e=n._$instances[t])||void 0===e||null===(e=e.$binding)||void 0===e||null===(e=e.value)||void 0===e?void 0:e.pt,o,lt({},i))},ptmo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return ct._getPTValue(n._$instances[t],e,o,i,!1)},cx:function(){var e,o,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return null!==(e=n._$instances[t])&&void 0!==e&&e.isUnstyled()?void 0:ct._getOptionValue(null===(o=n._$instances[t])||void 0===o||null===(o=o.$style)||void 0===o?void 0:o.classes,i,lt({},r))},sx:function(){var e,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return i?ct._getOptionValue(null===(e=n._$instances[t])||void 0===e||null===(e=e.$style)||void 0===e?void 0:e.inlineStyles,o,lt({},r)):void 0}},v),n.$instance=n._$instances[t],null===(s=(u=n.$instance)[o])||void 0===s||s.call(u,n,i,r,a),n["$".concat(t)]=n.$instance,ct._hook(t,o,n,i,r,a),n.$pd||(n.$pd={}),n.$pd[t]=lt(lt({},null===(c=n.$pd)||void 0===c?void 0:c[t]),{},{name:t,instance:n._$instances[t]})},n=function(e){var o,n,i,r=e._$instances[t],a=null===r||void 0===r?void 0:r.watch,l=function(t){var e,o=t.newValue,n=t.oldValue;return null===a||void 0===a||null===(e=a["config"])||void 0===e?void 0:e.call(r,o,n)},d=function(t){var e,o=t.newValue,n=t.oldValue;return null===a||void 0===a||null===(e=a["config.ripple"])||void 0===e?void 0:e.call(r,o,n)};r.$watchersCallback={config:l,"config.ripple":d},null===a||void 0===a||null===(o=a["config"])||void 0===o||o.call(r,null===r||void 0===r?void 0:r.$primevueConfig),Z.A.on("config:change",l),null===a||void 0===a||null===(n=a["config.ripple"])||void 0===n||n.call(r,null===r||void 0===r||null===(i=r.$primevueConfig)||void 0===i?void 0:i.ripple),Z.A.on("config:ripple:change",d)},i=function(e){var o=e._$instances[t].$watchersCallback;o&&(Z.A.off("config:change",o.config),Z.A.off("config:ripple:change",o["config.ripple"]),e._$instances[t].$watchersCallback=void 0)};return{created:function(e,n,i,r){e.$pd||(e.$pd={}),e.$pd[t]={name:t,attrSelector:(0,Y.u)("pd")},o("created",e,n,i,r)},beforeMount:function(e,i,r,a){var l;ct._loadStyles(null===(l=e.$pd[t])||void 0===l?void 0:l.instance,i,r),o("beforeMount",e,i,r,a),n(e)},mounted:function(e,n,i,r){var a;ct._loadStyles(null===(a=e.$pd[t])||void 0===a?void 0:a.instance,n,i),o("mounted",e,n,i,r)},beforeUpdate:function(t,e,n,i){o("beforeUpdate",t,e,n,i)},updated:function(e,n,i,r){var a;ct._loadStyles(null===(a=e.$pd[t])||void 0===a?void 0:a.instance,n,i),o("updated",e,n,i,r)},beforeUnmount:function(e,n,r,a){var l;i(e),ct._removeThemeListeners(null===(l=e.$pd[t])||void 0===l?void 0:l.instance),o("beforeUnmount",e,n,r,a)},unmounted:function(e,n,i,r){var a;null===(a=e.$pd[t])||void 0===a||null===(a=a.instance)||void 0===a||null===(a=a.scopedStyleEl)||void 0===a||null===(a=a.value)||void 0===a||a.remove(),o("unmounted",e,n,i,r)}}},extend:function(){var t=ct._getMeta.apply(ct,arguments),e=tt(t,2),o=e[0],n=e[1];return lt({extend:function(){var t=ct._getMeta.apply(ct,arguments),e=tt(t,2),o=e[0],i=e[1];return ct.extend(o,lt(lt(lt({},n),null===n||void 0===n?void 0:n.methods),i))}},ct._extend(o,n))}},pt=d.AH`
    .p-ink {
        display: block;
        position: absolute;
        background: dt('ripple.background');
        border-radius: 100%;
        transform: scale(0);
        pointer-events: none;
    }

    .p-ink-active {
        animation: ripple 0.4s linear;
    }

    @keyframes ripple {
        100% {
            opacity: 0;
            transform: scale(2.5);
        }
    }
`,bt={root:"p-ink"},vt=c.A.extend({name:"ripple-directive",style:pt,classes:bt}),ht=ct.extend({style:vt});function gt(t){return gt="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},gt(t)}function ft(t){return kt(t)||St(t)||yt(t)||mt()}function mt(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function yt(t,e){if(t){if("string"==typeof t)return xt(t,e);var o={}.toString.call(t).slice(8,-1);return"Object"===o&&t.constructor&&(o=t.constructor.name),"Map"===o||"Set"===o?Array.from(t):"Arguments"===o||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?xt(t,e):void 0}}function St(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}function kt(t){if(Array.isArray(t))return xt(t)}function xt(t,e){(null==e||e>t.length)&&(e=t.length);for(var o=0,n=Array(e);o<e;o++)n[o]=t[o];return n}function wt(t,e,o){return(e=$t(e))in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function $t(t){var e=Pt(t,"string");return"symbol"==gt(e)?e:e+""}function Pt(t,e){if("object"!=gt(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e);if("object"!=gt(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}var _t=ht.extend("ripple",{watch:{"config.ripple":function(t){t?(this.createRipple(this.$host),this.bindEvents(this.$host),this.$host.setAttribute("data-pd-ripple",!0),this.$host.style["overflow"]="hidden",this.$host.style["position"]="relative"):(this.remove(this.$host),this.$host.removeAttribute("data-pd-ripple"))}},unmounted:function(t){this.remove(t)},timeout:void 0,methods:{bindEvents:function(t){t.addEventListener("mousedown",this.onMouseDown.bind(this))},unbindEvents:function(t){t.removeEventListener("mousedown",this.onMouseDown.bind(this))},createRipple:function(t){var e=this.getInk(t);e||(e=(0,s.n)("span",wt(wt({role:"presentation","aria-hidden":!0,"data-p-ink":!0,"data-p-ink-active":!1,class:!this.isUnstyled()&&this.cx("root"),onAnimationEnd:this.onAnimationEnd.bind(this)},this.$attrSelector,""),"p-bind",this.ptm("root"))),t.appendChild(e),this.$el=e)},remove:function(t){var e=this.getInk(t);e&&(this.$host.style["overflow"]="",this.$host.style["position"]="",this.unbindEvents(t),e.removeEventListener("animationend",this.onAnimationEnd),e.remove())},onMouseDown:function(t){var e=this,o=t.currentTarget,n=this.getInk(o);if(n&&"none"!==getComputedStyle(n,null).display){if(!this.isUnstyled()&&(0,s.vy)(n,"p-ink-active"),n.setAttribute("data-p-ink-active","false"),!(0,s.Oq)(n)&&!(0,s.RG)(n)){var i=Math.max((0,s.Ot)(o),(0,s.P$)(o));n.style.height=i+"px",n.style.width=i+"px"}var r=(0,s.A3)(o),a=t.pageX-r.left+document.body.scrollTop-(0,s.RG)(n)/2,l=t.pageY-r.top+document.body.scrollLeft-(0,s.Oq)(n)/2;n.style.top=l+"px",n.style.left=a+"px",!this.isUnstyled()&&(0,s.iQ)(n,"p-ink-active"),n.setAttribute("data-p-ink-active","true"),this.timeout=setTimeout((function(){n&&(!e.isUnstyled()&&(0,s.vy)(n,"p-ink-active"),n.setAttribute("data-p-ink-active","false"))}),401)}},onAnimationEnd:function(t){this.timeout&&clearTimeout(this.timeout),!this.isUnstyled()&&(0,s.vy)(t.currentTarget,"p-ink-active"),t.currentTarget.setAttribute("data-p-ink-active","false")},getInk:function(t){return t&&t.children?ft(t.children).find((function(t){return"ripple"===(0,s.D$)(t,"data-pc-name")})):void 0}}}),Ct=d.AH`
    .p-button {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        color: dt('button.primary.color');
        background: dt('button.primary.background');
        border: 1px solid dt('button.primary.border.color');
        padding: dt('button.padding.y') dt('button.padding.x');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('button.transition.duration'),
            color dt('button.transition.duration'),
            border-color dt('button.transition.duration'),
            outline-color dt('button.transition.duration'),
            box-shadow dt('button.transition.duration');
        border-radius: dt('button.border.radius');
        outline-color: transparent;
        gap: dt('button.gap');
    }

    .p-button:disabled {
        cursor: default;
    }

    .p-button-icon-right {
        order: 1;
    }

    .p-button-icon-right:dir(rtl) {
        order: -1;
    }

    .p-button:not(.p-button-vertical) .p-button-icon:not(.p-button-icon-right):dir(rtl) {
        order: 1;
    }

    .p-button-icon-bottom {
        order: 2;
    }

    .p-button-icon-only {
        width: dt('button.icon.only.width');
        padding-inline-start: 0;
        padding-inline-end: 0;
        gap: 0;
    }

    .p-button-icon-only.p-button-rounded {
        border-radius: 50%;
        height: dt('button.icon.only.width');
    }

    .p-button-icon-only .p-button-label {
        visibility: hidden;
        width: 0;
    }

    .p-button-sm {
        font-size: dt('button.sm.font.size');
        padding: dt('button.sm.padding.y') dt('button.sm.padding.x');
    }

    .p-button-sm .p-button-icon {
        font-size: dt('button.sm.font.size');
    }

    .p-button-sm.p-button-icon-only {
        width: dt('button.sm.icon.only.width');
    }

    .p-button-sm.p-button-icon-only.p-button-rounded {
        height: dt('button.sm.icon.only.width');
    }

    .p-button-lg {
        font-size: dt('button.lg.font.size');
        padding: dt('button.lg.padding.y') dt('button.lg.padding.x');
    }

    .p-button-lg .p-button-icon {
        font-size: dt('button.lg.font.size');
    }

    .p-button-lg.p-button-icon-only {
        width: dt('button.lg.icon.only.width');
    }

    .p-button-lg.p-button-icon-only.p-button-rounded {
        height: dt('button.lg.icon.only.width');
    }

    .p-button-vertical {
        flex-direction: column;
    }

    .p-button-label {
        font-weight: dt('button.label.font.weight');
    }

    .p-button-fluid {
        width: 100%;
    }

    .p-button-fluid.p-button-icon-only {
        width: dt('button.icon.only.width');
    }

    .p-button:not(:disabled):hover {
        background: dt('button.primary.hover.background');
        border: 1px solid dt('button.primary.hover.border.color');
        color: dt('button.primary.hover.color');
    }

    .p-button:not(:disabled):active {
        background: dt('button.primary.active.background');
        border: 1px solid dt('button.primary.active.border.color');
        color: dt('button.primary.active.color');
    }

    .p-button:focus-visible {
        box-shadow: dt('button.primary.focus.ring.shadow');
        outline: dt('button.focus.ring.width') dt('button.focus.ring.style') dt('button.primary.focus.ring.color');
        outline-offset: dt('button.focus.ring.offset');
    }

    .p-button .p-badge {
        min-width: dt('button.badge.size');
        height: dt('button.badge.size');
        line-height: dt('button.badge.size');
    }

    .p-button-raised {
        box-shadow: dt('button.raised.shadow');
    }

    .p-button-rounded {
        border-radius: dt('button.rounded.border.radius');
    }

    .p-button-secondary {
        background: dt('button.secondary.background');
        border: 1px solid dt('button.secondary.border.color');
        color: dt('button.secondary.color');
    }

    .p-button-secondary:not(:disabled):hover {
        background: dt('button.secondary.hover.background');
        border: 1px solid dt('button.secondary.hover.border.color');
        color: dt('button.secondary.hover.color');
    }

    .p-button-secondary:not(:disabled):active {
        background: dt('button.secondary.active.background');
        border: 1px solid dt('button.secondary.active.border.color');
        color: dt('button.secondary.active.color');
    }

    .p-button-secondary:focus-visible {
        outline-color: dt('button.secondary.focus.ring.color');
        box-shadow: dt('button.secondary.focus.ring.shadow');
    }

    .p-button-success {
        background: dt('button.success.background');
        border: 1px solid dt('button.success.border.color');
        color: dt('button.success.color');
    }

    .p-button-success:not(:disabled):hover {
        background: dt('button.success.hover.background');
        border: 1px solid dt('button.success.hover.border.color');
        color: dt('button.success.hover.color');
    }

    .p-button-success:not(:disabled):active {
        background: dt('button.success.active.background');
        border: 1px solid dt('button.success.active.border.color');
        color: dt('button.success.active.color');
    }

    .p-button-success:focus-visible {
        outline-color: dt('button.success.focus.ring.color');
        box-shadow: dt('button.success.focus.ring.shadow');
    }

    .p-button-info {
        background: dt('button.info.background');
        border: 1px solid dt('button.info.border.color');
        color: dt('button.info.color');
    }

    .p-button-info:not(:disabled):hover {
        background: dt('button.info.hover.background');
        border: 1px solid dt('button.info.hover.border.color');
        color: dt('button.info.hover.color');
    }

    .p-button-info:not(:disabled):active {
        background: dt('button.info.active.background');
        border: 1px solid dt('button.info.active.border.color');
        color: dt('button.info.active.color');
    }

    .p-button-info:focus-visible {
        outline-color: dt('button.info.focus.ring.color');
        box-shadow: dt('button.info.focus.ring.shadow');
    }

    .p-button-warn {
        background: dt('button.warn.background');
        border: 1px solid dt('button.warn.border.color');
        color: dt('button.warn.color');
    }

    .p-button-warn:not(:disabled):hover {
        background: dt('button.warn.hover.background');
        border: 1px solid dt('button.warn.hover.border.color');
        color: dt('button.warn.hover.color');
    }

    .p-button-warn:not(:disabled):active {
        background: dt('button.warn.active.background');
        border: 1px solid dt('button.warn.active.border.color');
        color: dt('button.warn.active.color');
    }

    .p-button-warn:focus-visible {
        outline-color: dt('button.warn.focus.ring.color');
        box-shadow: dt('button.warn.focus.ring.shadow');
    }

    .p-button-help {
        background: dt('button.help.background');
        border: 1px solid dt('button.help.border.color');
        color: dt('button.help.color');
    }

    .p-button-help:not(:disabled):hover {
        background: dt('button.help.hover.background');
        border: 1px solid dt('button.help.hover.border.color');
        color: dt('button.help.hover.color');
    }

    .p-button-help:not(:disabled):active {
        background: dt('button.help.active.background');
        border: 1px solid dt('button.help.active.border.color');
        color: dt('button.help.active.color');
    }

    .p-button-help:focus-visible {
        outline-color: dt('button.help.focus.ring.color');
        box-shadow: dt('button.help.focus.ring.shadow');
    }

    .p-button-danger {
        background: dt('button.danger.background');
        border: 1px solid dt('button.danger.border.color');
        color: dt('button.danger.color');
    }

    .p-button-danger:not(:disabled):hover {
        background: dt('button.danger.hover.background');
        border: 1px solid dt('button.danger.hover.border.color');
        color: dt('button.danger.hover.color');
    }

    .p-button-danger:not(:disabled):active {
        background: dt('button.danger.active.background');
        border: 1px solid dt('button.danger.active.border.color');
        color: dt('button.danger.active.color');
    }

    .p-button-danger:focus-visible {
        outline-color: dt('button.danger.focus.ring.color');
        box-shadow: dt('button.danger.focus.ring.shadow');
    }

    .p-button-contrast {
        background: dt('button.contrast.background');
        border: 1px solid dt('button.contrast.border.color');
        color: dt('button.contrast.color');
    }

    .p-button-contrast:not(:disabled):hover {
        background: dt('button.contrast.hover.background');
        border: 1px solid dt('button.contrast.hover.border.color');
        color: dt('button.contrast.hover.color');
    }

    .p-button-contrast:not(:disabled):active {
        background: dt('button.contrast.active.background');
        border: 1px solid dt('button.contrast.active.border.color');
        color: dt('button.contrast.active.color');
    }

    .p-button-contrast:focus-visible {
        outline-color: dt('button.contrast.focus.ring.color');
        box-shadow: dt('button.contrast.focus.ring.shadow');
    }

    .p-button-outlined {
        background: transparent;
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):hover {
        background: dt('button.outlined.primary.hover.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):active {
        background: dt('button.outlined.primary.active.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined.p-button-secondary {
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):hover {
        background: dt('button.outlined.secondary.hover.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):active {
        background: dt('button.outlined.secondary.active.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-success {
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):hover {
        background: dt('button.outlined.success.hover.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):active {
        background: dt('button.outlined.success.active.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-info {
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):hover {
        background: dt('button.outlined.info.hover.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):active {
        background: dt('button.outlined.info.active.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-warn {
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):hover {
        background: dt('button.outlined.warn.hover.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):active {
        background: dt('button.outlined.warn.active.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-help {
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):hover {
        background: dt('button.outlined.help.hover.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):active {
        background: dt('button.outlined.help.active.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-danger {
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):hover {
        background: dt('button.outlined.danger.hover.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):active {
        background: dt('button.outlined.danger.active.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-contrast {
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):hover {
        background: dt('button.outlined.contrast.hover.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):active {
        background: dt('button.outlined.contrast.active.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-plain {
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):hover {
        background: dt('button.outlined.plain.hover.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):active {
        background: dt('button.outlined.plain.active.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-text {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):hover {
        background: dt('button.text.primary.hover.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):active {
        background: dt('button.text.primary.active.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text.p-button-secondary {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):hover {
        background: dt('button.text.secondary.hover.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):active {
        background: dt('button.text.secondary.active.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-success {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):hover {
        background: dt('button.text.success.hover.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):active {
        background: dt('button.text.success.active.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-info {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):hover {
        background: dt('button.text.info.hover.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):active {
        background: dt('button.text.info.active.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-warn {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):hover {
        background: dt('button.text.warn.hover.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):active {
        background: dt('button.text.warn.active.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-help {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):hover {
        background: dt('button.text.help.hover.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):active {
        background: dt('button.text.help.active.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-danger {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):hover {
        background: dt('button.text.danger.hover.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):active {
        background: dt('button.text.danger.active.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-contrast {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):hover {
        background: dt('button.text.contrast.hover.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):active {
        background: dt('button.text.contrast.active.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-plain {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):hover {
        background: dt('button.text.plain.hover.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):active {
        background: dt('button.text.plain.active.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-link {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.color');
    }

    .p-button-link:not(:disabled):hover {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.hover.color');
    }

    .p-button-link:not(:disabled):hover .p-button-label {
        text-decoration: underline;
    }

    .p-button-link:not(:disabled):active {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.active.color');
    }
`;function Ot(t){return Ot="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Ot(t)}function At(t,e,o){return(e=Tt(e))in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function Tt(t){var e=jt(t,"string");return"symbol"==Ot(e)?e:e+""}function jt(t,e){if("object"!=Ot(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e);if("object"!=Ot(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}var Lt={root:function(t){var e=t.instance,o=t.props;return["p-button p-component",At(At(At(At(At(At(At(At(At({"p-button-icon-only":e.hasIcon&&!o.label&&!o.badge,"p-button-vertical":("top"===o.iconPos||"bottom"===o.iconPos)&&o.label,"p-button-loading":o.loading,"p-button-link":o.link||"link"===o.variant},"p-button-".concat(o.severity),o.severity),"p-button-raised",o.raised),"p-button-rounded",o.rounded),"p-button-text",o.text||"text"===o.variant),"p-button-outlined",o.outlined||"outlined"===o.variant),"p-button-sm","small"===o.size),"p-button-lg","large"===o.size),"p-button-plain",o.plain),"p-button-fluid",e.hasFluid)]},loadingIcon:"p-button-loading-icon",icon:function(t){var e=t.props;return["p-button-icon",At({},"p-button-icon-".concat(e.iconPos),e.label)]},label:"p-button-label"},qt=c.A.extend({name:"button",style:Ct,classes:Lt}),Et={name:"BaseButton",extends:O,props:{label:{type:String,default:null},icon:{type:String,default:null},iconPos:{type:String,default:"left"},iconClass:{type:[String,Object],default:null},badge:{type:String,default:null},badgeClass:{type:[String,Object],default:null},badgeSeverity:{type:String,default:"secondary"},loading:{type:Boolean,default:!1},loadingIcon:{type:String,default:void 0},as:{type:[String,Object],default:"BUTTON"},asChild:{type:Boolean,default:!1},link:{type:Boolean,default:!1},severity:{type:String,default:null},raised:{type:Boolean,default:!1},rounded:{type:Boolean,default:!1},text:{type:Boolean,default:!1},outlined:{type:Boolean,default:!1},size:{type:String,default:null},variant:{type:String,default:null},plain:{type:Boolean,default:!1},fluid:{type:Boolean,default:null}},style:qt,provide:function(){return{$pcButton:this,$parentInstance:this}}};function zt(t){return zt="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},zt(t)}function It(t,e,o){return(e=Vt(e))in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function Vt(t){var e=Dt(t,"string");return"symbol"==zt(e)?e:e+""}function Dt(t,e){if("object"!=zt(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e);if("object"!=zt(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}var Nt={name:"Button",extends:Et,inheritAttrs:!1,inject:{$pcFluid:{default:null}},methods:{getPTOptions:function(t){var e="root"===t?this.ptmi:this.ptm;return e(t,{context:{disabled:this.disabled}})}},computed:{disabled:function(){return this.$attrs.disabled||""===this.$attrs.disabled||this.loading},defaultAriaLabel:function(){return this.label?this.label+(this.badge?" "+this.badge:""):this.$attrs.ariaLabel},hasIcon:function(){return this.icon||this.$slots.icon},attrs:function(){return(0,n.v6)(this.asAttrs,this.a11yAttrs,this.getPTOptions("root"))},asAttrs:function(){return"BUTTON"===this.as?{type:"button",disabled:this.disabled}:void 0},a11yAttrs:function(){return{"aria-label":this.defaultAriaLabel,"data-pc-name":"button","data-p-disabled":this.disabled,"data-p-severity":this.severity}},hasFluid:function(){return(0,l.Im)(this.fluid)?!!this.$pcFluid:this.fluid},dataP:function(){return(0,a.cn)(It(It(It(It(It(It(It(It(It(It({},this.size,this.size),"icon-only",this.hasIcon&&!this.label&&!this.badge),"loading",this.loading),"fluid",this.hasFluid),"rounded",this.rounded),"raised",this.raised),"outlined",this.outlined||"outlined"===this.variant),"text",this.text||"text"===this.variant),"link",this.link||"link"===this.variant),"vertical",("top"===this.iconPos||"bottom"===this.iconPos)&&this.label))},dataIconP:function(){return(0,a.cn)(It(It({},this.iconPos,this.iconPos),this.size,this.size))},dataLabelP:function(){return(0,a.cn)(It(It({},this.size,this.size),"icon-only",this.hasIcon&&!this.label&&!this.badge))}},components:{SpinnerIcon:D,Badge:M},directives:{ripple:_t}},Bt=["data-p"],Ft=["data-p"];function Rt(t,e,o,i,a,l){var d=(0,n.g2)("SpinnerIcon"),s=(0,n.g2)("Badge"),u=(0,n.gN)("ripple");return t.asChild?(0,n.RG)(t.$slots,"default",{key:1,class:(0,r.C4)(t.cx("root")),a11yAttrs:l.a11yAttrs}):(0,n.bo)(((0,n.uX)(),(0,n.Wv)((0,n.$y)(t.as),(0,n.v6)({key:0,class:t.cx("root"),"data-p":l.dataP},l.attrs),{default:(0,n.k6)((function(){return[(0,n.RG)(t.$slots,"default",{},(function(){return[t.loading?(0,n.RG)(t.$slots,"loadingicon",(0,n.v6)({key:0,class:[t.cx("loadingIcon"),t.cx("icon")]},t.ptm("loadingIcon")),(function(){return[t.loadingIcon?((0,n.uX)(),(0,n.CE)("span",(0,n.v6)({key:0,class:[t.cx("loadingIcon"),t.cx("icon"),t.loadingIcon]},t.ptm("loadingIcon")),null,16)):((0,n.uX)(),(0,n.Wv)(d,(0,n.v6)({key:1,class:[t.cx("loadingIcon"),t.cx("icon")],spin:""},t.ptm("loadingIcon")),null,16,["class"]))]})):(0,n.RG)(t.$slots,"icon",(0,n.v6)({key:1,class:[t.cx("icon")]},t.ptm("icon")),(function(){return[t.icon?((0,n.uX)(),(0,n.CE)("span",(0,n.v6)({key:0,class:[t.cx("icon"),t.icon,t.iconClass],"data-p":l.dataIconP},t.ptm("icon")),null,16,Bt)):(0,n.Q3)("",!0)]})),(0,n.Lk)("span",(0,n.v6)({class:t.cx("label")},t.ptm("label"),{"data-p":l.dataLabelP}),(0,r.v_)(t.label||" "),17,Ft),t.badge?((0,n.uX)(),(0,n.Wv)(s,{key:2,value:t.badge,class:(0,r.C4)(t.badgeClass),severity:t.badgeSeverity,unstyled:t.unstyled,pt:t.ptm("pcBadge")},null,8,["value","class","severity","unstyled","pt"])):(0,n.Q3)("",!0)]}))]})),_:3},16,["class","data-p"])),[[u]])}Nt.render=Rt;var Ut={name:"BaseEditableHolder",extends:O,emits:["update:modelValue","value-change"],props:{modelValue:{type:null,default:void 0},defaultValue:{type:null,default:void 0},name:{type:String,default:void 0},invalid:{type:Boolean,default:void 0},disabled:{type:Boolean,default:!1},formControl:{type:Object,default:void 0}},inject:{$parentInstance:{default:void 0},$pcForm:{default:void 0},$pcFormField:{default:void 0}},data:function(){return{d_value:void 0!==this.defaultValue?this.defaultValue:this.modelValue}},watch:{modelValue:function(t){this.d_value=t},defaultValue:function(t){this.d_value=t},$formName:{immediate:!0,handler:function(t){var e,o;this.formField=(null===(e=this.$pcForm)||void 0===e||null===(o=e.register)||void 0===o?void 0:o.call(e,t,this.$formControl))||{}}},$formControl:{immediate:!0,handler:function(t){var e,o;this.formField=(null===(e=this.$pcForm)||void 0===e||null===(o=e.register)||void 0===o?void 0:o.call(e,this.$formName,t))||{}}},$formDefaultValue:{immediate:!0,handler:function(t){this.d_value!==t&&(this.d_value=t)}},$formValue:{immediate:!1,handler:function(t){var e;null!==(e=this.$pcForm)&&void 0!==e&&e.getFieldState(this.$formName)&&t!==this.d_value&&(this.d_value=t)}}},formField:{},methods:{writeValue:function(t,e){var o,n;this.controlled&&(this.d_value=t,this.$emit("update:modelValue",t)),this.$emit("value-change",t),null===(o=(n=this.formField).onChange)||void 0===o||o.call(n,{originalEvent:e,value:t})},findNonEmpty:function(){for(var t=arguments.length,e=new Array(t),o=0;o<t;o++)e[o]=arguments[o];return e.find(a.hj)}},computed:{$filled:function(){return(0,a.hj)(this.d_value)},$invalid:function(){var t,e;return!this.$formNovalidate&&this.findNonEmpty(this.invalid,null===(t=this.$pcFormField)||void 0===t||null===(t=t.$field)||void 0===t?void 0:t.invalid,null===(e=this.$pcForm)||void 0===e||null===(e=e.getFieldState(this.$formName))||void 0===e?void 0:e.invalid)},$formName:function(){var t;return this.$formNovalidate?void 0:this.name||(null===(t=this.$formControl)||void 0===t?void 0:t.name)},$formControl:function(){var t;return this.formControl||(null===(t=this.$pcFormField)||void 0===t?void 0:t.formControl)},$formNovalidate:function(){var t;return null===(t=this.$formControl)||void 0===t?void 0:t.novalidate},$formDefaultValue:function(){var t,e;return this.findNonEmpty(this.d_value,null===(t=this.$pcFormField)||void 0===t?void 0:t.initialValue,null===(e=this.$pcForm)||void 0===e||null===(e=e.initialValues)||void 0===e?void 0:e[this.$formName])},$formValue:function(){var t,e;return this.findNonEmpty(null===(t=this.$pcFormField)||void 0===t||null===(t=t.$field)||void 0===t?void 0:t.value,null===(e=this.$pcForm)||void 0===e||null===(e=e.getFieldState(this.$formName))||void 0===e?void 0:e.value)},controlled:function(){return this.$inProps.hasOwnProperty("modelValue")||!this.$inProps.hasOwnProperty("modelValue")&&!this.$inProps.hasOwnProperty("defaultValue")},filled:function(){return this.$filled}}},Kt=d.AH`
    .p-togglebutton {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        overflow: hidden;
        position: relative;
        color: dt('togglebutton.color');
        background: dt('togglebutton.background');
        border: 1px solid dt('togglebutton.border.color');
        padding: dt('togglebutton.padding');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('togglebutton.transition.duration'),
            color dt('togglebutton.transition.duration'),
            border-color dt('togglebutton.transition.duration'),
            outline-color dt('togglebutton.transition.duration'),
            box-shadow dt('togglebutton.transition.duration');
        border-radius: dt('togglebutton.border.radius');
        outline-color: transparent;
        font-weight: dt('togglebutton.font.weight');
    }

    .p-togglebutton-content {
        display: inline-flex;
        flex: 1 1 auto;
        align-items: center;
        justify-content: center;
        gap: dt('togglebutton.gap');
        padding: dt('togglebutton.content.padding');
        background: transparent;
        border-radius: dt('togglebutton.content.border.radius');
        transition:
            background dt('togglebutton.transition.duration'),
            color dt('togglebutton.transition.duration'),
            border-color dt('togglebutton.transition.duration'),
            outline-color dt('togglebutton.transition.duration'),
            box-shadow dt('togglebutton.transition.duration');
    }

    .p-togglebutton:not(:disabled):not(.p-togglebutton-checked):hover {
        background: dt('togglebutton.hover.background');
        color: dt('togglebutton.hover.color');
    }

    .p-togglebutton.p-togglebutton-checked {
        background: dt('togglebutton.checked.background');
        border-color: dt('togglebutton.checked.border.color');
        color: dt('togglebutton.checked.color');
    }

    .p-togglebutton-checked .p-togglebutton-content {
        background: dt('togglebutton.content.checked.background');
        box-shadow: dt('togglebutton.content.checked.shadow');
    }

    .p-togglebutton:focus-visible {
        box-shadow: dt('togglebutton.focus.ring.shadow');
        outline: dt('togglebutton.focus.ring.width') dt('togglebutton.focus.ring.style') dt('togglebutton.focus.ring.color');
        outline-offset: dt('togglebutton.focus.ring.offset');
    }

    .p-togglebutton.p-invalid {
        border-color: dt('togglebutton.invalid.border.color');
    }

    .p-togglebutton:disabled {
        opacity: 1;
        cursor: default;
        background: dt('togglebutton.disabled.background');
        border-color: dt('togglebutton.disabled.border.color');
        color: dt('togglebutton.disabled.color');
    }

    .p-togglebutton-label,
    .p-togglebutton-icon {
        position: relative;
        transition: none;
    }

    .p-togglebutton-icon {
        color: dt('togglebutton.icon.color');
    }

    .p-togglebutton:not(:disabled):not(.p-togglebutton-checked):hover .p-togglebutton-icon {
        color: dt('togglebutton.icon.hover.color');
    }

    .p-togglebutton.p-togglebutton-checked .p-togglebutton-icon {
        color: dt('togglebutton.icon.checked.color');
    }

    .p-togglebutton:disabled .p-togglebutton-icon {
        color: dt('togglebutton.icon.disabled.color');
    }

    .p-togglebutton-sm {
        padding: dt('togglebutton.sm.padding');
        font-size: dt('togglebutton.sm.font.size');
    }

    .p-togglebutton-sm .p-togglebutton-content {
        padding: dt('togglebutton.content.sm.padding');
    }

    .p-togglebutton-lg {
        padding: dt('togglebutton.lg.padding');
        font-size: dt('togglebutton.lg.font.size');
    }

    .p-togglebutton-lg .p-togglebutton-content {
        padding: dt('togglebutton.content.lg.padding');
    }
`,Ht={root:function(t){var e=t.instance,o=t.props;return["p-togglebutton p-component",{"p-togglebutton-checked":e.active,"p-invalid":e.$invalid,"p-togglebutton-sm p-inputfield-sm":"small"===o.size,"p-togglebutton-lg p-inputfield-lg":"large"===o.size}]},content:"p-togglebutton-content",icon:"p-togglebutton-icon",label:"p-togglebutton-label"},Xt=c.A.extend({name:"togglebutton",style:Kt,classes:Ht}),Wt={name:"BaseToggleButton",extends:Ut,props:{onIcon:String,offIcon:String,onLabel:{type:String,default:"Yes"},offLabel:{type:String,default:"No"},iconPos:{type:String,default:"left"},readonly:{type:Boolean,default:!1},tabindex:{type:Number,default:null},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null},size:{type:String,default:null}},style:Xt,provide:function(){return{$pcToggleButton:this,$parentInstance:this}}};function Mt(t){return Mt="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Mt(t)}function Gt(t,e,o){return(e=Qt(e))in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function Qt(t){var e=Yt(t,"string");return"symbol"==Mt(e)?e:e+""}function Yt(t,e){if("object"!=Mt(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e);if("object"!=Mt(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}var Zt={name:"ToggleButton",extends:Wt,inheritAttrs:!1,emits:["change"],methods:{getPTOptions:function(t){var e="root"===t?this.ptmi:this.ptm;return e(t,{context:{active:this.active,disabled:this.disabled}})},onChange:function(t){this.disabled||this.readonly||(this.writeValue(!this.d_value,t),this.$emit("change",t))},onBlur:function(t){var e,o;null===(e=(o=this.formField).onBlur)||void 0===e||e.call(o,t)}},computed:{active:function(){return!0===this.d_value},hasLabel:function(){return(0,l.hj)(this.onLabel)&&(0,l.hj)(this.offLabel)},label:function(){return this.hasLabel?this.d_value?this.onLabel:this.offLabel:" "},dataP:function(){return(0,a.cn)(Gt({checked:this.active,invalid:this.$invalid},this.size,this.size))}},directives:{ripple:_t}},Jt=["tabindex","disabled","aria-pressed","aria-label","aria-labelledby","data-p-checked","data-p-disabled","data-p"],te=["data-p"];function ee(t,e,o,i,a,l){var d=(0,n.gN)("ripple");return(0,n.bo)(((0,n.uX)(),(0,n.CE)("button",(0,n.v6)({type:"button",class:t.cx("root"),tabindex:t.tabindex,disabled:t.disabled,"aria-pressed":t.d_value,onClick:e[0]||(e[0]=function(){return l.onChange&&l.onChange.apply(l,arguments)}),onBlur:e[1]||(e[1]=function(){return l.onBlur&&l.onBlur.apply(l,arguments)})},l.getPTOptions("root"),{"aria-label":t.ariaLabel,"aria-labelledby":t.ariaLabelledby,"data-p-checked":l.active,"data-p-disabled":t.disabled,"data-p":l.dataP}),[(0,n.Lk)("span",(0,n.v6)({class:t.cx("content")},l.getPTOptions("content"),{"data-p":l.dataP}),[(0,n.RG)(t.$slots,"default",{},(function(){return[(0,n.RG)(t.$slots,"icon",{value:t.d_value,class:(0,r.C4)(t.cx("icon"))},(function(){return[t.onIcon||t.offIcon?((0,n.uX)(),(0,n.CE)("span",(0,n.v6)({key:0,class:[t.cx("icon"),t.d_value?t.onIcon:t.offIcon]},l.getPTOptions("icon")),null,16)):(0,n.Q3)("",!0)]})),(0,n.Lk)("span",(0,n.v6)({class:t.cx("label")},l.getPTOptions("label")),(0,r.v_)(l.label),17)]}))],16,te)],16,Jt)),[[d]])}Zt.render=ee;var oe=d.AH`
    .p-selectbutton {
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        outline-color: transparent;
        border-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton .p-togglebutton {
        border-radius: 0;
        border-width: 1px 1px 1px 0;
    }

    .p-selectbutton .p-togglebutton:focus-visible {
        position: relative;
        z-index: 1;
    }

    .p-selectbutton .p-togglebutton:first-child {
        border-inline-start-width: 1px;
        border-start-start-radius: dt('selectbutton.border.radius');
        border-end-start-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton .p-togglebutton:last-child {
        border-start-end-radius: dt('selectbutton.border.radius');
        border-end-end-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton.p-invalid {
        outline: 1px solid dt('selectbutton.invalid.border.color');
        outline-offset: 0;
    }
`,ne={root:function(t){var e=t.instance;return["p-selectbutton p-component",{"p-invalid":e.$invalid}]}},ie=c.A.extend({name:"selectbutton",style:oe,classes:ne}),re={name:"BaseSelectButton",extends:Ut,props:{options:Array,optionLabel:null,optionValue:null,optionDisabled:null,multiple:Boolean,allowEmpty:{type:Boolean,default:!0},dataKey:null,ariaLabelledby:{type:String,default:null},size:{type:String,default:null}},style:ie,provide:function(){return{$pcSelectButton:this,$parentInstance:this}}};function ae(t,e){var o="undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(!o){if(Array.isArray(t)||(o=se(t))||e){o&&(t=o);var n=0,i=function(){};return{s:i,n:function(){return n>=t.length?{done:!0}:{done:!1,value:t[n++]}},e:function(t){throw t},f:i}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var r,a=!0,l=!1;return{s:function(){o=o.call(t)},n:function(){var t=o.next();return a=t.done,t},e:function(t){l=!0,r=t},f:function(){try{a||null==o["return"]||o["return"]()}finally{if(l)throw r}}}}function le(t){return ce(t)||ue(t)||se(t)||de()}function de(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function se(t,e){if(t){if("string"==typeof t)return pe(t,e);var o={}.toString.call(t).slice(8,-1);return"Object"===o&&t.constructor&&(o=t.constructor.name),"Map"===o||"Set"===o?Array.from(t):"Arguments"===o||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?pe(t,e):void 0}}function ue(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}function ce(t){if(Array.isArray(t))return pe(t)}function pe(t,e){(null==e||e>t.length)&&(e=t.length);for(var o=0,n=Array(e);o<e;o++)n[o]=t[o];return n}var be={name:"SelectButton",extends:re,inheritAttrs:!1,emits:["change"],methods:{getOptionLabel:function(t){return this.optionLabel?(0,l.L7)(t,this.optionLabel):t},getOptionValue:function(t){return this.optionValue?(0,l.L7)(t,this.optionValue):t},getOptionRenderKey:function(t){return this.dataKey?(0,l.L7)(t,this.dataKey):this.getOptionLabel(t)},isOptionDisabled:function(t){return!!this.optionDisabled&&(0,l.L7)(t,this.optionDisabled)},isOptionReadonly:function(t){if(this.allowEmpty)return!1;var e=this.isSelected(t);return this.multiple?e&&1===this.d_value.length:e},onOptionSelect:function(t,e,o){var n=this;if(!(this.disabled||this.isOptionDisabled(e)||this.isOptionReadonly(e))){var i,r=this.isSelected(e),a=this.getOptionValue(e);if(this.multiple)if(r){if(i=this.d_value.filter((function(t){return!(0,l.aI)(t,a,n.equalityKey)})),!this.allowEmpty&&0===i.length)return}else i=this.d_value?[].concat(le(this.d_value),[a]):[a];else{if(r&&!this.allowEmpty)return;i=r?null:a}this.writeValue(i,t),this.$emit("change",{event:t,value:i})}},isSelected:function(t){var e=!1,o=this.getOptionValue(t);if(this.multiple){if(this.d_value){var n,i=ae(this.d_value);try{for(i.s();!(n=i.n()).done;){var r=n.value;if((0,l.aI)(r,o,this.equalityKey)){e=!0;break}}}catch(a){i.e(a)}finally{i.f()}}}else e=(0,l.aI)(this.d_value,o,this.equalityKey);return e}},computed:{equalityKey:function(){return this.optionValue?null:this.dataKey},dataP:function(){return(0,a.cn)({invalid:this.$invalid})}},directives:{ripple:_t},components:{ToggleButton:Zt}},ve=["aria-labelledby","data-p"];function he(t,e,o,i,a,l){var d=(0,n.g2)("ToggleButton");return(0,n.uX)(),(0,n.CE)("div",(0,n.v6)({class:t.cx("root"),role:"group","aria-labelledby":t.ariaLabelledby},t.ptmi("root"),{"data-p":l.dataP}),[((0,n.uX)(!0),(0,n.CE)(n.FK,null,(0,n.pI)(t.options,(function(e,o){return(0,n.uX)(),(0,n.Wv)(d,{key:l.getOptionRenderKey(e),modelValue:l.isSelected(e),onLabel:l.getOptionLabel(e),offLabel:l.getOptionLabel(e),disabled:t.disabled||l.isOptionDisabled(e),unstyled:t.unstyled,size:t.size,readonly:l.isOptionReadonly(e),onChange:function(t){return l.onOptionSelect(t,e,o)},pt:t.ptm("pcToggleButton")},(0,n.eX)({_:2},[t.$slots.option?{name:"default",fn:(0,n.k6)((function(){return[(0,n.RG)(t.$slots,"option",{option:e,index:o},(function(){return[(0,n.Lk)("span",(0,n.v6)({ref_for:!0},t.ptm("pcToggleButton")["label"]),(0,r.v_)(l.getOptionLabel(e)),17)]}))]})),key:"0"}:void 0]),1032,["modelValue","onLabel","offLabel","disabled","unstyled","size","readonly","onChange","pt"])})),128))],16,ve)}be.render=he;var ge=d.AH`
    .p-divider-horizontal {
        display: flex;
        width: 100%;
        position: relative;
        align-items: center;
        margin: dt('divider.horizontal.margin');
        padding: dt('divider.horizontal.padding');
    }

    .p-divider-horizontal:before {
        position: absolute;
        display: block;
        inset-block-start: 50%;
        inset-inline-start: 0;
        width: 100%;
        content: '';
        border-block-start: 1px solid dt('divider.border.color');
    }

    .p-divider-horizontal .p-divider-content {
        padding: dt('divider.horizontal.content.padding');
    }

    .p-divider-vertical {
        min-height: 100%;
        display: flex;
        position: relative;
        justify-content: center;
        margin: dt('divider.vertical.margin');
        padding: dt('divider.vertical.padding');
    }

    .p-divider-vertical:before {
        position: absolute;
        display: block;
        inset-block-start: 0;
        inset-inline-start: 50%;
        height: 100%;
        content: '';
        border-inline-start: 1px solid dt('divider.border.color');
    }

    .p-divider.p-divider-vertical .p-divider-content {
        padding: dt('divider.vertical.content.padding');
    }

    .p-divider-content {
        z-index: 1;
        background: dt('divider.content.background');
        color: dt('divider.content.color');
    }

    .p-divider-solid.p-divider-horizontal:before {
        border-block-start-style: solid;
    }

    .p-divider-solid.p-divider-vertical:before {
        border-inline-start-style: solid;
    }

    .p-divider-dashed.p-divider-horizontal:before {
        border-block-start-style: dashed;
    }

    .p-divider-dashed.p-divider-vertical:before {
        border-inline-start-style: dashed;
    }

    .p-divider-dotted.p-divider-horizontal:before {
        border-block-start-style: dotted;
    }

    .p-divider-dotted.p-divider-vertical:before {
        border-inline-start-style: dotted;
    }

    .p-divider-left:dir(rtl),
    .p-divider-right:dir(rtl) {
        flex-direction: row-reverse;
    }
`,fe={root:function(t){var e=t.props;return{justifyContent:"horizontal"===e.layout?"center"===e.align||null===e.align?"center":"left"===e.align?"flex-start":"right"===e.align?"flex-end":null:null,alignItems:"vertical"===e.layout?"center"===e.align||null===e.align?"center":"top"===e.align?"flex-start":"bottom"===e.align?"flex-end":null:null}}},me={root:function(t){var e=t.props;return["p-divider p-component","p-divider-"+e.layout,"p-divider-"+e.type,{"p-divider-left":"horizontal"===e.layout&&(!e.align||"left"===e.align)},{"p-divider-center":"horizontal"===e.layout&&"center"===e.align},{"p-divider-right":"horizontal"===e.layout&&"right"===e.align},{"p-divider-top":"vertical"===e.layout&&"top"===e.align},{"p-divider-center":"vertical"===e.layout&&(!e.align||"center"===e.align)},{"p-divider-bottom":"vertical"===e.layout&&"bottom"===e.align}]},content:"p-divider-content"},ye=c.A.extend({name:"divider",style:ge,classes:me,inlineStyles:fe}),Se={name:"BaseDivider",extends:O,props:{align:{type:String,default:null},layout:{type:String,default:"horizontal"},type:{type:String,default:"solid"}},style:ye,provide:function(){return{$pcDivider:this,$parentInstance:this}}};function ke(t){return ke="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ke(t)}function xe(t,e,o){return(e=we(e))in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function we(t){var e=$e(t,"string");return"symbol"==ke(e)?e:e+""}function $e(t,e){if("object"!=ke(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e);if("object"!=ke(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}var Pe={name:"Divider",extends:Se,inheritAttrs:!1,computed:{dataP:function(){return(0,a.cn)(xe(xe(xe({},this.align,this.align),this.layout,this.layout),this.type,this.type))}}},_e=["aria-orientation","data-p"],Ce=["data-p"];function Oe(t,e,o,i,r,a){return(0,n.uX)(),(0,n.CE)("div",(0,n.v6)({class:t.cx("root"),style:t.sx("root"),role:"separator","aria-orientation":t.layout,"data-p":a.dataP},t.ptmi("root")),[t.$slots["default"]?((0,n.uX)(),(0,n.CE)("div",(0,n.v6)({key:0,class:t.cx("content"),"data-p":a.dataP},t.ptm("content")),[(0,n.RG)(t.$slots,"default")],16,Ce)):(0,n.Q3)("",!0)],16,_e)}Pe.render=Oe;var Ae=o(1387);const Te="remollievandro@gmail.com",je="2026-12-18",Le=[{label:"AdMob",url:"https://policies.google.com/technologies/partner-sites"},{label:"OpenFreeMap",url:"https://openfreemap.org/privacy/"},{label:"Google Analytics for Firebase",url:"https://firebase.google.com/support/privacy"},{label:"Firebase Crashlytics",url:"https://firebase.google.com/support/privacy/"}],qe={appName:"Foco no Treino",title:"Política de Privacidade",documentTitle:"Política de Privacidade — Foco no Treino",htmlLang:"pt-BR",backLabel:"Voltar ao portfólio",effectiveDateLabel:"Esta política de privacidade entra em vigor em",effectiveDate:je,generatedBy:{before:"Esta página de política de privacidade foi gerada pelo ",label:"App Privacy Policy Generator",url:"https://app-privacy-policy-generator.nisrulz.com/"},sections:[{title:null,blocks:[{type:"p",text:'Esta política de privacidade se aplica ao aplicativo Foco no Treino para dispositivos móveis, junto com quaisquer serviços relacionados operados pela Remolli Tech (em conjunto, o "Aplicativo"). A Remolli Tech é aqui denominada "Prestador de Serviço".'}]},{title:"Coleta e Uso de Informações",blocks:[{type:"p",text:"O Aplicativo coleta informações quando você o baixa e utiliza. Essas informações podem incluir:"},{type:"ul",items:["O endereço de Protocolo de Internet (IP) do seu dispositivo","As páginas do Aplicativo que você visita, a data e a hora da visita e o tempo gasto nessas páginas","O tempo gasto no Aplicativo","O sistema operacional móvel que você utiliza"]}]},{title:"Dados de Saúde (HealthKit / Health Connect)",blocks:[{type:"p",text:"O Aplicativo oferece uma integração opcional com o app Saúde (Apple HealthKit) e com o Health Connect (Android), permitindo sincronizar dados com relógios e outros dispositivos. Essa integração vem desligada por padrão e só passa a funcionar se você a ativar explicitamente nas configurações do Aplicativo."},{type:"p",text:"O que o Aplicativo GRAVA: os treinos que você concluir — a sessão de exercício (tipo, início e duração), as calorias totais estimadas e, nos treinos de cárdio, a distância percorrida — para que apareçam nos anéis de atividade e no histórico de saúde do seu sistema operacional."},{type:"p",text:"O que o Aplicativo LÊ, e para quê:"},{type:"ul",items:["Frequência cardíaca — para montar o gráfico de batimentos e o tempo em cada zona de esforço de um treino já concluído, e para recalcular as calorias a partir do seu esforço real em vez de uma estimativa por tipo de exercício.","Treinos registrados por outros aplicativos ou pelo seu relógio — para que você possa importá-los manualmente para o seu histórico. Nada é importado automaticamente: a lista é exibida e você escolhe o que entra.","Peso e altura — para preencher seu perfil sem que você precise digitar de novo, e porque são a base do cálculo de calorias."]},{type:"p",text:"Não solicitamos acesso a nenhum outro tipo de dado de saúde. Especificamente, não pedimos ao HealthKit/Health Connect rota de exercício, contagem de passos, sono, glicemia, pressão arterial nem dados de ciclo menstrual."},{type:"p",text:"Todos esses dados de saúde são processados e armazenados exclusivamente no banco de dados local do seu aparelho. O Aplicativo funciona inteiramente offline e não possui servidor próprio nem sistema de conta/login — por isso, seus dados de saúde nunca são enviados, vendidos ou compartilhados com o Prestador de Serviço ou com qualquer terceiro. Você pode desativar essa integração a qualquer momento nas configurações do Aplicativo, e revogar cada permissão individualmente no próprio HealthKit/Health Connect; os treinos já gravados lá permanecem sob seu controle, para apagar quando quiser. Dados já lidos e gravados no seu perfil (peso, altura) e no seu histórico permanecem no banco local do aparelho até que você os altere ou desinstale o Aplicativo."}]},{title:"Localização (corrida, caminhada e bicicleta)",blocks:[{type:"p",text:"Se você escolher registrar uma atividade ao ar livre no mapa, o Aplicativo pede acesso à localização do aparelho. O uso é opcional: sem a permissão, você registra a atividade informando o ritmo à mão."},{type:"ul",items:["Para quê: desenhar o trajeto e medir distância, velocidade, subida e calorias.","Quando: com o mapa aberto e, depois que você toca em Começar, até concluir ou descartar a atividade, inclusive com a tela bloqueada. Durante esse tempo o sistema mostra um aviso visível. Fora disso, o Aplicativo não lê a sua localização.","Onde fica: o trajeto é guardado somente no banco de dados local do seu aparelho. Apagar o treino apaga o trajeto."]},{type:"p",text:"Para mostrar as ruas, o Aplicativo baixa os pedaços do mapa que aparecem na tela do serviço OpenFreeMap (dados do OpenStreetMap). Esse serviço recebe o pedido do pedaço do mapa, que indica a região aproximada exibida, e o endereço IP da conexão. O trajeto e a sua posição exata não são enviados."}]},{title:"Cookies e tecnologias de rastreamento",blocks:[{type:"p",text:"O Aplicativo ou seus SDKs de terceiros podem usar cookies, SDKs, pixels e tecnologias semelhantes para viabilizar funcionalidades, análises ou a entrega do serviço. Quando exigido pela legislação aplicável, o Prestador de Serviço obterá consentimento antes de usar tecnologias de rastreamento não essenciais."}]},{title:"Seus Direitos",blocks:[{type:"p",text:`Você pode solicitar acesso, correção ou exclusão dos seus dados pessoais mantidos pelo Prestador de Serviço. Para exercer esses direitos, ou para retirar o consentimento quando o tratamento for baseado em consentimento, entre em contato com o Prestador de Serviço pelo e-mail ${Te}.`}]},{title:"Seus direitos de privacidade na Califórnia (CCPA/CPRA)",blocks:[{type:"p",text:`Se você é residente da Califórnia, tem o direito de saber quais informações pessoais são coletadas, o direito de excluir informações pessoais, o direito de recusar a venda ou o compartilhamento de informações pessoais e o direito à não discriminação por exercer esses direitos. Para exercer seus direitos sob a CCPA/CPRA, entre em contato com o Prestador de Serviço pelo e-mail ${Te}.`},{type:"p",text:"O Prestador de Serviço pode usar as informações que você fornece para enviar informações importantes, avisos obrigatórios e, quando permitido por lei, comunicações de marketing."},{type:"p",text:"Para uma melhor experiência ao usar o Aplicativo, o Prestador de Serviço pode solicitar que você forneça determinadas informações de identificação pessoal, incluindo, entre outras, nome, altura, peso, idade e gênero. As informações solicitadas pelo Prestador de Serviço serão retidas e utilizadas conforme descrito nesta política de privacidade."}]},{title:"Acesso de Terceiros",blocks:[{type:"p",text:"Apenas dados agregados e anonimizados são transmitidos periodicamente a serviços externos para ajudar o Prestador de Serviço a melhorar o Aplicativo e o seu serviço. O Prestador de Serviço pode compartilhar suas informações com terceiros das formas descritas nesta declaração de privacidade."}]},{title:"Transferências Internacionais de Dados",blocks:[{type:"p",text:"O Prestador de Serviço ou seus prestadores de serviço terceirizados podem transferir dados pessoais para países fora do seu país de residência, inclusive fora do Espaço Econômico Europeu (EEE). Quando a legislação aplicável exigir salvaguardas para transferências internacionais, o Prestador de Serviço utilizará mecanismos apropriados:"},{type:"ul",items:["Cláusulas Contratuais Padrão (SCCs) aprovadas pela Comissão Europeia","Decisões de adequação ou outros mecanismos de transferência legalmente reconhecidos","Seu consentimento, quando exigido e legalmente permitido"]},{type:"p",text:"As leis de proteção de dados de outros países podem diferir das da sua jurisdição. Quando exigido por lei, o Prestador de Serviço aplicará salvaguardas apropriadas e obterá qualquer consentimento necessário para a transferência."}]},{title:"Serviços de Terceiros",blocks:[{type:"p",text:"Observe que o Aplicativo utiliza serviços de terceiros que possuem suas próprias Políticas de Privacidade sobre o tratamento de dados. Abaixo estão os links para as Políticas de Privacidade dos serviços de terceiros usados pelo Aplicativo:"},{type:"links",items:Le}]},{title:"Divulgação de Informações",blocks:[{type:"p",text:"O Prestador de Serviço pode divulgar as Informações Fornecidas pelo Usuário e as Coletadas Automaticamente:"},{type:"ul",items:["conforme exigido por lei, como para cumprir uma intimação ou processo legal semelhante;","quando acreditar de boa-fé que a divulgação é necessária para proteger seus direitos, proteger sua segurança ou a de terceiros, investigar fraudes ou responder a uma solicitação governamental;","com seus prestadores de serviço de confiança que trabalham em seu nome, não fazem uso independente das informações divulgadas a eles e concordaram em seguir as regras estabelecidas nesta declaração de privacidade."]}]},{title:"Direitos de Exclusão (Opt-Out)",blocks:[{type:"p",text:"Você pode interromper qualquer coleta adicional de informações do seu dispositivo móvel desinstalando o Aplicativo. A desinstalação impedirá que o Aplicativo colete dados do seu dispositivo, mas não exclui automaticamente as informações que já foram transmitidas ao Prestador de Serviço ou a terceiros."},{type:"p",text:`Para solicitar a exclusão dos seus dados pessoais, retirar o consentimento ou exercer qualquer um dos seus direitos, entre em contato com o Prestador de Serviço pelo e-mail ${Te}.`}]},{title:"Política de Retenção de Dados",blocks:[{type:"p",text:"O Prestador de Serviço retém dados pessoais conforme a necessidade para as finalidades declaradas:"},{type:"ul",items:["Dados Fornecidos pelo Usuário: retidos durante o período de uso do Aplicativo mais 12 meses após esse período, salvo se retenção mais longa for exigida por lei","Dados Coletados Automaticamente: retidos por até 24 meses a partir da coleta, salvo se retenção mais longa for necessária para cumprimento legal","Dados Agregados e Anonimizados: retidos indefinidamente, pois já não identificam você","Dados necessários para cumprimento legal: retidos pelo tempo exigido pela legislação aplicável"]},{type:"p",text:`Você pode solicitar a exclusão dos seus dados pessoais, sujeita a qualquer obrigação legal de retenção. Se desejar que o Prestador de Serviço exclua os Dados Fornecidos pelo Usuário enviados por meio do Aplicativo, entre em contato pelo e-mail ${Te}. Observe que alguns Dados Fornecidos pelo Usuário podem ser necessários para o funcionamento adequado do Aplicativo.`}]},{title:"Crianças",blocks:[{type:"p",text:"O Aplicativo não se destina a crianças menores de 13 anos, ou a idade superior exigida pela legislação aplicável. O Prestador de Serviço não solicita dados de crianças de forma consciente nem divulga o Aplicativo para elas."},{type:"p",text:`Quando o consentimento dos pais ou responsáveis for exigido pela legislação aplicável, o Aplicativo não se destina ao uso sem esse consentimento. O Prestador de Serviço não coleta conscientemente informações de identificação pessoal de crianças menores de 13 anos em violação à legislação aplicável. Caso o Prestador de Serviço descubra que uma criança forneceu informações pessoais, essas informações serão imediatamente excluídas de seus servidores. Se você é pai, mãe ou responsável e sabe que sua criança forneceu informações pessoais ao Prestador de Serviço, entre em contato (${Te}) para que as providências necessárias possam ser tomadas.`}]},{title:"Segurança",blocks:[{type:"p",text:"O Prestador de Serviço se preocupa em salvaguardar a confidencialidade das suas informações. O Prestador de Serviço adota salvaguardas físicas, eletrônicas e procedimentais para proteger as informações que processa e mantém."}]},{title:"Notificação de Violação de Dados",blocks:[{type:"p",text:"Se ocorrer uma violação de dados que afete seus dados pessoais, o Prestador de Serviço notificará você de acordo com os requisitos legais aplicáveis, incluindo, quando exigido, informações sobre a natureza da violação e as medidas adotadas para tratá-la."}]},{title:"Alterações",blocks:[{type:"p",text:"O Prestador de Serviço pode atualizar esta Política de Privacidade periodicamente. O Prestador de Serviço notificará você sobre alterações relevantes publicando a Política de Privacidade atualizada com uma data de vigência. Quando exigido por lei, o Prestador de Serviço solicitará seu consentimento para alterações relevantes antes que elas entrem em vigor."},{type:"p",text:`Versões anteriores desta Política de Privacidade serão mantidas e disponibilizadas mediante solicitação ao Prestador de Serviço pelo e-mail ${Te}.`}]},{title:"Seu Consentimento",blocks:[{type:"p",text:"Quando o tratamento for baseado em consentimento, você o fornece ao optar afirmativamente pelo recurso ou ação correspondente. Você pode retirar o consentimento a qualquer momento, sem afetar o tratamento realizado antes da retirada. O tratamento baseado em outras bases legais é realizado conforme descrito acima."}]},{title:"Fale Conosco",blocks:[{type:"p",text:`Se você tiver dúvidas sobre privacidade ao usar o Aplicativo, ou dúvidas sobre as práticas adotadas, entre em contato com o Prestador de Serviço por e-mail em ${Te}.`}]}]},Ee={appName:"Foco no Treino",title:"Privacy Policy",documentTitle:"Privacy Policy — Foco no Treino",htmlLang:"en",backLabel:"Back to portfolio",effectiveDateLabel:"This privacy policy is effective as of",effectiveDate:je,generatedBy:{before:"This privacy policy page was generated by ",label:"App Privacy Policy Generator",url:"https://app-privacy-policy-generator.nisrulz.com/"},sections:[{title:null,blocks:[{type:"p",text:'This privacy policy applies to the Foco no Treino app for mobile devices, together with any related services operated by Remolli Tech (collectively, the "Application"). Remolli Tech is hereby referred to as the "Service Provider".'}]},{title:"Information Collection and Use",blocks:[{type:"p",text:"The Application collects information when you download and use it. This information may include information such as"},{type:"ul",items:["Your device's Internet Protocol address","The pages of the Application that you visit, the time and date of your visit, the time spent on those pages","The time spent on the Application","your mobile operating system you use"]}]},{title:"Health Data (HealthKit / Health Connect)",blocks:[{type:"p",text:"The Application offers an optional integration with Apple's Health app (HealthKit) and with Health Connect (Android), allowing you to sync data with watches and other devices. This integration is off by default and only becomes active if you explicitly enable it in the Application's settings."},{type:"p",text:"What the Application WRITES: the workouts you complete — the exercise session (type, start time and duration), the estimated total calories burned and, for cardio workouts, the distance covered — so they appear in your operating system's activity rings and health history."},{type:"p",text:"What the Application READS, and why:"},{type:"ul",items:["Heart rate — to draw the heart rate graph and the time spent in each effort zone for a completed workout, and to recalculate calories from your actual effort instead of an estimate based on exercise type.","Workouts recorded by other apps or by your watch — so you can manually import them into your history. Nothing is imported automatically: the list is shown and you choose what comes in.","Weight and height — to fill in your profile without you having to type it again, and because they are the basis of the calorie calculation."]},{type:"p",text:"We do not request access to any other health data type. Specifically, we do not request from HealthKit/Health Connect exercise route, step count, sleep, blood glucose, blood pressure, or menstrual cycle data."},{type:"p",text:"All of this health data is processed and stored exclusively in your device's local database. The Application works entirely offline and has no server of its own and no account/login system — because of this, your health data is never sent, sold, or shared with the Service Provider or any third party. You can disable this integration at any time in the Application's settings, and revoke each permission individually in HealthKit/Health Connect itself; workouts already written there remain under your control, to delete whenever you wish. Data already read into your profile (weight, height) and into your history stays in the device's local database until you change it or uninstall the Application."}]},{title:"Location (running, walking and cycling)",blocks:[{type:"p",text:"If you choose to record an outdoor activity on the map, the Application asks for access to your device location. This is optional: without the permission, you can log the activity by entering your pace manually."},{type:"ul",items:["Why: to draw your route and measure distance, speed, climb and calories.","When: while the map is open and, after you tap Start, until you finish or discard the activity, including while the screen is locked. During that time the system shows a visible notice. Outside of that, the Application does not read your location.","Where it is kept: the route is stored only in the local database on your device. Deleting the workout deletes the route."]},{type:"p",text:"To show the streets, the Application downloads the map pieces on your screen from the OpenFreeMap service (OpenStreetMap data). That service receives the request for each map piece, which indicates the approximate region being shown, and the IP address of the connection. Your route and exact position are not sent."}]},{title:"Cookies and tracking technologies",blocks:[{type:"p",text:"The Application or its third-party SDKs may use cookies, SDKs, pixels, and similar technologies to support functionality, analytics, or service delivery. Where required by applicable law, the Service Provider will obtain consent before using non-essential tracking technologies."}]},{title:"Your Rights",blocks:[{type:"p",text:`You may request access to, correction of, or deletion of your personal data held by the Service Provider. To exercise these rights, or to withdraw consent where processing is based on consent, contact the Service Provider at ${Te}.`}]},{title:"Your California privacy rights (CCPA/CPRA)",blocks:[{type:"p",text:`If you are a California resident, you have the right to know what personal information is collected, the right to delete personal information, the right to opt out of the sale or sharing of personal information, and the right to non-discrimination for exercising these rights. To exercise your CCPA/CPRA rights, contact the Service Provider at ${Te}.`},{type:"p",text:"The Service Provider may use the information you provide to send important information, required notices, and, where permitted by law, marketing communications."},{type:"p",text:"For a better experience while using the Application, the Service Provider may require you to provide certain personally identifiable information, including but not limited to name, height, weight, age, gender. The information the Service Provider requests will be retained and used as described in this privacy policy."}]},{title:"Third Party Access",blocks:[{type:"p",text:"Only aggregated, anonymized data is periodically transmitted to external services to aid the Service Provider in improving the Application and their service. The Service Provider may share your information with third parties in the ways that are described in this privacy statement."}]},{title:"International Data Transfers",blocks:[{type:"p",text:"The Service Provider or its third-party service providers may transfer personal data to countries outside your country of residence, including outside the European Economic Area (EEA). Where applicable law requires safeguards for international transfers, the Service Provider will use appropriate mechanisms."},{type:"ul",items:["Standard Contractual Clauses (SCCs) approved by the European Commission","Adequacy decisions or other legally recognized transfer mechanisms","Your consent, where required and legally permitted"]},{type:"p",text:"Data protection laws in other countries may differ from those in your jurisdiction. Where required by law, the Service Provider will apply appropriate safeguards and obtain any consent required for the transfer."}]},{title:"Third Party Services",blocks:[{type:"p",text:"Please note that the Application utilizes third-party services that have their own Privacy Policy about handling data. Below are the links to the Privacy Policy of the third-party service providers used by the Application:"},{type:"links",items:Le}]},{title:"Disclosure of Information",blocks:[{type:"p",text:"The Service Provider may disclose User Provided and Automatically Collected Information:"},{type:"ul",items:["as required by law, such as to comply with a subpoena, or similar legal process;","when they believe in good faith that disclosure is necessary to protect their rights, protect your safety or the safety of others, investigate fraud, or respond to a government request;","with their trusted services providers who work on their behalf, do not have an independent use of the information the Service Provider discloses to them, and have agreed to adhere to the rules set forth in this privacy statement."]}]},{title:"Opt-Out Rights",blocks:[{type:"p",text:"You can stop further collection of information from your mobile device by uninstalling the Application. Uninstalling will stop the Application from collecting data from your device, but it does not automatically delete information that has already been transmitted to the Service Provider or to third parties."},{type:"p",text:`To request deletion of your personal data, to withdraw consent, or to exercise any of your rights, contact the Service Provider at ${Te}.`}]},{title:"Data Retention Policy",blocks:[{type:"p",text:"The Service Provider retains personal data based on its necessity for the stated purposes:"},{type:"ul",items:["User Provided Data: Retained for the duration of your use of the Application plus 12 months thereafter, unless longer retention is required by law","Automatically Collected Data: Retained for up to 24 months from collection, unless longer retention is required for legal compliance","Aggregated and Anonymized Data: Retained indefinitely as it no longer identifies you","Data required for legal compliance: Retained as long as required by applicable law"]},{type:"p",text:`You may request deletion of your personal data, subject to any legal obligation to retain it. If you want the Service Provider to delete User Provided Data submitted through the Application, please contact them at ${Te}. Please note that some User Provided Data may be required for the Application to function properly.`}]},{title:"Children",blocks:[{type:"p",text:"The Application is not intended for children under 13 years of age, or such higher age as required by applicable law. The Service Provider does not knowingly solicit data from children or market the Application to them."},{type:"p",text:`Where parental or guardian consent is required under applicable law, the Application is not intended for use without that consent. The Service Provider does not knowingly collect personally identifiable information from children under 13 years of age in violation of applicable law. In the event the Service Provider discovers that a child has provided personal information, the Service Provider will immediately delete this from their servers. If you are a parent or guardian and you are aware that your child has provided the Service Provider with personal information, please contact the Service Provider (${Te}) so that they will be able to take the necessary actions.`}]},{title:"Security",blocks:[{type:"p",text:"The Service Provider is concerned about safeguarding the confidentiality of your information. The Service Provider provides physical, electronic, and procedural safeguards to protect information the Service Provider processes and maintains."}]},{title:"Data Breach Notification",blocks:[{type:"p",text:"If a data breach occurs that affects your personal data, the Service Provider will notify you in accordance with applicable legal requirements, including, where required, providing information about the nature of the breach and the steps being taken to address it."}]},{title:"Changes",blocks:[{type:"p",text:"The Service Provider may update this Privacy Policy from time to time. The Service Provider will notify you of material changes by posting the updated Privacy Policy with an effective date. Where required by law, the Service Provider will seek your consent to material changes before they take effect."},{type:"p",text:`Previous versions of this Privacy Policy will be maintained and made available upon request by contacting the Service Provider at ${Te}.`}]},{title:"Your Consent",blocks:[{type:"p",text:"Where processing is based on consent, you provide that consent by affirmatively opting in to the relevant feature or action. You may withdraw consent at any time without affecting processing carried out before withdrawal. Processing based on other lawful bases is carried out as described above."}]},{title:"Contact Us",blocks:[{type:"p",text:`If you have any questions regarding privacy while using the Application, or have questions about the practices, please contact the Service Provider via email at ${Te}.`}]}]};var ze={pt:qe,en:Ee};const Ie={class:"dark-theme privacy-page"},Ve={class:"privacy-container p-3 py-5"},De={class:"row m-0 mb-4 align-items-center justify-content-between gap-3"},Ne={class:"col-auto p-0"},Be={class:"col-auto p-0"},Fe={class:"row m-0"},Re={class:"display-5 text-start p-0",style:{"font-weight":"bold"}},Ue={class:"lead text-start p-0 mb-0",style:{"font-weight":"400"}},Ke={key:0,class:"h4 text-start p-0 mt-4 mb-3"},He={key:0,class:"text-start p-0"},Xe={key:1,class:"text-start"},We={key:2,class:"text-start"},Me=["href"],Ge={class:"text-start p-0"},Qe={class:"text-start p-0 mb-0",style:{opacity:".7"}},Ye=["href"];var Ze={__name:"PrivacyPolicyView",setup(t){const e=(0,Ae.lq)(),o=(0,Ae.rd)(),a=[{label:"Português",value:"pt"},{label:"English",value:"en"}];function l(){const t=String(e.query.lang||"").toLowerCase();return"pt"===t||"en"===t?t:String(navigator.language||"").toLowerCase().startsWith("pt")?"pt":"en"}const d=(0,i.KR)(l()),s=(0,n.EW)((()=>ze[d.value])),u=(0,n.EW)((()=>{const[t,e,o]=s.value.effectiveDate.split("-").map(Number);return new Date(t,e-1,o).toLocaleDateString(s.value.htmlLang,{year:"numeric",month:"long",day:"numeric"})}));function c(){document.title=s.value.documentTitle,document.documentElement.setAttribute("lang",s.value.htmlLang)}const p=document.title,b=document.documentElement.getAttribute("lang");return(0,n.sV)(c),(0,n.hi)((()=>{document.title=p,document.documentElement.setAttribute("lang",b||"pt-BR")})),(0,n.wB)(d,(t=>{c(),o.replace({query:{...e.query,lang:t}})})),(t,e)=>{const o=(0,n.g2)("router-link");return(0,n.uX)(),(0,n.CE)("div",Ie,[(0,n.Lk)("div",Ve,[(0,n.Lk)("div",De,[(0,n.Lk)("div",Ne,[(0,n.bF)((0,i.R1)(Nt),{asChild:""},{default:(0,n.k6)((()=>[(0,n.bF)(o,{to:"/"},{default:(0,n.k6)((()=>[(0,n.eW)(" ← "+(0,r.v_)(s.value.backLabel),1)])),_:1})])),_:1})]),(0,n.Lk)("div",Be,[(0,n.bF)((0,i.R1)(be),{modelValue:d.value,"onUpdate:modelValue":e[0]||(e[0]=t=>d.value=t),options:a,"option-label":"label","option-value":"value","allow-empty":!1,"aria-label":"Idioma / Language"},null,8,["modelValue"])])]),(0,n.Lk)("div",Fe,[(0,n.Lk)("h1",Re,(0,r.v_)(s.value.title),1),(0,n.Lk)("p",Ue,(0,r.v_)(s.value.appName),1)]),(0,n.bF)((0,i.R1)(Pe)),((0,n.uX)(!0),(0,n.CE)(n.FK,null,(0,n.pI)(s.value.sections,((t,e)=>((0,n.uX)(),(0,n.CE)("div",{key:e,class:"row m-0"},[t.title?((0,n.uX)(),(0,n.CE)("h2",Ke,(0,r.v_)(t.title),1)):(0,n.Q3)("",!0),((0,n.uX)(!0),(0,n.CE)(n.FK,null,(0,n.pI)(t.blocks,((t,e)=>((0,n.uX)(),(0,n.CE)(n.FK,{key:e},["p"===t.type?((0,n.uX)(),(0,n.CE)("p",He,(0,r.v_)(t.text),1)):"ul"===t.type?((0,n.uX)(),(0,n.CE)("ul",Xe,[((0,n.uX)(!0),(0,n.CE)(n.FK,null,(0,n.pI)(t.items,((t,e)=>((0,n.uX)(),(0,n.CE)("li",{key:e},(0,r.v_)(t),1)))),128))])):"links"===t.type?((0,n.uX)(),(0,n.CE)("ul",We,[((0,n.uX)(!0),(0,n.CE)(n.FK,null,(0,n.pI)(t.items,((t,e)=>((0,n.uX)(),(0,n.CE)("li",{key:e},[(0,n.Lk)("a",{href:t.url,target:"_blank",rel:"noopener noreferrer"},(0,r.v_)(t.label),9,Me)])))),128))])):(0,n.Q3)("",!0)],64)))),128))])))),128)),(0,n.bF)((0,i.R1)(Pe)),(0,n.Lk)("p",Ge,(0,r.v_)(s.value.effectiveDateLabel)+" "+(0,r.v_)(u.value),1),(0,n.Lk)("p",Qe,[(0,n.Lk)("span",null,(0,r.v_)(s.value.generatedBy.before),1),(0,n.Lk)("a",{href:s.value.generatedBy.url,target:"_blank",rel:"noopener noreferrer"},(0,r.v_)(s.value.generatedBy.label),9,Ye)])])])}}},Je=o(1241);const to=(0,Je.A)(Ze,[["__scopeId","data-v-0153c9a8"]]);var eo=to}}]);
//# sourceMappingURL=114.3789cfa1.js.map