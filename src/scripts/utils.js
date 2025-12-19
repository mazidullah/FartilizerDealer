export function enterKeyToNextInput(inputs) {
  for (let i = 0; i < inputs.length - 1; i++)
    inputs[i].addEventListener("keyup", e => {
      if (e.key === "Enter") selectAndFocus(inputs[i + 1])
    })
}

export function selectAndFocus(input) {
  if (
    input.type === "text" ||
    input.type === "password" ||
    input.type === "number"
  ) {
    input.selectionStart = 0
    input.selectionEnd = input.value.length
    input.focus()
  } else input.focus()
}

export function focusToSelect(inputs) {
  inputs.forEach(input => {
    input.addEventListener("focus", e => {
      e.target.selectionStart = 0
      e.target.selectionEnd = e.target.value.length
    })
  })
}

export function delayFocus(input) {
  setTimeout(() => {
    selectAndFocus(input)
  }, 200)
}
