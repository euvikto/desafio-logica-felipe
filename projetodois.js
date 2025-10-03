function ranking(vitoria, derrota) {
    let patente = vitoria - derrota
    let nivel = ""

    if (patente < 10) {
        nivel = "ferro"
    }

    else if (patente > 11 && patente < 20){
        nivel = "bronze"
    }

    else if (patente > 21 && patente < 50){
        nivel = "prata"
    }

    else if (patente > 51 && patente < 80){
        nivel = "ouro"
    }

    else if (patente > 81 && patente < 90){
        nivel = "diamante"
    }

    else if (patente > 91 && patente < 100){
        nivel = "lendario"
    }
    
    else{
        nivel = "imortal"
    }

    return {patente, nivel}
}

let resultado = ranking(50, 2)
console.log("O heroi tem o saldo de " + resultado.patente + " vitorias e esta no nivel " + resultado.nivel)