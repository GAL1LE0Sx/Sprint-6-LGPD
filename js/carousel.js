

//carousel

//Array storage class
let carouselArr = [];


//class Carousel
class Carousel {

    constructor(image, title, uri) {
        this._image = image;
        this._title = title;
        this._uri = uri;
    }
      
    static Start(arr){
        if(arr && arr.length > 0){
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel._arr = arr;
                Carousel.Next(); //start
                Carousel._interval = setInterval(function(){ Carousel.Next(); },2000);
            
        } else {
            throw "O método Start precisa receber um array válido.";
        }
    }

    static Next(){
        const carouselElement = document.getElementById("carousel");
        const titleElement = document.getElementById("carousel-title");
        
        if(!carouselElement || !titleElement) {
            console.error("Elementos do carousel não encontrados.");
            return;
        }
        
        const item = Carousel._arr[Carousel._sequence];
        carouselElement.style.backgroundImage = `url(img/${item._image})`;
        carouselElement.style.backgroundPosition = "center";
        carouselElement.style.backgroundSize = "cover";
        carouselElement.style.transition = "background-image 0.5 ease-in-out";

        titleElement.innerHTML = `<a href= "${item._uri}">${item._title}</a>`;
        
        Carousel._sequence = (Carousel._sequence + 1) % Carousel._size;
    }
};
