function slider() {
    const slider = document.getElementById("filterJaarInput");
    const output = document.getElementById("jaarLatenZien");

    let waarde = document.createElement("p")
    waarde.textContent = slider.value;
    output.appendChild(waarde);

    slider.oninput = function() {
        waarde.textContent = this.value;
        output.appendChild(waarde);
        haalMemesOp("slider", slider.value);
    }
}

function dropdown() {
    const input = document.getElementById("categorie");

    input.oninput = function() {
        haalMemesOp("dropdown", input.value);
    }
}

const file = "data/data.json"
const memeTegels = document.getElementById("memeTegels");

async function haalMemesOp(filter, value) {

    memeTegels.innerHTML = "";

    const loader = document.createElement("p");
    loader.textContent = "Data wordt opgehaald...";
    loader.id = "loader";
    memeTegels.appendChild(loader);

    try {
        let response = await fetch(file);
        let memes = await response.json();
        if (filter == "none" || value == "alles"){
            for (let meme of memes){
                //per datapunt: maak een tegel
                let tegel = document.createElement("div");
                tegel.setAttribute("class", "tegel");

                //maak img tag voor de afbeelding
                let afbeelding = document.createElement("img");
                afbeelding.setAttribute("src", `img/${meme.image}`);
                afbeelding.style.width = "200px";

                //maak h2 tag voor de titel (misschien h3)
                let titel = document.createElement("h2");
                titel.textContent = meme.title;

                //maak italic p voor jaartal
                let jaartal = document.createElement("p");
                jaartal.style.fontStyle = "italic"
                jaartal.textContent = meme.year

                //maak p voor beschrijving
                let beschrijving = document.createElement("p");
                beschrijving.textContent = meme.description

                loader.remove();

                //append in dezelfde volgorde naar de kaart
                tegel.appendChild(afbeelding);
                tegel.appendChild(titel);
                tegel.appendChild(jaartal);
                tegel.appendChild(beschrijving);

                //append de tegel naar memeTegels
                memeTegels.appendChild(tegel)
            }
        }
        else if (filter == "slider"){
            for (let meme of memes){
                if (meme.year == value){
                    //per datapunt: maak een tegel
                    let tegel = document.createElement("div");
                    tegel.setAttribute("class", "tegel");

                    //maak img tag voor de afbeelding
                    let afbeelding = document.createElement("img");
                    afbeelding.setAttribute("src", `img/${meme.image}`);
                    afbeelding.style.width = "200px";

                    //maak h2 tag voor de titel (misschien h3)
                    let titel = document.createElement("h2");
                    titel.textContent = meme.title;

                    //maak italic p voor jaartal
                    let jaartal = document.createElement("p");
                    jaartal.style.fontStyle = "italic"
                    jaartal.textContent = meme.year

                    //maak p voor beschrijving
                    let beschrijving = document.createElement("p");
                    beschrijving.textContent = meme.description

                    loader.remove();

                    //append in dezelfde volgorde naar de kaart
                    tegel.appendChild(afbeelding);
                    tegel.appendChild(titel);
                    tegel.appendChild(jaartal);
                    tegel.appendChild(beschrijving);

                    //append de tegel naar memeTegels
                    memeTegels.appendChild(tegel)
                }
            }
        }
        else if (filter == "dropdown"){
            for (let meme of memes){
                if (meme.category == value){
                    //per datapunt: maak een tegel
                    let tegel = document.createElement("div");
                    tegel.setAttribute("class", "tegel");

                    //maak img tag voor de afbeelding
                    let afbeelding = document.createElement("img");
                    afbeelding.setAttribute("src", `img/${meme.image}`);
                    afbeelding.style.width = "200px";

                    //maak h2 tag voor de titel (misschien h3)
                    let titel = document.createElement("h2");
                    titel.textContent = meme.title;

                    //maak italic p voor jaartal
                    let jaartal = document.createElement("p");
                    jaartal.style.fontStyle = "italic"
                    jaartal.textContent = meme.year

                    //maak p voor beschrijving
                    let beschrijving = document.createElement("p");
                    beschrijving.textContent = meme.description

                    loader.remove();

                    //append in dezelfde volgorde naar de kaart
                    tegel.appendChild(afbeelding);
                    tegel.appendChild(titel);
                    tegel.appendChild(jaartal);
                    tegel.appendChild(beschrijving);

                    //append de tegel naar memeTegels
                    memeTegels.appendChild(tegel)
                }
            }
        }
    } catch (error) {
        console.log(error);
        let err = document.createElement("p");
        err.textContent = "Er is iets misgegaan"
        memeTegels.appendChild(err);
    }  
}

haalMemesOp("none",0);

slider();
dropdown();

