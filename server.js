import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.static("public"));

app.get("/api/marcas/:marca", async (req, res) => {
  const marca = req.params.marca;
  try {
    const response = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/getmodelsformake/${marca}?format=json`);
    const data = await response.json();

    if (!data.Results || data.Results.length === 0)
      return res.status(404).json({ error: "Marca no encontrada" });

    const modelos = data.Results.map((m) => m.Model_Name);
    res.json({ marca: marca.toUpperCase(), modelos });
  } catch (error) {
    res.status(500).json({ error: "Error al obtener datos" });
  }
});

app.get("/api/especificaciones/:vin", async (req, res) => {
  const { vin } = req.params;
  try {
    const url = `https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvalues/${vin}?format=json`;
    const response = await fetch(url);
    const data = await response.json();

    if (!data.Results || data.Results.length === 0)
      return res.status(404).json({ error: "VIN no encontrado" });

    res.json(data.Results[0]);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener especificaciones" });
  }
});

app.listen(3000, () => console.log("🚗 Servidor corriendo en http://localhost:3000"));
