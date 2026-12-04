# Deploying scruple.money

The site is a fully static SvelteKit build (`npm run build` → `build/`). It runs in
an unprivileged Proxmox LXC behind a locally-bound nginx, reachable only through a
Cloudflare Tunnel.

## Current deployment

| Item | Value |
| --- | --- |
| Proxmox host | `192.168.0.100` (root over SSH) |
| Container | CT 238 `scruple-web`, Debian 12, `192.168.0.77` |
| Site root | `/opt/scruple-web` |
| nginx | `/etc/nginx/sites-available/scruple-web.conf` |
| Tunnel | `scruple-web` (`e7a110cc-ac86-4967-831b-82de7366c796`) |
| Tunnel token | `/etc/cloudflared/token` (root, 0600) inside CT 238 |
| Public hosts | `scruple.money`, `www.scruple.money` (www → apex) |
| Cloudflare API token | `/root/.cloudflare-api-token` on the Proxmox host |

nginx listens on port 80 inside the container only; no ports are forwarded. The
tunnel's remotely-managed ingress routes both hostnames to `http://127.0.0.1:80`.

## Redeploy

```bash
bash deploy/redeploy.sh
```

This builds locally, copies the bundle to the Proxmox host, replaces
`/opt/scruple-web`, validates nginx, and reloads it. Override `PROXMOX_HOST` or
`CTID` for a different target.

## Operations

```bash
# From the Proxmox host
pct exec 238 -- systemctl status nginx cloudflared
pct exec 238 -- journalctl -u cloudflared -f
pct exec 238 -- nginx -t
```

Tunnel configuration is managed through the Cloudflare API (`cfd_tunnel`
configurations), so there is no local `config.yml`.
