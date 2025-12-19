let messageEle = document.querySelector("#message")
let headingEle = document.querySelector("#message .heading")
let bodyEle = document.querySelector("#message .body")
let closeEle = document.querySelector("#message .close")

let hasMessage = false
let timeoutID = null

export function showMessage(type, heading, body) {
  if (timeoutID) clearTimeout(timeoutID)

  messageEle.classList.remove("success")
  messageEle.classList.remove("warning")
  messageEle.classList.remove("error")
  messageEle.classList.add(type)
  headingEle.innerText = heading
  bodyEle.innerText = body
  messageEle.classList.add("show")
  hasMessage = true

  timeoutID = setTimeout(() => {
    messageEle.classList.remove("show")
    hasMessage = false
    timeoutID = null
  }, 8000)
}

closeEle.addEventListener("click", () => {
  messageEle.classList.remove("show")
  hasMessage = false
  timeoutID = null
})
