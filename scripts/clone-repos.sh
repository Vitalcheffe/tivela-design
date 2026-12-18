#!/usr/bin/env bash
# Clone (ou met à jour) les 7 checkouts produits dans repos/ — PAT jamais affiché.
set -uo pipefail
ROOT="/home/z/my-project"
PAT=$(git -C "$ROOT" remote get-url origin | sed -E 's#https://[^:]+:([^@]+)@github.com.*#\1#')
AUTH_URL="https://x-access-token:${PAT}@github.com"
declare -a REPOS=(tivela.ma tivela-intelligence tivela-pro tivela-mre tivela-invest tivela-studio tivela-auth)
for r in "${REPOS[@]}"; do
  d="$ROOT/repos/$r"
  if [ -d "$d/.git" ]; then
    echo "[$r] déjà présent"
  else
    http=$(curl -s -o /dev/null -w "%{http_code}" -H "Authorization: token $PAT" \
      "https://api.github.com/repos/Vitalcheffe/$r")
    if [ "$http" = "200" ]; then
      git clone --quiet "$AUTH_URL/Vitalcheffe/$r.git" "$d" && echo "[$r] cloné"
    else
      echo "[$r] ABSENT sur GitHub (HTTP $http)"
    fi
  fi
done
unset PAT AUTH_URL
