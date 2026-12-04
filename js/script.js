const huidigJaar = new Date().getFullYear();
for (const plek of document.querySelectorAll("[data-jaar]")) {
plek.textContent = huidigJaar;
}


fetch('./json/famely-guy.json').then(response => {
            if (response.ok) 
            {
                return response.json();
            }
            else
            {
                return Promise.reject(response.status);
            }
            }).then(data => {
                const rMeme = data[Math.floor(Math.random() * data.length)];
                document.getElementById("meme-foto").src = rMeme.afbeelding;
                document.getElementById("meme-tekst").textContent = rMeme.tekst;
            }).catch(fout => 
            {
            document.getElementById("melding-404").textContent = "De foto kon niet wordenopgehaald. Probeer het later opnieuw.";
            console.error("Fout bij het ophalen: " + fout);
            });