
let count = 0
let countEl = document.getElementById("countDisplay")
let saveEl= document.getElementById("save-el")

function increment() {
  
  count += 1
  countEl.innerText = count
 console.log(count)
  
}

function save() {
  let countNum = count + " - "
  saveEl.textContent += countNum
  countEl.innerText = 0
  count = 0
}


/*let welcomeEl = document.getElementById("welcome-el")
welcomeEl.innerText = greeting + name + "😊"*/
                                        





















