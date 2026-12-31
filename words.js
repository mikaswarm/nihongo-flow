const WORDS = [
  {
    "kanji": "木漏れ日",
    "kana": "こもれび",
    "romaji": "komorebi",
    "meaning": "Lumière du soleil filtrant à travers les feuilles",
    "category": "Nature",
    "type": "Nom"
  },
  {
    "kanji": "こんばんは",
    "kana": "こんばんは",
    "romaji": "konbanwa",
    "meaning": "Bonsoir",
    "category": "Salutations",
    "type": "Expression"
  },
  {
    "kanji": "おはよう",
    "kana": "おはよう",
    "romaji": "ohayou",
    "meaning": "Bonjour (le matin)",
    "category": "Salutations",
    "type": "Expression"
  },
  {
    "kanji": "ありがとう",
    "kana": "ありがとう",
    "romaji": "arigatou",
    "meaning": "Merci",
    "category": "Salutations",
    "type": "Expression"
  },
  {
    "kanji": "静か",
    "kana": "しずか",
    "romaji": "shizuka",
    "meaning": "Calme, silencieux",
    "category": "Adjectifs",
    "type": "Adjectif en な"
  },
  {
    "kanji": "美しい",
    "kana": "うつくしい",
    "romaji": "utsukushii",
    "meaning": "Beau, magnifique",
    "category": "Adjectifs",
    "type": "Adjectif en い"
  },
  {
    "kanji": "食べる",
    "kana": "たべる",
    "romaji": "taberu",
    "meaning": "Manger",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "飲む",
    "kana": "のむ",
    "romaji": "nomu",
    "meaning": "Boire",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "走る",
    "kana": "はしる",
    "romaji": "hashiru",
    "meaning": "Courir",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "歩く",
    "kana": "あるく",
    "romaji": "aruku",
    "meaning": "Marcher",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "友達",
    "kana": "ともだち",
    "romaji": "tomodachi",
    "meaning": "Ami(e)",
    "category": "Relations",
    "type": "Nom"
  },
  {
    "kanji": "家族",
    "kana": "かぞく",
    "romaji": "kazoku",
    "meaning": "Famille",
    "category": "Relations",
    "type": "Nom"
  },
  {
    "kanji": "学校",
    "kana": "がっこう",
    "romaji": "gakkou",
    "meaning": "École",
    "category": "Vie quotidienne",
    "type": "Nom"
  },
  {
    "kanji": "先生",
    "kana": "せんせい",
    "romaji": "sensei",
    "meaning": "Professeur, enseignant",
    "category": "Vie quotidienne",
    "type": "Nom"
  },
  {
    "kanji": "学生",
    "kana": "がくせい",
    "romaji": "gakusei",
    "meaning": "Étudiant",
    "category": "Vie quotidienne",
    "type": "Nom"
  },
  {
    "kanji": "猫",
    "kana": "ねこ",
    "romaji": "neko",
    "meaning": "Chat",
    "category": "Animaux",
    "type": "Nom"
  },
  {
    "kanji": "犬",
    "kana": "いぬ",
    "romaji": "inu",
    "meaning": "Chien",
    "category": "Animaux",
    "type": "Nom"
  },
  {
    "kanji": "鳥",
    "kana": "とり",
    "romaji": "tori",
    "meaning": "Oiseau",
    "category": "Animaux",
    "type": "Nom"
  },
  {
    "kanji": "空",
    "kana": "そら",
    "romaji": "sora",
    "meaning": "Ciel",
    "category": "Nature",
    "type": "Nom"
  },
  {
    "kanji": "海",
    "kana": "うみ",
    "romaji": "umi",
    "meaning": "Mer, océan",
    "category": "Nature",
    "type": "Nom"
  },
  {
    "kanji": "山",
    "kana": "やま",
    "romaji": "yama",
    "meaning": "Montagne",
    "category": "Nature",
    "type": "Nom"
  },
  {
    "kanji": "川",
    "kana": "かわ",
    "romaji": "kawa",
    "meaning": "Rivière",
    "category": "Nature",
    "type": "Nom"
  },
  {
    "kanji": "花",
    "kana": "はな",
    "romaji": "hana",
    "meaning": "Fleur",
    "category": "Nature",
    "type": "Nom"
  },
  {
    "kanji": "雨",
    "kana": "あめ",
    "romaji": "ame",
    "meaning": "Pluie",
    "category": "Météo",
    "type": "Nom"
  },
  {
    "kanji": "雪",
    "kana": "ゆき",
    "romaji": "yuki",
    "meaning": "Neige",
    "category": "Météo",
    "type": "Nom"
  },
  {
    "kanji": "風",
    "kana": "かぜ",
    "romaji": "kaze",
    "meaning": "Vent",
    "category": "Météo",
    "type": "Nom"
  },
  {
    "kanji": "太陽",
    "kana": "たいよう",
    "romaji": "taiyou",
    "meaning": "Soleil",
    "category": "Nature",
    "type": "Nom"
  },
  {
    "kanji": "月",
    "kana": "つき",
    "romaji": "tsuki",
    "meaning": "Lune",
    "category": "Nature",
    "type": "Nom"
  },
  {
    "kanji": "星",
    "kana": "ほし",
    "romaji": "hoshi",
    "meaning": "Étoile",
    "category": "Nature",
    "type": "Nom"
  },
  {
    "kanji": "光",
    "kana": "ひかり",
    "romaji": "hikari",
    "meaning": "Lumière",
    "category": "Nature",
    "type": "Nom"
  },
  {
    "kanji": "時間",
    "kana": "じかん",
    "romaji": "jikan",
    "meaning": "Temps, durée",
    "category": "Temps",
    "type": "Nom"
  },
  {
    "kanji": "今日",
    "kana": "きょう",
    "romaji": "kyou",
    "meaning": "Aujourd'hui",
    "category": "Temps",
    "type": "Nom"
  },
  {
    "kanji": "明日",
    "kana": "あした",
    "romaji": "ashita",
    "meaning": "Demain",
    "category": "Temps",
    "type": "Nom"
  },
  {
    "kanji": "昨日",
    "kana": "きのう",
    "romaji": "kinou",
    "meaning": "Hier",
    "category": "Temps",
    "type": "Nom"
  },
  {
    "kanji": "今",
    "kana": "いま",
    "romaji": "ima",
    "meaning": "Maintenant",
    "category": "Temps",
    "type": "Nom"
  },
  {
    "kanji": "毎日",
    "kana": "まいにち",
    "romaji": "mainichi",
    "meaning": "Tous les jours",
    "category": "Temps",
    "type": "Adverbe"
  },
  {
    "kanji": "早い",
    "kana": "はやい",
    "romaji": "hayai",
    "meaning": "Tôt, rapide",
    "category": "Adjectifs",
    "type": "Adjectif en い"
  },
  {
    "kanji": "遅い",
    "kana": "おそい",
    "romaji": "osoi",
    "meaning": "Tard, lent",
    "category": "Adjectifs",
    "type": "Adjectif en い"
  },
  {
    "kanji": "大きい",
    "kana": "おおきい",
    "romaji": "ookii",
    "meaning": "Grand",
    "category": "Adjectifs",
    "type": "Adjectif en い"
  },
  {
    "kanji": "小さい",
    "kana": "ちいさい",
    "romaji": "chiisai",
    "meaning": "Petit",
    "category": "Adjectifs",
    "type": "Adjectif en い"
  },
  {
    "kanji": "新しい",
    "kana": "あたらしい",
    "romaji": "atarashii",
    "meaning": "Nouveau",
    "category": "Adjectifs",
    "type": "Adjectif en い"
  },
  {
    "kanji": "古い",
    "kana": "ふるい",
    "romaji": "furui",
    "meaning": "Vieux, ancien",
    "category": "Adjectifs",
    "type": "Adjectif en い"
  },
  {
    "kanji": "嬉しい",
    "kana": "うれしい",
    "romaji": "ureshii",
    "meaning": "Heureux, content",
    "category": "Émotions",
    "type": "Adjectif en い"
  },
  {
    "kanji": "悲しい",
    "kana": "かなしい",
    "romaji": "kanashii",
    "meaning": "Triste",
    "category": "Émotions",
    "type": "Adjectif en い"
  },
  {
    "kanji": "楽しい",
    "kana": "たのしい",
    "romaji": "tanoshii",
    "meaning": "Amusant, agréable",
    "category": "Émotions",
    "type": "Adjectif en い"
  },
  {
    "kanji": "好き",
    "kana": "すき",
    "romaji": "suki",
    "meaning": "Aimer, apprécier",
    "category": "Émotions",
    "type": "Adjectif en な"
  },
  {
    "kanji": "心",
    "kana": "こころ",
    "romaji": "kokoro",
    "meaning": "Cœur, esprit",
    "category": "Émotions",
    "type": "Nom"
  },
  {
    "kanji": "夢",
    "kana": "ゆめ",
    "romaji": "yume",
    "meaning": "Rêve",
    "category": "Émotions",
    "type": "Nom"
  },
  {
    "kanji": "希望",
    "kana": "きぼう",
    "romaji": "kibou",
    "meaning": "Espoir",
    "category": "Émotions",
    "type": "Nom"
  },
  {
    "kanji": "勇気",
    "kana": "ゆうき",
    "romaji": "yuuki",
    "meaning": "Courage",
    "category": "Émotions",
    "type": "Nom"
  },
  {
    "kanji": "頑張る",
    "kana": "がんばる",
    "romaji": "ganbaru",
    "meaning": "Faire de son mieux, persévérer",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "分かる",
    "kana": "わかる",
    "romaji": "wakaru",
    "meaning": "Comprendre",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "考える",
    "kana": "かんがえる",
    "romaji": "kangaeru",
    "meaning": "Penser, réfléchir",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "聞く",
    "kana": "きく",
    "romaji": "kiku",
    "meaning": "Écouter, demander",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "見る",
    "kana": "みる",
    "romaji": "miru",
    "meaning": "Voir, regarder",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "読む",
    "kana": "よむ",
    "romaji": "yomu",
    "meaning": "Lire",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "書く",
    "kana": "かく",
    "romaji": "kaku",
    "meaning": "Écrire",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "話す",
    "kana": "はなす",
    "romaji": "hanasu",
    "meaning": "Parler",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "待つ",
    "kana": "まつ",
    "romaji": "matsu",
    "meaning": "Attendre",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "買う",
    "kana": "かう",
    "romaji": "kau",
    "meaning": "Acheter",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "駅",
    "kana": "えき",
    "romaji": "eki",
    "meaning": "Gare",
    "category": "Voyage",
    "type": "Nom"
  },
  {
    "kanji": "電車",
    "kana": "でんしゃ",
    "romaji": "densha",
    "meaning": "Train",
    "category": "Voyage",
    "type": "Nom"
  },
  {
    "kanji": "道",
    "kana": "みち",
    "romaji": "michi",
    "meaning": "Chemin, route",
    "category": "Voyage",
    "type": "Nom"
  },
  {
    "kanji": "旅行",
    "kana": "りょこう",
    "romaji": "ryokou",
    "meaning": "Voyage",
    "category": "Voyage",
    "type": "Nom"
  },
  {
    "kanji": "日本",
    "kana": "にほん",
    "romaji": "nihon",
    "meaning": "Japon",
    "category": "Voyage",
    "type": "Nom"
  },
  {
    "kanji": "言葉",
    "kana": "ことば",
    "romaji": "kotoba",
    "meaning": "Mot, langue",
    "category": "Langue",
    "type": "Nom"
  },
  {
    "kanji": "日本語",
    "kana": "にほんご",
    "romaji": "nihongo",
    "meaning": "Langue japonaise",
    "category": "Langue",
    "type": "Nom"
  },
  {
    "kanji": "漢字",
    "kana": "かんじ",
    "romaji": "kanji",
    "meaning": "Caractères kanji",
    "category": "Langue",
    "type": "Nom"
  },
  {
    "kanji": "本",
    "kana": "ほん",
    "romaji": "hon",
    "meaning": "Livre",
    "category": "Vie quotidienne",
    "type": "Nom"
  },
  {
    "kanji": "水",
    "kana": "みず",
    "romaji": "mizu",
    "meaning": "Eau",
    "category": "Nourriture",
    "type": "Nom"
  },
  {
    "kanji": "ご飯",
    "kana": "ごはん",
    "romaji": "gohan",
    "meaning": "Riz cuit, repas",
    "category": "Nourriture",
    "type": "Nom"
  },
  {
    "kanji": "お茶",
    "kana": "おちゃ",
    "romaji": "ocha",
    "meaning": "Thé",
    "category": "Nourriture",
    "type": "Nom"
  },
  {
    "kanji": "美味しい",
    "kana": "おいしい",
    "romaji": "oishii",
    "meaning": "Délicieux",
    "category": "Nourriture",
    "type": "Adjectif en い"
  },
  {
    "kanji": "朝",
    "kana": "あさ",
    "romaji": "asa",
    "meaning": "Matin",
    "category": "Temps",
    "type": "Nom"
  },
  {
    "kanji": "昼",
    "kana": "ひる",
    "romaji": "hiru",
    "meaning": "Midi, journée",
    "category": "Temps",
    "type": "Nom"
  },
  {
    "kanji": "夜",
    "kana": "よる",
    "romaji": "yoru",
    "meaning": "Nuit, soir",
    "category": "Temps",
    "type": "Nom"
  },
  {
    "kanji": "毎晩",
    "kana": "まいばん",
    "romaji": "maiban",
    "meaning": "Tous les soirs",
    "category": "Temps",
    "type": "Adverbe"
  },
  {
    "kanji": "一緒",
    "kana": "いっしょ",
    "romaji": "issho",
    "meaning": "Ensemble",
    "category": "Relations",
    "type": "Nom"
  },
  {
    "kanji": "大切",
    "kana": "たいせつ",
    "romaji": "taisetsu",
    "meaning": "Important, précieux",
    "category": "Adjectifs",
    "type": "Adjectif en な"
  },
  {
    "kanji": "本当",
    "kana": "ほんとう",
    "romaji": "hontou",
    "meaning": "Vrai, vérité",
    "category": "Expressions",
    "type": "Nom"
  },
  {
    "kanji": "もちろん",
    "kana": "もちろん",
    "romaji": "mochiron",
    "meaning": "Bien sûr",
    "category": "Expressions",
    "type": "Adverbe"
  },
  {
    "kanji": "たぶん",
    "kana": "たぶん",
    "romaji": "tabun",
    "meaning": "Probablement",
    "category": "Expressions",
    "type": "Adverbe"
  },
  {
    "kanji": "ゆっくり",
    "kana": "ゆっくり",
    "romaji": "yukkuri",
    "meaning": "Lentement, tranquillement",
    "category": "Expressions",
    "type": "Adverbe"
  },
  {
    "kanji": "とても",
    "kana": "とても",
    "romaji": "totemo",
    "meaning": "Très",
    "category": "Expressions",
    "type": "Adverbe"
  },
  {
    "kanji": "少し",
    "kana": "すこし",
    "romaji": "sukoshi",
    "meaning": "Un peu",
    "category": "Expressions",
    "type": "Adverbe"
  },
  {
    "kanji": "たくさん",
    "kana": "たくさん",
    "romaji": "takusan",
    "meaning": "Beaucoup",
    "category": "Expressions",
    "type": "Adverbe"
  },
  {
    "kanji": "大丈夫",
    "kana": "だいじょうぶ",
    "romaji": "daijoubu",
    "meaning": "Ça va, pas de problème",
    "category": "Expressions",
    "type": "Expression"
  },
  {
    "kanji": "おやすみ",
    "kana": "おやすみ",
    "romaji": "oyasumi",
    "meaning": "Bonne nuit",
    "category": "Salutations",
    "type": "Expression"
  },
  {
    "kanji": "さようなら",
    "kana": "さようなら",
    "romaji": "sayounara",
    "meaning": "Au revoir",
    "category": "Salutations",
    "type": "Expression"
  },
  {
    "kanji": "すみません",
    "kana": "すみません",
    "romaji": "sumimasen",
    "meaning": "Excusez-moi, pardon",
    "category": "Salutations",
    "type": "Expression"
  },
  {
    "kanji": "お願いします",
    "kana": "おねがいします",
    "romaji": "onegaishimasu",
    "meaning": "S'il vous plaît",
    "category": "Salutations",
    "type": "Expression"
  },
  {
    "kanji": "こんにちは",
    "kana": "こんにちは",
    "romaji": "konnichiwa",
    "meaning": "Bonjour",
    "category": "Salutations",
    "type": "Expression"
  },
  {
    "kanji": "愛",
    "kana": "あい",
    "romaji": "ai",
    "meaning": "Amour",
    "category": "Émotions",
    "type": "Nom"
  },
  {
    "kanji": "平和",
    "kana": "へいわ",
    "romaji": "heiwa",
    "meaning": "Paix",
    "category": "Émotions",
    "type": "Nom"
  },
  {
    "kanji": "自由",
    "kana": "じゆう",
    "romaji": "jiyuu",
    "meaning": "Liberté",
    "category": "Émotions",
    "type": "Nom"
  },
  {
    "kanji": "未来",
    "kana": "みらい",
    "romaji": "mirai",
    "meaning": "Futur",
    "category": "Temps",
    "type": "Nom"
  },
  {
    "kanji": "世界",
    "kana": "せかい",
    "romaji": "sekai",
    "meaning": "Monde",
    "category": "Vie quotidienne",
    "type": "Nom"
  },
  {
    "kanji": "人生",
    "kana": "じんせい",
    "romaji": "jinsei",
    "meaning": "Vie, existence",
    "category": "Émotions",
    "type": "Nom"
  },
  {
    "kanji": "音楽",
    "kana": "おんがく",
    "romaji": "ongaku",
    "meaning": "Musique",
    "category": "Loisirs",
    "type": "Nom"
  },
  {
    "kanji": "映画",
    "kana": "えいが",
    "romaji": "eiga",
    "meaning": "Film, cinéma",
    "category": "Loisirs",
    "type": "Nom"
  },
  {
    "kanji": "写真",
    "kana": "しゃしん",
    "romaji": "shashin",
    "meaning": "Photographie, photo",
    "category": "Loisirs",
    "type": "Nom"
  },
  {
    "kanji": "料理",
    "kana": "りょうり",
    "romaji": "ryouri",
    "meaning": "Cuisine, plat",
    "category": "Nourriture",
    "type": "Nom"
  },
  {
    "kanji": "仕事",
    "kana": "しごと",
    "romaji": "shigoto",
    "meaning": "Travail, emploi",
    "category": "Vie quotidienne",
    "type": "Nom"
  },
  {
    "kanji": "休む",
    "kana": "やすむ",
    "romaji": "yasumu",
    "meaning": "Se reposer, être absent",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "起きる",
    "kana": "おきる",
    "romaji": "okiru",
    "meaning": "Se réveiller, se lever",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "寝る",
    "kana": "ねる",
    "romaji": "neru",
    "meaning": "Dormir, se coucher",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "開ける",
    "kana": "あける",
    "romaji": "akeru",
    "meaning": "Ouvrir",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "閉める",
    "kana": "しめる",
    "romaji": "shimeru",
    "meaning": "Fermer",
    "category": "Verbes",
    "type": "Verbe"
  },
  {
    "kanji": "強い",
    "kana": "つよい",
    "romaji": "tsuyoi",
    "meaning": "Fort, puissant",
    "category": "Adjectifs",
    "type": "Adjectif en い"
  },
  {
    "kanji": "優しい",
    "kana": "やさしい",
    "romaji": "yasashii",
    "meaning": "Gentil, doux",
    "category": "Adjectifs",
    "type": "Adjectif en い"
  },
  {
    "kanji": "難しい",
    "kana": "むずかしい",
    "romaji": "muzukashii",
    "meaning": "Difficile",
    "category": "Adjectifs",
    "type": "Adjectif en い"
  },
  {
    "kanji": "簡単",
    "kana": "かんたん",
    "romaji": "kantan",
    "meaning": "Facile, simple",
    "category": "Adjectifs",
    "type": "Adjectif en な"
  },
  {
    "kanji": "面白い",
    "kana": "おもしろい",
    "romaji": "omoshiroi",
    "meaning": "Intéressant, drôle",
    "category": "Adjectifs",
    "type": "Adjectif en い"
  },
  {
    "kanji": "幸せ",
    "kana": "しあわせ",
    "romaji": "shiawase",
    "meaning": "Bonheur, heureux",
    "category": "Émotions",
    "type": "Nom / adjectif"
  },
  {
    "kanji": "懐かしい",
    "kana": "なつかしい",
    "romaji": "natsukashii",
    "meaning": "Qui rappelle de bons souvenirs",
    "category": "Émotions",
    "type": "Adjectif en い"
  },
  {
    "kanji": "もったいない",
    "kana": "もったいない",
    "romaji": "mottainai",
    "meaning": "Quel dommage, quel gâchis",
    "category": "Expressions",
    "type": "Adjectif"
  },
  {
    "kanji": "いただきます",
    "kana": "いただきます",
    "romaji": "itadakimasu",
    "meaning": "Formule dite avant de manger",
    "category": "Expressions",
    "type": "Expression"
  },
  {
    "kanji": "ごちそうさま",
    "kana": "ごちそうさま",
    "romaji": "gochisousama",
    "meaning": "Merci pour le repas (après)",
    "category": "Expressions",
    "type": "Expression"
  }
];
