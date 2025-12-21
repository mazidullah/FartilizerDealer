import { enterKeyToNextInput, focusToSelect, delayFocus } from "./utils.js"
import { getData } from "./database_utils.js"
import { showMessage } from "./message.js"

enterKeyToNextInput([username, password, login, username])
focusToSelect([username, password])

togglePassword.addEventListener("change", e => {
  if (e.target.checked) password.type = "text"
  else password.type = "password"
})

clear.addEventListener("click", () => {
  username.value = ""
  password.value = ""

  username.focus()
})

login.addEventListener("click", () => {
  if (!username.value.trim().length) {
    showMessage("error", "Invalid Username", "Enter a valid username")
    delayFocus(username)
    return
  }

  if (!password.value.trim().length) {
    showMessage("error", "Invalid Password", "Enter a valid password")
    delayFocus(password)
    return
  }

  let user = getData("USERS", `WHERE Name='${username.value.trim()}'`)

  if (!user || user.Password !== password.value.trim()) {
    showMessage("error", "Invalid Input", "Invalid username or password.")
    delayFocus(username)
    return
  }

  const { ipcRenderer } = require("electron/renderer")

  if (user.Role === "admin") ipcRenderer.send("adminWindow", user)
  else ipcRenderer.send("mainWindow", user)

  window.close()
})

username.focus()
