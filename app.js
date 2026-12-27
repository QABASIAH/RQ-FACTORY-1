(() => {
  "use strict";

  const STORE_KEY = "rq_factory_data_v1";
  const $ = id => document.getElementById(id);
  const now = () => new Date().toISOString();
  const fa = value => Number(value || 0).toLocaleString("fa-IR");

  const DEFAULT_UNITS = [
    { id:"molds", title:"قالب‌سازی", children:[] },
    { id:"hall", title:"سالن", children:[
      { id:"static-paint", title:"اتاق رنگ استاتیک", children:[] },
      { id:"press", title:"دستگاه پرس", children:[] },
      { id:"die-cast", title:"دایکست", children:[] }
    ]},
    { id:"polishing", title:"پرداخت", children:[
      { id:"mohramnejad", title:"پیمانکاری محرم‌نژاد", children:[] }
    ]},
    { id:"vibration", title:"ویبره", children:[
      { id:"brush", title:"فرچه", children:[] }
    ]},
    { id:"plating", title:"آبکاری", children:[
      { id:"fixed-tank", title:"وان ثابت کروم و گالوانیزه", children:[] },
      { id:"electrolac", title:"الکترولاک", children:[] }
    ]},
    { id:"office", title:"اداری", children:[
      { id:"production-manager", title:"مدیر تولید", children:[] },
      { id:"human-resources", title:"نیروی انسانی", children:[] },
      { id:"planning", title:"برنامه‌ریزی", children:[] }
    ]},
    { id:"assembly", title:"مونتاژ", children:[] }
  ];

  const definitions = {
    production: {
      title:"تولیدات کارخانه",
      desc:"ثبت تولیدات و پیگیری قطعات متعلق به کارخانه",
      fields:[
        ["نام قطعه","text",true],
        ["کد قطعه","text",true],
        ["تعداد","number"],
        ["وزن","number"],
        ["سالن فعلی","unit"],
        ["توضیحات","textarea"]
      ]
    },
    services: {
      title:"خدمات مشتریان",
      desc:"ثبت ورود، گردش فرآیند و تحویل قطعات مشتریان",
      fields:[
        ["نام مشتری","customer",true],
        ["نام قطعه","customerPiece",true],
        ["کد قطعه","text"],
        ["تعداد ورودی","number"],
        ["وزن ورودی","number"],
        ["وضعیت ورودی","select",false,
          ["خام","پرداخت‌شده","آبکاری‌شده","کروم","گالوانیزه","رنگ‌شده","سایر"]],
        ["تعداد خروجی","number"],
        ["وزن خروجی","number"],
        ["وضعیت خروجی","text"],
        ["شرکت مقصد","text"],
        ["تحویل‌گیرنده","text"],
        ["توضیحات","textarea"]
      ]
    },
    transport: {
      title:"ترابری",
      desc:"ثبت مأموریت‌ها و اطلاعات حمل‌ونقل",
      fields:[
        ["شرح مأموریت","text",true],
        ["راننده","text"],
        ["خودرو","text"],
        ["مبدأ","text"],
        ["مقصد","text"],
        ["هزینه","number"],
        ["وضعیت","select",false,
          ["برنامه‌ریزی‌شده","در حال انجام","انجام‌شده"]],
        ["توضیحات","textarea"]
      ]
    },
    employees: {
      title:"مدیریت کارکنان",
      desc:"ثبت اطلاعات پرسنلی و محل فعالیت کارکنان",
      fields:[
        ["کد پرسنلی","text",true],
        ["نام","text",true],
        ["نام خانوادگی","text",true],
        ["شماره تماس","text"],
        ["واحد محل کار","unit"],
        ["سمت","text"],
        ["تاریخ استخدام","jalali"],
        ["وضعیت همکاری","select",false,["فعال","غیرفعال"]],
        ["توضیحات","textarea"]
      ]
    },
    attendance: {
      title:"حضور و غیاب",
      desc:"ثبت ورود، خروج و مرخصی کارکنان",
      fields:[
        ["نام و نام خانوادگی","employee",true],
        ["کد پرسنلی","text"],
        ["واحد","unit"],
        ["تاریخ","jalali",true],
        ["ساعت ورود","time"],
        ["ساعت خروج","time"],
        ["وضعیت","select",true,["حاضر","غایب","مرخصی","مأموریت"]],
        ["نوع مرخصی","select",false,["استحقاقی","استعلاجی","بدون حقوق","ساعتی"]],
        ["ساعت شروع مرخصی","time"],
        ["ساعت پایان مرخصی","time"],
        ["توضیحات","textarea"]
      ]
    },
    inventory: {
      title:"مدیریت انبارها",
      desc:"ثبت موجودی، ورود و خروج اقلام انبار",
      fields:[
        ["نام کالا","text",true],
        ["کد کالا","text"],
        ["انبار","text",true],
        ["واحد شمارش","select",true,["عدد","کیلوگرم","متر","بسته","لیتر"]],
        ["موجودی","number"],
        ["حداقل موجودی","number"],
        ["توضیحات","textarea"]
      ]
    },
    customers: {
      title:"مشتریان و سفارش‌ها",
      desc:"مدیریت مشتریان، قطعات و سفارش‌ها",
      fields:[
        ["نام مشتری","text",true],
        ["شماره تماس","text"],
        ["نام قطعه","text"],
        ["کد قطعه","text"],
        ["تعداد سفارش","number"],
        ["تاریخ سفارش","jalali"],
        ["وضعیت سفارش","select",false,["ثبت‌شده","در حال تولید","آماده تحویل","تحویل‌شده"]],
        ["توضیحات","textarea"]
      ]
    },
    quality: {
      title:"کنترل کیفیت",
      desc:"ثبت نتایج بازرسی و کنترل کیفیت",
      fields:[
        ["نام قطعه","text",true],
        ["کد قطعه","text"],
        ["مرحله کنترل","unit"],
        ["تعداد بررسی‌شده","number"],
        ["تعداد سالم","number"],
        ["تعداد معیوب","number"],
        ["نتیجه","select",true,["تأیید","رد","نیازمند بررسی"]],
        ["نام بازرس","text"],
        ["توضیحات","textarea"]
      ]
    },
    reports: {
      title:"گزارش‌ها",
      desc:"مشاهده گزارش اطلاعات ثبت‌شده",
      fields:[]
    },
    users: {
      title:"کاربران و سطح دسترسی",
      desc:"تعریف حساب‌های کاربری و سطح دسترسی سامانه",
      fields:[
        ["نام کاربری","text",true],
        ["نام و نام خانوادگی","text",true],
        ["نقش","select",true,["مدیر سیستم","مدیر تولید","کاربر واحد","مشاهده‌گر"]],
        ["واحد مجاز","unit"],
        ["وضعیت حساب","select",true,["فعال","غیرفعال"]],
        ["توضیحات","textarea"]
      ]
    },
    contacts: {
      title:"ایمیل و شماره‌ها",
      desc:"ثبت راه‌های ارتباطی",
      fields:[
        ["عنوان","text",true],
        ["نام شخص یا شرکت","text"],
        ["شماره تماس","text"],
        ["ایمیل","email"],
        ["توضیحات","textarea"]
      ]
    }
  };

  const NAV_ITEMS = [
    ["dashboard","داشبورد","dashboard"],
    ["production","تولیدات کارخانه","factory"],
    ["services","خدمات مشتریان","wrench"],
    ["transport","ترابری","truck"],
    ["employees","مدیریت کارکنان","users"],
    ["attendance","حضور و غیاب","clock"],
    ["inventory","مدیریت انبارها","boxes"],
    ["customers","مشتریان و سفارش‌ها","handshake"],
    ["quality","کنترل کیفیت","shield-check"],
    ["reports","گزارش‌ها","chart"],
    ["users","کاربران و سطح دسترسی","user-cog"],
    ["contacts","ایمیل و شماره‌ها","phone"],
    ["settings","تنظیمات","settings"]
  ];

  let data = {};
  let units = [];
  let current = "dashboard";
  let previousPages = [];
  let editingId = null;
  let calendarTarget = null;
  let calendarMonth = null;

  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    data = saved && typeof saved === "object" ? saved : {};
    units = normalizeTree(data.structure?.units || DEFAULT_UNITS);
  } catch (error) {
    console.error("خطا در خواندن اطلاعات:",error);
    data = {};
    units = normalizeTree(DEFAULT_UNITS);
  }

  function id() {
    return "rq_" + Date.now().toString(36) + Math.random().toString(36).slice(2,8);
  }

  function makeId() {
    return id();
  }

  function normalizeDigits(value) {
    return String(value ?? "").replace(/[۰-۹]/g,d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
      .replace(/[٠-٩]/g,d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
  }

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g,char => ({
      "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
    })[char]);
  }

  function toast(message) {
    let element = $("toast");
    if (!element) {
      element = document.createElement("div");
      element.id = "toast";
      element.className = "toast";
      document.body.appendChild(element);
    }
    element.textContent = message;
    element.classList.add("show");
    clearTimeout(element._timer);
    element._timer = setTimeout(() => element.classList.remove("show"),2800);
  }

  function rows(key) {
    if (!Array.isArray(data[key])) data[key] = [];
    return data[key];
  }

  function saveData() {
    try {
      data.structure = {units};
      localStorage.setItem(STORE_KEY,JSON.stringify(data));
      return true;
    } catch (error) {
      console.error("خطا در ذخیره اطلاعات:",error);
      toast("ذخیره اطلاعات انجام نشد. فضای ذخیره‌سازی را بررسی کنید.");
      return false;
    }
  }

  function persistTree() {
    data.structure = {units};
    return saveData();
  }

  function normalizeTree(list) {
    if (!Array.isArray(list)) return [];
    return list.filter(item => item && typeof item === "object").map(item => ({
      id:String(item.id || makeId()),
      title:String(item.title || "واحد جدید"),
      children:normalizeTree(item.children)
    }));
  }

  function flattenUnits(list = units) {
    const result = [];
    for (const unit of list) {
      result.push(unit);
      result.push(...flattenUnits(unit.children || []));
    }
    return result;
  }

  function findUnit(unitId,list = units,parent = null) {
    for (const unit of list) {
      if (unit.id === unitId) return {unit,list,parent};
      const found = findUnit(unitId,unit.children || [],unit);
      if (found) return found;
    }
    return null;
  }

  function unitFor(value) {
    return flattenUnits().find(unit => unit.id === value) || null;
  }

  function belongsToOffice(value,list = units,inOffice = false) {
    for (const unit of list) {
      const insideOffice = inOffice || unit.id === "office";
      if (unit.id === value) return insideOffice;
      if (belongsToOffice(value,unit.children || [],insideOffice)) return true;
    }
    return false;
  }

  function isPieceModule(value = current) {
    if (value === "production" || value === "services") return true;
    return Boolean(unitFor(value) && !belongsToOffice(value));
  }

  function moduleKey(value = current) {
    return definitions[value] ? value : "unit_" + value;
  }

  function moduleTitle(value = current) {
    return definitions[value]?.title || unitFor(value)?.title || value;
  }

  function getCustomerPieces(customer) {
    return rows("customers")
      .filter(item => item["نام مشتری"] === customer && item["نام قطعه"])
      .map(item => item["نام قطعه"]);
  }

  function jalaliParts(date = new Date(),timeZone = "Asia/Tehran") {
    const parts = new Intl.DateTimeFormat("en-US-u-ca-persian",{
      timeZone,year:"numeric",month:"numeric",day:"numeric"
    }).formatToParts(date);
    return {
      year:Number(parts.find(p => p.type === "year")?.value),
      month:Number(parts.find(p => p.type === "month")?.value),
      day:Number(parts.find(p => p.type === "day")?.value)
    };
  }

  function jalaliToday() {
    const p = jalaliParts();
    return `${p.year}/${String(p.month).padStart(2,"0")}/${String(p.day).padStart(2,"0")}`;
  }

  function currentTime() {
    return new Intl.DateTimeFormat("en-GB",{
      timeZone:"Asia/Tehran",hour:"2-digit",minute:"2-digit",hour12:false
    }).format(new Date());
  }

  function formatDate(date) {
    return new Intl.DateTimeFormat("fa-IR",{
      timeZone:"Asia/Tehran",year:"numeric",month:"long",day:"numeric",
      weekday:"long"
    }).format(date);
  }

  function jalaliToISO(value) {
    const match = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(value);
    if (!match) return "";
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (month < 1 || month > 12 || day < 1 || day > 31) return "";

    const start = new Date(Date.UTC(year + 621,2,20));
    const candidate = new Date(start);
    candidate.setUTCDate(candidate.getUTCDate() + (month - 1) * 30 + day - 1);
    const result = new Intl.DateTimeFormat("en-CA-u-ca-gregory",{
      timeZone:"UTC",year:"numeric",month:"2-digit",day:"2-digit"
    }).format(candidate);
    return result;
  }

  function pieceStatus(record) {
    if (record.sentAt || record["وضعیت"] === "ارسال شد") return "ارسال شد";
    const route = Array.isArray(record.route) ? record.route : [];
    const history = Array.isArray(record.workflow) ? record.workflow : [];
    if (!route.length) return "مسیر تعریف نشده";
    const completed = route.every(stage => {
      const last = [...history].reverse().find(item => item.stage === stage);
      return last && last.status === "انجام‌شده";
    });
    if (completed) return "آماده ارسال";
    const active = [...history].reverse().find(item => item.status === "در حال انجام");
    return active ? `در حال انجام: ${active.stage}` : "در انتظار شروع";
  }

  function syncPieceStatus(record) {
    const status = pieceStatus(record);
    record["وضعیت گردش"] = status;
    if (status !== "ارسال شد") record["وضعیت"] = status;
    return status;
  }

  function makeOptions(values,selected) {
    return `<option value="">انتخاب کنید</option>` +
      values.map(value => `<option value="${esc(value)}" ${value === selected ? "selected" : ""}>${esc(value)}</option>`).join("");
  }

  function fieldControl(field,index,record = {}) {
    const [label,type,required,options] = field;
    const value = record[label] ?? "";
    const name = "f" + index;
    const req = required ? "required" : "";
    if (type === "textarea") {
      return `<textarea name="${name}" ${req}>${esc(value)}</textarea>`;
    }
    if (type === "select") {
      return `<select name="${name}" ${req}>${makeOptions(options || [],value)}</select>`;
    }
    if (type === "unit") {
      return `<select name="${name}" ${req}>${makeOptions(flattenUnits().map(x => x.title),value)}</select>`;
    }
    if (type === "customer") {
      return `<select name="${name}" ${req} data-customer-select>${makeOptions(rows("customers").map(x => x["نام مشتری"]).filter(Boolean),value)}</select>`;
    }
    if (type === "customerPiece") {
      return `<select name="${name}" ${req} data-piece-select>${makeOptions(getCustomerPieces(record["نام مشتری"]),value)}</select>`;
    }
    if (type === "employee") {
      return `<select name="${name}" ${req}>${makeOptions(rows("employees").map(x => `${x["نام"] || ""} ${x["نام خانوادگی"] || ""}`.trim()).filter(Boolean),value)}</select>`;
    }
    if (type === "jalali") {
      return `<div class="jalali-field"><input name="${name}" value="${esc(value)}" placeholder="۱۴۰۵/۰۱/۰۱" ${req}><button type="button" class="calendar-open" data-calendar="${name}">▦</button></div>`;
    }
    return `<input name="${name}" type="${type === "number" ? "number" : type === "email" ? "email" : type === "time" ? "time" : "text"}" value="${esc(value)}" ${type === "number" ? 'min="0" step="any"' : ""} ${req}>`;
  }

  function on(idValue,event,handler) {
    const element = $(idValue);
    if (element) element.addEventListener(event,handler);
  }

  function navigate(page,push = true) {
    if (push && current !== page) previousPages.push(current);
    current = page;
    editingId = null;
    closeCalendar();

    const dashboard = $("dashboardView");
    const module = $("moduleView");
    const settings = $("settingsView");
    const report = $("reportsView");

    if (dashboard) dashboard.hidden = page !== "dashboard";
    if (module) module.hidden = !definitions[page] && !unitFor(page);
    if (settings) settings.hidden = page !== "settings";
    if (report) report.hidden = page !== "reports";

    if (page === "dashboard") renderDashboard();
    else if (page === "settings") renderSettings();
    else if (page === "reports") renderReports();
    else renderModule();

    const title = $("pageTitle");
    if (title) title.textContent = page === "dashboard" ? "داشبورد" : page === "settings" ? "تنظیمات" : moduleTitle(page);

    document.querySelectorAll("[data-page]").forEach(item => {
      item.classList.toggle("active",item.dataset.page === page);
    });
    $("backButton")?.classList.toggle("hidden",previousPages.length === 0);
    $("sidebar")?.classList.remove("open");
  }

  function goBack() {
    const page = previousPages.pop() || "dashboard";
    navigate(page,false);
    $("backButton")?.classList.toggle("hidden",previousPages.length === 0);
  }

  function renderNav() {
    const nav = $("sidebarNav");
    if (!nav) return;
    const items = [...NAV_ITEMS];
    for (const unit of units) {
      items.push([unit.id,unit.title,"layers"]);
    }
    nav.innerHTML = items.map(([page,title,icon]) => `
      <button type="button" class="nav-item" data-page="${esc(page)}">
        <span class="nav-icon" data-icon="${esc(icon)}"></span>
        <span>${esc(title)}</span>
      </button>`).join("");
  }

  function renderDashboard() {
    const root = $("dashboardView");
    if (!root) return;
    const totalProduction = rows("production").length;
    const totalServices = rows("services").length;
    const totalEmployees = rows("employees").length;
    const pending = [...rows("production"),...rows("services")]
      .filter(item => !item.sentAt && pieceStatus(item) !== "آماده ارسال").length;

    root.innerHTML = `
      <div class="dashboard-welcome">
        <h2>مدیریت هوشمند کارخانه</h2>
        <p id="todayLabel"></p>
      </div>
      <div class="dashboard-stats">
        <div class="stat-card"><span>تولیدات کارخانه</span><strong>${fa(totalProduction)}</strong></div>
        <div class="stat-card"><span>خدمات مشتریان</span><strong>${fa(totalServices)}</strong></div>
        <div class="stat-card"><span>کارکنان</span><strong>${fa(totalEmployees)}</strong></div>
        <div class="stat-card"><span>قطعات در گردش</span><strong>${fa(pending)}</strong></div>
      </div>
      <div class="dashboard-section">
        <h3>دسترسی سریع</h3>
        <div class="dashboard-actions">
          ${NAV_ITEMS.filter(item => !["dashboard","settings","reports"].includes(item[0]))
            .map(([page,title]) => `<button type="button" class="dashboard-action" data-page="${esc(page)}">${esc(title)}</button>`).join("")}
        </div>
      </div>
      <div class="dashboard-section">
        <h3>واحدهای کارخانه</h3>
        <div class="dashboard-actions">
          ${units.map(unit => `<button type="button" class="dashboard-action" data-page="${esc(unit.id)}">${esc(unit.title)}</button>`).join("")}
        </div>
      </div>`;
    updateDate();
  }

  function renderModule() {
    const root = $("moduleView");
    if (!root) return;
    const key = moduleKey();
    const list = rows(key);
    const definition = definitions[current];
    const title = moduleTitle();
    const query = normalizeDigits($("searchInput")?.value || "").trim().toLowerCase();

    root.innerHTML = `
      <div class="module-heading">
        <div><h2>${esc(title)}</h2><p>${esc(definition?.desc || "مدیریت اطلاعات این واحد")}</p></div>
        <button type="button" class="btn btn-primary" id="moduleAddBtn">افزودن اطلاعات +</button>
      </div>
      <div class="module-summary">تعداد رکوردها: ${fa(list.length)}</div>
      <div class="record-list">
        ${list.filter(record => !query || JSON.stringify(record).toLowerCase().includes(query))
          .map(record => renderRecord(record)).join("") || `<div class="empty-state">هنوز اطلاعاتی ثبت نشده است.</div>`}
      </div>`;
    on("moduleAddBtn","click",() => openForm());
  }

  function renderRecord(record) {
    const title = record["نام قطعه"] || record["نام مشتری"] || record["نام کالا"] ||
      record["شرح مأموریت"] || record["نام"] || record["عنوان"] || record["نام قطعه یا فعالیت"] || "رکورد";
    const status = record["وضعیت گردش"] || record["وضعیت"] || "";
    const workflow = isPieceModule() ? `
      <button type="button" class="btn btn-outline" data-workflow="${esc(record.id)}">گردش قطعه</button>` : "";
    const serviceExit = current === "services" ? `
      <button type="button" class="btn btn-outline" data-service-exit="${esc(record.id)}">ثبت خروج</button>
      ${record.sentAt ? `<span class="sent-stamp">ارسال شد</span>` : ""}` : "";
    return `
      <article class="record-card">
        <div class="record-card-main">
          <h3>${esc(title)}</h3>
          <p>${esc(record["کد قطعه"] || record["شماره تماس"] || record["واحد محل کار"] || "")}</p>
          ${status ? `<span class="record-status">${esc(status)}</span>` : ""}
        </div>
        <div class="record-card-actions">
          ${workflow}${serviceExit}
          <button type="button" class="btn btn-outline" data-edit="${esc(record.id)}">ویرایش</button>
          <button type="button" class="btn btn-danger" data-delete="${esc(record.id)}">حذف</button>
        </div>
      </article>`;
  }

  function renderReports() {
    const root = $("reportsView");
    if (!root) return;
    const keys = Object.keys(definitions);
    root.innerHTML = `
      <h2>گزارش اطلاعات سامانه</h2>
      <div class="report-grid">
        ${keys.map(key => `<div class="stat-card"><span>${esc(definitions[key].title)}</span><strong>${fa(rows(key).length)}</strong></div>`).join("")}
      </div>`;
  }

  function openForm(recordId = null) {
    const dialog = $("recordDialog");
    const form = $("recordForm");
    const fieldsRoot = $("formFields");
    if (!dialog || !form || !fieldsRoot) return;
    editingId = recordId;
    const record = recordId ? rows(moduleKey()).find(item => item.id === recordId) || {} : {};
    const fields = definitions[current]?.fields || [
      ["عنوان","text",true],["مسئول","text"],["توضیحات","textarea"]
    ];
    fieldsRoot.innerHTML = fields.map((field,index) => `
      <label class="form-field"><span>${esc(field[0])}${field[2] ? " *" : ""}</span>
      ${fieldControl(field,index,record)}</label>`).join("");
    form.querySelectorAll("[data-calendar]").forEach(button => {
      button.addEventListener("click",() => openCalendar(button.dataset.calendar));
    });
    const customer = form.querySelector("[data-customer-select]");
    if (customer) customer.addEventListener("change",() => updateCustomerPieceSelect(customer));
    dialog.hidden = false;
  }

  function closeForm() {
    const dialog = $("recordDialog");
    if (dialog) dialog.hidden = true;
    editingId = null;
  }

  function validateAttendance(record) {
    const start = record["ساعت شروع مرخصی"];
    const end = record["ساعت پایان مرخصی"];
    if (start && end && end <= start) {
      toast("ساعت پایان مرخصی باید بعد از ساعت شروع باشد.");
      return false;
    }
    return true;
  }

  function submitForm(event) {
    event.preventDefault();
    const fields = definitions[current]?.fields || [
      ["عنوان","text",true],["مسئول","text"],["توضیحات","textarea"]
    ];
    const form = $("recordForm");
    if (!form) return;

    const wasEditing = Boolean(editingId);
    const formData = new FormData(form);
    const record = {};

    for (let index = 0; index < fields.length; index++) {
      const field = fields[index];
      let value = formData.get("f" + index) ?? "";

      if (field[1] === "jalali") {
        const raw = normalizeDigits(value).trim().replace(/-/g,"/");
        if (raw && !/^\d{4}\/\d{1,2}\/\d{1,2}$/.test(raw)) {
          toast("تاریخ را به شکل سال/ماه/روز وارد کنید.");
          return;
        }
        value = raw ? jalaliToISO(raw) : "";
        if (raw && !value) {
          toast("تاریخ واردشده معتبر نیست.");
          return;
        }
      }

      if (field[1] === "number" && value !== "") {
        value = normalizeDigits(value);
        const numeric = Number(value);
        if (!Number.isFinite(numeric) || numeric < 0) {
          toast("مقادیر عددی باید معتبر و غیرمنفی باشند.");
          return;
        }
        value = numeric;
      }
      record[field[0]] = value;
    }

    if (current === "services") {
      if (!record["نام مشتری"]) {
        toast("ابتدا مشتری را انتخاب کنید.");
        return;
      }
      if (!getCustomerPieces(record["نام مشتری"]).includes(record["نام قطعه"])) {
        toast("قطعه انتخاب‌شده متعلق به این مشتری نیست.");
        return;
      }
    }

    if (current === "attendance") {
      if (!validateAttendance(record)) return;
      const employee = rows("employees").find(x =>
        `${x["نام"] || ""} ${x["نام خانوادگی"] || ""}`.trim() === record["نام و نام خانوادگی"]
      );
      if (employee) {
        record["کد پرسنلی"] = employee["کد پرسنلی"] || record["کد پرسنلی"];
        record["واحد"] = employee["واحد محل کار"] || record["واحد"];
      }
    }

    const key = moduleKey(current);
    const list = rows(key);
    let savedRecord;

    if (wasEditing) {
      const index = list.findIndex(item => item.id === editingId);
      if (index < 0) {
        toast("رکورد پیدا نشد.");
        return;
      }
      savedRecord = {...list[index],...record,updatedAt:now()};

      if (current === "services") {
        savedRecord["تاریخ ورود"] = list[index]["تاریخ ورود"] || jalaliToday();
        savedRecord["ساعت ورود"] = list[index]["ساعت ورود"] || currentTime();
      }
      list[index] = savedRecord;
    } else {
      savedRecord = {id:id(),...record,createdAt:now()};
      if (isPieceModule()) {
        savedRecord.route = [];
        savedRecord.workflow = [];
      }
      if (current === "services") {
        savedRecord["تاریخ ورود"] = jalaliToday();
        savedRecord["ساعت ورود"] = currentTime();
        savedRecord["تاریخ خروج"] = "";
        savedRecord["ساعت خروج"] = "";
        savedRecord["وضعیت خدمات"] = "در انتظار فرآیند";
        savedRecord.sentAt = null;
      }
      list.push(savedRecord);
    }

    if (isPieceModule()) syncPieceStatus(savedRecord);
    data[key] = list;

    if (saveData()) {
      closeForm();
      renderModule();
      renderDashboard();
      toast(wasEditing ? "اطلاعات ویرایش شد." : "اطلاعات ثبت شد.");
    }
  }

  function registerServiceExit(recordId) {
    const record = rows("services").find(x => x.id === recordId);
    if (!record) return;

    if (record.sentAt) {
      alert(
        "این سفارش قبلاً خارج شده است.\n" +
        "شرکت مقصد: " + (record["شرکت مقصد"] || "ثبت نشده") + "\n" +
        "تحویل‌گیرنده: " + (record["تحویل‌گیرنده"] || "ثبت نشده") + "\n" +
        "تاریخ: " + (record["تاریخ خروج"] || "") + "\n" +
        "ساعت: " + (record["ساعت خروج"] || "")
      );
      return;
    }

    const company = prompt("نام شرکت مقصد:");
    if (company === null) return;
    if (!company.trim()) {
      toast("نام شرکت مقصد را وارد کنید.");
      return;
    }

    const receiver = prompt("نام تحویل‌گیرنده:");
    if (receiver === null) return;
    if (!receiver.trim()) {
      toast("نام تحویل‌گیرنده را وارد کنید.");
      return;
    }

    if (!confirm("خروج این قطعه ثبت شود؟")) return;

    record["شرکت مقصد"] = company.trim();
    record["تحویل‌گیرنده"] = receiver.trim();
    record["تاریخ خروج"] = jalaliToday();
    record["ساعت خروج"] = currentTime();
    record["وضعیت خدمات"] = "خروج ثبت شده";
    record.sentAt = now();
    record["وضعیت"] = "ارسال شد";
    record.updatedAt = now();

    if (saveData()) {
      toast("خروج قطعه با موفقیت ثبت شد.");
      renderModule();
      renderDashboard();
    }
  }

  function deleteRecord(recordId) {
    if (!confirm("از حذف این اطلاعات مطمئن هستید؟")) return;
    const key = moduleKey(current);
    data[key] = rows(key).filter(item => item.id !== recordId);
    if (saveData()) {
      toast("اطلاعات حذف شد.");
      renderModule();
      renderDashboard();
    }
  }

  function allStages() {
    return flattenUnits()
      .filter(unit => unit.id !== "office" && !belongsToOffice(unit.id))
      .map(unit => unit.title);
  }

  function showWorkflowHistory(record) {
    const history = Array.isArray(record.workflow) ? record.workflow : [];
    const route = Array.isArray(record.route) ? record.route : [];
    const routeText = route.length
      ? route.map((stage,index) => `${index + 1}. ${stage}`).join("\n")
      : "مسیر هنوز تعریف نشده است";

    const historyText = history.length
      ? history.map((step,index) =>
        `${index + 1}. ${step.stage} | ${step.jalaliDate} ${step.time || ""}\n` +
        `مسئول: ${step.operator || "ثبت نشده"} | وضعیت: ${step.status}\n` +
        `ورودی: ${step.quantityIn || 0} | خروجی: ${step.quantityOut || 0}\n` +
        `سالم: ${step.good || 0} | معیوب: ${step.defective || 0} | ضایعات: ${step.scrap || 0}`
      ).join("\n\n") : "هنوز عملیاتی ثبت نشده است";

    const remaining = route.filter(stage => {
      const last = [...history].reverse().find(item => item.stage === stage);
      return !last || last.status !== "انجام‌شده";
    });

    alert(
      `پرونده قطعه: ${record["نام قطعه"] || record["نام قطعه یا فعالیت"] || "بدون نام"}\n` +
      `کد: ${record["کد قطعه"] || "ثبت نشده"}\nوضعیت: ${pieceStatus(record)}\n\n` +
      `مسیر تعریف‌شده:\n${routeText}\n\nمراحل باقی‌مانده:\n` +
      `${remaining.join("، ") || "همه مراحل تکمیل شده‌اند"}\n\nسوابق عملیات:\n${historyText}`
    );
  }

  function editRoute(record) {
    const stages = allStages();
    const currentRoute = Array.isArray(record.route) ? record.route : [];
    const answer = prompt(
      "مسیر مراحل را با نام دقیق وارد کنید. هر مرحله را با ویرگول جدا کنید.\n\n" +
      "مراحل قابل انتخاب:\n" + stages.map((x,i) => `${i + 1}. ${x}`).join("\n") +
      "\n\nمسیر فعلی:\n" + currentRoute.join("، ") + "\n\nمسیر جدید:"
    );
    if (answer === null) return;

    const newRoute = answer.split(/[،,]/).map(x => x.trim()).filter(Boolean);
    const invalid = newRoute.find(stage => !stages.includes(stage));
    if (invalid) {
      toast("مرحله «" + invalid + "» در فهرست واحدهای تولیدی وجود ندارد.");
      return;
    }
    if (new Set(newRoute).size !== newRoute.length) {
      toast("نام یک مرحله را بیش از یک بار وارد نکنید.");
      return;
    }
    if (!newRoute.length && !confirm("مسیر قطعه خالی شود؟")) return;

    record.route = newRoute;
    record.sentAt = null;
    record["تاریخ ارسال"] = "";
    record["ساعت ارسال"] = "";
    syncPieceStatus(record);
    record.updatedAt = now();

    if (saveData()) {
      toast("مسیر گردش قطعه ذخیره شد.");
      renderModule();
    }
  }

  function registerWorkflowStep(record) {
    const route = Array.isArray(record.route) ? record.route : [];
    if (!route.length) {
      toast("ابتدا مسیر گردش قطعه را تعریف کنید.");
      return;
    }

    const stageChoice = prompt(
      "نام دقیق مرحله موردنظر را وارد کنید:\n\n" +
      route.map((stage,index) => `${index + 1}. ${stage}`).join("\n")
    );
    if (!stageChoice) return;
    const stage = route.find(item => item === stageChoice.trim());
    if (!stage) {
      toast("این مرحله در مسیر تعریف‌شده قطعه نیست.");
      return;
    }

    const prompts = [
      ["تعداد ورودی این مرحله:",0],
      ["وزن ورودی این مرحله:",1],
      ["تعداد خروجی این مرحله:",2],
      ["وزن خروجی این مرحله:",3],
      ["تعداد قطعات سالم:",4],
      ["تعداد قطعات معیوب:",5],
      ["تعداد ضایعات:",6]
    ];
    const numbers = [];
    for (const [label] of prompts) {
      const value = prompt(label);
      if (value === null) return;
      numbers.push(Number(normalizeDigits(value)));
    }
    if (numbers.some(x => !Number.isFinite(x) || x < 0)) {
      toast("مقادیر تعداد و وزن باید عدد معتبر و غیرمنفی باشند.");
      return;
    }

    const operator = prompt("نام مسئول یا اپراتور:");
    if (operator === null) return;
    const status = prompt(
      "وضعیت این مرحله را وارد کنید:\nانجام‌شده\nدر حال انجام\nنیازمند اصلاح",
      "انجام‌شده"
    );
    if (status === null) return;
    const allowed = ["انجام‌شده","در حال انجام","نیازمند اصلاح"];
    if (!allowed.includes(status.trim())) {
      toast("وضعیت واردشده معتبر نیست.");
      return;
    }

    if (!Array.isArray(record.workflow)) record.workflow = [];
    record.workflow.push({
      id:id(),stage,
      quantityIn:numbers[0],weightIn:numbers[1],
      quantityOut:numbers[2],weightOut:numbers[3],
      good:numbers[4],defective:numbers[5],scrap:numbers[6],
      operator:operator.trim(),status:status.trim(),
      timestamp:now(),jalaliDate:jalaliToday(),time:currentTime()
    });

    record["سالن فعلی"] = stage;
    record.sentAt = null;
    record["تاریخ ارسال"] = "";
    record["ساعت ارسال"] = "";
    record.updatedAt = now();
    syncPieceStatus(record);

    if (saveData()) {
      toast("عملیات مرحله ثبت شد.");
      renderModule();
      showWorkflowHistory(record);
    }
  }

  function sendPiece(record) {
    if (pieceStatus(record) !== "آماده ارسال") {
      toast("تا تکمیل تمام مراحل، امکان ثبت ارسال وجود ندارد.");
      return;
    }

    const company = prompt("نام شرکت مقصد یا محل تحویل:");
    if (company === null) return;
    if (!company.trim()) {
      toast("نام شرکت مقصد را وارد کنید.");
      return;
    }
    const receiver = prompt("نام تحویل‌گیرنده یا مسئول ارسال:");
    if (receiver === null) return;
    if (!receiver.trim()) {
      toast("نام تحویل‌گیرنده را وارد کنید.");
      return;
    }

    record.sentAt = now();
    record["تاریخ ارسال"] = jalaliToday();
    record["ساعت ارسال"] = currentTime();
    record["شرکت مقصد"] = company.trim();
    record["تحویل‌گیرنده"] = receiver.trim();
    record["وضعیت"] = "ارسال شد";
    record.updatedAt = now();

    if (saveData()) {
      toast("ارسال قطعه ثبت شد.");
      renderModule();
    }
  }

  function openWorkflow(recordId) {
    if (!isPieceModule()) return;
    const record = rows(moduleKey(current)).find(item => item.id === recordId);
    if (!record) return;

    const action = prompt(
      "مدیریت گردش قطعه\n\nوضعیت فعلی: " + pieceStatus(record) +
      "\n\n۱ - تعریف یا ویرایش مسیر مراحل\n۲ - ثبت عملیات یک مرحله\n" +
      "۳ - مشاهده پرونده و سوابق\n۴ - ثبت ارسال قطعه\n\nشماره عملیات:"
    );
    if (action === "1") editRoute(record);
    else if (action === "2") registerWorkflowStep(record);
    else if (action === "3") showWorkflowHistory(record);
    else if (action === "4") sendPiece(record);
  }

  function manageUnitTree(action,unitId = "") {
    if (action === "add-root" || action === "add-child") {
      const title = prompt(action === "add-root" ? "نام واحد اصلی جدید:" : "نام زیرواحد جدید:");
      if (title === null || !title.trim()) return;

      const newUnit = {id:makeId(),title:title.trim(),children:[]};
      if (action === "add-root") units.push(newUnit);
      else {
        const found = findUnit(unitId);
        if (!found) return;
        found.unit.children.push(newUnit);
      }
    } else {
      const found = findUnit(unitId);
      if (!found) return;

      if (action === "rename") {
        const title = prompt("نام جدید واحد:",found.unit.title);
        if (title === null || !title.trim()) return;
        found.unit.title = title.trim();
      } else if (action === "delete") {
        const count = countTree(found.unit);
        if (!confirm(
          `واحد «${found.unit.title}» و ${count - 1} زیرمجموعه حذف شود؟\n` +
          "اطلاعات ثبت‌شده قبلی حذف نخواهد شد."
        )) return;
        found.list.splice(found.list.findIndex(x => x.id === unitId),1);
      }
    }

    if (persistTree()) {
      toast("ساختار واحدها ذخیره شد.");
      renderSettings();
      renderNav();
      renderDashboard();
      if (unitFor(current) || definitions[current]) renderModule();
    }
  }

  function countTree(unit) {
    return 1 + (unit.children || []).reduce((sum,child) => sum + countTree(child),0);
  }

  function renderTree(list = units,depth = 0) {
    return list.map(unit => `
      <div class="settings-unit" style="margin-right:${depth * 18}px">
        <div class="settings-unit-heading">
          <strong>${esc(unit.title)}</strong>
          <span class="settings-unit-actions">
            <button type="button" class="btn btn-outline"
              data-tree-action="add-child" data-unit-id="${esc(unit.id)}">زیرواحد +</button>
            <button type="button" class="btn btn-outline"
              data-tree-action="rename" data-unit-id="${esc(unit.id)}">تغییر نام</button>
            <button type="button" class="btn btn-danger"
              data-tree-action="delete" data-unit-id="${esc(unit.id)}">حذف</button>
            <button type="button" class="btn btn-outline"
              data-page="${esc(unit.id)}">ورود</button>
          </span>
        </div>
        ${unit.children?.length ? renderTree(unit.children,depth + 1) : ""}
      </div>`).join("");
  }

  function downloadBackup() {
    const backup = {
      application:"RQ FACTORY",version:5,exportedAt:now(),data
    };
    const blob = new Blob([JSON.stringify(backup,null,2)],{
      type:"application/json;charset=utf-8"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "RQ-FACTORY-backup.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url),1000);
    toast("فایل پشتیبان آماده شد.");
  }

  function importBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const incoming = parsed.data || parsed;
        if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) {
          throw new Error("فرمت نامعتبر");
        }

        for (const key of Object.keys(incoming)) {
          if (key === "structure") continue;
          if (!Array.isArray(incoming[key])) continue;

          const map = new Map(rows(key)
            .filter(item => item && item.id).map(item => [item.id,item]));

          incoming[key].forEach(item => {
            if (!item || typeof item !== "object") return;
            const recordId = item.id || id();
            map.set(recordId,{...map.get(recordId),...item,id:recordId});
          });
          data[key] = [...map.values()];
        }

        if (incoming.structure?.units) {
          units = normalizeTree(incoming.structure.units);
          data.structure = {units};
        }

        if (saveData()) {
          toast("نسخه پشتیبان بازیابی شد.");
          navigate(current,false);
        }
      } catch(error) {
        console.error(error);
        toast("فایل پشتیبان معتبر نیست.");
      }
      if ($("importFile")) $("importFile").value = "";
    };
    reader.readAsText(file);
  }

  function openCalendar(inputId) {
    const input = $(inputId);
    if (!input) return;
    closeCalendar();
    calendarTarget = input;

    const normalized = normalizeDigits(input.value).replace(/-/g,"/");
    const match = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(normalized);
    const today = jalaliParts(new Date(),"Asia/Tehran");
    calendarMonth = match
      ? {year:Number(match[1]),month:Number(match[2])}
      : {year:today.year,month:today.month};
    renderCalendar();
  }

  function closeCalendar() {
    document.querySelector(".jalali-calendar")?.remove();
    calendarTarget = null;
  }

  function daysInJalaliMonth(year,month) {
    if (month >= 1 && month <= 6) return 31;
    if (month >= 7 && month <= 11) return 30;
    if (month !== 12) return 0;
    const currentStart = jalaliToISO(`${year}/12/01`);
    const nextStart = jalaliToISO(`${year + 1}/01/01`);
    if (!currentStart || !nextStart) return 29;
    return (Date.parse(nextStart + "T00:00:00Z") -
      Date.parse(currentStart + "T00:00:00Z")) / 86400000;
  }

  function renderCalendar() {
    if (!calendarTarget || !calendarMonth) return;
    const {year,month} = calendarMonth;
    const firstISO = jalaliToISO(`${year}/${month}/01`);
    if (!firstISO) {
      toast("ساخت تقویم برای این ماه ممکن نیست.");
      return;
    }

    const first = new Date(firstISO + "T00:00:00Z");
    const offset = (first.getUTCDay() + 1) % 7;
    const days = daysInJalaliMonth(year,month);
    const names = ["ش","ی","د","س","چ","پ","ج"];
    const cells = [];

    for (let i = 0; i < offset; i++) cells.push("<span></span>");
    for (let day = 1; day <= days; day++) {
      cells.push(`<button type="button" data-day="${day}">${fa(day)}</button>`);
    }

    const calendar = document.createElement("div");
    calendar.className = "jalali-calendar";
    calendar.innerHTML = `
      <div class="calendar-header">
        <button type="button" data-month="-1">‹</button>
        <strong>${fa(year)}/${fa(month)}</strong>
        <button type="button" data-month="1">›</button>
      </div>
      <div class="calendar-grid">
        ${names.map(name => `<span class="calendar-weekday">${name}</span>`).join("")}
        ${cells.join("")}
      </div>`;
    calendarTarget.parentElement.appendChild(calendar);

    calendar.querySelectorAll("[data-month]").forEach(button => {
      button.addEventListener("click",() => {
        let next = month + Number(button.dataset.month);
        let nextYear = year;
        if (next < 1) { next = 12; nextYear--; }
        if (next > 12) { next = 1; nextYear++; }
        calendarMonth = {year:nextYear,month:next};
        renderCalendar();
      });
    });

    calendar.querySelectorAll("[data-day]").forEach(button => {
      button.addEventListener("click",() => {
        if (!calendarTarget) return;
        calendarTarget.value =
          `${calendarMonth.year}/${String(calendarMonth.month).padStart(2,"0")}/${String(button.dataset.day).padStart(2,"0")}`;
        calendarTarget.dispatchEvent(new Event("change",{bubbles:true}));
        closeCalendar();
      });
    });
  }

  function renderSettings() {
    const el = $("settingsView");
    if (!el) return;
    el.querySelector(".rq-settings-extra")?.remove();

    const panel = document.createElement("div");
    panel.className = "rq-settings-extra";
    panel.innerHTML = `
      <div class="settings-card">
        <h3>ساختار درختی واحدهای کارخانه</h3>
        <p>می‌توانی واحد اصلی و زیرواحدهای نامحدود تعریف کنی، نام آن‌ها را تغییر بدهی یا حذف کنی.</p>
        <button type="button" class="btn btn-primary" data-tree-action="add-root">
          افزودن واحد اصلی +
        </button>
        <div class="rq-unit-tree">${renderTree()}</div>
      </div>
      <div class="settings-card">
        <h3>پشتیبان‌گیری</h3>
        <p>برای نگهداری اطلاعات، به‌صورت دوره‌ای فایل پشتیبان دریافت کنید.</p>
        <button type="button" class="btn btn-primary" id="extraBackup">
          دریافت پشتیبان
        </button>
      </div>`;
    el.appendChild(panel);
    on("extraBackup","click",downloadBackup);
  }

  function ensureDefaultOfficeUnits() {
    let changed = false;
    let office = units.find(unit => unit.id === "office");

    if (!office) {
      office = {
        id:"office",
        title:"اداری",
        children:[
          {id:"production-manager",title:"مدیر تولید",children:[]},
          {id:"human-resources",title:"نیروی انسانی",children:[]},
          {id:"planning",title:"برنامه‌ریزی",children:[]}
        ]
      };
      units.push(office);
      changed = true;
    } else {
      office.children = Array.isArray(office.children) ? office.children : [];
      const defaults = [
        ["production-manager","مدیر تولید"],
        ["human-resources","نیروی انسانی"],
        ["planning","برنامه‌ریزی"]
      ];
      for (const [unitId,title] of defaults) {
        if (!office.children.some(child => child.id === unitId)) {
          office.children.push({id:unitId,title,children:[]});
          changed = true;
        }
      }
    }
    return changed;
  }

  function updateDate() {
    const el = $("todayLabel");
    if (el) el.textContent = formatDate(new Date());
  }

  function updateCustomerPieceSelect(customerSelect) {
    const pieceSelect = $("formFields")?.querySelector("[data-piece-select]");
    if (!pieceSelect) return;
    pieceSelect.innerHTML = makeOptions(getCustomerPieces(customerSelect.value),"");
    pieceSelect.value = "";
  }

  function bindEvents() {
    document.addEventListener("click",event => {
      const target = event.target.closest("button");
      if (!target) return;

      if (target.dataset.treeAction) {
        manageUnitTree(target.dataset.treeAction,target.dataset.unitId || "");
        return;
      }
      if (target.dataset.page) {
        navigate(target.dataset.page);
        return;
      }
      if (target.dataset.edit) {
        openForm(target.dataset.edit);
        return;
      }
      if (target.dataset.delete) {
        deleteRecord(target.dataset.delete);
        return;
      }
      if (target.dataset.workflow) {
        openWorkflow(target.dataset.workflow);
        return;
      }
      if (target.dataset.serviceExit) {
        registerServiceExit(target.dataset.serviceExit);
        return;
      }
      if (target.dataset.calendar) {
        openCalendar(target.dataset.calendar);
      }
    });

    on("menuToggle","click",() => {
      const sidebar = $("sidebar");
      sidebar?.classList.toggle("open");
      $("menuToggle")?.setAttribute("aria-expanded",
        sidebar?.classList.contains("open") ? "true" : "false");
    });

    on("backButton","click",goBack);
    on("addRecordBtn","click",() => openForm());
    on("recordForm","submit",submitForm);
    on("closeDialog","click",closeForm);
    on("cancelForm","click",closeForm);
    on("searchInput","input",renderModule);
    on("exportBtn","click",downloadBackup);
    on("settingsExport","click",downloadBackup);

    on("importFile","change",event => importBackup(event.target.files?.[0]));

    on("clearDataBtn","click",() => {
      if (!confirm("تمام اطلاعات این دستگاه پاک شود؟ این کار قابل بازگشت نیست.")) return;
      data = {};
      units = normalizeTree(DEFAULT_UNITS);
      data.structure = {units};
      if (saveData()) {
        toast("اطلاعات پاک شد.");
        navigate("dashboard",false);
      }
    });

    on("recordDialog","click",event => {
      if (event.target === $("recordDialog")) closeForm();
    });

    document.addEventListener("click",event => {
      if (!event.target.closest(".jalali-field") &&
          !event.target.closest(".jalali-calendar")) closeCalendar();
    });
  }

  function init() {
    let structureChanged = false;

    if (!data.structure || !Array.isArray(data.structure.units)) {
      data.structure = data.structure || {};
      data.structure.units = units;
      structureChanged = true;
    }

    if (ensureDefaultOfficeUnits()) {
      structureChanged = true;
    }

    if (structureChanged) {
      data.structure.units = units;
      saveData();
    }

    updateDate();
    renderNav();
    bindEvents();
    navigate("dashboard",false);

    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      window.addEventListener("load",() => {
        navigator.serviceWorker.register("./sw.js").catch(console.warn);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded",init);
  } else {
    init();
  }
})();
