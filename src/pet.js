document.addEventListener("DOMContentLoaded", () => {
  const petList = document.getElementById("pet-list")

  const samplePets = [
    { nome: "Bento", genero: "Macho", idade: "3 anos", descricaoCurta: "Atento e protetor", descricaoLonga: "Bento é esperto, adora brincar e se dá bem com outros cães.", imagem: "images/cachorro1.jpg" },
    { nome: "Lola", genero: "Fêmea", idade: "2 anos", descricaoCurta: "Alegre e sociável", descricaoLonga: "Lola é muito carinhosa e adora companhia.", imagem: "images/cachorro4.jpg" },
    { nome: "Max", genero: "Macho", idade: "4 anos", descricaoCurta: "Tranquilo e dorminhoco", descricaoLonga: "Max é dócil, ideal para quem busca um companheiro calmo.", imagem: "images/cachorro3.jpg" },
    { nome: "Bob", genero: "Macho", idade: "7 anos", descricaoCurta: "Brincalhão e arteiro", descricaoLonga: "Bob é arteiro, mas tem um coração enorme.", imagem: "images/cachorro2.jpg" }
  ]

  if (!localStorage.getItem("miazu_user_id")) {
    localStorage.setItem("miazu_user_id", Date.now().toString())
  }
  const currentUserId = localStorage.getItem("miazu_user_id")

  let storedPets = JSON.parse(localStorage.getItem("miazu_pets_v1")) || []
  let pets = [...samplePets, ...storedPets]

  function renderPets() {
    petList.innerHTML = ""
    pets.forEach(pet => {
      const card = document.createElement("div")
      card.className = "cartao-pet"
      card.innerHTML = `
        <img src="${pet.imagem || 'images/logo 3.png'}" alt="${pet.nome}">
        <div class="info-pet">
          <h3>${pet.nome}</h3>
          <p>${pet.genero} • ${pet.idade}</p>
          <p>${pet.descricaoCurta}</p>
          <p>${pet.descricaoLonga || ""}</p>
        </div>
      `

      if (!pet.userId || pet.userId !== currentUserId) {
        const btn = document.createElement("button")
        btn.className = "btn-visita"
        btn.textContent = "Solicitar visita"
        btn.addEventListener("click", () => {
          alert(`Solicitação de visita enviada para ${pet.nome}!`)
        })
        card.querySelector(".info-pet").appendChild(btn)
      }

      petList.appendChild(card)
    })
  }

  renderPets()
})
