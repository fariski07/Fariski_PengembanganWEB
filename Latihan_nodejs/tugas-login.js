// Fungsi untuk verifikasi login
function verifikasiLogin(username, password) {
  try {
    // Memeriksa apakah parameter diisi dengan benar
    if (typeof username !== "string" || typeof password !== "string") {
      throw new Error("Username dan password harus berupa teks");
    }

    // Mengecek apakah username dan password sesuai
    if (username === "admin" && password === "12345") {
      console.log("Login berhasil"); // Jika benar
    } else {
      console.log("Username atau password salah"); // Jika salah
    }

  } catch (error) {
    // Menangani error jika terjadi kesalahan pada program
    console.error("Terjadi kesalahan:", error.message);
  }
}


verifikasiLogin("admin", "12345");
verifikasiLogin("admin", "salah");
verifikasiLogin(123, true);

