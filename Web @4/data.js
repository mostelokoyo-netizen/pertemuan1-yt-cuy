const nama = "Wawan setiawan"
let usia = 20;

const biodata = document.getElementById(`biodata`);
console.log(biodata);

function generateBiodata() {
    let generasi;

    if(usia > 10 && usia < 18) {
    generasi = "Generasi Remaja";

} else if (usia > 18 && usia < 30) {
  generasi = "Generasi Dewasa"
} 

else if (usia >= 30 ) {
   generasi = "Ah Lu Tua Kaya Gua Tua Banget Hahaha"
}

else if (usia < 10 && usia >2) {
generasi = "Anda Anak Anak"
}

else {
    generasi = "Lu MAsih BAyi YA Hahahahah"
}  
return biodata.innerHTML = generasi;
}
console.log(nama);
console.log(usia)

generateBiodata();