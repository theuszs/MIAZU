document.addEventListener("DOMContentLoaded", () => {
  const samplePets = [
    { nome: "Bento", genero: "Macho", idade: "3 anos", imagem: "src/images/cachorro1.jpg" },
    { nome: "Lola", genero: "Fêmea", idade: "2 anos", imagem: "src/images/cachorro4.jpg" },
    { nome: "Max", genero: "Macho", idade: "4 anos", imagem: "src/images/cachorro3.jpg" },
    { nome: "Bob", genero: "Macho", idade: "7 anos", imagem: "src/images/cachorro2.jpg" }
  ]

  let storedPets = JSON.parse(localStorage.getItem("miazu_pets_v1")) || []
  let pets = [...samplePets, ...storedPets]

  const list = document.getElementById("carouselList")
  const prevBtn = document.getElementById("prevBtn")
  const nextBtn = document.getElementById("nextBtn")

  pets.forEach(pet => {
    const li = document.createElement("li")
    li.className = "card"
    li.innerHTML = `
      <div class="img-wrap">
        <img src="${pet.imagem || 'src/images/logo 3.png'}" alt="${pet.nome}">
      </div>
      <div class="card-bottom">
        <p class="name">${pet.nome}</p>
        <p class="meta">${pet.genero} • ${pet.idade}</p>
      </div>
    `
    list.appendChild(li)
  })

  let index = 0
  const visible = 3

  function measure() {
    const firstCard = list.querySelector(".card")
    const cardWidth = firstCard ? firstCard.offsetWidth : 240
    const gap = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--gap")) || 16
    return cardWidth + gap
  }

  function update() {
    const move = index * measure()
    list.style.transform = `translateX(-${move}px)`
  }

  nextBtn.addEventListener("click", () => {
    index++
    if (index > pets.length - visible) index = 0
    update()
  })

  prevBtn.addEventListener("click", () => {
    index--
    if (index < 0) index = pets.length - visible
    update()
  })

  window.addEventListener("resize", update)
  update()
})
