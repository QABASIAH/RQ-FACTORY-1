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
        ["مقدار تولید", "number"],
        ["واحد", "text"],
        ["تاریخ", "date"],
        ["وضعیت", "select", false, ["در حال انجام", "تکمیل‌شده", "متوقف"]],
        ["توضیحات", "textarea"]
      ]
    },

    services: {
      title: "خدمات",
      icon: "🛠️",
      desc: "مدیریت خدمات و فعالیت‌های اجرایی",
      fields: [
        ["عنوان خدمت", "text", true],
        ["مشتری", "text"],
        ["مسئول", "text"],
        ["تاریخ", "date"],
        ["هزینه", "number"],
        ["وضعیت", "select", false, ["ثبت‌شده", "در حال انجام", "انجام‌شده"]],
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
        ["وضعیت", "select", false, ["برنامه‌ریزی‌شده", "در حال انجام", "انجام‌شده"]]
      ]
    },

    employees: {
      title: "مدیریت کارکنان",
      icon: "👷",
      desc: "اطلاعات کارکنان",
      fields: [
        ["نام و نام خانوادگی", "text", true],
        ["کد پرسنلی", "text"],
        ["سمت", "text"],
        ["شماره تماس", "tel"],
        ["تاریخ شروع همکاری", "date"],
        ["توضیحات", "textarea"]
      ]
    },

    attendance: {
      title: "حضور و غیاب",
      icon: "🕘",
      desc: "ثبت ورود و خروج کارکنان",
      fields: [
        ["نام کارمند", "text", true],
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
        ["محصول/بخش", "text"],
        ["بازرس", "text"],
        ["تاریخ", "date"],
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
        ["نقش", "select", false, ["مدیر", "اپراتور", "مشاهده‌گر"]],
        ["شماره تماس", "tel"],
        ["توضیحات", "textarea"]
      ]
    },

    contacts: {
      title: "ایمیل و شماره‌ها",
      icon: "☎️",
      desc: "دفترچه تماس و ارتباطات",
      fields: [
        ["عنوان/نام", "text", true],
        ["شماره تماس", "tel"],
        ["ایمیل", "email"],
        ["واحد/سمت", "text"],
        ["توضیحات", "textarea"]
      ]
    }
  };

  const navItems = [
    ["dashboard", "داشبورد", "⌂"],
    ...Object.entries(definitions).map(([key, value]) => [
      key,
      value.title,
      value.icon
    ]),
    ["settings", "تنظیمات", "⚙"]
  ];

  const $ = id => document.getElementById(id);

  let current = "dashboard";
  let editingId = null;
  let data = loadData();

  function on(id, event, callback) {
    const element = $(id);
    if (element) {
      element.addEventListener(event, callback);
    }
  }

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
      "'": "&#39;"
    })[char]);
  }

  function makeId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }

    return "rq-" + Date.now() + "-" +
      Math.random().toString(36).slice(2);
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
      const bottomItems = [
        navItems[0],
        navItems[1],
        navItems[2],
        navItems[3],
        navItems[navItems.length - 1]
      ];

      bottomNav.innerHTML = bottomItems.map(makeButton).join("");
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

    const sidebar = $("sidebar");
    if (sidebar) sidebar.classList.remove("open");

    const dashboard = $("dashboardView");
    const module = $("moduleView");
    const
