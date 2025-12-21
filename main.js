import { app, BrowserWindow, ipcMain, dialog } from "electron"
import path from "node:path"
import os from "node:os"
import fs from "node:fs"
import { DatabaseSync } from "node:sqlite"

const createAdminWindow = () => {
  const window = new BrowserWindow({
    width: 400,
    height: 550,
    icon: path.resolve(import.meta.dirname, "src/assets/farmer.png"),
    webPreferences: {
      sandbox: false,
      contextIsolation: false,
      nodeIntegration: true,
      devTools: false,
    },
  })

  window.loadFile(path.join(import.meta.dirname, "src/createAdmin.html"))
  window.setMenu(null)
  window.resizable = false

  return window
}

const loginWindow = () => {
  const window = new BrowserWindow({
    width: 400,
    height: 500,
    icon: path.resolve(import.meta.dirname, "src/assets/farmer.png"),
    webPreferences: {
      sandbox: false,
      contextIsolation: false,
      nodeIntegration: true,
      devTools: false,
    },
  })

  window.loadFile(path.join(import.meta.dirname, "src/login.html"))
  window.setMenu(null)
  window.resizable = false
  return window
}

const adminWindow = user => {
  console.log(path.resolve(import.meta.dirname, "src/assets/farmer.png"))

  const window = new BrowserWindow({
    title: `Fartilizer (Login as ${user.Name} [Admin])`,
    icon: path.resolve(import.meta.dirname, "src/assets/farmer.png"),
    webPreferences: {
      sandbox: false,
      contextIsolation: false,
      nodeIntegration: true,
      //devTools: false
    },
  })

  window.loadFile(path.join(import.meta.dirname, "src/admin.html"))
  // window.setMenu(null)
  window.maximize()
  return window
}

const mainWindow = user => {
  const window = new BrowserWindow({
    title: `Fartilizer (Login as ${user.Name})`,
    icon: path.resolve(import.meta.dirname, "src/assets/farmer.png"),
    webPreferences: {
      sandbox: false,
      contextIsolation: false,
      nodeIntegration: true,
      //devTools: false
    },
  })

  window.loadFile(path.join(import.meta.dirname, "src/main.html"))
  // window.setMenu(null)
  window.maximize()
  return window
}

app.whenReady().then(() => {
  let window = null

  try {
    const db = new DatabaseSync("database.db")
    const users = db.prepare("SELECT * from USERS WHERE `Role`='admin'").run()
    db.close()
    window = loginWindow()
  } catch (err) {
    window = createAdminWindow()
  }

  ipcMain.on("createAdminWindow", () => {
    window = createAdminWindow()
  })

  ipcMain.on("loginWindow", () => {
    window = loginWindow()
  })

  ipcMain.on("adminWindow", (_, args) => {
    window = adminWindow(args)
  })

  ipcMain.on("mainWindow", (_, args) => {
    window = mainWindow(args)
  })

  ipcMain.handle("setDatabase", async e => {
    const databasePath = await dialog.showOpenDialog(window, {
      title: "Select Database file",
      buttonLabel: "Select",
      defaultPath: os.homedir(),
      properties: ["openFile"],
      filters: [
        { name: "Database File", extensions: ["db", "DB"] },
        { name: "images", extensions: ["png"] },
      ],
    })

    if (databasePath.filePaths[0]) {
      // check database file here!
      fs.copyFileSync(
        databasePath.filePaths[0],
        path.resolve(import.meta.dirname, "database.db")
      )
      return true
    } else return false
  })

  ipcMain.on("restart", () => {
    app.relaunch()
  })
})

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit()
  }
})

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})
