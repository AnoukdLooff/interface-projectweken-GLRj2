const filter = () => {
    function slider() {
        const slider = document.getElementById("filterJaarInput");
        const output = document.getElementById("jaarLatenZien");

        let waarde = document.createElement("p")
        waarde.textContent = slider.value;
        output.appendChild(waarde);

        slider.oninput = function() {
            waarde.textContent = this.value;
            output.appendChild(waarde);
            applyFilter("slider", slider.value);
        }
    }

    function dropdown() {
        const input = document.getElementById("categorie");

        input.oninput = function() {
            console.log(input.value)
            applyFilter("dropdown", input.value);
        }
    }

    function applyFilter(filter, value) {
        if (filter == "slider"){
            //json filter where "year" = value
        }
        else if (filter == "dropdown") {
            //json filter where "category" = value
        }
    }

    slider();
    dropdown();
}

export default filter;