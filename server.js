require("dotenv").config();

const express = require("express");
const app = express();

const PUERTO = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send(`
        <h1>Calculadora Web</h1>
        <p>Aplicación publicada para el reto M4S1.</p>
        <p>Alumno: ${process.env.NOMBRE_ALUMNO || "Estudiante"}</p>
        <p>Servidor funcionando correctamente.</p>
    `);
});

app.post("/calcular", (req, res) => {
    const { numero1, numero2, operacion } = req.body;

    const a = Number(numero1);
    const b = Number(numero2);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        return res.status(400).json({
            error: "Ingresa números válidos."
        });
    }

    let resultado;

    switch (operacion) {
        case "suma":
            resultado = a + b;
            break;

        case "resta":
            resultado = a - b;
            break;

        case "multiplicacion":
            resultado = a * b;
            break;

        case "division":
            if (b === 0) {
                return res.status(400).json({
                    error: "No se puede dividir entre cero."
                });
            }

            resultado = a / b;
            break;

        default:
            return res.status(400).json({
                error: "Operación no válida."
            });
    }

    res.json({ resultado });
});

app.listen(PUERTO, () => {
    console.log(`Servidor escuchando en el puerto ${PUERTO}`);
});