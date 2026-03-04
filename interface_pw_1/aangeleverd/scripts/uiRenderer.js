const uiRenderer = () => {
    const memeTegels = document.getElementById("memeTegels");
    
    //recieve the data?
    
    for (let meme of memes){
        //per datapunt: maak een tegel
        let tegel = document.createElement("div");
        tegel.setAttribute("class", "tegel");

        //maak img tag voor de afbeelding
        let afbeelding = document.createElement("img");
        afbeelding.setAttribute("src", `img/${meme.image}`);
        afbeelding.style.height = "150px";

        //maak h2 tag voor de titel (misschien h3)
        let titel = document.createElement("h2");
        titel.textContent = meme.title;

        //maak italic p voor jaartal
        let jaartal = document.createElement("p");
        jaartal.style.font = "italic"
        jaartal.textContent = meme.year

        //maak p voor beschrijving
        let beschrijving = document.createElement("p");
        beschrijving.textContent = meme.description

        //append in dezelfde volgorde naar de kaart
        tegel.appendChild(afbeelding);
        tegel.appendChild(titel);
        tegel.appendChild(jaartal);
        tegel.appendChild(beschrijving);

        //append de tegel naar memeTegels
        memeTegels.appendChild(tegel)
    }
    
}

export default uiRenderer;