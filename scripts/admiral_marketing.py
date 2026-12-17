#!/usr/bin/env python3
"""Schreibt Zahlen der Agenten in Admiral › Marketing (Website / Social Media).

Gleiche Dokumentform wie in den Dashboards „Website-Puls“ und „Morgenblick“: Bereich, Sammlung,
Dokument-ID und die Daten als JSON. Ein Dokument wird angelegt oder vollständig ersetzt.

Aufruf:
  python3 scripts/admiral_marketing.py senden website monate 2026-11 .monatslauf/admiral-monat.json
  python3 scripts/admiral_marketing.py senden social tage 2026-11-05 /pfad/tag.json
  python3 scripts/admiral_marketing.py lesen website empfehlungen            # ganze Sammlung
  python3 scripts/admiral_marketing.py lesen website monate 2026-10          # ein Dokument

Die JSON-Datei enthält genau das Datenobjekt (wie bei ArtifactData „set“), z. B. {"follower": 6066}.

Erlaubt: website › monate, empfehlungen · social › tage, wochen, beitraege, heute, award.
Keine Namen von Kontakten oder Kunden senden – nur Zahlen und eigene Texte.

Schlüssel: Umgebungsvariable ADMIRAL_MARKETING_KEY oder eine Zeile ADMIRAL_MARKETING_KEY=… in der
Datei .env neben diesem Skript. Die .env gehört in .gitignore und nie in einen Prompt; dieses
Skript gibt den Schlüssel nie aus.
"""
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

BASIS = os.environ.get('ADMIRAL_MARKETING_URL', 'https://admiral.tim-haupt.de/api/marketing/agent')


def schluessel():
    wert = os.environ.get('ADMIRAL_MARKETING_KEY', '').strip()
    if not wert:
        pfad = os.path.join(os.path.dirname(os.path.abspath(__file__)), '.env')
        if os.path.exists(pfad):
            with open(pfad, encoding='utf-8') as datei:
                for zeile in datei:
                    if zeile.strip().startswith('ADMIRAL_MARKETING_KEY='):
                        wert = zeile.split('=', 1)[1].strip().strip('"').strip("'")
    if not wert:
        sys.exit('ADMIRAL_MARKETING_KEY fehlt (Umgebungsvariable oder .env neben dem Skript).')
    return wert


def anfrage(methode, teile, daten=None):
    url = BASIS + '/' + '/'.join(urllib.parse.quote(t, safe='') for t in teile)
    koerper = None if daten is None else json.dumps({'daten': daten}).encode('utf-8')
    req = urllib.request.Request(url, data=koerper, method=methode)
    req.add_header('x-api-key', schluessel())
    req.add_header('content-type', 'application/json')
    try:
        with urllib.request.urlopen(req, timeout=30) as antwort:
            return json.loads(antwort.read().decode('utf-8') or 'null')
    except urllib.error.HTTPError as fehler:
        text = fehler.read().decode('utf-8', 'replace')[:300]
        sys.exit(f'Admiral antwortet {fehler.code}: {text}')
    except urllib.error.URLError as fehler:
        sys.exit(f'Admiral nicht erreichbar: {fehler.reason}')


def main():
    if len(sys.argv) < 4 or sys.argv[1] not in ('senden', 'lesen'):
        sys.exit(__doc__)
    art, bereich, sammlung = sys.argv[1], sys.argv[2], sys.argv[3]
    if art == 'senden':
        if len(sys.argv) != 6:
            sys.exit('senden <bereich> <sammlung> <dokument-id> <json-datei>')
        dok, datei = sys.argv[4], sys.argv[5]
        with open(datei, encoding='utf-8') as f:
            daten = json.load(f)
        if not isinstance(daten, dict):
            sys.exit('Die JSON-Datei muss ein Objekt enthalten (wie bei ArtifactData „set“).')
        ergebnis = anfrage('PUT', [bereich, sammlung, dok], daten)
        print(f"Admiral: {bereich}/{sammlung}/{dok} gespeichert ({ergebnis.get('geaendertAm', '')}).")
        return
    teile = [bereich, sammlung] + ([sys.argv[4]] if len(sys.argv) > 4 else [])
    print(json.dumps(anfrage('GET', teile), ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
