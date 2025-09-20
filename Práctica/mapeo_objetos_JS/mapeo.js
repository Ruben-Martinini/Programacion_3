const personas = [
{ nombre: "Juan", edad: 25 },
{ nombre: "María", edad: 30 },
{ nombre: "Pedro", edad: 35 }, 
{ nombre: "Ana", edad: 28 },   
{ nombre: "Luis", edad: 40 }
];
//aquí hago el mapeo cuya funcion callback recibe 3 parametros que es el maximo que puede recibir
//el primero es el elemento actual, el segundo es el índice y el tercero es el array completo
//desestructuro el objeto para obtener solo las propiedades que me interesan
//y en la función flecha retorno un string con la información formateada
const  mapearPersonas = (p) => {
    return p.map(({nombre, edad}, i , p) => `${i}) Hola, mi nombre es ${nombre} y mi edad es ${edad} años y somos ${p.length} personas`);
}

console.log(mapearPersonas(personas));