import aboutImg from "./img/Gemini_Generated_Image_tbi90etbi90etbi9.png" 
export function aboutPage(){
    const content = document.getElementById('content')
    const containerAbout = document.createElement('div');
    containerAbout.classList.add('container-about');

    const judul = document.createElement('h1');
    judul.textContent = 'About us';

    const deskripsi = document.createElement('p');
    deskripsi.classList.add('deskripsi-about')
    deskripsi.textContent = "RM Bumi Nusantara was born from a deep love for Indonesia's rich and diverse culinary heritage. From Sabang to Merauke, every region has unique stories and flavors stored in legendary ancestral recipes. We are here to revive the memory of these flavors. By combining selected local ingredients and spices native to the motherland, we are committed to serving authentic dishes that not only fill the stomach, but also warm the soul.";

    const image = document.createElement('img');
    image.classList.add('about-img');
    image.src = aboutImg;
    
    containerAbout.append(judul,deskripsi,image);
    content.appendChild(containerAbout);

}