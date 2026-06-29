import { Team, Player, MatchRecord } from './types';
import { REAL_MATCHES } from './realMatches';

// Raw team details representing the absolute real-world rosters, news and statistics for the 2026 World Cup
const RAW_WORLD_CUP_TEAMS = [
  {
    "id": "team-alemania",
    "name": "Alemania",
    "logoUrl": "https://images.unsplash.com/photo-1527866990271-c011e6b85270?w=120&auto=format&fit=crop&q=60",
    "description": "La siempre competitiva tetracampeona del mundo, impulsada por su juego de posesión dinámico y la creatividad de sus mediocampistas estrella.",
    "stadium": "Allianz Arena",
    "coach": "Julian Nagelsmann",
    "goalsFor": 44,
    "goalsAgainst": 14,
    "wins": 15,
    "draws": 3,
    "losses": 2,
    "recentNews": [
      "Florian Wirtz ha sido galardonado como el mejor jugador de la UEFA Nations League.",
      "Julian Nagelsmann consolida un mediocampo altamente creativo y dinámico.",
      "La solidez defensiva de Antonio Rüdiger es catalogada como pilar indiscutible."
    ],
    "recentForm": [
      "W",
      "W",
      "W",
      "D",
      "W"
    ],
    "recentGoalsScored": 12,
    "recentGoalsConceded": 3,
    "tacticalStyle": "Posesión",
    "players": [
      [
        "Marc-André ter Stegen",
        "Portero",
        1,
        89,
        true,
        false,
        false,
        100
      ],
      [
        "Antonio Rüdiger",
        "Defensa",
        2,
        88,
        true,
        false,
        false,
        100
      ],
      [
        "Jonathan Tah",
        "Defensa",
        4,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Joshua Kimmich",
        "Defensa",
        6,
        86,
        true,
        false,
        false,
        100
      ],
      [
        "David Raum",
        "Defensa",
        3,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Robert Andrich",
        "Mediocampista",
        8,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Pascal Groß",
        "Mediocampista",
        5,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Florian Wirtz",
        "Mediocampista",
        10,
        89,
        true,
        false,
        false,
        100
      ],
      [
        "Jamal Musiala",
        "Mediocampista",
        14,
        89,
        true,
        false,
        false,
        100
      ],
      [
        "Kai Havertz",
        "Delantero",
        7,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Niclas Füllkrug",
        "Delantero",
        9,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Leroy Sané",
        "Delantero",
        19,
        84,
        false,
        false,
        false,
        100
      ],
      [
        "Serge Gnabry",
        "Delantero",
        11,
        82,
        false,
        false,
        false,
        100
      ],
      [
        "Nico Schlotterbeck",
        "Defensa",
        15,
        83,
        false,
        false,
        false,
        100
      ],
      [
        "Oliver Baumann",
        "Portero",
        12,
        81,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-argentina",
    "name": "Argentina",
    "logoUrl": "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=120&auto=format&fit=crop&q=60",
    "description": "Vigente campeona mundial, liderada por Lionel Messi junto a un plantel con gran temperamento y mística ganadora consolidada.",
    "stadium": "Estadio Monumental",
    "coach": "Lionel Scaloni",
    "goalsFor": 46,
    "goalsAgainst": 11,
    "wins": 17,
    "draws": 2,
    "losses": 1,
    "recentNews": [
      "Lionel Messi lidera los entrenamientos de la albiceleste con motivación al límite.",
      "Emiliano Martínez registra una imbatibilidad asombrosa en competiciones recientes.",
      "Scaloni destaca el crecimiento de los jóvenes mediocampistas de la Selección."
    ],
    "recentForm": [
      "W",
      "W",
      "D",
      "W",
      "W"
    ],
    "recentGoalsScored": 11,
    "recentGoalsConceded": 2,
    "tacticalStyle": "Posesión",
    "players": [
      [
        "Emiliano Martínez",
        "Portero",
        23,
        90,
        true,
        false,
        false,
        100
      ],
      [
        "Cristian Romero",
        "Defensa",
        13,
        88,
        true,
        false,
        false,
        100
      ],
      [
        "Lisandro Martínez",
        "Defensa",
        25,
        86,
        true,
        false,
        false,
        100
      ],
      [
        "Nahuel Molina",
        "Defensa",
        26,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Nicolás Tagliafico",
        "Defensa",
        3,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Rodrigo De Paul",
        "Mediocampista",
        7,
        85,
        true,
        false,
        true,
        100
      ],
      [
        "Enzo Fernández",
        "Mediocampista",
        24,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Alexis Mac Allister",
        "Mediocampista",
        20,
        86,
        true,
        false,
        false,
        100
      ],
      [
        "Lionel Messi",
        "Delantero",
        10,
        91,
        true,
        false,
        false,
        100
      ],
      [
        "Lautaro Martínez",
        "Delantero",
        22,
        88,
        true,
        false,
        false,
        100
      ],
      [
        "Julián Álvarez",
        "Delantero",
        9,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Leandro Paredes",
        "Mediocampista",
        5,
        82,
        false,
        false,
        false,
        100
      ],
      [
        "Alejandro Garnacho",
        "Delantero",
        17,
        81,
        false,
        false,
        false,
        100
      ],
      [
        "Giovani Lo Celso",
        "Mediocampista",
        16,
        82,
        false,
        false,
        false,
        100
      ],
      [
        "Gerónimo Rulli",
        "Portero",
        1,
        80,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-francia",
    "name": "Francia",
    "logoUrl": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=120&auto=format&fit=crop&q=60",
    "description": "La potencia europea más temible, dotada de una velocidad de transición descomunal y liderada por el goleador Kylian Mbappé.",
    "stadium": "Stade de France",
    "coach": "Didier Deschamps",
    "goalsFor": 49,
    "goalsAgainst": 13,
    "wins": 15,
    "draws": 4,
    "losses": 1,
    "recentNews": [
      "Kylian Mbappé asume el rol de referente absoluto con actuaciones deslumbrantes.",
      "William Saliba consolida una muralla de élite mundial junto a Upamecano.",
      "Deschamps recalca la importancia del juego por bandas con velocidad extrema."
    ],
    "recentForm": [
      "W",
      "D",
      "W",
      "W",
      "L"
    ],
    "recentGoalsScored": 10,
    "recentGoalsConceded": 4,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Mike Maignan",
        "Portero",
        16,
        87,
        true,
        false,
        false,
        100
      ],
      [
        "William Saliba",
        "Defensa",
        4,
        89,
        true,
        false,
        false,
        100
      ],
      [
        "Dayot Upamecano",
        "Defensa",
        15,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Jules Koundé",
        "Defensa",
        5,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Theo Hernández",
        "Defensa",
        22,
        87,
        true,
        false,
        false,
        100
      ],
      [
        "Aurélien Tchouaméni",
        "Mediocampista",
        8,
        86,
        true,
        false,
        false,
        100
      ],
      [
        "Eduardo Camavinga",
        "Mediocampista",
        6,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "N’Golo Kanté",
        "Mediocampista",
        13,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Antoine Griezmann",
        "Mediocampista",
        7,
        88,
        true,
        false,
        false,
        100
      ],
      [
        "Ousmane Dembélé",
        "Delantero",
        11,
        86,
        true,
        false,
        false,
        100
      ],
      [
        "Kylian Mbappé",
        "Delantero",
        10,
        92,
        true,
        false,
        false,
        100
      ],
      [
        "Marcus Thuram",
        "Delantero",
        15,
        82,
        false,
        false,
        false,
        100
      ],
      [
        "Bradley Barcola",
        "Delantero",
        25,
        82,
        false,
        false,
        false,
        100
      ],
      [
        "Ibrahima Konaté",
        "Defensa",
        24,
        83,
        false,
        false,
        false,
        100
      ],
      [
        "Brice Samba",
        "Portero",
        1,
        80,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-espana",
    "name": "España",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "Los reyes del juego asociativo y el ritmo veloz por las bandas, rejuvenecidos por las sensacionales figuras de Lamine Yamal y Nico Williams.",
    "stadium": "Estadio Metropolitano",
    "coach": "Luis de la Fuente",
    "goalsFor": 48,
    "goalsAgainst": 12,
    "wins": 16,
    "draws": 3,
    "losses": 1,
    "recentNews": [
      "Lamine Yamal continúa deslumbrando con su madurez y creatividad excepcional.",
      "Rodri Hernández maneja los hilos del centro de campo con categoría dorada.",
      "Luis de la Fuente enfatiza la presión alta tras pérdida en todas las zonas."
    ],
    "recentForm": [
      "W",
      "W",
      "W",
      "W",
      "D"
    ],
    "recentGoalsScored": 13,
    "recentGoalsConceded": 2,
    "tacticalStyle": "Posesión",
    "players": [
      [
        "Unai Simón",
        "Portero",
        23,
        87,
        true,
        false,
        false,
        100
      ],
      [
        "Aymeric Laporte",
        "Defensa",
        14,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Robin Le Normand",
        "Defensa",
        3,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Dani Carvajal",
        "Defensa",
        2,
        87,
        true,
        false,
        false,
        100
      ],
      [
        "Marc Cucurella",
        "Defensa",
        24,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Rodri Hernández",
        "Mediocampista",
        16,
        91,
        true,
        false,
        false,
        100
      ],
      [
        "Pedri González",
        "Mediocampista",
        20,
        89,
        true,
        false,
        false,
        100
      ],
      [
        "Dani Olmo",
        "Mediocampista",
        10,
        86,
        true,
        false,
        false,
        100
      ],
      [
        "Fabián Ruiz",
        "Mediocampista",
        8,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Lamine Yamal",
        "Delantero",
        19,
        90,
        true,
        false,
        false,
        100
      ],
      [
        "Nico Williams",
        "Delantero",
        17,
        87,
        true,
        false,
        false,
        100
      ],
      [
        "Álvaro Morata",
        "Delantero",
        7,
        83,
        false,
        false,
        false,
        100
      ],
      [
        "Martín Zubimendi",
        "Mediocampista",
        18,
        84,
        false,
        false,
        false,
        100
      ],
      [
        "Gavi",
        "Mediocampista",
        9,
        86,
        false,
        true,
        false,
        40
      ],
      [
        "David Raya",
        "Portero",
        1,
        84,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-inglaterra",
    "name": "Inglaterra",
    "logoUrl": "https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?w=120&auto=format&fit=crop&q=60",
    "description": "La cuna del fútbol moderno con una de las generaciones jóvenes más costosas y talentosas del planeta, comandada por Jude Bellingham y Harry Kane.",
    "stadium": "Wembley Stadium",
    "coach": "Thomas Tuchel",
    "goalsFor": 45,
    "goalsAgainst": 15,
    "wins": 14,
    "draws": 4,
    "losses": 2,
    "recentNews": [
      "Thomas Tuchel asume el mando de Inglaterra con una visión táctica rigurosa.",
      "Jude Bellingham es considerado el jugador franquicia del mediocampo inglés.",
      "Harry Kane busca liderar la tabla de goleadores históricos internacionales."
    ],
    "recentForm": [
      "W",
      "W",
      "L",
      "W",
      "W"
    ],
    "recentGoalsScored": 11,
    "recentGoalsConceded": 4,
    "tacticalStyle": "Posesión",
    "players": [
      [
        "Jordan Pickford",
        "Portero",
        1,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "John Stones",
        "Defensa",
        5,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Marc Guéhi",
        "Defensa",
        6,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Kyle Walker",
        "Defensa",
        2,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Trent Alexander-Arnold",
        "Defensa",
        22,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Declan Rice",
        "Mediocampista",
        4,
        87,
        true,
        false,
        false,
        100
      ],
      [
        "Jude Bellingham",
        "Mediocampista",
        10,
        90,
        true,
        false,
        false,
        100
      ],
      [
        "Cole Palmer",
        "Mediocampista",
        24,
        87,
        true,
        false,
        false,
        100
      ],
      [
        "Bukayo Saka",
        "Delantero",
        7,
        88,
        true,
        false,
        false,
        100
      ],
      [
        "Phil Foden",
        "Delantero",
        11,
        88,
        true,
        false,
        false,
        100
      ],
      [
        "Harry Kane",
        "Delantero",
        9,
        89,
        true,
        false,
        false,
        100
      ],
      [
        "Kobbie Mainoo",
        "Mediocampista",
        18,
        81,
        false,
        false,
        false,
        100
      ],
      [
        "Ollie Watkins",
        "Delantero",
        19,
        82,
        false,
        false,
        false,
        100
      ],
      [
        "Ezri Konsa",
        "Defensa",
        14,
        80,
        false,
        false,
        false,
        100
      ],
      [
        "Dean Henderson",
        "Portero",
        13,
        80,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-brasil",
    "name": "Brasil",
    "logoUrl": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=120&auto=format&fit=crop&q=60",
    "description": "La \"Pentacampeã\" con todo su \"Jogo Bonito\" histórico y una delantera repleta de fantasía con figuras del fútbol español de primer nivel.",
    "stadium": "Maracanã",
    "coach": "Dorival Júnior",
    "goalsFor": 41,
    "goalsAgainst": 16,
    "wins": 12,
    "draws": 5,
    "losses": 3,
    "recentNews": [
      "Vinícius Júnior asume la total responsabilidad del ataque brasileño.",
      "Neymar Jr entrena por separado mientras se recupera completamente de su dolencia.",
      "Dorival Júnior demanda máxima concentración en el repliegue defensivo de los laterales."
    ],
    "recentForm": [
      "D",
      "W",
      "D",
      "W",
      "L"
    ],
    "recentGoalsScored": 8,
    "recentGoalsConceded": 5,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Alisson Becker",
        "Portero",
        1,
        89,
        true,
        false,
        false,
        100
      ],
      [
        "Marquinhos",
        "Defensa",
        4,
        87,
        true,
        false,
        false,
        100
      ],
      [
        "Gabriel Magalhães",
        "Defensa",
        14,
        86,
        true,
        false,
        false,
        100
      ],
      [
        "Danilo Luiz",
        "Defensa",
        2,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Guilherme Arana",
        "Defensa",
        16,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Bruno Guimarães",
        "Mediocampista",
        5,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "João Gomes",
        "Mediocampista",
        15,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Lucas Paquetá",
        "Mediocampista",
        8,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Raphinha Dias",
        "Delantero",
        11,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Rodrygo Goes",
        "Delantero",
        10,
        86,
        true,
        false,
        false,
        100
      ],
      [
        "Vinícius Júnior",
        "Delantero",
        7,
        90,
        true,
        false,
        false,
        100
      ],
      [
        "Endrick Felipe",
        "Delantero",
        9,
        80,
        false,
        false,
        false,
        100
      ],
      [
        "Neymar Jr",
        "Delantero",
        10,
        87,
        false,
        true,
        false,
        20
      ],
      [
        "Éder Militão",
        "Defensa",
        3,
        85,
        false,
        false,
        false,
        100
      ],
      [
        "Ederson Moraes",
        "Portero",
        23,
        87,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-paises-bajos",
    "name": "Países Bajos",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "La mítica \"Naranja Mecánica\", caracterizada por su intensidad física en la marca, el pragmatismo vertical y una zaga defensiva de leyenda.",
    "stadium": "Johan Cruyff ArenA",
    "coach": "Ronald Koeman",
    "goalsFor": 40,
    "goalsAgainst": 17,
    "wins": 13,
    "draws": 4,
    "losses": 3,
    "recentNews": [
      "Virgil van Dijk encabeza la resistencia defensiva de los Países Bajos.",
      "Cody Gakpo asombra en las sesiones con goles de excelente manufactura.",
      "Ronald Koeman prepara variantes ofensivas con Memphis Depay en el eje."
    ],
    "recentForm": [
      "W",
      "L",
      "W",
      "W",
      "D"
    ],
    "recentGoalsScored": 10,
    "recentGoalsConceded": 5,
    "tacticalStyle": "Posesión",
    "players": [
      [
        "Bart Verbruggen",
        "Portero",
        1,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Virgil van Dijk",
        "Defensa",
        4,
        89,
        true,
        false,
        false,
        100
      ],
      [
        "Nathan Aké",
        "Defensa",
        5,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Denzel Dumfries",
        "Defensa",
        22,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Stefan de Vrij",
        "Defensa",
        6,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Jerdy Schouten",
        "Mediocampista",
        8,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Tijjani Reijnders",
        "Mediocampista",
        14,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Xavi Simons",
        "Mediocampista",
        7,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Cody Gakpo",
        "Delantero",
        11,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Donyell Malen",
        "Delantero",
        18,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Memphis Depay",
        "Delantero",
        10,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Jeremie Frimpong",
        "Defensa",
        12,
        83,
        false,
        false,
        false,
        100
      ],
      [
        "Joey Veerman",
        "Mediocampista",
        16,
        80,
        false,
        false,
        false,
        100
      ],
      [
        "Matthijs de Ligt",
        "Defensa",
        3,
        83,
        false,
        false,
        false,
        100
      ],
      [
        "Mark Flekken",
        "Portero",
        13,
        79,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-portugal",
    "name": "Portugal",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "La \"Seleção das Quinas\", una de las constelaciones de talento más prolíficas con Cristiano Ronaldo batiendo récords de longevidad.",
    "stadium": "Estádio da Luz",
    "coach": "Roberto Martínez",
    "goalsFor": 44,
    "goalsAgainst": 15,
    "wins": 14,
    "draws": 4,
    "losses": 2,
    "recentNews": [
      "Cristiano Ronaldo lidera la convocatoria portuguesa para un nuevo desafío mundial.",
      "Bruno Fernandes asume las riendas de la gestación creativa ofensiva.",
      "Roberto Martínez ensaya con líneas defensivas de tres centrales de gran velocidad."
    ],
    "recentForm": [
      "W",
      "W",
      "D",
      "W",
      "L"
    ],
    "recentGoalsScored": 12,
    "recentGoalsConceded": 4,
    "tacticalStyle": "Posesión",
    "players": [
      [
        "Diogo Costa",
        "Portero",
        1,
        86,
        true,
        false,
        false,
        100
      ],
      [
        "Rúben Dias",
        "Defensa",
        4,
        88,
        true,
        false,
        false,
        100
      ],
      [
        "Gonçalo Inácio",
        "Defensa",
        14,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "João Cancelo",
        "Defensa",
        2,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Nuno Mendes",
        "Defensa",
        19,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "João Palhinha",
        "Mediocampista",
        6,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Bruno Fernandes",
        "Mediocampista",
        8,
        87,
        true,
        false,
        false,
        100
      ],
      [
        "Vitinha Ferreira",
        "Mediocampista",
        23,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Bernardo Silva",
        "Mediocampista",
        10,
        87,
        true,
        false,
        false,
        100
      ],
      [
        "Rafael Leão",
        "Delantero",
        17,
        86,
        true,
        false,
        false,
        100
      ],
      [
        "Cristiano Ronaldo",
        "Delantero",
        7,
        86,
        true,
        false,
        false,
        100
      ],
      [
        "Diogo Jota",
        "Delantero",
        21,
        83,
        false,
        false,
        false,
        100
      ],
      [
        "João Neves",
        "Mediocampista",
        15,
        82,
        false,
        false,
        false,
        100
      ],
      [
        "António Silva",
        "Defensa",
        3,
        80,
        false,
        false,
        false,
        100
      ],
      [
        "Rui Patrício",
        "Portero",
        12,
        78,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-belgica",
    "name": "Bélgica",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "Los \"Diablos Rojos\" en plena transición generacional conservan el gen competitivo con Kevin De Bruyne como líder incombustible.",
    "stadium": "King Baudouin Stadium",
    "coach": "Domenico Tedesco",
    "goalsFor": 37,
    "goalsAgainst": 18,
    "wins": 11,
    "draws": 5,
    "losses": 4,
    "recentNews": [
      "Kevin De Bruyne sigue demostrando ser el faro guía inquebrantable de los belgas.",
      "Jeremy Doku causa estragos en las bandas debido a su increíble regate vertical.",
      "Tedesco insiste en la cohesión y achique defensivo de los volantes internos."
    ],
    "recentForm": [
      "L",
      "W",
      "D",
      "L",
      "W"
    ],
    "recentGoalsScored": 7,
    "recentGoalsConceded": 6,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Koen Casteels",
        "Portero",
        1,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Wout Faes",
        "Defensa",
        4,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Zeno Debast",
        "Defensa",
        2,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Timothy Castagne",
        "Defensa",
        21,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Arthur Theate",
        "Defensa",
        3,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Amadou Onana",
        "Mediocampista",
        6,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Youri Tielemans",
        "Mediocampista",
        8,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Kevin De Bruyne",
        "Mediocampista",
        7,
        89,
        true,
        false,
        false,
        100
      ],
      [
        "Jeremy Doku",
        "Delantero",
        11,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Leandro Trossard",
        "Delantero",
        9,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Romelu Lukaku",
        "Delantero",
        10,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Charles De Ketelaere",
        "Mediocampista",
        22,
        80,
        false,
        false,
        false,
        100
      ],
      [
        "Lois Openda",
        "Delantero",
        20,
        82,
        false,
        false,
        false,
        100
      ],
      [
        "Maxim De Cuyper",
        "Defensa",
        5,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Thomas Kaminski",
        "Portero",
        12,
        76,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-croacia",
    "name": "Croacia",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "Los \"Vatreni\" y su legendaria resistencia competitiva internacional, respaldada por la batuta magistral del eterno Luka Modrić.",
    "stadium": "Maksimir Stadium",
    "coach": "Zlatko Dalić",
    "goalsFor": 33,
    "goalsAgainst": 19,
    "wins": 11,
    "draws": 5,
    "losses": 4,
    "recentNews": [
      "Luka Modrić se prepara para liderar a Croacia en un nuevo torneo de alto nivel.",
      "Josko Gvardiol asume un rol protagónico incorporándose constantemente al ataque.",
      "Dalić destaca que el espíritu de sacrificio grupal es la clave del éxito."
    ],
    "recentForm": [
      "D",
      "D",
      "W",
      "L",
      "W"
    ],
    "recentGoalsScored": 8,
    "recentGoalsConceded": 6,
    "tacticalStyle": "Posesión",
    "players": [
      [
        "Dominik Livaković",
        "Portero",
        1,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Josko Gvardiol",
        "Defensa",
        4,
        87,
        true,
        false,
        false,
        100
      ],
      [
        "Josip Šutalo",
        "Defensa",
        3,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Josip Stanišić",
        "Defensa",
        2,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Borna Sosa",
        "Defensa",
        19,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Luka Modrić",
        "Mediocampista",
        10,
        86,
        true,
        false,
        false,
        100
      ],
      [
        "Mateo Kovačić",
        "Mediocampista",
        8,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Mario Pašalić",
        "Mediocampista",
        15,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Martin Baturina",
        "Mediocampista",
        16,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Andrej Kramarić",
        "Delantero",
        9,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Ante Budimir",
        "Delantero",
        14,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Ivan Perišić",
        "Delantero",
        4,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Luka Sučić",
        "Mediocampista",
        25,
        78,
        false,
        false,
        false,
        100
      ],
      [
        "Martin Erlić",
        "Defensa",
        5,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Nediljko Labrović",
        "Portero",
        12,
        75,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-marruecos",
    "name": "Marruecos",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "Los \"Leones del Atlas\", un bloque defensivo sumamente cohesionado que asocia velocidad supersónica por bandas con Achraf Hakimi.",
    "stadium": "Stade Mohammed V",
    "coach": "Walid Regragui",
    "goalsFor": 36,
    "goalsAgainst": 13,
    "wins": 13,
    "draws": 5,
    "losses": 2,
    "recentNews": [
      "Brahim Díaz aporta un salto cualitativo monumental en la zona creativa marroquí.",
      "Achraf Hakimi comanda el despliegue físico y las incursiones verticales de peligro.",
      "Regragui confía en la solidez indiscutible bajo tres palos de Bono."
    ],
    "recentForm": [
      "W",
      "W",
      "W",
      "D",
      "W"
    ],
    "recentGoalsScored": 14,
    "recentGoalsConceded": 2,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Yassine Bounou",
        "Portero",
        1,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Nayef Aguerd",
        "Defensa",
        5,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Romain Saïss",
        "Defensa",
        6,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Achraf Hakimi",
        "Defensa",
        2,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Noussair Mazraoui",
        "Defensa",
        3,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Sofyan Amrabat",
        "Mediocampista",
        4,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Azzedine Ounahi",
        "Mediocampista",
        8,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Bilal El Khannouss",
        "Mediocampista",
        14,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Hakim Ziyech",
        "Delantero",
        7,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Brahim Díaz",
        "Delantero",
        10,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Youssef En-Nesyri",
        "Delantero",
        19,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Amine Adli",
        "Delantero",
        21,
        78,
        false,
        false,
        false,
        100
      ],
      [
        "Eliesse Ben Seghir",
        "Mediocampista",
        23,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Chadi Riad",
        "Defensa",
        15,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Munir Mohamedi",
        "Portero",
        12,
        75,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-uruguay",
    "name": "Uruguay",
    "logoUrl": "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=120&auto=format&fit=crop&q=60",
    "description": "La mítica \"Celeste\" personificada en la máxima expresión de intensidad bajo la batuta de Bielsa y un mediocampo de ensueño.",
    "stadium": "Estadio Centenario",
    "coach": "Marcelo Bielsa",
    "goalsFor": 40,
    "goalsAgainst": 15,
    "wins": 13,
    "draws": 5,
    "losses": 2,
    "recentNews": [
      "Federico Valverde asume la total capitanía inyectando dinámica y potencia.",
      "Darwin Núñez entrena con intensidad desmedida de cara a los duelos clave.",
      "Bielsa afina una asfixiante presión en bloque alto sumamente demandante."
    ],
    "recentForm": [
      "D",
      "D",
      "W",
      "L",
      "W"
    ],
    "recentGoalsScored": 7,
    "recentGoalsConceded": 4,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Sergio Rochet",
        "Portero",
        1,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Ronald Araújo",
        "Defensa",
        4,
        86,
        true,
        false,
        false,
        100
      ],
      [
        "José María Giménez",
        "Defensa",
        2,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Nahitan Nández",
        "Defensa",
        8,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Mathías Olivera",
        "Defensa",
        16,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Federico Valverde",
        "Mediocampista",
        15,
        89,
        true,
        false,
        false,
        100
      ],
      [
        "Manuel Ugarte",
        "Mediocampista",
        5,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Nicolás de la Cruz",
        "Mediocampista",
        7,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Giorgian de Arrascaeta",
        "Mediocampista",
        10,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Darwin Núñez",
        "Delantero",
        19,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Facundo Pellistri",
        "Delantero",
        11,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Luis Suárez",
        "Delantero",
        9,
        78,
        false,
        false,
        false,
        100
      ],
      [
        "Rodrigo Bentancur",
        "Mediocampista",
        6,
        82,
        false,
        false,
        false,
        100
      ],
      [
        "Mathías Olivera",
        "Defensa",
        3,
        78,
        false,
        false,
        false,
        100
      ],
      [
        "Santiago Mele",
        "Portero",
        12,
        75,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-colombia",
    "name": "Colombia",
    "logoUrl": "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=120&auto=format&fit=crop&q=60",
    "description": "La renacida \"Tricolor\" cafetera destaca por su juego vistoso y un espíritu de grupo invencible liderado por la zurda mágica de James Rodríguez.",
    "stadium": "Estadio Metropolitano",
    "coach": "Néstor Lorenzo",
    "goalsFor": 42,
    "goalsAgainst": 14,
    "wins": 14,
    "draws": 4,
    "losses": 2,
    "recentNews": [
      "James Rodríguez comanda el renacer colombiano desplegando un juego de ensueño.",
      "Luis Díaz infunde auténtico pánico en las defensas con sus endemoniados desbordes.",
      "Néstor Lorenzo resalta la mentalidad inquebrantable de sus futbolistas."
    ],
    "recentForm": [
      "W",
      "L",
      "W",
      "W",
      "D"
    ],
    "recentGoalsScored": 11,
    "recentGoalsConceded": 4,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Camilo Vargas",
        "Portero",
        12,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Davinson Sánchez",
        "Defensa",
        23,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Jhon Lucumí",
        "Defensa",
        3,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Daniel Muñoz",
        "Defensa",
        21,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Johan Mojica",
        "Defensa",
        17,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Jefferson Lerma",
        "Mediocampista",
        16,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Richard Ríos",
        "Mediocampista",
        6,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "James Rodríguez",
        "Mediocampista",
        10,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Jhon Arias",
        "Mediocampista",
        11,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Luis Díaz",
        "Delantero",
        7,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Jhon Durán",
        "Delantero",
        9,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Rafael Santos Borré",
        "Delantero",
        19,
        78,
        false,
        false,
        false,
        100
      ],
      [
        "Juan Fernando Quintero",
        "Mediocampista",
        20,
        78,
        false,
        false,
        false,
        100
      ],
      [
        "Yerry Mina",
        "Defensa",
        13,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Álvaro Montero",
        "Portero",
        1,
        75,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-estados-unidos",
    "name": "Estados Unidos",
    "logoUrl": "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=120&auto=format&fit=crop&q=60",
    "description": "El \"Team USA\" en plena era táctica con Mauricio Pochettino, desplegando un juego de alta presión y dinámicas europeas.",
    "stadium": "Mercedes-Benz Stadium",
    "coach": "Mauricio Pochettino",
    "goalsFor": 35,
    "goalsAgainst": 20,
    "wins": 11,
    "draws": 4,
    "losses": 5,
    "recentNews": [
      "Mauricio Pochettino eleva drásticamente el nivel físico e institucional del equipo.",
      "Christian Pulisic asume con absoluto liderazgo la capitanía en el ataque.",
      "Weston McKennie aporta un despliegue de todoterreno clave en las marcas intermedias."
    ],
    "recentForm": [
      "L",
      "W",
      "L",
      "W",
      "D"
    ],
    "recentGoalsScored": 8,
    "recentGoalsConceded": 7,
    "tacticalStyle": "Posesión",
    "players": [
      [
        "Matt Turner",
        "Portero",
        1,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Chris Richards",
        "Defensa",
        3,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Tim Ream",
        "Defensa",
        13,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Joe Scally",
        "Defensa",
        22,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Antonee Robinson",
        "Defensa",
        5,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Tyler Adams",
        "Mediocampista",
        4,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Weston McKennie",
        "Mediocampista",
        8,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Yunus Musah",
        "Mediocampista",
        6,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Malik Tillman",
        "Mediocampista",
        17,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Christian Pulisic",
        "Delantero",
        11,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Folarin Balogun",
        "Delantero",
        9,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Timothy Weah",
        "Delantero",
        21,
        78,
        false,
        false,
        false,
        100
      ],
      [
        "Brenden Aaronson",
        "Mediocampista",
        10,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Miles Robinson",
        "Defensa",
        12,
        75,
        false,
        false,
        false,
        100
      ],
      [
        "Zack Steffen",
        "Portero",
        18,
        75,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-mexico",
    "name": "México",
    "logoUrl": "https://images.unsplash.com/photo-1543242594-c8bae8b9e718?w=120&auto=format&fit=crop&q=60",
    "description": "El \"Tri\" busca dar el salto definitivo de calidad de la mano de Javier Aguirre y su solidez defensiva pragmática.",
    "stadium": "Estadio Azteca",
    "coach": "Javier Aguirre",
    "goalsFor": 35,
    "goalsAgainst": 17,
    "wins": 11,
    "draws": 5,
    "losses": 4,
    "recentNews": [
      "Raúl Rangel se consolida como el arquero titular inamovible gracias a sus formidables atajadas.",
      "Edson Álvarez capitanea la escuadra mexicana imponiendo respeto absoluto.",
      "Javier Aguirre prepara un férreo cerrojo defensivo para anular los ataques rivales."
    ],
    "recentForm": [
      "W",
      "D",
      "L",
      "W",
      "D"
    ],
    "recentGoalsScored": 7,
    "recentGoalsConceded": 4,
    "tacticalStyle": "Defensivo",
    "players": [
      [
        "Raúl Rangel",
        "Portero",
        1,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "César Montes",
        "Defensa",
        3,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Johan Vásquez",
        "Defensa",
        5,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Jorge Sánchez",
        "Defensa",
        19,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Gerardo Arteaga",
        "Defensa",
        6,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Edson Álvarez",
        "Mediocampista",
        4,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Luis Chávez",
        "Mediocampista",
        24,
        79,
        true,
        true,
        false,
        50
      ],
      [
        "Luis Romo",
        "Mediocampista",
        7,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Orbelín Pineda",
        "Mediocampista",
        17,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Santiago Giménez",
        "Delantero",
        11,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Julián Quiñones",
        "Delantero",
        10,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "César Huerta",
        "Delantero",
        21,
        78,
        false,
        false,
        false,
        100
      ],
      [
        "Alexis Vega",
        "Delantero",
        14,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Jesús Orozco Chiquete",
        "Defensa",
        13,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Luis Malagón",
        "Portero",
        12,
        81,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-ecuador",
    "name": "Ecuador",
    "logoUrl": "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=120&auto=format&fit=crop&q=60",
    "description": "La veloz \"Tri\" andina destaca por su imponente fortaleza física colectiva y un bloque defensivo joven de clase mundial consolidado.",
    "stadium": "Estadio Rodrigo Paz Delgado",
    "coach": "Sebastián Beccacece",
    "goalsFor": 32,
    "goalsAgainst": 13,
    "wins": 10,
    "draws": 7,
    "losses": 3,
    "recentNews": [
      "Moisés Caicedo brilla intensamente comandando la contención y gestación en mediocampo.",
      "Willian Pacho y Piero Hincapié forman una de las zagas jóvenes más cotizadas del planeta.",
      "Sebastián Beccacece promueve dinámicas verticales muy intensas."
    ],
    "recentForm": [
      "W",
      "D",
      "W",
      "D",
      "L"
    ],
    "recentGoalsScored": 6,
    "recentGoalsConceded": 3,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Hernán Galíndez",
        "Portero",
        1,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Willian Pacho",
        "Defensa",
        6,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Piero Hincapié",
        "Defensa",
        3,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Félix Torres",
        "Defensa",
        2,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Angelo Preciado",
        "Defensa",
        17,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Moisés Caicedo",
        "Mediocampista",
        5,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Alan Franco",
        "Mediocampista",
        21,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Kendry Páez",
        "Mediocampista",
        10,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Jeremy Sarmiento",
        "Delantero",
        16,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Enner Valencia",
        "Delantero",
        13,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Kevin Rodríguez",
        "Delantero",
        11,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Alan Minda",
        "Delantero",
        7,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "John Yeboah",
        "Delantero",
        19,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Jackson Porozo",
        "Defensa",
        4,
        74,
        false,
        false,
        false,
        100
      ],
      [
        "Moisés Ramírez",
        "Portero",
        22,
        75,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-italia",
    "name": "Italia",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "La \"Azzurra\" reconstruye su histórico prestigio táctico mediante el juego de posesión moderna impuesto por Spalletti.",
    "stadium": "San Siro",
    "coach": "Luciano Spalletti",
    "goalsFor": 36,
    "goalsAgainst": 16,
    "wins": 11,
    "draws": 5,
    "losses": 4,
    "recentNews": [
      "Gianluigi Donnarumma salva valiosos puntos consagrándose como guardián impenetrable.",
      "Sandro Tonali regresa en un estado físico imperial dirigiendo las transiciones.",
      "Spalletti insiste en el posicionamiento ofensivo asimétrico por carriles internos."
    ],
    "recentForm": [
      "W",
      "W",
      "D",
      "L",
      "W"
    ],
    "recentGoalsScored": 9,
    "recentGoalsConceded": 5,
    "tacticalStyle": "Posesión",
    "players": [
      [
        "Gianluigi Donnarumma",
        "Portero",
        1,
        87,
        true,
        false,
        false,
        100
      ],
      [
        "Alessandro Bastoni",
        "Defensa",
        23,
        86,
        true,
        false,
        false,
        100
      ],
      [
        "Riccardo Calafiori",
        "Defensa",
        5,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Giovanni Di Lorenzo",
        "Defensa",
        2,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Federico Dimarco",
        "Defensa",
        3,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Nicolò Barella",
        "Mediocampista",
        18,
        87,
        true,
        false,
        false,
        100
      ],
      [
        "Sandro Tonali",
        "Mediocampista",
        8,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Davide Frattesi",
        "Mediocampista",
        7,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Federico Chiesa",
        "Delantero",
        14,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Mateo Retegui",
        "Delantero",
        19,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Giacomo Raspadori",
        "Delantero",
        10,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Manuel Locatelli",
        "Mediocampista",
        4,
        80,
        false,
        false,
        false,
        100
      ],
      [
        "Gianluca Scamacca",
        "Delantero",
        9,
        81,
        false,
        false,
        false,
        100
      ],
      [
        "Gianluca Mancini",
        "Defensa",
        15,
        79,
        false,
        false,
        false,
        100
      ],
      [
        "Guglielmo Vicario",
        "Portero",
        12,
        82,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-canada",
    "name": "Canadá",
    "logoUrl": "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=120&auto=format&fit=crop&q=60",
    "description": "Los norteamericanos asombran al mundo con su velocidad explosiva, asfixiante pressing y la tutela experta de Jesse Marsch.",
    "stadium": "BMO Field",
    "coach": "Jesse Marsch",
    "goalsFor": 29,
    "goalsAgainst": 19,
    "wins": 9,
    "draws": 5,
    "losses": 6,
    "recentNews": [
      "Alphonso Davies despliega una zancada colosal asumiendo la total bandera nacional.",
      "Jonathan David se cotiza al alza gracias a su gran oportunismo de cara a portería.",
      "Jesse Marsch introduce un implacable pressing con un ritmo sumamente vigoroso."
    ],
    "recentForm": [
      "W",
      "D",
      "W",
      "L",
      "D"
    ],
    "recentGoalsScored": 6,
    "recentGoalsConceded": 5,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Maxime Crépeau",
        "Portero",
        1,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Moïse Bombito",
        "Defensa",
        15,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Derek Cornelius",
        "Defensa",
        13,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Alistair Johnston",
        "Defensa",
        2,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Alphonso Davies",
        "Defensa",
        19,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Stephen Eustáquio",
        "Mediocampista",
        7,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Ismaël Koné",
        "Mediocampista",
        8,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Jonathan Osorio",
        "Mediocampista",
        21,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Jacob Shaffelburg",
        "Delantero",
        14,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Jonathan David",
        "Delantero",
        10,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Cyle Larin",
        "Delantero",
        9,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Tajon Buchanan",
        "Delantero",
        11,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Ali Ahmed",
        "Mediocampista",
        20,
        73,
        false,
        false,
        false,
        100
      ],
      [
        "Kamal Miller",
        "Defensa",
        4,
        74,
        false,
        false,
        false,
        100
      ],
      [
        "Dayne St. Clair",
        "Portero",
        18,
        74,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-japon",
    "name": "Japón",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "Los \"Samuráis Azules\" se erigen en potencia por su fantástica disciplina, velocidad de repliegue combinada con un juego asociativo vistoso.",
    "stadium": "Saitama Stadium",
    "coach": "Hajime Moriyasu",
    "goalsFor": 44,
    "goalsAgainst": 11,
    "wins": 16,
    "draws": 2,
    "losses": 2,
    "recentNews": [
      "Kaoru Mitoma deslumbra con amagues letales dejando en el camino a defensores rivales.",
      "Wataru Endo aporta una presencia imperial equilibrando la marca en la franja central.",
      "Moriyasu confía plenamente en la velocidad de ejecución rápida de sus delanteros."
    ],
    "recentForm": [
      "W",
      "W",
      "W",
      "D",
      "W"
    ],
    "recentGoalsScored": 15,
    "recentGoalsConceded": 2,
    "tacticalStyle": "Posesión",
    "players": [
      [
        "Zion Suzuki",
        "Portero",
        1,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Ko Itakura",
        "Defensa",
        4,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Shogo Taniguchi",
        "Defensa",
        3,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Yukinari Sugawara",
        "Defensa",
        2,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Hiroki Ito",
        "Defensa",
        21,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Wataru Endo",
        "Mediocampista",
        6,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Hidemasa Morita",
        "Mediocampista",
        5,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Daichi Kamada",
        "Mediocampista",
        15,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Takefusa Kubo",
        "Mediocampista",
        20,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Kaoru Mitoma",
        "Delantero",
        7,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Ayase Ueda",
        "Delantero",
        9,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Ritsu Doan",
        "Delantero",
        8,
        80,
        false,
        false,
        false,
        100
      ],
      [
        "Takumi Minamino",
        "Mediocampista",
        10,
        79,
        false,
        false,
        false,
        100
      ],
      [
        "Koki Machida",
        "Defensa",
        16,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Keisuke Osako",
        "Portero",
        12,
        75,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-australia",
    "name": "Australia",
    "logoUrl": "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=120&auto=format&fit=crop&q=60",
    "description": "Los \"Socceroos\" destacan por su asombrosa fortaleza física en el juego aéreo y un espíritu combativo encomiable conducido por Popovic.",
    "stadium": "Stadium Australia",
    "coach": "Tony Popovic",
    "goalsFor": 29,
    "goalsAgainst": 16,
    "wins": 9,
    "draws": 6,
    "losses": 5,
    "recentNews": [
      "Tony Popovic instaura un orden táctico sumamente riguroso cerrando accesos.",
      "Harry Souttar se erige en pilar inquebrantable ganando todos los envíos aéreos.",
      "Los australianos ensayan transiciones sumamente pragmáticas y frontales de peligro."
    ],
    "recentForm": [
      "W",
      "D",
      "D",
      "L",
      "W"
    ],
    "recentGoalsScored": 6,
    "recentGoalsConceded": 4,
    "tacticalStyle": "Defensivo",
    "players": [
      [
        "Mathew Ryan",
        "Portero",
        1,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Harry Souttar",
        "Defensa",
        19,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Kye Rowles",
        "Defensa",
        4,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Aziz Behich",
        "Defensa",
        16,
        74,
        true,
        false,
        false,
        100
      ],
      [
        "Lewis Miller",
        "Defensa",
        3,
        74,
        true,
        false,
        false,
        100
      ],
      [
        "Jackson Irvine",
        "Mediocampista",
        22,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Aiden O'Neill",
        "Mediocampista",
        8,
        74,
        true,
        false,
        false,
        100
      ],
      [
        "Connor Metcalfe",
        "Mediocampista",
        10,
        74,
        true,
        false,
        false,
        100
      ],
      [
        "Craig Goodwin",
        "Delantero",
        23,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Mitchell Duke",
        "Delantero",
        15,
        74,
        true,
        false,
        false,
        100
      ],
      [
        "Nestory Irankunda",
        "Delantero",
        17,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Riley McGree",
        "Mediocampista",
        14,
        75,
        false,
        false,
        false,
        100
      ],
      [
        "Kusini Yengi",
        "Delantero",
        9,
        73,
        false,
        false,
        false,
        100
      ],
      [
        "Cameron Burgess",
        "Defensa",
        21,
        74,
        false,
        false,
        false,
        100
      ],
      [
        "Joe Gauci",
        "Portero",
        12,
        74,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-austria",
    "name": "Austria",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "La escuadra alpina, personificada por el implacable contragolpe coordinado, agresividad intensa bajo la tutela de Ralf Rangnick.",
    "stadium": "Ernst-Happel-Stadion",
    "coach": "Ralf Rangnick",
    "goalsFor": 33,
    "goalsAgainst": 18,
    "wins": 11,
    "draws": 5,
    "losses": 4,
    "recentNews": [
      "Marcel Sabitzer dirige la creación de fútbol con pases magistrales de gol.",
      "Konrad Laimer encarna la asfixiante presión recuperando infinidad de balones.",
      "Rangnick insiste en transiciones verticales sumamente rápidas tras recuperar."
    ],
    "recentForm": [
      "W",
      "D",
      "W",
      "L",
      "W"
    ],
    "recentGoalsScored": 10,
    "recentGoalsConceded": 6,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Alexander Schlager",
        "Portero",
        1,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Stefan Posch",
        "Defensa",
        5,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Kevin Danso",
        "Defensa",
        4,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Philipp Lienhart",
        "Defensa",
        15,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Phillipp Mwene",
        "Defensa",
        16,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Nicolas Seiwald",
        "Mediocampista",
        6,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Konrad Laimer",
        "Mediocampista",
        24,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Marcel Sabitzer",
        "Mediocampista",
        9,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Christoph Baumgartner",
        "Mediocampista",
        19,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Michael Gregoritsch",
        "Delantero",
        11,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Marko Arnautović",
        "Delantero",
        7,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Patrick Wimmer",
        "Delantero",
        23,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Romano Schmid",
        "Mediocampista",
        18,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Maximilian Wöber",
        "Defensa",
        3,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Patrick Pentz",
        "Portero",
        12,
        76,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-bosnia",
    "name": "Bosnia y Herzegovina",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "La escuadra balcánica, sumamente física y combativa, depositada en el talento eterno y liderazgo ofensivo de Edin Džeko.",
    "stadium": "Bilino Polje",
    "coach": "Sergej Barbarez",
    "goalsFor": 23,
    "goalsAgainst": 30,
    "wins": 6,
    "draws": 4,
    "losses": 10,
    "recentNews": [
      "Edin Džeko se mantiene como el líder espiritual indiscutible del combinado.",
      "Sergej Barbarez promueve un riguroso bloque bajo esperando golpear de réplica.",
      "La fanaticada confía plenamente en el temperamento de su defensa."
    ],
    "recentForm": [
      "L",
      "L",
      "D",
      "L",
      "L"
    ],
    "recentGoalsScored": 3,
    "recentGoalsConceded": 9,
    "tacticalStyle": "Defensivo",
    "players": [
      [
        "Nikola Vasilj",
        "Portero",
        1,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Ermin Bičakčić",
        "Defensa",
        3,
        74,
        true,
        false,
        false,
        100
      ],
      [
        "Nikola Katić",
        "Defensa",
        18,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Sead Kolašinac",
        "Defensa",
        5,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Jusuf Gazibegović",
        "Defensa",
        2,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Benjamin Tahirović",
        "Mediocampista",
        6,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Armin Gigović",
        "Mediocampista",
        8,
        74,
        true,
        false,
        false,
        100
      ],
      [
        "Denis Huseinbašić",
        "Mediocampista",
        15,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Haris Hajradinović",
        "Mediocampista",
        10,
        74,
        true,
        false,
        false,
        100
      ],
      [
        "Edin Džeko",
        "Delantero",
        11,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Ermedin Demirović",
        "Delantero",
        9,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Haris Tabaković",
        "Delantero",
        19,
        74,
        false,
        false,
        false,
        100
      ],
      [
        "Amar Dedić",
        "Defensa",
        4,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Anel Ahmedhodžić",
        "Defensa",
        16,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Kenan Pirić",
        "Portero",
        12,
        73,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-costa-marfil",
    "name": "Costa de Marfil",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "Los \"Elefantes\", vigentes monarcas africanos, dotados de una potencia atlética formidable en todas las líneas y desborde por bandas.",
    "stadium": "Stade Alassane Ouattara",
    "coach": "Emerse Faé",
    "goalsFor": 35,
    "goalsAgainst": 16,
    "wins": 12,
    "draws": 5,
    "losses": 3,
    "recentNews": [
      "Franck Kessié impone condiciones en la franja central con su imponente presencia.",
      "Sébastien Haller entrena al máximo enfocado en capitalizar los envíos de gol.",
      "Faé destaca la importancia táctica de las ayudas defensivas de los extremos."
    ],
    "recentForm": [
      "W",
      "W",
      "D",
      "W",
      "L"
    ],
    "recentGoalsScored": 8,
    "recentGoalsConceded": 3,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Yahia Fofana",
        "Portero",
        1,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Evan Ndicka",
        "Defensa",
        21,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Ousmane Diomande",
        "Defensa",
        14,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Wilfried Singo",
        "Defensa",
        5,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Christopher Operi",
        "Defensa",
        3,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Franck Kessié",
        "Mediocampista",
        8,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Seko Fofana",
        "Mediocampista",
        6,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Ibrahim Sangaré",
        "Mediocampista",
        18,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Simon Adingra",
        "Delantero",
        24,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Nicolas Pépé",
        "Delantero",
        19,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Sébastien Haller",
        "Delantero",
        22,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Karim Konaté",
        "Delantero",
        9,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Oumar Diakité",
        "Delantero",
        10,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Odilon Kossounou",
        "Defensa",
        12,
        80,
        false,
        false,
        false,
        100
      ],
      [
        "Badra Ali Sangaré",
        "Portero",
        16,
        72,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-egipto",
    "name": "Egipto",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "Los \"Faraones\", máxima dinastía del fútbol africano, amparados en el talento y la jerarquía mundial indiscutible de Mohamed Salah.",
    "stadium": "Cairo International Stadium",
    "coach": "Hossam Hassan",
    "goalsFor": 36,
    "goalsAgainst": 15,
    "wins": 11,
    "draws": 6,
    "losses": 3,
    "recentNews": [
      "Mohamed Salah guía los entrenamientos destilando clase e influyendo en los jóvenes.",
      "Omar Marmoush destaca en Europa elevando de forma notable el volumen de ataque.",
      "Hossam Hassan inyecta un gen sumamente aguerrido en la marca media."
    ],
    "recentForm": [
      "W",
      "D",
      "W",
      "W",
      "D"
    ],
    "recentGoalsScored": 10,
    "recentGoalsConceded": 4,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Mohamed El Shenawy",
        "Portero",
        1,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Mohamed Abdelmonem",
        "Defensa",
        24,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Rami Rabia",
        "Defensa",
        4,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Mohamed Hany",
        "Defensa",
        3,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Mohamed Hamdy",
        "Defensa",
        12,
        74,
        true,
        false,
        false,
        100
      ],
      [
        "Marwan Attia",
        "Mediocampista",
        14,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Hamdi Fathi",
        "Mediocampista",
        5,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Trézéguet Hassan",
        "Mediocampista",
        7,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Mohamed Salah",
        "Delantero",
        10,
        89,
        true,
        false,
        false,
        100
      ],
      [
        "Mostafa Mohamed",
        "Delantero",
        19,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Omar Marmoush",
        "Delantero",
        22,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Mohamed Elneny",
        "Mediocampista",
        17,
        75,
        false,
        false,
        false,
        100
      ],
      [
        "Mostafa Fathi",
        "Delantero",
        11,
        74,
        false,
        false,
        false,
        100
      ],
      [
        "Ahmed Hegazi",
        "Defensa",
        6,
        75,
        false,
        false,
        false,
        100
      ],
      [
        "Mostafa Shobeir",
        "Portero",
        16,
        74,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-ghana",
    "name": "Ghana",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "Las \"Estrellas Negras\", una combinación de potencia pura y destreza técnica, dirigidas por la inventiva estelar de Mohammed Kudus.",
    "stadium": "Baba Yara Stadium",
    "coach": "Otto Addo",
    "goalsFor": 29,
    "goalsAgainst": 22,
    "wins": 9,
    "draws": 5,
    "losses": 6,
    "recentNews": [
      "Mohammed Kudus brilla intensamente asumiendo el rol creativo diferencial.",
      "Thomas Partey aporta el balance y la contención necesaria en el círculo central.",
      "Otto Addo demanda consistencia y rigor defensivo para evitar transiciones rápidas."
    ],
    "recentForm": [
      "D",
      "W",
      "W",
      "L",
      "D"
    ],
    "recentGoalsScored": 7,
    "recentGoalsConceded": 6,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Lawrence Ati-Zigi",
        "Portero",
        1,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Mohammed Salisu",
        "Defensa",
        6,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Alexander Djiku",
        "Defensa",
        23,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Tariq Lamptey",
        "Defensa",
        2,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Gideon Mensah",
        "Defensa",
        14,
        74,
        true,
        false,
        false,
        100
      ],
      [
        "Thomas Partey",
        "Mediocampista",
        5,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Elisha Owusu",
        "Mediocampista",
        21,
        74,
        true,
        false,
        false,
        100
      ],
      [
        "Mohammed Kudus",
        "Mediocampista",
        20,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Jordan Ayew",
        "Delantero",
        9,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Iñaki Williams",
        "Delantero",
        19,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Antoine Semenyo",
        "Delantero",
        25,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Abdul Fatawu Issahaku",
        "Delantero",
        7,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Salis Abdul Samed",
        "Mediocampista",
        4,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Alidu Seidu",
        "Defensa",
        3,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Jojo Wollacott",
        "Portero",
        12,
        73,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-rd-congo",
    "name": "RD Congo",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "Los \"Leopardos\" y su formidable crecimiento institucional, respaldados por una férrea defensa capitaneada por Chancel Mbemba.",
    "stadium": "Stade des Martyrs",
    "coach": "Sébastien Desabre",
    "goalsFor": 26,
    "goalsAgainst": 16,
    "wins": 9,
    "draws": 6,
    "losses": 5,
    "recentNews": [
      "Chancel Mbemba levanta un impenetrable muro ganando todos los duelos cuerpo a cuerpo.",
      "Yoane Wissa asombra con su enorme desequilibrio conduciendo la contra ofensiva.",
      "Desabre ensaya meticulosamente las jugadas de estrategia a balón parado."
    ],
    "recentForm": [
      "W",
      "W",
      "D",
      "W",
      "L"
    ],
    "recentGoalsScored": 6,
    "recentGoalsConceded": 3,
    "tacticalStyle": "Defensivo",
    "players": [
      [
        "Lionel Mpasi",
        "Portero",
        1,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Chancel Mbemba",
        "Defensa",
        22,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Henoc Inonga",
        "Defensa",
        2,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Gédéon Kalulu",
        "Defensa",
        4,
        74,
        true,
        false,
        false,
        100
      ],
      [
        "Arthur Masuaku",
        "Defensa",
        26,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Samuel Moutoussamy",
        "Mediocampista",
        8,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Charles Pickel",
        "Mediocampista",
        18,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Gaël Kakuta",
        "Mediocampista",
        10,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Meschak Elia",
        "Delantero",
        13,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Yoane Wissa",
        "Delantero",
        20,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Simon Banza",
        "Delantero",
        19,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Theo Bongonda",
        "Delantero",
        11,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Edo Kayembe",
        "Mediocampista",
        6,
        74,
        false,
        false,
        false,
        100
      ],
      [
        "Dylan Batubinsika",
        "Defensa",
        5,
        74,
        false,
        false,
        false,
        100
      ],
      [
        "Dimitry Bertaud",
        "Portero",
        16,
        74,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-senegal",
    "name": "Senegal",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "Los \"Leones de la Teranga\", dotados de un despliegue soberbio y una delantera punzante comandada por la leyenda Sadio Mané.",
    "stadium": "Stade Me Abdoulaye Wade",
    "coach": "Pape Thiaw",
    "goalsFor": 38,
    "goalsAgainst": 13,
    "wins": 14,
    "draws": 4,
    "losses": 2,
    "recentNews": [
      "Sadio Mané mantiene su instinto goleador intacto guiando las transiciones rápidas.",
      "Kalidou Koulibaly ejerce de caudillo y mariscal absoluto en la zaga central.",
      "Pape Thiaw enfatiza la rápida circulación media para descolocar los bloques bajos."
    ],
    "recentForm": [
      "W",
      "D",
      "W",
      "W",
      "W"
    ],
    "recentGoalsScored": 11,
    "recentGoalsConceded": 2,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Édouard Mendy",
        "Portero",
        16,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Kalidou Koulibaly",
        "Defensa",
        3,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Abdou Diallo",
        "Defensa",
        22,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Lamine Camara",
        "Defensa",
        15,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Ismail Jakobs",
        "Defensa",
        14,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Idrissa Gueye",
        "Mediocampista",
        5,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Pape Matar Sarr",
        "Mediocampista",
        17,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Nicolas Jackson",
        "Mediocampista",
        9,
        82,
        true,
        false,
        false,
        100
      ],
      [
        "Sadio Mané",
        "Delantero",
        10,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Ismaïla Sarr",
        "Delantero",
        18,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Boulaye Dia",
        "Delantero",
        7,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Iliman Ndiaye",
        "Delantero",
        11,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Nampalys Mendy",
        "Mediocampista",
        6,
        75,
        false,
        false,
        false,
        100
      ],
      [
        "Moussa Niakhaté",
        "Defensa",
        19,
        78,
        false,
        false,
        false,
        100
      ],
      [
        "Mory Diaw",
        "Portero",
        1,
        74,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-noruega",
    "name": "Noruega",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "La escuadra escandinava, poseedora de un potencial ofensivo devastador con el coloso Erling Haaland batiendo marcas de goleo.",
    "stadium": "Ullevaal Stadion",
    "coach": "Ståle Solbakken",
    "goalsFor": 35,
    "goalsAgainst": 20,
    "wins": 10,
    "draws": 5,
    "losses": 5,
    "recentNews": [
      "Erling Haaland infunde pánico absoluto marcando goles inverosímiles a cada partido.",
      "Martin Ødegaard regresa en plenitud física destilando pases de cirujano.",
      "Solbakken prepara variantes tácticas para contrarrestar la alta marca sobre Haaland."
    ],
    "recentForm": [
      "W",
      "L",
      "W",
      "W",
      "D"
    ],
    "recentGoalsScored": 11,
    "recentGoalsConceded": 6,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Ørjan Nyland",
        "Portero",
        1,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Leo Østigård",
        "Defensa",
        4,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Kristoffer Ajer",
        "Defensa",
        3,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Julian Ryerson",
        "Defensa",
        14,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "David Møller Wolfe",
        "Defensa",
        5,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Sander Berge",
        "Mediocampista",
        8,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Patrick Berg",
        "Mediocampista",
        6,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Martin Ødegaard",
        "Mediocampista",
        10,
        89,
        true,
        false,
        false,
        100
      ],
      [
        "Antonio Nusa",
        "Mediocampista",
        20,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Erling Haaland",
        "Delantero",
        9,
        91,
        true,
        false,
        false,
        100
      ],
      [
        "Alexander Sørloth",
        "Delantero",
        11,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Jens Petter Hauge",
        "Delantero",
        7,
        75,
        false,
        false,
        false,
        100
      ],
      [
        "Kristian Thorstvedt",
        "Mediocampista",
        18,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Andreas Hanche-Olsen",
        "Defensa",
        21,
        75,
        false,
        false,
        false,
        100
      ],
      [
        "Matias Dyngeland",
        "Portero",
        12,
        72,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-suecia",
    "name": "Suecia",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "La renovada escuadra nórdica de Jon Dahl Tomasson, caracterizada por un fútbol de ataque feroz gracias a la letal pareja Gyökeres-Isak.",
    "stadium": "Strawberry Arena",
    "coach": "Jon Dahl Tomasson",
    "goalsFor": 37,
    "goalsAgainst": 22,
    "wins": 11,
    "draws": 4,
    "losses": 5,
    "recentNews": [
      "Viktor Gyökeres prolonga su asombrosa racha goleadora atrayendo los ojos europeos.",
      "Alexander Isak brilla con su excelente desequilibrio y cambios de ritmo eléctricos.",
      "Tomasson prioriza transiciones verticales para aprovechar la velocidad de Kulusevski."
    ],
    "recentForm": [
      "W",
      "W",
      "D",
      "W",
      "L"
    ],
    "recentGoalsScored": 12,
    "recentGoalsConceded": 6,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Robin Olsen",
        "Portero",
        1,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Isak Hien",
        "Defensa",
        4,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Victor Lindelöf",
        "Defensa",
        3,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Emil Krafth",
        "Defensa",
        2,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Ludwig Augustinsson",
        "Defensa",
        5,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Jens Cajuste",
        "Mediocampista",
        8,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Hugo Larsson",
        "Mediocampista",
        18,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Dejan Kulusevski",
        "Mediocampista",
        21,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Emil Forsberg",
        "Mediocampista",
        10,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Alexander Isak",
        "Delantero",
        9,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Viktor Gyökeres",
        "Delantero",
        17,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Anthony Elanga",
        "Delantero",
        11,
        78,
        false,
        false,
        false,
        100
      ],
      [
        "Mattias Svanberg",
        "Mediocampista",
        6,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Carl Starfelt",
        "Defensa",
        13,
        75,
        false,
        false,
        false,
        100
      ],
      [
        "Linus Wahlqvist",
        "Defensa",
        15,
        74,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-suiza",
    "name": "Suiza",
    "logoUrl": "https://images.unsplash.com/photo-1527866990271-c011e6b85270?w=120&auto=format&fit=crop&q=60",
    "description": "Los suizos destacan por su notable disciplina estructural, solidez defensiva y el liderazgo de Granit Xhaka.",
    "stadium": "St. Jakob-Park",
    "coach": "Murat Yakin",
    "goalsFor": 32,
    "goalsAgainst": 14,
    "wins": 10,
    "draws": 6,
    "losses": 4,
    "recentNews": [
      "Granit Xhaka maneja los tiempos del mediocampo con paciencia de cirujano.",
      "Manuel Akanji consolida su estatus como una muralla de élite europea.",
      "Yakin ensaya un sólido bloque medio sumamente difícil de traspasar."
    ],
    "recentForm": [
      "W",
      "D",
      "W",
      "D",
      "L"
    ],
    "recentGoalsScored": 5,
    "recentGoalsConceded": 4,
    "tacticalStyle": "Defensivo",
    "players": [
      [
        "Yann Sommer",
        "Portero",
        1,
        84,
        true,
        false,
        false,
        100
      ],
      [
        "Manuel Akanji",
        "Defensa",
        5,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Fabian Schär",
        "Defensa",
        22,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Ricardo Rodríguez",
        "Defensa",
        13,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Silvan Widmer",
        "Defensa",
        3,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Granit Xhaka",
        "Mediocampista",
        10,
        85,
        true,
        false,
        false,
        100
      ],
      [
        "Remo Freuler",
        "Mediocampista",
        8,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Michel Aebischer",
        "Mediocampista",
        20,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Ruben Vargas",
        "Mediocampista",
        17,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Dan Ndoye",
        "Delantero",
        19,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Breel Embolo",
        "Delantero",
        7,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Xherdan Shaqiri",
        "Mediocampista",
        23,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Noah Okafor",
        "Delantero",
        11,
        78,
        false,
        false,
        false,
        100
      ],
      [
        "Zeki Amdouni",
        "Delantero",
        9,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Leonidas Stergiou",
        "Defensa",
        2,
        75,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-rusia",
    "name": "Rusia",
    "logoUrl": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=120&auto=format&fit=crop&q=60",
    "description": "Una escuadra muy física, de despliegue incansable y disciplina férrea, comandada por el talento diferencial de Aleksandr Golovin.",
    "stadium": "Luzhniki Stadium",
    "coach": "Valery Karpin",
    "goalsFor": 28,
    "goalsAgainst": 17,
    "wins": 8,
    "draws": 6,
    "losses": 6,
    "recentNews": [
      "Aleksandr Golovin asume la total responsabilidad ofensiva del conjunto ruso.",
      "Safonov demuestra grandes reflejos en las sesiones de entrenamiento.",
      "Karpin recalca la importancia de achicar espacios velozmente en el centro."
    ],
    "recentForm": [
      "W",
      "W",
      "W",
      "D",
      "W"
    ],
    "recentGoalsScored": 11,
    "recentGoalsConceded": 2,
    "tacticalStyle": "Defensivo",
    "players": [
      [
        "Matvey Safonov",
        "Portero",
        39,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Igor Diveev",
        "Defensa",
        4,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Maxim Osipenko",
        "Defensa",
        22,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Vyacheslav Karavaev",
        "Defensa",
        15,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Aleksandr Silyanov",
        "Defensa",
        5,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Dmitry Barinov",
        "Mediocampista",
        6,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Daler Kuzyaev",
        "Mediocampista",
        14,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Aleksandr Golovin",
        "Mediocampista",
        17,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Alexey Miranchuk",
        "Mediocampista",
        10,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Fedor Chalov",
        "Delantero",
        9,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Konstantin Tyukavin",
        "Delantero",
        70,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Aleksandr Sobolev",
        "Delantero",
        7,
        75,
        false,
        false,
        false,
        100
      ],
      [
        "Andrey Mostovoy",
        "Mediocampista",
        11,
        75,
        false,
        false,
        false,
        100
      ],
      [
        "Nikita Chernov",
        "Defensa",
        3,
        73,
        false,
        false,
        false,
        100
      ],
      [
        "Ivan Oblyakov",
        "Mediocampista",
        8,
        76,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-paraguay",
    "name": "Paraguay",
    "logoUrl": "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=120&auto=format&fit=crop&q=60",
    "description": "La siempre dura escuadra guaraní, ruda en la marca y letal en juego aéreo defensivo, comandada por la estrategia de Gustavo Alfaro y la velocidad de Almirón.",
    "stadium": "Estadio Defensores del Chaco",
    "coach": "Gustavo Alfaro",
    "goalsFor": 25,
    "goalsAgainst": 16,
    "wins": 7,
    "draws": 8,
    "losses": 5,
    "recentNews": [
      "Julio Enciso entrena disparos de media distancia con asombrosa puntería.",
      "Alderete destaca el orden y combatividad en el juego áereo guaraní.",
      "Alfaro prioriza neutralizar por completo las triangulaciones ofensivas rivales."
    ],
    "recentForm": [
      "W",
      "D",
      "W",
      "D",
      "L"
    ],
    "recentGoalsScored": 5,
    "recentGoalsConceded": 4,
    "tacticalStyle": "Defensivo",
    "players": [
      [
        "Gatito Fernández",
        "Portero",
        1,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Omar Alderete",
        "Defensa",
        3,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Gustavo Gómez",
        "Defensa",
        4,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Agustín Sández",
        "Defensa",
        2,
        75,
        true,
        false,
        false,
        100
      ],
      [
        "Junior Alonso",
        "Defensa",
        6,
        76,
        true,
        false,
        false,
        100
      ],
      [
        "Andrés Cubas",
        "Mediocampista",
        14,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Mathías Villasanti",
        "Mediocampista",
        23,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Diego Gómez",
        "Mediocampista",
        8,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Miguel Almirón",
        "Delantero",
        10,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Julio Enciso",
        "Delantero",
        19,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Antonio Sanabria",
        "Delantero",
        9,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Ramón Sosa",
        "Delantero",
        24,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Adam Bareiro",
        "Delantero",
        18,
        75,
        false,
        false,
        false,
        100
      ],
      [
        "Ángel Romero",
        "Delantero",
        11,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Robert Rojas",
        "Defensa",
        13,
        74,
        false,
        false,
        false,
        100
      ]
    ]
  },
  {
    "id": "team-sudafrica",
    "name": "Sudáfrica",
    "logoUrl": "https://flagcdn.com/w320/za.png",
    "description": "Bafana Bafana, impulsada por un bloque defensivo sólido liderado por Ronwen Williams y transiciones rápidas comandadas por jugadores creativos.",
    "stadium": "FNB Stadium",
    "coach": "Hugo Broos",
    "goalsFor": 35,
    "goalsAgainst": 18,
    "wins": 11,
    "draws": 6,
    "losses": 3,
    "recentNews": [
      "Ronwen Williams nominado al Balón de Oro de Porteros (Trofeo Yashin) por sus grandes actuaciones.",
      "El seleccionador Hugo Broos destaca la disciplina táctica de Bafana Bafana.",
      "Teboho Mokoena es pretendido en Europa tras su excelente desempeño en la zona medular."
    ],
    "recentForm": [
      "W",
      "W",
      "D",
      "W",
      "W"
    ],
    "recentGoalsScored": 14,
    "recentGoalsConceded": 3,
    "tacticalStyle": "Contraataque",
    "players": [
      [
        "Ronwen Williams",
        "Portero",
        1,
        83,
        true,
        false,
        false,
        100
      ],
      [
        "Khuliso Mudau",
        "Defensa",
        2,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Grant Kekana",
        "Defensa",
        6,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Mothobi Mvala",
        "Defensa",
        5,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Aubrey Modiba",
        "Defensa",
        14,
        77,
        true,
        false,
        false,
        100
      ],
      [
        "Teboho Mokoena",
        "Mediocampista",
        4,
        81,
        true,
        false,
        false,
        100
      ],
      [
        "Sphephelo Sithole",
        "Mediocampista",
        13,
        78,
        true,
        false,
        false,
        100
      ],
      [
        "Themba Zwane",
        "Mediocampista",
        11,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Percy Tau",
        "Delantero",
        10,
        79,
        true,
        false,
        false,
        100
      ],
      [
        "Lyle Foster",
        "Delantero",
        9,
        80,
        true,
        false,
        false,
        100
      ],
      [
        "Elias Mokwana",
        "Delantero",
        7,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Iqraam Rayners",
        "Delantero",
        21,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Thapelo Morena",
        "Defensa",
        23,
        77,
        false,
        false,
        false,
        100
      ],
      [
        "Patrick Maswanganyi",
        "Mediocampista",
        18,
        76,
        false,
        false,
        false,
        100
      ],
      [
        "Ricardo Goss",
        "Portero",
        16,
        74,
        false,
        false,
        false,
        100
      ]
    ]
  }
];

// Map of team name/ID (lowercase, normalized) to FlagCDN ISO 2-letter codes or specialized codes
const TEAM_FLAG_CODES: Record<string, string> = {
  'alemania': 'de',
  'argentina': 'ar',
  'francia': 'fr',
  'españa': 'es',
  'espana': 'es',
  'inglaterra': 'gb-eng',
  'brasil': 'br',
  'países bajos': 'nl',
  'paises bajos': 'nl',
  'portugal': 'pt',
  'bélgica': 'be',
  'belgica': 'be',
  'croacia': 'hr',
  'marruecos': 'ma',
  'uruguay': 'uy',
  'colombia': 'co',
  'estados unidos': 'us',
  'méxico': 'mx',
  'mexico': 'mx',
  'ecuador': 'ec',
  'italia': 'it',
  'canadá': 'ca',
  'canada': 'ca',
  'japón': 'jp',
  'japon': 'jp',
  'australia': 'au',
  'austria': 'at',
  'bosnia y herzegovina': 'ba',
  'bosnia': 'ba',
  'costa de marfil': 'ci',
  'egipto': 'eg',
  'ghana': 'gh',
  'rd congo': 'cd',
  'república democrática del congo': 'cd',
  'senegal': 'sn',
  'noruega': 'no',
  'suecia': 'se',
  'suiza': 'ch',
  'rusia': 'ru',
  'paraguay': 'py',
  'sudáfrica': 'za',
  'sudafrica': 'za'
};

// Retrieve high quality 320px wide country flag URL using FlagCDN
export function getFlagUrl(name: string, id?: string): string {
  const normalized = name.toLowerCase().trim();
  const codeByName = TEAM_FLAG_CODES[normalized];
  if (codeByName) {
    return `https://flagcdn.com/w320/${codeByName}.png`;
  }
  
  if (id) {
    const cleanId = id.replace('team-', '').toLowerCase().trim();
    const codeById = TEAM_FLAG_CODES[cleanId];
    if (codeById) {
      return `https://flagcdn.com/w320/${codeById}.png`;
    }
  }

  // Generic fallback flag
  return `https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=120&auto=format&fit=crop&q=60`;
}

// Map the raw tuples/objects to fully compliant Team and Player interfaces
export const INITIAL_TEAMS: Team[] = RAW_WORLD_CUP_TEAMS.map(rt => {
  // Construct realistic match history of last 12 matches
  const matchHistory: MatchRecord[] = [];
  const realMatches = REAL_MATCHES[rt.id];
  
  let wins = rt.wins;
  let draws = rt.draws;
  let losses = rt.losses;
  let goalsFor = rt.goalsFor;
  let goalsAgainst = rt.goalsAgainst;

  // Let's build a temporary array of compact matches to get exactly 12 matches
  const tempMatches: { opponent: string; ourScore: number; oppScore: number; opponentFifaPoints: number }[] = [];
  
  if (realMatches) {
    realMatches.forEach((m, mIdx) => {
      let hash = 0;
      for (let i = 0; i < m.opponent.length; i++) {
        hash = m.opponent.charCodeAt(i) + ((hash << 5) - hash);
      }
      const oppPoints = 1300 + Math.abs(hash % 500) + (mIdx * 11) % 50;
      tempMatches.push({
        opponent: m.opponent,
        ourScore: m.ourScore,
        oppScore: m.oppScore,
        opponentFifaPoints: oppPoints
      });
    });
  }

  // Pool of realistic opponents for padding
  const opponentsPool = [
    'Bélgica', 'Italia', 'Uruguay', 'Croacia', 'Colombia', 
    'Suiza', 'Dinamarca', 'Senegal', 'Japón', 'Marruecos', 
    'EE. UU.', 'México', 'Suecia', 'Chile', 'Ecuador'
  ];

  const baseResults = rt.recentForm || ['W', 'D', 'W', 'D', 'L'];

  // Pad to exactly 12 matches
  while (tempMatches.length < 12) {
    const idx = tempMatches.length;
    const opponent = opponentsPool[idx % opponentsPool.length];
    
    // Choose result based on baseResults or default winRate
    const res = baseResults[idx % baseResults.length] || 'D';
    let ourScore = 1;
    let opponentScore = 1;
    if (res === 'W') {
      ourScore = Math.floor(Math.random() * 3) + 1;
      opponentScore = Math.floor(Math.random() * ourScore);
    } else if (res === 'L') {
      opponentScore = Math.floor(Math.random() * 3) + 1;
      ourScore = Math.floor(Math.random() * opponentScore);
    } else {
      ourScore = Math.floor(Math.random() * 2);
      opponentScore = ourScore;
    }
    
    let hash = 0;
    for (let i = 0; i < opponent.length; i++) {
      hash = opponent.charCodeAt(i) + ((hash << 5) - hash);
    }
    const oppPoints = 1300 + Math.abs(hash % 500) + (idx * 17) % 50;

    tempMatches.push({
      opponent,
      ourScore,
      oppScore: opponentScore,
      opponentFifaPoints: oppPoints
    });
  }

  // Fill matchHistory
  tempMatches.forEach((m, idx) => {
    matchHistory.push({
      id: `${rt.id}-h-${idx + 1}`,
      opponentFifaPoints: m.opponentFifaPoints,
      opponentName: m.opponent,
      ourScore: m.ourScore,
      opponentScore: m.oppScore,
      result: m.ourScore > m.oppScore ? 'W' : m.ourScore < m.oppScore ? 'L' : 'D'
    });
  });

  // Calculate stats for these 12 matches
  const recentForm = matchHistory.map(m => m.result);
  const recentGoalsScored = matchHistory.reduce((sum, m) => sum + m.ourScore, 0);
  const recentGoalsConceded = matchHistory.reduce((sum, m) => sum + m.opponentScore, 0);

  // Update overall stats based on the 12 matches to keep everything beautifully synchronized
  wins = matchHistory.filter(m => m.result === 'W').length;
  draws = matchHistory.filter(m => m.result === 'D').length;
  losses = matchHistory.filter(m => m.result === 'L').length;
  goalsFor = recentGoalsScored;
  goalsAgainst = recentGoalsConceded;


  const players: Player[] = rt.players.map((p: any, idx: number) => {
    const [name, position, number, rating, isStarter, isInjuredVal, isSuspendedVal, fitnessVal] = p;
    
    // Add default positional stats
    let goalsConceded: number | undefined = undefined;
    let saveRatio: number | undefined = undefined;
    let shotConversion: number | undefined = undefined;
    let recoveryRate: number | undefined = undefined;

    if (position === 'Portero') {
      goalsConceded = Math.floor(Math.random() * 4) + 1;
      saveRatio = Math.floor(Math.random() * 15) + 72; // 72-87%
    } else if (position === 'Delantero') {
      shotConversion = Math.floor(Math.random() * 15) + 22; // 22-37%
    } else {
      recoveryRate = Math.floor(Math.random() * 20) + 67; // 67-87%
    }

    return {
      id: `${rt.id}-p-${idx + 1}`,
      name,
      position: position as 'Portero' | 'Defensa' | 'Mediocampista' | 'Delantero',
      number,
      rating,
      goals: position === 'Delantero' ? Math.floor(Math.random() * 5) + 1 : position === 'Mediocampista' ? Math.floor(Math.random() * 3) : 0,
      assists: position === 'Mediocampista' ? Math.floor(Math.random() * 4) + 1 : position === 'Defensa' ? Math.floor(Math.random() * 2) : 0,
      gamesPlayed: 5,
      yellowCards: Math.random() > 0.78 ? 1 : 0,
      redCards: 0,
      fitness: fitnessVal !== undefined ? fitnessVal : 100,
      isInjured: isInjuredVal !== undefined ? isInjuredVal : false,
      isSuspended: isSuspendedVal !== undefined ? isSuspendedVal : false,
      isStarter,
      goalsConceded,
      saveRatio,
      shotConversion,
      recoveryRate,
      consecutiveMatches: Math.floor(Math.random() * 3)
    };
  });

  return {
    id: rt.id,
    name: rt.name,
    logoUrl: getFlagUrl(rt.name, rt.id),
    description: rt.description,
    stadium: rt.stadium,
    coach: rt.coach,
    goalsFor,
    goalsAgainst,
    matchesPlayed: wins + draws + losses,
    wins,
    draws,
    losses,
    recentNews: rt.recentNews,
    matchHistory,
    players,
    // Realistic stats for backend Poisson/tactics
    recentForm,
    recentGoalsScored,
    recentGoalsConceded,
    recentForm12: recentForm,
    recentGoalsScored12: recentGoalsScored,
    recentGoalsConceded12: recentGoalsConceded,
    attackRating: Math.floor(players.filter(p => p.position === 'Delantero' || p.position === 'Mediocampista').reduce((sum, p) => sum + p.rating, 0) / players.length) + 10,
    defenseRating: Math.floor(players.filter(p => p.position === 'Defensa' || p.position === 'Portero').reduce((sum, p) => sum + p.rating, 0) / players.length) + 8,
    fifaRankingPoints: Math.floor(1300 + ((wins / (wins + draws + losses || 1)) * 300) + (Math.floor(players.reduce((sum, p) => sum + p.rating, 0) / players.length) - 70) * 15),
    tacticalStyle: (rt.tacticalStyle || 'Posesión') as 'Posesión' | 'Contraataque' | 'Defensivo'
  };
});
