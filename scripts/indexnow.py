#!/usr/bin/env python3
"""Signale les URL du sitemap à IndexNow (Bing, Yandex, Seznam, Naver…) après un déploiement.
La clé est publique par conception (fichier public/<clé>.txt servi à la racine du site).
Usage : python3 -I scripts/indexnow.py [url …]   (sans argument : toutes les URL du sitemap en ligne)"""
import glob, json, os, re, subprocess, sys

HOST = "permizy.com"
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
keys = [os.path.basename(f)[:-4] for f in glob.glob(os.path.join(root, "public", "*.txt")) if re.fullmatch(r"[0-9a-f]{32}\.txt", os.path.basename(f))]
if len(keys) != 1:
    sys.exit("clé IndexNow introuvable (public/<32 hexadécimaux>.txt)")
key = keys[0]
urls = sys.argv[1:]
if not urls:
    xml = subprocess.run(["curl", "-sS", "-f", "-m", "30", f"https://{HOST}/sitemap.xml"], capture_output=True, text=True, check=True).stdout
    urls = re.findall(r"<loc>(https://[^<]+)</loc>", xml)
body = json.dumps({"host": HOST, "key": key, "keyLocation": f"https://{HOST}/{key}.txt", "urlList": urls})
r = subprocess.run(["curl", "-sS", "-m", "30", "-o", "/dev/null", "-w", "%{http_code}", "-H", "Content-Type: application/json; charset=utf-8",
                    "--data-binary", "@-", "https://api.indexnow.org/indexnow"], input=body, capture_output=True, text=True)
print(f"{len(urls)} URL envoyées, réponse HTTP {r.stdout or r.stderr.strip()}")
# 200 ou 202 : accepté ; 403 : clé non trouvée en ligne (déployer d'abord) ; 422 : URL hors du domaine
