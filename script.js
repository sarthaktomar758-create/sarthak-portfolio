const roles = [

"Full Stack Web Developer",
"React.js Developer",
"Frontend Developer",
"JavaScript Developer"

];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function type(){

const current = roles[roleIndex];

if(!deleting){

typing.textContent = current.substring(0,charIndex++);

if(charIndex > current.length){

deleting = true;

setTimeout(type,1200);

return;

}

}else{

typing.textContent = current.substring(0,charIndex--);

if(charIndex < 0){

deleting = false;

roleIndex = (roleIndex+1)%roles.length;

}

}

setTimeout(type,deleting?40:90);

}

type();

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

document.querySelectorAll(".progress-bar").forEach(bar=>{

bar.style.width = bar.classList.contains("html") ? "95%" :
                  bar.classList.contains("css") ? "92%" :
                  bar.classList.contains("js") ? "85%" :
                  "75%";

});

}

});

});

observer.observe(document.querySelector(".skills"));

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }

    });

});
// ==========================
// MOBILE MENU
// ==========================

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// ==========================
// EMAILJS CONTACT FORM
// ==========================

// Initialize EmailJS
emailjs.init({
    publicKey: "c7OI0DnVILxYBtRI4",
});

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    const submitBtn = contactForm.querySelector("button");

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        submitBtn.disabled = true;
        submitBtn.innerHTML = "⏳ Sending...";

        emailjs.sendForm(
            "service_c04abin",
            "template_3t2cmzp",
            this
        )

        .then(() => {

            submitBtn.innerHTML = "✅ Message Sent!";
            contactForm.reset();

            setTimeout(() => {

                submitBtn.disabled = false;
                submitBtn.innerHTML = "Send Message";

            }, 2000);

        })

        .catch((error) => {

            console.error(error);

            submitBtn.disabled = false;
            submitBtn.innerHTML = "Send Message";

            alert("❌ Failed to send message.");

        });

    });

}

// ==========================
// AOS ANIMATION
// ==========================

AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
});

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width = progress + "%";

});
const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        topBtn.classList.add("show");

    }else{

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ==========================
window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    }, 2000);

});