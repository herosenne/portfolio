const lijst = document.getElementById("lijst");
const melding = document.getElementById("melding")
const sjabloon = document.getElementById("sjabloon")

fetch("json/projecten.json").then(response => {
    if(response.ok){
        return response.json();
    } else {
        return Promise.reject(response.status);
    }
    }).then(data => {
        melding.textContent = ""
        for(const project of data.projecten) {
            const kaart = sjabloon.content.cloneNode(true);
            kaart.querySelector('[data-veld="title"]').textContent = project.title;
            kaart.querySelector('[data-veld="samenvatting"]').textContent = project.samenvatting;
            kaart.querySelector('[data-veld="afbeelding"]').src = project.afbeelding;
            kaart.querySelector('[data-veld="afbeelding"]').alt = project.alt;
            kaart.querySelector('[data-veld="link"]').href = project.link;
            lijst.append(kaart)
            
        }
    }).catch(fout => {
        melding.textContent = "Er zijn momenteel nog geen projecten.";
        console.error("fout bij het ophalen: " + fout);
    })