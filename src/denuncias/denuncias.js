document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("form-denuncia");
  const listaDenuncias = document.getElementById("lista-denuncias");

  let denuncias = JSON.parse(localStorage.getItem("denuncias")) || [];

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const local = document.getElementById("local").value;
    const descricao = document.getElementById("descricao").value;
    const imagemInput = document.getElementById("imagem");
    const imagem = imagemInput.files[0] ? URL.createObjectURL(imagemInput.files[0]) : "";

    const denuncia = { titulo, local, descricao, imagem };
    denuncias.push(denuncia);

    localStorage.setItem("denuncias", JSON.stringify(denuncias));
    formulario.reset();
    carregarDenuncias();
  });

  function carregarDenuncias() {
    listaDenuncias.innerHTML = "";
    denuncias.forEach((denuncia, index) => {
      const card = document.createElement("div");
      card.className = "cartao-denuncia";

      if (denuncia.imagem) {
        const img = document.createElement("img");
        img.src = denuncia.imagem;
        card.appendChild(img);
      }

      const info = document.createElement("div");
      info.className = "info-denuncia";

      const titulo = document.createElement("h3");
      titulo.textContent = denuncia.titulo;

      const local = document.createElement("p");
      local.textContent = `Local: ${denuncia.local}`;

      const descricao = document.createElement("p");
      descricao.textContent = denuncia.descricao;

      const excluirBtn = document.createElement("button");
      excluirBtn.textContent = "Excluir";
      excluirBtn.className = "btn-excluir";
      excluirBtn.addEventListener("click", () => {
        denuncias.splice(index, 1);
        localStorage.setItem("denuncias", JSON.stringify(denuncias));
        carregarDenuncias();
      });

      info.appendChild(titulo);
      info.appendChild(local);
      info.appendChild(descricao);
      info.appendChild(excluirBtn);

      card.appendChild(info);
      listaDenuncias.appendChild(card);
    });
  }

  carregarDenuncias();
});
