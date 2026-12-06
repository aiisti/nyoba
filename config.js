/* =====================================================================
   config.js = PENGATURAN TOKOMU. Isi bagian CFG (nomor WA, email, alamat, jam buka).
   File ini tidak berubah kalau nanti script.js diperbarui, jadi isianmu aman.
   ===================================================================== */
const CFG={
  nama:"SoraYume",                // nama toko, dipakai di seluruh website
  wa:"62881024822073",            // nomor WhatsApp, format 62xxxxxxxxxx tanpa + atau 0
  email:"srsaaofficial@gmail.com",    // email penerima order
  alamat:"[Jl. Raya Tengah No. 15A, Gedong]",
  jam:"[08:00-17:00]",
  adminEmails:["srsaaofficial@gmail.com"],   // email admin; harus sama dengan akun admin di Firebase Authentication
  formUrl:"https://formspree.io/f/xoewqlww",   // link Formspree untuk email otomatis tiap ada pesanan
};

/* ====== FIREBASE (database online): tempel firebaseConfig dari Firebase di sini ====== */
const FB={
  apiKey:"AIzaSyCwr3qT9Y1IawvfoLpjCcnCYeX2U6LQ9tA",
  authDomain:"sorayume-9b38a.firebaseapp.com",
  projectId:"sorayume-9b38a",
  storageBucket:"sorayume-9b38a.firebasestorage.app",
  messagingSenderId:"603974192069",
  appId:"1:603974192069:web:4123109f2e671217e059ac"
};

/* >>> MULAI TEKS & GAMBAR (boleh diganti; hasil tombol "Buat kode" di Admin ditempel di sini) */
const TEXT={};   // ganti tulisan: {"teks asli":"teks baru"}
const IMG={logo:"",hero:"",about:"",atk:"",buku:"",gadget:"",tas:"",meja:"",svc0:"",svc1:"",svc2:""};   // isi path/URL gambar, contoh "foto/logo.png"
/* <<< SELESAI TEKS & GAMBAR */
