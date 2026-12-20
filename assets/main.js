"use strict";

const DICT = {
  tr: {
    nav_founders: "Kurucular",
    nav_apps: "Uygulamalar",
    nav_docs: "Uygulama Evrakları",
    nav_contact: "İletişim",
    hero_pill: "INDIE APP & TECHNOLOGY STUDIO",
    hero_slogan_pre: "CyberOFA Studios; ",
    hero_slogan_hi: "geleceğin teknolojileri,",
    hero_slogan_post: " artık avucunda.",
    hero_sub: "Modern mobil deneyimleri, hızlı prototipleme ve yenilikçi mühendislik yaklaşımıyla günlük hayata taşıyan bağımsız yazılım stüdyosu.",
    btn_contact: "İletişime Geç",
    btn_docs: "Uygulamalara Ait Belgeler",
    founders_title: "Kurucu Ortaklar",
    founders_sub: "CyberOFA Studios vizyonunu ve mobil projelerini hayata geçiren geliştirici kurucu ekip.",
    apps_title: "Mevcut Uygulamalarımız",
    apps_sub: "Google Play Store'da yayında olan aktif mobil uygulamamız FitOFA ve güncel uygulama içi ekran görüntüleri.",
    app1_badge: "● GOOGLE PLAY STORE // AKTİF UYGULAMA #01",
    app1_title: "FitOFA",
    app1_desc: "4 profile kadar çoklu profil desteği, Detaylı ve Basit ölçüm modları, US Navy mezura tabanlı yağ oranı ve Katch-McArdle BMR analizi, son 7 günlük teorik yağ değişimi ve 30 günlük kilo grafiğini tamamen cihaz içinde saklayarak sunan akıllı fitness ve sağlık asistanı.",
    feat_1: "Çoklu Profil (4 Profile Kadar)",
    feat_2: "Detaylı & Basit Ölçüm Modu",
    feat_3: "US Navy Yağ Oranı & Katch-McArdle BMR",
    feat_4: "7 Günlük Teorik Yağ Değişimi & 30 Günlük Kilo Grafiği",
    btn_download_play: "Google Play'de İndir",
    cap_1: "FitOFA Ana Menü, Aktif Profil & CyberOFA Maskotu",
    cap_2: "Çoklu Profil Yönetimi (4 Profile Kadar)",
    cap_3: "Ölçüm Al — Detaylı & Basit Mod",
    cap_4: "Yağ Oranı & BMR — US Navy Mezura Ölçümleri",
    cap_5: "Haftalık Kayıt — Son 7 Gün & Teorik Yağ Değişimi",
    cap_6: "30 Günlük Değişim Tablosu & Kilo Grafiği",
    upcoming_text: "Yeni mobil uygulamalarımız geliştirme aşamasındadır. Yayınlandıkça bu vitrine eklenecektir.",
    docs_sec_title: "Uygulamalara Ait Belgeler",
    docs_sec_sub: "Her uygulamanın resmi gizlilik politikası ve yasal evrakları kendi özel kutusunda yer alır. Yeni uygulamalar eklendikçe yanındaki hazır kutular aktifleşir.",
    docs_box_title: "Uygulama Evrakları & Yasal Belgeler Klasörü",
    docs_box_sub: "Mevcut ve gelecekteki uygulamalarımıza ait Privacy Policy (Gizlilik Politikası) butonlarını görüntülemek için tıklayın.",
    docs_toggle_btn: "Belgeleri Göster / Gizle",
    doc1_tag: "UYGULAMA #01 // AKTİF BELGE",
    doc1_name: "FitOFA",
    doc1_desc: "FitOFA (Çoklu Profil, VKİ, US Navy Yağ Oranı, BMR, 7 Günlük Kalori & 30 Günlük Kilo Takibi) uygulamasına ait resmi Google Play gizlilik politikası ve tamamen cihaz içi veri işleme bildirimi.",
    doc2_name: "2. Uygulama Evrak Alanı",
    doc2_desc: "İkinci uygulamamız yayınlandığında o uygulamaya özel Privacy Policy ve kullanıcı sözleşmesi butonu bu alana yerleşecektir.",
    doc3_name: "3. Uygulama Evrak Alanı",
    doc3_desc: "Üçüncü uygulamamız yayınlandığında o uygulamaya özel Privacy Policy ve kullanıcı sözleşmesi butonu bu alana yerleşecektir.",
    slot_waiting: "[ + Yeni Uygulama Belgesi İçin Ayrıldı ]",
    contact_title: "Bizimle İletişime Geçin",
    contact_desc: "Projelerimiz, uygulamalarımız veya iş birliği talepleriniz için doğrudan e-posta gönderebilir ya da Google Play mağazamızı ziyaret edebilirsiniz.",
    btn_send_email: "E-posta Gönder (Contact Us)",
    btn_copy_email: "E-posta Adresini Kopyala",
    legal_title: "Web Sitesi Gizlilik, Çerez Politikası & Yasal Hükümler (KVKK / GDPR)",
    legal_badge: "0 ÇEREZ • 0 YEREL DEPOLAMA • STATİK WEB",
    legal_1_t: "1. Çerez & Tarayıcı Depolama Politikası",
    legal_1_d: "Bu web sitesi (cyberofastudios.github.io) hiçbir çerez (cookie), localStorage, sessionStorage veya üçüncü taraf analitik/reklam takip kodu kullanmaz. Herhangi bir izleme veya çerez depolaması yapılmadığı için KVKK, GDPR ve ePrivacy kapsamında çerez onay bandı (cookie banner) gerekmemektedir.",
    legal_2_t: "2. Barındırma & Yazı Tipi Altyapısı (KVKK & GDPR Şeffaflığı)",
    legal_2_d: "Sitemiz GitHub Pages (GitHub, Inc.) üzerinde statik olarak barındırılır; hizmet güvenliği ve içerik sunumu amacıyla GitHub sunucuları IP adresi, zaman damgası ve istenen URL gibi teknik erişim kayıtlarını otomatik işleyebilir. Ayrıca yazı tiplerinin yüklenmesi için tarayıcınız Google Fonts (fonts.googleapis.com / fonts.gstatic.com — Google LLC) sunucularına bağlanır ve bu istek sırasında IP adresi ile standart HTTP üstbilgileri Google LLC'ye iletilir.",
    legal_3_t: "3. Veri Sorumlusu & KVKK (6698) / GDPR Haklarınız",
    legal_3_d: "Veri Sorumlusu: CyberOFA Studios (Ahmet Ozan OKUDAN & Ömer Faruk ALANYALI) — İletişim: cyberofastudios@gmail.com. E-posta ile ilettiğiniz mesajlar yalnızca talebinize yanıt vermek için kullanılır ve üçüncü kişilerle paylaşılmaz. 6698 sayılı KVKK Madde 11 ve GDPR Madde 15–21 kapsamındaki bilgi alma, düzeltme, silme, itiraz ve yetkili kuruma başvuru haklarınız için bize e-posta ile ulaşabilirsiniz.",
    legal_4_t: "4. Tıbbi Sorumluluk Reddi (Sağlık Uyarısı)",
    legal_4_d: "FitOFA ve sağlık/fitness kategorisindeki yazılımlarımız genel bilgilendirme ve kişisel farkındalık amacıyla geliştirilmiştir. Sunulan VKİ, yağ oranı, BMR ve teorik yağ değişimi hesaplamaları tıbbi teşhis, tedavi veya profesyonel doktor/diyetisyen tavsiyesi yerine geçmez.",
    legal_5_t: "5. Fikri Mülkiyet & Telif Hakları",
    legal_5_d: "Sitede yer alan CyberOFA Studios logosu, FitOFA markası, uygulama arayüz tasarımları, görseller ve metin içerikleri kurucu ortaklar Ahmet Ozan OKUDAN ve Ömer Faruk ALANYALI'ya aittir; izinsiz kopyalanamaz veya çoğaltılamaz.",
    legal_6_t: "6. Harici Bağlantılar & Mobil Uygulama Politikaları",
    legal_6_d: "Sitedeki Google Play Store bağlantıları Google LLC'nin kendi hizmet ve gizlilik şartlarına tabidir. FitOFA uygulamasının %100 cihaz içi (on-device) veri işleme ayrıntıları için Uygulama Evrakları bölümündeki Gizlilik Politikası sayfasını inceleyebilirsiniz.",
    toast_copied: "✓ cyberofastudios@gmail.com panoya kopyalandı!"
  },
  en: {
    nav_founders: "The Team",
    nav_apps: "Applications",
    nav_docs: "App Documents",
    nav_contact: "Contact",
    hero_pill: "INDIE APP & TECHNOLOGY STUDIO",
    hero_slogan_pre: "CyberOFA Studios; ",
    hero_slogan_hi: "the technologies of the future,",
    hero_slogan_post: " now in your palm.",
    hero_sub: "Crafting modern mobile experiences through vibe coding, rapid prototyping, and forward-looking software engineering.",
    btn_contact: "Contact Us",
    btn_docs: "Application Documents",
    founders_title: "Co-Founders",
    founders_sub: "The founding engineering duo behind CyberOFA Studios and its mobile releases.",
    apps_title: "Our Applications",
    apps_sub: "Our active mobile application FitOFA live on the Google Play Store alongside updated real in-app screenshots.",
    app1_badge: "● GOOGLE PLAY STORE // ACTIVE APP #01",
    app1_title: "FitOFA",
    app1_desc: "A smart mobile fitness & health assistant featuring multi-profile support (up to 4 local profiles), Detailed & Simple measurement modes, US Navy tape-based body fat & Katch-McArdle BMR analysis, 7-day theoretical fat change tracking, and a 30-day progress weight graph — stored 100% locally on-device.",
    feat_1: "Multi-Profile Support (Up to 4 Profiles)",
    feat_2: "Detailed & Simple Measurement Modes",
    feat_3: "US Navy Body Fat & Katch-McArdle BMR",
    feat_4: "7-Day Theoretical Fat Change & 30-Day Weight Graph",
    btn_download_play: "Get it on Google Play",
    cap_1: "FitOFA Home, Active Profile & Mascot",
    cap_2: "Multi-Profile Support (Up to 4 Profiles)",
    cap_3: "Measurement Mode — Detailed & Simple",
    cap_4: "Body Fat & BMR — US Navy Tape Measurements",
    cap_5: "Weekly Log — Last 7 Days & Theoretical Fat Change",
    cap_6: "30-Day Progress Chart & Weight Graph",
    upcoming_text: "New mobile applications are currently in development and will be added to this showcase upon release.",
    docs_sec_title: "Application Documents",
    docs_sec_sub: "Each application's official Privacy Policy and legal documents live in their own dedicated slot. Ready-to-use slots are reserved alongside for future releases.",
    docs_box_title: "Application Documents & Legal Vault",
    docs_box_sub: "Click to view or toggle the Privacy Policy buttons for our current and upcoming mobile applications.",
    docs_toggle_btn: "Show / Hide Documents",
    doc1_tag: "APP #01 // ACTIVE DOCUMENT",
    doc1_name: "FitOFA",
    doc1_desc: "Official Google Play Privacy Policy and 100% on-device local data handling disclosure exclusively for FitOFA (Multi-Profile, BMI, US Navy Body Fat, BMR, 7-Day Calorie & 30-Day Weight Tracker).",
    doc2_name: "App #02 Document Slot",
    doc2_desc: "Reserved slot. When our second application launches, its dedicated Privacy Policy button will be placed right here.",
    doc3_name: "App #03 Document Slot",
    doc3_desc: "Reserved slot. When our third application launches, its dedicated Privacy Policy button will be placed right here.",
    slot_waiting: "[ + Reserved for Next App Document ]",
    contact_title: "Get in Touch",
    contact_desc: "Reach out directly via email or visit our Google Play Store page for questions, feedback, or collaboration.",
    btn_send_email: "Send Email (Contact Us)",
    btn_copy_email: "Copy Email Address",
    legal_title: "Website Privacy, Cookie Policy & Legal Terms (KVKK / GDPR)",
    legal_badge: "0 COOKIES • 0 LOCAL STORAGE • STATIC WEB",
    legal_1_t: "1. Zero-Cookie & Browser Storage Policy",
    legal_1_d: "This website (cyberofastudios.github.io) uses zero cookies, zero localStorage, zero sessionStorage, and zero third-party analytics or advertising trackers. Because no tracking cookies or client-side storage are used, no cookie consent banner is required under KVKK, GDPR, or ePrivacy rules.",
    legal_2_t: "2. Hosting & Webfont Infrastructure (KVKK & GDPR Disclosure)",
    legal_2_d: "This site is hosted statically on GitHub Pages (GitHub, Inc.), which automatically processes technical server/connection logs (IP address, timestamp, requested URL) for delivery and security. To render web typography, your browser connects to Google Fonts (fonts.googleapis.com / fonts.gstatic.com — Google LLC), transmitting your IP address and standard HTTP headers to Google LLC.",
    legal_3_t: "3. Data Controller & Your KVKK (6698) / GDPR Rights",
    legal_3_d: "Data Controller: CyberOFA Studios (Ahmet Ozan OKUDAN & Ömer Faruk ALANYALI) — Contact: cyberofastudios@gmail.com. Direct emails sent to us are used solely to respond to your inquiry and are never shared with third parties. Under Turkish KVKK Art. 11 and EU GDPR Art. 15–21, you may request access, rectification, erasure, restriction/objection, or lodge a complaint with a supervisory authority by contacting us.",
    legal_4_t: "4. Medical Disclaimer",
    legal_4_d: "FitOFA and our health/fitness utilities are designed for general informational and personal awareness purposes only. BMI, body fat, BMR, and theoretical fat change calculations do not constitute medical diagnosis, treatment, or professional medical/dietitian advice.",
    legal_5_t: "5. Intellectual Property & Copyright",
    legal_5_d: "The CyberOFA Studios logo, FitOFA brand, UI designs, visuals, and text content belong to co-founders Ahmet Ozan OKUDAN and Ömer Faruk ALANYALI and may not be copied or redistributed without permission.",
    legal_6_t: "6. External Links & Mobile App Policies",
    legal_6_d: "Google Play Store links are governed by Google LLC's own terms and privacy policies. For FitOFA's 100% on-device local processing details, please review the dedicated Privacy Policy in the Application Documents section.",
    toast_copied: "✓ cyberofastudios@gmail.com copied to clipboard!"
  }
};

const ALLOWED_LIGHTBOX_SRCS = new Set([
  "assets/fitofa-screen-1.png",
  "assets/fitofa-screen-2.png",
  "assets/fitofa-screen-3.png",
  "assets/fitofa-screen-4.png",
  "assets/fitofa-screen-5.png",
  "assets/fitofa-screen-6.png"
]);

let currentLang = "tr";
let toastTimer = null;

function setLang(lang) {
  currentLang = lang === "en" ? "en" : "tr";
  document.documentElement.lang = currentLang;

  const btnTr = document.getElementById("btn-tr");
  const btnEn = document.getElementById("btn-en");
  if (btnTr) {
    btnTr.classList.toggle("active", currentLang === "tr");
    btnTr.setAttribute("aria-pressed", currentLang === "tr" ? "true" : "false");
  }
  if (btnEn) {
    btnEn.classList.toggle("active", currentLang === "en");
    btnEn.setAttribute("aria-pressed", currentLang === "en" ? "true" : "false");
  }

  const t = DICT[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && Object.prototype.hasOwnProperty.call(t, key)) {
      el.textContent = t[key];
    }
  });
}

function toggleDocsVault() {
  const panel = document.getElementById("docs-vault-panel");
  const btn = document.getElementById("docs-trigger-btn");
  const arrow = document.getElementById("docs-arrow");
  if (!panel || !btn || !arrow) return;
  const isOpen = panel.classList.toggle("open");
  btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  arrow.textContent = isOpen ? "▼" : "▶";
}

function openDocsVault() {
  const panel = document.getElementById("docs-vault-panel");
  const btn = document.getElementById("docs-trigger-btn");
  const arrow = document.getElementById("docs-arrow");
  if (!panel || !btn || !arrow) return;
  panel.classList.add("open");
  btn.setAttribute("aria-expanded", "true");
  arrow.textContent = "▼";
}

function openLightbox(src, altText) {
  if (typeof src !== "string" || !ALLOWED_LIGHTBOX_SRCS.has(src)) return;
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  if (!lb || !img) return;
  img.setAttribute("src", src);
  img.setAttribute("alt", typeof altText === "string" && altText.trim() ? altText : "FitOFA");
  lb.classList.add("active");
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  if (!lb || !img) return;
  lb.classList.remove("active");
  img.removeAttribute("src");
}

function showToastMessage(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  if (toastTimer !== null) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
    toastTimer = null;
  }, 2600);
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.setAttribute("aria-hidden", "true");
  ta.style.position = "fixed";
  ta.style.left = "-9999px";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    const copied = document.execCommand("copy");
    if (copied) {
      showToastMessage(DICT[currentLang].toast_copied);
    }
  } catch (_) {
    // Clipboard unavailable
  } finally {
    ta.remove();
  }
}

function copyEmail() {
  const email = "cyberofastudios@gmail.com";
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    navigator.clipboard.writeText(email)
      .then(() => showToastMessage(DICT[currentLang].toast_copied))
      .catch(() => fallbackCopy(email));
  } else {
    fallbackCopy(email);
  }
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
  }
});

window.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    const y = new Date().getFullYear();
    yearEl.textContent = String(y >= 2026 ? y : 2026);
  }

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLang(btn.getAttribute("data-lang"));
    });
  });

  document.querySelectorAll("[data-open-docs]").forEach((link) => {
    link.addEventListener("click", () => {
      openDocsVault();
    });
  });

  const docsTrigger = document.getElementById("docs-trigger-btn");
  if (docsTrigger) {
    docsTrigger.addEventListener("click", toggleDocsVault);
  }

  document.querySelectorAll("[data-lightbox]").forEach((card) => {
    const triggerOpen = () => {
      const src = card.getAttribute("data-lightbox");
      const thumb = card.querySelector("img");
      const altText = thumb ? thumb.getAttribute("alt") : "FitOFA";
      openLightbox(src, altText);
    };

    card.addEventListener("click", triggerOpen);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerOpen();
      }
    });
  });

  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    lightbox.addEventListener("click", closeLightbox);
  }

  const copyBtn = document.getElementById("btn-copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", copyEmail);
  }
});
