"""
Convertit un classeur « ETAT DE CAISSE » (un onglet par mois) en script SQL d'import.

Usage :
  python3 -I scripts/xlsx_to_seed.py classeur.xlsx "Guilaine Irma Mbegham" supabase/seed-guilaine-irma.sql

Règles :
- le mois et l'année viennent du NOM DE L'ONGLET (les dates tapées à la main contiennent des fautes
  comme 03.08.2020 ou 12.06.206) ; seul le jour est lu dans la cellule ;
- les lignes « SOLDE INITIAL » ne sont pas importées : l'application reporte le solde toute seule ;
  le script vérifie que ce report est identique à celui du classeur ;
- les lignes sans montant sont ignorées et listées ;
- une ligne qui contient une entrée ET une sortie est séparée en deux lignes.
"""
import re, sys, json, datetime as dt
import openpyxl

MONTHS = {'avril': 4, 'mai': 5, 'juin': 6, 'juillet': 7, 'aout': 8, 'août': 8, 'septembre': 9,
          'octobre': 10, 'novembre': 11, 'decembre': 12, 'décembre': 12, 'janvier': 1,
          'fevrier': 2, 'février': 2, 'mars': 3}


def num(v):
    if v is None or v == '':
        return 0.0
    if isinstance(v, str):
        s = v.strip()
        if s.startswith('='):
            if not re.fullmatch(r'=[0-9+\-*/.() ]+', s):
                raise ValueError(f'formule non reconnue : {s}')
            return float(eval(s[1:]))
        if not s or s == '\r':
            return 0.0
        return float(s.replace(' ', '').replace(',', '.'))
    return float(v)


def main(src, name, out):
    wb = openpyxl.load_workbook(src)
    entries, notes, carry_checks = [], [], []
    running = 0.0
    seq = 0
    for ws in wb:
        m = re.match(r'\s*([A-Za-zéûÉ]+)\s+(\d{4})', ws.title)
        if not m or m.group(1).lower() not in MONTHS:
            notes.append(f'Onglet ignoré : {ws.title!r}')
            continue
        month, year = MONTHS[m.group(1).lower()], int(m.group(2))
        for r in range(7, ws.max_row + 1):
            a, b, c, d = (ws.cell(r, i).value for i in range(1, 5))
            if a is None and b is None and c is None and d is None:
                continue
            label = re.sub(r'\s+', ' ', str(b or '')).strip()
            cin, cout = num(c), num(d)
            if label.upper() == 'SOLDE INITIAL':
                stated = cin - cout
                carry_checks.append((ws.title, stated, round(running, 2)))
                continue
            if cin == 0 and cout == 0:
                if label:
                    notes.append(f'{ws.title} ligne {r} : « {label} » sans montant, ignorée')
                continue
            dm = re.match(r'\s*(\d{1,2})', str(a or ''))
            if not dm:
                notes.append(f'{ws.title} ligne {r} : date illisible {a!r}, ignorée')
                continue
            day = int(dm.group(1))
            date = dt.date(year, month, day)
            raw = str(a).strip()
            if raw not in (date.strftime('%d.%m.%Y'), date.strftime('%d/%m/%Y')):
                notes.append(f'{ws.title} ligne {r} : date « {raw} » lue comme {date.isoformat()}')
            parts = [(label, cin, 0.0), (label, 0.0, cout)] if cin and cout else [(label, cin, cout)]
            if cin and cout:
                notes.append(f'{ws.title} ligne {r} : « {label} » avait une entrée et une sortie, séparée en deux lignes')
            for lab, i_, o_ in parts:
                seq += 1
                running += i_ - o_
                entries.append(dict(date=date.isoformat(), seq=seq, label=lab, i=i_, o=o_))
    for title, stated, computed in carry_checks:
        if abs(stated - computed) > 0.005:
            notes.append(f'Report {title} : solde initial du classeur {stated:g} ≠ solde calculé {computed:g} (écart {computed - stated:+.2f})')

    def sql_str(s):
        return "'" + s.replace("'", "''") + "'"

    lines = ['-- Généré par scripts/xlsx_to_seed.py : import du livre de caisse.',
             '-- À exécuter UNE fois, après avoir créé le compte de l\'employé dans l\'application (page Équipe).', '',
             'do $$', 'declare v_id uuid;', 'begin',
             f"  select user_id into v_id from public.staff_members where lower(full_name) = lower({sql_str(name)});",
             f"  if v_id is null then raise exception 'Aucun employé nommé % : créez d''abord son compte dans Équipe.', {sql_str(name)}; end if;",
             "  if exists (select 1 from public.staff_entries where employee_id = v_id and source = 'import') then",
             "    raise exception 'Cet import a déjà été exécuté pour cet employé.'; end if;",
             '  insert into public.staff_entries (employee_id, entry_date, seq, label, amount_in, amount_out, status, source) values']
    vals = [f"    (v_id, '{e['date']}', {e['seq']}, {sql_str(e['label'])}, {e['i']:.2f}, {e['o']:.2f}, 'pending', 'import')" for e in entries]
    lines.append(',\n'.join(vals) + ';')
    lines += ['end $$;', '']
    with open(out, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))
    tin = sum(e['i'] for e in entries); tout = sum(e['o'] for e in entries)
    print(f'{len(entries)} lignes, entrées {tin:,.2f}, sorties {tout:,.2f}, solde final {tin - tout:,.2f}')
    for n in notes:
        print(' -', n)


if __name__ == '__main__':
    main(*sys.argv[1:4])
