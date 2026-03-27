let slideIndex = 0;
let tiempoDeDiapositiva = 5000;
moverSlide();
let intervalo = setInterval(moverSlide, tiempoDeDiapositiva);

function moverSlide() {
    const slides = document.querySelectorAll('.carrusel-slide .carruselCont');
    const diapositivas = slides.length;
    if (slideIndex >= diapositivas) slideIndex = 0;
    if (slideIndex < 0) slideIndex = diapositivas - 1;
    const carruselSlide = document.querySelector('.carrusel-slide');
    carruselSlide.style.transform = `translateX(-${slideIndex * 100}%)`;
    slideIndex++;
}

function SigDiapositiva() {
    clearInterval(intervalo);

    moverSlide();

    intervalo = setInterval(moverSlide, tiempoDeDiapositiva);
}

function AntDiapositiva() {
    clearInterval(intervalo);
    slideIndex -= 2; 
    moverSlide();
    intervalo = setInterval(moverSlide, tiempoDeDiapositiva);
}