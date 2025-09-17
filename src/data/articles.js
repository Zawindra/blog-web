const articles = [
  {
    id: 1,
    title: "Belajar React dari Nol",
    desc: "Panduan lengkap belajar React step by step.",
    content: `
React adalah library JavaScript untuk membangun UI yang dikembangkan oleh Facebook. Salah satu alasan React begitu populer adalah karena konsep komponen yang reusable, sehingga memudahkan pengembang membangun aplikasi besar dengan kode yang lebih terstruktur.

Untuk memulai, pertama-tama kita perlu memahami cara kerja JSX, yaitu sintaks mirip HTML yang ditulis langsung di dalam JavaScript. JSX ini akan dikompilasi menjadi elemen-elemen React. Setelah itu, kita bisa membuat komponen pertama kita, biasanya berupa function yang mengembalikan tampilan UI.

Selain itu, React juga memiliki sistem state dan props. State digunakan untuk menyimpan data yang bisa berubah seiring waktu, sedangkan props adalah data yang dikirim dari komponen induk ke komponen anak. Dengan memahami dua hal ini, kita sudah bisa membangun aplikasi interaktif sederhana.

Ke depannya, kita akan belajar lebih dalam tentang hooks, routing, dan manajemen state global. Semua ini akan membuat kita lebih siap untuk membangun aplikasi skala besar menggunakan React.
    `
  },
  {
    id: 2,
    title: "Tips Menulis Blog",
    desc: "Cara menulis artikel blog yang menarik pembaca.",
    content: `
Menulis blog bukan hanya soal menuangkan pikiran ke dalam kata-kata, tapi juga bagaimana menyusunnya agar pembaca betah. Salah satu hal penting adalah membuat judul yang menarik. Judul adalah pintu masuk pertama yang menentukan apakah pembaca akan melanjutkan membaca atau tidak.

Selain judul, struktur tulisan juga penting. Usahakan menggunakan sub-judul, poin-poin, dan paragraf yang tidak terlalu panjang. Hal ini akan memudahkan pembaca dalam memahami isi artikel tanpa merasa lelah.

Gunakan bahasa yang sederhana, sesuai dengan target audiensmu. Jangan terlalu banyak menggunakan istilah teknis jika pembaca masih pemula. Namun, jika targetmu adalah kalangan profesional, gunakan bahasa yang lebih spesifik dan mendalam.

Terakhir, jangan lupa untuk konsisten menulis. Konsistensi akan membantu membangun kepercayaan pembaca sekaligus meningkatkan SEO blogmu.
    `
  },
  {
    id: 3,
    title: "TailwindCSS Modern UI",
    desc: "Membangun tampilan modern dengan TailwindCSS.",
    content: `
TailwindCSS adalah framework CSS utility-first yang memungkinkan kita membangun tampilan modern tanpa harus menulis CSS panjang lebar. Setiap class di Tailwind merepresentasikan satu properti CSS, misalnya \`text-center\`, \`bg-blue-500\`, atau \`p-4\`.

Kelebihan utama Tailwind adalah fleksibilitas dan konsistensinya. Kita tidak perlu membuat file CSS terpisah yang panjang, cukup gunakan class bawaan Tailwind untuk styling langsung di JSX. Hal ini sangat mempercepat workflow pengembangan.

Selain itu, Tailwind mendukung kustomisasi penuh. Kita bisa mengubah tema warna, ukuran font, atau bahkan membuat komponen utility sendiri lewat file konfigurasi. Tailwind juga mendukung dark mode secara default, sesuatu yang sangat dibutuhkan di aplikasi modern.

Dengan memanfaatkan Tailwind, kita bisa membangun UI modern dengan cepat, konsisten, dan lebih mudah dipelihara dalam jangka panjang.
    `
  },
  {
    id: 4,
    title: "Dasar-dasar JavaScript",
    desc: "Pahami konsep dasar JavaScript untuk membangun aplikasi web.",
    content: `
JavaScript adalah bahasa pemrograman utama di dunia web. Hampir semua website modern menggunakan JavaScript untuk membuat halaman yang interaktif. Oleh karena itu, memahami dasar-dasarnya sangat penting sebelum belajar framework seperti React.

Dasar JavaScript mencakup variabel, tipe data, fungsi, percabangan, dan perulangan. Variabel bisa dibuat menggunakan \`let\`, \`const\`, atau \`var\`, meski saat ini disarankan menggunakan \`let\` dan \`const\` saja. Fungsi digunakan untuk mengorganisasi kode agar lebih modular.

Selain itu, DOM manipulation juga merupakan bagian penting. Dengan JavaScript, kita bisa mengakses dan mengubah elemen HTML secara dinamis. Misalnya, mengganti teks, menambah class CSS, atau bahkan membuat elemen baru di halaman.

Jika sudah paham dasar-dasar ini, belajar framework seperti React atau Vue akan terasa lebih mudah, karena sebenarnya mereka hanya melapisi konsep dasar JavaScript agar lebih efisien.
    `
  },
  {
    id: 5,
    title: "Menggunakan Vite di Project React",
    desc: "Kenapa Vite lebih cepat dibandingkan Create React App.",
    content: `
Vite adalah build tool generasi baru yang diciptakan untuk menggantikan kelemahan dari Create React App. Vite menggunakan ES Module dan bundler super cepat bernama esbuild, yang membuat proses development jauh lebih ringan.

Keunggulan Vite terlihat jelas ketika menjalankan server development. Reload dan hot module replacement berjalan hampir seketika, bahkan untuk project besar. Hal ini sangat membantu produktivitas developer.

Selain itu, konfigurasi Vite sangat fleksibel. Kita bisa menambahkan plugin sesuai kebutuhan, seperti TailwindCSS, alias path, atau integrasi dengan TypeScript. Vite juga mendukung berbagai framework selain React, misalnya Vue atau Svelte.

Dengan semua kelebihannya, banyak developer mulai beralih ke Vite untuk membangun aplikasi modern. Bahkan framework besar seperti Nuxt dan SvelteKit kini menggunakan Vite sebagai dasar build system mereka.
    `
  },
  {
    id: 6,
    title: "Mengenal Hooks React",
    desc: "useState, useEffect, dan hooks penting lainnya untuk pemula.",
    content: `
Hooks diperkenalkan di React versi 16.8 sebagai cara baru untuk menggunakan state dan lifecycle dalam komponen berbasis fungsi. Sebelum adanya hooks, hanya komponen class yang bisa menggunakan state dan lifecycle.

Hook yang paling sering digunakan adalah \`useState\`. Dengan ini, kita bisa membuat variabel state di dalam komponen fungsi. Misalnya: \`const [count, setCount] = useState(0);\`. Variabel \`count\` menyimpan nilai, sedangkan \`setCount\` digunakan untuk mengubahnya.

Selain itu, ada \`useEffect\` yang berfungsi untuk menjalankan side effect, seperti memanggil API atau mengubah title halaman. \`useEffect\` berjalan setiap kali komponen dirender ulang, tapi bisa dikendalikan dengan dependency array.

Masih banyak hook lainnya seperti \`useContext\`, \`useReducer\`, dan custom hooks. Semua ini membuat React jauh lebih fleksibel dan powerful tanpa harus menggunakan class.
    `
  },
  {
    id: 7,
    title: "Tips Optimasi Website",
    desc: "Cara membuat website lebih cepat dan SEO friendly.",
    content: `
Optimasi website adalah hal penting agar pengalaman pengguna lebih baik. Website yang lambat bisa membuat pengunjung cepat pergi. Salah satu optimasi paling dasar adalah mengompresi gambar agar tidak terlalu berat saat dimuat.

Selain itu, gunakan teknik lazy loading untuk menunda pemuatan elemen yang tidak langsung terlihat, misalnya gambar di bawah fold. Hal ini akan mempercepat waktu render awal halaman. Jangan lupa juga untuk minify file CSS dan JavaScript agar ukurannya lebih kecil.

Dari sisi SEO, struktur HTML harus rapi. Gunakan heading (\`h1\`, \`h2\`, dst.) dengan benar agar mesin pencari mudah memahami isi artikel. Tambahkan juga meta description dan alt text pada gambar.

Terakhir, pastikan website mobile-friendly. Google memberi peringkat lebih baik pada website yang responsif di perangkat mobile, karena mayoritas pengguna internet saat ini mengakses lewat ponsel.
    `
  },
  {
    id: 8,
    title: "Belajar Git & GitHub",
    desc: "Dasar-dasar version control dan cara push ke GitHub.",
    content: `
Git adalah sistem version control yang digunakan hampir di semua project software modern. Dengan Git, kita bisa melacak perubahan kode, kembali ke versi sebelumnya, dan berkolaborasi dengan banyak developer.

Untuk memulai, kita perlu mengerti beberapa perintah dasar: \`git init\` untuk membuat repository baru, \`git add\` untuk menambahkan perubahan, dan \`git commit\` untuk menyimpannya. Lalu ada \`git push\` untuk mengirim perubahan ke server GitHub.

GitHub sendiri adalah platform berbasis Git yang memungkinkan kolaborasi dan manajemen project. Kita bisa membuat repository online, berbagi dengan tim, dan menggunakan fitur-fitur seperti pull request, issue tracking, dan GitHub Actions.

Dengan menguasai Git & GitHub, seorang developer akan lebih mudah bekerja dalam tim, menjaga kualitas kode, dan membangun portofolio open-source.
    `
  },
  {
    id: 9,
    title: "Deploy Website ke Vercel",
    desc: "Langkah mudah untuk hosting aplikasi React di Vercel.",
    content: `
Vercel adalah platform deployment modern yang sangat populer di kalangan developer frontend. Salah satu alasan Vercel begitu digemari adalah integrasinya dengan GitHub, GitLab, dan Bitbucket yang membuat proses deploy jadi otomatis.

Langkah awal, buat akun Vercel dan hubungkan dengan akun GitHub. Setelah itu, pilih repository project React yang ingin di-deploy. Vercel akan mendeteksi framework yang digunakan dan mengatur build command secara otomatis.

Setiap kali kita melakukan push ke branch utama, Vercel akan menjalankan build ulang dan memperbarui website. Proses ini sangat cepat dan transparan. Selain itu, setiap branch atau pull request juga bisa mendapatkan preview deployment sendiri.

Dengan Vercel, developer tidak perlu pusing memikirkan server, konfigurasi hosting, atau SSL. Semuanya sudah di-handle otomatis, sehingga kita bisa fokus pada pengembangan aplikasi.
    `
  },
];

export default articles;
