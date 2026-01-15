window.cardsDatabase = [
    // --- ポケモン (Yamasou Deck) ---
    { 
        id: "yama1", name: "山下颯太", category: "Pokemon", stage: "Basic", hp: 60, type: "Colorless", 
        weakness: "Fighting", retreatCost: 1, points: 1, 
        attack: { name: "しばく", damage: 20, cost: { Colorless: 1 } },
        image: "Yamasitasouta.png" 
    },
    { 
        id: "winul1", name: "ア・ウィヌル", category: "Pokemon", stage: "Stage1", preEvolve: "山下颯太", hp: 100, type: "Fire", 
        weakness: "Dark", retreatCost: 2, points: 1, 
        attack: { name: "海老玉", damage: 70, cost: { Fire: 2, Colorless: 1 } },
        image: "AWINURU.png"
    },
    { 
        id: "yamasouEx", name: "Yamasou Ex", category: "Pokemon", stage: "Stage2", preEvolve: "ア・ウィヌル", hp: 190, type: "Fire", 
        weakness: "Dark", retreatCost: 3, points: 2, 
        ability: { name: "不眠", effect: "immune_sleep", description: "このポケモンは『眠り』にならない" },
        attack: { name: "このドロップで沈めます", damage: 120, cost: { Fire: 3, Colorless: 1 }, effect: "burn" },
        image: "YamasouEx.png"
    },
    { 
        id: "guttiEx", name: "GuttiEx", category: "Pokemon", stage: "Basic", hp: 140, type: "Fire", 
        weakness: "Fighting", retreatCost: 2, points: 2, 
        ability: { name: "鉄壁", effect: "reduce_20", description: "受ける技のダメージ-20" },
        attack: { name: "Bring it up", damage: 60, cost: { Fire: 2 }, effect: "accelerate_fire" },
        image: "GuttiEx.png"
    },

    // --- MahiroRuse Deck ポケモン ---
    { 
        id: "ruseEx", name: "Ruse Ex", category: "Pokemon", hp: 150, type: "Water", stage: "Basic", points: 2,
        image: "RuseEx.png",
        ability: { name: "LIKE THAT", description: "山札上3枚トラッシュし、このターン+30ダメージ (1回/ターン)", effect: "mill_3_buff_30" },
        attack: { name: "Valkyrie", cost: {Water:3, Colorless:1}, damage: 120, effect: "self_dmg_20" },
        weakness: "Grass", retreatCost: 3
    },
    { 
        id: "mahiroEx", name: "MAHIRO Ex", category: "Pokemon", hp: 140, type: "Water", stage: "Basic", points: 2,
        image: "MahiroEx.png",
        ability: { name: "Cannon Fire", description: "手札を1枚捨て、他ポケモンに水エネをつける (1回/ターン)", effect: "discard_hand_attach_water" },
        attack: { name: "New Game", cost: {Water:2}, damage: 80, effect: "scale_trash_water" },
        weakness: "Grass", retreatCost: 2
    },
    { 
        id: "nosuke", name: "Nosuke", category: "Pokemon", hp: 60, type: "Water", stage: "Basic", points: 1,
        image: "Nosuke.png",
        attack: { name: "ありのままで", cost: {Water:1}, damage: 10, effect: "force_switch_opp" },
        weakness: "Grass", retreatCost: 1
    },
    { 
        id: "duncan", name: "Duncan", category: "Pokemon", hp: 80, type: "Water", stage: "Basic", points: 1,
        image: "Duncan.png",
        attack: { name: "Pieces", cost: {Water:1}, damage: 10, effect: "draw_1" },
        weakness: "Lightning", retreatCost: 2
    },

    // --- MartinMasashi Deck ポケモン (新規) ---
    { 
        id: 'glases', name: 'Glases', category: 'Pokemon', stage: 'Basic', hp: 50, type: 'Colorless', retreatCost: 0, points: 1,
        attack: { name: '回避ステップ', cost: { Colorless:1 }, damage: 0, effect: 'invincible_coin_1' }, 
        image: "Glasses.png" 
    },
    { 
        id: 'masashi', name: '渡辺雅史 Ex', category: 'Pokemon', stage: 'Stage1', preEvolve: 'Glases', hp: 180, type: 'Dark', weakness: 'Grass', retreatCost: 2, points: 2, tags:['ex'], 
        ability: { name: 'ミッドテンポは癌に効く', description: '後攻なら相手の逃げるエネ+2', effect: 'opp_retreat_tax_if_second' }, 
        attack: { name: 'Last Bell', cost: { Dark:2 }, damage: 100, effect: 'doom_counter_3' }, 
        image: "MidtimpoMasashi.png"
    },
    { 
        id: 'yangun', name: 'ヤン=ガン=イ=タン', category: 'Pokemon', stage: 'Basic', hp: 60, type: 'Dark', retreatCost: 3, weakness: 'Grass', points: 1,
        attack: { name: '不吉な予兆', cost: { Dark:1 }, damage: 10, effect: 'attach_dark_deck' }, 
        image: "Yangan.png"  
    },
    { 
        id: 'mantin', name: 'マン=ティン=ベ=ナティン', category: 'Pokemon', stage: 'Stage1', preEvolve: 'ヤン=ガン=イ=タン', hp: 130, type: 'Dark', weakness: 'Water', retreatCost: 1, points: 1,
        ability: { name: 'I have never lost before', description: '先攻なら最大HP+50', effect: 'hp_buff_if_first' }, 
        attack: { name: 'Think about you', cost: { Dark:2, Colorless:1 }, damage: 120, effect: 'sleep_discard_2_random' }, 
        image: "Martin.png"
    },

    // --- トレーナー & グッズ ---
    { 
        id: "marz", name: "Marz", category: "Trainer", 
        effect: "marz_logic", description: "相手の手札を山札に戻す。相手はサイド枚数分引く。",
        image: "Marz.png"
    },
    { 
        id: "epos", name: "EposのPlasticBox", category: "Trainer", 
        effect: "draw_2", description: "山札を2枚引く",
        image: "Eposplasticbox.png"
    },
    { 
        id: "eposBox", name: "EposのPlasticBox", category: "Trainer", 
        effect: "draw_2", description: "山札から2枚引く",
        image: "Eposplasticbox.png"
    },
    { 
        id: "runa", name: "Runa", category: "Trainer", 
        effect: "buff_yamasou", description: "この番YamasouExのダメージ+69",
        image: "Runa.png"
    },
    { 
        id: "meiko", name: "種田芽衣子", category: "Trainer", 
        effect: "search_pokemon_random", description: "山札からランダムにポケモンを1枚手札に加える",
        image: "Mayko.png"
    },
    { 
        id: "rc505", name: "RC505mk2", category: "Trainer", 
        effect: "search_basic_random", description: "山札からたねポケモンを1枚ランダムに手札に加える",
        image: "RC505mk2.png"
    },
    { 
        id: "konnyaku", name: "こんにゃく", category: "Trainer", 
        effect: "heal_specifi_20", description: "山下一族のHPを20回復",
        image: "Konnyaku.png"
    },
    { 
        id: "launchPad", name: "Launch Pad", category: "Trainer", 
        effect: "search_top_deck", description: "山札から好きなカードを選び、山札の一番上に置く",
        image: "LP.png"
    },
    { 
        id: "factoryReset", name: "Factory Reset", category: "Trainer", 
        effect: "devolution_chance", description: "コイン2回表なら相手を退化させる", 
        image: "Factoryreset.png"
    },
    { 
        id: "sy1000", name: "SY-1000", category: "Trainer", 
        description: "手札を1枚捨てて1枚引く", effect: "discard_1_draw_1", 
        image: "SY1000.png"
    },
    { 
        id: "sae", name: "さえ", category: "Trainer", 
        description: "バトル場の水ポケモンのHPを40回復", effect: "heal_active_water_40", 
        image: "Sae.png"
    },
    // --- MartinMasashi Deck トレーナー ---
    { 
        id: 'ikumi', name: 'いくみ', category: 'Trainer', 
        description: 'バトル場の「渡辺雅史」のHPを50回復', effect: 'heal_masashi_50', 
         image: "193.png"
    },
    { 
        id: 'cables', name: 'Cables', category: 'Trainer', 
        description: 'この番、対Exダメージ+20', effect: 'buff_vs_ex_20', 
        image: "Cables.png"
    },
    { 
        id: 'fackoff', name: 'F@ckoff', category: 'Trainer', 
        description: '被弾時コイン3回で2回表なら無効化するバフを付与', effect: 'apply_defense_gamble', 
        image: "F@ckoff.png"
    }
];

window.decks = [
    {
        name: "Yamasou Fire Deck",
        color: "#e74c3c",
        energies: ["Fire"], 
        cardIds: [
            "yama1", "yama1",
            "winul1", "winul1",
            "yamasouEx", "yamasouEx",
            "guttiEx", "guttiEx",
            "runa",
            "meiko", "meiko",
            "konnyaku", "konnyaku",
            "rc505", "rc505",
            "epos", "epos",
            "marz",
            "factoryReset", 
            "launchPad"
        ]
    },
    {
        name: "MahiroRuse Deck",
        color: "#3498db",
        energies: ["Water"],
        cardIds: [
            "ruseEx", "ruseEx", "mahiroEx", "mahiroEx", 
            "nosuke", "nosuke", "duncan", "duncan",
            "sy1000", "sy1000", "launchPad", "launchPad",
            "rc505", "marz", "eposBox", "eposBox",
            "sae", "sae", "factoryReset", "rc505"
        ]
    },
    {
        name: "MartinMasashi", 
        color: "#8e44ad", 
        energies: ["Dark"],
        cardIds: [
            'rc505','rc505',    
            'epos','epos', 
            'yangun','yangun', 
            'mantin','mantin', 
            'glases','glases', 
            'masashi','masashi', 
            'marz', 
            'fackoff','fackoff', 
            'cables','cables', 
            'factoryReset', 
            'ikumi','ikumi'
        ]
    }
];