var header = document.getElementById('header');
var items = document.querySelectorAll('.menu-item');

window.addEventListener('scroll', () => {
    var scroll = window.scrollY;
    if (scroll > 700) {
        header.style.backgroundColor = '#FFFFFF';
        items.forEach(item => {
            item.style.color = '#222222';

        });
    } else {
        header.style.backgroundColor = 'transparent';
        items.forEach(item => {
            item.style.color = '#FFFFFF';

        });
    }
});

new Splide('#galeria', {
    perPage: 3,
    perMove: 1,
    rewind: true,
}).mount();


new Splide('#galeria2', {
    perPage: 7,
    perMove: 1,

}).mount();

new Splide('#galeria3', {
    perPage: 2,
    perMove: 1,
    rewind: true,
}).mount(); 
