let lastImageTimestamp = 0;
let lastCursorX = 0;
let lastCursorY = 0;
const movementThreshold = 5; // Jarak minimal dalam piksel sebelum menambahkan gambar

document.addEventListener("mousemove", (e) => {
  const currentTime = new Date().getTime();
  const deltaX = e.pageX - lastCursorX;
  const deltaY = e.pageY - lastCursorY;
  const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

  if (distance > movementThreshold) {
    if (currentTime - lastImageTimestamp > 100) {
      // 1 detik delay
      lastImageTimestamp = currentTime;

      const floatingImagesContainer = document.getElementById("floating-image");

      // Daftar URL gambar yang akan digunakan
      const imageSources = [
        "image1.png", // Ganti dengan URL gambar Anda
        "image2.png", // Ganti dengan URL gambar Anda
        "image3.png", // Ganti dengan URL gambar Anda
        "image4.png", // Ganti dengan URL gambar Anda
      ];

      // Pilih gambar secara acak dari daftar
      const randomImageSrc =
        imageSources[Math.floor(Math.random() * imageSources.length)];

      // Membuat elemen gambar baru
      const img = document.createElement("img");
      img.src = randomImageSrc;
      img.className = "floating-image";
      img.style.left = `${e.pageX}px`;
      img.style.top = `${e.pageY}px`;

      // Menambahkan gambar ke kontainer
      floatingImagesContainer.appendChild(img);

      // Animasi gambar baru
      img.style.animation = "fade-in 0.5s ease-out, pop 0.5s ease-out";

      // Menghapus gambar lama dengan animasi fade-out
      const oldImages = floatingImagesContainer.querySelectorAll(
        "img:not(:last-child)"
      );
      oldImages.forEach((oldImg) => {
        oldImg.style.animation = "fade-out 0.5s ease-out";
        setTimeout(() => {
          floatingImagesContainer.removeChild(oldImg);
        }, 500); // Sesuaikan dengan durasi animasi fade-out
      });
    }

    // Update posisi kursor terakhir
    lastCursorX = e.pageX;
    lastCursorY = e.pageY;
  }
});

document.addEventListener("DOMContentLoaded", function () {
  AOS.init({
    duration: 1200, // Durasi animasi dalam milidetik
    easing: "ease-in-out", // Jenis easing
  });
});

// Elemen-elemen DOM
const chatbotToggle = document.getElementById("chatbot-toggle");
const chatContainer = document.getElementById("chat-container");
const messages = document.getElementById("messages");
const options = document.getElementById("options");

// Fungsi untuk menghapus semua pesan dalam chat
function clearChat() {
  messages.innerHTML = ""; // Menghapus semua pesan dalam chat
}

// Fungsi untuk menambahkan pesan ke dalam chat
function addMessage(message, sender = "bot") {
  const messageElement = document.createElement("div");
  messageElement.classList.add(sender);
  messageElement.textContent = message;
  messages.appendChild(messageElement);
  messages.scrollTop = messages.scrollHeight; // Scroll otomatis ke bawah
}

// Fungsi untuk menampilkan opsi tanpa menghapus opsi sebelumnya
function showOptions(optionsArray) {
  if (options.children.length === 0) {
    // Cegah opsi duplikasi
    optionsArray.forEach((option) => {
      const button = document.createElement("button");
      button.textContent = option.text;
      button.setAttribute("data-option", option.text);
      button.onclick = () => handleOptionClick(option);
      options.appendChild(button);
    });
  }
}

// Fungsi untuk menangani klik pada opsi tanpa menghapus opsi yang ada
function handleOptionClick(option) {
  addMessage(option.text, "user"); // Pesan pengguna
  addMessage(option.action.response, "bot"); // Jawaban bot
}

// Fungsi untuk menginisialisasi chat dengan opsi tetap
function startChat() {
  addMessage("Halo! Saya bot. Apa yang ingin kamu ketahui?", "bot");

  // Opsi tetap, tidak berubah
  showOptions([
    {
      text: "Siapakah kamu?",
      action: {
        response:
          "Halo, saya Zidni Fikri As Sidqi, seorang siswa SMK Raden Umar Said Kudus jurusan Pengembangan Perangkat Lunak. Saya memiliki pengalaman dalam Flutter, Laravel, React, dan Figma, dengan fokus pada aplikasi mobile dan website. Saya juga tertarik pada bisnis digital seperti dropshipping serta terus belajar dan mengembangkan keterampilan di dunia teknologi💫",
      },
    },
    {
      text: "Bagaimana cara berinteraksi denganmu?",
      action: { response: "Kamu bisa menekan logo ikon yang ada di menu home untuk berkoneksi denganku,atau jika mau tahu lebih lanjut tentang aku bisa cek CV ku😊" },
    },
    {
      text: "Apa yang bisa kamu lakukan?",
      action: { response: "Saya bisa mengembangkan aplikasi mobile dengan Flutter serta membangun website menggunakan Laravel, React, Serta saya bisa melakukan desain UI/UX menggunakan figma😁." },
    },
  ]);
}

// Event listener untuk toggle chat
chatbotToggle.addEventListener("click", function () {
  chatContainer.classList.toggle("show");
  if (chatContainer.classList.contains("show")) {
    chatbotToggle.style.display = "none";
    AOS.refresh(); // Refresh AOS untuk update animasi
    startChat(); // Mulai chat saat pertama kali muncul
  } else {
    chatbotToggle.style.display = "block";
  }
});

// Event listener untuk menutup chat dan menghapus semua pesan
const closeChat = document.getElementById("close-chat");
closeChat.addEventListener("click", function () {
  chatContainer.classList.remove("show");
  clearChat(); // Menghapus semua pesan ketika chat ditutup
  chatbotToggle.style.display = "block";
});

function scrollToBottom() {
  var messages = document.querySelector(".messages");
  messages.scrollTop = messages.scrollHeight;
}

// Panggil scrollToBottom() setiap kali pesan baru ditambahkan
