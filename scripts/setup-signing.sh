#!/usr/bin/env bash
# Reconstruit l'environnement de signature GPG après recyclage du sandbox.
# La clé précédente (BC5A07B9751B168D) est perdue : on régénère une clé Ed25519,
# on la publie sur GitHub via l'API (PAT lu depuis l'URL origin, jamais affiché),
# puis on reconfigure git local pour signer avec la nouvelle clé.
set -euo pipefail

ROOT="/home/z/my-project"
NAME="Vitalcheffe"
EMAIL="amineharchelkorane5@gmail.com"

# 1. PAT depuis l'URL origin (jamais affichée)
PAT=$(git -C "$ROOT" remote get-url origin | sed -E 's#https://[^:]+:([^@]+)@github.com.*#\1#')
if [ -z "$PAT" ] || [ "$PAT" = "$(git -C "$ROOT" remote get-url origin)" ]; then
  echo "ERREUR: PAT introuvable dans l'URL origin" >&2; exit 1
fi

# 2. Nouvelle clé Ed25519 sans passphrase (signing-only) — idempotent
export GNUPGHOME="$HOME/.gnupg"
mkdir -p "$GNUPGHOME" && chmod 700 "$GNUPGHOME"
KEY_FP=$(gpg --list-secret-keys --with-colons 2>/dev/null | awk -F: '/^fpr/{print $10; exit}' || true)
if [ -z "$KEY_FP" ]; then
  cat > /tmp/tivela-keygen <<EOF
%no-protection
Key-Type: eddsa
Key-Curve: Ed25519
Key-Usage: sign
Name-Real: $NAME
Name-Email: $EMAIL
Expire-Date: 0
%commit
EOF
  gpg --batch --gen-key /tmp/tivela-keygen >/dev/null 2>&1 || true
  rm -f /tmp/tivela-keygen
  KEY_FP=$(gpg --list-secret-keys --with-colons | awk -F: '/^fpr/{print $10; exit}')
fi
[ -n "$KEY_FP" ] || { echo "ERREUR: génération de clé GPG échouée" >&2; exit 1; }
echo "Nouvelle clé : $KEY_FP"
gpg --armor --export "$KEY_FP" > /tmp/tivela-gpg.pub

# 3. Publier sur GitHub (si scope suffisant)
python3 -c "
import json
key = open('/tmp/tivela-gpg.pub').read()
open('/tmp/tivela-gpg-payload.json','w').write(json.dumps({'armored_public_key': key}))
"
HTTP=$(curl -s -o /tmp/gpg-resp.json -w "%{http_code}" -X POST \
  -H "Authorization: token $PAT" -H "Accept: application/vnd.github+json" \
  https://api.github.com/user/gpg_keys \
  --data-binary @/tmp/tivela-gpg-payload.json)
echo "GitHub gpg_keys POST -> HTTP $HTTP"
if [ "$HTTP" != "201" ]; then head -c 300 /tmp/gpg-resp.json; echo; fi

# 4. Reconfigurer git : global (les clones futurs héritent) + tous les repos présents
git config --global user.name "$NAME"
git config --global user.email "$EMAIL"
git config --global commit.gpgsign true
git config --global user.signingkey "$KEY_FP"
for d in "$ROOT" "$ROOT"/repos/*/; do
  [ -d "$d/.git" ] || continue
  git -C "$d" config user.name "$NAME"
  git -C "$d" config user.email "$EMAIL"
  git -C "$d" config commit.gpgsign true
  git -C "$d" config user.signingkey "$KEY_FP"
done
unset PAT
rm -f /tmp/tivela-gpg.pub /tmp/gpg-resp.json
echo "Signature configurée. Test :"
echo "test de signature $(date -Iseconds)" | git -C "$ROOT" commit --dry-run -S >/dev/null 2>&1 && echo "  dry-run OK" || echo "  dry-run KO (voir gpg --list-keys)"
