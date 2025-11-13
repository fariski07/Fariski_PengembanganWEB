function ceklogin(user) {
  try {
  if (user)  {
    console.log("Login berhasil");
   } else {
    throw new Error("User tidak ditemukan");
   }  
 } catch (error) {
    console.error("Terjadi kesalahan:", error.message);
 }
  } 
ceklogin("pamalas");
