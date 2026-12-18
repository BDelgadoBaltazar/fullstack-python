function obtenerTasaMensual(tipoCuenta){
    switch(tipoCuenta){
        case "basica":
            return 0.03;
        case "gold":
            return 0.05;
        case "black":
            return 0.08;
        default:
            return 0.01;
    }
}

function calcularInversion(montoInicial, meses, tasa){
    let saldoActual = montoInicial;

    for(let i = 1; i <= meses; i++){
        saldoActual += saldoActual * tasa;
    }

    return saldoActual;
}

function iniciarSimulacion(){
    let contador = 3;

    while(contador > 0){
        console.log(`Procesando en ${contador}...`);
        contador--;
    }

    let auditoriaPendiente = false;

    do{
        console.log("Auditoria de seguridad completada");
    } while(auditoriaPendiente);

    const monto = 100000;
    const meses = 6;
    const cuenta = "gold";

    const tasa = obtenerTasaMensual(cuenta);
    const montoFinal = calcularInversion(monto, meses, tasa);

    const gananciaPromedio = (montoFinal - monto) / meses;

    document.getElementById("resultado").textContent = `Saldo final: $${montoFinal.toFixed(2)} | Ganancia promedio por mes: $${gananciaPromedio.toFixed(2)}`;
}