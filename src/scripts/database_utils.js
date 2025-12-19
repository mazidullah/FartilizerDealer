export function createDatabase() {
  const { DatabaseSync } = require("node:sqlite")
  try {
    const db = new DatabaseSync("database.db")

    db.prepare(
      `
        CREATE TABLE STORE(
          ID INTEGER,
          Name TEXT,
          Address TEXT,
          MobileNo TEXT,
          CreatedTimestamp INTEGER,
          PRIMARY KEY("ID" AUTOINCREMENT)
        )
      `
    ).run()

    db.prepare(
      `
        CREATE TABLE USERS(
          ID INTEGER,
          Name TEXT, 
          Password TEXT, 
          CreatedTimestamp INTEGER,
          LastLoginTimestamp INTEGER,
          Role TEXT,
          Access TEXT,
          PRIMARY KEY("ID" AUTOINCREMENT)
        )
      `
    ).run()

    db.prepare(
      `
        CREATE TABLE CUSTOMERS(
          ID INTEGER,
          Name TEXT, 
          FatherName TEXT,
          DateOfBirth INTEGER,
          NID TEXT,
          MobileNo TEXT,
          District INTEGER,
          Upazila INTEGER,
          'Union' INTEGER,
          'Word' INTEGER,
          Village INTEGER,
          Picture BLOB,
          NIDPicture BLOB,
          Due TEXT,
          CreatedTimestamp INTEGER,
          PRIMARY KEY("ID" AUTOINCREMENT)
        )
      `
    ).run()

    db.prepare(
      `
        CREATE TABLE DISTRICT(
          ID INTEGER,
          Name TEXT, 
          CreatedTimestamp INTEGER,
          PRIMARY KEY("ID" AUTOINCREMENT)
        )
      `
    ).run()

    db.prepare(
      `
        CREATE TABLE UPAZILA(
          ID INTEGER,
          Name TEXT, 
          CreatedTimestamp INTEGER,
          PRIMARY KEY("ID" AUTOINCREMENT)
        )
      `
    ).run()

    db.prepare(
      `
        CREATE TABLE 'UNION'(
          ID INTEGER,
          Name TEXT, 
          CreatedTimestamp INTEGER,
          PRIMARY KEY("ID" AUTOINCREMENT)
        )
      `
    ).run()

    db.prepare(
      `
        CREATE TABLE 'WORD'(
          ID INTEGER,
          Name TEXT, 
          CreatedTimestamp INTEGER,
          PRIMARY KEY("ID" AUTOINCREMENT)
        )
      `
    ).run()

    db.prepare(
      `
        CREATE TABLE VILLAGE(
          ID INTEGER,
          Name TEXT, 
          CreatedTimestamp INTEGER,
          PRIMARY KEY("ID" AUTOINCREMENT)
        )
      `
    ).run()

    db.prepare(
      `
        CREATE TABLE FERTILIZER(
          ID INTEGER,
          Name TEXT, 
          Price TEXT,
          CreatedTimestamp INTEGER,
          PRIMARY KEY("ID" AUTOINCREMENT)
        )
      `
    ).run()

    db.prepare(
      `
        CREATE TABLE INVOICE(
          ID INTEGER,
          CustomerID,
          ProductDetails TEXT,
          TotalBill TEXT,
          Discount TEXT,
          Payable TEXT,
          IsPaid INTEGER,
          Canceled INTEGER,
          CreatedTimestamp INTEGER,
          PRIMARY KEY("ID" AUTOINCREMENT)
        )
      `
    ).run()

    db.close()
  } catch (err) {
    return err.message
  }

  return 0
}

export function nextRowId(tableName) {
  const { DatabaseSync } = require("node:sqlite")
  const db = new DatabaseSync("database.db")
  const sql = `SELECT * FROM ${tableName}`
  const result = db.prepare(sql).all().length
  db.close()

  return result + 1
}

export function currentRowId(tableName) {
  const { DatabaseSync } = require("node:sqlite")
  const db = new DatabaseSync("database.db")
  const sql = `SELECT * FROM ${tableName}`
  const result = db.prepare(sql).all().length
  db.close()

  return result
}

export function hasData(tableName, columnName, data) {
  let hasData = false
  const datas = getAllData(tableName)

  for (let i = 0; i < datas.length; i++) {
    if (datas[i][columnName] === data) {
      hasData = true
      break
    }
  }

  return hasData
}

export function getData(tableName, conditions) {
  const { DatabaseSync } = require("node:sqlite")
  const db = new DatabaseSync("database.db")
  const sql = `SELECT * FROM ${tableName} ${conditions}`
  const result = db.prepare(sql).get()

  db.close()
  return result
}

export function getAllData(tableName, conditions = "") {
  const { DatabaseSync } = require("node:sqlite")
  const db = new DatabaseSync("database.db")
  const sql = `SELECT * FROM ${tableName} ${conditions}`

  const result = db.prepare(sql).all()

  db.close()
  return result
}

export function insertInto(tableName, columns, values) {
  const { DatabaseSync } = require("node:sqlite")
  const db = new DatabaseSync("database.db")
  const qusmrk = new Array(columns.length).fill("?").join()
  const sql = `INSERT INTO ${tableName}(${columns.join(",")}) VALUES(${qusmrk})`

  const result = db.prepare(sql).run(...values)

  db.close()
  return result
}

export function updateInto(tableName, columns, values, conditions) {
  const { DatabaseSync } = require("node:sqlite")
  const db = new DatabaseSync("database.db")
  const clmQusPair = columns.map(c => ` ${c} = ?`).join()
  const sql = `UPDATE ${tableName} SET ${clmQusPair} ${conditions}`
  const result = db.prepare(sql).run(...values)

  db.close()
  return result
}

export function deleteFrom(tableName, conditions) {
  const { DatabaseSync } = require("node:sqlite")
  const db = new DatabaseSync("database.db")
  const sql = `DELETE FROM ${tableName}${conditions ? " " + conditions : ""}`

  const result = db.prepare(sql).run()

  db.close()
  return result
}
