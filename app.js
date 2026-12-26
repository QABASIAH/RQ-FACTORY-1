(() => {
  "use strict";

  const STORE_KEY = "rq_factory_data_v1";

  const definitions = {
    production: {
      title: "تولیدات کارخانه",
      icon: "🏭",
      desc: "ثبت و پیگیری تولیدات کارخانه",
      fields: [
        ["عنوان محصول", "text", true],
        ["کد محصول", "text"],
        ["سالن تولید", "text"],
        ["مقدار تولید", "number"],
        ["وزن", "number"],
        ["واحد", "text"],
        ["تاریخ", "date"],
        ["وضعیت", "select", false, ["در حال انجام", "تکمیل‌شده", "متوقف"]],
        ["توضیحات", "textarea"]
      ]
    },

    services: {
      title: "خدمات",
      icon: "🛠️",
      desc: "مدیریت خدمات و قطعات مشتریان",
      fields: [
        ["نام قطعه", "text", true],
        ["کد قطعه", "text"],
        ["نام مشتری", "text"],
        ["تعداد ورودی", "number"],
        ["وزن ورودی", "number"],
        ["وضعیت ورودی", "text"],
        ["فرآیند انجام‌شده", "text"],
        ["تعداد خروجی", "number"],
        ["وزن خروجی", "number"],
        ["وضعیت خروجی", "text"],
        ["تاریخ ورود", "date"],
        ["تحویل‌گیرنده", "text"],
        ["توضیحات", "textarea"]
      ]
    },

    transport: {
      title: "ترابری",
      icon: "🚚",
      desc: "ثبت مأموریت‌ها و اطلاعات حمل‌ونقل",
      fields: [
        ["شرح مأموریت", "text", true],
        ["راننده", "text"],
        ["خودرو", "text"],
        ["مبدأ", "text"],
        ["مقصد", "text"],
        ["تاریخ", "date"],
        ["هزینه", "number"],
        ["وضعیت", "select", false, ["برنامه‌ریزی‌شده", "در حال انجام", "انجام‌شده"]],
        ["توضیحات", "textarea"]
      ]
    },

    employees: {
      title: "مدیریت کارکنان",
      icon: "👷",
      desc: "اطلاعات کارکنان کارخانه",
      fields: [
        ["نام", "text", true],
        ["نام خانوادگی", "text"],
        ["کد پرسنلی", "text"],
        ["شماره تماس", "tel"],
        ["سمت", "text"],
        ["واحد یا سالن", "text"],
        ["تاریخ استخدام", "date"],
        ["وضعیت همکاری", "select", false, ["فعال", "غیرفعال", "مرخصی"]],
        ["توضیحات", "textarea"]
      ]
    },

    attendance: {
      title: "حضور و غیاب",
      icon: "🕘",
      desc: "ثبت ورود و خروج کارکنان",
      fields: [
        ["نام کارمند", "text", true],
        ["کد پرسنلی", "text"],
        ["تاریخ", "date"],
        ["ساعت ورود", "time"],
        ["ساعت خروج", "time"],
        ["وضعیت", "select", false, ["حاضر", "غایب", "مرخصی", "مأموریت"]],
        ["توضیحات", "textarea"]
      ]
    },

    inventory: {
      title: "مدیریت انبارها",
      icon: "📦",
      desc: "ثبت کالاها و موجودی انبار",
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
      icon: "🤝",
      desc: "مدیریت مشتریان و سفارش‌ها",
      fields: [
        ["نام مشتری", "text", true],
        ["شماره تماس", "tel"],
        ["شرح سفارش", "text"],
        ["تاریخ سفارش", "date"],
        ["تعداد", "number"],
        ["وزن", "number"],
        ["مبلغ", "number"],
        ["وضعیت", "select", false, ["جدید", "در حال پیگیری", "تکمیل‌شده", "لغوشده"]],
        ["توضیحات", "textarea"]
      ]
    },

    quality: {
      title: "کنترل کیفیت",
      icon: "✅",
      desc: "ثبت بازرسی‌ها و نتایج کنترل کیفیت",
      fields: [
        ["عنوان بازرسی", "text", true],
        ["محصول یا قطعه", "text"],
        ["سالن", "text"],
        ["بازرس", "text"],
        ["تاریخ", "date"],
        ["تعداد سالم", "number"],
        ["تعداد معیوب", "number"],
        ["نتیجه", "select", false, ["تأیید", "نیازمند اصلاح", "رد"]],
        ["توضیحات", "textarea"]
      ]
    },

    users: {
      title: "کاربران و سطح دسترسی",
      icon: "🔐",
      desc: "فهرست اطلاعات کاربران",
      fields: [
        ["نام کاربر", "text", true],
        ["نام کاربری", "text"],
        ["سمت", "text"],
        ["وضعیت", "select", false, ["فعال", "غیرفعال"]],
        ["توضیحات", "textarea"]
      ]
    },

    contacts: {
      title: "ایمیل و شماره‌ها",
      icon: "☎️",
      desc: "دفترچه تماس و ارتباطات",
      fields: [
        ["عنوان یا نام", "text", true],
        ["شماره تماس", "tel"],
        ["ایمیل", "email"],
        ["واحد یا سمت", "text"],
        ["توضیحات", "textarea"]
      ]
    }
  };

  const navItems = [
    ["dashboard", "داشبورد", "⌂"],
    ...Object.entries(definitions).map(([key, item]) => [
      key,
      item.title,
      item.icon
    ]),
    ["settings", "تنظیمات", "⚙"]
  ];

  const $ = id => document.getElementById(id);

  let current = "dashboard";
  let editingId = null;
  let data = loadData();

  function loadData() {
    try {
      const saved = localStorage.getItem(STORE_KEY);
      const parsed = saved ? JSON.parse(saved) : {};

      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? parsed
        : {};
    } catch (error) {
      console.error("خطا در خواندن اطلاعات:", error);
      return {};
    }
  }

  function saveData() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error("خطا در ذخیره اطلاعات:", error);
      toast("ذخیره اطلاعات انجام نشد.");
      return false;
    }
  }

  function rows(key) {
    return Array.isArray(data[key]) ? data[key] : [];
  }

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function makeId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }

    return "rq-" + Date.now() + "-" +
      Math.random().toString(36).slice(2);
  }

  function on(id, event, callback) {
    const element = $(id);
    if (element) {
      element.addEventListener(event, callback);
    }
  }

  function toast(message) {
    const element = $("toast");
    if (!element) return;

    element.textContent = message;
    element.classList.add("show");

    clearTimeout(toast.timer);

    toast.timer = setTimeout(() => {
      element.classList.remove("show");
    }, 2500);
  }

  function renderNav() {
    const makeButton = item => `
      <button
        type="button"
        class="nav-item ${current === item[0] ? "active" : ""}"
        data-page="${item[0]}"
      >
        <span class="nav-icon">${item[2]}</span>
        <span>${esc(item[1])}</span>
      </button>
    `;

    const sideNav = $("sideNav");
    const bottomNav = $("bottomNav");

    if (sideNav) {
      sideNav.innerHTML = navItems.map(makeButton).join("");
    }

    if (bottomNav) {
      const items = [
        navItems[0],
        navItems[1],
        navItems[2],
        navItems[3],
        navItems[navItems.length - 1]
      ];

      bottomNav.innerHTML = items.map(makeButton).join("");
    }
  }

  function navigate(page) {
    if (
      page !== "dashboard" &&
      page !== "settings" &&
      !definitions[page]
    ) {
      return;
    }

    current = page;

    $("sidebar")?.classList.remove("open");

    const dashboard = $("dashboardView");
    const module = $("moduleView");
    const settings = $("settingsView");

    if (dashboard) dashboard.hidden = page !== "dashboard";
    if (module) module.hidden = !definitions[page];
    if (settings) settings.hidden = page !== "settings";

    const title = page === "dashboard"
      ? "داشبورد"
      : page === "settings"
        ? "تنظیمات"
        : definitions[page].title;

    if ($("pageTitle")) {
      $("pageTitle").textContent = title;
    }

    if ($("pageSubtitle")) {
      $("pageSubtitle").textContent =
        page === "dashboard"
          ? "نمای کلی فعالیت‌های RQ FACTORY"
          : page === "settings"
            ? "تنظیمات و مدیریت اطلاعات"
            : definitions[page].desc;
    }

    renderNav();

    if (page === "dashboard") renderDashboard();
    if (definitions[page]) renderModule();
  }

  function renderDashboard() {
    const stats = $("statsGrid");
    const quick = $("quickGrid");

    const total = Object.keys(definitions).reduce(
      (sum, key) => sum + rows(key).length,
      0
    );

    const cards = [
      ["تعداد کل اطلاعات", total, "📊"],
      ["تولیدات ثبت‌شده", rows("production").length, "🏭"],
      ["خدمات ثبت‌شده", rows("services").length, "🛠️"],
      ["کارکنان ثبت‌شده", rows("employees").length, "👷"]
    ];

    if (stats) {
      stats.innerHTML = cards.map(card => `
        <div class="stat-card">
          <span>${card[2]}</span>
          <strong>${Number(card[1]).toLocaleString("fa-IR")}</strong>
          <small>${card[0]}</small>
        </div>
      `).join("");
    }

    if (quick) {
      quick.innerHTML = Object.entries(definitions).map(([key, item]) => `
        <button
          type="button"
          class="quick-card"
          data-page="${key}"
        >
          <span>${item.icon}</span>
          <strong>${esc(item.title)}</strong>
          <small>ورود به بخش</small>
        </button>
      `).join("");
    }
  }

  function renderModule() {
    const config = definitions[current];
    if (!config) return;

    const search = ($("searchInput")?.value || "")
      .trim()
      .toLowerCase();

    if ($("moduleIntro")) {
      $("moduleIntro").textContent = config.desc;
    }

    if ($("tableHead")) {
      $("tableHead").innerHTML = `
        <th>ردیف</th>
        ${config.fields.map(field => `<th>${esc(field[0])}</th>`).join("")}
        <th>عملیات</th>
      `;
    }

    const filtered = rows(current).filter(record => {
      const text = Object.values(record).join(" ").toLowerCase();
      return text.includes(search);
    });

    if ($("tableBody")) {
      $("tableBody").innerHTML = filtered.map((record, index) => `
        <tr>
          <td>${(index + 1).toLocaleString("fa-IR")}</td>

          ${config.fields.map(field => `
            <td>${esc(record[field[0]]) || "—"}</td>
          `).join("")}

          <td class="table-actions">
            <button
              type="button"
              class="btn btn-outline"
              data-edit="${esc(record.id)}"
            >ویرایش</button>

            <button
              type="button"
              class="btn btn-danger"
              data-delete="${esc(record.id)}"
            >حذف</button>
          </td>
        </tr>
      `).join("");
    }

    if ($("emptyState")) {
      $("emptyState").hidden = filtered.length !== 0;
    }
  }

  function openForm(id = null) {
    const config = definitions[current];
    if (!config) return;

    editingId = id;

    const record = id
      ? rows(current).find(item => item.id === id)
      : {};

    if (id && !record) {
      toast("اطلاعات موردنظر پیدا نشد.");
      return;
    }

    if ($("dialogTitle")) {
      $("dialogTitle").textContent = id
        ? "ویرایش اطلاعات"
        : "ثبت اطلاعات جدید";
    }

    const formFields = $("formFields");
    if (!formFields) return;

    formFields.innerHTML = config.fields.map((field, index) => {
      const [label, type, required, options] = field;
      const value = record[label] ?? "";
      const fieldId = "field_" + index;

      let input = "";

      if (type === "textarea") {
        input = `
          <textarea
            id="${fieldId}"
            name="f${index}"
            ${required ? "required" : ""}
          >${esc(value)}</textarea>
        `;
      } else if (type === "select") {
        input = `
          <select
            id="${fieldId}"
            name="f${index}"
            ${required ? "required" : ""}
          >
            <option value="">انتخاب کنید</option>

            ${(options || []).map(option => `
              <option
                value="${esc(option)}"
                ${value === option ? "selected" : ""}
              >${esc(option)}</option>
            `).join("")}
          </select>
        `;
      } else {
        input = `
          <input
            id="${fieldId}"
            name="f${index}"
            type="${type}"
            value="${esc(value)}"
            ${required ? "required" : ""}
            ${type === "number" ? 'min="0" step="any"' : ""}
          >
        `;
      }

      return `
        <label class="form-field" for="${fieldId}">
          <span>${esc(label)}${required ? " *" : ""}</span>
          ${input}
        </label>
      `;
    }).join("");

    const dialog = $("recordDialog");
    if (!dialog) return;

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeForm() {
    const dialog = $("recordDialog");

    if (!dialog) return;

    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }

    editingId = null;
  }

  function submitForm(event) {
    event.preventDefault();

    const config = definitions[current];
    const form = $("recordForm");

    if (!config || !form) return;

    const formData = new FormData(form);
    const record = {};

    config.fields.forEach((field, index) => {
      record[field[0]] = formData.get("f" + index) ?? "";
    });

    const list = rows(current);

    if (editingId) {
      const index = list.findIndex(item => item.id === editingId);

      if (index < 0) {
        toast("رکورد موردنظر پیدا نشد.");
        return;
      }

      list[index] = {
        ...list[index],
        ...record,
        updatedAt: new Date().toISOString()
      };

      toast("اطلاعات ویرایش شد.");
    } else {
      list.push({
        id: makeId(),
        ...record,
        createdAt: new Date().toISOString()
      });

      toast("اطلاعات با موفقیت ثبت شد.");
    }

    data[current] = list;

    if (saveData()) {
      closeForm();
      renderModule();
      renderDashboard();
    }
  }

  function deleteRecord(id) {
    const record = rows(current).find(item => item.id === id);
    if (!record) return;

    if (!confirm("آیا از حذف این رکورد مطمئن هستید؟")) {
      return;
    }

    data[current] = rows(current).filter(item => item.id !== id);

    if (saveData()) {
      toast("رکورد حذف شد.");
      renderModule();
      renderDashboard();
    }
  }

  function downloadBackup() {
    const backup = {
      application: "RQ FACTORY",
      version: 1,
      exportedAt: new Date().toISOString(),
      data
    };

    const blob = new Blob(
      [JSON.stringify(backup, null, 2)],
      { type: "application/json;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download =
      "RQ-FACTORY-backup-" +
      new Date().toISOString().slice(0, 10) +
      ".json";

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

        const incoming =
          parsed.data && typeof parsed.data === "object"
            ? parsed.data
            : parsed;

        if (
          !incoming ||
          typeof incoming !== "object" ||
          Array.isArray(incoming)
        ) {
          throw new Error("فرمت فایل نامعتبر است.");
        }

        for (const key of Object.keys(definitions)) {
          if (!Array.isArray(incoming[key])) continue;

          const existing = rows(key);
          const map = new Map(
            existing.map(item => [item.id, item])
          );

          incoming[key].forEach(item => {
            if (!item || typeof item !== "object") return;

            const id = item.id || makeId();

            map.set(id, {
              ...map.get(id),
              ...item,
              id
            });
          });

          data[key] = Array.from(map.values());
        }

        if (saveData()) {
          toast("اطلاعات پشتیبان با اطلاعات فعلی ادغام شد.");
          navigate(current);
        }
      } catch (error) {
        console.error(error);
        toast("فایل پشتیبان معتبر نیست.");
      }

      if ($("importFile")) {
        $("importFile").value = "";
      }
    };

    reader.onerror = () => {
      toast("خواندن فایل با خطا روبه‌رو شد.");
    };

    reader.readAsText(file);
  }

  function updateDate() {
    const element = $("todayLabel");
    if (!element) return;

    element.textContent = new Intl.DateTimeFormat("fa-IR", {
      dateStyle: "full"
    }).format(new Date());
  }

  function bindEvents() {
    document.addEventListener("click", event => {
      const target = event.target;
      if (!target || typeof target.closest !== "function") return;

      const pageButton = target.closest("[data-page]");

      if (pageButton) {
        navigate(pageButton.dataset.page);
        return;
      }

      const editButton = target.closest("[data-edit]");

      if (editButton) {
        openForm(editButton.dataset.edit);
        return;
      }

      const deleteButton = target.closest("[data-delete]");

      if (deleteButton) {
        deleteRecord(deleteButton.dataset.delete);
      }
    });

    on("menuToggle", "click", () => {
      $("sidebar")?.classList.toggle("open");
    });

    on("addRecordBtn", "click", () => openForm());

    on("recordForm", "submit", submitForm);

    on("closeDialog", "click", closeForm);

    on("cancelForm", "click", closeForm);

    on("searchInput", "input", renderModule);

    on("exportBtn", "click", downloadBackup);

    on("settingsExport", "click", downloadBackup);

    on("importFile", "change", event => {
      importBackup(event.target.files?.[0]);
    });

    on("clearDataBtn", "click", () => {
      if (!confirm("تمام اطلاعات این دستگاه پاک شود؟ این کار قابل بازگشت نیست.")) {
        return;
      }

      data = {};

      if (saveData()) {
        toast("اطلاعات دستگاه پاک شد.");
        navigate("dashboard");
      }
    });

    on("recordDialog", "click", event => {
      if (event.target === $("recordDialog")) {
        closeForm();
      }
    });
  }

  function init() {
    updateDate();
    renderNav();
    bindEvents();
    navigate("dashboard");

    if (
      "serviceWorker" in navigator &&
      location.protocol !== "file:"
    ) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("./sw.js")
          .catch(error => {
            console.warn("Service Worker:", error);
          });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
