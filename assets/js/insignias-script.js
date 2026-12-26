async function getInsignias(container, jsonData) {
  const insigniasContainer = document.getElementById(container)

  try {
    const res = await fetch(jsonData)
    const data = await res.json()

    data.forEach(item => {
      const insignia = document.createElement('div')
      insignia.classList.add('badge-skill')
      insignia.innerHTML =
        `<a href="${item.link}" target="_blank" rel="noopener noreferrer" class="badge-link">
      <img src="${item.imagen}" alt="${item.titulo}" title="${item.titulo}" class="insignia-imagen">
      </a>
      <p>${item.titulo}</p>
      `


      insigniasContainer.appendChild(insignia)
    })
  }
  catch (error) {
    console.error(error)
  }
}
getInsignias('insignias', 'assets/data/insignias.json')
