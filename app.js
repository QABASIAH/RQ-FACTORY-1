(() => {
"use strict";

/* RQ FACTORY - Updated App Core */

const STORE_KEY = "rq_factory_data_v1";

const definitions = {
  production: {
    title: "تولیدات کارخانه",
    icon: "🏭",
    desc: "ثبت و پیگیری تولیدات کارخانه",
    fields: [
      ["عنوان محصول","text",true],
      ["کد محصول","text"],
      ["مقدار تولید","number"],
      ["واحد","text"],
      ["تاریخ","date"],
      ["وضعیت","select",false,["در حال انجام","تکمیل‌شده","متوقف"]],
      ["توضیحات","textarea"]
    ]
  },

  services: {
    title: "خدمات",
    icon: "🛠️",
    desc: "مدیریت خدمات و فعالیت‌های اجرایی",
    fields: [
      ["عنوان خدمت","text",true],
      ["مشتری","text"],
      ["مسئول","text"],
      ["تاریخ","date"],
      ["هزینه","number"],
      ["وضعیت","select",false,["ثبت‌شده","در حال انجام","انجام‌شده"]],
      ["توضیحات","textarea"]
    ]
  },

  transport: {
    title: "ترابری",
    icon: "🚚",
    desc: "ثبت مأموریت‌ها و اطلاعات حمل‌ونقل",
    fields: [
      ["شرح مأموریت","text",true],
      ["راننده","text"],
      ["خودرو","text"],
      ["مبدأ","text"],
      ["مقصد","text"],
      ["تاریخ","date"],
      ["هزینه","number"],
      ["وضعیت","select",false,["برنامه‌ریزی‌شده","در حال انجام","انجام‌شده"]]
    ]
  },

  employees: {
    title: "مدیریت کارکنان",
    icon: "👷",
    desc: "اطلاعات کارکنان",
    fields: [
      ["نام و نام خانوادگی","text",true],
      ["کد پرسنلی","text"],
      ["سمت","text"],
      ["شماره تماس","tel"],
      ["تاریخ شروع همکاری","date"],
      ["توضیحات","textarea"]
    ]
  },

  attendance: {
    title: "حضور و غیاب",
    icon: "🕘",
    desc: "ثبت ورود و خروج کارکنان",
    fields: [
      ["نام کارمند","text",true],
      ["تاریخ","date"],
      ["ساعت ورود","time"],
      ["ساعت خروج","time"],
      ["وضعیت","select",false,["حاضر","غایب","مرخصی","مأموریت"]],
      ["توضیحات","textarea"]
    ]
  },

  inventory: {
    title: "مدیریت انبارها",
    icon: "📦",
    desc: "ثبت کالاها و موجودی انبار",
    fields: [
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
    title: "مشتریان و سفارش‌ها",
    icon: "🤝",
    desc: "مدیریت مشتریان و سفارش‌ها",
    fields: [
      ["نام مشتری","text",true],
      ["شماره تماس","tel"],
      ["شرح سفارش","text"],
      ["تاریخ سفارش","date"],
      ["مبلغ","number"],
      ["وضعیت","select",false,["جدید","در حال پیگیری","تکمیل‌شده","لغوشده"]],
      ["توضیحات","textarea"]
    ]
  },

  quality: {
    title: "کنترل کیفیت",
    icon: "✅",
    desc: "ثبت بازرسی‌ها و نتایج کنترل کیفیت",
    fields: [
      ["عنوان بازرسی","text",true],
      ["محصول/بخش","text"],
      ["بازرس","text"],
      ["تاریخ","date"],
      ["نتیجه","select",false,["تأیید","نیازمند اصلاح","رد"]],
      ["توضیحات","textarea"]
    ]
  },

  users: {
    title: "کاربران و سطح دسترسی",
    icon: "🔐",
    desc: "فهرست کاربران محلی؛ بدون احراز هویت آنلاین",
    fields: [
      ["نام کاربر","text",true],
      ["نام کاربری","text"],
      ["نقش","select",false,["مدیر","اپراتور","مشاهده‌گر"]],
      ["شماره تماس","tel"],
      ["توضیحات","textarea"]
    ]
  },

  contacts: {
    title: "ایمیل و شماره‌ها",
    icon: "☎️",
    desc: "دفترچه تماس و ارتباطات",
    fields: [
      ["عنوان/نام","text",true],
      ["شماره تماس","tel"],
      ["ایمیل","email"],
      ["واحد/سمت","text"],
      ["توضیحات","textarea"]
    ]
  }
};

const navItems = [
  ["dashboard","داشبورد","⌂"],
  ...Object.entries(definitions).map(([key,value]) =>
    [key,value.title,value.icon]
  ),
  ["settings","تنظیمات","⚙"]
];

let data = loadData();
let current = "dashboard";
let editingId = null;

const $ = id => document.getElementById(id);

function on(id,event,callback) {
  const element = $(id);
  if (element) element.addEventListener(event,callback);
}

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

function saveData() {
  try {
    localStorage.setItem(STORE_KEY,JSON.stringify(data));
    return true;
  } catch(error) {
    toast("ذخیره اطلاعات انجام نشد. حافظه دستگاه را بررسی کنید.");
    return false;
  }
}

function rows(key) {
  return Array.isArray(data[key]) ? data[key] : [];
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g,char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  })[char]);
}

function toast(message) {
  const element = $("toast");
  if (!element) return;

  element.textContent = message;
  element.classList.add("show");

  clearTimeout(element._timer);
  element._timer = setTimeout(() => {
    element.classList.remove("show");
  },2500);
}

function renderNav() {
  const make = item => `
    <button class="nav-item ${current === item[0] ? "active" : ""}"
      data-page="${item[0]}">
      <span class="nav-icon">${item[2]}</span>
      <span>${item[1]}</span>
    </button>
  `;

  const side = $("sideNav");
  const bottom = $("bottomNav");

  if (side) side.innerHTML = navItems.map(make).join("");

  if (bottom) {
    bottom.innerHTML = [
      navItems[0],
      navItems[1],
      navItems[2],
      navItems[3],
      navItems[navItems.length-1]
    ].map(make).join("");
  }

  document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click",() => {
      navigate(button.dataset.page);
    });
  });
}

function navigate(page) {
  if (
    page !== "dashboard" &&
    page !== "settings" &&
    !definitions[page]
  ) return;

  current = page;

  $("sidebar")?.classList.remove("open");

  if ($("dashboardView")) {
    $("dashboardView").hidden = page !== "dashboard";
  }

  if ($("moduleView")) {
    $("moduleView").hidden = !definitions[page];
  }

  if ($("settingsView")) {
    $("settingsView").hidden = page !== "settings";
  }

  const title =
    page === "dashboard" ? "داشبورد" :
    page === "settings" ? "تنظیمات" :
    definitions[page].title;

  if ($("pageTitle")) $("pageTitle").textContent = title;

  if ($("pageSubtitle")) {
    $("pageSubtitle").textContent =
      definitions[page]?.desc || "نمای کلی فعالیت‌های RQ FACTORY";
  }

  renderNav();

  if (page === "dashboard") renderDashboard();
  if (definitions[page]) renderModule();
}

function renderDashboard() {
  const total = Object.keys(definitions)
    .reduce((sum,key) => sum + rows(key).length,0);

  const stats = [
    ["کل رکوردهای ثبت‌شده",total],
    ["تولیدات کارخانه",rows("production").length],
    ["خدمات",rows("services").length],
    ["ترابری",rows("transport").length]
  ];

  const statsGrid = $("statsGrid");

  if (statsGrid) {
    statsGrid.innerHTML = stats.map(([title,value]) => `
      <div class="stat-card">
        <span>${title}</span>
        <strong>${Number(value).toLocaleString("fa-IR")}</strong>
      </div>
    `).join("");
  }

  const quickGrid = $("quickGrid");

  if (quickGrid) {
    quickGrid.innerHTML = Object.entries(definitions)
      .slice(0,6)
      .map(([key,value]) => `
        <button class="quick-card" data-quick="${key}">
          <span class="quick-icon">${value.icon}</span>
          <b>${value.title}</b>
        </button>
      `).join("");
  }

  document.querySelectorAll("[data-quick]").forEach(button => {
    button.addEventListener("click",() => {
      navigate(button.dataset.quick);
    });
  });
}

function renderModule() {
  const def = definitions[current];
  if (!def) return;

  if ($("moduleIntro")) {
    $("moduleIntro").textContent = def.desc;
  }

  if ($("tableHead")) {
    $("tableHead").innerHTML =
      def.fields.slice(0,4)
        .map(field => `<th>${field[0]}</th>`)
        .join("") + "<th>عملیات</th>";
  }

  const query = ($("searchInput")?.value || "")
    .trim()
    .toLocaleLowerCase("fa");

  const list = rows(current).filter(record =>
    Object.values(record)
      .join(" ")
      .toLocaleLowerCase("fa")
      .includes(query)
  );

  if ($("tableBody")) {
    $("tableBody").innerHTML = list.map(record => `
      <tr>
        ${def.fields.slice(0,4).map(field => `
          <td>${esc(record[field[0]] || "—")}</td>
        `).join("")}

        <td>
          <div class="row-actions">
            <button class="mini-btn" data-edit="${esc(record.id)}">
              ویرایش
            </button>
            <button class="mini-btn delete" data-delete="${esc(record.id)}">
              حذف
            </button>
          </div>
        </td>
      </tr>
    `).join("");
  }

  if ($("emptyState")) {
    $("emptyState").hidden = list.length > 0;
  }

  document.querySelectorAll("[data-edit]").forEach(button => {
    button.addEventListener("click",() => {
      openForm(button.dataset.edit);
    });
  });

  document.querySelectorAll("[data-delete]").forEach(button => {
    button.addEventListener("click",() => {
      deleteRow(button.dataset.delete);
    });
  });
}

function openForm(id = null) {
  const def = definitions[current];
  if (!def || !$("recordDialog") || !$("formFields")) return;

  editingId = id;

  const old = rows(current).find(record => record.id === id) || {};

  if ($("dialogTitle")) {
    $("dialogTitle").textContent =
      id ? "ویرایش اطلاعات" : "ثبت " + def.title;
  }

  $("formFields").innerHTML = def.fields.map((field,index) => {
    const [label,type,required,options] = field;
    const value = old[label] ?? "";

    let control = "";

    if (type === "textarea") {
      control = `
        <textarea name="${index}">${esc(value)}</textarea>
      `;
    } else if (type === "select") {
      control = `
        <select name="${index}">
          ${(options || []).map(option => `
            <option value="${esc(option)}"
              ${option === value ? "selected" : ""}>
              ${esc(option)}
            </option>
          `).join("")}
        </select>
      `;
    } else {
      control = `
        <input
          name="${index}"
          type="${type}"
          value="${esc(value)}"
          ${required ? "required" : ""}
        >
      `;
    }

    return `
      <div class="field ${type === "textarea" ? "full" : ""}">
        <label>${label}${required ? " *" : ""}</label>
        ${control}
      </div>
    `;
  }).join("");

  $("recordDialog").showModal();
}

function saveRecord(event) {
  event.preventDefault();

  const def = definitions[current];
  if (!def || !$("recordForm")) return;

  const values = {};

  def.fields.forEach((field,index) => {
    const input = $("recordForm").elements[String(index)];
    values[field[0]] = input ? input.value.trim() : "";
  });

  const list = rows(current);

  if (editingId) {
    const index = list.findIndex(record => record.id === editingId);

    if (index >= 0) {
      list[index] = {
        ...list[index],
        ...values,
        updatedAt: new Date().toISOString()
      };
    }
  } else {
    list.unshift({
      id: createId(),
      ...values,
      createdAt: new Date().toISOString()
    });
  }

  data[current] = list;

  if (!saveData()) return;

  $("recordDialog")?.close();
  $("recordForm").reset();

  editingId = null;

  renderModule();
  toast("اطلاعات با موفقیت ذخیره شد.");
}

function createId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  return Date.now().toString(36) +
    Math.random().toString(36).slice(2);
}

function deleteRow(id) {
  if (!confirm("این مورد حذف شود؟")) return;

  data[current] = rows(current)
    .filter(record => record.id !== id);

  saveData();
  renderModule();

  toast("مورد حذف شد.");
}

function backup() {
  const backupData = {
    app: "RQ FACTORY",
    version: 1,
    createdAt: new Date().toISOString(),
    data
  };

  const blob = new Blob(
    [JSON.stringify(backupData,null,2)],
    {type:"application/json"}
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "rq-factory-backup.json";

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

      if (
        !incoming ||
        typeof incoming !== "object" ||
        Array.isArray(incoming)
      ) throw new Error("invalid backup");

      if (!confirm(
        "اطلاعات پشتیبان با اطلاعات فعلی ادغام شود؟ اطلاعات قبلی حذف نمی‌شوند."
      )) return;

      Object.keys(definitions).forEach(key => {
        if (Array.isArray(incoming[key])) {
          data[key] = [
            ...incoming[key],
            ...rows(key).filter(old =>
              !incoming[key].some(item => item.id === old.id)
            )
          ];
        }
      });

      if (!saveData()) return;

      navigate(current);
      toast("بازیابی پشتیبان انجام شد.");

    } catch {
      toast("فایل پشتیبان معتبر نیست.");
    }
  };

  reader.onerror = () => {
    toast("خواندن فایل با خطا مواجه شد.");
  };

  reader.readAsText(file);
}

function updateDate() {
  const label = $("todayLabel");
  if (!label) return;

  label.textContent = new Intl.DateTimeFormat("fa-IR",{
    dateStyle:"full"
  }).format(new Date());
}

/* Event handlers */

on("menuToggle","click",() => {
  $("sidebar")?.classList.toggle("open");
});

on("addRecordBtn","click",() => openForm());

on("recordForm","submit",saveRecord);

on("cancelForm","click",() => {
  $("recordDialog")?.close();
});

on("closeDialog","click",() => {
  $("recordDialog")?.close();
});

on("searchInput","input",renderModule);

on("exportBtn","click",backup);

on("settingsExport","click",backup);

on("importFile","change",event => {
  const file = event.target.files?.[0];

  if (file) importBackup(file);

  event.target.value = "";
});

on("clearDataBtn","click",() => {
  if (!confirm(
    "همه اطلاعات ذخیره‌شده روی این دستگاه پاک شود؟ این کار قابل بازگشت نیست."
  )) return;

  data = {};

  if (saveData()) {
    navigate("dashboard");
    toast("اطلاعات این دستگاه پاک شد.");
  }
});

/* Date and navigation initialization */

updateDate();

renderNav();
navigate("dashboard");

/* Service worker */

if (
  "serviceWorker" in navigator &&
  location.protocol.startsWith("http")
) {
  window.addEventListener("load",() => {
    navigator.serviceWorker
      .register("./sw.js")
      .catch(error => {
        console.warn("Service worker registration failed:",error);
      });
  });
}

})();
