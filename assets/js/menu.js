document.addEventListener("DOMContentLoaded", (event) =>{
    let mobileBtn = document.querySelector(".navbar__mobileBtn");
    let mobileMenu = document.querySelector(".navbar__mobileList");

    mobileBtn.addEventListener("click", () =>{
        let menuOpen = document.querySelector(".menu__open");
        if(!menuOpen){
            mobileMenu.style.display = "block";
            mobileMenu.classList.add("menu__open");
        }else{
            mobileMenu.style.display = "none";
            mobileMenu.classList.remove("menu__open");
        }
    });

    const submenu = (boton, submenu, className) => {
        boton.addEventListener("click", () =>{
            let drop = document.querySelector("." + className);
            if(!drop){
                submenu.style.display = "block";
                submenu.classList.add(className);
            }else{
                submenu.style.display = "none";
                submenu.classList.remove(className);
            }
        });
    }

    let dropDown1Btn = document.querySelector("#icon1");
    let dropDown1Submenu = document.querySelector("#submenu1");
    let dropDown2Btn = document.querySelector("#icon2");
    let dropDown2Submenu = document.querySelector("#submenu2");

    submenu(dropDown1Btn, dropDown1Submenu, "drop1");
    submenu(dropDown2Btn, dropDown2Submenu, "drop2");

    //redimensionado
    window.addEventListener("resize", () =>{
        let win = parseFloat(document.body.clientWidth);
        if(win > 1024){
            mobileMenu.style.display = "none";
            mobileMenu.classList.remove("menu_open")
        }
    });

});