(() => {
"use strict";
const STORE_KEY = "rq_factory_data_v1";
const definitions = {
  production:{title:"تولیدات کارخانه",icon:"🏭",desc:"ثبت و پیگیری تولیدات کارخانه",fields:[["عنوان محصول","text",true],["کد محصول","text"],["مقدار تولید","number"],["واحد","text"],["تاریخ","date"],["وضعیت","select",false,["در حال انجام","تکمیل‌شده","متوقف"]],["توضیحات","textarea"]]},
  services:{title:"خدمات",icon:"🛠️",desc:"مدیریت خدمات و فعالیت‌های اجرایی",fields:[["عنوان خدمت","text",true],["مشتری","text"],["مسئول","text"],["تاریخ","date"],["هزینه","number"],["وضعیت","select",false,["ثبت‌شده","در حال انجام","انجام‌شده"]],["توضیحات","textarea"]]},
  transport:{title:"ترابری",icon:"🚚",desc:"ثبت مأموریت‌ها و اطلاعات حمل‌ونقل",fields:[["شرح مأموریت","text",true],["راننده","text"],["خودرو","text"],["مبدأ","text"],["مقصد","text"],["تاریخ","date"],["هزینه","number"],["وضعیت","select",false,["برنامه‌ریزی‌شده","در حال انجام","انجام‌شده"]]]},
  employees:{title:"مدیریت کارکنان",icon:"👷",desc:"اطلاعات کارکنان",fields:[["نام و نام خانوادگی","text",true],["کد پرسنلی","text"],["سمت","text"],["شماره تماس","tel"],["تاریخ شروع همکاری","date"],["توضیحات","textarea"]]},
  attendance:{title:"حضور و غیاب",icon:"🕘",desc:"ثبت ورود و خروج کارکنان",fields:[["نام کارمند","text",true],["تاریخ","date"],["ساعت ورود","time"],["ساعت خروج","time"],["وضعیت","select",false,["حاضر","غایب","مرخصی","مأموریت"]],["توضیحات","textarea"]]},
  inventory:{title:"مدیریت انبارها",icon:"📦",desc:"ثبت کالاها و موجودی انبار",fields:[["نام کالا","text",true],["کد کالا","text"],["نام انبار","text"],["موجودی","number"],["واحد","text"],["حداقل موجودی","number"],["توضیحات","textarea"]]},
  customers:{title:"مشتریان و سفارش‌ها",icon:"🤝",desc:"مدیریت مشتریان و سفارش‌ها",fields:[["نام مشتری","text",true],["شماره تماس","tel"],["شرح سفارش","text"],["تاریخ سفارش","date"],["مبلغ","number"],["وضعیت","select",false,["جدید","در حال پیگیری","تکمیل‌شده","لغوشده"]],["توضیحات","textarea"]]},
  quality:{title:"کنترل کیفیت",icon:"✅",desc:"ثبت بازرسی‌ها و نتایج کنترل کیفیت",fields:[["عنوان بازرسی","text",true],["محصول/بخش","text"],["بازرس","text"],["تاریخ","date"],["نتیجه","select",false,["تأیید","نیازمند اصلاح","رد"]],["توضیحات","textarea"]]},
  users:{title:"کاربران و سطح دسترسی",icon:"🔐",desc:"فهرست کاربران محلی (بدون احراز هویت آنلاین)",fields:[["نام کاربر","text",true],["نام کاربری","text"],["نقش","select",false,["مدیر","اپراتور","مشاهده‌گر"]],["شماره تماس","tel"],["توضیحات","textarea"]]},
  contacts:{title:"ایمیل و شماره‌ها",icon:"☎️",desc:"دفترچه تماس و ارتباطات",fields:[["عنوان/نام","text",true],["شماره تماس","tel"],["ایمیل","email"],["واحد/سمت","text"],["توضیحات","textarea"]]}
};
const navItems=[["dashboard","داشبورد","⌂"],...Object.entries(definitions).map(([k,v])=>[k,v.title,v.icon]),["settings","تنظیمات","⚙"]];
let data=loadData(), current="dashboard", editingId=null, installPrompt=null;
const $=id=>document.getElementById(id);
function loadData(){try{return JSON.parse(localStorage.getItem(STORE_KEY))||{};}catch{return {};}}
function saveData(){localStorage.setItem(STORE_KEY,JSON.stringify(data));}
function rows(key){return Array.isArray(data[key])?data[key]:[];}
function esc(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400);}
function renderNav(){
  const make=(item)=>`<button class="nav-item ${current===item[0]?"active":""}" data-page="${item[0]}"><span class="nav-icon">${item[2]}</span><span>${item[1]}</span></button>`;
  $("sideNav").innerHTML=navItems.map(make).join("");
  $("bottomNav").innerHTML=[navItems[0],navItems[1],navItems[2],navItems[3],navItems[navItems.length-1]].map(make).join("");
  document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
}
function navigate(page){
  current=page; $("sidebar").classList.remove("open");
  $("dashboardView").hidden=page!=="dashboard"; $("moduleView").hidden=!definitions[page]; $("settingsView").hidden=page!=="settings";
  const title=page==="dashboard"?"داشبورد":page==="settings"?"تنظیمات":definitions[page]?.title||"داشبورد";
  $("pageTitle").textContent=title; $("pageSubtitle").textContent=definitions[page]?.desc||"نمای کلی فعالیت‌های RQ FACTORY";
  renderNav(); if(page==="dashboard")renderDashboard(); if(definitions[page])renderModule();
}
function renderDashboard(){
  const total=Object.keys(definitions).reduce((n,k)=>n+rows(k).length,0);
  $("statsGrid").innerHTML=[["کل رکوردهای ثبت‌شده",total],["تولیدات کارخانه",rows("production").length],["خدمات",rows("services").length],["ترابری",rows("transport").length]].map(([a,b])=>`<div class="stat-card"><span>${a}</span><strong>${b.toLocaleString("fa-IR")}</strong></div>`).join("");
  $("quickGrid").innerHTML=Object.entries(definitions).slice(0,6).map(([k,v])=>`<button class="quick-card" data-quick="${k}"><span class="quick-icon">${v.icon}</span><b>${v.title}</b></button>`).join("");
  document.querySelectorAll("[data-quick]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.quick)));
}
function renderModule(){
  const def=definitions[current]; if(!def)return;
  $("moduleIntro").textContent=def.desc;
  $("tableHead").innerHTML=def.fields.slice(0,4).map(f=>`<th>${f[0]}</th>`).join("")+"<th>عملیات</th>";
  const q=$("searchInput").value.trim().toLocaleLowerCase("fa");
  const list=rows(current).filter(r=>Object.values(r).join(" ").toLocaleLowerCase("fa").includes(q));
  $("tableBody").innerHTML=list.map(r=>`<tr>${def.fields.slice(0,4).map(f=>`<td>${esc(r[f[0]]||"—")}</td>`).join("")}<td><div class="row-actions"><button class="mini-btn" data-edit="${r.id}">ویرایش</button><button class="mini-btn delete" data-delete="${r.id}">حذف</button></div></td></tr>`).join("");
  $("emptyState").hidden=list.length>0;
  document.querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>openForm(b.dataset.edit)));
  document.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>deleteRow(b.dataset.delete)));
}
function openForm(id=null){
  editingId=id; const def=definitions[current], old=rows(current).find(r=>r.id===id)||{};
  $("dialogTitle").textContent=id?"ویرایش اطلاعات":"ثبت "+def.title;
  $("formFields").innerHTML=def.fields.map((f,i)=>{
    const [label,type,required,options]=f, value=old[label]??"";
    let control=type==="textarea"?`<textarea name="${i}">${esc(value)}</textarea>`:type==="select"?`<select name="${i}">${(options||[]).map(o=>`<option ${o===value?"selected":""}>${esc(o)}</option>`).join("")}</select>`:`<input name="${i}" type="${type}" value="${esc(value)}" ${required?"required":""}>`;
    return `<div class="field ${type==="textarea"?"full":""}"><label>${label}${required?" *":""}</label>${control}</div>`;
  }).join("");
  $("recordDialog").showModal();
}
function saveRecord(e){
  e.preventDefault(); const def=definitions[current], values={};
  def.fields.forEach((f,i)=>values[f[0]]=$("recordForm").elements[String(i)].value.trim());
  const list=rows(current);
  if(editingId){const idx=list.findIndex(r=>r.id===editingId);if(idx>=0)list[idx]={...list[idx],...values,updatedAt:new Date().toISOString()};}
  else list.unshift({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),...values,createdAt:new Date().toISOString()});
  data[current]=list;saveData();$("recordDialog").close();$("recordForm").reset();renderModule();toast("اطلاعات ذخیره شد.");
}
function deleteRow(id){if(!confirm("این مورد حذف شود؟"))return;data[current]=rows(current).filter(r=>r.id!==id);saveData();renderModule();toast("مورد حذف شد.");}
function backup(){const blob=new Blob([JSON.stringify({app:"RQ FACTORY",version:1,data},null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="rq-factory-backup.json";a.click();URL.revokeObjectURL(a.href);toast("فایل پشتیبان آماده شد.");}
function importBackup(file){const reader=new FileReader();reader.onload=()=>{try{const parsed=JSON.parse(reader.result);const incoming=parsed.data||parsed;if(!incoming||typeof incoming!=="object")throw Error();data={...data,...incoming};saveData();navigate(current);toast("پشتیبان بازیابی شد.");}catch{toast("فایل پشتیبان معتبر نیست.");}};reader.readAsText(file);}
$("menuToggle").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("addRecordBtn").addEventListener("click",()=>openForm());
$("recordForm").addEventListener("submit",saveRecord);
$("cancelForm").addEventListener("click",()=>$("recordDialog").close());
$("closeDialog").addEventListener("click",()=>$("recordDialog").close());
$("searchInput").addEventListener("input",renderModule);
$("exportBtn").addEventListener("click",backup);$("settingsExport").addEventListener("click",backup);
$("importFile").addEventListener("change",e=>{if(e.target.files[0])importBackup(e.target.files[0]);e.target.value="";});
$("clearDataBtn").addEventListener("click",()=>{if(confirm("همه اطلاعات ذخیره‌شده روی این دستگاه پاک شود؟")){data={};saveData();navigate("dashboard");toast("اطلاعات این دستگاه پاک شد.");}});
$("todayLabel").textContent=new Intl.DateTimeFormat("fa-IR",{dateStyle:"full"}).format(new Date());
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("installBtn").hidden=false;});
$("installBtn").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("installBtn").hidden=true;});
if("serviceWorker"in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
renderNav();navigate("dashboard");
})();