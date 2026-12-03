export type Photo={src:string;alt:string;width:number;height:number;caption?:string};
export type Project={slug:string;title:string;category:string;description?:string;location?:string;year?:string;credits?:string;photos:Photo[]};
// Edite title de cada projeto; vazio oculta o título.
export const profile={
  "name": "Samira Limeira",
  "role": "Fotógrafa & Fotojornalista",
  "location": "Pernambuco, Brasil",
  "email": "samira150202@icloud.com",
  "instagram": "",
  "instagramName": "Samira Limeira",
  "whatsapp": "https://wa.me/5581993060859",
  "portrait": {
    "src": "/photos/sobre/samira.jpg",
    "alt": "Samira Limeira com uma câmera fotográfica",
    "width": 1479,
    "height": 2225
  },
  "bio": "Sou Samira Limeira, fotógrafa e fotojornalista pernambucana. Meu olhar parte da observação, da sensibilidade e do interesse pelas histórias que atravessam o cotidiano. Encontro na fotografia uma forma de registrar, interpretar e preservar narrativas, pessoas, territórios e acontecimentos."
};
export const projects:Project[]=[
  {
    "slug": "eleicoes",
    "title": "Eleições",
    "category": "Fotojornalismo",
    "year": "2026",
    "photos": [
      {
        "src": "/photos/eleicoes/01.jpg",
        "alt": "Eleições — fotografia 1",
        "width": 2400,
        "height": 1600
      },
      {
        "src": "/photos/eleicoes/02.jpg",
        "alt": "Eleições — fotografia 2",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/photos/eleicoes/03.jpg",
        "alt": "Eleições — fotografia 3",
        "width": 1181,
        "height": 788
      },
      {
        "src": "/photos/eleicoes/04.jpg",
        "alt": "Eleições — fotografia 4",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/photos/eleicoes/05.jpg",
        "alt": "Eleições — fotografia 5",
        "width": 970,
        "height": 648
      },
      {
        "src": "/photos/eleicoes/06.jpg",
        "alt": "Eleições — fotografia 6",
        "width": 1347,
        "height": 898
      },
      {
        "src": "/photos/eleicoes/07.jpg",
        "alt": "Eleições — fotografia 7",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "/photos/eleicoes/08.jpg",
        "alt": "Eleições — fotografia 8",
        "width": 1181,
        "height": 788
      },
      {
        "src": "/photos/eleicoes/09.jpg",
        "alt": "Eleições — fotografia 9",
        "width": 1181,
        "height": 788
      },
      {
        "src": "/photos/eleicoes/10.jpg",
        "alt": "Eleições — fotografia 10",
        "width": 808,
        "height": 540
      },
      {
        "src": "/photos/eleicoes/11.jpg",
        "alt": "Eleições — fotografia 11",
        "width": 1181,
        "height": 788
      },
      {
        "src": "/photos/eleicoes/12.jpg",
        "alt": "Eleições — fotografia 12",
        "width": 808,
        "height": 540
      }
    ]
  },
  {
    "slug": "cotidiano",
    "title": "",
    "category": "Documental",
    "year": "",
    "photos": [
      {
        "src": "/photos/cotidiano/01.jpg",
        "alt": "Documental — fotografia 1",
        "width": 1057,
        "height": 1800
      },
      {
        "src": "/photos/cotidiano/02.jpg",
        "alt": "Documental — fotografia 2",
        "width": 1181,
        "height": 665
      },
      {
        "src": "/photos/cotidiano/03.jpg",
        "alt": "Documental — fotografia 3",
        "width": 1575,
        "height": 1050
      },
      {
        "src": "/photos/cotidiano/04.jpg",
        "alt": "Documental — fotografia 4",
        "width": 1181,
        "height": 665
      },
      {
        "src": "/photos/cotidiano/05.jpg",
        "alt": "Documental — fotografia 5",
        "width": 1575,
        "height": 886
      },
      {
        "src": "/photos/cotidiano/06.jpg",
        "alt": "Documental — fotografia 6",
        "width": 1181,
        "height": 788
      },
      {
        "src": "/photos/cotidiano/07.jpg",
        "alt": "Documental — fotografia 7",
        "width": 1600,
        "height": 2400
      }
    ]
  },
  {
    "slug": "casamento",
    "title": "Casamento",
    "category": "Eventos",
    "year": "2026",
    "photos": [
      {
        "src": "/photos/casamento/01.jpg",
        "alt": "Casamento — fotografia 1",
        "width": 1013,
        "height": 1800
      },
      {
        "src": "/photos/casamento/02.jpg",
        "alt": "Casamento — fotografia 2",
        "width": 1013,
        "height": 1800
      },
      {
        "src": "/photos/casamento/03.jpg",
        "alt": "Casamento — fotografia 3",
        "width": 1013,
        "height": 1800
      },
      {
        "src": "/photos/casamento/04.jpg",
        "alt": "Casamento — fotografia 4",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "/photos/casamento/05.png",
        "alt": "Casamento — fotografia 5",
        "width": 864,
        "height": 1536
      },
      {
        "src": "/photos/casamento/06.jpg",
        "alt": "Casamento — fotografia 6",
        "width": 1200,
        "height": 676
      },
      {
        "src": "/photos/casamento/07.jpg",
        "alt": "Casamento — fotografia 7",
        "width": 1013,
        "height": 1800
      },
      {
        "src": "/photos/casamento/08.jpg",
        "alt": "Casamento — fotografia 8",
        "width": 1013,
        "height": 1800
      },
      {
        "src": "/photos/casamento/09.jpg",
        "alt": "Casamento — fotografia 9",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "/photos/casamento/10.jpg",
        "alt": "Casamento — fotografia 10",
        "width": 1013,
        "height": 1800
      }
    ]
  },
  {
    "slug": "elohim",
    "title": "Elohim",
    "category": "Editorial",
    "year": "2026",
    "photos": [
      {
        "src": "/photos/elohim/01.jpg",
        "alt": "Elohim — fotografia 1",
        "width": 1007,
        "height": 1789
      },
      {
        "src": "/photos/elohim/02.jpg",
        "alt": "Elohim — fotografia 2",
        "width": 831,
        "height": 1476
      },
      {
        "src": "/photos/elohim/03.jpg",
        "alt": "Elohim — fotografia 3",
        "width": 1013,
        "height": 1800
      },
      {
        "src": "/photos/elohim/04.jpg",
        "alt": "Elohim — fotografia 4",
        "width": 1013,
        "height": 1800
      },
      {
        "src": "/photos/elohim/05.jpg",
        "alt": "Elohim — fotografia 5",
        "width": 1009,
        "height": 1793
      },
      {
        "src": "/photos/elohim/06.jpg",
        "alt": "Elohim — fotografia 6",
        "width": 1215,
        "height": 2160
      },
      {
        "src": "/photos/elohim/07.jpg",
        "alt": "Elohim — fotografia 7",
        "width": 1013,
        "height": 1800
      },
      {
        "src": "/photos/elohim/08.jpg",
        "alt": "Elohim — fotografia 8",
        "width": 1013,
        "height": 1800
      },
      {
        "src": "/photos/elohim/09.jpg",
        "alt": "Elohim — fotografia 9",
        "width": 1013,
        "height": 1800
      },
      {
        "src": "/photos/elohim/10.jpg",
        "alt": "Elohim — fotografia 10",
        "width": 1200,
        "height": 676
      },
      {
        "src": "/photos/elohim/11.jpg",
        "alt": "Elohim — fotografia 11",
        "width": 947,
        "height": 1765
      },
      {
        "src": "/photos/elohim/12.jpg",
        "alt": "Elohim — fotografia 12",
        "width": 1200,
        "height": 676
      },
      {
        "src": "/photos/elohim/13.jpg",
        "alt": "Elohim — fotografia 13",
        "width": 1526,
        "height": 931
      },
      {
        "src": "/photos/elohim/14.jpg",
        "alt": "Elohim — fotografia 14",
        "width": 1200,
        "height": 676
      }
    ]
  },
  {
    "slug": "mt2",
    "title": "MT2",
    "category": "Esportes",
    "year": "2026",
    "photos": [
      {
        "src": "/photos/mt2/01.jpg",
        "alt": "MT2 — fotografia 1",
        "width": 1476,
        "height": 2400
      },
      {
        "src": "/photos/mt2/02.jpg",
        "alt": "MT2 — fotografia 2",
        "width": 1351,
        "height": 2400
      },
      {
        "src": "/photos/mt2/03.jpg",
        "alt": "MT2 — fotografia 3",
        "width": 1351,
        "height": 2400
      },
      {
        "src": "/photos/mt2/04.jpg",
        "alt": "MT2 — fotografia 4",
        "width": 1013,
        "height": 1800
      },
      {
        "src": "/photos/mt2/05.jpg",
        "alt": "MT2 — fotografia 5",
        "width": 1641,
        "height": 1200
      }
    ]
  },
  {
    "slug": "isabel",
    "title": "Isabel",
    "category": "Retratos",
    "year": "2026",
    "photos": [
      {
        "src": "/photos/isabel/01.png",
        "alt": "Isabel — fotografia 1",
        "width": 1800,
        "height": 1200
      },
      {
        "src": "/photos/isabel/02.png",
        "alt": "Isabel — fotografia 2",
        "width": 1097,
        "height": 874
      },
      {
        "src": "/photos/isabel/03.png",
        "alt": "Isabel — fotografia 3",
        "width": 1195,
        "height": 1428
      },
      {
        "src": "/photos/isabel/04.png",
        "alt": "Isabel — fotografia 4",
        "width": 1200,
        "height": 800
      },
      {
        "src": "/photos/isabel/05.png",
        "alt": "Isabel — fotografia 5",
        "width": 1200,
        "height": 1800
      },
      {
        "src": "/photos/isabel/06.png",
        "alt": "Isabel — fotografia 6",
        "width": 1200,
        "height": 800
      }
    ]
  },
  {
    "slug": "faoro",
    "title": "Faoro",
    "category": "Editorial",
    "year": "2025",
    "photos": [
      {
        "src": "/photos/faoro/01.jpg",
        "alt": "Faoro — fotografia 1",
        "width": 1498,
        "height": 2247
      },
      {
        "src": "/photos/faoro/02.jpg",
        "alt": "Faoro — fotografia 2",
        "width": 1124,
        "height": 1685
      },
      {
        "src": "/photos/faoro/03.jpg",
        "alt": "Faoro — fotografia 3",
        "width": 1124,
        "height": 1685
      },
      {
        "src": "/photos/faoro/04.jpg",
        "alt": "Faoro — fotografia 4",
        "width": 1124,
        "height": 1685
      },
      {
        "src": "/photos/faoro/05.jpg",
        "alt": "Faoro — fotografia 5",
        "width": 1124,
        "height": 1685
      }
    ]
  },
  {
    "slug": "manphil",
    "title": "Manphil",
    "category": "Editorial",
    "year": "2026",
    "photos": [
      {
        "src": "/photos/manphil/01.png",
        "alt": "Manphil — fotografia 1",
        "width": 1228,
        "height": 2182
      },
      {
        "src": "/photos/manphil/02.png",
        "alt": "Manphil — fotografia 2",
        "width": 1706,
        "height": 960
      },
      {
        "src": "/photos/manphil/03.png",
        "alt": "Manphil — fotografia 3",
        "width": 1600,
        "height": 901
      },
      {
        "src": "/photos/manphil/04.png",
        "alt": "Manphil — fotografia 4",
        "width": 1686,
        "height": 1013
      },
      {
        "src": "/photos/manphil/05.png",
        "alt": "Manphil — fotografia 5",
        "width": 901,
        "height": 1600
      },
      {
        "src": "/photos/manphil/06.png",
        "alt": "Manphil — fotografia 6",
        "width": 816,
        "height": 459
      },
      {
        "src": "/photos/manphil/07.jpg",
        "alt": "Manphil — fotografia 7",
        "width": 1013,
        "height": 1800
      },
      {
        "src": "/photos/manphil/08.jpg",
        "alt": "Manphil — fotografia 8",
        "width": 1308,
        "height": 1799
      },
      {
        "src": "/photos/manphil/09.jpg",
        "alt": "Manphil — fotografia 9",
        "width": 1013,
        "height": 1800
      }
    ]
  },
  {
    "slug": "bianca",
    "title": "Bianca Silva — Atleta",
    "category": "Esportes",
    "year": "",
    "photos": [
      {
        "src": "/photos/bianca/01.jpg",
        "alt": "Bianca Silva — Atleta — fotografia 1",
        "width": 1463,
        "height": 2236
      },
      {
        "src": "/photos/bianca/02.jpg",
        "alt": "Bianca Silva — Atleta — fotografia 2",
        "width": 640,
        "height": 960
      },
      {
        "src": "/photos/bianca/03.jpg",
        "alt": "Bianca Silva — Atleta — fotografia 3",
        "width": 686,
        "height": 1120
      },
      {
        "src": "/photos/bianca/04.jpg",
        "alt": "Bianca Silva — Atleta — fotografia 4",
        "width": 640,
        "height": 960
      },
      {
        "src": "/photos/bianca/05.jpg",
        "alt": "Bianca Silva — Atleta — fotografia 5",
        "width": 1017,
        "height": 1800
      }
    ]
  },
  {
    "slug": "luz-e-sombra",
    "title": "Projeto luz e sombra",
    "category": "Projetos autorais",
    "year": "2025",
    "photos": [
      {
        "src": "/photos/luz-e-sombra/01.jpg",
        "alt": "Projeto luz e sombra — fotografia 1",
        "width": 2400,
        "height": 1600
      },
      {
        "src": "/photos/luz-e-sombra/02.jpg",
        "alt": "Projeto luz e sombra — fotografia 2",
        "width": 1800,
        "height": 1200
      },
      {
        "src": "/photos/luz-e-sombra/03.jpg",
        "alt": "Projeto luz e sombra — fotografia 3",
        "width": 747,
        "height": 1120
      },
      {
        "src": "/photos/luz-e-sombra/04.jpg",
        "alt": "Projeto luz e sombra — fotografia 4",
        "width": 1800,
        "height": 1200
      },
      {
        "src": "/photos/luz-e-sombra/05.jpg",
        "alt": "Projeto luz e sombra — fotografia 5",
        "width": 960,
        "height": 640
      },
      {
        "src": "/photos/luz-e-sombra/06.jpg",
        "alt": "Projeto luz e sombra — fotografia 6",
        "width": 1800,
        "height": 1200
      }
    ]
  },
  {
    "slug": "porfirio",
    "title": "Porfirio",
    "category": "Editorial",
    "year": "2025",
    "photos": [
      {
        "src": "/photos/porfirio/01.png",
        "alt": "Porfirio — fotografia 1",
        "width": 1887,
        "height": 4090
      }
    ]
  },
  {
    "slug": "retratos",
    "title": "",
    "category": "Retratos",
    "year": "",
    "photos": [
      {
        "src": "/photos/retratos/01.jpg",
        "alt": "Retratos — fotografia 1",
        "width": 640,
        "height": 960
      },
      {
        "src": "/photos/retratos/02.jpg",
        "alt": "Retratos — fotografia 2",
        "width": 720,
        "height": 960
      },
      {
        "src": "/photos/retratos/03.jpg",
        "alt": "Retratos — fotografia 3",
        "width": 747,
        "height": 1120
      }
    ]
  }
];
export const featured:Photo[]=[projects[0].photos[0],projects[3].photos[1],projects[1].photos[1],projects[2].photos[0],projects[9].photos[0]];
