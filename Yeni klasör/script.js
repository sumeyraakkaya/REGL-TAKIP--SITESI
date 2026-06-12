// 1. Profil Penceresini Aç / Kapat
function toggleProfileModal() {
    const modal = document.getElementById('profileModal');
    if (modal.style.display === 'none' || modal.style.display === '') {
        modal.style.display = 'flex';
    } else {
        modal.style.display = 'none';
    }
}

// Sidebar'daki "Profili Düzenle" yazısına tıklandığında çalışması için tetikleyici
document.querySelector('.sidebar p:nth-of-type(1)').setAttribute('onclick', 'toggleProfileModal()');


// 2. Bilgileri Hafızaya Kaydetme Fonksiyonu
function saveProfile() {
    const ad = document.getElementById('prof-ad').value;
    const boy = document.getElementById('prof-boy').value;
    const kilo = document.getElementById('prof-kilo').value;

    if(!ad) {
        alert("Lütfen bir isim giriniz.");
        return;
    }

    // Tarayıcı hafızasına kaydet
    localStorage.setItem('user_name', ad);
    localStorage.setItem('user_height', boy);
    localStorage.setItem('user_weight', kilo);

    // Sayfadaki ilgili alanları anlık güncelle
    document.querySelector('.sidebar h3').innerText = ad;
    
    // Eğer VKE alanına boy/kilo girildiyse orayı da doldur otomatik
    if(boy) document.getElementById('vke-boy').value = boy;
    if(kilo) document.getElementById('vke-kilo').value = kilo;

    alert("Profil bilgilerin başarıyla güncellendi! ✨");
    toggleProfileModal();
}


// 3. Sayfa İlk Açıldığında Hafızadaki Bilgileri Yükleme (Otomatik Giriş)
window.addEventListener('DOMContentLoaded', () => {
    const savedName = localStorage.getItem('user_name');
    const savedHeight = localStorage.getItem('user_height');
    const savedWeight = localStorage.getItem('user_weight');

    if (savedName) {
        document.getElementById('prof-ad').value = savedName;
        document.querySelector('.sidebar h3').innerText = savedName;
    }
    if (savedHeight) {
        document.getElementById('prof-boy').value = savedHeight;
        document.getElementById('vke-boy').value = savedHeight;
    }
    if (savedWeight) {
        document.getElementById('prof-kilo').value = savedWeight;
        document.getElementById('vke-kilo').value = savedWeight;
    }
});

// 1. Burçlara Göre Günlük Yorum Havuzu
const burcYorumlari = {
    "Koç": { ikon: "♈", yorum: "Bugün içindeki dinamik enerji tavan yapıyor! Döngünün hangi evresinde olursan ol, sezgilerine güven. Kendini şımartmak için harika bir gün, bitki çayını kap ve planlarına odaklan." },
    "Boğa": { ikon: "♉", yorum: "Venüs'ün sakin enerjisi bugün üzerinde. Bedeninin dinlenme çağrılarına kulak ver. Kendine konforlu bir alan yaratmak ve sevdiğin bir aromaterapi kokusu eşliğinde vakit geçirmek seni yenileyecek." },
    "İkizler": { ikon: "♊", yorum: "Bugün zihnin oldukça aktif ve yaratıcı fikirlerle dolusun. Çevrenle olan iletişimin sana neşe getirecek. Ancak akşam saatlerinde aşırı düşünmekten kaçınmalı, pelvik taban esnetmeleriyle zihnini boşaltmalısın." },
    "Yengeç": { ikon: "♋", yorum: "Duygusal derinliğinin yoğun olduğu bir gün. Ay'ın enerjisi seni biraz hassas kılabilir, bu çok normal. Bugün kendine şefkat göster, sıcak bir duş al ve bedeninin bilgeliğine teslim ol." },
    "Aslan": { ikon: "♌", yorum: "Işığınla çevreni parlatıyorsun! Bugün özgüvenin oldukça yüksek. Sağlık ve bakım rutinlerine vakit ayırmak, aynadaki yansımandan güç almak için mükemmel bir zaman dilimi. Parlamaya devam et! ✨" },
    "Başak": { ikon: "♍", yorum: "Bugün hayatını, rutinlerini ve bedenini düzene sokma isteğin yüksek olabilir. Detoks suları ve sağlıklı öğünler hazırlamak için harika bir gün. Kendini çok fazla eleştirmemeye, sadece akışta kalmaya odaklan." },
    "Terazi": { ikon: "♎", yorum: "İçsel dengeni bulma arayışındasın. Estetik, bakım ve pastel tonlar bugün ruhuna her zamankinden daha iyi gelebilir. Hafif bir meditasyon veya soft bir yürüyüşle zihnini ve bedenini hizala." },
    "Akrep": { ikon: "♏", yorum: "Sezgilerinin ve içgüdülerinin zirvede olduğu bir gün. Bedenindeki en ufak sinyali bile doğru okuyabiliyorsun. Ağrı skalasındaki durumuna göre bugün kendine derin ve sakin bir dinlenme süresi tanı." },
    "Yay": { ikon: "♐", yorum: "Ruhun bugün yeni keşifler ve maceralar arıyor. Enerjin yüksekken hafif tempolu bir egzersiz veya esneme serisi sana çok iyi gelecektir. Pozitif kalmaya ve bardağın dolu tarafına bakmaya devam et." },
    "Oğlak": { ikon: "♑", yorum: "Bugün hedeflerine ve sorumluluklarına odaklanmış durumdasın. Ancak unutma ki bedenin bir makine değil; dinlenmek de bu disiplinin bir parçası. Kendine zaman ayır ve kaslarını esneterek rahatla." },
    "Kova": { ikon: "♒", yorum: "Yenilikçi ve özgür ruhun bugün ön planda. Klasik sağlık rutinlerinin dışına çıkıp yeni bir yoga akışı veya meditasyon tekniği denemek isteyebilirsin. Zihnindeki pencereleri aç ve derin nefes al." },
    "Balık": { ikon: "♓", yorum: "Bugün rüyaların ve hayal gücün oldukça güçlü. Çevrenin enerjisinden çok çabuk etkilenebilirsin, bu yüzden kendine sakin ve izole bir alan yarat. Ilık bir bitki çayı eşliğinde günlük tutmak ruhuna şifa gibi gelecek." }
};

// 2. Doğum Tarihinden Burç Bulan Fonksiyon
function getZodiacSign(dateString) {
    if (!dateString) return null;
    const date = new Date(dateString);
    const gun = date.getDate();
    const ay = date.getMonth() + 1; // JS'de aylar 0-11 arasıdır

    if ((ay == 3 && gun >= 21) || (ay == 4 && gun <= 20)) return "Koç";
    if ((ay == 4 && gun >= 21) || (ay == 5 && gun <= 21)) return "Boğa";
    if ((ay == 5 && gun >= 22) || (ay == 6 && gun <= 21)) return "İkizler";
    if ((ay == 6 && gun >= 22) || (ay == 7 && gun <= 22)) return "Yengeç";
    if ((ay == 7 && gun >= 23) || (ay == 8 && gun <= 23)) return "Aslan";
    if ((ay == 8 && gun >= 24) || (ay == 9 && gun <= 23)) return "Başak";
    if ((ay == 9 && gun >= 24) || (ay == 10 && gun <= 23)) return "Terazi";
    if ((ay == 10 && gun >= 24) || (ay == 11 && gun <= 22)) return "Akrep";
    if ((ay == 11 && gun >= 23) || (ay == 12 && gun <= 21)) return "Yay";
    if ((ay == 12 && gun >= 22) || (ay == 1 && gun <= 20)) return "Oğlak";
    if ((ay == 1 && gun >= 21) || (ay == 2 && gun <= 19)) return "Kova";
    if ((ay == 2 && gun >= 20) || (ay == 3 && gun <= 20)) return "Balık";
    return null;
}

// 3. Astroloji Kartını Güncelleyen Fonksiyon
function updateAstroCard(burc) {
    const astroCard = document.getElementById('astroCard');
    const signIcon = document.getElementById('zodiacSignIcon');
    const signName = document.getElementById('zodiacSignName');
    const comment = document.getElementById('zodiacComment');

    if (burc && burcYorumlari[burc]) {
        astroCard.style.display = 'block';
        signIcon.innerText = burcYorumlari[burc].ikon;
        signName.innerText = burc + " Burcu";
        comment.innerHTML = burcYorumlari[burc].yorum;
    } else {
        astroCard.style.display = 'none';
    }
}

// Mevcut saveProfile fonksiyonunu bu şekilde güncelle:
function saveProfile() {
    const ad = document.getElementById('prof-ad').value;
    const boy = document.getElementById('prof-boy').value;
    const kilo = document.getElementById('prof-kilo').value;
    const dogum = document.getElementById('prof-dogum').value; // Yeni alan

    if(!ad) {
        alert("Lütfen bir isim giriniz.");
        return;
    }

    // Hafızaya Kaydet
    localStorage.setItem('user_name', ad);
    localStorage.setItem('user_height', boy);
    localStorage.setItem('user_weight', kilo);
    localStorage.setItem('user_birthday', dogum); // Yeni alan

    // Sidebar güncelleme
    document.querySelector('.sidebar h3').innerText = ad;
    
    if(boy) document.getElementById('vke-boy').value = boy;
    if(kilo) document.getElementById('vke-kilo').value = kilo;

    // Burç hesapla ve kartı güncelle
    const burc = getZodiacSign(dogum);
    updateAstroCard(burc);

    alert("Profil bilgilerin ve burç analizin başarıyla güncellendi! ✨");
    toggleProfileModal();
}

// Mevcut DOMContentLoaded (Sayfa Yüklenme) olayını bu şekilde güncelle:
window.addEventListener('DOMContentLoaded', () => {
    const savedName = localStorage.getItem('user_name');
    const savedHeight = localStorage.getItem('user_height');
    const savedWeight = localStorage.getItem('user_weight');
    const savedBirthday = localStorage.getItem('user_birthday'); // Yeni alan

    if (savedName) {
        document.getElementById('prof-ad').value = savedName;
        document.querySelector('.sidebar h3').innerText = savedName;
    }
    if (savedHeight) {
        document.getElementById('prof-boy').value = savedHeight;
        document.getElementById('vke-boy').value = savedHeight;
    }
    if (savedWeight) {
        document.getElementById('prof-kilo').value = savedWeight;
        document.getElementById('vke-kilo').value = savedWeight;
    }
    if (savedBirthday) {
        document.getElementById('prof-dogum').value = savedBirthday;
        const burc = getZodiacSign(savedBirthday);
        updateAstroCard(burc); // Burç yorumunu otomatik getirir
    }
    
    // Mouse efektlerini tekrar uygula
    applyCursorEffects();
});