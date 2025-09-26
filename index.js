//ARRAYS METODOS
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
//forEach

let estudiantes =[
    {nombre: "Nicole Ramos", nota: 95},
    {nombre: "Maria", nota: 75},
    {nombre: "Kevin", nota: 85 }
]
const numeros = [1,2,3,4,5,6,7,8,9,]
const grupo = [{mejorar:[], exelente: []}]

estudiantes.forEach(estudiante => {
    if(estudiante.nota < 80){
        console.log(estudiante)
    }else{
        console.log("aprobado", estudiante)
    }
});

//Map
numeros.map((num, index)=>{
    let par = num % 2 ===0
    if(par){
        console.log("numero par", num)
    }
})

//filter
let exelente = estudiantes.filter((estudiante)=> estudiante.nota > 90)
console.log(exelente)
// rl.question("nombre del estudiante que quieres buscar", (estudiante)=>{
//     let estudianteBuscar = estudiantes.filter((student)=> student.nombre == estudiante)

//     if(estudianteBuscar){
//         console.log(estudianteBuscar)
//     }else{
//         console.log("no se encontro al estudiante")
//     }
// })
//Usar readline para:
//ingresar nombre de estudiantes seguidos por coma ejempli input Jose, Isaac, nicole, ingresar notas de esos estudiantes, crear un objeto o almacenamiento para guardar informacion, mostrar informacion
rl.question("nombre de estudiantes seguidos por comas", (alumnos)=>{
    rl.question("nota de los estudiantes en ese orden", (notas)=>{
      const almacenamiento = []
        const arrAlumnos = alumnos.split(",")
        const arrNotas = notas.split("")

        arrAlumnos.map((alumnos, index)=>{
            almacenamiento.push({estudiante: alumno ,nota: parseFloat( arrNotas[index])})
        })
        console.log(almacenamiento)
        rl.close()

    })
})

 let notaTotal = estudiantes.reduce((acc, estudiante)=> acc + estudiante.nota, 0)
 console.log("Promedio", notaTotal/estudiantes.length)

 const grupos = estudiantes.reduce((acc, estudiante)=>{
    if(estudiante.nota>- 90){
        acc.exelente.push(estudiante)
    }else if(estudiante.nota >= 70){
        acc.bueno.push(estudiante)
    }else{
        acc.mejorar.push(estudiante)
    }
    return acc
    
 },{exelente: [], bueno: [], mejorar:[]})

 console.log(grupos)
 const index = estudiantes.findIndex((estudiante)=> estudiante.nombre == "Kevin")
 console.log("index: ", index, "data : ", estudiantes[index])


