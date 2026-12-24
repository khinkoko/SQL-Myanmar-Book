export const lessons = [
  { id: 1, title: "SQL မိတ်ဆက်", subtitle: "SQL ဆိုတာဘာလဲ", body: "SQL (Structured Query Language) သည် Relational Database များထဲရှိ အချက်အလက်များကို ဖန်တီးခြင်း၊ ရှာဖွေခြင်း၊ ပြင်ဆင်ခြင်းနှင့် ဖျက်ခြင်းတို့အတွက် အသုံးပြုသော ဘာသာစကားဖြစ်သည်။", code: "SELECT 'Hello SQL' AS message;", explain: "SELECT သည် Database မှ အချက်အလက်ကို ရွေးချယ်ဖော်ပြရန် အသုံးပြုသည်။" },
  { id: 2, title: "Database အခြေခံ", subtitle: "Database, Table, Row, Column", body: "Database သည် အချက်အလက်များကို စနစ်တကျ သိမ်းဆည်းထားသော နေရာဖြစ်သည်။ Table တွင် Row (အတန်း) နှင့် Column (ကော်လံ) များ ပါဝင်သည်။", code: "CREATE TABLE students (id INTEGER, name TEXT, age INTEGER);", explain: "students အမည်ရှိ Table တစ်ခု ဖန်တီးသည်။" },
  { id: 3, title: "CREATE DATABASE", subtitle: "Database ဖန်တီးခြင်း", body: "CREATE DATABASE ကို Database အသစ်တစ်ခု ဖန်တီးရန် အသုံးပြုသည်။ SQLite တွင် Database ကို ဖိုင်အဖြစ် ဖွင့်လှစ်နိုင်သည်။", code: "CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT);", explain: "ဤဥပမာသည် SQLite လေ့ကျင့်ခန်းအတွက် Table ဖန်တီးပြထားခြင်းဖြစ်သည်။" },
  { id: 4, title: "CREATE TABLE", subtitle: "Table ဖန်တီးခြင်း", body: "CREATE TABLE ဖြင့် Table အသစ်တစ်ခု ဖန်တီးနိုင်သည်။ Column တစ်ခုစီတွင် Data Type သတ်မှတ်ပေးရသည်။", code: "CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, price REAL);", explain: "books Table တွင် id, title, price ကော်လံများ ပါဝင်သည်။" },
  { id: 5, title: "INSERT INTO", subtitle: "Data ထည့်သွင်းခြင်း", body: "INSERT INTO သည် Table ထဲသို့ Row အသစ်များ ထည့်ရန် အသုံးပြုသည်။", code: "INSERT INTO students (id, name, age) VALUES (1, 'Aung Aung', 18);", explain: "students Table ထဲသို့ ကျောင်းသားတစ်ဦး၏ အချက်အလက် ထည့်သည်။" },
  { id: 6, title: "SELECT", subtitle: "Data ရွေးချယ်ဖော်ပြခြင်း", body: "SELECT သည် Table ထဲမှ လိုအပ်သော Column များကို ဖော်ပြရန် အသုံးပြုသည်။ * သည် Column အားလုံးကို ဆိုလိုသည်။", code: "SELECT * FROM students;", explain: "students Table ထဲရှိ Row နှင့် Column အားလုံးကို ဖော်ပြသည်။" },
  { id: 7, title: "WHERE", subtitle: "သတ်မှတ်ချက်ဖြင့် ရှာဖွေခြင်း", body: "WHERE သည် သတ်မှတ်ထားသော အခြေအနေနှင့် ကိုက်ညီသည့် Row များကိုသာ ရွေးထုတ်ပေးသည်။", code: "SELECT * FROM students WHERE age >= 18;", explain: "အသက် ၁၈ နှစ်နှင့်အထက် ကျောင်းသားများကို ဖော်ပြသည်။" },
  { id: 8, title: "UPDATE", subtitle: "Data ပြင်ဆင်ခြင်း", body: "UPDATE သည် ရှိပြီးသား Data ကို ပြင်ဆင်ရန် အသုံးပြုသည်။ WHERE မပါလျှင် Row အားလုံး ပြောင်းလဲနိုင်သည်။", code: "UPDATE students SET age = 19 WHERE id = 1;", explain: "id သည် 1 ဖြစ်သော ကျောင်းသား၏ အသက်ကို 19 သို့ ပြင်သည်။" },
  { id: 9, title: "DELETE", subtitle: "Data ဖျက်ခြင်း", body: "DELETE သည် Table ထဲမှ Row များကို ဖျက်ရန် အသုံးပြုသည်။ WHERE မပါလျှင် Row အားလုံး ဖျက်နိုင်သဖြင့် သတိပြုပါ။", code: "DELETE FROM students WHERE id = 1;", explain: "id သည် 1 ဖြစ်သော Row ကို ဖျက်သည်။" },
  { id: 10, title: "ORDER BY", subtitle: "အစီအစဉ်တကျ စီခြင်း", body: "ORDER BY သည် Result များကို ASC (ငယ်စဉ်ကြီးလိုက်) သို့မဟုတ် DESC (ကြီးစဉ်ငယ်လိုက်) စီရန် အသုံးပြုသည်။", code: "SELECT * FROM students ORDER BY name ASC;", explain: "ကျောင်းသားအမည်များကို အက္ခရာစဉ်အတိုင်း စီပြသည်။" }
];

export const examples = [
  { title: "ကျောင်းသားအားလုံး", code: "SELECT * FROM students;" },
  { title: "အသက် ၁၈ နှစ်အထက်", code: "SELECT name, age FROM students WHERE age >= 18;" },
  { title: "အမည်အလိုက် စီရန်", code: "SELECT * FROM students ORDER BY name ASC;" },
  { title: "အရေအတွက်တွက်ရန်", code: "SELECT COUNT(*) AS total FROM students;" },
  { title: "အမည်ပြင်ရန်", code: "UPDATE students SET name = 'Mg Mg' WHERE id = 1;" }
];

export const questions = [
  { q: "Database ထဲမှ Data ကို ရွေးချယ်ရန် ဘယ် Command ကို သုံးသလဲ။", choices: ["INSERT", "SELECT", "DELETE", "UPDATE"], answer: "SELECT", why: "SELECT သည် Data ကို ရွေးချယ်ဖော်ပြသည်။" },
  { q: "Table အသစ်ဖန်တီးရန် ဘယ် Command ကို သုံးသလဲ။", choices: ["MAKE TABLE", "NEW TABLE", "CREATE TABLE", "ADD TABLE"], answer: "CREATE TABLE", why: "CREATE TABLE ဖြင့် Table အသစ်ဖန်တီးသည်။" },
  { q: "သတ်မှတ်ချက်ဖြင့် Row ရွေးရန် ဘယ် Clause ကို သုံးသလဲ။", choices: ["ORDER BY", "WHERE", "GROUP", "VALUES"], answer: "WHERE", why: "WHERE သည် Condition ဖြင့် Row များကို စစ်ထုတ်သည်။" },
  { q: "Data အသစ်ထည့်ရန် ဘယ် Command ကို သုံးသလဲ။", choices: ["INSERT INTO", "SELECT", "ALTER", "DROP"], answer: "INSERT INTO", why: "INSERT INTO သည် Row အသစ်ထည့်သည်။" },
  { q: "Result ကို ကြီးစဉ်ငယ်လိုက် စီရန်?", choices: ["ASC", "UP", "DESC", "SORT"], answer: "DESC", why: "DESC သည် Descending order ဖြစ်သည်။" }
];

export const databaseSites = [
  { name: "MySQL", url: "https://dev.mysql.com/doc/", desc: "MySQL Official Documentation" },
  { name: "PostgreSQL", url: "https://www.postgresql.org/docs/", desc: "PostgreSQL Official Documentation" },
  { name: "SQLite", url: "https://www.sqlite.org/docs.html", desc: "SQLite Official Documentation" },
  { name: "SQL Server", url: "https://learn.microsoft.com/sql/", desc: "Microsoft SQL Server Documentation" },
  { name: "W3Schools SQL", url: "https://www.w3schools.com/sql/", desc: "SQL Tutorial and Examples" }
];