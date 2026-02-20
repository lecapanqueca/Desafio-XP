let herois = [
    { nome: "CesinhaAu", xp: 9312 },
    { nome: "LecaPanqueca", xp: 8459 },
    { nome: "Burucutu", xp: 56825 },
    { nome: "Isquaisite", xp: 9636 },
    { nome: "Katto", xp: 7777 },
    { nome: "Moeryna", xp: 320 },
]

for (let i = 0; i < herois.length; i++) {

    let ranking
    let xp = herois[i].xp

    if (xp < 1000) {
        ranking = "Ferro"
    } else if (xp < 2000) {
        ranking = "Bronze"
    } else if (xp < 5000) {
        ranking = "Prata"
    } else if (xp < 7000) {
        ranking = "Ouro"
    } else if (xp < 8000) {
        ranking = "Platina"
    } else if (xp < 9000) {
        ranking = "Ascendente"
    } else if (xp < 10000) {
        ranking = "Imortal"
    } else {
        ranking = "Radiante"
    }

    console.log("O Herói " + herois[i].nome + " está no ranking " + ranking + " com " + xp + " PDLs.");
}