console.log("Website Tadika Loaded");

function hantarWhatsApp(event) {
    event.preventDefault();

    var nama = document.getElementById("nama").value;
    var telefon = document.getElementById("telefon").value;
    var umur = document.getElementById("umur").value;

    var form = event.target;
    var cawangan = form.getAttribute('data-cawangan');

    // Senarai nombor admin ikut cawangan
    var nomborAdmins = {
        "Taipan": "60136668434",
        "Tampin": "60136663499",
        "Bahau": "60136667371",
        "Jelebu": "60136667384"
    };

    var nomborAdmin = nomborAdmins[cawangan] || "60136667371"; // default nombor kalau tak jumpa cawangan

    var mesej = `Salam, saya berminat untuk mendaftar anak di Little Kalips Generasi Quran (Cawangan ${cawangan}).
    
Nama: ${nama}
Telefon: ${telefon}
Umur Anak: ${umur}`;

    var url = "https://wa.me/" + nomborAdmin + "?text=" + encodeURIComponent(mesej);

    window.open(url, "_blank");
}



const menuIcon = document.getElementById('menu-icon');
const navMenu = document.getElementById('nav-menu');

menuIcon.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});



//  script.js
//  WebsiteTadika
//
//  Created by Najmi Farid on 12/01/2026.
//

