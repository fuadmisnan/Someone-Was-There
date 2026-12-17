# Panduan Gaya Video: Channel DidYouKnow-MY (pasaran luar)

## Format
- Bahasa: English. Pasaran: antarabangsa.
- Gaya penceritaan: filem animasi pendek. Narator cuma suara (atau sari kata), **tidak muncul di skrin**.
- Watak: **manusia sahaja**, tiada haiwan atau maskot yang bercerita. Watak dalam cerita yang lakonkan kisah.
- Shorts/Reels: 9:16, 1080x1920, 45–60 saat, 3 cerita berlainan sehari.
- Video panjang: tidak lebih 15 minit (16:9).

## Gaya visual
- **Warna-warni, terang, ceria, hidup.** Tak boleh plain atau suram.
- Kartun macam filem animasi keluarga moden: warna tepu, kontras tinggi, ekspresi muka jelas.
- Kamera sentiasa bergerak (zoom/pan), parallax, watak melompat/bergoyang, zarah bercahaya, peralihan laju.
- Sari kata besar, tebal, putih dengan garis gelap; kata kunci warna kuning; diletak di bahagian atas (elak UI Shorts di bawah).

## Cara hasilkan
1. **Nazarte** (model Nano Banana 3, 0.5 kredit setiap gambar):
   - Latar: 9:16, "NO people, NO characters, NO text", ruang kosong di tengah bawah.
   - Watak: badan penuh, atas latar hijau tulen (#00FF00), "no green on the character".
   - Watak yang muncul lebih sekali: jana sekali, kemudian guna sebagai gambar rujukan (image_urls) supaya muka sama.
   - Had: 4 job serentak.
2. **Kod** (Python + cairo + OpenCV + ffmpeg): potong latar hijau, susun babak, animasi, sari kata, muzik dan kesan bunyi sintetik.

## Prompt asas gaya (salin ke setiap gambar)
"Vibrant, colorful, lively cartoon style like a modern family animated movie, highly saturated colors, expressive faces, soft shading."

## Struktur cerita Short (60 saat)
1. Hook zaman sekarang (0–6s)
2. Lompat ke masa silam / dunia cerita
3. Konflik atau misteri
4. Penyelesaian / tokoh utama
5. Twist yang sambungkan ke hari ini
6. Penutup balik ke watak moden + ajakan follow

## Fakta
- Semak setiap fakta dengan sumber sebelum skrip dimuktamadkan. Guna "legend says" / "historians think" bila tak pasti.
