 // Défilement fluide
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    //nav
    
   let barmobile=document.querySelector('.barmobile')

   barmobile.addEventListener('click',
    ()=>{
      document.querySelector('.menu-mobile').classList.toggle('active-menu-mobile')
    }
   )


    // Animation simple au scroll
    const cards = document.querySelectorAll('.service-card');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.3 });

    cards.forEach(card => observer.observe(card));




    //contacts
      document.addEventListener("DOMContentLoaded", () => {
      // Dropdown toggle for mobile
      const dropdownToggle = document.querySelector(".dropdown-toggle");
      const dropdownMenu = document.querySelector(".dropdown-menu");

      dropdownToggle.addEventListener("click", (e) => {
        e.preventDefault();
        const expanded = dropdownToggle.getAttribute("aria-expanded") === "true";
        dropdownToggle.setAttribute("aria-expanded", String(!expanded));
        dropdownMenu.style.display = expanded ? "none" : "block";
      });

      document.addEventListener("click", (e) => {
        if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
          dropdownMenu.style.display = "none";
          dropdownToggle.setAttribute("aria-expanded", "false");
        }
      });

      // Form validation
      const form = document.getElementById("contactForm");

      form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();

        if (name.length < 2) {
          alert("Veuillez entrer un nom valide.");
          form.name.focus();
          return;
        }

        if (!validateEmail(email)) {
          alert("Veuillez entrer une adresse email valide.");
          form.email.focus();
          return;
        }

        if (message.length < 10) {
          alert("Votre message doit contenir au moins 10 caractères.");
          form.message.focus();
          return;
        }

        alert("Merci pour votre message. Nous vous répondrons rapidement.");
        form.reset();
      });

      function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email.toLowerCase());
      }
    });


    //affichage galerie
    let buttonn=document.querySelector(".bouton8voir8galerie")

    buttonn.addEventListener('click',()=>{
      document.querySelector('.container0gallerie').classList.toggle('galerie-grid8active')

       buttonn.innerText='fermer galerie'
       }
       )

      
