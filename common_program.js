document.addEventListener('DOMContentLoaded', () => {
    const programs = [
        {
            title: 'animal feeding',
            description: 'Experience the thrill of feeding animals at ZooParc! Watch as they eagerly eat from your hand, creating unforgettable moments while supporting wildlife conservation efforts. Book your session today!',
            img: 'pics/animal feeding.jpg'
        },
        {
            title: 'circus show',
            description: 'Circus sessions using animals in zooparc feature trained animals performing tricks, often involving elephants, zebras, and lions. These performances raise ethical concerns about animal welfare and captivity.',
            img: 'pics/circus session.jpg'
        },
        {
            title: 'educational session',
            description: 'Zooparc offer diverse educational programs, including camps, school visits, virtual lessons, and interactive activities, to teach wildlife conservation, animal care, and inspire a love for nature.',
            img: 'pics/edu session.jpg'
        },
        {
            title: 'explanation tour',
            description: 'Join an engaging our zooparc explanation tour! Learn fascinating facts about animals, their habitats, and conservation efforts. Perfect for all ages, this tour makes your visit educational and fun.',
            img: 'pics/explanation tour.jpg'
        }
    ];

    const programContainer = document.querySelector('.pro-container');
    programContainer.innerHTML = ''; // Clear any existing content

    programs.forEach(program => {
        const programDiv = document.createElement('div');
        programDiv.classList.add('pro');
        programDiv.innerHTML = `
            <img src="${program.img}" alt="${program.title}">
            <div class="description">
                <h3>${program.title}</h3>
                <p>${program.description}</p>
            </div>
        `;
        programContainer.appendChild(programDiv);
    });
});

function searchPrograms() {
    const searchBar = document.getElementById('searchBar');
    const filter = searchBar.value.toLowerCase();
    const programContainer = document.querySelector('.pro-container');
    const programs = programContainer.getElementsByClassName('pro');

    for (let i = 0; i < programs.length; i++) {
        const title = programs[i].getElementsByTagName('h3')[0];
        if (title.innerHTML.toLowerCase().indexOf(filter) > -1) {
            const programDetails = programs[i].innerHTML;
            const newWindow = window.open('', '_blank');
            newWindow.document.write(`
                <html>
                <head>
                    <title>${title.innerHTML}</title>
                    <link rel="stylesheet" href="style.css">
                    <link rel="stylesheet" href="new-window-style.css">
                </head>
                <div class="container">
        <div class="nav-bar">
            <h1 class="title">Zoo<span>Parc</span></h1>
            <p>The Zoo Parc</p>
            <ul class="menu">
                <li><a href="index.html">HOME</a></li>
                <li><a href="food_outlet.html">FOODS</a></li>
                <li><a href="gallery.html">GALLERY</a></li>
                <li><a href="abt.html">ABOUT US</a></li>
                <li><a href="pro.html">PROMO</a></li>
                <li><a href="login.html">LOGIN</a></li>
                <li><a href="register.html">REGISTER</a></li>
            </ul>
        </div>
                      <div class="program">
                        ${programDetails}
                    </div>
                </body>
                </html>
            `);
            newWindow.document.close();
            break;
        }
    }
}
