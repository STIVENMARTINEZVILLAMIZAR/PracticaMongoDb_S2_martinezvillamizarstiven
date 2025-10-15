use transacciones

db.createCollection("DataTransacciones")

db.municipios.insertMany([
  { municipio: "San Andrés", departamento: "Antioquia", cantidadIncautada: 120, año: 2022 },
  { municipio: "San Vicente", departamento: "Santander", cantidadIncautada: 200, año: 2023 },
  { municipio: "Santa Marta", departamento: "Magdalena", cantidadIncautada: 180, año: 2021 },
  { municipio: "Puerto Gaitán", departamento: "Meta", cantidadIncautada: 300, año: 2022 },
  { municipio: "Valledupar", departamento: "Cesar", cantidadIncautada: 250, año: 2024 },
  { municipio: "San Gil", departamento: "Santander", cantidadIncautada: 95, año: 2023 },
  { municipio: "La Ceja", departamento: "Antioquia", cantidadIncautada: 140, año: 2022 },
  { municipio: "La Plata", departamento: "Huila", cantidadIncautada: 170, año: 2021 },
  { municipio: "Santa Rosa", departamento: "Bolívar", cantidadIncautada: 210, año: 2024 },
  { municipio: "Puerto Asís", departamento: "Putumayo", cantidadIncautada: 220, año: 2023 },
  { municipio: "San Carlos", departamento: "Antioquia", cantidadIncautada: 160, año: 2022 },
  { municipio: "Yopal", departamento: "Casanare", cantidadIncautada: 310, año: 2021 },
  { municipio: "Zapatoca", departamento: "Santander", cantidadIncautada: 130, año: 2024 },
  { municipio: "Valledupar", departamento: "Cesar", cantidadIncautada: 190, año: 2023 },
  { municipio: "Puerto López", departamento: "Meta", cantidadIncautada: 260, año: 2022 },
  { municipio: "Santa Fe", departamento: "Antioquia", cantidadIncautada: 150, año: 2021 },
  { municipio: "San Pelayo", departamento: "Córdoba", cantidadIncautada: 100, año: 2024 },
  { municipio: "Villa de Leyva", departamento: "Boyacá", cantidadIncautada: 175, año: 2023 },
  { municipio: "La Vega", departamento: "Cundinamarca", cantidadIncautada: 200, año: 2022 },
  { municipio: "Guatapé", departamento: "Antioquia", cantidadIncautada: 240, año: 2021 }
]);



db.municipios.find().pretty();

//basico
1. Municipios que empiezan por "San"

db.municipios.find({ municipio: /^San/ });

2. Municipios que terminan en "ito"
db.municipios.find({ municipio: /ito$/i });

3. Municipios que contengan "Valle"
db.municipios.find({ municipio: /Valle/i });


5. Municipios que terminen en "al" o "el"
db.municipios.find({ municipio: /(al|el)$/i });



//intermedio

6. Municipios cuyo nombre contenga dos vocales seguidas
db.municipios.find({ municipio: /[aeiouAEIOU]{2}/ });

8. Municipios que empiecen con "Santa"
db.municipios.find({ municipio: /^Santa/i });

9. Municipios cuyo nombre tenga exactamente 6 letras (sin espacios)

db.municipios.find({
  $expr: { $eq: [ { $strLenCP: { $replaceAll: { input: "$municipio", find: " ", replacement: "" } } }, 6 ] }
});

