document.addEventListener("DOMContentLoaded", () =>{
    let marquee = (selector, speed) => {
        const list = document.querySelector(selector);
        /*container.insertAdjacentHTML("beforeend", clone);*/
        let px = 0;
        setInterval(() =>{
            
            list.style.marginLeft = `-${px}px`;
            if(px === list.clientWidth){
                px = 0;
            }

            px = px + speed;

        }, 0);
    }

    marquee(".marquee__list", 0.5);
    
});