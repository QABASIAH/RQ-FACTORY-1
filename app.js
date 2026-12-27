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
      title
