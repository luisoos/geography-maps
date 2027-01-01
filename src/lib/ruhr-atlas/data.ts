export type Decade = 1930|1940|1950|1960|1970|1980|1990|2000|2010|2020;

export type Status = 1|2|3|4|5;

export type SymbolKey =
  | 'mining'
  | 'steel'
  | 'chemistry'
  | 'armament'
  | 'machines'
  | 'harbor'
  | 'agriculture'
  | 'trade'
  | 'university'
  | 'culture'
  | 'technology'
  | 'war-destruction';

export type DecadeEntry = {
  decade: Decade;
  status: Status;
  statusLabel: string;
  uncertain: boolean;
  symbols: SymbolKey[];
  text: string;
};

export type CityProfile = {
  id: string; // AGS
  name: string;
  kind: string;
  entries: DecadeEntry[];
  sources: string[];
};

export type RuhrAtlasMeta = {
  title: string;
  decades: Decade[];
  statusScale: { min: Status; max: Status; labels: string[]; note: string };
  symbolNote: string;
};

export const RUHR_DECADES: Decade[] = [1930,1940,1950,1960,1970,1980,1990,2000,2010,2020];

export const STATUS_COLORS: Record<Status, { fill: string; label: string }> = {
  1: { fill: '#dbe4ee', label: 'sehr schwach' },
  2: { fill: '#bfd3e6', label: 'schwach' },
  3: { fill: '#8fb3d9', label: 'mittel' },
  4: { fill: '#4f86b6', label: 'stark' },
  5: { fill: '#1f5f99', label: 'sehr stark' },
};

export const SYMBOL_LABELS: Record<SymbolKey, { de: string; en: string }> = {
  mining: { de: 'Bergbau', en: 'Mining' },
  steel: { de: 'Stahl/Hütten', en: 'Steel/Ironworks' },
  chemistry: { de: 'Chemie', en: 'Chemicals' },
  armament: { de: 'Rüstung', en: 'Armaments' },
  machines: { de: 'Maschinen/Autos', en: 'Machinery/Cars' },
  harbor: { de: 'Hafen/Kanal', en: 'Harbor/Canal' },
  agriculture: { de: 'Landwirtschaft', en: 'Agriculture' },
  trade: { de: 'Handel/Dienste', en: 'Trade/Services' },
  university: { de: 'Hochschule/Forschung', en: 'University/Research' },
  culture: { de: 'Kultur', en: 'Culture' },
  technology: { de: 'Technologie', en: 'Technology' },
  'war-destruction': { de: 'Kriegszerstörung', en: 'War destruction' },
};

export const RUHR_META: RuhrAtlasMeta = {
  "title": "Ruhrgebiets-Atlas",
  "decades": [
    1930,
    1940,
    1950,
    1960,
    1970,
    1980,
    1990,
    2000,
    2010,
    2020
  ],
  "statusScale": {
    "min": 1,
    "max": 5,
    "labels": [
      "sehr schwach",
      "schwach",
      "mittel",
      "stark",
      "sehr stark"
    ],
    "note": "Status = Einschätzung von Wohlstand/Ansehen im Reviervergleich, nicht Wirtschaftsboom."
  },
  "symbolNote": "Symbole zeigen prägende Strukturen/Ereignisse des Jahrzehnts (vereinfachte Einordnung)."
} as RuhrAtlasMeta;

export const RUHR_CITIES: CityProfile[] = [
  {
    "id": "05112000",
    "name": "Duisburg",
    "kind": "harbor-steel",
    "entries": [
      {
        "decade": 1930,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "harbor",
          "armament"
        ],
        "text": "Duisburg profitiert als Hafen- und Stahlstandort von Industrie und Rheinhandel."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "steel",
          "harbor",
          "armament"
        ],
        "text": "Kriegszerstörung und Rüstungswirtschaft treffen Stadt und Häfen schwer, die Funktion bleibt strategisch wichtig."
      },
      {
        "decade": 1950,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "harbor"
        ],
        "text": "Der Wiederaufbau macht Duisburg zum zentralen Stahl- und Logistikstandort des Wirtschaftswunders."
      },
      {
        "decade": 1960,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "harbor"
        ],
        "text": "Hohe Stahlproduktion und der größte Binnenhafen sichern großes Ansehen und Einkommen."
      },
      {
        "decade": 1970,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "harbor",
          "university"
        ],
        "text": "Die Stahlkonjunktur schwächt sich ab; Duisburg bleibt wichtig, verliert aber an Sicherheit."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "harbor",
          "university"
        ],
        "text": "Stahlkrise und Arbeitsplatzabbau führen zu deutlichem Image- und Wohlstandsverlust."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "harbor",
          "university"
        ],
        "text": "Strukturprobleme prägen die Stadt, während der Hafen als Standortvorteil bleibt."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "harbor",
          "university"
        ],
        "text": "Hohe Arbeitslosigkeit und Stadtumbauprobleme drücken den Ruf trotz Logistikfunktion."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "harbor",
          "university",
          "culture"
        ],
        "text": "Der Hafen bleibt stark, doch soziale und finanzielle Probleme belasten das Ansehen weiter."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "steel",
          "harbor",
          "university",
          "culture"
        ],
        "text": "Duisburg sucht neue Rollen in Logistik und Transformation; der Status bleibt im Reviervergleich schwach bis mittel."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05119000",
    "name": "Oberhausen",
    "kind": "steel",
    "entries": [
      {
        "decade": 1930,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "armament"
        ],
        "text": "Die Stahlindustrie prägt Wohlstand und Wachstum, macht die Stadt aber abhängig von Großwerken."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "steel",
          "armament"
        ],
        "text": "Kriegsschäden und Rüstungsproduktion belasten die Stadt, die Industriefunktion bleibt zentral."
      },
      {
        "decade": 1950,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel"
        ],
        "text": "Stahlboom und Wiederaufbau bringen hohe Beschäftigung und steigendes Ansehen."
      },
      {
        "decade": 1960,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel"
        ],
        "text": "Die Stadt profitiert vom Montanwohlstand, wirkt aber stark industriell geprägt."
      },
      {
        "decade": 1970,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel"
        ],
        "text": "Beginnende Stahlkrisen zeigen die Risiken der Monostruktur."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel"
        ],
        "text": "Werksschließungen und Rationalisierung lassen Wohlstand und Ruf deutlich sinken."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Strukturwandel gelingt nur langsam; Altlasten prägen das Bild."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Stadt bleibt von Deindustrialisierung und sozialen Folgen betroffen."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Neue Nutzungen entstehen punktuell, das Gesamtansehen bleibt verhalten."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Der Wandel dauert an; im regionalen Vergleich ist der Status eher schwach."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05117000",
    "name": "Mülheim an der Ruhr",
    "kind": "steel-diversified",
    "entries": [
      {
        "decade": 1930,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "machines"
        ],
        "text": "Industrie und günstige Lage bringen soliden Wohlstand, ohne die Dominanz der größten Revierstädte."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "steel",
          "machines",
          "armament"
        ],
        "text": "Kriegsfolgen treffen auch diese Industriestadt, doch die Grundstruktur bleibt bestehen."
      },
      {
        "decade": 1950,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "machines"
        ],
        "text": "Wiederaufbau und Metallindustrie sichern Aufschwung und gutes Ansehen."
      },
      {
        "decade": 1960,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "machines"
        ],
        "text": "Stabile Industriearbeit sorgt für Wohlstand, die Abhängigkeit von Montan bleibt hoch."
      },
      {
        "decade": 1970,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "machines"
        ],
        "text": "Frühe Diversifizierung mildert erste Krisen des Reviers."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel"
        ],
        "text": "Strukturwandel belastet, aber die Stadt hält sich besser als monostrukturierte Orte."
      },
      {
        "decade": 1990,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Dienstleistung, Gewerbe und wohnnahe Lagen stabilisieren den Status."
      },
      {
        "decade": 2000,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "technology"
        ],
        "text": "Die Stadt gilt als vergleichsweise angepasst, mit gemischter Wirtschaftsstruktur."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "technology"
        ],
        "text": "Solide Lebensqualität und neue Gewerbe stärken das Ansehen."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "technology"
        ],
        "text": "Im Reviervergleich wirkt die Stadt stabil und eher resilient."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05512000",
    "name": "Bottrop",
    "kind": "mining",
    "entries": [
      {
        "decade": 1930,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Der Bergbau bringt Arbeit und Wachstum, prägt aber auch eine einseitige Wirtschaftsstruktur."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "armament"
        ],
        "text": "Kriegswirtschaft fordert Kohle, während Schäden und Zwangsarbeit die Zeit belasten."
      },
      {
        "decade": 1950,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Hohe Kohlenachfrage macht die Stadt zu einem wichtigen, wohlhabenden Bergbaustandort."
      },
      {
        "decade": 1960,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Die Zeche sichert Wohlstand, doch erste Kohlekrisen kündigen Probleme an."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Bergbauabbau und Rationalisierung schwächen Einkommen und Image."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Zechenkrisen führen zu deutlichem Statusverlust und hoher Unsicherheit."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Strukturwandel hinterlässt Brachen und Arbeitslosigkeit."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Ohne Montankern kämpft die Stadt um neue Identität und Wirtschaftskraft."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stadtumbau verbessert Teilräume, das Ansehen bleibt unter dem Revierdurchschnitt."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Die Bergbauzeit ist Vergangenheit; der Status ist stabil, aber vergleichsweise niedrig."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05113000",
    "name": "Essen",
    "kind": "ruhr-core",
    "entries": [
      {
        "decade": 1930,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel",
          "armament"
        ],
        "text": "Als Zentrum von Kohle, Stahl und Konzernmacht gehört Essen zu den reichsten und angesehensten Städten des Reviers."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "steel",
          "armament"
        ],
        "text": "Kriegswirtschaft und schwere Bombenschäden treffen die Industriestadt hart, doch die industrielle Bedeutung bleibt groß."
      },
      {
        "decade": 1950,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel"
        ],
        "text": "Im Wirtschaftswunder erlebt Essen einen erneuten Aufstieg als Verwaltungs- und Industriestandort des Ruhrgebiets."
      },
      {
        "decade": 1960,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel"
        ],
        "text": "Hohe Industrieproduktion sichert Wohlstand, aber der Montansektor zeigt erste Strukturprobleme."
      },
      {
        "decade": 1970,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel",
          "university"
        ],
        "text": "Konzernumbauten und Bergbaukrise mindern das alte Gewicht, während neue Institutionen entstehen."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "university"
        ],
        "text": "Der Strukturwandel bringt Arbeitsplatzverluste; Ansehen und Wirtschaftskraft sinken gegenüber dem Boom."
      },
      {
        "decade": 1990,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "university"
        ],
        "text": "Dienstleistungen, Messen und Kultur gewinnen an Bedeutung, doch die industrielle Basis schrumpft weiter."
      },
      {
        "decade": 2000,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "university",
          "culture",
          "technology"
        ],
        "text": "Essen profiliert sich als Dienstleistungs- und Kulturstandort, ohne die alte Montan-Dominanz zu ersetzen."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "university",
          "culture",
          "technology"
        ],
        "text": "Universität, Kultur und Konzernsitze stabilisieren den Ruf, aber soziale Unterschiede bleiben sichtbar."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "university",
          "culture",
          "technology"
        ],
        "text": "Essen steht für Wandel zur Wissens- und Gesundheitsregion, mit mittlerer, stabiler Bewertung im Reviervergleich."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05513000",
    "name": "Gelsenkirchen",
    "kind": "mining-steel",
    "entries": [
      {
        "decade": 1930,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel",
          "armament"
        ],
        "text": "Kohle und Stahl machen die Stadt zu einem Schwergewicht der Industrialisierung."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "steel",
          "armament"
        ],
        "text": "Kriegswichtige Produktion und Bombenschäden prägen Stadtbild und Gesellschaft."
      },
      {
        "decade": 1950,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel"
        ],
        "text": "Im Wirtschaftswunder steigt die Stadt dank Montanindustrie stark auf."
      },
      {
        "decade": 1960,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel"
        ],
        "text": "Hohe Beschäftigung bringt Wohlstand, zugleich wächst die Abhängigkeit von wenigen Konzernen."
      },
      {
        "decade": 1970,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel"
        ],
        "text": "Die Montankrise trifft Kohle und Stahl gleichzeitig und schwächt den Status."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel"
        ],
        "text": "Massenarbeitslosigkeit und Werksprobleme drücken Ansehen und Finanzkraft stark."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Stadt sucht neue Wege, bleibt aber von Altindustrien geprägt."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Soziale und wirtschaftliche Probleme halten den Ruf auf niedrigem Niveau."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "culture"
        ],
        "text": "Einzelne Kultur- und Bildungsprojekte helfen, die Grundprobleme bleiben."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "culture"
        ],
        "text": "Der Wandel schreitet voran, doch im Wohlstandsvergleich liegt die Stadt weiterhin hinten."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05916000",
    "name": "Herne",
    "kind": "mining",
    "entries": [
      {
        "decade": 1930,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Der Bergbau bringt Arbeit und Wachstum, prägt aber auch eine einseitige Wirtschaftsstruktur."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "armament"
        ],
        "text": "Kriegswirtschaft fordert Kohle, während Schäden und Zwangsarbeit die Zeit belasten."
      },
      {
        "decade": 1950,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Hohe Kohlenachfrage macht die Stadt zu einem wichtigen, wohlhabenden Bergbaustandort."
      },
      {
        "decade": 1960,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Die Zeche sichert Wohlstand, doch erste Kohlekrisen kündigen Probleme an."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Bergbauabbau und Rationalisierung schwächen Einkommen und Image."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Zechenkrisen führen zu deutlichem Statusverlust und hoher Unsicherheit."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Strukturwandel hinterlässt Brachen und Arbeitslosigkeit."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Ohne Montankern kämpft die Stadt um neue Identität und Wirtschaftskraft."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stadtumbau verbessert Teilräume, das Ansehen bleibt unter dem Revierdurchschnitt."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Die Bergbauzeit ist Vergangenheit; der Status ist stabil, aber vergleichsweise niedrig."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05911000",
    "name": "Bochum",
    "kind": "mining-auto",
    "entries": [
      {
        "decade": 1930,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "armament"
        ],
        "text": "Bergbau und Industrie sorgen für Wachstum und einen guten Ruf als Arbeitsstadt."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "armament"
        ],
        "text": "Kriegsproduktion und Zerstörung belasten die Stadt trotz strategischer Bedeutung."
      },
      {
        "decade": 1950,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Kohleboom und Wiederaufbau bringen starken Aufstieg und breite Beschäftigung."
      },
      {
        "decade": 1960,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Industrie und Montan sichern Wohlstand, doch die Kohlekrise beginnt."
      },
      {
        "decade": 1970,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines",
          "university"
        ],
        "text": "Der Abbau des Bergbaus wird zum Einschnitt, neue Industrieansiedlungen werden wichtig."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "machines",
          "university"
        ],
        "text": "Der Opel-Standort mildert den Montanabbau, trotzdem sinkt der Status."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "machines",
          "university"
        ],
        "text": "Strukturwandel ist schwierig, aber Industrie und Hochschule geben Perspektiven."
      },
      {
        "decade": 2000,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "machines",
          "university",
          "technology"
        ],
        "text": "Bildung, Technologie und Automobilwirtschaft stabilisieren die Stadt."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "machines",
          "university",
          "technology"
        ],
        "text": "Die Stadt gilt als aktiver Transformationsstandort mit mittlerem Ansehen."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "machines",
          "university",
          "technology"
        ],
        "text": "Wissens- und Industrietransformation prägen das Bild, mit solider Mittelposition."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05914000",
    "name": "Hagen",
    "kind": "hagen",
    "entries": [
      {
        "decade": 1930,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel",
          "machines",
          "armament"
        ],
        "text": "Hagen ist eine bedeutende Metall- und Industriestadt mit starkem bürgerlich-wirtschaftlichem Profil."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "steel",
          "machines"
        ],
        "text": "Kriegszerstörung trifft die Industriestadt stark und unterbricht die wirtschaftliche Entwicklung."
      },
      {
        "decade": 1950,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel",
          "machines"
        ],
        "text": "Im Wiederaufbau gewinnt Hagen als Metallstandort wieder an Wohlstand und Ansehen."
      },
      {
        "decade": 1960,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel",
          "machines"
        ],
        "text": "Metallverarbeitung und Fernuni-Planungsvorläufer prägen eine solide Phase, doch die Basis bleibt eng."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel",
          "machines"
        ],
        "text": "Die Metallkrise setzt früher als in vielen Ruhrstädten ein; Hagens Abstieg beginnt deutlich."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "machines",
          "university"
        ],
        "text": "Deindustrialisierung, Arbeitsplatzverluste und Haushaltsprobleme lassen Status und Ruf stark fallen."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "machines",
          "university"
        ],
        "text": "Trotz FernUniversität bleibt Hagen von Struktur- und Finanzschwäche geprägt."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "machines",
          "university"
        ],
        "text": "Hagen gilt als Beispiel für anhaltenden industriellen Abstieg im südöstlichen Revier."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "machines",
          "university"
        ],
        "text": "Soziale und wirtschaftliche Belastungen bleiben hoch, Erholung gelingt nur begrenzt."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "machines",
          "university"
        ],
        "text": "Hagen ist weiterhin ein Symbol für strukturellen Abstieg und schwierige Konsolidierung im Revier."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05913000",
    "name": "Dortmund",
    "kind": "dortmund",
    "entries": [
      {
        "decade": 1930,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel",
          "armament"
        ],
        "text": "Dortmund ist eine mächtige Stahl- und Bierstadt mit hoher wirtschaftlicher und industrieller Bedeutung."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "steel",
          "armament"
        ],
        "text": "Als Rüstungs- und Industriestandort wird Dortmund im Krieg stark zerstört und verliert vorübergehend an Stabilität."
      },
      {
        "decade": 1950,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel",
          "machines"
        ],
        "text": "Der Wiederaufbau und die Montankonjunktur bringen Dortmund erneut großen Wohlstand und Wachstum."
      },
      {
        "decade": 1960,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel",
          "machines"
        ],
        "text": "Stahl, Kohle und Brauereien prägen ein wohlhabendes Stadtbild, erste Krisenzeichen werden sichtbar."
      },
      {
        "decade": 1970,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel",
          "machines",
          "university"
        ],
        "text": "Der Niedergang der Schwerindustrie beginnt das Ansehen und die Finanzkraft spürbar zu drücken."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel",
          "machines",
          "university"
        ],
        "text": "Hohe Arbeitslosigkeit durch Stahlkrise belastet Dortmund deutlich; der Status fällt gegenüber den Boomjahren."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "university"
        ],
        "text": "Mit Technologiepark, Kultur und neuem Stadtmarketing setzt ein mühsamer Imagewandel ein."
      },
      {
        "decade": 2000,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "university",
          "culture",
          "technology"
        ],
        "text": "Dortmund etabliert sich als Wissenschafts- und Dienstleistungsstandort, bleibt aber sozial geteilt."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "university",
          "culture",
          "technology"
        ],
        "text": "Bildung, Logistik und Kultur stärken den Ruf; die frühere Industriedominanz ist Geschichte."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "university",
          "culture",
          "technology"
        ],
        "text": "Dortmund gilt als Beispiel für Strukturwandel mit solider, aber nicht mehr dominanter Stellung."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05915000",
    "name": "Hamm",
    "kind": "rail-logistics",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Hamm ist als Eisenbahn- und Verwaltungsstandort wichtig, aber nicht so wohlhabend wie Montanmetropolen."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "armament",
          "trade"
        ],
        "text": "Als Verkehrsknoten wird Hamm im Krieg schwer getroffen, bleibt aber funktional bedeutsam."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wiederaufbau und Logistikfunktionen stabilisieren die Stadt."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Bahn, Verwaltung und regionale Dienste sichern mittleren Wohlstand."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Ohne großen Montankern verläuft die Entwicklung stabiler, aber wenig spektakulär."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Strukturwandel im Umland wirkt indirekt; Hamm bleibt Verwaltungs- und Dienstleistungsort."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Stadt hat mit Wirtschaftsumbau zu kämpfen, bleibt jedoch regionaler Knoten."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Dienstleistungen und Landesgartenschau-Impulse verbessern das Image leicht."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Hamm positioniert sich als Logistik- und Verwaltungsstandort mit stabiler Mittellage."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Logistik, Energie und Verwaltung geben Hamm eine moderate, stabile Rolle im östlichen Revier."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05170004",
    "name": "Alpen",
    "kind": "rural",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Ländlich geprägt, geringe Industriedichte und wenig überregionale Sichtbarkeit."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Der Krieg belastet die Gemeinde, strukturell bleibt sie agrarisch-kleingewerblich."
      },
      {
        "decade": 1950,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Langsames Wachstum, aber kein großer industrieller Aufstieg."
      },
      {
        "decade": 1960,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Die Nähe zum Revier bringt Arbeitspendler, der Ort selbst bleibt bescheiden."
      },
      {
        "decade": 1970,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnortfunktion nimmt zu, wirtschaftliche Eigenständigkeit bleibt begrenzt."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabile Wohnlage, aber wenig Dynamik im Strukturwandel."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort profiliert sich als Wohn- und Naherholungsraum."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Ruhige Entwicklung ohne große Krisen, aber auch ohne starke Aufwertung."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnqualität und Naturraum werten den Ort leicht auf."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Im Vergleich zum Revier wirkt der Ort stabil und lebensnah, aber nicht wirtschaftlich dominant."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05170008",
    "name": "Dinslaken",
    "kind": "small-industry",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Kleine Metall- und Gewerbebetriebe prägen einen soliden lokalen Wohlstand."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "machines",
          "armament"
        ],
        "text": "Kriegswirtschaft und Schäden treffen die Betriebe, die Grundstruktur bleibt bestehen."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Nachkriegsproduktion bringt Aufschwung für lokale Industrie."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Gewerbe und Zulieferindustrie sorgen für stabile Beschäftigung."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Erste Konkurrenz- und Strukturprobleme werden sichtbar."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Industrieller Wandel führt zu Stellenabbau und Unsicherheit."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde passt sich langsam an neue Gewerbestrukturen an."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnfunktion und kleinere Betriebe dominieren das Bild."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabilisierung auf niedrig bis mittlerem Niveau."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort ist wirtschaftlich kleinräumig geprägt und im Reviervergleich unauffällig."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05170012",
    "name": "Hamminkeln",
    "kind": "rural",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Ländlich geprägt, geringe Industriedichte und wenig überregionale Sichtbarkeit."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Der Krieg belastet die Gemeinde, strukturell bleibt sie agrarisch-kleingewerblich."
      },
      {
        "decade": 1950,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Langsames Wachstum, aber kein großer industrieller Aufstieg."
      },
      {
        "decade": 1960,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Die Nähe zum Revier bringt Arbeitspendler, der Ort selbst bleibt bescheiden."
      },
      {
        "decade": 1970,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnortfunktion nimmt zu, wirtschaftliche Eigenständigkeit bleibt begrenzt."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabile Wohnlage, aber wenig Dynamik im Strukturwandel."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort profiliert sich als Wohn- und Naherholungsraum."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Ruhige Entwicklung ohne große Krisen, aber auch ohne starke Aufwertung."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnqualität und Naturraum werten den Ort leicht auf."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Im Vergleich zum Revier wirkt der Ort stabil und lebensnah, aber nicht wirtschaftlich dominant."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05170016",
    "name": "Hünxe",
    "kind": "rural",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Ländlich geprägt, geringe Industriedichte und wenig überregionale Sichtbarkeit."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Der Krieg belastet die Gemeinde, strukturell bleibt sie agrarisch-kleingewerblich."
      },
      {
        "decade": 1950,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Langsames Wachstum, aber kein großer industrieller Aufstieg."
      },
      {
        "decade": 1960,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Die Nähe zum Revier bringt Arbeitspendler, der Ort selbst bleibt bescheiden."
      },
      {
        "decade": 1970,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnortfunktion nimmt zu, wirtschaftliche Eigenständigkeit bleibt begrenzt."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabile Wohnlage, aber wenig Dynamik im Strukturwandel."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort profiliert sich als Wohn- und Naherholungsraum."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Ruhige Entwicklung ohne große Krisen, aber auch ohne starke Aufwertung."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnqualität und Naturraum werten den Ort leicht auf."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Im Vergleich zum Revier wirkt der Ort stabil und lebensnah, aber nicht wirtschaftlich dominant."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05170020",
    "name": "Kamp-Lintfort",
    "kind": "mining-late",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "agriculture"
        ],
        "text": "Vor dem großen Bergbau ist der Ort ländlich geprägt und im Reviervergleich wenig bedeutend."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "armament"
        ],
        "text": "Krieg wirkt auch hier belastend, industrielle Entwicklung bleibt begrenzt."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Neue Zechen und Siedlungen bringen Wachstum und steigenden Status."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Der Bergbau macht den Ort zu einem wichtigen, jungen Industriestandort."
      },
      {
        "decade": 1970,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Hohe Förderung bringt Wohlstand, aber auch starke Monostruktur."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Frühe Kohlekrisen treffen den jungen Bergbaustandort hart."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Nach Zechenschließungen entsteht ein starker Anpassungsdruck."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohn- und Gewerbegebiete ersetzen Teile der Montanstruktur."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort wirkt stabilisiert, aber ohne frühere Wachstumsdynamik."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde ist überwiegend Wohn- und Gewerbestandort mit mittlerer bis geringer Strahlkraft."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05170024",
    "name": "Moers",
    "kind": "mining-small",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Bergbau und kleine Industrie prägen einen eher bescheidenen, aber stabilen Ort."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "armament"
        ],
        "text": "Krieg und Rüstungsdruck belasten den Alltag, große Zerstörungen sind regional unterschiedlich."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Die Montankonjunktur bringt Beschäftigung und lokalen Aufstieg."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Zechen sichern Einkommen, die Abhängigkeit vom Bergbau ist hoch."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Erste Schließungen treffen die Gemeinde spürbar."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Mit dem Bergbau geht ein wichtiger Teil der lokalen Identität verloren."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Strukturwandel verläuft schleppend, viele Orte werden Wohnstandorte."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde stabilisiert sich, bleibt aber wirtschaftlich wenig sichtbar."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnfunktion und Naherholung prägen das Bild stärker als Industrie."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort ist eher ruhig und residential geprägt, mit begrenzter überregionaler Strahlkraft."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05170028",
    "name": "Neukirchen-Vluyn",
    "kind": "mining-small",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Bergbau und kleine Industrie prägen einen eher bescheidenen, aber stabilen Ort."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "armament"
        ],
        "text": "Krieg und Rüstungsdruck belasten den Alltag, große Zerstörungen sind regional unterschiedlich."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Die Montankonjunktur bringt Beschäftigung und lokalen Aufstieg."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Zechen sichern Einkommen, die Abhängigkeit vom Bergbau ist hoch."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Erste Schließungen treffen die Gemeinde spürbar."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Mit dem Bergbau geht ein wichtiger Teil der lokalen Identität verloren."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Strukturwandel verläuft schleppend, viele Orte werden Wohnstandorte."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde stabilisiert sich, bleibt aber wirtschaftlich wenig sichtbar."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnfunktion und Naherholung prägen das Bild stärker als Industrie."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort ist eher ruhig und residential geprägt, mit begrenzter überregionaler Strahlkraft."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05170032",
    "name": "Rheinberg",
    "kind": "rural-industry",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Landwirtschaft und einzelne Gewerbe bestimmen die lokale Wirtschaft."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Kriegsfolgen treffen den Ort, ohne dass große Industriezentren entstehen."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Nähe zum Revier bringt Beschäftigung und moderaten Aufstieg."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Kleine Industrie und Pendler sichern mittleren Wohlstand."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Industrienahe Entwicklung stabilisiert den Ort."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Strukturwandel schwächt kleinere Betriebe."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort sucht neue Gewerbe- und Wohnfunktionen."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabile Wohnlage, begrenzte wirtschaftliche Sichtbarkeit."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Leichte Verbesserung durch Gewerbegebiete und Wohnqualität."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Kleine Gemeinde mit solider, aber unspektakulärer Entwicklung."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05170036",
    "name": "Schermbeck",
    "kind": "rural",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Ländlich geprägt, geringe Industriedichte und wenig überregionale Sichtbarkeit."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Der Krieg belastet die Gemeinde, strukturell bleibt sie agrarisch-kleingewerblich."
      },
      {
        "decade": 1950,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Langsames Wachstum, aber kein großer industrieller Aufstieg."
      },
      {
        "decade": 1960,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Die Nähe zum Revier bringt Arbeitspendler, der Ort selbst bleibt bescheiden."
      },
      {
        "decade": 1970,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnortfunktion nimmt zu, wirtschaftliche Eigenständigkeit bleibt begrenzt."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabile Wohnlage, aber wenig Dynamik im Strukturwandel."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort profiliert sich als Wohn- und Naherholungsraum."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Ruhige Entwicklung ohne große Krisen, aber auch ohne starke Aufwertung."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnqualität und Naturraum werten den Ort leicht auf."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Im Vergleich zum Revier wirkt der Ort stabil und lebensnah, aber nicht wirtschaftlich dominant."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05170040",
    "name": "Sonsbeck",
    "kind": "rural",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Ländlich geprägt, geringe Industriedichte und wenig überregionale Sichtbarkeit."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Der Krieg belastet die Gemeinde, strukturell bleibt sie agrarisch-kleingewerblich."
      },
      {
        "decade": 1950,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Langsames Wachstum, aber kein großer industrieller Aufstieg."
      },
      {
        "decade": 1960,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Die Nähe zum Revier bringt Arbeitspendler, der Ort selbst bleibt bescheiden."
      },
      {
        "decade": 1970,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnortfunktion nimmt zu, wirtschaftliche Eigenständigkeit bleibt begrenzt."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabile Wohnlage, aber wenig Dynamik im Strukturwandel."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort profiliert sich als Wohn- und Naherholungsraum."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Ruhige Entwicklung ohne große Krisen, aber auch ohne starke Aufwertung."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnqualität und Naturraum werten den Ort leicht auf."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Im Vergleich zum Revier wirkt der Ort stabil und lebensnah, aber nicht wirtschaftlich dominant."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05170044",
    "name": "Voerde (Niederrhein)",
    "kind": "small-industry",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Kleine Metall- und Gewerbebetriebe prägen einen soliden lokalen Wohlstand."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "machines",
          "armament"
        ],
        "text": "Kriegswirtschaft und Schäden treffen die Betriebe, die Grundstruktur bleibt bestehen."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Nachkriegsproduktion bringt Aufschwung für lokale Industrie."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Gewerbe und Zulieferindustrie sorgen für stabile Beschäftigung."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Erste Konkurrenz- und Strukturprobleme werden sichtbar."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Industrieller Wandel führt zu Stellenabbau und Unsicherheit."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde passt sich langsam an neue Gewerbestrukturen an."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnfunktion und kleinere Betriebe dominieren das Bild."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabilisierung auf niedrig bis mittlerem Niveau."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort ist wirtschaftlich kleinräumig geprägt und im Reviervergleich unauffällig."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05170048",
    "name": "Wesel",
    "kind": "small-center",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Der Ort hat lokale Bedeutung, bleibt aber im Reviervergleich wirtschaftlich klein."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Kriegsjahre bringen Einschränkungen; die lokale Struktur bleibt überschaubar."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Wachstum im Umland des Reviers verbessert Beschäftigung und Ansehen."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Stabile lokale Wirtschaft sorgt für mittleren Wohlstand."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort profitiert zunächst von der Nähe zu Industriezentren."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Regionale Montankrisen wirken sich auch auf kleinere Zentren aus."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wandel zur Wohn- und Dienstleistungsfunktion prägt die Entwicklung."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Lokale Zentren stabilisieren sich durch Handel und Nahversorgung."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Lebensqualität ist solide, die überregionale Bedeutung begrenzt."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Als Wohn- und Mittelort bleibt die Gemeinde stabil, aber ohne große Strahlkraft."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05170052",
    "name": "Xanten",
    "kind": "rural-tourism",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Ländlich-peripherer Ort mit geringer industrieller Bedeutung."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Kriegszeit belastet die Gemeinde; die Struktur bleibt kleinräumig."
      },
      {
        "decade": 1950,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Nur langsamer Aufschwung, wenig Anschluss an Montanboom."
      },
      {
        "decade": 1960,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Wohn- und Ausflugsfunktion wachsen, die Wirtschaft bleibt begrenzt."
      },
      {
        "decade": 1970,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Naherholung und Wohnlage gewinnen an Bedeutung."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabile, aber wenig dynamische Entwicklung."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "culture"
        ],
        "text": "Freizeit- und Naturraum werden wichtiger Standortfaktor."
      },
      {
        "decade": 2000,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "culture"
        ],
        "text": "Tourismus- und Wohnprofil verbessern das Ansehen leicht."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "culture"
        ],
        "text": "Der Ort profitiert von Lebensqualität und Erholungsfunktion."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "culture"
        ],
        "text": "Gute Wohn- und Naherholungslage bringt eine stabile, leicht positive Bewertung."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05954004",
    "name": "Breckerfeld",
    "kind": "rural",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Ländlich geprägt, geringe Industriedichte und wenig überregionale Sichtbarkeit."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Der Krieg belastet die Gemeinde, strukturell bleibt sie agrarisch-kleingewerblich."
      },
      {
        "decade": 1950,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Langsames Wachstum, aber kein großer industrieller Aufstieg."
      },
      {
        "decade": 1960,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Die Nähe zum Revier bringt Arbeitspendler, der Ort selbst bleibt bescheiden."
      },
      {
        "decade": 1970,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnortfunktion nimmt zu, wirtschaftliche Eigenständigkeit bleibt begrenzt."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabile Wohnlage, aber wenig Dynamik im Strukturwandel."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort profiliert sich als Wohn- und Naherholungsraum."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Ruhige Entwicklung ohne große Krisen, aber auch ohne starke Aufwertung."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnqualität und Naturraum werten den Ort leicht auf."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Im Vergleich zum Revier wirkt der Ort stabil und lebensnah, aber nicht wirtschaftlich dominant."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05954008",
    "name": "Ennepetal",
    "kind": "small-industry",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Kleine Metall- und Gewerbebetriebe prägen einen soliden lokalen Wohlstand."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "machines",
          "armament"
        ],
        "text": "Kriegswirtschaft und Schäden treffen die Betriebe, die Grundstruktur bleibt bestehen."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Nachkriegsproduktion bringt Aufschwung für lokale Industrie."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Gewerbe und Zulieferindustrie sorgen für stabile Beschäftigung."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Erste Konkurrenz- und Strukturprobleme werden sichtbar."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "machines",
          "trade"
        ],
        "text": "Der Bergbau verliert an Bedeutung, während Metallverarbeitung, Maschinenbau und Zulieferbetriebe wichtige Arbeitgeber bleiben."
      },
      {
        "decade": 1990,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "machines",
          "trade"
        ],
        "text": "Der Wandel weg von der Kohle trifft Ennepetal weniger einseitig: Ein vielfältiger industrieller Mittelstand bleibt prägend."
      },
      {
        "decade": 2000,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "machines",
          "trade"
        ],
        "text": "Metall-, Maschinenbau- und Automobilzulieferbetriebe geben dem Standort weiterhin wirtschaftliches Gewicht."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "machines",
          "trade"
        ],
        "text": "Ein breiter Branchenmix aus traditionsreicher Industrie und Dienstleistungen trägt Ennepetals Bedeutung über die Wohnfunktion hinaus."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "machines",
          "trade"
        ],
        "text": "Große Arbeitgeber wie ALANOD, ABC, Bilstein, Bharat Forge, dormakaba, Ferdinand Bilstein und Siegfried Jacob Metallwerke stehen für einen breiten Industrie- und Zuliefermix. Status 3 bleibt eine redaktionelle Revier-Einordnung, kein amtlicher Wirtschaftsindex."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "Ennepe-Ruhr-Kreis, Stadtporträt Ennepetal: traditionsreiche Unternehmen und vielfältiger Branchenmix (enkreis.de), abgerufen 2027.",
      "IT.NRW, Kommunalprofil Ennepetal (statistik.nrw/sites/default/files/municipalprofiles/l05954008.pdf).",
      "Wikipedia, Ennepetal, Abschnitt Unternehmen (u. a. Unternehmenssitze und Jahresumsatzangaben mit Verweisen auf Bundesanzeiger), abgerufen 2027.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05954012",
    "name": "Gevelsberg",
    "kind": "small-industry",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Kleine Metall- und Gewerbebetriebe prägen einen soliden lokalen Wohlstand."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "machines",
          "armament"
        ],
        "text": "Kriegswirtschaft und Schäden treffen die Betriebe, die Grundstruktur bleibt bestehen."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Nachkriegsproduktion bringt Aufschwung für lokale Industrie."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Gewerbe und Zulieferindustrie sorgen für stabile Beschäftigung."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Erste Konkurrenz- und Strukturprobleme werden sichtbar."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Industrieller Wandel führt zu Stellenabbau und Unsicherheit."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde passt sich langsam an neue Gewerbestrukturen an."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnfunktion und kleinere Betriebe dominieren das Bild."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabilisierung auf niedrig bis mittlerem Niveau."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort ist wirtschaftlich kleinräumig geprägt und im Reviervergleich unauffällig."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05954016",
    "name": "Hattingen",
    "kind": "small-industry",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Kleine Metall- und Gewerbebetriebe prägen einen soliden lokalen Wohlstand."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "machines",
          "armament"
        ],
        "text": "Kriegswirtschaft und Schäden treffen die Betriebe, die Grundstruktur bleibt bestehen."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Nachkriegsproduktion bringt Aufschwung für lokale Industrie."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Gewerbe und Zulieferindustrie sorgen für stabile Beschäftigung."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Erste Konkurrenz- und Strukturprobleme werden sichtbar."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Industrieller Wandel führt zu Stellenabbau und Unsicherheit."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde passt sich langsam an neue Gewerbestrukturen an."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnfunktion und kleinere Betriebe dominieren das Bild."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabilisierung auf niedrig bis mittlerem Niveau."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort ist wirtschaftlich kleinräumig geprägt und im Reviervergleich unauffällig."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05954020",
    "name": "Herdecke",
    "kind": "small-center",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Der Ort hat lokale Bedeutung, bleibt aber im Reviervergleich wirtschaftlich klein."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Kriegsjahre bringen Einschränkungen; die lokale Struktur bleibt überschaubar."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Wachstum im Umland des Reviers verbessert Beschäftigung und Ansehen."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Stabile lokale Wirtschaft sorgt für mittleren Wohlstand."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort profitiert zunächst von der Nähe zu Industriezentren."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Regionale Montankrisen wirken sich auch auf kleinere Zentren aus."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wandel zur Wohn- und Dienstleistungsfunktion prägt die Entwicklung."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Lokale Zentren stabilisieren sich durch Handel und Nahversorgung."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Lebensqualität ist solide, die überregionale Bedeutung begrenzt."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Als Wohn- und Mittelort bleibt die Gemeinde stabil, aber ohne große Strahlkraft."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05954024",
    "name": "Schwelm",
    "kind": "small-industry",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Kleine Metall- und Gewerbebetriebe prägen einen soliden lokalen Wohlstand."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "machines",
          "armament"
        ],
        "text": "Kriegswirtschaft und Schäden treffen die Betriebe, die Grundstruktur bleibt bestehen."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Nachkriegsproduktion bringt Aufschwung für lokale Industrie."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Gewerbe und Zulieferindustrie sorgen für stabile Beschäftigung."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Erste Konkurrenz- und Strukturprobleme werden sichtbar."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Industrieller Wandel führt zu Stellenabbau und Unsicherheit."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde passt sich langsam an neue Gewerbestrukturen an."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnfunktion und kleinere Betriebe dominieren das Bild."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabilisierung auf niedrig bis mittlerem Niveau."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort ist wirtschaftlich kleinräumig geprägt und im Reviervergleich unauffällig."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05954028",
    "name": "Sprockhövel",
    "kind": "mining-small",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Bergbau und kleine Industrie prägen einen eher bescheidenen, aber stabilen Ort."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "armament"
        ],
        "text": "Krieg und Rüstungsdruck belasten den Alltag, große Zerstörungen sind regional unterschiedlich."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Die Montankonjunktur bringt Beschäftigung und lokalen Aufstieg."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Zechen sichern Einkommen, die Abhängigkeit vom Bergbau ist hoch."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Erste Schließungen treffen die Gemeinde spürbar."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Mit dem Bergbau geht ein wichtiger Teil der lokalen Identität verloren."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Strukturwandel verläuft schleppend, viele Orte werden Wohnstandorte."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde stabilisiert sich, bleibt aber wirtschaftlich wenig sichtbar."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnfunktion und Naherholung prägen das Bild stärker als Industrie."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort ist eher ruhig und residential geprägt, mit begrenzter überregionaler Strahlkraft."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05954032",
    "name": "Wetter (Ruhr)",
    "kind": "small-industry",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Kleine Metall- und Gewerbebetriebe prägen einen soliden lokalen Wohlstand."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "machines",
          "armament"
        ],
        "text": "Kriegswirtschaft und Schäden treffen die Betriebe, die Grundstruktur bleibt bestehen."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Nachkriegsproduktion bringt Aufschwung für lokale Industrie."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Gewerbe und Zulieferindustrie sorgen für stabile Beschäftigung."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Erste Konkurrenz- und Strukturprobleme werden sichtbar."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Industrieller Wandel führt zu Stellenabbau und Unsicherheit."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde passt sich langsam an neue Gewerbestrukturen an."
      },
      {
        "decade": 2000,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnfunktion und kleinere Gewerbe- und Dienstleistungsbetriebe stabilisieren das lokale Wirtschaftsbild."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabilisierung auf einem mittleren Niveau, getragen von kleinem Gewerbe und Wohnqualität."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wetter profitiert von Gewerbe, Wohnlage und guten Verbindungen; die wirtschaftliche Einordnung ist im Reviervergleich eher stabil als unauffällig."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05954036",
    "name": "Witten",
    "kind": "steel-edu",
    "entries": [
      {
        "decade": 1930,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel"
        ],
        "text": "Stahl und Metallindustrie geben Witten ein solides industrielles Ansehen."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "steel",
          "armament"
        ],
        "text": "Kriegsfolgen und Rüstungsbezug belasten die Stadt, die Industrie bleibt prägend."
      },
      {
        "decade": 1950,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel"
        ],
        "text": "Nachkriegsproduktion stärkt die wirtschaftliche Lage deutlich."
      },
      {
        "decade": 1960,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel"
        ],
        "text": "Metallindustrie sorgt für Wohlstand, aber die Montanbindung bleibt sichtbar."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel"
        ],
        "text": "Strukturprobleme der Industrie setzen ein, erste Neuorientierung wird nötig."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel"
        ],
        "text": "Die Krise kostet Arbeitsplätze, doch die Stadt bleibt funktionsfähig."
      },
      {
        "decade": 1990,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "university"
        ],
        "text": "Dienstleistung und Bildung gewinnen langsam Gewicht."
      },
      {
        "decade": 2000,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "university",
          "technology"
        ],
        "text": "Die Universitätsgründung stärkt den Ruf als Bildungsstandort."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "university",
          "technology"
        ],
        "text": "Witten wirkt als kleiner, vergleichsweise stabiler Bildungs- und Wohnstandort."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "university",
          "technology"
        ],
        "text": "Witten steht für moderate, bildungsnahe Transformation statt großer Industriekonjunktur."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05562004",
    "name": "Castrop-Rauxel",
    "kind": "mining",
    "entries": [
      {
        "decade": 1930,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Der Bergbau bringt Arbeit und Wachstum, prägt aber auch eine einseitige Wirtschaftsstruktur."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "armament"
        ],
        "text": "Kriegswirtschaft fordert Kohle, während Schäden und Zwangsarbeit die Zeit belasten."
      },
      {
        "decade": 1950,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Hohe Kohlenachfrage macht die Stadt zu einem wichtigen, wohlhabenden Bergbaustandort."
      },
      {
        "decade": 1960,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Die Zeche sichert Wohlstand, doch erste Kohlekrisen kündigen Probleme an."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Bergbauabbau und Rationalisierung schwächen Einkommen und Image."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Zechenkrisen führen zu deutlichem Statusverlust und hoher Unsicherheit."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Strukturwandel hinterlässt Brachen und Arbeitslosigkeit."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Ohne Montankern kämpft die Stadt um neue Identität und Wirtschaftskraft."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stadtumbau verbessert Teilräume, das Ansehen bleibt unter dem Revierdurchschnitt."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Die Bergbauzeit ist Vergangenheit; der Status ist stabil, aber vergleichsweise niedrig."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05562008",
    "name": "Datteln",
    "kind": "canal",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "harbor"
        ],
        "text": "Landwirtschaft und Kanalnähe prägen den Ort, ohne große Industriebedeutung."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "harbor",
          "armament"
        ],
        "text": "Krieg und Infrastrukturbelastung treffen den Raum, große Industrie fehlt."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "harbor"
        ],
        "text": "Kanal- und Energiefunktionen bringen moderate Entwicklung."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "harbor"
        ],
        "text": "Infrastruktur und Nähe zu Industriezentren sichern begrenzten Wohlstand."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "harbor"
        ],
        "text": "Der Ort bleibt funktional, aber wenig wohlhabend im Vergleich."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "harbor"
        ],
        "text": "Strukturwandel im Umfeld sorgt für Stagnation."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "harbor"
        ],
        "text": "Wohnen und lokale Gewerbe werden wichtiger."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "harbor"
        ],
        "text": "Der Ort bleibt eher ruhig und funktional geprägt."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "harbor"
        ],
        "text": "Leichte Stabilisierung durch Wohnlage und Naherholung."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "harbor"
        ],
        "text": "Im Reviervergleich ist der Status klein und stabil."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05562012",
    "name": "Dorsten",
    "kind": "small-center",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Der Ort hat lokale Bedeutung, bleibt aber im Reviervergleich wirtschaftlich klein."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Kriegsjahre bringen Einschränkungen; die lokale Struktur bleibt überschaubar."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Wachstum im Umland des Reviers verbessert Beschäftigung und Ansehen."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Stabile lokale Wirtschaft sorgt für mittleren Wohlstand."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort profitiert zunächst von der Nähe zu Industriezentren."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Regionale Montankrisen wirken sich auch auf kleinere Zentren aus."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wandel zur Wohn- und Dienstleistungsfunktion prägt die Entwicklung."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Lokale Zentren stabilisieren sich durch Handel und Nahversorgung."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Lebensqualität ist solide, die überregionale Bedeutung begrenzt."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Als Wohn- und Mittelort bleibt die Gemeinde stabil, aber ohne große Strahlkraft."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05562014",
    "name": "Gladbeck",
    "kind": "mining",
    "entries": [
      {
        "decade": 1930,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Der Bergbau bringt Arbeit und Wachstum, prägt aber auch eine einseitige Wirtschaftsstruktur."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "armament"
        ],
        "text": "Kriegswirtschaft fordert Kohle, während Schäden und Zwangsarbeit die Zeit belasten."
      },
      {
        "decade": 1950,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Hohe Kohlenachfrage macht die Stadt zu einem wichtigen, wohlhabenden Bergbaustandort."
      },
      {
        "decade": 1960,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Die Zeche sichert Wohlstand, doch erste Kohlekrisen kündigen Probleme an."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Bergbauabbau und Rationalisierung schwächen Einkommen und Image."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Zechenkrisen führen zu deutlichem Statusverlust und hoher Unsicherheit."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Strukturwandel hinterlässt Brachen und Arbeitslosigkeit."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Ohne Montankern kämpft die Stadt um neue Identität und Wirtschaftskraft."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stadtumbau verbessert Teilräume, das Ansehen bleibt unter dem Revierdurchschnitt."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Die Bergbauzeit ist Vergangenheit; der Status ist stabil, aber vergleichsweise niedrig."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05562016",
    "name": "Haltern am See",
    "kind": "rural-tourism",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Ländlich-peripherer Ort mit geringer industrieller Bedeutung."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Kriegszeit belastet die Gemeinde; die Struktur bleibt kleinräumig."
      },
      {
        "decade": 1950,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Nur langsamer Aufschwung, wenig Anschluss an Montanboom."
      },
      {
        "decade": 1960,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Wohn- und Ausflugsfunktion wachsen, die Wirtschaft bleibt begrenzt."
      },
      {
        "decade": 1970,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Naherholung und Wohnlage gewinnen an Bedeutung."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabile, aber wenig dynamische Entwicklung."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "culture"
        ],
        "text": "Freizeit- und Naturraum werden wichtiger Standortfaktor."
      },
      {
        "decade": 2000,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "culture"
        ],
        "text": "Tourismus- und Wohnprofil verbessern das Ansehen leicht."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "culture"
        ],
        "text": "Der Ort profitiert von Lebensqualität und Erholungsfunktion."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "culture"
        ],
        "text": "Gute Wohn- und Naherholungslage bringt eine stabile, leicht positive Bewertung."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05562020",
    "name": "Herten",
    "kind": "mining",
    "entries": [
      {
        "decade": 1930,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Der Bergbau bringt Arbeit und Wachstum, prägt aber auch eine einseitige Wirtschaftsstruktur."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "armament"
        ],
        "text": "Kriegswirtschaft fordert Kohle, während Schäden und Zwangsarbeit die Zeit belasten."
      },
      {
        "decade": 1950,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Hohe Kohlenachfrage macht die Stadt zu einem wichtigen, wohlhabenden Bergbaustandort."
      },
      {
        "decade": 1960,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Die Zeche sichert Wohlstand, doch erste Kohlekrisen kündigen Probleme an."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Bergbauabbau und Rationalisierung schwächen Einkommen und Image."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Zechenkrisen führen zu deutlichem Statusverlust und hoher Unsicherheit."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Strukturwandel hinterlässt Brachen und Arbeitslosigkeit."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Ohne Montankern kämpft die Stadt um neue Identität und Wirtschaftskraft."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stadtumbau verbessert Teilräume, das Ansehen bleibt unter dem Revierdurchschnitt."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Die Bergbauzeit ist Vergangenheit; der Status ist stabil, aber vergleichsweise niedrig."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05562024",
    "name": "Marl",
    "kind": "chemistry",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Das Gebiet ist noch eher ländlich-kleinstädtisch und industriell wenig dominant."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Krieg und Zwangsarbeit prägen auch diesen Raum; die spätere Chemieindustrie entsteht noch nicht als Friedensprofil."
      },
      {
        "decade": 1950,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "chemistry"
        ],
        "text": "Mit dem Chemiepark-Aufbau beginnt ein rascher industrieller Aufstieg."
      },
      {
        "decade": 1960,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "chemistry"
        ],
        "text": "Chemieindustrie bringt Arbeitsplätze, modernes Image und überregionalen Bedeutungsgewinn."
      },
      {
        "decade": 1970,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "chemistry"
        ],
        "text": "Marl profitiert als Chemie- und Planungsstandort vom Reviervergleich."
      },
      {
        "decade": 1980,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "chemistry"
        ],
        "text": "Trotz Montankrise bleibt Marl durch Chemie relativ stabil."
      },
      {
        "decade": 1990,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "chemistry"
        ],
        "text": "Der Industriestandort bleibt wichtig, steht aber unter globalem Wettbewerbsdruck."
      },
      {
        "decade": 2000,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "chemistry",
          "technology"
        ],
        "text": "Chemie und Dienstleistungen sichern eine solide Position."
      },
      {
        "decade": 2010,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "chemistry",
          "technology"
        ],
        "text": "Marl bleibt ein industriell geprägter, aber vergleichsweise stabiler Standort."
      },
      {
        "decade": 2020,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "chemistry",
          "technology"
        ],
        "text": "Spezialisierte Industrie und Transformationsthemen bestimmen die mittlere bis gute Lage."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05562028",
    "name": "Oer-Erkenschwick",
    "kind": "mining-small",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Bergbau und kleine Industrie prägen einen eher bescheidenen, aber stabilen Ort."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "armament"
        ],
        "text": "Krieg und Rüstungsdruck belasten den Alltag, große Zerstörungen sind regional unterschiedlich."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Die Montankonjunktur bringt Beschäftigung und lokalen Aufstieg."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Zechen sichern Einkommen, die Abhängigkeit vom Bergbau ist hoch."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Erste Schließungen treffen die Gemeinde spürbar."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Mit dem Bergbau geht ein wichtiger Teil der lokalen Identität verloren."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Strukturwandel verläuft schleppend, viele Orte werden Wohnstandorte."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde stabilisiert sich, bleibt aber wirtschaftlich wenig sichtbar."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnfunktion und Naherholung prägen das Bild stärker als Industrie."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort ist eher ruhig und residential geprägt, mit begrenzter überregionaler Strahlkraft."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05562032",
    "name": "Recklinghausen",
    "kind": "mining-center",
    "entries": [
      {
        "decade": 1930,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Als Bergbauzentrum besitzt die Stadt Bedeutung, bleibt aber hinter den größten Ruhrmetropolen."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "armament"
        ],
        "text": "Kriegswirtschaft und Schäden treffen die Stadt, die Kohle bleibt wichtig."
      },
      {
        "decade": 1950,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Der Bergbau bringt Nachkriegswohlstand und sichtbares Wachstum."
      },
      {
        "decade": 1960,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Hohe Fördermengen sichern Status, erste Krisen deuten sich an."
      },
      {
        "decade": 1970,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Die Kohlekrise reduziert Arbeitsplätze und schwächt den Ruf."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Strukturwandel und Zechenschließungen führen zu spürbarem Abstieg."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Stadt kämpft mit Leerstand, Arbeitslosigkeit und Imageproblemen."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "culture"
        ],
        "text": "Neue Kultur- und Dienstleistungsprojekte setzen erste Impulse."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "culture"
        ],
        "text": "Der Wandel zeigt Effekte, doch Wohlstand und Ansehen bleiben begrenzt."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "culture"
        ],
        "text": "Recklinghausen stabilisiert sich als Mittelzentrum, ohne alte Montanstärke."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05562036",
    "name": "Waltrop",
    "kind": "small-center",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Der Ort hat lokale Bedeutung, bleibt aber im Reviervergleich wirtschaftlich klein."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Kriegsjahre bringen Einschränkungen; die lokale Struktur bleibt überschaubar."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Wachstum im Umland des Reviers verbessert Beschäftigung und Ansehen."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Stabile lokale Wirtschaft sorgt für mittleren Wohlstand."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort profitiert zunächst von der Nähe zu Industriezentren."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Regionale Montankrisen wirken sich auch auf kleinere Zentren aus."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wandel zur Wohn- und Dienstleistungsfunktion prägt die Entwicklung."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Lokale Zentren stabilisieren sich durch Handel und Nahversorgung."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Lebensqualität ist solide, die überregionale Bedeutung begrenzt."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Als Wohn- und Mittelort bleibt die Gemeinde stabil, aber ohne große Strahlkraft."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05978004",
    "name": "Bergkamen",
    "kind": "mining-late",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "agriculture"
        ],
        "text": "Vor dem großen Bergbau ist der Ort ländlich geprägt und im Reviervergleich wenig bedeutend."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "armament"
        ],
        "text": "Krieg wirkt auch hier belastend, industrielle Entwicklung bleibt begrenzt."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Neue Zechen und Siedlungen bringen Wachstum und steigenden Status."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Der Bergbau macht den Ort zu einem wichtigen, jungen Industriestandort."
      },
      {
        "decade": 1970,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Hohe Förderung bringt Wohlstand, aber auch starke Monostruktur."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Frühe Kohlekrisen treffen den jungen Bergbaustandort hart."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Nach Zechenschließungen entsteht ein starker Anpassungsdruck."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohn- und Gewerbegebiete ersetzen Teile der Montanstruktur."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort wirkt stabilisiert, aber ohne frühere Wachstumsdynamik."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde ist überwiegend Wohn- und Gewerbestandort mit mittlerer bis geringer Strahlkraft."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05978008",
    "name": "Bönen",
    "kind": "rural",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Ländlich geprägt, geringe Industriedichte und wenig überregionale Sichtbarkeit."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Der Krieg belastet die Gemeinde, strukturell bleibt sie agrarisch-kleingewerblich."
      },
      {
        "decade": 1950,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Langsames Wachstum, aber kein großer industrieller Aufstieg."
      },
      {
        "decade": 1960,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Die Nähe zum Revier bringt Arbeitspendler, der Ort selbst bleibt bescheiden."
      },
      {
        "decade": 1970,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnortfunktion nimmt zu, wirtschaftliche Eigenständigkeit bleibt begrenzt."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabile Wohnlage, aber wenig Dynamik im Strukturwandel."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort profiliert sich als Wohn- und Naherholungsraum."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Ruhige Entwicklung ohne große Krisen, aber auch ohne starke Aufwertung."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnqualität und Naturraum werten den Ort leicht auf."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Im Vergleich zum Revier wirkt der Ort stabil und lebensnah, aber nicht wirtschaftlich dominant."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05978012",
    "name": "Fröndenberg/Ruhr",
    "kind": "small-industry",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Kleine Metall- und Gewerbebetriebe prägen einen soliden lokalen Wohlstand."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "machines",
          "armament"
        ],
        "text": "Kriegswirtschaft und Schäden treffen die Betriebe, die Grundstruktur bleibt bestehen."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Nachkriegsproduktion bringt Aufschwung für lokale Industrie."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Gewerbe und Zulieferindustrie sorgen für stabile Beschäftigung."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Erste Konkurrenz- und Strukturprobleme werden sichtbar."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Industrieller Wandel führt zu Stellenabbau und Unsicherheit."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde passt sich langsam an neue Gewerbestrukturen an."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnfunktion und kleinere Betriebe dominieren das Bild."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabilisierung auf niedrig bis mittlerem Niveau."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort ist wirtschaftlich kleinräumig geprägt und im Reviervergleich unauffällig."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05978016",
    "name": "Holzwickede",
    "kind": "small-center",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Der Ort hat lokale Bedeutung, bleibt aber im Reviervergleich wirtschaftlich klein."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Kriegsjahre bringen Einschränkungen; die lokale Struktur bleibt überschaubar."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Wachstum im Umland des Reviers verbessert Beschäftigung und Ansehen."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Stabile lokale Wirtschaft sorgt für mittleren Wohlstand."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort profitiert zunächst von der Nähe zu Industriezentren."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Regionale Montankrisen wirken sich auch auf kleinere Zentren aus."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wandel zur Wohn- und Dienstleistungsfunktion prägt die Entwicklung."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Lokale Zentren stabilisieren sich durch Handel und Nahversorgung."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Lebensqualität ist solide, die überregionale Bedeutung begrenzt."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Als Wohn- und Mittelort bleibt die Gemeinde stabil, aber ohne große Strahlkraft."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05978020",
    "name": "Kamen",
    "kind": "small-center",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Der Ort hat lokale Bedeutung, bleibt aber im Reviervergleich wirtschaftlich klein."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Kriegsjahre bringen Einschränkungen; die lokale Struktur bleibt überschaubar."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Wachstum im Umland des Reviers verbessert Beschäftigung und Ansehen."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Stabile lokale Wirtschaft sorgt für mittleren Wohlstand."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort profitiert zunächst von der Nähe zu Industriezentren."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Regionale Montankrisen wirken sich auch auf kleinere Zentren aus."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wandel zur Wohn- und Dienstleistungsfunktion prägt die Entwicklung."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Lokale Zentren stabilisieren sich durch Handel und Nahversorgung."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Lebensqualität ist solide, die überregionale Bedeutung begrenzt."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Als Wohn- und Mittelort bleibt die Gemeinde stabil, aber ohne große Strahlkraft."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05978024",
    "name": "Lünen",
    "kind": "mining-steel",
    "entries": [
      {
        "decade": 1930,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel",
          "armament"
        ],
        "text": "Kohle und Stahl machen die Stadt zu einem Schwergewicht der Industrialisierung."
      },
      {
        "decade": 1940,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "steel",
          "armament"
        ],
        "text": "Kriegswichtige Produktion und Bombenschäden prägen Stadtbild und Gesellschaft."
      },
      {
        "decade": 1950,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel"
        ],
        "text": "Im Wirtschaftswunder steigt die Stadt dank Montanindustrie stark auf."
      },
      {
        "decade": 1960,
        "status": 5,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel"
        ],
        "text": "Hohe Beschäftigung bringt Wohlstand, zugleich wächst die Abhängigkeit von wenigen Konzernen."
      },
      {
        "decade": 1970,
        "status": 4,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "steel"
        ],
        "text": "Die Montankrise trifft Kohle und Stahl gleichzeitig und schwächt den Status."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "steel"
        ],
        "text": "Massenarbeitslosigkeit und Werksprobleme drücken Ansehen und Finanzkraft stark."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Stadt sucht neue Wege, bleibt aber von Altindustrien geprägt."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Soziale und wirtschaftliche Probleme halten den Ruf auf niedrigem Niveau."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "culture"
        ],
        "text": "Einzelne Kultur- und Bildungsprojekte helfen, die Grundprobleme bleiben."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "culture"
        ],
        "text": "Der Wandel schreitet voran, doch im Wohlstandsvergleich liegt die Stadt weiterhin hinten."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05978028",
    "name": "Schwerte",
    "kind": "small-industry",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Kleine Metall- und Gewerbebetriebe prägen einen soliden lokalen Wohlstand."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "machines",
          "armament"
        ],
        "text": "Kriegswirtschaft und Schäden treffen die Betriebe, die Grundstruktur bleibt bestehen."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Nachkriegsproduktion bringt Aufschwung für lokale Industrie."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Gewerbe und Zulieferindustrie sorgen für stabile Beschäftigung."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining",
          "machines"
        ],
        "text": "Erste Konkurrenz- und Strukturprobleme werden sichtbar."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Industrieller Wandel führt zu Stellenabbau und Unsicherheit."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde passt sich langsam an neue Gewerbestrukturen an."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnfunktion und kleinere Betriebe dominieren das Bild."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Stabilisierung auf niedrig bis mittlerem Niveau."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort ist wirtschaftlich kleinräumig geprägt und im Reviervergleich unauffällig."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05978032",
    "name": "Selm",
    "kind": "mining-small",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Bergbau und kleine Industrie prägen einen eher bescheidenen, aber stabilen Ort."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "war-destruction",
          "mining",
          "armament"
        ],
        "text": "Krieg und Rüstungsdruck belasten den Alltag, große Zerstörungen sind regional unterschiedlich."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Die Montankonjunktur bringt Beschäftigung und lokalen Aufstieg."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Zechen sichern Einkommen, die Abhängigkeit vom Bergbau ist hoch."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "mining"
        ],
        "text": "Erste Schließungen treffen die Gemeinde spürbar."
      },
      {
        "decade": 1980,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Mit dem Bergbau geht ein wichtiger Teil der lokalen Identität verloren."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Strukturwandel verläuft schleppend, viele Orte werden Wohnstandorte."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Gemeinde stabilisiert sich, bleibt aber wirtschaftlich wenig sichtbar."
      },
      {
        "decade": 2010,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wohnfunktion und Naherholung prägen das Bild stärker als Industrie."
      },
      {
        "decade": 2020,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort ist eher ruhig und residential geprägt, mit begrenzter überregionaler Strahlkraft."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05978036",
    "name": "Unna",
    "kind": "admin-center",
    "entries": [
      {
        "decade": 1930,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Unna ist eher Verwaltungs- und Handelsort als schwere Industriestadt."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Der Krieg belastet auch Unna, die Zerstörungen sind geringer als in Großindustriezentren."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Nachkriegswachstum und regionale Funktionen bringen soliden Aufstieg."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Handel, Verwaltung und Nähe zum Revier sichern eine stabile Lage."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Unna bleibt vom Montanabbau indirekt betroffen, aber strukturell breiter aufgestellt."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Kreisstadtfunktion stabilisiert in der Krise des Umlands."
      },
      {
        "decade": 1990,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade",
          "culture"
        ],
        "text": "Dienstleistung und Logistik prägen den Wandel."
      },
      {
        "decade": 2000,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade",
          "culture"
        ],
        "text": "Unna profitiert von Verkehrslage und Verwaltungsrolle."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade",
          "culture"
        ],
        "text": "Moderner Dienstleistungsstandort mit guter Lebensqualität im Vergleich."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade",
          "culture"
        ],
        "text": "Unna wirkt stabil, administrativ geprägt und weniger krisenanfällig als alte Montanstädte."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  },
  {
    "id": "05978040",
    "name": "Werne",
    "kind": "small-center",
    "entries": [
      {
        "decade": 1930,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Der Ort hat lokale Bedeutung, bleibt aber im Reviervergleich wirtschaftlich klein."
      },
      {
        "decade": 1940,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "agriculture"
        ],
        "text": "Kriegsjahre bringen Einschränkungen; die lokale Struktur bleibt überschaubar."
      },
      {
        "decade": 1950,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Wachstum im Umland des Reviers verbessert Beschäftigung und Ansehen."
      },
      {
        "decade": 1960,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "agriculture"
        ],
        "text": "Stabile lokale Wirtschaft sorgt für mittleren Wohlstand."
      },
      {
        "decade": 1970,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Der Ort profitiert zunächst von der Nähe zu Industriezentren."
      },
      {
        "decade": 1980,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Regionale Montankrisen wirken sich auch auf kleinere Zentren aus."
      },
      {
        "decade": 1990,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Wandel zur Wohn- und Dienstleistungsfunktion prägt die Entwicklung."
      },
      {
        "decade": 2000,
        "status": 2,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Lokale Zentren stabilisieren sich durch Handel und Nahversorgung."
      },
      {
        "decade": 2010,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": false,
        "symbols": [
          "trade"
        ],
        "text": "Die Lebensqualität ist solide, die überregionale Bedeutung begrenzt."
      },
      {
        "decade": 2020,
        "status": 3,
        "statusLabel": "Einschätzung (Wohlstand/Ansehen im Vergleich)",
        "uncertain": true,
        "symbols": [
          "trade"
        ],
        "text": "Als Wohn- und Mittelort bleibt die Gemeinde stabil, aber ohne große Strahlkraft."
      }
    ],
    "sources": [
      "Regionalverband Ruhr (RVR), Ruhrgebiet / Mitgliedskörperschaften (rvr.ruhr), abgerufen 2026.",
      "BKG, Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01., dl-de/by-2-0.",
      "OpenStreetMap contributors, Gewässerdaten (Rhein, Ruhr, Emscher, Lippe, Rhein-Herne-Kanal), ODbL 1.0.",
      "Route der Industriekultur / LWL Industriekultur: Standorte und Zeitepochen des Ruhrbergbaus und der Montanindustrie (Einordnung).",
      "Landesbetrieb IT.NRW / Statistisches Landesamt NRW: Kommunal- und Strukturprofile Nordrhein-Westfalen (Kontext)."
    ]
  }
] as CityProfile[];

export function getEntry(city: CityProfile, decade: Decade): DecadeEntry {
  return city.entries.find((e) => e.decade === decade) ?? city.entries[0];
}

export function statusDelta(city: CityProfile, decade: Decade): number {
  const idx = city.entries.findIndex((e) => e.decade === decade);
  if (idx <= 0) return 0;
  return city.entries[idx].status - city.entries[idx - 1].status;
}

export function overallDelta(city: CityProfile, from: Decade = 1930, to: Decade = 2020): number {
  const a = getEntry(city, from).status;
  const b = getEntry(city, to).status;
  return b - a;
}
