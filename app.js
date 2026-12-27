
(() => {
  "use strict";

  const STORE_KEY = "rq_factory_data_v1";
  const $ = id => document.getElementById(id);
  const now = () => new Date().toISOString();
  const fa = value => Number(value || 0).toLocaleString("fa-IR");

  const units = [
    { id: "molds", title: "قالب‌سازی", icon: "layers", children: [] },
    {
      id: "hall", title: "سالن", icon: "factory",
      children: [
        { id: "static-paint", title: "اتاق رنگ استاتیک" },
        { id: "press", title: "دستگاه پرس" },
        { id: "die-cast", title: "دایکست" }
      ]
    },
    {
      id: "polishing", title: "پرداخت", icon: "sparkles",
      children: [{ id: "mohramnejad", title: "پیمانکاری محرم‌نژاد" }]
    },
    {
      id: "vibration", title: "ویبره", icon: "waves",
      children: [{ id: "brush", title: "فرچه" }]
    },
    {
      id: "plating", title: "آبکاری", icon: "droplets",
      children: [
        { id: "fixed-tank", title: "وان ثابت کروم و گالوانیزه" },
        { id: "electrolac", title: "الکترولاک" }
      ]
    },
    {
      id: "office", title: "اداری", icon: "briefcase",
      children: [
        { id: "human-resources", title: "نیروی انسانی" },
        { id: "planning", title: "برنامه‌ریزی" }
      ]
    },
    { id: "assembly", title: "مونتاژ", icon: "boxes", children: [] }
  ];

  const definitions = {
    production: {
      title: "تولیدات کارخانه",
      desc: "ثبت تولیدات و پیگیری قطعات متعلق به کارخانه",
      fields: [
        ["نام قطعه", "text", true],
        ["کد قطعه", "text", true],
        ["تعداد", "number"],
        ["وزن", "number"],
        ["سالن فعلی", "text"],
        ["وضعیت", "select", false,
          ["در حال انجام فرآیند", "آماده ارسال", "ارسال شد"]],
        ["توضیحات", "textarea"]
      ]
    },
    services: {
      title: "خدمات مشتریان",
      desc: "ثبت ورود، فرآیند و تحویل قطعات مشتریان",
      fields: [
        ["نام مشتری", "text", true],
        ["نام قطعه", "text", true],
        ["کد قطعه", "text"],
        ["تعداد ورودی", "number"],
        ["وزن ورودی", "number"],
        ["وضعیت ورودی", "text"],
        ["تعداد خروجی", "number"],
        ["وزن خروجی", "number"],
        ["وضعیت خروجی", "text"],
        ["تحویل‌گیرنده", "text"],
        ["وضعیت", "select", false,
          ["در حال انجام فرآیند", "آماده ارسال", "ارسال شد"]],
        ["توضیحات", "textarea"]
      ]
    },
    transport: {
      title: "ترابری",
      desc: "ثبت مأموریت‌ها و اطلاعات حمل‌ونقل",
      fields: [
        ["شرح مأموریت", "text", true],
        ["راننده", "text"],
        ["خودرو", "text"],
        ["مبدأ", "text"],
        ["مقصد", "text"],
        ["هزینه", "number"],
        ["وضعیت", "select", false,
          ["برنامه‌ریزی‌شده", "در حال انجام", "انجام‌شده"]],
        ["توضیحات", "textarea"]
      ]
    },
    employees: {
      title: "مدیریت کارکنان",
      desc: "بانک مرکزی اطلاعات پرسنل کارخانه",
      fields: [
        ["نام", "text", true],
        ["نام خانوادگی", "text", true],
        ["کد پرسنلی", "text"],
        ["شماره تماس", "tel"],
        ["سمت", "text"],
        ["واحد محل کار", "select", false,
          units.map(x => x.title)],
        ["تاریخ استخدام", "jalali"],
        ["وضعیت همکاری", "select", false,
          ["فعال", "غیرفعال", "مرخصی"]],
        ["توضیحات", "textarea"]
      ]
    },
    attendance: {
      title: "حضور و غیاب",
      desc: "ثبت وضعیت روزانه کارکنان",
      fields: [
        ["نام و نام خانوادگی", "text", true],
        ["کد پرسنلی", "text"],
        ["واحد", "text"],
        ["تاریخ", "jalali", true],
        ["وضعیت", "select", true,
          ["حاضر", "غایب", "مرخصی", "مأموریت"]],
        ["ساعت شروع مرخصی", "time"],
        ["ساعت پایان مرخصی", "time"],
        ["توضیحات", "textarea"]
      ]
    },
    inventory: {
      title: "مدیریت انبارها",
      desc: "ثبت کالاها و کنترل موجودی",
      fields: [
        ["نام کالا", "text", true],
        ["کد کالا", "text"],
        ["نام انبار", "text"],
        ["موجودی", "number"],
        ["واحد", "text"],
        ["حداقل موجودی", "number"],
        ["توضیحات", "textarea"]
      ]
    },
    customers: {
      title: "مشتریان و سفارش‌ها",
      desc: "مدیریت مشتریان و قطعات متعلق به آن‌ها",
      fields: [
        ["نام مشتری", "text", true],
        ["تلفن ثابت", "tel"],
        ["موبایل", "tel"],
        ["آدرس", "textarea"],
        ["قطعات مشتری", "textarea"],
        ["شرح سفارش", "text"],
        ["تاریخ سفارش", "jalali"],
        ["تعداد", "number"],
        ["وزن", "number"],
        ["وضعیت سفارش", "select", false,
          ["جدید", "در حال پیگیری", "تکمیل‌شده", "لغوشده"]]
      ]
    },
    quality: {
      title: "کنترل کیفیت",
      desc: "ثبت بازرسی و نتایج کنترل کیفیت",
      fields: [
        ["عنوان بازرسی", "text", true],
        ["نام قطعه", "text"],
        ["کد قطعه", "text"],
        ["سالن", "text"],
        ["بازرس", "text"],
        ["تعداد سالم", "number"],
        ["تعداد معیوب", "number"],
        ["تعداد ضایعات", "number"],
        ["نتیجه", "select", false,
          ["تأیید", "نیازمند اصلاح", "رد"]],
        ["توضیحات", "textarea"]
      ]
    },
    users: {
      title: "کاربران و سطح دسترسی",
      desc: "اطلاعات کاربران سامانه",
      fields: [
        ["نام کاربر", "text", true],
        ["نام کاربری", "text"],
        ["سمت", "text"],
        ["واحد", "text"],
        ["وضعیت", "select", false, ["فعال", "غیرفعال"]]
      ]
    },
    contacts: {
      title: "ایمیل و شماره‌ها",
      desc: "دفترچه تماس و ارتباطات",
      fields: [
        ["عنوان یا نام", "text", true],
        ["شماره تماس", "tel"],
        ["ایمیل", "email"],
        ["واحد یا سمت", "text"],
        ["توضیحات", "textarea"]
      ]
    },
    reports: {
      title: "گزارش‌ها",
      desc: "مشاهده و خروجی گرفتن از اطلاعات ثبت‌شده",
      fields: []
    }
  };

  let data = loadData();
  let current = "dashboard";
  let currentUnit = null;
  let editingId = null;
  let calendarTarget = null;
  let calendarMonth = null;

  function loadData() {
    try {
      const value = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return value && typeof value === "object" && !Array.isArray(value)
        ? value : {};
    } catch {
      return {};
    }
  }

  function saveData() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error(error);
      toast("ذخیره اطلاعات انجام نشد.");
      return false;
    }
  }

  function rows(key) {
    return Array.isArray(data[key]) ? data[key] : [];
  }

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#039;"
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
    toast.timer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  function on(id, event, callback) {
    $(id)?.addEventListener(event, callback);
  }

  function jalaliToday() {
    return new Intl.DateTimeFormat("en-US-u-ca-persian", {
      year: "numeric", month: "2-digit", day: "2-digit"
    }).format(new Date()).replace(/\u200e/g, "");
  }

  function jalaliParts(date) {
    const parts = new Intl.DateTimeFormat("en-US-u-ca-persian", {
      year: "numeric", month: "numeric", day: "numeric"
    }).formatToParts(date);

    const get = type => Number(parts.find(x => x.type === type)?.value);
    return { year: get("year"), month: get("month"), day: get("day") };
  }

  function gregorianFromJalali(year, month, day) {
    const base = new Date(Date.UTC(1600, 0, 1));
    const jBase = { year: 979, month: 1, day: 1 };
    const jy = year - jBase.year;
    const jm = month - 1;
    const jd = day - 1;
    let days = 365 * jy +
      Math.floor(jy / 33) * 8 +
      Math.floor((jy % 33 + 3) / 4);

    for (let i = 0; i < jm; i++) {
      days += i < 6 ? 31 : 30;
    }
    days += jd;

    const total = days + 79;
    const gy = 1600 + Math.floor(total / 146097) * 400;
    let remain = total % 146097;
    let yearG = gy + Math.floor(remain / 365);

    remain %= 365;
    if (remain === 364) {
      yearG++;
      remain = 0;
    }

    const leap = yearG % 4 === 0 &&
      (yearG % 100 !== 0 || yearG % 400 === 0);
    const monthDays = [
      31, leap ? 29 : 28, 31, 30, 31, 30,
      31, 31, 30, 31, 30, 31
    ];

    let monthG = 0;
    while (monthG < 12 && remain >= monthDays[monthG]) {
      remain -= monthDays[monthG++];
    }

    return new Date(Date.UTC(yearG, monthG, remain + 1));
  }

  function jalaliToISO(value) {
    const match = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(value);
    if (!match) return "";
    const date = gregorianFromJalali(+match[1], +match[2], +match[3]);
    return date.toISOString().slice(0, 10);
  }

  function isoToJalali(value) {
    if (!value) return "";
    const date = new Date(value.length === 10 ? value + "T12:00:00" : value);
    if (Number.isNaN(date.getTime())) return value;
    const p = jalaliParts(date);
    return `${p.year}/${String(p.month).padStart(2, "0")}/${String(p.day).padStart(2, "0")}`;
  }

  function formatDate(date) {
    return new Intl.DateTimeFormat("fa-IR", {
      dateStyle: "full"
    }).format(date);
  }

  function moduleKey(key) {
    return definitions[key] ? key : "unit_" + key;
  }

  function moduleTitle() {
    if (definitions[current]) return definitions[current].title;
    for (const unit of units) {
      if (unit.id === current) return unit.title;
      const child = unit.children.find(x => x.id === current);
      if (child) return child.title;
    }
    return "بخش";
  }

  function fieldsForCurrent() {
    if (definitions[current]) return definitions[current].fields;
    return [
      ["نام قطعه یا فعالیت", "text", true],
      ["کد قطعه", "text"],
      ["تعداد ورودی", "number"],
      ["وزن ورودی", "number"],
      ["تعداد خروجی", "number"],
      ["وزن خروجی", "number"],
      ["وضعیت", "select", false,
        ["در حال انجام فرآیند", "آماده ارسال", "ارسال شد"]],
      ["مسئول یا اپراتور", "text"],
      ["توضیحات", "textarea"]
    ];
  }

  function unitFor(idValue) {
    return units.find(unit =>
      unit.id === idValue ||
      unit.children.some(child => child.id === idValue)
    );
  }

  function allPages() {
    return [
      ["dashboard", "داشبورد", "⌂"],
      ...units.map(unit => [unit.id, unit.title, "▦"]),
      ...Object.entries(definitions).map(([key, item]) =>
        [key, item.title, "◈"]),
      ["settings", "تنظیمات", "⚙"]
    ];
  }

  function renderNav() {
    const items = allPages();
    const make = item => `
      <button type="button" class="nav-item ${current === item[0] ? "active" : ""}"
        data-page="${item[0]}">
        <span class="nav-icon">${item[2]}</span>
        <span>${esc(item[1])}</span>
      </button>`;

    if ($("sideNav")) $("sideNav").innerHTML = items.map(make).join("");

    if ($("bottomNav")) {
      $("bottomNav").innerHTML = [
        items[0], items[1], items[2], items[3], items[items.length - 1]
      ].map(make).join("");
    }
  }

  function navigate(page) {
    const valid = page === "dashboard" || page === "settings" ||
      definitions[page] || unitFor(page);
    if (!valid) return;

    current = page;
    currentUnit = unitFor(page);
    $("sidebar")?.classList.remove("open");

    if ($("dashboardView")) $("dashboardView").hidden = page !== "dashboard";
    if ($("moduleView")) $("moduleView").hidden =
      page === "dashboard" || page === "settings";
    if ($("settingsView")) $("settingsView").hidden = page !== "settings";

    if ($("pageTitle")) $("pageTitle").textContent =
      page === "dashboard" ? "داشبورد" :
      page === "settings" ? "تنظیمات" : moduleTitle();

    if ($("pageSubtitle")) $("pageSubtitle").textContent =
      page === "dashboard" ? "نمای کلی فعالیت‌های RQ FACTORY" :
      page === "settings" ? "تنظیمات و مدیریت اطلاعات" :
      definitions[page]?.desc || "مدیریت عملیات و اطلاعات این بخش";

    const back = $("backButton");
    if (back) {
      back.hidden = page === "dashboard";
      back.onclick = () => navigate("dashboard");
    }

    renderNav();
    if (page === "dashboard") renderDashboard();
    if (page !== "dashboard" && page !== "settings") renderModule();
    if (page === "settings") renderSettings();
  }

  function renderDashboard() {
    const total = Object.keys(definitions)
      .reduce((sum, key) => sum + rows(key).length, 0) +
      units.reduce((sum, unit) => sum + rows(moduleKey(unit.id)).length, 0);

    const cards = [
      ["کل اطلاعات ثبت‌شده", total, "▦"],
      ["تولیدات کارخانه", rows("production").length, "⚙"],
      ["خدمات مشتریان", rows("services").length, "◇"],
      ["کارکنان", rows("employees").length, "♙"]
    ];

    if ($("statsGrid")) {
      $("statsGrid").innerHTML = cards.map(card => `
        <div class="stat-card">
          <span>${card[2]}</span>
          <strong>${fa(card[1])}</strong>
          <small>${card[0]}</small>
        </div>`).join("");
    }

    if ($("quickGrid")) {
      $("quickGrid").innerHTML = `
        <div class="quick-section-title">واحدهای کارخانه</div>
        ${units.map(unit => `
          <button type="button" class="quick-card" data-page="${unit.id}">
            <span class="quick-icon">◈</span>
            <strong>${esc(unit.title)}</strong>
            <small>${unit.children.length
              ? unit.children.length + " زیرمجموعه"
              : "ورود به بخش"}</small>
          </button>`).join("")}
        <div class="quick-section-title">مدیریت و پشتیبانی</div>
        ${Object.entries(definitions).map(([key, item]) => `
          <button type="button" class="quick-card" data-page="${key}">
            <span class="quick-icon">◈</span>
            <strong>${esc(item.title)}</strong>
            <small>ورود به بخش</small>
          </button>`).join("")}`;
    }
  }

  function renderModule() {
    const fields = fieldsForCurrent();
    const key = moduleKey(current);
    const search = ($("searchInput")?.value || "").trim().toLowerCase();
    const list = rows(key);

    if ($("moduleIntro")) {
      const children = currentUnit?.children || [];
      $("moduleIntro").innerHTML = `
        <div class="module-description">
          ${esc(definitions[current]?.desc || "مدیریت اطلاعات " + moduleTitle())}
        </div>
        ${children.length ? `
          <div class="subunit-list">
            ${children.map(child => `
              <button type="button" class="btn btn-outline subunit-button"
                data-page="${child.id}">${esc(child.title)}</button>
            `).join("")}
          </div>` : ""}
        ${unitFor(current) && current !== unitFor(current).id ? `
          <div class="current-subunit">زیرمجموعه: ${esc(moduleTitle())}</div>` : ""}
      `;
    }

    if ($("tableHead")) {
      $("tableHead").innerHTML = `
        <th>ردیف</th>
        ${fields.map(field => `<th>${esc(field[0])}</th>`).join("")}
        <th>وضعیت فرآیند</th><th>عملیات</th>`;
    }

    const filtered = list.filter(record =>
      Object.values(record).join(" ").toLowerCase().includes(search)
    );

    if ($("tableBody")) {
      $("tableBody").innerHTML = filtered.map((record, index) => {
        const status = record["وضعیت"] || "";
        const statusClass = status === "آماده ارسال" ? "ready" :
          status === "ارسال شد" ? "sent" : "working";

        return `
          <tr>
            <td>${fa(index + 1)}</td>
            ${fields.map(field => {
              let value = record[field[0]];
              if (field[1] === "jalali" && value) value = isoToJalali(value);
              return `<td>${esc(value) || "—"}</td>`;
            }).join("")}
            <td>
              <span class="process-status ${statusClass}">
                ${esc(status || "در حال انجام فرآیند")}
              </span>
            </td>
            <td class="table-actions">
              <button type="button" class="btn btn-outline"
                data-edit="${esc(record.id)}">ویرایش</button>
              <button type="button" class="btn btn-danger"
                data-delete="${esc(record.id)}">حذف</button>
              <button type="button" class="btn btn-outline"
                data-flow="${esc(record.id)}">گردش قطعه</button>
            </td>
          </tr>`;
      }).join("");
    }

    if ($("emptyState")) $("emptyState").hidden = filtered.length !== 0;
  }

  function openForm(recordId = null) {
    const fields = fieldsForCurrent();
    const key = moduleKey(current);
    editingId = recordId;

    const record = recordId
      ? rows(key).find(item => item.id === recordId)
      : {};

    if (recordId && !record) {
      toast("رکورد موردنظر پیدا نشد.");
      return;
    }

    if ($("dialogTitle")) {
      $("dialogTitle").textContent = recordId ? "ویرایش اطلاعات" : "ثبت اطلاعات جدید";
    }

    if (!$("formFields")) return;

    $("formFields").innerHTML = fields.map((field, index) => {
      const [label, type, required, options] = field;
      const fieldId = "field_" + index;
      let value = record[label] ?? "";

      if (type === "jalali" && value) value = isoToJalali(value);

      let input;

      if (type === "textarea") {
        input = `<textarea id="${fieldId}" name="f${index}"
          ${required ? "required" : ""}>${esc(value)}</textarea>`;
      } else if (type === "select") {
        input = `<select id="${fieldId}" name="f${index}"
          ${required ? "required" : ""}>
          <option value="">انتخاب کنید</option>
          ${(options || []).map(option => `
            <option value="${esc(option)}" ${value === option ? "selected" : ""}>
              ${esc(option)}
            </option>`).join("")}
        </select>`;
      } else if (type === "jalali") {
        input = `
          <div class="jalali-field">
            <input id="${fieldId}" name="f${index}" type="text"
              class="jalali-input" placeholder="۱۴۰۵/۰۱/۰۱"
              value="${esc(value)}" autocomplete="off"
              ${required ? "required" : ""}>
            <button type="button" class="calendar-open"
              data-calendar="${fieldId}">▦</button>
          </div>`;
      } else {
        input = `<input id="${fieldId}" name="f${index}"
          type="${type}" value="${esc(value)}"
          ${required ? "required" : ""}
          ${type === "number" ? 'min="0" step="any"' : ""}>`;
      }

      return `<label class="form-field" for="${fieldId}">
        <span>${esc(label)}${required ? " *" : ""}</span>${input}
      </label>`;
    }).join("");

    if ($("recordDialog")?.showModal) {
      $("recordDialog").showModal();
    } else {
      $("recordDialog")?.setAttribute("open", "");
    }
  }

  function closeForm() {
    const dialog = $("recordDialog");
    if (dialog?.close && dialog.open) dialog.close();
    else dialog?.removeAttribute("open");
    editingId = null;
    closeCalendar();
  }

  function submitForm(event) {
    event.preventDefault();

    const fields = fieldsForCurrent();
    const form = $("recordForm");
    if (!form) return;

    const formData = new FormData(form);
    const record = {};

    fields.forEach((field, index) => {
      let value = formData.get("f" + index) ?? "";
      if (field[1] === "jalali") {
        const raw = String(value).trim().replace(/-/g, "/");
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
      record[field[0]] = value;
    });

    if (fields.some((field, index) =>
      field[1] === "jalali" &&
      String(formData.get("f" + index) || "").trim() &&
      !record[field[0]]
    )) return;

    const key = moduleKey(current);
    const list = rows(key);

    if (editingId) {
      const index = list.findIndex(item => item.id === editingId);
      if (index < 0) return toast("رکورد پیدا نشد.");

      list[index] = {
        ...list[index], ...record, updatedAt: now()
      };
      toast("اطلاعات ویرایش شد.");
    } else {
      list.push({
        id: id(),
        ...record,
        workflow: [],
        createdAt: now()
      });
      toast("اطلاعات ثبت شد.");
    }

    data[key] = list;
    if (saveData()) {
      closeForm();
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

  function openWorkflow(recordId) {
    const key = moduleKey(current);
    const record = rows(key).find(item => item.id === recordId);
    if (!record) return;

    const history = Array.isArray(record.workflow) ? record.workflow : [];
    const steps = units.flatMap(unit => [
      { id: unit.id, title: unit.title },
      ...unit.children
    ]);

    const options = steps.map(step =>
      `<option value="${esc(step.title)}">${esc(step.title)}</option>`
    ).join("");

    const choice = prompt(
      "مرحله جدید را وارد کنید:\n" +
      steps.map((step, i) => `${i + 1}. ${step.title}`).join("\n") +
      "\n\nنام مرحله را دقیقاً وارد کنید:"
    );

    if (!choice) return;

    const selected = steps.find(step => step.title === choice.trim());
    if (!selected) return toast("نام مرحله در فهرست واحدها نیست.");

    const quantity = prompt("تعداد ورودی این مرحله:");
    const weight = prompt("وزن ورودی این مرحله:");
    const operator = prompt("نام مسئول یا اپراتور:");
    const status = prompt("وضعیت: انجام‌شده / در حال انجام / معیوب", "در حال انجام");

    record.workflow = [
      ...history,
      {
        id: id(),
        stage: selected.title,
        quantity: quantity || "",
        weight: weight || "",
        operator: operator || "",
        status: status || "در حال انجام",
        timestamp: now(),
        jalaliDate: jalaliToday()
      }
    ];

    record["سالن فعلی"] = selected.title;
    record["وضعیت"] = "در حال انجام فرآیند";
    record.updatedAt = now();

    if (saveData()) {
      toast("مرحله گردش قطعه ثبت شد.");
      showWorkflowHistory(record);
      renderModule();
    }
  }

  function showWorkflowHistory(record) {
    const history = record.workflow || [];
    const lines = history.map((step, index) =>
      `${index + 1}. ${step.stage} | ${step.jalaliDate} | ` +
      `${step.operator || "بدون مسئول"} | ${step.status}`
    ).join("\n");

    alert(
      "پرونده گردش قطعه: " + (record["نام قطعه"] || record["نام قطعه یا فعالیت"] || "") +
      "\n\n" + (lines || "هنوز مرحله‌ای ثبت نشده است")
    );
  }

  function updatePieceStatus(recordId, status) {
    const key = moduleKey(current);
    const record = rows(key).find(item => item.id === recordId);
    if (!record) return;

    record["وضعیت"] = status;
    record.updatedAt = now();

    if (status === "ارسال شد") {
      record["تاریخ ارسال"] = jalaliToday();
      record["ساعت ارسال"] = new Intl.DateTimeFormat("fa-IR", {
        hour: "2-digit", minute: "2-digit", hour12: false
      }).format(new Date());
    }

    saveData();
    renderModule();
  }

  function downloadBackup() {
    const backup = {
      application: "RQ FACTORY",
      version: 2,
      exportedAt: now(),
      data
    };

    const blob = new Blob([JSON.stringify(backup, null, 2)], {
      type: "application/json;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "RQ-FACTORY-backup.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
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
          if (!Array.isArray(incoming[key])) continue;
          const map = new Map(rows(key).map(item => [item.id, item]));

          incoming[key].forEach(item => {
            if (!item || typeof item !== "object") return;
            const recordId = item.id || id();
            map.set(recordId, { ...map.get(recordId), ...item, id: recordId });
          });

          data[key] = [...map.values()];
        }

        if (saveData()) {
          toast("نسخه پشتیبان بازیابی شد.");
          navigate(current);
        }
      } catch (error) {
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

    const currentParts = input.value.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);
    const today = jalaliParts(new Date());

    calendarMonth = currentParts
      ? { year: +currentParts[1], month: +currentParts[2] }
      : { year: today.year, month: today.month };

    renderCalendar();
  }

  function closeCalendar() {
    document.querySelector(".jalali-calendar")?.remove();
  }

  function renderCalendar() {
    if (!calendarTarget || !calendarMonth) return;

    const { year, month } = calendarMonth;
    const first = gregorianFromJalali(year, month, 1);
    const offset = first.getUTCDay();
    const days = month <= 6 ? 31 : month <= 11 ? 30 :
      (jalaliParts(gregorianFromJalali(year + 1, 1, 1)).year === year + 1 ? 29 : 30);

    const names = ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"];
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
        ${names.map(name => `<span class="calendar-weekday">${name.slice(0, 1)}</span>`).join("")}
        ${cells.join("")}
      </div>`;

    calendarTarget.parentElement.appendChild(calendar);

    calendar.querySelectorAll("[data-month]").forEach(button => {
      button.addEventListener("click", () => {
        let next = month + Number(button.dataset.month);
        let nextYear = year;
        if (next < 1) { next = 12; nextYear--; }
        if (next > 12) { next = 1; nextYear++; }
        calendarMonth = { year: nextYear, month: next };
        renderCalendar();
      });
    });

    calendar.querySelectorAll("[data-day]").forEach(button => {
      button.addEventListener("click", () => {
        calendarTarget.value =
          `${calendarMonth.year}/${String(calendarMonth.month).padStart(2, "0")}/${String(button.dataset.day).padStart(2, "0")}`;
        calendarTarget.dispatchEvent(new Event("change", { bubbles: true }));
        closeCalendar();
      });
    });
  }

  function renderSettings() {
    const el = $("settingsView");
    if (!el) return;

    const existing = el.querySelector(".rq-settings-extra");
    if (existing) existing.remove();

    const panel = document.createElement("div");
    panel.className = "rq-settings-extra";
    panel.innerHTML = `
      <div class="settings-card">
        <h3>ساختار واحدهای کارخانه</h3>
        ${units.map(unit => `
          <div class="settings-unit">
            <strong>${esc(unit.title)}</strong>
            <span>${unit.children.map(x => esc(x.title)).join("، ") || "بدون زیرمجموعه"}</span>
          </div>`).join("")}
      </div>
      <div class="settings-card">
        <h3>پشتیبان‌گیری</h3>
        <p>برای نگهداری اطلاعات، به‌صورت دوره‌ای فایل پشتیبان دریافت کنید.</p>
        <button type="button" class="btn btn-primary" id="extraBackup">دریافت پشتیبان</button>
      </div>`;
    el.appendChild(panel);
    on("extraBackup", "click", downloadBackup);
  }

  function updateDate() {
    const el = $("todayLabel");
    if (el) el.textContent = formatDate(new Date());
  }

  function bindEvents() {
    document.addEventListener("click", event => {
      const target = event.target.closest("button");
      if (!target) return;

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

      if (target.dataset.calendar) {
        openCalendar(target.dataset.calendar);
      }
    });

    on("menuToggle", "click", () =>
      $("sidebar")?.classList.toggle("open")
    );

    on("addRecordBtn", "click", () => openForm());
    on("recordForm", "submit", submitForm);
    on("closeDialog", "click", closeForm);
    on("cancelForm", "click", closeForm);
    on("searchInput", "input", renderModule);
    on("exportBtn", "click", downloadBackup);
    on("settingsExport", "click", downloadBackup);

    on("importFile", "change", event =>
      importBackup(event.target.files?.[0])
    );

    on("clearDataBtn", "click", () => {
      if (!confirm("تمام اطلاعات این دستگاه پاک شود؟ این کار قابل بازگشت نیست.")) return;
      data = {};
      if (saveData()) {
        toast("اطلاعات پاک شد.");
        navigate("dashboard");
      }
    });

    on("recordDialog", "click", event => {
      if (event.target === $("recordDialog")) closeForm();
    });

    document.addEventListener("click", event => {
      if (!event.target.closest(".jalali-field") &&
          !event.target.closest(".jalali-calendar")) {
        closeCalendar();
      }
    });
  }

  function init() {
    updateDate();
    renderNav();
    bindEvents();
    navigate("dashboard");

    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(console.warn);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
