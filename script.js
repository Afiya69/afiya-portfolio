
// Welcome message in browser console
console.log("Welcome to Shaik Afiya's Portfolio!");

// Smooth scrolling for navigation
document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(event) {

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});
