/* 演示模式：仅前端本地模拟，开启后不产生任何上传请求 */
(function(){
"use strict";
var KEY='kongyue_demo_v1';
var UNIT='USDT',SIM_UNIT='模拟币',DEMO_NAME='演示项目';
var BANNER='本页面为纯前端本地模拟，数据不上传';
var WARN='虚拟演示，切勿真实投资';

function on(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
function set(v){
  try{v?localStorage.setItem(KEY,'1'):localStorage.removeItem(KEY)}catch(e){}
  document.body.classList.toggle('demo-on',!!v);
}
function unit(){return on()?SIM_UNIT:UNIT}
function projectName(p){return on()?DEMO_NAME:(p&&p.name)||''}
function broadcast(){
  try{window.dispatchEvent(new CustomEvent('kongyue-demo-change',{detail:{on:on()}}))}catch(e){}
  try{if('BroadcastChannel' in window){var bc=new BroadcastChannel('kongyue_demo');bc.postMessage({on:on()});setTimeout(function(){bc.close()},50)}}catch(e){}
}

function pageBanner(){
  var b=document.getElementById('demoBanner');
  if(!b){
    b=document.createElement('div');
    b.id='demoBanner';
    b.setAttribute('role','status');
    b.textContent=BANNER;
    document.body.insertBefore(b,document.body.firstChild);
  }
  return b;
}
function paintBanner(){
  var top=pageBanner();
  var b=document.getElementById('demoBanner');
  if(on())b.classList.add('show');
  else b.classList.remove('show');
  return top;
}
/* 注册/登录/提现等处的固定提示条 */
function notice(el){
  if(!el)return;
  el.textContent=WARN;
  el.classList.toggle('hidden',!on());
}
function watch(fn){
  window.addEventListener('kongyue-demo-change',fn);
  if('BroadcastChannel' in window){
    try{var bc=new BroadcastChannel('kongyue_demo');bc.onmessage=function(){fn()}}catch(e){}
  }
  window.addEventListener('storage',function(e){if(e.key===KEY)fn()});
}

function init(){
  document.body.classList.toggle('demo-on',on());
  paintBanner();
  watch(function(){
    document.body.classList.toggle('demo-on',on());
    var b=document.getElementById('demoBanner');
    if(b)b.classList.toggle('show',on());
    var n=document.getElementById('demoNotice');
    if(n)n.classList.toggle('hidden',!on());
  });
}

window.KongyueDemo={
  key:KEY,unit:unit,projectName:projectName,on:on,
  toggle:function(v){set(v);broadcast()},
  notice:notice,init:init
};
})();
