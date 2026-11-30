dataSetVersion = "2026-11-30"; // Change this when creating a new data set version. YYYY-MM-DD format.
dataSet[dataSetVersion] = {};

dataSet[dataSetVersion].options = [
  {
    name: "Filter by School/Entity",
    key: "school",
    tooltip: "Select the schools/entities you want to include.",
    checked: true,
    sub: [
      { name: "Abydos High School", key: "Abydos" },
      { name: "Gehenna Academy", key: "Gehenna" },
      { name: "Millennium Science School", key: "Millenium" },
      { name: "Trinity General School", key: "Trinity" },
      { name: "Hyakkiyako Alliance Academy", key: "Hyakkiyako" },
      { name: "Shanhaijing Senior Secondary School", key: "Shanhaijing" },
      { name: "Red Winter Federal Academy", key: "RedWinter" },
      { name: "Valkyrie Police Academy", key: "Valkyrie" },
      { name: "Arius Branch School", key: "Arius" },
      { name: "SRT Special Academy", key: "SRT" },
      { name: "Highlander Railroad Academy", key: "Highlander" },
      { name: "Wildhunt Academy of Arts", key: "WildHunt" },
      { name: "Kronos School of Journalism", key: "Kronos" },
      { name: "Odyssey Maritime School", key: "Odyssey" },
      { name: "General Student Council", key: "GSC" },
      { name: "Other", key: "Other" },
    ]
  },
  {
    name: "Disable JP-only characters",
    key: "notyetGlobal",
    tooltip: "Disable characters that haven't yet made an appearance on Global, both playable and non-playable.",
    checked: false
  },
  {
    name: "Disable JP NPCs",
    key: "jpNPC",
    tooltip: "Disable non-playable characters based on JP release schedule.",
    checked: false
  },
  {
    name: "Disable Global & JP NPCs",
    key: "globalNPC",
    tooltip: "Disable non-playable characters based on Global release schedule. Checking this will also disable JP NPCs.",
    checked: false
  },
  {
    name: "Disable collab characters",
    key: "collab",
    tooltip: "Disable collab characters (Hatsune Miku, Misaka Mikoto, etc.)",
    checked: false
  },
  {
    name: "Remove duplicate characters",
    key: "dupes",
    tooltip: "Remove Duplicate characters (ex. Shun and Small Shun)."
  }

];

dataSet[dataSetVersion].characterData = [
  //Abydos
  {
    name: "Okusora Ayane",
    img: "ayane.jpg",
    opts: {
      school: ["Abydos"]
    }
  },
  {
    name: "Takanashi Hoshino",
    img: "hoshino.jpg",
    opts: {
      school: ["Abydos"]
    }
  },
  {
    name: "Izayoi Nonomi",
    img: "nonomi.jpg",
    opts: {
      school: ["Abydos"]
    }
  },
  {
    name: "Kuromi Serika",
    img: "serika.jpg",
    opts: {
      school: ["Abydos"]
    }
  },
  {
    name: "Sunaookami Shiroko",
    img: "shiroko.jpg",
    opts: {
      school: ["Abydos"]
    }
  },
  {
    name: "Shiroko Terror",
    img: "shiroko_terror.jpg",
    opts: {
      school: ["Abydos"],
    }
  },
  //--npc
  {
    name: "Kuchinashi Yume",
    img: "yume.jpg",
    opts: {
      school: ["Abydos"],
      jpNPC: true,
      globalNPC: true,
    }
  },

  //Arius
  {
    name: "Hakari Atsuko",
    img: "atsuko.jpg",
    opts: {
      school: ["Arius"]
    }
  },
  {
    name: "Tsuchinaga Hiyori",
    img: "hiyori.jpg",
    opts: {
      school: ["Arius"]
    }
  },
  {
    name: "Imashino Misaki",
    img: "misaki.jpg",
    opts: {
      school: ["Arius"]
    }
  },
  {
    name: "Joumae Saori",
    img: "saori.jpg",
    opts: {
      school: ["Arius"]
    }
  },
  {
    name: "Kakehashi Subaru",
    img: "subaru.jpg",
    opts: {
      school: ["Arius"],
    }
  },
  //--npc
  {
    name: "Tachigi Maia",
    img: "maia.jpg",
    opts: {
      school: ["Arius"],
      jpNPC: true,
      globalNPC: true,
    }
  },

  //Gehenna
  {
    name: "Wanibuchi Akari",
    img: "akari.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Amau Ako",
    img: "ako.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Rikuhachima Aru",
    img: "aru.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Hinomiya Chinatsu",
    img: "chinatsu.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Aikiyo Fuuka",
    img: "fuuka.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Igusa Haruka",
    img: "haruka.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Kurodate Haruna",
    img: "haruna.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Sorasaki Hina",
    img: "hina.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Shiromi Iori",
    img: "iori.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Natsume Iroha",
    img: "iroha.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Shishidou Izumi",
    img: "izumi.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Akashi Junko",
    img: "junko.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Ushimaki Juri",
    img: "juri.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Onikata Kayoko",
    img: "kayoko.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Asagi Mutsuki",
    img: "mutsuki.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Shimokura Megu",
    img: "megu.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Himuro Sena",
    img: "sena.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Kinugawa Kasumi",
    img: "kasumi.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Tanga Ibuki",
    img: "ibuki.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Hanuma Makoto",
    img: "makoto.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Yozakura Kirara",
    img: "kirara.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Kyougoku Satsuki",
    img: "satsuki.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Motomiya Chiaki",
    img: "chiaki.jpg",
    opts: {
      school: ["Gehenna"]
    }
  },
  {
    name: "Hatami Erika",
    img: "erika.jpg",
    opts: {
      school: ["Gehenna"],
      globalNPC: true,
    }
  },
  //--npc
  {
    name: "Myouraku Caren",
    img: "karen.jpg",
    opts: {
      school: ["Gehenna"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Igarashi Shouko",
    img: "shouko.jpg",
    opts: {
      school: ["Gehenna"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Furihata Mayumi",
    img: "mayumi.jpg",
    opts: {
      school: ["Gehenna"],
      jpNPC: true,
      globalNPC: true,
    }
  },

  //Hyakkiyako
  {
    name: "Waraku Chise",
    img: "chise.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Kuda Izuna",
    img: "izuna.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Kuwakami Kaho",
    img: "kaho.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Isami Kaede",
    img: "kaede.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Chidori Michiru",
    img: "michiru.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Mizuha Mimori",
    img: "mimori.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Asahina Pina",
    img: "pina.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Kawawa Shizuko",
    img: "shizuko.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Kasuga Tsubaki",
    img: "tsubaki.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Oono Tsukuyo",
    img: "tsukuyo.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Kosaka Wakamo",
    img: "wakamo.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Satohama Umika",
    img: "umika.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Kadenokouji Yukari",
    img: "yukari.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Kiryuu Kikyou",
    img: "kikyou.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Fuwa Renge",
    img: "renge.jpg",
    opts: {
      school: ["Hyakkiyako"]
    }
  },
  {
    name: "Amachi Niya",
    img: "niya.jpg",
    opts: {
      school: ["Hyakkiyako"],
    }
  },
  {
    name: "Goryou Nagusa",
    img: "nagusa.jpg",
    opts: {
      school: ["Hyakkiyako"],
    }
  },
  //--npc
  {
    name: "Kuzunoha",
    img: "kuzunoha.jpg",
    opts: {
      school: ["Hyakkiyako"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Arata",
    img: "arata.jpg",
    opts: {
      school: ["Hyakkiyako"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Yabuki Shuro",
    img: "shuro.jpg",
    opts: {
      school: ["Hyakkiyako"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Kadenokouji Kokuriko",
    img: "kokuriko.jpg",
    opts: {
      school: ["Hyakkiyako"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Nanakado Ayame",
    img: "ayame.jpg",
    opts: {
      school: ["Hyakkiyako"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Habu Azami",
    img: "azami.jpg",
    opts: {
      school: ["Hyakkiyako"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Asakusa Natsuki",
    img: "natsuki.jpg",
    opts: {
      school: ["Hyakkiyako"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Miyauchi Kanae",
    img: "kanae.jpg",
    opts: {
      school: ["Hyakkiyako"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Takano Suiko",
    img: "suiko.jpg",
    opts: {
      school: ["Hyakkiyako"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Iojaku Nagomi",
    img: "nagomi.jpg",
    opts: {
      school: ["Hyakkiyako"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Utou Youko",
    img: "youko.jpg",
    opts: {
      school: ["Hyakkiyako"],
      jpNPC: true,
      globalNPC: true,
    }
  },

  //Millenium
  {
    name: "Murokasa Akane",
    img: "akane.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Tendou Aris",
    img: "aris.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Ichinose Asuna",
    img: "asuna.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Kagami Chihiro",
    img: "chihiro.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Izumimoto Eimi",
    img: "eimi.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Omagari Hare",
    img: "hare.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Nekozuka Hibiki",
    img: "hibiki.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Akeboshi Himari",
    img: "himari.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Kakudate Karin",
    img: "karin.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Otose Kotama",
    img: "kotama.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Toyomi Kotori",
    img: "kotori.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Kurosaki Koyuki",
    img: "koyuki.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Konuri Maki",
    img: "maki.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Saiba Midori",
    img: "midori.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Saiba Momoi",
    img: "momoi.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Mikamo Neru",
    img: "neru.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Ushio Noa",
    img: "noa.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Otohana Sumire",
    img: "sumire.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Asuma Toki",
    img: "toki.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Shiraishi Utaha",
    img: "utaha.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Hayase Yuuka",
    img: "yuuka.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Hanaoka Yuzu",
    img: "yuzu.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Tsukatsuki Rio",
    img: "rio.jpg",
    opts: {
      school: ["Millenium"]
    }
  },
  {
    name: "Nomasa Rei",
    img: "rei.jpg",
    opts: {
      school: ["Millenium"],
    }
  },
  //--npc
  {
    name: "Tendou Kei",
    img: "key.jpg",
    opts: {
      school: ["Millenium"],
      globalNPC: true,
    }
  },
  {
    name: "Azuma Mirai",
    img: "mirai.jpg",
    opts: {
      school: ["Millenium"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Hanemoto Tsubasa",
    img: "tsubasa.jpg",
    opts: {
      school: ["Millenium"],
      jpNPC: true,
      globalNPC: true,
    }
  },

  //RedWinter
  {
    name: "Renkawa Cherino",
    img: "cherino.jpg",
    opts: {
      school: ["RedWinter"]
    }
  },
  {
    name: "Ikekura Marina",
    img: "marina.jpg",
    opts: {
      school: ["RedWinter"]
    }
  },
  {
    name: "Yasumori Minori",
    img: "minori.jpg",
    opts: {
      school: ["RedWinter"]
    }
  },
  {
    name: "Amami Nodoka",
    img: "nodoka.jpg",
    opts: {
      school: ["RedWinter"]
    }
  },
  {
    name: "Mayoi Shigure",
    img: "shigure.jpg",
    opts: {
      school: ["RedWinter"]
    }
  },
  {
    name: "Sashiro Tomoe",
    img: "tomoe.jpg",
    opts: {
      school: ["RedWinter"]
    }
  },
  {
    name: "Himeki Meru",
    img: "meru.jpg",
    opts: {
      school: ["RedWinter"]
    }
  },
  {
    name: "Akiizumi Momiji",
    img: "momiji.jpg",
    opts: {
      school: ["RedWinter"]
    }
  },
  {
    name: "Miyoshi Takane",
    img: "takane.jpg",
    opts: {
      school: ["RedWinter"],
    }
  },
  {
    name: "Aramaki Yakumo",
    img: "yakumo.jpg",
    opts: {
      school: ["RedWinter"],
    }
  },
  //--npc
  {
    name: "Niki Erina",
    img: "erina.jpg",
    opts: {
      school: ["RedWinter"],
      globalNPC: true,
      notyetGlobal: true
    }
  },
  {
    name: "Niki Anna",
    img: "anna.jpg",
    opts: {
      school: ["RedWinter"],
      globalNPC: true,
      notyetGlobal: true
    }
  },
  {
    name: "Furuhata Rana",
    img: "lana.jpg",
    opts: {
      school: ["RedWinter"],
      globalNPC: true,
      notyetGlobal: true
    }
  },

  //Shanhaijing
  {
    name: "Sunohara Kokona",
    img: "kokona.jpg",
    opts: {
      school: ["Shanhaijing"]
    }
  },
  {
    name: "Yakushi Saya",
    img: "saya.jpg",
    opts: {
      school: ["Shanhaijing"]
    }
  },
  {
    name: "Sunohara Shun",
    img: "shun.jpg",
    opts: {
      school: ["Shanhaijing"]
    }
  },
  {
    name: "Sunohara Shun (Kid)",
    img: "shun_kid.jpg",
    opts: {
      school: ["Shanhaijing"],
      dupes: true
    }
  },
  {
    name: "Konoe Mina",
    img: "mina.jpg",
    opts: {
      school: ["Shanhaijing"]
    }
  },
  {
    name: "Akeshiro Rumi",
    img: "rumi.jpg",
    opts: {
      school: ["Shanhaijing"]
    }
  },
  {
    name: "Akeshiro Rumi (Kid)",
    img: "rumi_kid.jpg",
    opts: {
      school: ["Shanhaijing"],
      jpNPC: true,
      globalNPC: true,
      dupes: true
    }
  },
  {
    name: "Ryuuge Kisaki",
    img: "kisaki.jpg",
    opts: {
      school: ["Shanhaijing"]
    }
  },
  {
    name: "Kayama Reijo",
    img: "reijo.jpg",
    opts: {
      school: ["Shanhaijing"]
    }
  },
  //--npc
  {
    name: "Urushibara Kaguya",
    img: "kaguya.jpg",
    opts: {
      school: ["Shanhaijing"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Shintani Kai",
    img: "kai.jpg",
    opts: {
      school: ["Shanhaijing"],
      jpNPC: true,
      globalNPC: true,
    }
  },

  //SRT
  {
    name: "Tsukiyuki Miyako",
    img: "miyako.jpg",
    opts: {
      school: ["SRT"]
    }
  },
  {
    name: "Kasumizawa Miyu",
    img: "miyu.jpg",
    opts: {
      school: ["SRT"]
    }
  },
  {
    name: "Sorai Saki",
    img: "saki.jpg",
    opts: {
      school: ["SRT"]
    }
  },
  {
    name: "Kazekura Moe",
    img: "moe.jpg",
    opts: {
      school: ["SRT"],
    }
  },
  //--npc
  {
    name: "Shichido Yukino",
    img: "yukino.jpg",
    opts: {
      school: ["SRT"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Yoshino Niko",
    img: "niko.jpg",
    opts: {
      school: ["SRT"],
    }
  },
  {
    name: "Takakura Kurumi",
    img: "kurumi.jpg",
    opts: {
      school: ["SRT"],
    }
  },
  {
    name: "Tenjinyama Otogi",
    img: "otogi.jpg",
    opts: {
      school: ["SRT"],
    }
  },

  //Trinity
  {
    name: "Kurimura Airi",
    img: "airi.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Shirasu Azusa",
    img: "azusa.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Asagao Hanae",
    img: "hanae.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Urawa Hanako",
    img: "hanako.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Hanekawa Hasumi",
    img: "hasumi.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Ajitani Hifumi",
    img: "hifumi.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Wakaba Hinata",
    img: "hinata.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Kyouyama Kazusa",
    img: "kazusa.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Shimoe Koharu",
    img: "koharu.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Iochi Mari",
    img: "mari.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Shizuyama Mashiro",
    img: "mashiro.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Misono Mika",
    img: "mika.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Aomori Mine",
    img: "mine.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Kirifuji Nagisa",
    img: "nagisa.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Yutori Natsu",
    img: "natsu.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Utazumi Sakurako",
    img: "sakurako.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Sumi Serina",
    img: "serina.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Endou Shimiko",
    img: "shimiko.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Morizuki Suzumi",
    img: "suzumi.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Kenzaki Tsurugi",
    img: "tsurugi.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Kozeki Ui",
    img: "ui.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Ibaragi Yoshimi",
    img: "yoshimi.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Uzawa Reisa",
    img: "reisa.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Nakamasa Ichika",
    img: "ichika.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Yurizono Seia",
    img: "seia.jpg",
    opts: {
      school: ["Trinity"]
    }
  },
  {
    name: "Komakaze Rabu",
    img: "rabu.jpg",
    opts: {
      school: ["Trinity"],
    }
  },
  //--npc

  //Valkyrie
  {
    name: "Nemugaki Fubuki",
    img: "fubuki.jpg",
    opts: {
      school: ["Valkyrie"]
    }
  },
  {
    name: "Ogata Kanna",
    img: "kanna.jpg",
    opts: {
      school: ["Valkyrie"]
    }
  },
  {
    name: "Nakatsukasa Kirino",
    img: "kirino.jpg",
    opts: {
      school: ["Valkyrie"]
    }
  },
  //--npc
  {
    name: "Shima Konoka",
    img: "konoka.jpg",
    opts: {
      school: ["Valkyrie"],
      globalNPC: true,
    }
  },
  {
    name: "Kanbara Misuzu",
    img: "misuzu.jpg",
    opts: {
      school: ["Valkyrie"],
      jpNPC: true,
      globalNPC: true,
    }
  },

  //Highlander
  {
    name: "Tachibana Hikari",
    img: "hikari.jpg",
    opts: {
      school: ["Highlander"]
    }
  },
  {
    name: "Tachibana Nozomi",
    img: "nozomi.jpg",
    opts: {
      school: ["Highlander"]
    }
  },
  {
    name: "Utsumi Aoba",
    img: "aoba.jpg",
    opts: {
      school: ["Highlander"],
    }
  },
  //--npc
  {
    name: "Asagiri Suou",
    img: "suou.jpg",
    opts: {
      school: ["Highlander"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Hatta Asuka",
    img: "asuka.jpg",
    opts: {
      school: ["Highlander"],
      jpNPC: true,
      globalNPC: true,
      notyetGlobal: true,
    }
  },

  // Wild Hunt
  {
    name: "Sakurai Miyo",
    img: "miyo.jpg",
    opts: {
      school: ["WildHunt"],
    }
  },
  {
    name: "Wakasa Fuyu",
    img: "fuyu.jpg",
    opts: {
      school: ["WildHunt"],
    }
  },
  {
    name: "Usuba Ritsu",
    img: "ritsu.jpg",
    opts: {
      school: ["WildHunt"],
    }
  },
  {
    name: "Shirao Eri",
    img: "eri.jpg",
    opts: {
      school: ["WildHunt"],
    }
  },
  {
    name: "Itagaki Kanoe",
    img: "kanoe.jpg",
    opts: {
      school: ["WildHunt"],
    }
  },
  {
    name: "Kinui Rena",
    img: "rena.jpg",
    opts: {
      school: ["WildHunt"],
    }
  },
  {
    name: "Shiina Tsumugi",
    img: "tsumugi_new.jpg",
    opts: {
      school: ["WildHunt"],
      globalNPC: true
    }
  },
  {
    name: "Uruwashi Manami",
    img: "manami.jpg",
    opts: {
      school: ["WildHunt"],
      globalNPC: true,
      notyetGlobal: true
    }
  },
  {
    name: "Unrin'in Urara",
    img: "urara.jpg",
    opts: {
      school: ["WildHunt"],
      globalNPC: true,
      notyetGlobal: true
    }
  },
  // --npc
  {
    name: "Hiromi",
    img: "hiromi.jpg",
    opts: {
      school: ["WildHunt"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Kiyosumi Akira",
    img: "akira.jpg",
    opts: {
      school: ["WildHunt"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Miria",
    img: "miria.jpg",
    opts: {
      school: ["WildHunt"],
      jpNPC: true,
      globalNPC: true,
      dupes: true
    }
  },
  {
    name: "Kuonji Kanon",
    img: "kanon.jpg",
    opts: {
      school: ["WildHunt"],
      jpNPC: true,
      globalNPC: true,
      notyetGlobal: true
    }
  },
  {
    name: "Koshiro Sayo",
    img: "sayo.jpg",
    opts: {
      school: ["WildHunt"],
      jpNPC: true,
      globalNPC: true,
      notyetGlobal: true
    }
  },

  // Kronos
  {
    name: "Kazemaki Mai",
    img: "mai.jpg",
    opts: {
      school: ["Kronos"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Kawaru Shinon",
    img: "shinon.jpg",
    opts: {
      school: ["Kronos"],
      jpNPC: true,
      globalNPC: true,
    }
  },

  // Odyssey
  {
    name: "Toumi Kokoro",
    img: "kokoro.jpg",
    opts: {
      school: ["Odyssey"],
      notyetGlobal: true,
      globalNPC: true,
    }
  },
  {
    name: "Fuchigami Kotone",
    img: "kotone.jpg",
    opts: {
      school: ["Odyssey"],
      notyetGlobal: true,
      globalNPC: true,
    }
  },
  // npc
  {
    name: "Komori Sumika",
    img: "sumika.jpg",
    opts: {
      school: ["Odyssey"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Umiji Minato",
    img: "minato.jpg",
    opts: {
      school: ["Odyssey"],
      notyetGlobal: true,
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Tomoshita Ami",
    img: "ami.jpg",
    opts: {
      school: ["Odyssey"],
      notyetGlobal: true,
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Sengoku Mitsuki",
    img: "mitsuki.jpg",
    opts: {
      school: ["Odyssey"],
      notyetGlobal: true,
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Funamori Sanae",
    img: "sanae.jpg",
    opts: {
      school: ["Odyssey"],
      notyetGlobal: true,
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Gonokami Nanami",
    img: "nanami.jpg",
    opts: {
      school: ["Odyssey"],
      notyetGlobal: true,
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Sayuri",
    img: "sayuri.jpg",
    opts: {
      school: ["Odyssey"],
      notyetGlobal: true,
      globalNPC: true,
    }
  },
  {
    name: "Makina",
    img: "makina.jpg",
    opts: {
      school: ["Odyssey"],
      notyetGlobal: true,
      globalNPC: true,
    }
  },

  // General Student Council
  {
    name: "GSC President",
    img: "gsc_president.jpg",
    opts: {
      school: ["GSC"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "GSC President (?)",
    img: "gsc_president_alt.jpg",
    opts: {
      school: ["GSC"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Oki Aoi",
    img: "aoi.jpg",
    opts: {
      school: ["GSC"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Iwabitsu Ayumu",
    img: "ayumu.jpg",
    opts: {
      school: ["GSC"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Shiranui Kaya",
    img: "kaya.jpg",
    opts: {
      school: ["GSC"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Yuragi Momoka",
    img: "momoka.jpg",
    opts: {
      school: ["GSC"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Nanagami Rin",
    img: "rin.jpg",
    opts: {
      school: ["GSC"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Haine",
    img: "haine.jpg",
    opts: {
      school: ["GSC"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Sumomo",
    img: "sumomo.jpg",
    opts: {
      school: ["GSC"],
      jpNPC: true,
      globalNPC: true,
    }
  },

  //Other
  {
    name: "Hatsune Miku",
    img: "miku.jpg",
    opts: {
      school: ["Other"],
      collab: true
    }
  },
  {
    name: "Misaka Mikoto",
    img: "misaka.jpg",
    opts: {
      school: ["Other"],
      collab: true
    }
  },
  {
    name: "Shokuhou Misaki",
    img: "shokuhou.jpg",
    opts: {
      school: ["Other"],
      collab: true
    }
  },
  {
    name: "Saten Ruiko",
    img: "saten.jpg",
    opts: {
      school: ["Other"],
      collab: true
    }
  },
  //--npc
  {
    name: "Arona",
    img: "arona.jpg",
    opts: {
      school: ["Other"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Plana",
    img: "plana.jpg",
    opts: {
      school: ["Other"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Sora",
    img: "sora.jpg",
    opts: {
      school: ["Other"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Ein",
    img: "ein.jpg",
    opts: {
      school: ["Other"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Ohr",
    img: "ohr.jpg",
    opts: {
      school: ["Other"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Sof",
    img: "sof.jpg",
    opts: {
      school: ["Other"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Malkuth",
    img: "malkuth.jpg",
    opts: {
      school: ["Other"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Professor Smug",
    img: "prof-niyaniya.jpg",
    opts: {
      school: ["Other"],
      jpNPC: true,
      globalNPC: true,
    }
  },
  {
    name: "Kurihama Akemi",
    img: "akemi.jpg",
    opts: {
      school: ["Other"],
      jpNPC: true,
      globalNPC: true,
    }
  }
];

