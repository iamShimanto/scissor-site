#!/bin/bash
# Download the ORIGINAL's own photos (URLs from research-original.md §11)
# into public/photos/ as .webp/.png. The 80 local stand-ins stay for the
# admin; these files are the public-facing originals. Idempotent: skips
# files that already exist and verify as images.
cd ~/workspace/scissor-site/public/photos || exit 1
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"
B="https://framerusercontent.com/images"

get() { # $1 = filename, $2 = url
  if [ -s "$1" ] && file "$1" | grep -qiE "image|PNG"; then echo "skip $1"; return 0; fi
  curl -sL --max-time 60 -A "$UA" -o "$1" "$2" || { echo "FAIL $1"; return 1; }
  if ! file "$1" | grep -qiE "Web/P image|PNG image|JPEG image"; then echo "BAD $1: $(file "$1")"; rm -f "$1"; return 1; fi
  echo "ok $1 $(stat -c%s "$1")"
}

# Hero rotator — cycle order: blow-dry -> open floor -> skin fade
get h1-blowdry.webp "$B/V58R2MYJtWfle5p2mrObdbNRXw.webp?width=2752&height=1536"
get h2-floor.webp   "$B/0Ypf4KGT6ycdUchfswgnjrOsPo.webp?width=2752&height=1536"
get h3-fade.webp    "$B/6qFMrA7vReWmLSggr88d46kY9U.webp?width=2752&height=1536"
# Most-booked thumbnail = B/A tab-1 after
get ba1-after.webp  "$B/wylMQVOmaT6gfD7gGw6c2NuZ7CM.webp?width=2304&height=1856"
# Accordion (5)
get acc-skinfade.webp   "$B/Xyk1fvbk0SGM0pIRxA5shCNaEEE.webp?width=1792&height=2400"
get acc-curls.webp      "$B/UGnEaJFDrCNOnovrBQPNskuXZBA.webp?width=1792&height=2400"
get acc-balayage.webp   "$B/bKYU8vb4On2bE0nYEW8bVK3O0.webp?width=1792&height=2400"
get acc-beard.webp      "$B/SRIsJWzzakIwUj5mOcwkP11RffI.webp?width=1792&height=2400"
get acc-longlayers.webp "$B/AeEFEDJCGboGbOqtm0GfjK9k0.webp?width=1792&height=2400"
# Service covers (4)
get cov-cuts.webp     "$B/TEftg5TOIaCQUq5AKNrwxyHfpO0.webp?width=2048&height=2048"
get cov-colour.webp   "$B/1inQQomU11PucTno16DDSVZfifA.webp?width=2048&height=2048"
get cov-grooming.webp "$B/5HWm5BwUc211lW4Yneu9LldYSNg.webp?width=2048&height=2048"
get cov-care.webp     "$B/85MLEfM8g7C836osRShgeztJ5eM.webp?width=2048&height=2048"
# Why (4)
get why-consult.webp "$B/33WoD3f26gBX3vN4OCYmTjNY1zI.webp?width=2752&height=1536"
get why-texture.webp "$B/7Rylf5NFgpPsrOiesP0TGSVbpuc.webp?width=2752&height=1536"
get why-products.webp "$B/L0dUyqQpHcw26sfX1GBq0wNUU0.webp?width=2304&height=1856"
get why-calm.webp "$B/3C1obMWMtQuuSTCtxoU9XzZUWA.webp?width=2304&height=1856"
# Visit (4)
get vis-book.webp    "$B/zXU8nAQirlk3q7XPBgdd7HIYk.webp?width=2528&height=1696"
get vis-consult.webp "$B/RKbg1G5SCRaQH8YmD1E3OuXA14.webp?width=2528&height=1696"
get vis-create.webp  "$B/ErkWKyy3dKwgeev8cISrk70LLU8.webp?width=2528&height=1696"
get vis-care.webp    "$B/zPY6MwXuorDAlj5r4KwFPfix3ms.webp?width=2528&height=1696"
# Before/After (6) — tab 2/3 before-vs-after order verified visually after download
get ba1-before.webp "$B/LhnggSRDmXwuz9wL09487hJgU.webp?width=2304&height=1856"
get ba2-a.webp "$B/aCDuKb1cw2hLdVD3FC7wr2WdPMc.webp?width=2304&height=1856"
get ba2-b.webp "$B/noAH72TLMucVuPfYRqahLNrMY.webp?width=2304&height=1856"
get ba3-a.webp "$B/aai83K5Hhb8s4barfyOwtk9TL6w.webp?width=2304&height=1856"
get ba3-b.webp "$B/fMTiJi2sJdzEkS6zGnH3yLGLg.webp?width=2304&height=1856"
# Stylist portraits (4)
get sty-priya.webp  "$B/J1a65UDVyNd0DcDwCEKcNA3Bw8Y.webp?width=1792&height=2400"
get sty-jonah.webp  "$B/0jTlQ3cZIyrt7N8Jj8cofJUU.webp?width=1792&height=2400"
get sty-ava.webp    "$B/D1z1kmNYONWPNcDZHXMsEkSwerw.webp?width=1792&height=2400"
get sty-marcus.webp "$B/nFNWLkWHydVICXsPR31XAtfaRDc.webp?width=1792&height=2400"
# Reviewer portraits (4)
get rev-daniel.webp "$B/eQgf4JXyZh8qSDioleZGbKBawTU.webp?width=1856&height=2304"
get rev-sofia.webp  "$B/9fkUKrBJl6ab3H08ntGRcldEuc.webp?width=1856&height=2304"
get rev-kwame.webp  "$B/Awwd5BcHJHBFAHiMZXwixJXXA.webp?width=1856&height=2304"
get rev-leah.webp   "$B/68glrMu5SF8KivitALGY0RDnQ.webp?width=1856&height=2304"
# Lookbook (14, DOM order)
get lb-01.webp "$B/mqShyftM6wUuiO8Gypwv6LSnNqk.webp?width=1792&height=2400"
get lb-02.webp "$B/NxYFT5mKijNxvlbhIu7hRI1fY.webp?width=1792&height=2400"
get lb-03.webp "$B/Wv8iQ4mnyySrEPDkrFP0EjKI.webp?width=1792&height=2400"
get lb-04.webp "$B/UIXoK8Qi058hAtIAP0klJTiwnA4.webp?width=1792&height=2400"
get lb-05.webp "$B/vehNgM6P2jpVeHe3DzmwFRdvDgE.webp?width=1792&height=2400"
get lb-06.webp "$B/dEU3e4R8qF31WvvhuQMBr0oiDOU.webp?width=1792&height=2400"
get lb-07.webp "$B/e8GASNB2z4X9zAEqZY1ByusOc8.webp?width=1792&height=2400"
get lb-08.webp "$B/x4tIpmSDKOVfKmqfRzTYv8nA.webp?width=1792&height=2400"
get lb-09.webp "$B/cZu5yvX5rnt22eFUoYnFb8qyc.webp?width=1792&height=2400"
get lb-10.webp "$B/7xsaYC3BCeOF2IEgkhR3CRyFkg.webp?width=1792&height=2400"
get lb-11.webp "$B/JMg9rwgRlQ6lRRqhlLNNGjEfA7Y.webp?width=1792&height=2400"
get lb-12.webp "$B/kZ7a98RSt3b9MyYFhjTZZSBI8.webp?width=1792&height=2400"
get lb-13.webp "$B/WCszI9R16V2oj27Wi2oiOtpleI.webp?width=1792&height=2400"
get lb-14.webp "$B/RpxcpO33XfquiJGrn6ShFmfkR8.webp?width=1792&height=2400"
# About
get ab-hero.webp  "$B/7l4VARrSeo2GvadbJrYJEaZpwI.webp?width=2528&height=1696"
get ab-nadia.webp "$B/0nAz6vDYi06OOte34a4To6HjeGM.webp?width=1856&height=2304"
get sp-floor.webp     "$B/OAKnaCUpPQEN1CiBIgrJB0YLTeg.webp?width=2048&height=2048"
get sp-colourbar.webp "$B/cW79BDa4qsSNk8g3loH9zJOjsKY.webp?width=2048&height=2048"
get sp-wash.webp      "$B/cUZEVlDkpMBRI9WgB1sAarP1gyk.webp?width=2048&height=2048"
get sp-shelf.webp     "$B/aN8A7Z6dV7f4KlQGoIZOMLUHg.webp?width=2048&height=2048"
get sp-reception.webp "$B/d5wwyuEfCBDSYF22yj81MN79qsc.webp?width=2048&height=2048"
# Page heroes
get pg-services.webp "$B/gxo3K7j0zroNKWnfR7xDEcM.webp?width=2528&height=1696"
get pg-stylists.webp "$B/CWF4CqZIeUKg0HoRgIpr3LrQ4gE.webp?width=2528&height=1696"
get pg-contact.webp  "$B/azOkrWuibKB7DiRkNnCqPvpYvc.webp?width=2528&height=1696"
get pg-404.webp      "$B/NqUWToyHts0BsHYNGUhlR6aEYZ4.webp?width=2528&height=1696"
# Recent work (12)
get rw-priya-1.webp  "$B/EqhzDF2itOkKbv4PrvqlVBB7Hac.webp?width=1856&height=2304"
get rw-priya-2.webp  "$B/b0jyxOYkOD74tDaFPQIevXgCSpA.webp?width=1856&height=2304"
get rw-priya-3.webp  "$B/oIzHo5BmFrAbmtOE6jlakudaJo.webp?width=1856&height=2304"
get rw-jonah-1.webp  "$B/EMDX5dS9dLSH3VV88F8xlErehkg.webp?width=1856&height=2304"
get rw-jonah-2.webp  "$B/iZkPSSWDU3ABZiWnRAagmeXhwsE.webp?width=1856&height=2304"
get rw-jonah-3.webp  "$B/p92oLmkb0IpGTZfNwy1vpkDyYow.webp?width=1856&height=2304"
get rw-ava-1.webp    "$B/ucRbnSR5XsC9pVQch7v686eTwHo.webp?width=1856&height=2304"
get rw-ava-2.webp    "$B/Ku1RwwLnDo8TdXhA04QlKgGk.webp?width=1856&height=2304"
get rw-ava-3.webp    "$B/ne9iZXPUDrzNzSgbeCRg01J70.webp?width=1856&height=2304"
get rw-marcus-1.webp "$B/URVVzOKNH3YkDD0DLshOwQ32k.webp?width=1856&height=2304"
get rw-marcus-2.webp "$B/KFLG7adWV2yD8y6urzKgZY0ncGI.webp?width=1856&height=2304"
get rw-marcus-3.webp "$B/UcDyc6WbBuRYq5drSBjq6ZKsnYk.webp?width=1856&height=2304"
# Logo + footer wordmark (PNG)
get logo-scissor.png "$B/Lbs1fOGylFeUjTCOXJbuj237LU.png?width=2200&height=374"
get wordmark.png     "$B/Ct04JZyxPv7ZviFzMl4dl72uZ0.png?width=2200&height=374"
echo "--- done ---"
ls h1-*.webp h2-*.webp h3-*.webp ba*.webp acc-*.webp cov-*.webp why-*.webp vis-*.webp sty-*.webp rev-*.webp lb-*.webp ab-*.webp sp-*.webp pg-*.webp rw-*.webp logo-scissor.png wordmark.png 2>/dev/null | wc -l
du -sh .
