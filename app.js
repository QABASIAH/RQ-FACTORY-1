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
        ["واحد محل کار", "select", false, units.map(x => x.title)],
        ["تاریخ استخدام", "jalali"],
        ["وضعیت همکاری", "select", false, ["فعال", "غیرفعال", "مرخصی"]],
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
        ["وضعیت", "select", true, ["حاضر", "غایب", "مرخصی", "مأموریت"]],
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
        ["نتیجه", "select", false, ["تأیید", "نیازمند اصلاح", "رد"]],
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

  function on(elementId, event, callback) {
    $(elementId)?.addEventListener(event, callback);
  }

  // تبدیل دقیق تاریخ شمسی به میلادی با استفاده از تقویم فارسی مرورگر
  function jalaliParts(date) {
    const parts = new Intl.DateTimeFormat(
      "en-US-u-ca-persian-nu-latn",
      {
        year: "numeric",
        month: "numeric",
        day: "numeric",
        timeZone: "UTC"
      }
    ).formatToParts(date);

    const get = type => Number(parts.find(x => x.type === type)?.value);

    return {
      year: get("year"),
      month: get("month"),
      day: get("day")
    };
  }

  function jalaliToday() {
    const p = jalaliParts(new Date());
    return `${p.year}/${String(p.month).padStart(2, "0")}/${String(p.day).padStart(2, "0")}`;
  }

  function jalaliToISO(value) {
    const match = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(
      String(value || "").trim().replace(/-/g, "/")
    );

    if (!match) return "";

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    if (month < 1 || month > 12 || day < 1 || day > 31) return "";

    // آغاز سال شمسی معمولاً در محدوده ۲۰ تا ۲۱ مارس است.
    // جست‌وجوی روزبه‌روز مانع خطای تبدیل سال‌های کبیسه می‌شود.
    const start = Date.UTC(year + 621, 2, 17);

    for (let offset = 0; offset <= 10; offset++) {
      const candidate = new Date(start + offset * 86400000);
      const p = jalaliParts(candidate);

      if (p.year !== year || p.month !== 1 || p.day !== 1) continue;

      const passedDays =
        month <= 6
          ? (month - 1) * 31 + day - 1
          : 186 + (month - 7) * 30 + day - 1;

      const result = new Date(candidate.getTime() + passedDays * 86400000);
      const check = jalaliParts(result);

      if (check.year === year && check.month === month && check.day === day) {
        return result.toISOString().slice(0, 10);
      }

      return "";
    }

    return "";
  }

  function isoToJalali(value) {
    if (!value) return "";

    const date = new Date(
      value.length === 10 ? value + "T12:00:00Z" : value
    );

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

    if ($("sideNav")) {
      $("sideNav").innerHTML = items.map(make).join("");
    }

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
    if ($("moduleView")) {
      $("moduleView").hidden = page === "dashboard" || page === "settings";
    }
    if ($("settingsView")) $("settingsView").hidden = page !== "settings";

    if ($("pageTitle")) {
      $("pageTitle").textContent =
        page === "dashboard" ? "داشبورد" :
        page === "settings" ? "تنظیمات" : moduleTitle();
    }

    if ($("pageSubtitle")) {
      $("pageSubtitle").textContent =
        page === "dashboard" ? "نمای کلی فعالیت‌های RQ FACTORY" :
        page === "settings" ? "تنظیمات و مدیریت اطلاعات" :
        definitions[page]?.desc || "مدیریت عملیات و اطلاعات این بخش";
    }

    const back = $("backButton");

    if (back) {
      back.hidden = page === "dashboard";
      back.onclick = () => {
        if (currentUnit && current !== currentUnit.id) {
          navigate(currentUnit.id);
        } else {
          navigate("dashboard");
        }
      };
    }

    renderNav();

    if (page === "dashboard") renderDashboard();
    if (page !== "dashboard" && page !== "settings") renderModule();
    if (page === "settings") renderSettings();
  }

  function renderDashboard() {
    const total = Object.keys(definitions)
      .reduce((sum, key) => sum + rows(key).length, 0) +
      units.reduce((sum, unit) => {
        sum += rows(moduleKey(unit.id)).length;
        unit.children.forEach(child => {
          sum += rows(moduleKey(child.id)).length;
        });
        return sum;
      }, 0);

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

  function pieceStatus(record) {
    if (record.sentAt || record["وضعیت"] === "ارسال شد") {
      return "ارسال شد";
    }

    const route = Array.isArray(record.route) ? record.route : [];
    const history = Array.isArray(record.workflow) ? record.workflow : [];

    if (!route.length) return "در حال انجام فرآیند";

    const allCompleted = route.every(stage => {
      const last = [...history].reverse().find(item => item.stage === stage);
      return last && last.status === "انجام‌شده";
    });

    return allCompleted ? "آماده ارسال" : "در حال انجام فرآیند";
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

    const filtered = list.filter(record => {
      syncPieceStatus(record);
      return Object.values(record).join(" ").toLowerCase().includes(search);
    });

    if ($("tableBody")) {
      $("tableBody").innerHTML = filtered.map((record, index) => {
        const status = syncPieceStatus(record);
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
                ${esc(status)}
              </span>
              ${status === "ارسال شد" && record["تاریخ ارسال"]
                ? `<small>${esc(record["تاریخ ارسال"])}</small>` : ""}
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
    saveData();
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
      $("dialogTitle").textContent = recordId
        ? "ویرایش اطلاعات" : "ثبت اطلاعات جدید";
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

    for (let index = 0; index < fields.length; index++) {
      const field = fields[index];
      let value = formData.get("f" + index) ?? "";

      if (field[1] === "jalali") {
        const raw = String(value).trim()
          .replace(/[۰-۹]/g, digit => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
          .replace(/-/g, "/");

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
    }

    const key = moduleKey(current);
    const list = rows(key);
    let savedRecord;

    if (editingId) {
      const index = list.findIndex(item => item.id === editingId);

      if (index < 0) {
        toast("رکورد پیدا نشد.");
        return;
      }

      savedRecord = {
        ...list[index],
        ...record,
        updatedAt: now()
      };

      list[index] = savedRecord;
      toast("اطلاعات ویرایش شد.");
    } else {
      savedRecord = {
        id: id(),
        ...record,
        route: [],
        workflow: [],
        createdAt: now()
      };

      list.push(savedRecord);
      toast("اطلاعات ثبت شد.");
    }

    // وضعیت فرآیند فقط از روی مسیر و سوابق محاسبه می‌شود.
    if (current === "production" || current === "services" || unitFor(current)) {
      syncPieceStatus(savedRecord);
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

  function allStages() {
    return units.flatMap(unit => [
      unit.title,
      ...unit.children.map(child => child.title)
    ]);
  }

  function showWorkflowHistory(record) {
    const history = Array.isArray(record.workflow) ? record.workflow : [];
    const route = Array.isArray(record.route) ? record.route : [];

    const routeText = route.length
      ? route.map((stage, index) => `${index + 1}. ${stage}`).join("\n")
      : "مسیر هنوز تعریف نشده است";

    const historyText = history.length
      ? history.map((step, index) =>
          `${index + 1}. ${step.stage} | ${step.jalaliDate} ${step.time || ""} | ` +
          `${step.operator || "بدون مسئول"} | ${step.status}`
        ).join("\n")
      : "هنوز عملیاتی ثبت نشده است";

    alert(
      "مسیر تعریف‌شده:\n" + routeText +
      "\n\nسوابق عملیات:\n" + historyText
    );
  }

  function editRoute(record) {
    const stages = allStages();

    const currentRoute = Array.isArray(record.route) ? record.route : [];

    const answer = prompt(
      "مسیر مراحل را با شماره وارد کنید.\n" +
      "هر مرحله را با ویرگول جدا کنید.\n\n" +
      "مراحل قابل انتخاب:\n" +
      stages.map((stage, index) => `${index + 1}. ${stage}`).join("\n") +
      "\n\nمسیر فعلی:\n" + currentRoute.join("، ") +
      "\n\nمسیر جدید را وارد کنید:"
    );

    if (answer === null) return;

    const newRoute = answer.split(/[،,]/)
      .map(item => item.trim())
      .filter(Boolean);

    if (!newRoute.length) {
      if (!confirm("مسیر قطعه خالی شود؟")) return;
    }

    const invalid = newRoute.find(stage => !stages.includes(stage));

    if (invalid) {
      toast("مرحله «" + invalid + "» در فهرست واحدها وجود ندارد.");
      return;
    }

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

    const stageList = route.map((stage, index) =>
      `${index + 1}. ${stage}`
    ).join("\n");

    const stageChoice = prompt(
      "مرحله‌ای را که می‌خواهید ثبت کنید انتخاب کنید.\n" +
      "برای برگشت به مرحله قبلی نیز می‌توانید همان مرحله را دوباره ثبت کنید.\n\n" +
      stageList +
      "\n\nنام دقیق مرحله را وارد کنید:"
    );

    if (!stageChoice) return;

    const stage = route.find(item => item === stageChoice.trim());

    if (!stage) {
      toast("این مرحله در مسیر تعریف‌شده قطعه نیست.");
      return;
    }

    const quantity = prompt("تعداد ورودی این مرحله:");
    if (quantity === null) return;

    const weight = prompt("وزن ورودی این مرحله:");
    if (weight === null) return;

    const operator = prompt("نام مسئول یا اپراتور:");
    if (operator === null) return;

    const status = prompt(
      "وضعیت این مرحله را وارد کنید:\n" +
      "انجام‌شده\nدر حال انجام\nمعیوب",
      "انجام‌شده"
    );

    if (status === null) return;

    const allowed = ["انجام‌شده", "در حال انجام", "معیوب"];

    if (!allowed.includes(status.trim())) {
      toast("وضعیت واردشده معتبر نیست.");
      return;
    }

    const currentTime = new Intl.DateTimeFormat("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(new Date());

    if (!Array.isArray(record.workflow)) record.workflow = [];

    record.workflow.push({
      id: id(),
      stage,
      quantity,
      weight,
      operator,
      status: status.trim(),
      timestamp: now(),
      jalaliDate: jalaliToday(),
      time: currentTime
    });

    record["سالن فعلی"] = stage;
    record.sentAt = null;
    record["تاریخ ارسال"] = "";
    record["ساعت ارسال"] = "";

    syncPieceStatus(record);
    record.updatedAt = now();

    if (saveData()) {
      toast("عملیات مرحله ثبت شد.");
      showWorkflowHistory(record);
      renderModule();
    }
  }

  function sendPiece(record) {
    const status = syncPieceStatus(record);

    if (status !== "آماده ارسال") {
      toast("تا تکمیل تمام مراحل، امکان ثبت ارسال وجود ندارد.");
      return;
    }

    const receiver = prompt("نام تحویل‌گیرنده یا مسئول ارسال:");

    if (receiver === null) return;

    const currentTime = new Intl.DateTimeFormat("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(new Date());

    record.sentAt = now();
    record["تاریخ ارسال"] = jalaliToday();
    record["ساعت ارسال"] = currentTime;
    record["تحویل‌گیرنده"] = receiver.trim();
    record["وضعیت"] = "ارسال شد";
    record.updatedAt = now();

    if (saveData()) {
      toast("ارسال قطعه ثبت شد.");
      renderModule();
    }
  }

  function openWorkflow(recordId) {
    const key = moduleKey(current);
    const record = rows(key).find(item => item.id === recordId);

    if (!record) return;

    const status = syncPieceStatus(record);

    const action = prompt(
      "مدیریت گردش قطعه\n\n" +
      "وضعیت فعلی: " + status + "\n\n" +
      "۱ - تعریف یا ویرایش مسیر مراحل\n" +
      "۲ - ثبت عملیات یک مرحله\n" +
      "۳ - مشاهده پرونده و سوابق\n" +
      "۴ - ثبت ارسال قطعه\n\n" +
      "شماره عملیات را وارد کنید:"
    );

    if (action === "1") {
      editRoute(record);
    } else if (action === "2") {
      registerWorkflowStep(record);
    } else if (action === "3") {
      showWorkflowHistory(record);
    } else if (action === "4") {
      sendPiece(record);
    }
  }

  function downloadBackup() {
    const backup = {
      application: "RQ FACTORY",
      version: 3,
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

            map.set(recordId, {
              ...map.get(recordId),
              ...item,
              id: recordId
            });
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
      ? { year: Number(currentParts[1]), month: Number(currentParts[2]) }
      : { year: today.year, month: today.month };

    renderCalendar();
  }

  function closeCalendar() {
    document.querySelector(".jalali-calendar")?.remove();
  }

  function daysInJalaliMonth(year, month) {
    if (month <= 6) return 31;
    if (month <= 11) return 30;

    const currentStart = jalaliToISO(`${year}/12/01`);
    const nextStart = jalaliToISO(`${year + 1}/01/01`);

    if (!currentStart || !nextStart) return 29;

    const difference =
      (Date.parse(nextStart + "T00:00:00Z") -
       Date.parse(currentStart + "T00:00:00Z")) / 86400000;

    return difference - 1;
  }

  function renderCalendar() {
    if (!calendarTarget || !calendarMonth) return;

    const { year, month } = calendarMonth;
    const firstISO = jalaliToISO(`${year}/${month}/01`);

    if (!firstISO) {
      toast("ساخت تقویم برای این ماه ممکن نیست.");
      return;
    }

    const first = new Date(firstISO + "T00:00:00Z");
    const offset = (first.getUTCDay() + 1) % 7;
    const days = daysInJalaliMonth(year, month);

    const names = ["ش", "ی", "د", "س", "چ", "پ", "ج"];
    const cells = [];

    for (let i = 0; i < offset; i++) cells.push("<span></span>");

    for (let day = 1; day <= days; day++) {
      cells.push(`
        <button type="button" data-day="${day}">
          ${fa(day)}
        </button>`);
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
        ${names.map(name =>
          `<span class="calendar-weekday">${name}</span>`
        ).join("")}
        ${cells.join("")}
      </div>`;

    calendarTarget.parentElement.appendChild(calendar);

    calendar.querySelectorAll("[data-month]").forEach(button => {
      button.addEventListener("click", () => {
        let next = month + Number(button.dataset.month);
        let nextYear = year;

        if (next < 1) {
          next = 12;
          nextYear--;
        }

        if (next > 12) {
          next = 1;
          nextYear++;
        }

        calendarMonth = { year: nextYear, month: next };
        renderCalendar();
      });
    });

    calendar.querySelectorAll("[data-day]").forEach(button => {
      button.addEventListener("click", () => {
        calendarTarget.value =
          `${calendarMonth.year}/${String(calendarMonth.month).padStart(2, "0")}/${String(button.dataset.day).padStart(2, "0")}`;

        calendarTarget.dispatchEvent(
          new Event("change", { bubbles: true })
        );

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
        <button type="button" class="btn btn-primary" id="extraBackup">
          دریافت پشتیبان
        </button>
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
      if (!confirm("تمام اطلاعات این دستگاه پاک شود؟ این کار قابل بازگشت نیست.")) {
        return;
      }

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
