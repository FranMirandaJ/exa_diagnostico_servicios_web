const nombres = [
  "Alejandro", "María", "José", "Lucía", "Carlos",
  "Valentina", "Andrés", "Camila", "Fernando", "Sofía",
  "Juan", "Paula", "Ricardo", "Isabella", "Diego",
  "Gabriela", "Miguel", "Daniela", "Luis", "Victoria",
  "Javier", "Elena", "Mateo", "Florencia", "Sebastián"
];

const busqueda = "John"; 
const found = nombres.find(nombre => nombre === busqueda);

console.log('Arreglo con nombres ------');
console.log(nombres);
console.log('');
console.log(found ? `${busqueda} encontrado.` : `${busqueda} NO encontrado.`);

