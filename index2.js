//Gestor de  Transacciones 
let transacciones =[
    { id: 1, tipo: "deposito", monto: 1000, fecha: "2024-01-15", categoria: "salario" },
    { id: 2, tipo: "retiro", monto: 200, fecha: "2024-01-16", categoria: "compras" },
    { id: 3, tipo: "deposito", monto: 500, fecha: "2024-01-17", categoria: "freelance" } 
];

function procesarTransacciones(...nuevasTransacciones){
nuevasTransacciones.forEach(tr =>{
if(!tr.id || !tr.tipo || !tr.monto || !tr.fecha || !tr.categoria){
    console.log(`transaccion no valida`, tr);
    return;
}
if (tr.tipo !== "deposito" && tr.tipo !== "retiro") {
    console.log(`Tipo invalido de transaccion id ${tr.id}`);
    return
}

if (typeof tr.monto !== "number" || tr.monto <= 0){
    console.log(`Monto invalido de transaccion id ${tr.id}`)
    return
}

transacciones.push(tr)
console.log(`Transaccion id ${tr.id} agregada.`)
});
}

function calcularBalance(){
    return transacciones.reduce((balance, tr) =>{
        if(tr.tipo === "deposito"){
            return balance + tr.monto
        }else if (tr.tipo === "retiro") {
            return balance - tr.monto
        }
        return balance

        
    }, 0)
}

function analizarGastos(periodo = "mes"){
    let gastos = transacciones.filter(tr => tr.tipo === "retiro")
    let resumen = gastos.reduce((acc, tr)=>{
        acc[tr.categoria] = (acc[tr.categoria] || 0) + tr.monto;
        return acc

    }, {})
    return resumen
}

function buscarTransacciones(criterios = {}){
    const {tipo, categoria, monto, fecha} = criterios

    return transacciones.filter(tr => {
        return(
            (!tipo || tr.tipo === tipo) &&
            (!categoria || tr.categoria === categoria)&&
            (!monto || tr.monto === monto)&&
            (!fecha || tr.fecha === fecha)
        );
    });
}







