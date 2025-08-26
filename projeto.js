let nome = "dedo"
let xp = 10001
let nivel = ""

if(xp <= 1000){
    nivel = "Ferro"
}
else if(xp <= 2000 && xp >= 1001){
    nivel = "Bronze"
}
else if(xp <= 5000 && xp >= 2001){
    nivel = "Prata"
}
else if(xp <= 7000 && xp >= 6001){
    nivel = "Ouro"
}
else if(xp <= 8000 && xp >= 7001){
    nivel = "Platina"
}
else if(xp <= 9000 && xp >= 8001){
    nivel ="Ascendente"
}
else if(xp <= 10000 && xp > 9001){
    nivel = "Imortal"
}
else if(xp >= 10001){
    nivel = "Radiante"
}

console.log("O heroi de nome " + nome + " Esta no nivel " + nivel)