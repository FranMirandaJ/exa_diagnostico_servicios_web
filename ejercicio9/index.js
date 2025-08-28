import express from 'express';

const app = express();

const tareas = [
    {
        id: 1,
        titulo: "Comprar víveres",
        descripcion: "Leche, pan, huevos y frutas",
        completado: false,
        fechaLimite: "2025-08-30",
        prioridad: "alta"
    },
    {
        id: 2,
        titulo: "Estudiar JavaScript",
        descripcion: "Repasar arrays y objetos",
        completado: false,
        fechaLimite: "2025-08-28",
        prioridad: "media"
    },
    {
        id: 3,
        titulo: "Hacer ejercicio",
        descripcion: "30 minutos de cardio",
        completado: true,
        fechaLimite: "2025-08-26",
        prioridad: "baja"
    },
    {
        id: 4,
        titulo: "Enviar informe de trabajo",
        descripcion: "Preparar y enviar reporte semanal al jefe",
        completado: false,
        fechaLimite: "2025-08-29",
        prioridad: "alta"
    },
    {
        id: 5,
        titulo: "Llamar al médico",
        descripcion: "Agendar cita de revisión",
        completado: false,
        fechaLimite: "2025-09-02",
        prioridad: "media"
    }
];


app.get('/', (req, res) => {
    res.send('<h1>Hello World<h1/>');
});

app.get('/api/tareas', (req, res) => {
    res.json(tareas);
})

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`)
})