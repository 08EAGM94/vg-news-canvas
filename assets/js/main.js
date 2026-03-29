document.addEventListener("DOMContentLoaded", (event) =>{
    let inputSerch = document.querySelector(".search__input");
    let btnSearch = document.querySelector(".navbar__button");
    
    btnSearch.addEventListener("click", () =>{
        let visible = document.querySelector(".visible");
        /*Al principio, la pagina tiene el input que estamos trabajando
        con width: 0 y padding: 0, la variable del callback "visible"
        verá por asi decirlo si en nuestro html hay una etiqueta con
        la clase "visible", como en nuestro html no existe una clase
        llamada visible entonces en el control de flujo (cuando se efectua el evento click) se entra en el
        bloque else, el cual le da al input los estilos suficientes
        para que sea visible el input, aparte, a la clase como tal del
        input se le agrega otra clase el cual servirá para que la variable
        del callback lo identifique, por lo que al efectuarse otra vez
        el evento click, la variable visible será true en el bloque if,
        en ese caso se "ocultara" con los estilos necesarios el input y
        se removerá la clase con nombre "visible" dentro del atributo
        class de la etiqueta del input en cuastión*/
        if(visible){

            inputSerch.style.width = "0";
            inputSerch.style.padding = "0";
            inputSerch.classList.remove("visible");

            
        }else{
            
            inputSerch.style.width = "20rem";
            inputSerch.style.padding ="0.5rem";
            inputSerch.classList.add("visible");
            
        }
        
    });
});