import { enterKeyToNextInput, focusToSelect, delayFocus } from "./utils.js"
import { createDatabase, insertInto } from "./database_utils.js"
import { showMessage } from "./message.js"

enterKeyToNextInput([username, password, repeatPassword, createAdmin, username])
focusToSelect([username, password, repeatPassword])

togglePassword.addEventListener("change", e => {
  if (e.target.checked) {
    password.type = "text"
    repeatPassword.type = "text"
  } else {
    password.type = "password"
    repeatPassword.type = "password"
  }
})

clear.addEventListener("click", () => {
  username.value = ""
  password.value = ""
  repeatPassword.value = ""

  username.focus()
})

setDatabase.addEventListener("click", async () => {
  const { ipcRenderer } = require("electron/renderer")
  let isSetted = await ipcRenderer.invoke("setDatabase")

  if (isSetted) {
    ipcRenderer.send("restart")
    window.close()
  }
})

createAdmin.addEventListener("click", () => {
  createAdmin.disabled = true
  setDatabase.disabled = true
  clear.disabled = true

  let time = new Date().getTime()

  if (!username.value.length) {
    showMessage("error", "Invalid Username", "Please enter a valid user name.")
    createAdmin.disabled = false
    setDatabase.disabled = false
    clear.disabled = false
    delayFocus(username)
    return
  }
  if (!password.value.length) {
    showMessage("error", "Invalid Password", "Please enter a valid password.")
    createAdmin.disabled = false
    setDatabase.disabled = false
    clear.disabled = false
    delayFocus(password)
    return
  }
  if (password.value !== repeatPassword.value) {
    showMessage("error", "Invalid Password", "Password does not match")
    createAdmin.disabled = false
    setDatabase.disabled = false
    clear.disabled = false
    delayFocus(password)
    return
  }

  if (createDatabase()) {
    showMessage("error", "Error", "Could not create database.")
    delayFocus(setDatabase)
    return
  }

  insertInto(
    "USERS",
    [
      "Name",
      "Password",
      "CreatedTimestamp",
      "LastLoginTimestamp",
      "Role",
      "Access",
    ],
    [username.value, password.value, time, time, "admin", "all"]
  )

  const { ipcRenderer } = require("electron/renderer")
  ipcRenderer.send("restart")
  window.close()
})

username.focus()
