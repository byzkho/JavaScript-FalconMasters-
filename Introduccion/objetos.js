const persona = {
  nombreCompleto: "Ruddys Carrasco Urraca",
  edad: 25,
  direccion: "Av. Bolivar # 10",
  correos: {
    principal: "ruddyskrrasco@gmail.com",
    secundario: "byzkho@@gmail.com",
  },
  artistasFavoritos: [
    "Luis Miguel",
    "Marc Anthony",
    "Celine Dion",
    "Laura Pausini",
  ],

  vehiculosFavoritos: ["Lamborghini", "Ferrari", "Volvo", "Mazda", "Suzuki"],

  saludar: function () {
    alert("Hola Byzkho");
  },
};

console.log(persona["nombreCompleto"]);
console.log(persona.correos.principal);
console.log(persona);
