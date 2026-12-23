#!/usr/bin/env bash
# Memasang atau memperbarui server main bareng di VPS Ubuntu/Debian. Aman dijalankan berulang kali.
#   curl -fsSL https://raw.githubusercontent.com/vansmzim-commits/jelajah-kawasan-pilar-mas/main/src/main-server/pasang.sh | sudo bash -s -- game.pilarmas.online
set -euo pipefail
DOMAIN="${1:-}"
NODE_VERSI="v22.24.0"
CADDY_VERSI="2.11.9"
SUMBER="${SUMBER:-https://raw.githubusercontent.com/vansmzim-commits/jelajah-kawasan-pilar-mas/main/src/main-server}"
DIR=/opt/pilarmas

gagal() { echo "GAGAL: $*" >&2; exit 1; }
[ "$(id -u)" = 0 ] || gagal "jalankan dengan sudo"
[[ "$DOMAIN" =~ ^[a-z0-9-]+(\.[a-z0-9-]+)+$ ]] || gagal "tulis alamatnya, misalnya: pasang.sh game.pilarmas.online"
case "$(uname -m)" in x86_64) N=x64 C=amd64;; aarch64) N=arm64 C=arm64;; *) gagal "prosesor $(uname -m) belum didukung";; esac

echo "1/5 Menyiapkan alat dasar"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq curl ca-certificates xz-utils iproute2 >/dev/null

# VPS yang sudah menjalankan situs lain jangan diganggu
if ! systemctl is-active --quiet pilarmas-caddy; then
  for p in 80 443; do
    if ss -Hltn "sport = :$p" | grep -q .; then gagal "port $p sudah dipakai program lain di VPS ini"; fi
  done
fi

TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
mkdir -p "$DIR/server"

echo "2/5 Memasang Node.js $NODE_VERSI dan Caddy $CADDY_VERSI"
if [ "$("$DIR/node/bin/node" -v 2>/dev/null || true)" != "$NODE_VERSI" ]; then
  F="node-$NODE_VERSI-linux-$N.tar.xz"
  curl -fsSL -o "$TMP/$F" "https://nodejs.org/dist/$NODE_VERSI/$F"
  curl -fsSL "https://nodejs.org/dist/$NODE_VERSI/SHASUMS256.txt" | grep " $F\$" > "$TMP/node.sum"
  (cd "$TMP" && sha256sum -c --quiet node.sum) || gagal "berkas Node.js rusak"
  rm -rf "$DIR/node"; mkdir -p "$DIR/node"
  tar -xJf "$TMP/$F" -C "$DIR/node" --strip-components=1
fi
if ! "$DIR/caddy" version 2>/dev/null | grep -q "^v$CADDY_VERSI "; then
  F="caddy_${CADDY_VERSI}_linux_$C.tar.gz"; B="https://github.com/caddyserver/caddy/releases/download/v$CADDY_VERSI"
  curl -fsSL -o "$TMP/$F" "$B/$F"
  curl -fsSL "$B/caddy_${CADDY_VERSI}_checksums.txt" | grep " $F\$" > "$TMP/caddy.sum"
  (cd "$TMP" && sha512sum -c --quiet caddy.sum) || gagal "berkas Caddy rusak"
  tar -xzf "$TMP/$F" -C "$TMP" caddy; install -m 755 "$TMP/caddy" "$DIR/caddy"
fi

echo "3/5 Memasang server game"
id pilarmas >/dev/null 2>&1 || useradd --system --home-dir "$DIR" --shell /usr/sbin/nologin pilarmas
for f in server.js package.json package-lock.json; do curl -fsSL -o "$TMP/$f" "$SUMBER/$f"; done
install -m 644 "$TMP/server.js" "$TMP/package.json" "$TMP/package-lock.json" "$DIR/server/"
(cd "$DIR/server" && PATH="$DIR/node/bin:$PATH" npm ci --omit=dev --silent --no-audit --no-fund)

cat > "$DIR/Caddyfile" <<EOF
$DOMAIN {
	reverse_proxy 127.0.0.1:8080
}
EOF
cat > /etc/systemd/system/pilarmas-game.service <<EOF
[Unit]
Description=Server game Pilar Mas
After=network.target

[Service]
User=pilarmas
WorkingDirectory=$DIR/server
ExecStart=$DIR/node/bin/node server.js
Environment=NODE_ENV=production
Restart=always
RestartSec=2
LimitNOFILE=8192
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
EOF
cat > /etc/systemd/system/pilarmas-caddy.service <<EOF
[Unit]
Description=HTTPS untuk server game Pilar Mas
After=network-online.target pilarmas-game.service
Wants=network-online.target

[Service]
User=pilarmas
Environment=XDG_DATA_HOME=/var/lib/pilarmas XDG_CONFIG_HOME=/var/lib/pilarmas
StateDirectory=pilarmas
ExecStart=$DIR/caddy run --config $DIR/Caddyfile --adapter caddyfile
Restart=always
RestartSec=5
LimitNOFILE=16384
AmbientCapabilities=CAP_NET_BIND_SERVICE
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
EOF

echo "4/5 Menyalakan"
if command -v ufw >/dev/null && ufw status | grep -q "Status: active"; then ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null; fi
systemctl daemon-reload
systemctl enable --quiet pilarmas-game pilarmas-caddy
systemctl restart pilarmas-game pilarmas-caddy

echo "5/5 Memeriksa"
for _ in $(seq 20); do curl -fs http://127.0.0.1:8080/ >/dev/null && break; sleep 0.5; done
curl -fs http://127.0.0.1:8080/ >/dev/null || gagal "server game tidak menyala. Lihat: journalctl -u pilarmas-game -n 30"
for _ in $(seq ${TUNGGU:-30}); do
  if curl -fs -m 5 "https://$DOMAIN/" >/dev/null 2>&1; then echo; echo "BERHASIL. Server siap di https://$DOMAIN"; exit 0; fi
  sleep 2
done
echo
echo "Server game sudah menyala, tetapi https://$DOMAIN belum bisa dibuka."
echo "Pastikan alamat (DNS) $DOMAIN mengarah ke IP VPS ini: $(curl -4fs -m 5 https://ifconfig.me || hostname -I | awk '{print $1}')"
echo "Setelah DNS benar, tunggu beberapa menit lalu jalankan perintah ini sekali lagi."
exit 1
