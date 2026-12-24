import initSqlJs from "sql.js";

let databasePromise;

export async function runSql(sql) {
  if (!databasePromise) {
    databasePromise = initSqlJs({
      locateFile: file => `https://sql.js.org/dist/${file}`
    }).then(SQL => {
      const db = new SQL.Database();
      db.run("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, age INTEGER, city TEXT);");
      db.run("INSERT INTO students (name, age, city) VALUES ('Aung Aung', 18, 'Yangon'), ('Su Su', 20, 'Mandalay'), ('Mg Mg', 17, 'Bago');");
      return db;
    });
  }
  const db = await databasePromise;
  const results = db.exec(sql);
  return results.map(result => ({
    columns: result.columns,
    values: result.values
  }));
}