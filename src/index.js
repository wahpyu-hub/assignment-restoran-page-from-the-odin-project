import "./styles.css";
import { homePage } from "./home.js";
import { menuPage } from "./menu.js";
import { aboutPage } from "./about.js";

function loadpage(pageFn){
    const content = document.getElementById('content');
    content.innerHTML = '';
    pageFn()
}

homePage();

document.getElementById('btn-home').addEventListener('click', ()=> loadpage(homePage));
document.getElementById('btn-menu').addEventListener('click', ()=> loadpage(menuPage));
document.getElementById('btn-about').addEventListener('click', ()=> loadpage(aboutPage));


