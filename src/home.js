import restourantImg from "./img/Gemini_Generated_Image_my6ahkmy6ahkmy6a.png"
export function homePage(){
    const content = document.getElementById('content')
    const containerHome = document.createElement('div');
    containerHome.classList.add('container-home');
    
    const judul = document.createElement('h1');
    judul.textContent = 'Welcome to My Restaurant';
    judul.classList.add('judul-home-page')

    const deskripsi = document.createElement('p');
    deskripsi.textContent = '"Enjoy the warmth of home cooking with authentic taste at [Restaurant Name].We serve traditional dishes prepared from fresh ingredients selected every day. The relaxed and friendly atmosphere makes our place the perfect place to gather with your beloved family."';
    deskripsi.classList.add('deskripsi-home-page')

    const image = document.createElement('img');
    image.src = restourantImg;
    image.classList.add('img-home-page')

    containerHome.append(judul, deskripsi, image);
    content.appendChild(containerHome);

}