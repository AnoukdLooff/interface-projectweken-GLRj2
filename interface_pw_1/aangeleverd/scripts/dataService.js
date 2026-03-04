const dataService = () => {
    const file = "data/data.json"
    const memeTegels = document.getElementById("memeTegels");

    async function haalMemesOp() {
        try {
            let response = await fetch(file);
            let memes = await response.text();

            let text = document.createElement("p");
            text.textContent = memes;
            memeTegels.appendChild(text);

            return memes;
        } catch (error) {
            console.log(error);
            let err = document.createElement("p");
            err.textContent = "Er is iets misgegaan"
            memeTegels.appendChild(err);
        }  
    }
    return haalMemesOp();
}

export default dataService;