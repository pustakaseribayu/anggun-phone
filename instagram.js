/* =====================================================================
   ANGGUN'S INSTAGRAM  (@anggun.omar)
   This one file is shown on ALL SIX phones. Edit it here only, once.

   ADDING A PICTURE
   1. Upload the picture into this repository (Add file > Upload files).
      Name it simply, all lowercase, no spaces, e.g. rendang.jpg
   2. Find the empty  "img": ""  next to the "idea" that describes it.
   3. Type the name inside the quotes:  "img": "rendang.jpg"
   4. Commit changes. Wait 2 minutes. All six phones update.
   Profile picture goes in "pic". A highlight circle uses its first picture
   automatically ("cover" only if you want a different one).

   "idea" is a note for you. Readers never see it.
   ===================================================================== */

PSB_IG("anggun", {

  // ---------- PROFILE ----------
  user: {
    "handle": "anggun.omar",
    "name": "Anggun",
    "pic": "https://images.pexels.com/photos/38188624/pexels-photo-38188624.jpeg?auto=compress&cs=tinysrgb&w=400",
    "pic_idea": "Gambar bunga / gambar aesthetic perempuan dari Pinterest",
    "bio": "Guru mengaji 📖\nKelas dewasa: Isnin & Rabu, selepas isyak 🌙\nDM untuk daftar kelas atau email di anggun64@psbbmail.com",
    "followers": 1284,
    "following": 211,
    "highlights": [   // the circles under the bio
      {"title": "Kelas Mengaji", "cover": "", "frames": [
        {"text": "Hari pertama kelas dewasa, semua orang bermula dengan Alif", "img": "https://images.pexels.com/photos/15271820/pexels-photo-15271820.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar Quran / Iqra’"},
        {"text": "Penuh ❤️", "img": "https://images.pexels.com/photos/18676193/pexels-photo-18676193.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar budak-budak / gambar selipar"},
      ]},
      {"title": "Masak", "cover": "", "frames": [
        {"text": "", "img": "https://images.pexels.com/photos/8366741/pexels-photo-8366741.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar nasi / sesuatu yang sedap"},
        {"text": "Kenduri abang. Resipi arwah tok", "img": "https://images.pexels.com/photos/39378356/pexels-photo-39378356.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar rendang"},
        {"text": "", "img": "https://images.pexels.com/photos/27023349/pexels-photo-27023349.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar masakan-masakan Anggun"},
      ]},
      {"title": "❤️", "cover": "", "frames": [
        {"text": "", "img": "https://images.pexels.com/photos/31494982/pexels-photo-31494982.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar vibe budak berenam"},
        {"text": "Harun masak, dia juga hantar", "img": "https://images.pexels.com/photos/9567078/pexels-photo-9567078.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar makanan"},
        {"text": "Tahniah Nuha!", "img": "https://images.pexels.com/photos/35709291/pexels-photo-35709291.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar medal / sesuatu sukan"},
        {"text": "", "img": "https://images.pexels.com/photos/7828546/pexels-photo-7828546.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar bulan di langit"},
        {"text": "", "img": "https://images.pexels.com/photos/29401714/pexels-photo-29401714.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar langit / laut warna merah-merah"},
        {"text": "", "img": "https://images.pexels.com/photos/38042962/pexels-photo-38042962.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar bunga yang Jebat bagi"},
      ]},
    ]
  },

  // ---------- STORIES (the ring around the profile picture) ----------
  stories: [
    {"text": "Kelas dewasa minggu ni: Isnin & Rabu lepas isyak", "time": "5h"},
    {"text": "Ada yang hantar", "img": "https://images.pexels.com/photos/15819131/pexels-photo-15819131.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar bunga / buah", "time": "2h"},
  ],

  // ---------- POSTS (newest first) ----------
  posts: [
    {
      "img": "https://images.pexels.com/photos/17896077/pexels-photo-17896077.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar pokok bunga kasturi",
      "caption": "Makin mekar. Suka dengan bau bunga ni 🥰",
      "time": "2 days ago",
      "likes": ["atul"], "extra": 135,
      "comments": [
        {"by": "nuha", "t": "mesti teringat ‘dia’ kan 👀", "time": "2d"},
        {"by": "jebat", "t": "@nuha.vibes aku rindu suasana pustaka dia", "time": "2d"},
        {"by": "bulan", "t": "hmm, rindunya :’)", "time": "2d"},
        {"by": "harun", "t": "kadang rasa rindu, kadang rasa seram 👻", "time": "2d"},
        {"by": "atul", "t": "Wangii", "time": "2d"},
        {"by": "anggun", "t": "@harunila_ dahlah!", "time": "2d"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/15131170/pexels-photo-15131170.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar rendang (dalam kawah)",
      "caption": "Merewang untuk kenduri Abang Ngah. Ditugaskan untuk masak rendang ikut resipi arwah tok.",
      "time": "1 week ago",
      "likes": ["nuha"], "extra": 200,
      "comments": [
        {"by": "harun", "t": "Sedapnya nampak. Nanti share aku resipi tu.", "time": "1w"},
        {"by": "anggun", "t": "@harunila_ Boleh. Janji datang kenduri nanti.", "time": "1w"},
        {"by": "nuha", "t": "lepas latihan saya datang ya, kak", "time": "1w"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/39701530/pexels-photo-39701530.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar kelas mengaji",
      "caption": "30 orang daftar, 30 orang juga yang hadir. Alhamdulillah. Setiap huruf ada ceritanya.",
      "time": "3 weeks ago",
      "likes": ["jebat"], "extra": 175,
      "comments": [
        {"by": "jebat", "t": "Proud of you, Anggun", "time": "3w"},
        {"by": "bulan", "t": "Kak Anggun memang guru terbaik!", "time": "3w"},
        {"by": "atul", "t": "❤️", "time": "3w"},
      ]
    },
  ]
});
