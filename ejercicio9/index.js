import express from 'express';
import morgan from 'morgan';
import cors from 'cors';

const app = express();

app.use(morgan("dev"));
app.use(express.json());
app.use(cors());

let tareas = [
    {
        id: 1,
        titulo: "Comprar víveres",
        descripcion: "Leche, pan, huevos y frutas",
        completado: false,
        fechaCreacion: "2025-08-26",
        prioridad: "alta"
    },
    {
        id: 2,
        titulo: "Estudiar JavaScript",
        descripcion: "Repasar arrays y objetos",
        completado: false,
        fechaCreacion: "2025-08-25",
        prioridad: "media"
    },
    {
        id: 3,
        titulo: "Hacer ejercicio",
        descripcion: "30 minutos de cardio",
        completado: true,
        fechaCreacion: "2025-08-24",
        prioridad: "baja"
    },
    {
        id: 4,
        titulo: "Enviar informe de trabajo",
        descripcion: "Preparar y enviar reporte semanal al jefe",
        completado: false,
        fechaCreacion: "2025-08-23",
        prioridad: "alta"
    },
    {
        id: 5,
        titulo: "Llamar al médico",
        descripcion: "Agendar cita de revisión",
        completado: false,
        fechaCreacion: "2025-08-22",
        prioridad: "media"
    }
];

const generateId = () => {
    const maxId = tareas.length > 0
        ? Math.max(...tareas.map(n => n.id))
        : 0
    return maxId + 1
}

app.get('/', (req, res) => {
    res.send('<h1>Hello World<h1/>');
});

app.get('/api/tareas', (req, res) => {
    res.json(tareas);
});

app.post('/api/tareas', (request, response) => {

    const body = request.body;

    if (!body.titulo) {
        return response.status(400).json({
            error: 'titulo missing'
        })
    }
    if (!body.descripcion) {
        return response.status(400).json({
            error: 'descripcion missing'
        })
    }

    const tarea = {
        id: generateId(),
        titulo: body.titulo,
        descripcion: body.descripcion,
        completado: Boolean(body.completado) || false,
        fechaCreacion: new Date().toISOString().split('T')[0],
        prioridad: body.prioridad || 'media'
    };

    tareas = tareas.concat(tarea);console.log(tareas);
    

    response.json(tarea);

});

app.get('/api/tareas/estadisticas', (req, res) => {
    const total = tareas.length;
    const completadas = tareas.filter(t => t.completado).length;
    const pendientes = tareas.filter(t => !t.completado).length;

    // Ordenar por fechaCreacion (formato YYYY-MM-DD)
    const tareasOrdenadas = [...tareas].sort((a, b) => a.fechaCreacion.localeCompare(b.fechaCreacion));
    const masAntigua = tareasOrdenadas[0] || null;
    const masReciente = tareasOrdenadas[tareasOrdenadas.length - 1] || null;

    res.json({
        total,
        completadas,
        pendientes,
        masReciente,
        masAntigua
    });
});

app.get('/api/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const tarea = tareas.find(t => t.id === id);

    if (tarea) {
        res.json(tarea);
    } else {
        res.status(404).json({ error: 'Tarea no encontrada' });
    }

});

app.delete('/api/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const tarea = tareas.find(t => t.id === id);

    if (!tarea) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    tareas = tareas.filter(tarea => tarea.id !== id)
    console.log(tareas);
    

    res.status(204).end(); // No content
});



app.put('/api/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = tareas.findIndex(t => t.id === id);

    if (index !== -1) {
        const updatedTarea = {
            ...tareas[index],
            ...req.body
        };
        tareas[index] = updatedTarea;
        res.json(updatedTarea);
    } else {
        res.status(404).json({ error: 'Tarea no encontrada' });
    }
});

app.use((req, res, next) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
}); 

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Error interno del servidor' });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`)
})