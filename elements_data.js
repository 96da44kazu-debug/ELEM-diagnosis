// elements_data.js (原子番号 1〜103 フルデータ版)
// 出典ベース: IUPAC / NIST Chemistry WebBook / 理科年表（標準的な物理化学値）
// en: 電気陰性度(Pauling), ie: 第1イオン化エネルギー(eV), mp: 融点(K), ar: 計算値/共有結合基準の原子半径(pm)
// ox: 代表的な酸化数の数（多様性指標）, cat: 元素分類
// 未確定・実験値なしのデータは null

window.ELEMENTS_RAW = [
  { z: 1,   sym: "H",  name: "水素",           cat: "nonmetal",   en: 2.20, ie: 13.60, mp: 14.0,   ar: 53,  ox: 2, note: "宇宙で最も多い元素。軽くて燃えやすく、水や有機物の基本。" },
  { z: 2,   sym: "He", name: "ヘリウム",       cat: "noble",      en: null, ie: 24.59, mp: 1.0,    ar: 31,  ox: 0, note: "全元素で最もイオン化エネルギーが高く、極めて安定な希ガス。" },
  { z: 3,   sym: "Li", name: "リチウム",       cat: "alkali",     en: 0.98, ie: 5.39,  mp: 453.7,  ar: 167, ox: 1, note: "最も軽い金属。リチウムイオン電池の主役。" },
  { z: 4,   sym: "Be", name: "ベリリウム",     cat: "alkaline",   en: 1.57, ie: 9.32,  mp: 1560,   ar: 112, ox: 1, note: "軽くて硬い金属。X線を通しやすい性質を持つ。" },
  { z: 5,   sym: "B",  name: "ホウ素",         cat: "metalloid",  en: 2.04, ie: 8.30,  mp: 2349,   ar: 87,  ox: 1, note: "耐熱ガラスや半導体に使われる半金属。" },
  { z: 6,   sym: "C",  name: "炭素",           cat: "nonmetal",   en: 2.55, ie: 11.26, mp: 3823,   ar: 67,  ox: 5, note: "ダイヤモンドから黒鉛、生命の体まで作る変幻自在の元素。" },
  { z: 7,   sym: "N",  name: "窒素",           cat: "nonmetal",   en: 3.04, ie: 14.53, mp: 63.2,   ar: 56,  ox: 6, note: "空気の約78%を占める。タンパク質や肥料の材料。" },
  { z: 8,   sym: "O",  name: "酸素",           cat: "nonmetal",   en: 3.44, ie: 13.62, mp: 54.4,   ar: 48,  ox: 2, note: "電気陰性度がとても高く、燃焼と呼吸に欠かせない。" },
  { z: 9,   sym: "F",  name: "フッ素",         cat: "halogen",    en: 3.98, ie: 17.42, mp: 53.5,   ar: 42,  ox: 1, note: "全元素で電気陰性度トップ。反応性が極めて激しい。" },
  { z: 10,  sym: "Ne", name: "ネオン",         cat: "noble",      en: null, ie: 21.56, mp: 24.6,   ar: 38,  ox: 0, note: "放電すると赤橙色に光る、非常に安定した希ガス。" },

  { z: 11,  sym: "Na", name: "ナトリウム",     cat: "alkali",     en: 0.93, ie: 5.14,  mp: 371.0,  ar: 190, ox: 1, note: "水と激しく反応するアルカリ金属。食塩の成分。" },
  { z: 12,  sym: "Mg", name: "マグネシウム",   cat: "alkaline",   en: 1.31, ie: 7.65,  mp: 923,    ar: 145, ox: 1, note: "燃やすとまぶしい白い光を放つ軽量金属。" },
  { z: 13,  sym: "Al", name: "アルミニウム",   cat: "posttrans",  en: 1.61, ie: 5.99,  mp: 933.5,  ar: 118, ox: 1, note: "軽くてさびにくい（酸化被膜）。缶や航空機に大活躍。" },
  { z: 14,  sym: "Si", name: "ケイ素",         cat: "metalloid",  en: 1.90, ie: 8.15,  mp: 1687,   ar: 111, ox: 2, note: "地殻に豊富。スマホやPCの半導体の主役。" },
  { z: 15,  sym: "P",  name: "リン",           cat: "nonmetal",   en: 2.19, ie: 10.49, mp: 317.3,  ar: 98,  ox: 4, note: "DNAやATP、マッチの側薬などに含まれる。" },
  { z: 16,  sym: "S",  name: "硫黄",           cat: "nonmetal",   en: 2.58, ie: 10.36, mp: 388.4,  ar: 88,  ox: 4, note: "黄色の結晶。火山地帯や温泉、火薬でおなじみ。" },
  { z: 17,  sym: "Cl", name: "塩素",           cat: "halogen",    en: 3.16, ie: 12.97, mp: 171.6,  ar: 79,  ox: 5, note: "強い殺菌・漂白作用を持つハロゲン。プールや食塩に。" },
  { z: 18,  sym: "Ar", name: "アルゴン",       cat: "noble",      en: null, ie: 15.76, mp: 83.8,   ar: 71,  ox: 0, note: "空気の約1%を占める希ガス。溶接や電球の封入ガスに。" },
  { z: 19,  sym: "K",  name: "カリウム",       cat: "alkali",     en: 0.82, ie: 4.34,  mp: 336.5,  ar: 243, ox: 1, note: "ナトリウム以上に水と激しく反応。炎色反応は赤紫。" },
  { z: 20,  sym: "Ca", name: "カルシウム",     cat: "alkaline",   en: 1.00, ie: 6.11,  mp: 1115,   ar: 194, ox: 1, note: "骨や歯、石灰岩の主成分。炎色反応は橙赤。" },

  { z: 21,  sym: "Sc", name: "スカンジウム",   cat: "transition", en: 1.36, ie: 6.56,  mp: 1814,   ar: 184, ox: 1, note: "軽くて強いアルミ合金や競技用フレームに少量添加される。" },
  { z: 22,  sym: "Ti", name: "チタン",         cat: "transition", en: 1.54, ie: 6.83,  mp: 1941,   ar: 176, ox: 3, note: "軽くて強く、さびにくい。航空機や医療用インプラントに。" },
  { z: 23,  sym: "V",  name: "バナジウム",     cat: "transition", en: 1.63, ie: 6.75,  mp: 2183,   ar: 171, ox: 4, note: "酸化数によって色が次々変わる。強靭な鋼の材料。" },
  { z: 24,  sym: "Cr", name: "クロム",         cat: "transition", en: 1.66, ie: 6.77,  mp: 2180,   ar: 166, ox: 4, note: "ステンレス鋼をさびにくくする光沢の強い金属。" },
  { z: 25,  sym: "Mn", name: "マンガン",       cat: "transition", en: 1.55, ie: 7.43,  mp: 1519,   ar: 161, ox: 6, note: "非常に多くの酸化数を持つ。乾電池や鉄鋼の強化に。" },
  { z: 26,  sym: "Fe", name: "鉄",             cat: "transition", en: 1.83, ie: 7.90,  mp: 1811,   ar: 156, ox: 3, note: "文明を支える最重要金属。血液のヘモグロビンにも必須。" },
  { z: 27,  sym: "Co", name: "コバルト",       cat: "transition", en: 1.88, ie: 7.88,  mp: 1768,   ar: 152, ox: 2, note: "美しい青色の顔料や電池、強力な磁石に使われる。" },
  { z: 28,  sym: "Ni", name: "ニッケル",       cat: "transition", en: 1.91, ie: 7.64,  mp: 1728,   ar: 149, ox: 2, note: "硬貨やステンレスに使われる、さびにくい金属。" },
  { z: 29,  sym: "Cu", name: "銅",             cat: "transition", en: 1.90, ie: 7.73,  mp: 1358,   ar: 145, ox: 2, note: "電気と熱をよく通す赤い金属。電線や硬貨の主役。" },
  { z: 30,  sym: "Zn", name: "亜鉛",           cat: "transition", en: 1.65, ie: 9.39,  mp: 692.7,  ar: 142, ox: 1, note: "トタン（めっき）や真鍮、乾電池の負極に使われる。" },

  { z: 31,  sym: "Ga", name: "ガリウム",       cat: "posttrans",  en: 1.81, ie: 6.00,  mp: 302.9,  ar: 136, ox: 1, note: "手のひらの温度（約30℃）で溶ける不思議な金属。LED材料。" },
  { z: 32,  sym: "Ge", name: "ゲルマニウム",   cat: "metalloid",  en: 2.01, ie: 7.90,  mp: 1211,   ar: 125, ox: 2, note: "初期のトランジスタや光ファイバーに使われた半金属。" },
  { z: 33,  sym: "As", name: "ヒ素",           cat: "metalloid",  en: 2.18, ie: 9.79,  mp: 1090,   ar: 114, ox: 3, note: "毒性で知られるが、高速半導体（GaAs）としても重要。" },
  { z: 34,  sym: "Se", name: "セレン",         cat: "nonmetal",   en: 2.55, ie: 9.75,  mp: 494,    ar: 103, ox: 3, note: "光が当たると電気を通しやすくなる。コピー機や太陽電池に。" },
  { z: 35,  sym: "Br", name: "臭素",           cat: "halogen",    en: 2.96, ie: 11.81, mp: 265.8,  ar: 94,  ox: 4, note: "常温で液体の数少ない元素（赤褐色）。" },
  { z: 36,  sym: "Kr", name: "クリプトン",     cat: "noble",      en: 3.00, ie: 14.00, mp: 115.8,  ar: 88,  ox: 1, note: "希ガスながら条件次第でフッ素と化合物を作る。" },
  { z: 37,  sym: "Rb", name: "ルビジウム",     cat: "alkali",     en: 0.82, ie: 4.18,  mp: 312.5,  ar: 265, ox: 1, note: "非常に反応性の高いアルカリ金属。原子時計に利用される。" },
  { z: 38,  sym: "Sr", name: "ストロンチウム", cat: "alkaline",   en: 0.95, ie: 5.69,  mp: 1050,   ar: 219, ox: 1, note: "花火の鮮やかな紅色（炎色反応）をつくる元素。" },
  { z: 39,  sym: "Y",  name: "イットリウム",   cat: "transition", en: 1.22, ie: 6.22,  mp: 1799,   ar: 212, ox: 1, note: "赤色蛍光体や高温超伝導体などに使われるレアアース。" },
  { z: 40,  sym: "Zr", name: "ジルコニウム",   cat: "transition", en: 1.33, ie: 6.63,  mp: 2128,   ar: 206, ox: 1, note: "耐食性が非常に高く、人工ダイヤモンド（ジルコニア）の材料。" },

  { z: 41,  sym: "Nb", name: "ニオブ",         cat: "transition", en: 1.60, ie: 6.76,  mp: 2750,   ar: 198, ox: 2, note: "リニアモーターカーの超伝導磁石に欠かせない金属。" },
  { z: 42,  sym: "Mo", name: "モリブデン",     cat: "transition", en: 2.16, ie: 7.09,  mp: 2896,   ar: 190, ox: 4, note: "融点がとても高く、耐熱合金や酵素の働きに重要。" },
  { z: 43,  sym: "Tc", name: "テクネチウム",   cat: "transition", en: 1.90, ie: 7.28,  mp: 2430,   ar: 183, ox: 3, note: "最初に人工合成された元素。医療用画像診断に利用される。" },
  { z: 44,  sym: "Ru", name: "ルテニウム",     cat: "transition", en: 2.20, ie: 7.36,  mp: 2607,   ar: 178, ox: 4, note: "白金族の一つ。優れた触媒として化学工業で活躍。" },
  { z: 45,  sym: "Rh", name: "ロジウム",       cat: "transition", en: 2.28, ie: 7.46,  mp: 2237,   ar: 173, ox: 2, note: "自動車の排ガス浄化触媒に使われる超希少金属。" },
  { z: 46,  sym: "Pd", name: "パラジウム",     cat: "transition", en: 2.20, ie: 8.34,  mp: 1828,   ar: 169, ox: 2, note: "水素を大量に吸収する性質を持つ。触媒や歯科材料に。" },
  { z: 47,  sym: "Ag", name: "銀",             cat: "transition", en: 1.93, ie: 7.58,  mp: 1235,   ar: 165, ox: 1, note: "全金属の中で電気・熱の伝導率がNo.1。" },
  { z: 48,  sym: "Cd", name: "カドミウム",     cat: "transition", en: 1.69, ie: 8.99,  mp: 594.2,  ar: 161, ox: 1, note: "かつて電池や顔料に使われたが、環境規制の対象。" },
  { z: 49,  sym: "In", name: "インジウム",     cat: "posttrans",  en: 1.78, ie: 5.79,  mp: 429.7,  ar: 156, ox: 1, note: "スマホのタッチパネル（透明電極）に欠かせないレアメタル。" },
  { z: 50,  sym: "Sn", name: "スズ",           cat: "posttrans",  en: 1.96, ie: 7.34,  mp: 505.1,  ar: 145, ox: 2, note: "ブリキやはんだに使われる、やわらかい金属。" },

  { z: 51,  sym: "Sb", name: "アンチモン",     cat: "metalloid",  en: 2.05, ie: 8.61,  mp: 903.8,  ar: 133, ox: 2, note: "難燃剤や鉛合金の硬化剤に使われる半金属。" },
  { z: 52,  sym: "Te", name: "テルル",         cat: "metalloid",  en: 2.10, ie: 9.01,  mp: 722.7,  ar: 123, ox: 3, note: "太陽電池や熱電変換材料に使われるレアメタル。" },
  { z: 53,  sym: "I",  name: "ヨウ素",         cat: "halogen",    en: 2.66, ie: 10.45, mp: 386.9,  ar: 115, ox: 4, note: "デンプンと青紫色に反応。昇華しやすい黒紫の固体。" },
  { z: 54,  sym: "Xe", name: "キセノン",       cat: "noble",      en: 2.60, ie: 12.13, mp: 161.4,  ar: 108, ox: 3, note: "自動車のヘッドライトやイオンエンジンに使われる重い希ガス。" },
  { z: 55,  sym: "Cs", name: "セシウム",       cat: "alkali",     en: 0.79, ie: 3.89,  mp: 301.6,  ar: 298, ox: 1, note: "第1イオン化エネルギーが極めて低く、1秒の定義にも使われる。" },
  { z: 56,  sym: "Ba", name: "バリウム",       cat: "alkaline",   en: 0.89, ie: 5.21,  mp: 1000,   ar: 253, ox: 1, note: "X線検査（造影剤）や緑色の花火（炎色反応）でおなじみ。" },
  { z: 57,  sym: "La", name: "ランタン",       cat: "lanthanide", en: 1.10, ie: 5.58,  mp: 1193,   ar: 195, ox: 1, note: "ランタノイドの代表。カメラの高性能レンズなどに使われる。" },
  { z: 58,  sym: "Ce", name: "セリウム",       cat: "lanthanide", en: 1.12, ie: 5.54,  mp: 1068,   ar: 185, ox: 2, note: "レアアースの中で最も豊富。ガラス研磨剤や排ガス触媒に。" },
  { z: 59,  sym: "Pr", name: "プラセオジム",   cat: "lanthanide", en: 1.13, ie: 5.47,  mp: 1208,   ar: 247, ox: 1, note: "ガラスや磁石の添加剤として使われるランタノイド。" },
  { z: 60,  sym: "Nd", name: "ネオジム",       cat: "lanthanide", en: 1.14, ie: 5.53,  mp: 1297,   ar: 206, ox: 1, note: "世界最強クラスの永久磁石（ネオジム磁石）の主役。" },

  { z: 61,  sym: "Pm", name: "プロメチウム",   cat: "lanthanide", en: 1.13, ie: 5.58,  mp: 1315,   ar: 205, ox: 1, note: "ランタノイドの中で唯一、安定同位体を持たない放射性元素。" },
  { z: 62,  sym: "Sm", name: "サマリウム",     cat: "lanthanide", en: 1.17, ie: 5.64,  mp: 1345,   ar: 238, ox: 2, note: "高温に強いサマリウムコバルト磁石に使われる。" },
  { z: 63,  sym: "Eu", name: "ユーロピウム",   cat: "lanthanide", en: 1.20, ie: 5.67,  mp: 1099,   ar: 231, ox: 2, note: "赤色や青色の蛍光体として、ディスプレイや紙幣の偽造防止に。" },
  { z: 64,  sym: "Gd", name: "ガドリニウム",   cat: "lanthanide", en: 1.20, ie: 6.15,  mp: 1585,   ar: 233, ox: 1, note: "MRI検査の造影剤などに利用される磁性元素。" },
  { z: 65,  sym: "Tb", name: "テルビウム",     cat: "lanthanide", en: 1.20, ie: 5.86,  mp: 1629,   ar: 225, ox: 1, note: "緑色蛍光体や光磁気ディスクに使われるレアアース。" },
  { z: 66,  sym: "Dy", name: "ジスプロシウム", cat: "lanthanide", en: 1.22, ie: 5.94,  mp: 1680,   ar: 228, ox: 1, note: "EV用モーターのネオジム磁石の耐熱性を高める。" },
  { z: 67,  sym: "Ho", name: "ホルミウム",     cat: "lanthanide", en: 1.23, ie: 6.02,  mp: 1734,   ar: 226, ox: 1, note: "全元素中で最大級の磁気モーメントを持つ。" },
  { z: 68,  sym: "Er", name: "エルビウム",     cat: "lanthanide", en: 1.24, ie: 6.11,  mp: 1802,   ar: 226, ox: 1, note: "光ファイバー通信の信号増幅器に欠かせない元素。" },
  { z: 69,  sym: "Tm", name: "ツリウム",       cat: "lanthanide", en: 1.25, ie: 6.18,  mp: 1818,   ar: 222, ox: 1, note: "携帯型X線装置やレーザー材料に使われる希少元素。" },
  { z: 70,  sym: "Yb", name: "イッテルビウム", cat: "lanthanide", en: 1.10, ie: 6.25,  mp: 1097,   ar: 222, ox: 2, note: "次世代の超精密光格子時計やファイバーレーザーに。" },

  { z: 71,  sym: "Lu", name: "ルテチウム",     cat: "lanthanide", en: 1.27, ie: 5.43,  mp: 1925,   ar: 217, ox: 1, note: "ランタノイド最後の元素。密度が高く硬い金属。" },
  { z: 72,  sym: "Hf", name: "ハフニウム",     cat: "transition", en: 1.30, ie: 6.83,  mp: 2506,   ar: 208, ox: 1, note: "中性子をよく吸収し、半導体の絶縁膜にも使われる。" },
  { z: 73,  sym: "Ta", name: "タンタル",       cat: "transition", en: 1.50, ie: 7.55,  mp: 3290,   ar: 200, ox: 1, note: "耐食性が抜群に高く、スマホのコンデンサに必須。" },
  { z: 74,  sym: "W",  name: "タングステン",   cat: "transition", en: 2.36, ie: 7.86,  mp: 3695,   ar: 193, ox: 4, note: "全金属の中で融点が最高。電球のフィラメントに。" },
  { z: 75,  sym: "Re", name: "レニウム",       cat: "transition", en: 1.90, ie: 7.83,  mp: 3459,   ar: 188, ox: 4, note: "タングステンに次ぐ高融点。ジェットエンジンのタービンに。" },
  { z: 76,  sym: "Os", name: "オスミウム",     cat: "transition", en: 2.20, ie: 8.44,  mp: 3306,   ar: 185, ox: 4, note: "全元素の中で密度が最大（とても重い）。万年筆のペン先にも。" },
  { z: 77,  sym: "Ir", name: "イリジウム",     cat: "transition", en: 2.20, ie: 8.97,  mp: 2719,   ar: 180, ox: 3, note: "極めて耐食性が高い。恐竜絶滅の地層からも見つかる。" },
  { z: 78,  sym: "Pt", name: "白金",           cat: "transition", en: 2.28, ie: 8.96,  mp: 2041,   ar: 177, ox: 3, note: "極めて反応しにくく、優秀な触媒（プラチナ）としても活躍。" },
  { z: 79,  sym: "Au", name: "金",             cat: "transition", en: 2.54, ie: 9.23,  mp: 1337,   ar: 174, ox: 2, note: "電気陰性度が高い貴金属。王水以外にはほとんど溶けない。" },
  { z: 80,  sym: "Hg", name: "水銀",           cat: "transition", en: 2.00, ie: 10.44, mp: 234.3,  ar: 171, ox: 2, note: "常温で液体の唯一の金属。" },

  { z: 81,  sym: "Tl", name: "タリウム",       cat: "posttrans",  en: 1.62, ie: 6.11,  mp: 577,    ar: 156, ox: 2, note: "鉛のようにやわらかい金属。毒性が高く厳重管理される。" },
  { z: 82,  sym: "Pb", name: "鉛",             cat: "posttrans",  en: 2.33, ie: 7.42,  mp: 600.6,  ar: 154, ox: 2, note: "密度が高く、X線などの放射線を遮るのに使われる。" },
  { z: 83,  sym: "Bi", name: "ビスマス",       cat: "posttrans",  en: 2.02, ie: 7.29,  mp: 544.7,  ar: 143, ox: 2, note: "冷却すると虹色に輝く階段状の美しい結晶をつくる。" },
  { z: 84,  sym: "Po", name: "ポロニウム",     cat: "metalloid",  en: 2.00, ie: 8.41,  mp: 527,    ar: 135, ox: 2, note: "キュリー夫妻が発見した強い放射性元素。" },
  { z: 85,  sym: "At", name: "アスタチン",     cat: "halogen",    en: 2.20, ie: 9.30,  mp: 575,    ar: 127, ox: 2, note: "天然に極めてわずかしか存在しない放射性ハロゲン。" },
  { z: 86,  sym: "Rn", name: "ラドン",         cat: "noble",      en: null, ie: 10.75, mp: 202,    ar: 120, ox: 0, note: "すべての同位体が放射性の希ガス。温泉に含まれることも。" },
  { z: 87,  sym: "Fr", name: "フランシウム",   cat: "alkali",     en: 0.70, ie: 4.07,  mp: 300,    ar: 348, ox: 1, note: "非常に不安定で半減期が短い、極めて希少なアルカリ金属。" },
  { z: 88,  sym: "Ra", name: "ラジウム",       cat: "alkaline",   en: 0.90, ie: 5.28,  mp: 973,    ar: 283, ox: 1, note: "キュリー夫妻が発見。かつて夜光塗料に使われた放射性元素。" },
  { z: 89,  sym: "Ac", name: "アクチニウム",   cat: "actinide",   en: 1.10, ie: 5.17,  mp: 1323,   ar: 195, ox: 1, note: "アクチノイドの代表元素。青白く光るほど放射能が強い。" },
  { z: 90,  sym: "Th", name: "トリウム",       cat: "actinide",   en: 1.30, ie: 6.31,  mp: 2023,   ar: 180, ox: 1, note: "天然に比較的多く存在する放射性金属。次世代原子炉候補。" },

  { z: 91,  sym: "Pa", name: "プロトアクチニウム", cat: "actinide", en: 1.50, ie: 5.89, mp: 1841, ar: 180, ox: 2, note: "ウランの崩壊過程で生じる希少な放射性金属。" },
  { z: 92,  sym: "U",  name: "ウラン",         cat: "actinide",   en: 1.38, ie: 6.19,  mp: 1405,   ar: 175, ox: 4, note: "天然に存在する最も重い元素の一つ。原子力発電の燃料。" },
  { z: 93,  sym: "Np", name: "ネプツニウム",   cat: "actinide",   en: 1.36, ie: 6.27,  mp: 917,    ar: 175, ox: 4, note: "ウランより重い最初の人工元素（海王星が由来）。" },
  { z: 94,  sym: "Pu", name: "プルトニウム",   cat: "actinide",   en: 1.28, ie: 6.03,  mp: 912.5,  ar: 175, ox: 4, note: "複数の酸化数と結晶構造を持つ重い人工元素。" },
  { z: 95,  sym: "Am", name: "アメリシウム",   cat: "actinide",   en: 1.30, ie: 5.97,  mp: 1449,   ar: 175, ox: 3, note: "一部の煙感知器に微量使われていた人工元素。" },
  { z: 96,  sym: "Cm", name: "キュリウム",     cat: "actinide",   en: 1.30, ie: 5.99,  mp: 1613,   ar: 176, ox: 2, note: "キュリー夫妻にちなんで名付けられた人工元素。" },
  { z: 97,  sym: "Bk", name: "バークリウム",   cat: "actinide",   en: 1.30, ie: 6.20,  mp: 1259,   ar: null,ox: 2, note: "カリフォルニア大学バークレー校にちなむ人工元素。" },
  { z: 98,  sym: "Cf", name: "カリホルニウム", cat: "actinide",   en: 1.30, ie: 6.28,  mp: 1173,   ar: null,ox: 2, note: "強い中性子源として鉱物探査やがん治療研究に使われる。" },
  { z: 99,  sym: "Es", name: "アインスタイニウム", cat: "actinide", en: 1.30, ie: 6.42, mp: 1133, ar: null,ox: 1, note: "アインシュタインにちなむ、非常に希少な人工元素。" },
  { z: 100, sym: "Fm", name: "フェルミウム",   cat: "actinide",   en: 1.30, ie: 6.50,  mp: 1800,   ar: null,ox: 1, note: "エンリコ・フェルミにちなむ超ウラン元素。" },

  { z: 101, sym: "Md", name: "メンデレビウム", cat: "actinide",   en: 1.30, ie: 6.58,  mp: 1100,   ar: null,ox: 2, note: "周期表の父メンデレーエフにちなむ人工元素。" },
  { z: 102, sym: "No", name: "ノーベリウム",   cat: "actinide",   en: 1.30, ie: 6.65,  mp: 1100,   ar: null,ox: 2, note: "アルフレッド・ノーベルにちなむ人工元素。2価が安定。" },
  { z: 103, sym: "Lr", name: "ローレンシウム", cat: "actinide",   en: 1.30, ie: 4.90,  mp: 1900,   ar: null,ox: 1, note: "アクチノイド最後の103番元素。短寿命の人工放射性元素。" }
];

// 実データから5角形スコア(0〜100)を自動算出する関数
// 順序: [反応性, 結合力, 安定性, 感受性, 汎用性]
window.calcElementScores = function(el) {
  // 反応性: 電気陰性度の極端さ（中心2.0からの離れ具合）。希ガスは極端に低い
  let reactivity = 50;
  if (el.cat === "noble") {
    reactivity = Math.max(5, Math.round(35 - (el.ie - 10)));
  } else if (el.en !== null) {
    reactivity = Math.min(100, Math.round(25 + Math.abs(el.en - 2.0) * 38));
  }

  // 結合力: 電気陰性度を 0.7〜4.0 → 0〜100 に線形変換（希ガスは低め）
  const bonding = (el.cat === "noble")
    ? 8
    : (el.en !== null ? Math.min(100, Math.max(5, Math.round(((el.en - 0.7) / 3.3) * 100))) : 45);

  // 安定性: 融点の高さ（希ガスは化学的安定性のため高評価）
  const stability = (el.cat === "noble")
    ? 95
    : (el.mp !== null ? Math.min(100, Math.max(5, Math.round((Math.log10(Math.max(el.mp, 10)) - 1) / 2.6 * 100))) : 50);

  // 感受性: イオン化エネルギーが小さい（電子が飛び出しやすい） or 電気陰性度が極端に高い
  let sensitivity = 50;
  if (el.cat === "noble") {
    sensitivity = 10;
  } else if (el.ie !== null) {
    sensitivity = Math.min(100, Math.max(10, Math.round(110 - el.ie * 5.2)));
    if (el.en !== null && el.en > 3.0) sensitivity = Math.min(100, sensitivity + 45);
  }

  // 汎用性: 代表的な酸化数の数(ox)をベースに算出
  const versatility = Math.min(100, Math.max(15, Math.round(20 + (el.ox || 1) * 14)));

  return [reactivity, bonding, stability, sensitivity, versatility];
};