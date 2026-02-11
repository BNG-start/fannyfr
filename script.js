document.addEventListener('DOMContentLoaded', () => {
    const bgVideo = document.getElementById('bgVideo');
    const bgMusic = document.getElementById('backgroundMusic');
    const videoFallbackImage = document.querySelector('.video-fallback-image');
    const typewriterElement = document.getElementById('typewriter-text');

    const textToWrite = "Ma chère Fanny, c'est un plaisir et une joie immense de te côtoyer chaque jour. Ta gentillesse est un rayon de soleil, ta capacité à te connecter avec les autres rend chaque rencontre spéciale, et ta mentalité positive est une source d'inspiration constante. Tu es une femme incroyable, dotée d'une force intérieure et d'une bienveillance rares. Ne change rien à ta personnalité pétillante, car c'est ce qui fait de toi cette personne si unique et si précieuse. Merci d'être toi. ❤️";
    
    let index = 0;
    // MODIFICATION : Vitesse augmentée (25ms pour un défilement plus fluide et rapide)
    const typingSpeed = 25; 

    function typeWriter() {
        if (index < textToWrite.length) {
            typewriterElement.innerHTML += textToWrite.charAt(index);
            index++;
            setTimeout(typeWriter, typingSpeed);
        }
    }

    // Lancement de l'écriture après 1.5s (après l'animation du titre)
    setTimeout(typeWriter, 1500);

    // --- GESTION INTERACTION (DÉBLOQUE LE SON ET FORCE LA LECTURE) ---
    document.body.addEventListener('click', () => {
        if (bgVideo) {
            // Débloque le son de la vidéo et force le play
            bgVideo.muted = false; 
            bgVideo.play().catch(e => console.log("Échec lecture vidéo au clic"));
        }

        // Lance la musique secondaire si elle existe
        if (bgMusic && bgMusic.paused) {
            bgMusic.play().catch(e => console.log("Musique secondaire bloquée"));
        }
    }, { once: true });

    // --- SÉCURITÉ AFFICHAGE VIDÉO ---
    if (bgVideo) {
        // Force le chargement du fichier source
        bgVideo.load(); 
        
        // Tentative d'autoplay immédiat
        bgVideo.play().catch(() => {
            console.log("L'autoplay a échoué, en attente du clic pour afficher la vidéo");
        });

        // GESTION DES ERREURS
        bgVideo.addEventListener('error', () => {
            if (bgVideo.style.display !== 'none') {
                bgVideo.style.display = 'none';
                if (videoFallbackImage) videoFallbackImage.style.display = 'block';
                console.error("La vidéo n'a pas pu être chargée.");
            }
        });
    }
});