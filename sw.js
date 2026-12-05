self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("push",function(e){
  var d={};
  try{d=e.data?e.data.json():{}}catch(_){d={body:e.data?e.data.text():""}}
  e.waitUntil(self.registration.showNotification(d.title||"تحدي صلاة الفجر",{
    body:d.body||"",icon:"icon-192.png",badge:"icon-192.png",tag:d.tag||"fajr",renotify:true,lang:"ar",dir:"rtl",
    data:{url:d.url||self.registration.scope}}))});
self.addEventListener("notificationclick",function(e){
  e.notification.close();
  var u=(e.notification.data&&e.notification.data.url)||self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){
    for(var i=0;i<l.length;i++){if(l[i].url.indexOf(self.registration.scope)===0&&"focus"in l[i])return l[i].focus()}
    return self.clients.openWindow(u)}))});
