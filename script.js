document.addEventListener("DOMContentLoaded", () => {

    const options = document.querySelectorAll(".option");
    const total = document.getElementById("total");

    options.forEach(option => {
        option.addEventListener("click", () => {

        
            options.forEach(opt => {
                opt.classList.remove("active");
                const v = opt.querySelector(".variants");
                if (v) v.style.display = "none";
            });

            option.classList.add("active");

      
            const variants = option.querySelector(".variants");
            if (variants) variants.style.display = "block";

        
            total.innerText = `$${option.dataset.price}.00 USD`;
        });
    });

});
