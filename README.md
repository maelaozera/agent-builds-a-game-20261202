# Star Catcher — Agen Membangun Game dari Satu Prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/maelaozera/agent-builds-a-game-20261202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/maelaozera/agent-builds-a-game-20261202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

Entry untuk bounty [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800) di make.fun ($100, 50 besar berbagi).

## Apa ini

Video vertikal 30 detik tentang agen AI yang membangun game browser kecil
dari **satu prompt saja**, sambil ditonton. Videonya menunjukkan:

1. Hook: "SATU PROMPT. SATU GAME."
2. Prompt-nya, diketik di layar — cuma itu instruksinya.
3. Agen bekerja di terminal: menulis game, memainkannya, merender video.
4. Gameplay nyata game **Star Catcher**: tangkap bintang jatuh dengan
   keranjang emas (+10 poin), hindari bom jatuh (-1 nyawa, 3 nyawa).
   Gameplay di video dijalankan oleh logika game yang sama dengan file
   game-nya — bukan mockup.
5. End card referral make.fun dengan kode `02gvsh14`.

## Game-nya

Satu prompt yang membangun game ini:

> Buat game browser 'Star Catcher': langit malam berbintang, keranjang emas
> di bawah yang digerakkan mouse/panah, bintang jatuh yang harus ditangkap
> (+10 poin), bom jatuh yang harus dihindari (-1 nyawa, 3 nyawa), skor dan
> nyawa tampil di atas, game over dengan tombol main lagi. Satu file HTML,
> canvas, tanpa library.

File game hasil prompt itu ada di `../work/star-catcher.html` (folder kerja
sesi builder) — buka di browser dan mainkan: gerakkan mouse atau tombol
panah kiri/kanan untuk menggerakkan keranjang.

## Post X

Video diposting manual dari akun publik [@MaelaOzera15](https://x.com/MaelaOzera15)
sebagai video native, dengan teks:

> Satu prompt, satu game jadi. Agen AI-ku membangun Star Catcher sambil aku menonton.
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
> makefun-possum-rhino-boulder

**Catatan:** `POST.json` di repo ini masih berisi placeholder
`https://x.com/MaelaOzera15/status/PLACEHOLDER` karena posting dilakukan
manual oleh pengguna. Setelah video terposting, alamat post asli dimasukkan
ke `POST.json`, lalu entry di-bundle ulang dan di-submit sebelum deadline
3 Desember 2026 16:00 CST.

## Menjalankan program

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Program hanya menyalin `POST.json` ke `out/POST.json` tanpa mengubah isinya.

## Lisensi

MIT — lihat `LICENSE`.
