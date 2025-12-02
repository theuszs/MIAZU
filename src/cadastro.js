document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("pet-form")
  const petList = document.getElementById("pet-list")

  if (!localStorage.getItem("miazu_user_id")) {
    localStorage.setItem("miazu_user_id", Date.now().toString())
  }
  const currentUserId = localStorage.getItem("miazu_user_id")

  let storedPets = JSON.parse(localStorage.getItem("miazu_pets_v1")) || []

  function renderPets() {
    petList.innerHTML = ""
    storedPets
      .filter(pet => pet.userId === currentUserId)
      .forEach(pet => {
        const card = document.createElement("div")
        card.className = "cartao-pet"
        card.innerHTML = `
          <img src="${pet.imagem || 'images/logo 3.png'}" alt="${pet.nome}">
          <div class="info-pet">
            <h3>${pet.nome}</h3>
            <p>${pet.genero} • ${pet.idade}</p>
            <p>${pet.descricaoCurta}</p>
            <p>${pet.descricaoLonga || ""}</p>
            <button class="btn-excluir">Excluir</button>
          </div>
        `
        card.querySelector(".btn-excluir").addEventListener("click", () => {
          storedPets = storedPets.filter(p => p.id !== pet.id)
          localStorage.setItem("miazu_pets_v1", JSON.stringify(storedPets))
          renderPets()
        })
        petList.appendChild(card)
      })
  }

  renderPets()

  form.addEventListener("submit", e => {
    e.preventDefault()
    const fileInput = document.getElementById("pet-photo")
    const file = fileInput.files[0]

    if (file) {
      const reader = new FileReader()
      reader.onload = function(evt) {
        salvarPet(evt.target.result) // imagem convertida em Base64
      }
      reader.readAsDataURL(file)
    } else {
      salvarPet(null)
    }

    function salvarPet(imagemBase64) {
      const novoPet = {
        id: Date.now(),
        userId: currentUserId,
        nome: document.getElementById("pet-name").value,
        genero: document.getElementById("pet-gender").value,
        idade: document.getElementById("pet-age").value,
        descricaoCurta: document.getElementById("pet-short").value,
        descricaoLonga: document.getElementById("pet-desc").value,
        imagem: imagemBase64
      }
      storedPets.push(novoPet)
      localStorage.setItem("miazu_pets_v1", JSON.stringify(storedPets))
      renderPets()
      form.reset()
      alert("Animal cadastrado com sucesso!")
    }
  })
})
