/* ========================================== 

   MOBILE NAVIGATION MENU

========================================== */



const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");



menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");



    if (navLinks.classList.contains("active")) {

        menuBtn.innerHTML = '<i class="fas fa-times"></i>';

    } else {

        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    }

});



/* Close menu when a link is clicked */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    });

});



/* ==========================================

   STICKY HEADER EFFECT

========================================== */



window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");



    if (window.scrollY > 50) {

        header.style.background = "rgba(2, 6, 23, 0.98)";

        header.style.boxShadow = "0 4px 20px rgba(0,0,0,.15)";

    } else {

        header.style.background = "rgba(15,23,42,.95)";

        header.style.boxShadow = "none";

    }

});



/* ==========================================

   SMOOTH SCROLLING

========================================== */



document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {



        e.preventDefault();



        const target = document.querySelector(

            this.getAttribute("href")

        );



        if(target){

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

});



/* ==========================================

   ACTIVE NAVIGATION LINK

========================================== */



const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");



window.addEventListener("scroll", () => {



    let current = "";



    sections.forEach(section => {



        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;



        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });



    navItems.forEach(link => {



        link.classList.remove("active");



        if (

            link.getAttribute("href") === `#${current}`

        ) {

            link.classList.add("active");

        }

    });

});



/* ==========================================

   TYPING EFFECT

========================================== */



const typingElement =

    document.querySelector(".typing-text");



if (typingElement) {



    const texts = [

        "Web Developer",

        "Cyber Security Specialist",

        "Graphics Designer",

        "IT Consultant",

        "AI Automation Enthusiast"

    ];



    let textIndex = 0;

    let charIndex = 0;

    let deleting = false;



    function typeEffect() {



        const currentText = texts[textIndex];



        if (!deleting) {



            typingElement.textContent =

                currentText.substring(0, charIndex + 1);



            charIndex++;



            if (charIndex === currentText.length) {

                deleting = true;

                setTimeout(typeEffect, 1500);

                return;

            }



        } else {



            typingElement.textContent =

                currentText.substring(0, charIndex - 1);



            charIndex--;



            if (charIndex === 0) {

                deleting = false;

                textIndex++;



                if (textIndex >= texts.length) {

                    textIndex = 0;

                }

            }

        }



        setTimeout(typeEffect, deleting ? 60 : 120);

    }



    typeEffect();

}



/* ==========================================

   SCROLL REVEAL ANIMATION

========================================== */



const revealElements = document.querySelectorAll(

    ".skill-card, .edu-card, .cert-card, .reference-card, .timeline-item, .about-text, .personal-info"

);



function revealOnScroll() {



    revealElements.forEach(element => {



        const windowHeight = window.innerHeight;

        const revealTop =

            element.getBoundingClientRect().top;



        const revealPoint = 120;



        if (revealTop < windowHeight - revealPoint) {



            element.style.opacity = "1";

            element.style.transform = "translateY(0)";



        }

    });

}



revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(50px)";

    element.style.transition =

        "all 0.8s ease";

});



window.addEventListener("scroll", revealOnScroll);

revealOnScroll();



/* ==========================================

   HERO IMAGE FLOAT EFFECT

========================================== */



const heroImage = document.querySelector(".hero-image img");



if(heroImage){



    setInterval(() => {



        heroImage.animate(

            [

                { transform: "translateY(0px)" },

                { transform: "translateY(-12px)" },

                { transform: "translateY(0px)" }

            ],

            {

                duration: 3000,

                iterations: 1

            }

        );



    }, 3000);

}



/* ==========================================

   CONTACT FORM VALIDATION

========================================== */



const contactForm =

    document.querySelector(".contact-form");



if(contactForm){



    contactForm.addEventListener("submit", function(e){



        e.preventDefault();



        const inputs =

            contactForm.querySelectorAll(

                "input[required]"

            );



        let valid = true;



        inputs.forEach(input => {



            if(input.value.trim() === ""){

                valid = false;

                input.style.border =

                    "2px solid red";

            } else {

                input.style.border =

                    "1px solid #dbe3ee";

            }

        });



        if(valid){



            alert(

                "Thank you! Your message has been received."

            );



            contactForm.reset();



        } else {



            alert(

                "Please fill in all required fields."

            );

        }



    });

}



/* ==========================================

   COUNTER ANIMATION

========================================== */



function animateCounter(element, target){



    let count = 0;



    const speed = target / 100;



    const updateCounter = () => {



        count += speed;



        if(count < target){



            element.textContent =

                Math.floor(count);



            requestAnimationFrame(updateCounter);



        } else {



            element.textContent = target;

        }

    };



    updateCounter();

}



/* ==========================================

   CURRENT YEAR IN FOOTER

========================================== */



const copyright =

document.querySelector(".copyright");



if(copyright){



    copyright.innerHTML =

    `© ${new Date().getFullYear()} PenCraft Ltd. All Rights Reserved.`;

}



/* ==========================================

   PRELOADER SUPPORT (OPTIONAL)

========================================== */



window.addEventListener("load", () => {



    document.body.classList.add("loaded");



    console.log(

        "Portfolio Website Loaded Successfully"

    );

});