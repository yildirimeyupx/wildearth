const menuButon = document.getElementById('menuButon');
const menuLinkleri = document.getElementById('menuLinkleri');

if (menuButon && menuLinkleri) {
  menuButon.addEventListener('click', function () {
    const acikMi = menuLinkleri.classList.toggle('acik');
    menuButon.setAttribute('aria-expanded', acikMi ? 'true' : 'false');
  });
}

const aramaKutusu = document.getElementById('aramaKutusu');
const filtreButonlari = document.querySelectorAll('.filtre-buton');
const kartlar = document.querySelectorAll('.filtreli-kart');
const bosMesaj = document.getElementById('bosMesaj');
const filtreSifirla = document.getElementById('filtreSifirla');
let seciliKategori = 'tumu';

function kartlariFiltrele() {
  const aranan = aramaKutusu ? aramaKutusu.value.toLocaleLowerCase('tr-TR').trim() : '';
  let gorunenSayisi = 0;

  kartlar.forEach(function (kart) {
    const kategori = kart.getAttribute('data-kategori');
    const metin = kart.textContent.toLocaleLowerCase('tr-TR');
    const kategoriUygun = seciliKategori === 'tumu' || kategori === seciliKategori;
    const aramaUygun = aranan === '' || metin.includes(aranan);

    if (kategoriUygun && aramaUygun) {
      kart.style.display = '';
      gorunenSayisi++;
    } else {
      kart.style.display = 'none';
    }
  });

  if (bosMesaj) {
    bosMesaj.style.display = gorunenSayisi === 0 ? 'block' : 'none';
  }
}

filtreButonlari.forEach(function (buton) {
  buton.addEventListener('click', function () {
    filtreButonlari.forEach(function (b) { b.classList.remove('aktif'); });
    buton.classList.add('aktif');
    seciliKategori = buton.getAttribute('data-filtre');
    kartlariFiltrele();
  });
});

if (aramaKutusu) {
  aramaKutusu.addEventListener('input', kartlariFiltrele);
}

if (filtreSifirla) {
  filtreSifirla.addEventListener('click', function () {
    seciliKategori = 'tumu';
    if (aramaKutusu) aramaKutusu.value = '';
    filtreButonlari.forEach(function (b) {
      b.classList.toggle('aktif', b.getAttribute('data-filtre') === 'tumu');
    });
    kartlariFiltrele();
  });
}

function hayvanKartiOlustur(id) {
  const h = HAYVANLAR[id];
  if (!h) return '';
  return (
    '<a class="kart" href="hayvan-detay.html?id=' + id + '">' +
      '<div class="kart-gorsel">' +
        '<img src="' + h.kapak + '" alt="' + h.ad + '">' +
        '<span class="rozet">' + h.korumaEtiketi + '</span>' +
      '</div>' +
      '<div class="kart-icerik">' +
        '<h3>' + h.ad + '</h3>' +
        '<p>' + h.kisaOzet + '</p>' +
        '<div class="kart-alt"><span>' + h.yasamAlaniAdi + '</span><span>' + h.sinif + '</span></div>' +
      '</div>' +
    '</a>'
  );
}

function belgeselKartiOlustur(id) {
  const b = BELGESELLER[id];
  if (!b) return '';
  return (
    '<a class="kart" href="belgesel-detay.html?id=' + id + '">' +
      '<div class="kart-gorsel">' +
        '<img src="' + b.kapak + '" alt="' + b.baslik + '">' +
        '<span class="rozet">' + b.kategori + '</span>' +
      '</div>' +
      '<div class="kart-icerik">' +
        '<h3>' + b.baslik + '</h3>' +
        '<p>' + b.aciklama + '</p>' +
        '<div class="kart-alt"><span>' + b.bolge + '</span><span>' + b.kisaSure + '</span></div>' +
      '</div>' +
    '</a>'
  );
}

const urlParam = new URLSearchParams(window.location.search).get('id');

if (document.getElementById('belgeselDetaySayfasi') && typeof BELGESELLER !== 'undefined') {
  const b = BELGESELLER[urlParam] || BELGESELLER['ormanin-kalbinde'];
  const y = YASAM_ALANLARI[b.yasamAlani];
  document.title = b.baslik + ' | Wild Earth';
  document.getElementById('detayKapak').style.backgroundImage = "url('" + b.kapak + "')";
  document.getElementById('yolBaslik').textContent = b.baslik;
  document.getElementById('etiketKategori').textContent = b.kategori;
  document.getElementById('etiketSure').textContent = b.kisaSure;
  document.getElementById('etiketYil').textContent = b.yil;
  document.getElementById('detayBaslik').textContent = b.baslik;
  document.getElementById('detayAciklama').textContent = b.aciklama;
  document.getElementById('paragraf1').textContent = b.paragraf1;
  document.getElementById('paragraf2').textContent = b.paragraf2;
  document.getElementById('kunyeSure').textContent = b.sure;
  document.getElementById('kunyeKategori').textContent = b.kategori + ' Belgeseli';
  document.getElementById('kunyeBolge').textContent = b.bolge;
  document.getElementById('kunyeYil').textContent = b.yil;
  document.getElementById('fragmanModalBaslik').textContent = b.baslik + ' · Fragman Önizlemesi';
  document.getElementById('fragmanModalResim').src = b.galeri[0];

  document.getElementById('galeriIzgara').innerHTML = b.galeri.map(function (foto, sira) {
    return '<img class="galeri-foto" src="' + foto + '" alt="' + b.baslik + ' karesi ' + (sira + 1) + '">';
  }).join('');

  document.getElementById('ilgiliHayvanlar').innerHTML = b.hayvanlar.map(hayvanKartiOlustur).join('');

  if (y) {
    document.getElementById('ilgiliYasamAlani').innerHTML =
      '<a class="yasam-karti" href="yasam-alani-detay.html?id=' + b.yasamAlani + '">' +
        '<img src="' + y.kapak + '" alt="' + y.ad + '">' +
        '<div class="yasam-karti-yazi">' +
          '<span class="ust-etiket">' + y.oranEtiket + '</span>' +
          '<h3>' + y.ad + '</h3>' +
          '<p>' + y.aciklama + '</p>' +
        '</div>' +
      '</a>';
  }
}

if (document.getElementById('hayvanDetaySayfasi') && typeof HAYVANLAR !== 'undefined') {
  const h = HAYVANLAR[urlParam] || HAYVANLAR['kutup-ayisi'];
  const anaBelgesel = BELGESELLER[h.anaBelgesel];
  document.title = h.ad + ' | Wild Earth';
  document.getElementById('detayKapak').style.backgroundImage = "url('" + h.kapak + "')";
  document.getElementById('yolBaslik').textContent = h.ad;
  document.getElementById('etiketKoruma').textContent = h.korumaEtiketi;
  document.getElementById('etiketSinif').textContent = h.sinif;
  document.getElementById('etiketBeslenme').textContent = h.beslenmeKisa;
  document.getElementById('etiketYasam').textContent = h.yasamAlaniAdi;
  document.getElementById('detayBaslik').textContent = h.ad;
  document.getElementById('detayAciklama').textContent = h.kisaOzet;
  document.getElementById('anaBelgeselButon').href = 'belgesel-detay.html?id=' + h.anaBelgesel;
  if (anaBelgesel) {
    document.getElementById('anaBelgeselButon').textContent = 'Belgeselde Gör: ' + anaBelgesel.baslik + ' ▶';
  }
  document.getElementById('ozellikMetni').textContent = h.ozellikMetni;
  document.getElementById('beslenmeMetni').textContent = h.beslenmeMetni;
  document.getElementById('kunyeDurum').textContent = h.korumaEtiketi;
  document.getElementById('kunyeBilimsel').textContent = h.bilimselAd;
  document.getElementById('kunyeSinif').textContent = h.sinif;
  const yasamLink = document.getElementById('kunyeYasamLink');
  if (yasamLink) {
    yasamLink.href = 'yasam-alani-detay.html?id=' + h.yasamAlaniId;
    yasamLink.textContent = h.yasamAlaniAdi + ' →';
  }
  document.getElementById('kunyeAgirlik').textContent = h.agirlik;
  document.getElementById('kunyeOmur').textContent = h.omur;

  document.querySelectorAll('.koruma-adim').forEach(function (adim) {
    adim.classList.toggle('aktif', adim.textContent === h.korumaKodu);
  });

  document.getElementById('ozellikKartlari').innerHTML = h.maddeler.map(function (m, i) {
    return '<div class="bilgi-karti"><span>0' + (i + 1) + '</span><h3>' + m.baslik + '</h3><p>' + m.yazi + '</p></div>';
  }).join('');

  document.getElementById('ilgiliBelgeseller').innerHTML = h.belgeseller.map(belgeselKartiOlustur).join('');
}

if (document.getElementById('yasamDetaySayfasi') && typeof YASAM_ALANLARI !== 'undefined') {
  const y = YASAM_ALANLARI[urlParam] || YASAM_ALANLARI['okyanuslar'];
  document.title = y.ad + ' | Wild Earth';
  document.getElementById('detayKapak').style.backgroundImage = "url('" + y.kapak + "')";
  document.getElementById('yolBaslik').textContent = y.ad;
  document.getElementById('etiketKusak').textContent = y.kusak;
  document.getElementById('etiketOran').textContent = y.oranEtiket;
  document.getElementById('detayBaslik').textContent = y.ad;
  document.getElementById('detayAciklama').textContent = y.aciklama;
  document.getElementById('hakkindaBaslik').textContent = y.ad + ' Hakkında';
  document.getElementById('paragraf1').textContent = y.paragraf1;
  document.getElementById('paragraf2').textContent = y.paragraf2;
  document.getElementById('sayi1Baslik').textContent = y.sayi1Baslik;
  document.getElementById('sayi1Deger').textContent = y.sayi1Deger;
  document.getElementById('sayi2Baslik').textContent = y.sayi2Baslik;
  document.getElementById('sayi2Deger').textContent = y.sayi2Deger;
  document.getElementById('bolgeBilgi').textContent = y.bolgeBilgi;
  document.getElementById('iklimBilgi').textContent = y.iklimBilgi;

  document.getElementById('iklimKartlari').innerHTML = y.iklimKartlari.map(function (k, i) {
    return '<div class="bilgi-karti"><span>0' + (i + 1) + '</span><h3>' + k.baslik + '</h3><p>' + k.yazi + '</p></div>';
  }).join('');

  document.getElementById('yasamHayvanlari').innerHTML = y.hayvanlar.map(hayvanKartiOlustur).join('');
  document.getElementById('yasamBelgeselleri').innerHTML = y.belgeseller.map(belgeselKartiOlustur).join('');
}

const fragmanButon = document.getElementById('fragmanButon');
const fragmanModal = document.getElementById('fragmanModal');
const gorselModal = document.getElementById('gorselModal');
const gorselModalResim = document.getElementById('gorselModalResim');

if (fragmanButon && fragmanModal) {
  fragmanButon.addEventListener('click', function () {
    fragmanModal.classList.add('acik');
  });
}

document.addEventListener('click', function (olay) {
  if (menuLinkleri && menuButon && menuLinkleri.classList.contains('acik')) {
    if (!menuLinkleri.contains(olay.target) && !menuButon.contains(olay.target)) {
      menuLinkleri.classList.remove('acik');
    }
  }
  if (olay.target.classList.contains('galeri-foto') && gorselModal && gorselModalResim) {
    gorselModalResim.src = olay.target.src;
    gorselModal.classList.add('acik');
  }
  if (olay.target.classList.contains('modal')) {
    olay.target.classList.remove('acik');
  }
  if (olay.target.classList.contains('modal-kapat')) {
    const acikModal = olay.target.closest('.modal');
    if (acikModal) acikModal.classList.remove('acik');
  }
});

document.addEventListener('keydown', function (olay) {
  if (olay.key === 'Escape') {
    document.querySelectorAll('.modal.acik').forEach(function (m) {
      m.classList.remove('acik');
    });
  }
});
