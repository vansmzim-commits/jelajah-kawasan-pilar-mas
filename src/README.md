# Sumber game (RPG v1.x)

`game/index.html` adalah hasil build. Jangan edit langsung; edit file di sini lalu jalankan:

```
python3 src/build.py
```

- `base-v0.9.4.html`: game dasar v0.9.4 (dunia, NPC, multiplayer).
- `rpg/*.js`: modul RPG, digabung berurutan sesuai nama file lalu disisipkan ke game dasar.
- `build.py`: menggabungkan dan memasang kait (hook) ke game dasar.
- `start_ui.py`: layar awal.
