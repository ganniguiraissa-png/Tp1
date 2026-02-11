// let liste = [11, 34, 22, 76, 31, 12, 29]
// let listePair = []
// let listeImpair= [] 
// function nombreliste(liste){
// for( i=0 ; i < liste.length ; i++){ 

//     if(liste[i] % 2 == 0){
//          listePair.push(liste[i])
//     }else{
//          listeImpair.push(liste[i])

//        }
// }console.log(listePair , listeImpair)
// }console.log(nombreliste (liste))


//  let voiture1 ={
//     marque :"Renault",
//     modèle : "Clio",
//     prix : 13000
//  };
//  let voiture2 ={
//     marque :"Renault",
//     modèle : "Megane ",
//     prix : 18000
//  };
//  function voitureChère(voiture1, voiture2){
//     if( voiture1.prix < voiture2.prix){
//         console.log( voiture2.marque , voiture2.modèle)
//     }else{
//         console.log (voiture1.marque , voiture1.modèle)
//     }
//  } console.log(voitureChère(voiture1,voiture2))



 /*let tableau50 = [523, 12, 87, 432, 234, 91, 678, 45, 234, 12, 
876, 34, 210, 56, 789, 123, 345, 987, 54, 321, 
432, 210, 654, 76, 89, 12, 98, 765, 234, 567, 
890, 12, 345, 678, 901, 234, 567, 123, 876, 543, 
12, 345, 678, 234, 567, 89, 90, 123, 456, 789 
]
let max = tableau50[0]

function grandNombre(tableau50){
    for(i=0 ; i < tableau50.length ; i++){
        if( tableau50[i] > max){
             max = tableau50[i]
        }
           
    
    }console.log(max)

}console.log(grandNombre(tableau50))*/

//  let tableau50 = [523, 12, 87, 432, 234, 91, 678, 45, 234, 12, 
// 876, 34, 210, 56, 789, 123, 345, 987, 54, 321, 
// 432, 210, 654, 76, 89, 12, 98, 765, 234, 567, 
// 890, 12, 345, 678, 901, 234, 567, 123, 876, 543, 
// 12, 345, 678, 234, 567, 89, 90, 123, 456, 789 
// ]
// let multiple6 = []
// function multiples6(tableau50){
//     for(i =0 ; i < tableau50.length ; i++){
//     if( tableau50[i] % 6 == 0){
//       multiple6.push(tableau50[i])
//     } 
// }console.log(multiple6)   
// }console.log(multiples6(tableau50))

// let tab = [ 
// 523, 12, 87, 432, 234, 91, 678, 45, 234, 12, 
// 876, 34, 210, 56, 789, 123, 345, 987, 54, 321, 
// 432, 210, 654, 76, 89, 12, 98, 765, 234, 567, 
// 890, 12, 345, 678, 901, 234, 567, 123, 876, 543, 
// 12, 345, 678, 234, 567, 89, 90, 123, 456, 789 
// ];


// function multiplesDe(tab,n){
//     let multiplen = []
// for(i=0 ; i < tab.length ; i++ ){
//     if( tab[i]% n ==0){
//         multiplen.push(tab[i])}
//     }console.log(multiplen)
// }console.log(multiplesDe( tab, 2))

let phrase = "Bonjour à tous, comment ça va ";
 let resultat = "";
let voyelles = "aeiouyAEIOUYà";
for( let i=0 ; i < phrase.length ; i++    ){
    
    if(voyelles.includes (phrase[i])){
       resultat += "*";
    }else{
        resultat += phrase[i]
    }

} console.log(resultat)

