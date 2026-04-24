const container = document.getElementById("container-burbujas")

function crearBurbuja(){
    const div = document.createElement("div")
    div.classList.add("corazon")
   div.style.left = `${Math.random() * 100}vw`
    const size = Math.random() * 15 + 10
    div.style.width = `${size}px`
    div.style.height = `${size}px`
    div.style.animationName = "moverArriba"
    div.style.animationDuration = `${Math.random()* 3 + 2}s`
    container.appendChild(div)

    div.addEventListener("animationend", ()=>{
        div.remove()
    })
}

window.addEventListener("DOMContentLoaded", ()=>{
    setInterval(crearBurbuja, 100)
})