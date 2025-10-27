const resultado = document.getElementById("resultado");
const marcaInput = document.getElementById("marcaInput");
const buscarBtn = document.getElementById("buscarBtn");

buscarBtn.addEventListener("click", async () => {
  const marca = marcaInput.value.trim();
  if (!marca) {
    resultado.innerHTML = "<p>Por favor, ingresa una marca.</p>";
    return;
  }

  resultado.innerHTML = "<p>Buscando modelos...</p>";

  try {
    const res = await fetch(`/api/marcas/${marca}`);
    if (!res.ok) throw new Error("Marca no encontrada");

    const data = await res.json();
    resultado.innerHTML = `
      <h2>Modelos de ${data.marca}</h2>
      <ul>
        ${data.modelos
          .map(
            (m) =>
              `<li><button class="modeloBtn" data-modelo="${m}">${m}</button></li>`
          )
          .join("")}
      </ul>
      <div id="vinInputDiv"></div>
      <div id="specsDiv"></div>
    `;

    document.querySelectorAll(".modeloBtn").forEach((btn) => {
      btn.addEventListener("click", () => {
        mostrarVinInput(btn.dataset.modelo);
      });
    });
  } catch (err) {
    resultado.innerHTML = `<p style="color:red;">${err.message}</p>`;
  }
});

function mostrarVinInput(modelo) {
  const vinDiv = document.getElementById("vinInputDiv");
  vinDiv.innerHTML = `
    <p>Ingresar VIN para ${modelo}:</p>
    <input type="text" id="vinInput" placeholder="Ej: 5YJ3E1EA7JF000000" />
    <button id="buscarVinBtn">Buscar especificaciones</button>
  `;
  const specsDiv = document.getElementById("specsDiv");
  specsDiv.innerHTML = "";

  document.getElementById("buscarVinBtn").addEventListener("click", async () => {
    const vin = document.getElementById("vinInput").value.trim();
    if (!vin) {
      specsDiv.innerHTML = "<p>Por favor, ingresa un VIN.</p>";
      return;
    }
    specsDiv.innerHTML = "<p>Cargando especificaciones...</p>";

    try {
      const res = await fetch(`/api/especificaciones/${vin}`);
      if (!res.ok) throw new Error("No se encontraron especificaciones");

      const data = await res.json();
      specsDiv.innerHTML = `
        <h3>Especificaciones del VIN ${vin}</h3>
        <table>
          <tr><th>Marca</th><td>${data.Make}</td></tr>
          <tr><th>Modelo</th><td>${data.Model}</td></tr>
          <tr><th>Año</th><td>${data.ModelYear}</td></tr>
          <tr><th>Carrocería</th><td>${data.BodyClass}</td></tr>
          <tr><th>Motor</th><td>${data.EngineModel}</td></tr>
          <tr><th>Combustible</th><td>${data.FuelTypePrimary}</td></tr>
          <tr><th>Transmisión</th><td>${data.TransmissionStyle}</td></tr>
        </table>
      `;
    } catch (err) {
      specsDiv.innerHTML = `<p style='color:red;'>${err.message}</p>`;
    }
  });
}
