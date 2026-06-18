import ayamGeprek from './img/Ayam geprek.jpg';
import burger from './img/burger.jpg';
import cekerPedas from './img/ceker pedas.jpg';
import chickenKatsu from './img/chicken katsu.jpg';
import dimsum from './img/dimsum.jpg';
import martabakTelor from './img/martabak telor.jpg';
import nasiGoreng from './img/nasi goreng.jpg';
import sandwich from './img/sandwich.jpg';

export function menuPage (){
    const content = document.getElementById('content')
    const daftarMenu = [
        {
            gambar: ayamGeprek,
            judul: 'Ayam Geprek',
            harga: 'Rp 20.000'
        },
        {
            gambar: burger,
            judul: 'Burger',
            harga: 'Rp 15.000'
        },
        {
            gambar: cekerPedas,
            judul: 'Ceker Pedas',
            harga: 'Rp 25.000'
        },
        {
            gambar: chickenKatsu,
            judul: 'Chicken Katsu',
            harga: 'Rp 30.000'
        },
        {
            gambar: dimsum,
            judul: 'Dimsum',
            harga: 'Rp 15.000'
        },
        {
            gambar: martabakTelor,
            judul: 'Martabak Telor',
            harga: 'Rp 20.000'
        },
        {
            gambar: nasiGoreng,
            judul: 'Nasi Goreng',
            harga: 'Rp 12.000'
        },
        {
            gambar: sandwich,
            judul: 'Sandwich',
            harga: 'Rp 8000'
        }
    ];

    const menuContent = document.createElement('div');
    menuContent.classList.add('menu-content')
    const containerMenu = document.createElement('div');
    containerMenu.classList.add('container-menu');

    const headerMenu = document.createElement('h1');
    headerMenu.textContent = 'Our Best Seller Menu'
    
    daftarMenu.forEach(menu => {
        const card = document.createElement('div');
        card.classList.add('menu-card');

        card.innerHTML = `<img src="${menu.gambar}" alt="${menu.judul}" class="menu-img">
        <div class="cta-card"><div><h3 class="header-menu">${menu.judul}</h3>
        <p class="deskripsi-menu">${menu.harga}</p></div><button>Buy</button></div>`;

        containerMenu.appendChild(card);
    });
    menuContent.append(headerMenu, containerMenu)
    content.appendChild(menuContent)

}