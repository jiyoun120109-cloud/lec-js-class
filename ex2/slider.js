section = document.querySelector("#slider");
prevButton = section.querySelector(".btn-prev");
nextButton = section.querySelector(".btn-next");
container = section.querySelector(".slider-container");
wrapper = section.querySelector(".slider-wrapper");

prevButton.onclick = function(){
    wrapper.style.left = "+200px";
}

nextButton.onclick = function(){
    wrapper.style.left = "-200px";
}

