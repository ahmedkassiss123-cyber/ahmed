const btn = document.getElementById("btn");

const citation = document.getElementById("citation");

const photo = document.getElementById("photo");

const audio = document.getElementById("audio");

const compteur = document.getElementById("count");

let total = 9999;

const citations = [

"😂 Olalaaa !",

"🤣 C'est incroyable !",

"😎 Acile valide ce moment.",

"🔥 Niveau de folie : 100%",

"😆 On recommence !",

"🎉 Encore un Olalaaa !",

"💀 Je ne peux plus respirer.",

"😂 Internet est magique."

];

const couleurs = [

"#ff006e",

"#3a86ff",

"#8338ec",

"#fb5607",

"#06d6a0",

"#ef476f",

"#118ab2",

"#ffbe0b"

];

btn.onclick = function(){

    // Son
    audio.currentTime = 0;
    audio.play();

    // Citation aléatoire
    let randomCitation =
    citations[Math.floor(Math.random()*citations.length)];

    citation.innerHTML = randomCitation;

    // Couleur aléatoire
    let c1 = couleurs[Math.floor(Math.random()*couleurs.length)];
    let c2 = couleurs[Math.floor(Math.random()*couleurs.length)];

    document.body.style.background =
    `linear-gradient(135deg,${c1},${c2})`;

    // Animation image
    photo.style.transform="rotate(10deg) scale(1.15)";

    setTimeout(()=>{

        photo.style.transform="rotate(0deg) scale(1)";

    },300);

    // Confettis
    confetti({

        particleCount:150,

        spread:100,

        origin:{y:0.6}

    });

    // Compteur
    total++;

    compteur.innerHTML = total;

}