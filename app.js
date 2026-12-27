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
      desc:"بانک مرکزی اطلاعات پرسنل کارخانه",
      fields:[
        ["نام","text",true],
        ["نام خانوادگی","text",true],
        ["کد پرسنلی","text"],
        ["شماره تماس","tel"],
        ["سمت","text"],
        ["واحد محل کار","unit",true],
        ["تاریخ استخدام","jalali"],
        ["وضعیت همکاری","select",false,["فعال","غیرفعال","مرخصی"]],
        ["توضیحات","textarea"]
      ]
    },
    attendance: {
      title:"حضور و غیاب",
      desc:"ثبت وضعیت روزانه کارکنان",
      fields:[
        ["نام و نام خانوادگی","employee",true],
        ["کد پرسنلی","text"],
        ["واحد","unit"],
        ["تاریخ","jalali",true],
        ["وضعیت","select",true,["حاضر","غایب","مرخصی","مأموریت"]],
        ["ساعت شروع مرخصی","time"],
        ["ساعت پایان مرخصی","time"],
        ["توضیحات","textarea"]
      ]
    },
    inventory: {
      title:"مدیریت انبارها",
      desc:"ثبت کالاها و کنترل موجودی",
      fields:[
        ["نام کالا","text",true],
        ["کد کالا","text"],
        ["نام انبار","text"],
        ["موجودی","number"],
        ["واحد","text"],
        ["حداقل موجودی","number"],
        ["توضیحات","textarea"]
      ]
    },
    customers: {
      title:"مشتریان و سفارش‌ها",
      desc:"مدیریت مشتریان و قطعات متعلق به آن‌ها",
      fields:[
        ["نام مشتری","text",true],
        ["تلفن ثابت","tel"],
        ["موبایل","tel"],
        ["آدرس","textarea"],
        ["قطعات مشتری","textarea"],
        ["شرح سفارش","text"],
        ["تاریخ سفارش","jalali"],
        ["تعداد","number"],
        ["وزن","number"],
        ["وضعیت سفارش","select",false,
          ["جدید","در حال پیگیری","تکمیل‌شده","لغوشده"]]
      ]
    },
    quality: {
      title:"کنترل کیفیت",
      desc:"ثبت بازرسی و نتایج کنترل کیفیت",
      fields:[
        ["عنوان بازرسی","text",true],
        ["نام قطعه","text"],
        ["کد قطعه","text"],
        ["سالن","unit"],
        ["بازرس","text"],
        ["تعداد سالم","number"],
        ["تعداد معیوب","number"],
        ["تعداد ضایعات","number"],
        ["نتیجه","select",false,["تأیید","نیازمند اصلاح","رد"]],
        ["توضیحات","textarea"]
      ]
    },
    users: {
      title:"کاربران و سطح دسترسی",
      desc:"اطلاعات کاربران سامانه",
      fields:[
        ["نام کاربر","text",true],
        ["نام کاربری","text"],
        ["سمت","text"],
        ["واحد","unit"],
        ["وضعیت","select",false,["فعال","غیرفعال"]]
      ]
    },
    contacts: {
      title:"ایمیل و شماره‌ها",
      desc:"دفترچه تماس و ارتباطات",
      fields:[
        ["عنوان یا نام","text",true],
        ["شماره تماس","tel"],
        ["ایمیل","email"],
        ["واحد یا سمت","text"],
        ["توضیحات","textarea"]
      ]
    },
    reports: {
      title:"گزارش‌ها",
      desc:"مشاهده و خروجی گرفتن از اطلاعات ثبت‌شده",
      fields:[]
    }
  };

  let data = loadData();
  let units = normalizeTree(data.structure?.units || DEFAULT_UNITS);
  let current = "dashboard";
  let currentUnit = null;
  let editingId = null;
  let calendarTarget = null;
  let calendarMonth = null;
  let pageHistory = [];

  function loadData() {
    try {
      const value = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return value && typeof value === "object" && !Array.isArray(value)
        ? value : {};
    } catch {
      return {};
    }
  }

  function normalizeTree(list) {
    if (!Array.isArray(list)) return structuredClone(DEFAULT_UNITS);
    return list.filter(x => x && typeof x === "object").map(x => ({
      id:String(x.id || makeId()),
      title:String(x.title || "واحد جدید"),
      children:normalizeTree(x.children || [])
    }));
  }

  function makeId() {
    return "unit-" + Date.now().toString(36) +
      "-" + Math.random().toString(36).slice(2,7);
  }

  function persistTree() {
    data.structure = data.structure || {};
    data.structure.units = units;
    return saveData();
  }

  function saveData() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error(error);
      toast("ذخیره اطلاعات انجام نشد. فضای ذخیره‌سازی را بررسی کنید.");
      return false;
    }
  }

  function rows(key) {
    return Array.isArray(data[key]) ? data[key] : [];
  }

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
      "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
    })[c]);
  }

  function id() {
    return window.crypto?.randomUUID?.() ||
      "rq-" + Date.now() + "-" + Math.random().toString(36).slice(2);
  }

  function toast(message) {
    const el = $("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("show"),3000);
  }

  function on(elementId,event,callback) {
    $(elementId)?.addEventListener(event,callback);
  }

  function normalizeDigits(value) {
    return String(value ?? "")
      .replace(/[۰-۹]/g,d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
      .replace(/[٠-٩]/g,d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
  }

  function jalaliParts(date,timeZone = "UTC") {
    const parts = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn",{
      year:"numeric",month:"numeric",day:"numeric",timeZone
    }).formatToParts(date);
    const get = type => Number(parts.find(x => x.type === type)?.value);
    return {year:get("year"),month:get("month"),day:get("day")};
  }

  function jalaliToday() {
    const p = jalaliParts(new Date(),"Asia/Tehran");
    return `${p.year}/${String(p.month).padStart(2,"0")}/${String(p.day).padStart(2,"0")}`;
  }

  function currentTime() {
    return new Intl.DateTimeFormat("fa-IR",{
      timeZone:"Asia/Tehran",hour:"2-digit",minute:"2-digit",hour12:false
    }).format(new Date());
  }

  function jalaliToISO(value) {
    const normalized = normalizeDigits(value).trim().replace(/-/g,"/");
    const match = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(normalized);
    if (!match) return "";

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (month < 1 || month > 12 || day < 1 || day > 31) return "";

    const start = Date.UTC(year + 621,2,17);

    for (let offset = 0; offset <= 10; offset++) {
      const candidate = new Date(start + offset * 86400000);
      const p = jalaliParts(candidate);
      if (p.year !== year || p.month !== 1 || p.day !== 1) continue;

      const passedDays = month <= 6
        ? (month - 1) * 31 + day - 1
        : 186 + (month - 7) * 30 + day - 1;

      const result = new Date(candidate.getTime() + passedDays * 86400000);
      const check = jalaliParts(result);

      return check.year === year && check.month === month && check.day === day
        ? result.toISOString().slice(0,10) : "";
    }
    return "";
  }

  function isoToJalali(value) {
    if (!value) return "";
    const date = new Date(value.length === 10 ? value + "T12:00:00Z" : value);
    if (Number.isNaN(date.getTime())) return value;
    const p = jalaliParts(date);
    return `${p.year}/${String(p.month).padStart(2,"0")}/${String(p.day).padStart(2,"0")}`;
  }

  function formatDate(date) {
    return new Intl.DateTimeFormat("fa-IR-u-ca-persian",{
      dateStyle:"full",timeZone:"Asia/Tehran"
    }).format(date);
  }

  function moduleKey(key) {
    return definitions[key] ? key : "unit_" + key;
  }

  function flattenUnits(list = units,depth = 0,result = []) {
    list.forEach(unit => {
      result.push({...unit,depth});
      flattenUnits(unit.children || [],depth + 1,result);
    });
    return result;
  }

  function findUnit(value,list = units,parent = null) {
    for (const unit of list) {
      if (unit.id === value) return {unit,parent,list};
      const found = findUnit(value,unit.children || [],unit);
      if (found) return found;
    }
    return null;
  }

  function unitFor(value) {
    const found = findUnit(value);
    return found?.unit || null;
  }

  function unitOptions() {
    return flattenUnits().map(x => ({
      value:x.id,
      label:"　".repeat(x.depth) + x.title
    }));
  }

  function belongsToOffice(value,list = units,inOffice = false) {
    for (const unit of list) {
      const officeBranch = inOffice || unit.id === "office";
      if (unit.id === value) return officeBranch;
      if (belongsToOffice(value,unit.children || [],officeBranch)) return true;
    }
    return false;
  }

  function isPieceModule(value = current) {
    if (value === "production" || value === "services") return true;
    const unit = unitFor(value);
    return Boolean(unit && !belongsToOffice(value));
  }

  function fieldsForCurrent() {
    if (definitions[current]) return definitions[current].fields;
    return [
      ["نام قطعه یا فعالیت","text",true],
      ["کد قطعه","text"],
      ["تعداد ورودی","number"],
      ["وزن ورودی","number"],
      ["تعداد خروجی","number"],
      ["وزن خروجی","number"],
      ["مسئول یا اپراتور","text"],
      ["توضیحات","textarea"]
    ];
  }

  function allPages() {
    return [
      ["dashboard","داشبورد","⌂"],
      ...flattenUnits().map(unit => [unit.id,unit.title,"▦"]),
      ...Object.entries(definitions).map(([key,item]) => [key,item.title,"◈"]),
      ["settings","تنظیمات","⚙"]
    ];
  }

  function renderNav() {
    const items = allPages();
    const make = item => `
      <button type="button" class="nav-item ${current === item[0] ? "active" : ""}"
        data-page="${esc(item[0])}">
        <span class="nav-icon">${item[2]}</span>
        <span>${esc(item[1])}</span>
      </button>`;

    if ($("sideNav")) $("sideNav").innerHTML = items.map(make).join("");
    if ($("bottomNav")) {
      $("bottomNav").innerHTML = [
        items[0],items[1],items[2],items[3],items[items.length - 1]
      ].filter(Boolean).map(make).join("");
    }
  }

  function navigate(page,addHistory = true) {
    const valid = page === "dashboard" || page === "settings" ||
      definitions[page] || unitFor(page);
    if (!valid) return;

    if (addHistory && current !== page) pageHistory.push(current);
    current = page;
    currentUnit = unitFor(page);

    $("sidebar")?.classList.remove("open");
    $("menuToggle")?.setAttribute("aria-expanded","false");

    if ($("dashboardView")) $("dashboardView").hidden = page !== "dashboard";
    if ($("moduleView")) $("moduleView").hidden =
      page === "dashboard" || page === "settings";
    if ($("settingsView")) $("settingsView").hidden = page !== "settings";

    if ($("pageTitle")) {
      $("pageTitle").textContent = page === "dashboard" ? "داشبورد" :
        page === "settings" ? "تنظیمات" :
        definitions[page]?.title || moduleTitle();
    }

    if ($("pageSubtitle")) {
      $("pageSubtitle").textContent = page === "dashboard"
        ? "نمای کلی فعالیت‌های RQ FACTORY"
        : page === "settings"
          ? "تنظیمات و مدیریت اطلاعات"
          : definitions[page]?.desc || "مدیریت عملیات و اطلاعات این بخش";
    }

    const back = $("backButton");
    if (back) back.hidden = page === "dashboard";

    renderNav();
    if (page === "dashboard") renderDashboard();
    if (page !== "dashboard" && page !== "settings") renderModule();
    if (page === "settings") renderSettings();
  }

  function moduleTitle() {
    return unitFor(current)?.title || "بخش";
  }

  function goBack() {
    const previous = pageHistory.pop();
    if (previous) navigate(previous,false);
    else if (currentUnit && current !== currentUnit.id) navigate(currentUnit.id,false);
    else navigate("dashboard",false);
  }

  function renderDashboard() {
    const total = Object.keys(definitions)
      .reduce((sum,key) => sum + rows(key).length,0) +
      flattenUnits().reduce((sum,unit) => sum + rows(moduleKey(unit.id)).length,0);

    const cards = [
      ["کل اطلاعات ثبت‌شده",total,"▦"],
      ["تولیدات کارخانه",rows("production").length,"⚙"],
      ["خدمات مشتریان",rows("services").length,"◇"],
      ["کارکنان",rows("employees").length,"♙"]
    ];

    if ($("statsGrid")) {
      $("statsGrid").innerHTML = cards.map(card => `
        <div class="stat-card">
          <span>${card[2]}</span><strong>${fa(card[1])}</strong>
          <small>${card[0]}</small>
        </div>`).join("");
    }

    if ($("quickGrid")) {
      $("quickGrid").innerHTML = `
        <div class="quick-section-title">واحدهای کارخانه</div>
        ${units.map(unit => `
          <button type="button" class="quick-card" data-page="${esc(unit.id)}">
            <span class="quick-icon">◈</span>
            <strong>${esc(unit.title)}</strong>
            <small>${unit.children.length
              ? fa(unit.children.length) + " زیرمجموعه" : "ورود به بخش"}</small>
          </button>`).join("")}
        <div class="quick-section-title">مدیریت و پشتیبانی</div>
        ${Object.entries(definitions).map(([key,item]) => `
          <button type="button" class="quick-card" data-page="${key}">
            <span class="quick-icon">◈</span>
            <strong>${esc(item.title)}</strong><small>ورود به بخش</small>
          </button>`).join("")}`;
    }
  }

  function getCustomerPieces(customerName) {
    const customer = rows("customers").find(x => x["نام مشتری"] === customerName);
    if (!customer) return [];
    return String(customer["قطعات مشتری"] || "")
      .split(/[\n،,;؛]+/).map(x => x.trim()).filter(Boolean);
  }

  function getEmployeeOptions() {
    return rows("employees")
      .filter(x => x["وضعیت همکاری"] !== "غیرفعال")
      .map(x => `${x["نام"] || ""} ${x["نام خانوادگی"] || ""}`.trim())
      .filter(Boolean);
  }

  function makeOptions(options,value) {
    return `<option value="">انتخاب کنید</option>` +
      options.map(option => {
        const val = typeof option === "string" ? option : option.value;
        const label = typeof option === "string" ? option : option.label;
        return `<option value="${esc(val)}" ${String(value) === String(val) ? "selected" : ""}>
          ${esc(label)}</option>`;
      }).join("");
  }

  function pieceStatus(record) {
    if (record.sentAt || record["وضعیت"] === "ارسال شد") return "ارسال شد";
    const route = Array.isArray(record.route) ? record.route : [];
    const history = Array.isArray(record.workflow) ? record.workflow : [];
    if (!route.length) return "در حال انجام فرآیند";
    const completed = route.every(stage => {
      const last = [...history].reverse().find(item => item.stage === stage);
      return last && last.status === "انجام‌شده";
    });
    return completed ? "آماده ارسال" : "در حال انجام فرآیند";
  }

  function syncPieceStatus(record) {
    record["وضعیت"] = pieceStatus(record);
    return record["وضعیت"];
  }

  function renderModule() {
    const fields = fieldsForCurrent();
    const key = moduleKey(current);
    const search = ($("searchInput")?.value || "").trim().toLowerCase();
    const list = rows(key);
    const pieceModule = isPieceModule();

    if ($("moduleIntro")) {
      const found = findUnit(current);
      const children = found?.unit.children || [];
      $("moduleIntro").innerHTML = `
        <div class="module-description">
          ${esc(definitions[current]?.desc || "مدیریت اطلاعات " + moduleTitle())}
        </div>
        ${children.length ? `
          <div class="subunit-list">
            ${children.map(child => `
              <button type="button" class="btn btn-outline subunit-button"
                data-page="${esc(child.id)}">${esc(child.title)}</button>`).join("")}
          </div>` : ""}
        ${found?.parent ? `<div class="current-subunit">زیرمجموعه: ${esc(moduleTitle())}</div>` : ""}`;
    }

    if ($("tableHead")) {
      $("tableHead").innerHTML = `<th>ردیف</th>
        ${fields.map(field => `<th>${esc(field[0])}</th>`).join("")}
        ${pieceModule ? "<th>وضعیت فرآیند</th>" : ""}
        <th>عملیات</th>`;
    }

    const filtered = list.filter(record =>
      Object.values(record).join(" ").toLowerCase().includes(search)
    );

    if ($("tableBody")) {
      $("tableBody").innerHTML = filtered.map((record,index) => {
        const status = pieceModule ? pieceStatus(record) : "";
        const statusClass = status === "آماده ارسال" ? "ready" :
          status === "ارسال شد" ? "sent" : "working";

        return `<tr>
          <td>${fa(index + 1)}</td>
          ${fields.map(field => {
            let value = record[field[0]];
            if (field[1] === "jalali" && value) value = isoToJalali(value);
            return `<td>${esc(value) || "—"}</td>`;
          }).join("")}
          ${pieceModule ? `<td><span class="process-status ${statusClass}">
            ${esc(status)}</span>
            ${status === "ارسال شد" && record["تاریخ ارسال"]
              ? `<small>${esc(record["تاریخ ارسال"])}</small>` : ""}
          </td>` : ""}
          <td class="table-actions">
            <button type="button" class="btn btn-outline" data-edit="${esc(record.id)}">ویرایش</button>
            <button type="button" class="btn btn-danger" data-delete="${esc(record.id)}">حذف</button>
            ${pieceModule ? `<button type="button" class="btn btn-outline"
              data-flow="${esc(record.id)}">گردش قطعه</button>` : ""}
            ${current === "services" ? `<button type="button" class="btn btn-primary"
              data-service-exit="${esc(record.id)}">
              ${record.sentAt ? "مشاهده خروج" : "ثبت خروج"}
            </button>` : ""}
          </td>
        </tr>`;
      }).join("");
    }
    if ($("emptyState")) $("emptyState").hidden = filtered.length !== 0;
  }

  function renderField(field,index,record) {
    const [label,type,required,options] = field;
    const fieldId = "field_" + index;
    let value = record[label] ?? "";
    if (type === "jalali" && value) value = isoToJalali(value);

    let input = "";

    if (type === "textarea") {
      input = `<textarea id="${fieldId}" name="f${index}" ${required ? "required" : ""}>${esc(value)}</textarea>`;
    } else if (type === "select") {
      input = `<select id="${fieldId}" name="f${index}" ${required ? "required" : ""}>
        ${makeOptions(options || [],value)}</select>`;
    } else if (type === "unit") {
      input = `<select id="${fieldId}" name="f${index}" ${required ? "required" : ""}>
        ${makeOptions(unitOptions(),value)}</select>`;
    } else if (type === "customer") {
      const customers = rows("customers").map(x => x["نام مشتری"]).filter(Boolean);
      input = `<select id="${fieldId}" name="f${index}" data-customer-select ${required ? "required" : ""}>
        ${makeOptions(customers,value)}</select>`;
    } else if (type === "customerPiece") {
      const pieces = getCustomerPieces(record["نام مشتری"] || "");
      input = `<select id="${fieldId}" name="f${index}" data-piece-select ${required ? "required" : ""}>
        ${makeOptions(pieces,value)}</select>`;
    } else if (type === "employee") {
      input = `<select id="${fieldId}" name="f${index}" data-employee-select ${required ? "required" : ""}>
        ${makeOptions(getEmployeeOptions(),value)}</select>`;
    } else if (type === "jalali") {
      input = `<div class="jalali-field">
        <input id="${fieldId}" name="f${index}" type="text" class="jalali-input"
          placeholder="۱۴۰۵/۰۱/۰۱" value="${esc(value)}" autocomplete="off" ${required ? "required" : ""}>
        <button type="button" class="calendar-open" data-calendar="${fieldId}">▦</button>
      </div>`;
    } else {
      input = `<input id="${fieldId}" name="f${index}" type="${type}"
        value="${esc(value)}" ${required ? "required" : ""}
        ${type === "number" ? 'min="0" step="any"' : ""}>`;
    }

    return `<label class="form-field" for="${fieldId}">
      <span>${esc(label)}${required ? " *" : ""}</span>${input}</label>`;
  }

  function openForm(recordId = null) {
    const fields = fieldsForCurrent();
    const key = moduleKey(current);
    editingId = recordId;
    const record = recordId ? rows(key).find(item => item.id === recordId) : {};

    if (recordId && !record) {
      toast("رکورد موردنظر پیدا نشد.");
      editingId = null;
      return;
    }

    if ($("dialogTitle")) $("dialogTitle").textContent =
      recordId ? "ویرایش اطلاعات" : "ثبت اطلاعات جدید";
    if (!$("formFields")) return;

    $("formFields").innerHTML = fields
      .map((field,index) => renderField(field,index,record || {})).join("");

    if (current === "services" && !recordId) {
      $("formFields").insertAdjacentHTML("beforeend",`
        <div class="form-field">
          <span>زمان ثبت ورود</span>
          <input type="text" value="${esc(jalaliToday() + " - " + currentTime())}" disabled>
          <small>تاریخ و ساعت ورود هنگام ذخیره ثبت می‌شود.</small>
        </div>`);
    }

    if ($("recordDialog")?.showModal) $("recordDialog").showModal();
    else $("recordDialog")?.setAttribute("open","");
  }

  function closeForm() {
    const dialog = $("recordDialog");
    if (dialog?.close && dialog.open) dialog.close();
    else dialog?.removeAttribute("open");
    editingId = null;
    closeCalendar();
  }

  function validateAttendance(record) {
    if (record["وضعیت"] !== "مرخصی") return true;
    const start = record["ساعت شروع مرخصی"] || "";
    const end = record["ساعت پایان مرخصی"] || "";
    if (Boolean(start) !== Boolean(end)) {
      toast("برای مرخصی ساعتی باید ساعت شروع و پایان هر دو وارد شوند.");
      return false;
    }
    if (start && end && end <= start) {
      toast("ساعت پایان مرخصی باید بعد از ساعت شروع باشد.");
      return false;
    }
    return true;
  }

  function submitForm(event) {
    event.preventDefault();
    const fields = fieldsForCurrent();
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
    document.querySelectorAll(".jalali-calendar").forEach(el => el.remove());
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

    document.querySelectorAll(".jalali-calendar").forEach(el => el.remove());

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

  function ensureDefaultOfficeUnits() {
    const office = units.find(unit => unit.id === "office");
    if (!office) return false;

    if (!Array.isArray(office.children)) office.children = [];

    const defaults = [
      {id:"production-manager",title:"مدیر تولید"},
      {id:"human-resources",title:"نیروی انسانی"},
      {id:"planning",title:"برنامه‌ریزی"}
    ];

    let changed = false;

    defaults.forEach(item => {
      const exists = office.children.some(child =>
        child.id === item.id || child.title === item.title
      );

      if (!exists) {
        office.children.push({
          id:item.id,
          title:item.title,
          children:[]
        });
        changed = true;
      }
    });

    return changed;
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
      if (target.dataset.flow) {
        openWorkflow(target.dataset.flow);
        return;
      }
      if (target.dataset.serviceExit) {
        registerServiceExit(target.dataset.serviceExit);
        return;
      }
      if (target.dataset.calendar) openCalendar(target.dataset.calendar);
    });

    $("formFields")?.addEventListener("change",event => {
      if (event.target.matches("[data-customer-select]")) {
        updateCustomerPieceSelect(event.target);
      }

      if (event.target.matches("[data-employee-select]")) {
        const employee = rows("employees").find(x =>
          `${x["نام"] || ""} ${x["نام خانوادگی"] || ""}`.trim() === event.target.value
        );
        const fields = $("formFields");
        const code = fields?.querySelector('[name="f1"]');
        const unit = fields?.querySelector('[name="f2"]');
        if (employee) {
          if (code) code.value = employee["کد پرسنلی"] || "";
          if (unit) unit.value = employee["واحد محل کار"] || "";
        }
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
    document.querySelectorAll(".jalali-calendar").forEach(el => el.remove());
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

    document.querySelectorAll(".jalali-calendar").forEach(el => el.remove());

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

  function ensureDefaultOfficeUnits() {
    const office = units.find(unit => unit.id === "office");
    if (!office) return false;

    if (!Array.isArray(office.children)) office.children = [];

    const defaults = [
      {id:"production-manager",title:"مدیر تولید"},
      {id:"human-resources",title:"نیروی انسانی"},
      {id:"planning",title:"برنامه‌ریزی"}
    ];

    let changed = false;

    defaults.forEach(item => {
      const exists = office.children.some(child =>
        child.id === item.id || child.title === item.title
      );

      if (!exists) {
        office.children.push({
          id:item.id,
          title:item.title,
          children:[]
        });
        changed = true;
      }
    });

    return changed;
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
      if (target.dataset.flow) {
        openWorkflow(target.dataset.flow);
        return;
      }
      if (target.dataset.serviceExit) {
        registerServiceExit(target.dataset.serviceExit);
        return;
      }
      if (target.dataset.calendar) openCalendar(target.dataset.calendar);
    });

    $("formFields")?.addEventListener("change",event => {
      if (event.target.matches("[data-customer-select]")) {
        updateCustomerPieceSelect(event.target);
      }

      if (event.target.matches("[data-employee-select]")) {
        const employee = rows("employees").find(x =>
          `${x["نام"] || ""} ${x["نام خانوادگی"] || ""}`.trim() === event.target.value
        );
        const fields = $("formFields");
        const code = fields?.querySelector('[name="f1"]');
        const unit = fields?.querySelector('[name="f2"]');
        if (employee) {
          if (code) code.value = employee["کد پرسنلی"] || "";
          if (unit) unit.value = employee["واحد محل کار"] || "";
        }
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
