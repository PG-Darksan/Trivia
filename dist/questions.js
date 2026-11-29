window.QUIZ_QUESTIONS = [
  {
    "id": "octopus",
    "category": "生きもの",
    "prompt": "タコの心臓は、\nいくつある？",
    "choices": [
      "1つ",
      "2つ",
      "3つ",
      "4つ"
    ],
    "answer": 2,
    "explanation": "タコには全身へ血を送る心臓が1つと、左右のエラへ血を送るエラ心臓が2つ、合計3つの心臓があります。",
    "hint": "全身用とは別に、左右のエラにそれぞれ専用のポンプを持っています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「タコ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BF%E3%82%B3#%E5%BE%AA%E7%92%B0%E7%B3%BB:~:text=%E3%81%9D%E3%81%AE%E3%81%9F%E3%82%81%E3%80%8C3%E3%81%A4%E3%81%AE%E5%BF%83%E8%87%93%E3%82%92%E6%8C%81%E3%81%A4%E3%80%8D%E3%81%A8%E8%A8%80%E3%82%8F%E3%82%8C%E3%82%8B"
    }
  },
  {
    "id": "moon-cycle",
    "category": "天文",
    "prompt": "満月から次の満月までは、\nおよそ何日？",
    "choices": [
      "24.5日",
      "27.3日",
      "28.0日",
      "29.5日"
    ],
    "answer": 3,
    "explanation": "月の満ち欠けの周期（朔望月）は約29.5日です。月の公転周期は約27.3日ですが、その間に地球も太陽の周りを進むため、満ち欠けが戻るまで少し長くなります。",
    "hint": "地球の公転の影響で、月の公転周期（約27.3日）より2日ほど長くなります。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「朔望月」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9C%94%E6%9C%9B%E6%9C%88#%E5%B9%B3%E5%9D%87%E6%9C%94%E6%9C%9B%E6%9C%88:~:text=%E3%81%93%E3%81%AE%E5%B9%B3%E5%9D%87%E3%82%92%E5%B9%B3%E5%9D%87%E6%9C%94%E6%9C%9B%E6%9C%88%E3%81%A8%E5%91%BC%E3%81%B3%E3%80%81%E5%9C%B0%E7%90%83%E3%81%A8%E6%9C%88%E3%81%AE%E5%85%AC%E8%BB%A2%E5%91%A8%E6%9C%9F%E3%81%8B%E3%82%89%E6%B1%82%E3%82%81%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8C%E3%81%A7%E3%81%8D"
    }
  },
  {
    "id": "equator",
    "category": "地理",
    "prompt": "地球で緯度0度を示す\n基準の線は何？",
    "choices": [
      "赤道",
      "本初子午線",
      "北回帰線",
      "日付変更線"
    ],
    "answer": 0,
    "explanation": "赤道は北極と南極のちょうど中間を通る緯度0度の線で、地球を北半球と南半球に分けます。",
    "hint": "地球を北半球と南半球のちょうど半分に分ける線です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「赤道」",
      "url": "https://ja.wikipedia.org/wiki/%E8%B5%A4%E9%81%93#:~:text=%E5%A4%A9%E4%BD%93%E3%81%AE%E8%B5%A4%E9%81%93%E3%82%88%E3%82%8A%E5%8C%97%E3%82%92%E5%8C%97%E5%8D%8A%E7%90%83%E3%80%81%E5%8D%97%E3%82%92%E5%8D%97%E5%8D%8A%E7%90%83%E3%81%A8%E8%A8%80%E3%81%86%E3%80%82"
    }
  },
  {
    "id": "potato",
    "category": "植物",
    "prompt": "ジャガイモの食べる部分は、\n植物のどこが太ったもの？",
    "choices": [
      "根",
      "茎",
      "葉",
      "実"
    ],
    "answer": 1,
    "explanation": "ジャガイモは地中に伸びた茎（地下茎）の先端にデンプンを蓄えて肥大した「塊茎」です。芽が出るくぼみがあるのも茎の特徴です。",
    "hint": "表面のくぼみから芽が出ることが手がかりになります。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ジャガイモ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A3%E3%82%AC%E3%82%A4%E3%83%A2#:~:text=%E5%9C%B0%E4%B8%8B%E8%8C%8E%E3%81%AB%E3%83%87%E3%83%B3%E3%83%97%E3%83%B3%E3%81%8C%E5%A4%9A%E3%81%8F%E8%93%84%E3%81%88%E3%82%89%E3%82%8C%E6%8E%A1%E9%9B%86%E3%81%95%E3%82%8C%E9%A3%9F%E7%94%A8%E3%81%AB%E3%81%95%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "piano-hammer",
    "category": "音楽",
    "prompt": "ピアノで鍵盤を押したとき、\n弦をたたいて音を出す部品は？",
    "choices": [
      "ダンパー",
      "ペダル",
      "ハンマー",
      "ブリッジ"
    ],
    "answer": 2,
    "explanation": "ピアノは鍵盤を押すと内部のフェルトを巻いたハンマーが動き、張られた金属の弦をたたくことで音を出します。",
    "hint": "工具の名前と同じで、「たたく」動きをする部品です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ピアノ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%94%E3%82%A2%E3%83%8E#:~:text=%E5%BC%A6%E3%82%92%E3%83%8F%E3%83%B3%E3%83%9E%E3%83%BC%E3%81%A7%E5%8F%A9%E3%81%8F%E3%81%93%E3%81%A8%E3%81%A7%E7%99%BA%E9%9F%B3%E3%81%99%E3%82%8B%E9%8D%B5%E7%9B%A4%E6%A5%BD%E5%99%A8%E3%81%AE%E4%B8%80%E7%A8%AE%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "giraffe-neck",
    "category": "生きもの",
    "prompt": "キリンの長い首にある骨（頸椎）は、\n全部でいくつ？",
    "choices": [
      "7個",
      "14個",
      "21個",
      "28個"
    ],
    "answer": 0,
    "explanation": "キリンの首の骨は人間や多くの哺乳類と同じ7個です。1つ1つの骨が非常に長く発達しているため、長い首になっています。",
    "hint": "実は人間とまったく同じ数で、1つずつが長いだけです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「キリン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AD%E3%83%AA%E3%83%B3#%E5%BD%A2%E6%85%8B:~:text=%E5%A4%9A%E3%81%8F%E3%81%AE%E5%93%BA%E4%B9%B3%E9%A1%9E%E3%81%A8%E5%90%8C%E6%A7%98%E3%81%AB%E9%A0%B8%E6%A4%8E%E3%81%AE%E6%95%B0%E3%81%AF7%E5%80%8B%E3%81%A7%E3%81%82%E3%82%8B%E3%81%8C%E3%80%81%E3%81%9D%E3%82%8C%E3%81%9E%E3%82%8C%E3%81%8C%E5%A4%A7%E5%9E%8B%E3%81%8B%E3%81%A4%E9%95%B7%E3%81%84"
    }
  },
  {
    "id": "whale-mammal",
    "category": "生きもの",
    "prompt": "海で暮らすクジラやイルカは、\nどの仲間に分類される？",
    "choices": [
      "魚類",
      "両生類",
      "爬虫類",
      "哺乳類"
    ],
    "answer": 3,
    "explanation": "クジラやイルカは肺で呼吸し、子どもを産んで母乳で育てる哺乳類です。そのため定期的に海面へ上がって息継ぎをします。",
    "hint": "エラではなく肺で呼吸し、母乳で子どもを育てます。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「クジラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%82%B8%E3%83%A9#%E5%88%86%E9%A1%9E%E3%81%A8%E9%80%B2%E5%8C%96:~:text=%E5%8D%97%E3%82%A2%E3%82%B8%E3%82%A2%E3%81%A7%E9%99%B8%E4%B8%8A%E7%94%9F%E6%B4%BB%E3%82%92%E3%81%97%E3%81%A6%E3%81%84%E3%81%9F%E8%82%89%E9%A3%9F%E6%80%A7%E5%93%BA%E4%B9%B3%E9%A1%9E%E3%83%91%E3%82%AD%E3%82%B1%E3%83%88%E3%82%A5%E3%82%B9%E3%81%AE%E4%BB%B2%E9%96%93%E3%81%A8%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "penguin-hemisphere",
    "category": "生きもの",
    "prompt": "野生のペンギンが主に\n生息しているのはどちら？",
    "choices": [
      "北半球",
      "南半球",
      "赤道の北側のみ",
      "北極圏のみ"
    ],
    "answer": 1,
    "explanation": "野生のペンギンの多くは南極大陸や南アメリカ、ニュージーランドなど南半球に生息しています（ガラパゴス諸島のみ赤道付近に分布）。",
    "hint": "ホッキョクグマとは地球の反対側のエリアで暮らしています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ペンギン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9A%E3%83%B3%E3%82%AE%E3%83%B3#:~:text=%E4%B8%BB%E3%81%AB%E5%8D%97%E5%8D%8A%E7%90%83%E3%81%AB%E7%94%9F%E6%81%AF%E3%81%99%E3%82%8B%E6%B5%B7%E9%B3%A5%E3%81%A7%E3%81%82%E3%82%8A%E3%80%81%E9%A3%9B%E3%81%B6%E3%81%93%E3%81%A8%E3%81%8C%E3%81%A7%E3%81%8D%E3%81%AA%E3%81%84%E3%80%82"
    }
  },
  {
    "id": "cheetah-speed",
    "category": "生きもの",
    "prompt": "陸上で最も速く走れる動物は\n次のうちどれ？",
    "choices": [
      "ライオン",
      "チーター",
      "プロングホーン",
      "サラブレッド"
    ],
    "answer": 1,
    "explanation": "チーターは短距離であれば時速100km以上に達する、陸上で最も速い動物です。しなやかな背骨と長い尾で急加速と方向転換を行います。",
    "hint": "細身の体と目の下の黒い涙模様が特徴のネコ科の動物です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「チーター」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%83%BC%E3%82%BF%E3%83%BC#%E7%94%9F%E6%85%8B:~:text=%E7%8D%B2%E7%89%A9%E3%82%92%E8%BF%BD%E8%B7%A1%E3%81%99%E3%82%8B%E3%81%A8%E3%81%8D%E3%81%AF%E3%80%81%E8%B5%B0%E8%A1%8C%E9%80%9F%E5%BA%A6%E3%81%8C2%E7%A7%92%E3%81%A7%E6%99%82%E9%80%9F72%E3%82%AD%E3%83%AD%E3%83%A1%E3%83%BC%E3%83%88%E3%83%AB%E3%81%AB%E9%81%94%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%82%82%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "camel-hump",
    "category": "生きもの",
    "prompt": "ラクダのこぶの中に、\n主に蓄えられているものは？",
    "choices": [
      "水",
      "空気",
      "脂肪",
      "砂"
    ],
    "answer": 2,
    "explanation": "ラクダのこぶの中身は水ではなく脂肪です。食料が少ない砂漠でも脂肪をエネルギー源として分解しながら活動できます。",
    "hint": "よく水と思われがちですが、エネルギーの備蓄になる成分です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ラクダ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A9%E3%82%AF%E3%83%80#%E4%BD%93%E3%81%AE%E6%A7%8B%E9%80%A0:~:text=%E8%83%8C%E4%B8%AD%E3%81%AE%E3%82%B3%E3%83%96%E3%81%AE%E4%B8%AD%E3%81%AB%E3%81%AF%E8%84%82%E8%82%AA%E3%81%8C%E5%85%A5%E3%81%A3%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "chameleon-eyes",
    "category": "生きもの",
    "prompt": "左右の目を別々の方向に動かせる\nことで知られる爬虫類は？",
    "choices": [
      "ヤモリ",
      "カメレオン",
      "イグアナ",
      "コモドドラゴン"
    ],
    "answer": 1,
    "explanation": "カメレオンは左右の眼球を独立して動かし、広い視野で周囲を警戒しながら獲物を見つけると両目で正確に距離を測ります。",
    "hint": "体色を変えたり、長い舌を伸ばして虫を捕まえたりする生きものです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「カメレオン科」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%A1%E3%83%AC%E3%82%AA%E3%83%B3%E7%A7%91#%E5%BD%A2%E6%85%8B:~:text=%E5%B7%A6%E5%8F%B3%E3%81%AE%E7%9C%BC%E3%82%92%E5%88%A5%E3%80%85%E3%81%AB%E5%8B%95%E3%81%8B%E3%81%99%E3%81%93%E3%81%A8%E3%81%8C%E3%81%A7%E3%81%8D%E3%80%81%E5%89%8D%E6%96%B9%E3%81%AE%E7%8D%B2%E7%89%A9%E3%81%AB%E5%AF%BE%E3%81%97%E7%AB%8B%E4%BD%93%E8%A6%96%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%82%82%E3%81%A7%E3%81%8D%E3%82%8B"
    }
  },
  {
    "id": "bat-echolocation",
    "category": "生きもの",
    "prompt": "コウモリが暗闇で障害物や獲物を\n見つけるために使うものは？",
    "choices": [
      "赤外線",
      "超音波",
      "静電気",
      "地磁気"
    ],
    "answer": 1,
    "explanation": "多くのコウモリは口や鼻から人間の耳には聞こえない高い音（超音波）を出し、跳ね返ってくる反響音で周囲の状況を把握します。",
    "hint": "人間の耳には聞こえない、とても高い音を使います。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「コウモリ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%82%A6%E3%83%A2%E3%83%AA#%E3%82%AA%E3%82%AA%E3%82%B3%E3%82%A6%E3%83%A2%E3%83%AA%E3%81%A8%E3%82%B3%E3%82%B3%E3%82%A6%E3%83%A2%E3%83%AA:~:text=%E8%B6%85%E9%9F%B3%E6%B3%A2%E3%82%92%E7%99%BA%E3%81%97%E3%80%81%E3%81%9D%E3%81%AE%E5%8F%8D%E9%9F%BF%E3%82%92%E6%A4%9C%E7%9F%A5%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7"
    }
  },
  {
    "id": "honeybee-dance",
    "category": "生きもの",
    "prompt": "ミツバチが仲間へ蜜のある場所を\n伝える行動は何と呼ばれる？",
    "choices": [
      "8の字ダンス",
      "羽音モールス",
      "触角タッチ",
      "円陣飛行"
    ],
    "answer": 0,
    "explanation": "ミツバチは巣板の上で「8の字ダンス（尻振りダンス）」を踊り、太陽に対する方向と距離を仲間へ正確に伝えます。",
    "hint": "数字の形を描くように体を振って踊る行動です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ミツバチ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9F%E3%83%84%E3%83%90%E3%83%81#%E8%9C%9C%E3%81%AE%E6%8E%A1%E9%9B%86:~:text=%E3%80%8C8%E3%81%AE%E5%AD%97%E3%83%80%E3%83%B3%E3%82%B9%E3%80%8D%E3%81%82%E3%82%8B%E3%81%84%E3%81%AF%E3%80%8C%E5%B0%BB%E6%8C%AF%E3%82%8A%E3%83%80%E3%83%B3%E3%82%B9%E3%80%8D%E3%81%A8%E5%91%BC%E3%81%B0%E3%82%8C%E3%82%8B%E8%A1%8C%E5%8B%95%E3%82%92%E7%A4%BA%E3%81%99%E3%80%82"
    }
  },
  {
    "id": "sea-otter-stone",
    "category": "生きもの",
    "prompt": "おなかの上で石を使って\n貝を割って食べる動物は？",
    "choices": [
      "アザラシ",
      "ビーバー",
      "ラッコ",
      "カワウソ"
    ],
    "answer": 2,
    "explanation": "ラッコは仰向けに海に浮かび、おなかの上にお気に入りの石を置いて硬い貝やウニの殻を打ち付けて割ります。",
    "hint": "海の上で仰向けにぷかぷか浮かんでいる姿がおなじみです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ラッコ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A9%E3%83%83%E3%82%B3#%E9%A3%9F%E6%80%A7%E3%81%A8%E9%81%93%E5%85%B7%E3%81%AE%E4%BD%BF%E7%94%A8:~:text=%E8%B2%9D%E9%A1%9E%E3%82%84%E3%82%A6%E3%83%8B%E9%A1%9E%E3%81%AF%E8%83%B8%E9%83%A8%E3%82%84%E8%85%B9%E9%83%A8%E3%81%AE%E4%B8%8A%E3%81%AB%E7%9F%B3%E3%82%92%E4%B9%97%E3%81%9B"
    }
  },
  {
    "id": "platypus-eggs",
    "category": "生きもの",
    "prompt": "哺乳類でありながら\n卵を産む動物はどれ？",
    "choices": [
      "コアラ",
      "カモノハシ",
      "アルマジロ",
      "アリクイ"
    ],
    "answer": 1,
    "explanation": "オーストラリアに生息するカモノハシは単孔類という哺乳類で、卵を産んでふ化させた後、母乳で子どもを育てます。",
    "hint": "カモのようなくちばしと平たい尾を持つオーストラリアの動物です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「カモノハシ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%A2%E3%83%8E%E3%83%8F%E3%82%B7#:~:text=%E5%BE%8C%E8%82%A2%E3%81%AB%E6%AF%92%E3%82%92%E6%8C%81%E3%81%A3%E3%81%A6%E3%81%8A%E3%82%8A%E5%93%BA%E4%B9%B3%E9%A1%9E%E3%81%A7%E3%81%82%E3%82%8A%E3%81%AA%E3%81%8C%E3%82%89%E5%8D%B5%E3%82%92%E7%94%A3%E3%82%80%E3%81%A8%E3%81%84%E3%81%86%E7%89%B9%E7%95%B0%E3%81%AA%E7%B9%81%E6%AE%96%E5%BD%A2%E6%85%8B%E3%82%92%E3%81%A8%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7%E7%9F%A5%E3%82%89%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "shark-bones",
    "category": "生きもの",
    "prompt": "サメの骨格は、\n主に何でできている？",
    "choices": [
      "硬骨",
      "軟骨",
      "カルシウムの殻",
      "キチン質"
    ],
    "answer": 1,
    "explanation": "サメやエイは軟骨魚類と呼ばれ、骨格のほとんどが軽くてしなやかな軟骨でできています。",
    "hint": "人間の耳や鼻先にある、やわらかくて弾力のある骨と同じ種類です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「サメ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%83%A1#%E6%A6%82%E8%A6%81:~:text=%E9%AD%9A%E9%A1%9E%E3%81%AE%E9%AA%A8%E3%81%AF%E3%82%82%E3%81%A8%E3%82%82%E3%81%A8%E8%BB%9F%E9%AA%A8%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "ostrich-bird",
    "category": "生きもの",
    "prompt": "現存する鳥類の中で、\n最も体が大きいのは？",
    "choices": [
      "エミュー",
      "コウテイペンギン",
      "ダチョウ",
      "アホウドリ"
    ],
    "answer": 2,
    "explanation": "ダチョウは高さ2m以上、体重100kgを超える世界最大の鳥です。空は飛べませんが、時速60〜70kmほどで走ることができます。",
    "hint": "アフリカに生息し、とても大きな卵を産む飛べない鳥です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ダチョウ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%80%E3%83%81%E3%83%A7%E3%82%A6#%E5%BD%A2%E6%85%8B:~:text=%E4%BD%93%E9%87%8D150%E3%82%AD%E3%83%AD%E3%82%B0%E3%83%A9%E3%83%A0%E3%82%92%E8%B6%85%E3%81%88"
    }
  },
  {
    "id": "blue-whale",
    "category": "生きもの",
    "prompt": "地球上で確認されている中で、\n最も巨大な動物は？",
    "choices": [
      "アフリカゾウ",
      "ジンベエザメ",
      "シロナガスクジラ",
      "マッコウクジラ"
    ],
    "answer": 2,
    "explanation": "シロナガスクジラは体長30m前後、体重150トン以上に達することもあり、恐竜時代を含めても地球史上最大級の動物とされています。",
    "hint": "体長が30メートル近くにもなるヒゲクジラの仲間です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「シロナガスクジラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%AD%E3%83%8A%E3%82%AC%E3%82%B9%E3%82%AF%E3%82%B8%E3%83%A9#:~:text=%E7%A2%BA%E8%AA%8D%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E6%9C%80%E5%A4%A7%E3%81%AE%E5%A4%A7%E3%81%8D%E3%81%95%E3%81%AF%E4%BD%93%E9%95%B729%20%2D%2030.5%E3%83%A1%E3%83%BC%E3%83%88%E3%83%AB%E3%83%BB%E4%BD%93%E9%87%8D190%E3%83%88%E3%83%B3"
    }
  },
  {
    "id": "flamingo-color",
    "category": "生きもの",
    "prompt": "フラミンゴの羽がピンク色に\nなる主な理由は？",
    "choices": [
      "日焼けによる変色",
      "食べるエサの色素",
      "体温の上昇",
      "塩水の影響"
    ],
    "answer": 1,
    "explanation": "フラミンゴのヒナはもともと白や灰色ですが、エビや藻類などに含まれるカロテノイド色素を摂取することで羽がピンク色に色づきます。",
    "hint": "生まれたばかりのヒナはピンク色ではなく、成長後の食事が関係します。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「フラミンゴ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%83%A9%E3%83%9F%E3%83%B3%E3%82%B4#:~:text=%E6%95%B0%E4%B8%87%E7%BE%BD%E3%81%AB%E3%82%82%E5%8F%8A%E3%81%B6%E7%BE%A4%E3%82%8C%E3%81%8C%E7%A9%BA%E3%82%92%E3%83%94%E3%83%B3%E3%82%AF%E8%89%B2%EF%BC%88%E9%AE%AE%E7%B4%85%E8%89%B2%EF%BC%89%E3%81%AB%E6%9F%93%E3%82%81%E3%81%A6%E9%A3%9B%E7%BF%94%E3%81%99%E3%82%8B%E6%A7%98%E3%81%8C%E5%BA%83%E3%81%8F%E7%9F%A5%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "polar-bear-skin",
    "category": "生きもの",
    "prompt": "ホッキョクグマの白い毛の下にある\n地肌の色は何色？",
    "choices": [
      "ピンク色",
      "白色",
      "黒色",
      "茶色"
    ],
    "answer": 2,
    "explanation": "ホッキョクグマの毛は実は透明な中空構造で、光を散乱して白く見えます。その下の地肌は太陽の熱を効率よく吸収しやすい黒色です。",
    "hint": "寒い地域で太陽の熱を効率よく吸収しやすい色をしています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ホッキョクグマ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9B%E3%83%83%E3%82%AD%E3%83%A7%E3%82%AF%E3%82%B0%E3%83%9E#%E4%BD%93%E6%AF%9B%E3%81%A8%E4%BD%93%E6%B8%A9%E8%AA%BF%E7%AF%80:~:text=%E3%81%AA%E3%81%8A%E3%80%81%E7%9A%AE%E8%86%9A%E3%81%AE%E8%89%B2%E3%81%AF%E9%BB%92%E8%89%B2%E3%80%82"
    }
  },
  {
    "id": "frog-amphibian",
    "category": "生きもの",
    "prompt": "カエルのように幼生は水中で暮らし、\n成体は陸上でも暮らせる仲間は？",
    "choices": [
      "魚類",
      "両生類",
      "爬虫類",
      "節足動物"
    ],
    "answer": 1,
    "explanation": "カエルやイモリ、サンショウウオなどは両生類に分類されます。オタマジャクシの時期はエラ呼吸、成長すると主に肺と皮膚で呼吸します。",
    "hint": "水と陸の「両方」で生活する仲間を表す言葉です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「両生類」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%A1%E7%94%9F%E9%A1%9E#%E7%94%9F%E7%90%86:~:text=%E7%84%A1%E5%B0%BE%E7%9B%AE%E5%90%8C%E5%A3%AB%E3%81%A7%E3%82%82%E6%99%AE%E9%80%9A%E3%81%AE%E3%82%AB%E3%82%A8%E3%83%AB,%E3%82%A2%E3%83%B3%E3%83%A2%E3%83%8B%E3%82%A2%E3%81%AE%E3%81%BE%E3%81%BE%E5%A4%A7%E5%8D%8A%E3%82%92%E6%8E%92%E5%87%BA%E3%81%99%E3%82%8B"
    }
  },
  {
    "id": "panda-diet",
    "category": "生きもの",
    "prompt": "ジャイアントパンダの食事の\n大半を占める植物は？",
    "choices": [
      "ユーカリ",
      "竹（ササ）",
      "どんぐり",
      "クローバー"
    ],
    "answer": 1,
    "explanation": "ジャイアントパンダは食肉目（クマの仲間）でありながら、1日の食事のほとんどを竹やササが占めています。",
    "hint": "1日の大半の時間をかけてむしゃむしゃと食べる、節のある植物です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ジャイアントパンダ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A3%E3%82%A4%E3%82%A2%E3%83%B3%E3%83%88%E3%83%91%E3%83%B3%E3%83%80#:~:text=%E3%81%93%E3%82%8C%E3%82%89%E3%81%AF%E5%BD%BC%E3%82%89%E3%81%AE%E9%A3%9F%E4%BA%8B%E3%81%AE%E3%81%94%E3%81%8F%E4%B8%80%E9%83%A8%E3%82%92%E5%8D%A0%E3%82%81%E3%82%8B%E3%81%AB%E9%81%8E%E3%81%8E%E3%81%AA%E3%81%84%E3%80%82"
    }
  },
  {
    "id": "firefly-light",
    "category": "生きもの",
    "prompt": "ホタルのおしりが光る現象を、\n生物学では何という？",
    "choices": [
      "蛍光反射",
      "生物発光",
      "静電発光",
      "熱放射"
    ],
    "answer": 1,
    "explanation": "ホタルは体内の「ルシフェリン」という物質と酸素が酵素の働きで反応することで光を生み出します。熱をほとんど出さない効率のよい生物発光です。",
    "hint": "生きものが体内の化学反応で自ら光を出す仕組みを指す言葉です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ホタル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9B%E3%82%BF%E3%83%AB#%E3%80%8C%E3%83%9B%E3%82%BF%E3%83%AB%E3%80%8D%E3%81%AE%E5%90%8D%E3%81%AE%E4%BB%98%E3%81%8F%E7%94%9F%E7%89%A9:~:text=%E3%83%9B%E3%82%BF%E3%83%AB%E3%81%AF%E7%99%BA%E5%85%89%E3%81%99%E3%82%8B%E7%94%9F%E7%89%A9%E3%81%AE%E5%85%B8%E5%9E%8B%E3%81%A8%E8%A6%8B%E3%81%AA%E3%81%95%E3%82%8C"
    }
  },
  {
    "id": "ant-legs",
    "category": "生きもの",
    "prompt": "アリやカブトムシなどの昆虫の脚は、\n全部で何本？",
    "choices": [
      "4本",
      "6本",
      "8本",
      "10本"
    ],
    "answer": 1,
    "explanation": "昆虫の体は頭・胸・腹の3つに分かれており、胸部から左右3本ずつ、合計6本の脚が生えています。なおクモは昆虫ではなく脚が8本です。",
    "hint": "胸部から左右3本ずつ生えています。クモより2本少ない数です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「昆虫」",
      "url": "https://ja.wikipedia.org/wiki/%E6%98%86%E8%99%AB#%E5%BD%A2%E6%85%8B:~:text=3%E7%AF%80%E3%82%92%E5%90%AB%E3%82%93%E3%81%A0%E8%83%B8%E9%83%A8%EF%BC%88thorax%EF%BC%89"
    }
  },
  {
    "id": "sun-light-time",
    "category": "天文",
    "prompt": "太陽の光が地球に届くまで、\nおよそどのくらいかかる？",
    "choices": [
      "約8秒",
      "約8分19秒",
      "約8時間",
      "約8日"
    ],
    "answer": 1,
    "explanation": "太陽と地球の距離は約1億5000万km、光の速さは秒速約30万kmなので、計算すると約500秒（約8分19秒）かかります。",
    "hint": "秒速約30万kmの光で、約1億5000万kmを進む時間です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「太陽光」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%AA%E9%99%BD%E5%85%89#%E5%9C%B0%E7%90%83%E5%88%B0%E9%81%94:~:text=%E5%A4%AA%E9%99%BD%E5%85%89%E3%81%8C%E5%A4%AA%E9%99%BD%E3%81%8B%E3%82%89%E6%94%BE%E3%81%9F%E3%82%8C%E3%81%A6%E5%9C%B0%E4%B8%8A%E3%81%AB%E5%88%B0%E9%81%94%E3%81%99%E3%82%8B%E3%81%BE%E3%81%A7%E3%81%AE%E6%99%82%E9%96%93%E3%81%AF%E7%B4%848%E5%88%8617%EF%BD%9E19%E7%A7%92"
    }
  },
  {
    "id": "jupiter-largest",
    "category": "天文",
    "prompt": "太陽系の惑星の中で、\n最も大きいのはどれ？",
    "choices": [
      "土星",
      "海王星",
      "木星",
      "天王星"
    ],
    "answer": 2,
    "explanation": "木星は直径が地球の約11倍あり、太陽系の他のすべての惑星を合わせた質量の2倍以上を持つ最大のガス惑星です。",
    "hint": "縞模様と「大赤斑」と呼ばれる巨大な渦が特徴の惑星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「木星」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9C%A8%E6%98%9F#:~:text=%E5%A4%AA%E9%99%BD%E7%B3%BB%E3%81%AE%E4%B8%AD%E3%81%A7%E5%A4%A7%E3%81%8D%E3%81%95%E3%80%81%E8%B3%AA%E9%87%8F%E3%81%A8%E3%82%82%E3%81%AB%E6%9C%80%E5%A4%A7%E3%81%AE%E6%83%91%E6%98%9F%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "mercury-closest",
    "category": "天文",
    "prompt": "太陽に最も近い軌道を\n回っている惑星はどれ？",
    "choices": [
      "水星",
      "金星",
      "火星",
      "冥王星"
    ],
    "answer": 0,
    "explanation": "太陽系で最も内側の軌道を公転しているのは水星です。大気がほとんどないため、昼と夜の温度差が非常に激しいのが特徴です。",
    "hint": "「水・金・地・火・木…」の並びの一番最初に来る惑星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「水星」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B0%B4%E6%98%9F#:~:text=%E5%A4%AA%E9%99%BD%E7%B3%BB%E3%81%AB%E5%B1%9E%E3%81%99%E3%82%8B%E6%83%91%E6%98%9F%E3%81%AE1%E3%81%A4%E3%81%A7"
    }
  },
  {
    "id": "mars-red",
    "category": "天文",
    "prompt": "火星の表面が赤っぽく見える\n主な原因は何？",
    "choices": [
      "マグマの海",
      "酸化鉄の砂",
      "赤い大気ガス",
      "赤い植物"
    ],
    "answer": 1,
    "explanation": "火星の地表には酸化鉄（いわゆる鉄さび）を多く含む岩石や細かい砂が広がっているため、全体が赤茶色に見えます。",
    "hint": "鉄が酸素と結びついてできる「さび」と同じ成分が地表を覆っています。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「火星」",
      "url": "https://ja.wikipedia.org/wiki/%E7%81%AB%E6%98%9F#%E7%89%A9%E7%90%86%E7%9A%84%E6%80%A7%E8%B3%AA:~:text=%E7%81%AB%E6%98%9F%E3%81%AB%E3%81%AF%E6%B5%B7%E3%81%8C%E7%84%A1%E3%81%8F%E3%80%81%E9%85%B8%E5%8C%96%E9%89%84%EF%BC%88%E8%B5%A4%E3%81%95%E3%81%B3%EF%BC%89%E3%82%92%E5%A4%A7%E9%87%8F%E3%81%AB%E5%90%AB%E3%82%80%E8%B5%A4%E3%81%84%E5%9C%B0%E8%A1%A8%E3%81%8C%E5%BA%83%E3%81%8C%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "saturn-rings",
    "category": "天文",
    "prompt": "氷や岩石の粒でできた大きな輪が\n最も目立つ太陽系の惑星は？",
    "choices": [
      "火星",
      "金星",
      "土星",
      "水星"
    ],
    "answer": 2,
    "explanation": "土星の輪は主に氷の粒や岩石の破片が無数に集まってできており、小さな望遠鏡でも観測できるほど大きく明るく輝きます。",
    "hint": "イラストでも必ず輪っか付きで描かれることが多い惑星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「土星」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9C%9F%E6%98%9F#%E8%82%89%E7%9C%BC%E3%81%AB%E3%82%88%E3%82%8B%E8%A6%B3%E6%B8%AC%E3%81%AE%E6%99%82%E4%BB%A3:~:text=%E7%B4%80%E5%85%83%E5%89%8D2000%E5%B9%B4%E3%81%94%E3%82%8D%E3%81%8B%E3%82%89,%E7%B5%84%E7%B9%94%E7%AB%8B%E3%81%A3%E3%81%9F%E8%A6%B3%E6%B8%AC%E3%81%AE%E5%AF%BE%E8%B1%A1%E3%81%A8%E3%81%AA%E3%82%8A"
    }
  },
  {
    "id": "venus-rotation",
    "category": "天文",
    "prompt": "太陽系の惑星のうち、\n自転の向きが地球と逆なのは？",
    "choices": [
      "水星",
      "金星",
      "火星",
      "木星"
    ],
    "answer": 1,
    "explanation": "金星は他の多くの惑星とは反対の時計回り（北極側から見た場合）にゆっくり自転しているため、金星では太陽が西から昇って東へ沈みます。",
    "hint": "「明けの明星」「宵の明星」と呼ばれ、地球の内側を回る惑星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「金星」",
      "url": "https://ja.wikipedia.org/wiki/%E9%87%91%E6%98%9F#%E8%87%AA%E8%BB%A2:~:text=%E5%9C%B0%E7%90%83%E3%81%AA%E3%81%A9%E9%87%91%E6%98%9F%E4%BB%A5%E5%A4%96%E3%81%AE%E6%83%91%E6%98%9F%E3%81%A7%E3%81%AF%E5%A4%AA%E9%99%BD%E3%81%8C%E6%9D%B1%E3%81%8B%E3%82%89%E6%98%87%E3%82%8A%E8%A5%BF%E3%81%AB%E6%B2%88%E3%82%80%E3%81%8C"
    }
  },
  {
    "id": "solar-eclipse",
    "category": "天文",
    "prompt": "太陽・月・地球がこの順に並び、\n太陽が隠れる現象は？",
    "choices": [
      "日食",
      "月食",
      "白夜",
      "流星群"
    ],
    "answer": 0,
    "explanation": "月が太陽と地球の間に入り、太陽の光の一部または全部が遮られる現象を日食といいます。新月のときに起こります。",
    "hint": "昼間に太陽が欠けたり隠れたりする天文現象です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「日食」",
      "url": "https://ja.wikipedia.org/wiki/%E6%97%A5%E9%A3%9F#%E7%A8%AE%E9%A1%9E:~:text=%E6%9C%88%E3%81%AE%E8%A6%96%E7%9B%B4%E5%BE%84%E3%81%8C%E5%A4%AA%E9%99%BD%E3%82%88%E3%82%8A%E5%A4%A7%E3%81%8D%E3%81%8F%E3%80%81%E5%A4%AA%E9%99%BD%E3%81%AE%E5%85%A8%E4%BD%93%E3%81%8C%E9%9A%A0%E3%81%95%E3%82%8C%E3%82%8B%E5%A0%B4%E5%90%88%E3%82%92%E7%9A%86%E6%97%A2%E6%97%A5%E9%A3%9F"
    }
  },
  {
    "id": "lunar-eclipse",
    "category": "天文",
    "prompt": "地球の影に月が入ることで\n月が欠けて見える現象は？",
    "choices": [
      "日食",
      "月食",
      "新月",
      "大潮"
    ],
    "answer": 1,
    "explanation": "太陽・地球・月が一直線に並び、地球の影の中に月が入る現象を月食といいます。満月のときに起こり、皆既月食では月が赤銅色に見えます。",
    "hint": "満月の夜に、月が少しずつ暗くなったり赤っぽくなったりします。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「月食」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9C%88%E9%A3%9F#:~:text=%E5%9C%B0%E7%90%83%E3%81%AE%E5%BD%B1%E3%81%8C%E6%9C%88%E3%81%AB%E3%81%8B%E3%81%8B%E3%82%8B%E3%81%93%E3%81%A8%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E6%9C%88%E3%81%8C%E6%AC%A0%E3%81%91%E3%81%A6%E8%A6%8B%E3%81%88%E3%82%8B%E5%A4%A9%E6%96%87%E7%8F%BE%E8%B1%A1%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "polaris-direction",
    "category": "天文",
    "prompt": "北半球の夜空でほぼ動かず、\n真北の目印にされる星は？",
    "choices": [
      "シリウス",
      "ベガ",
      "北極星",
      "プロキシマ"
    ],
    "answer": 2,
    "explanation": "北極星（ポラリス）は地球の自転軸を北へ延長した先の近くにあるため、他の星が回る中でもほぼ同じ位置に輝いて見えます。",
    "hint": "北斗七星やカシオペヤ座を手がかりに探す、方角の目印になる星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「北極星」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8C%97%E6%A5%B5%E6%98%9F#%E6%A6%82%E8%AA%AC:~:text=%E5%A4%A9%E3%81%AE%E5%8C%97%E6%A5%B5%E3%81%AF%E5%9C%B0%E7%90%83%E3%81%AE%E8%87%AA%E8%BB%A2%E3%81%AE%E5%BB%B6%E9%95%B7%E7%B7%9A%E4%B8%8A%E3%81%AB%E3%81%82%E3%82%8B%E3%81%9F%E3%82%81"
    }
  },
  {
    "id": "milky-way",
    "category": "天文",
    "prompt": "地球のある太陽系が属している\n銀河の名前は？",
    "choices": [
      "アンドロメダ銀河",
      "天の川銀河",
      "さんかく座銀河",
      "マゼラン銀河"
    ],
    "answer": 1,
    "explanation": "太陽系は数千億個の恒星が集まる「天の川銀河（銀河系）」の中にあります。夜空に見える天の川は、銀河の円盤を内側から眺めた姿です。",
    "hint": "七夕の物語にも登場する、夜空の光の帯にちなんだ名前です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「銀河系」",
      "url": "https://ja.wikipedia.org/wiki/%E9%8A%80%E6%B2%B3%E7%B3%BB#:~:text=%E3%81%BE%E3%81%9F%E3%81%AF%E5%A4%A9%E3%81%AE%E5%B7%9D%E9%8A%80%E6%B2%B3"
    }
  },
  {
    "id": "light-year",
    "category": "天文",
    "prompt": "天文学で使われる「光年」は、\n何を表す単位？",
    "choices": [
      "時間",
      "速さ",
      "距離",
      "明るさ"
    ],
    "answer": 2,
    "explanation": "1光年は光が真空中を1年間に進む距離（約9兆4600億km）を指します。「年」という字が入っていますが時間の単位ではありません。",
    "hint": "「年」と付きますが、光が1年かけて進む長さを表します。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「光年」",
      "url": "https://ja.wikipedia.org/wiki/%E5%85%89%E5%B9%B4#%E5%85%89%E5%B9%B4%E3%82%B9%E3%82%B1%E3%83%BC%E3%83%AB%E3%81%AE%E5%AE%9F%E9%9A%9B:~:text=%E5%85%89%E3%81%8C1%E9%80%B1%E9%96%93%E3%83%BB1%E6%97%A5%E9%96%93%E3%83%BB1%E6%99%82%E9%96%93,%E3%81%A8%E3%81%84%E3%81%86%E5%8D%98%E4%BD%8D%E3%82%82%E5%AE%9A%E7%BE%A9%E3%81%A7%E3%81%8D%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "halley-comet",
    "category": "天文",
    "prompt": "約76年周期で太陽に近づくことで\n有名な彗星は？",
    "choices": [
      "ハレー彗星",
      "ヘール・ボップ彗星",
      "百武彗星",
      "エンケ彗星"
    ],
    "answer": 0,
    "explanation": "ハレー彗星は約76年ごとに地球の近くへ戻ってくる短周期彗星です。前回の接近は1986年で、次回は2061年ごろと予測されています。",
    "hint": "イギリスの天文学者の名が付いた、最も有名な周期彗星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ハレー彗星」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%AC%E3%83%BC%E5%BD%97%E6%98%9F#:~:text=%E3%81%A7%E5%9C%B0%E7%90%83%E3%81%AB%E6%8E%A5%E8%BF%91%E3%81%99%E3%82%8B%E7%9F%AD%E5%91%A8%E6%9C%9F%E5%BD%97%E6%98%9F%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "earth-tilt",
    "category": "天文",
    "prompt": "地球に春夏秋冬の季節が生まれる\n主な理由は？",
    "choices": [
      "太陽との距離の変化",
      "地軸の傾き",
      "月の引力",
      "地球の自転速度の変化"
    ],
    "answer": 1,
    "explanation": "地球の自転軸（地軸）が公転面に対して約23.4度傾いたまま太陽の周りを回るため、時期によって太陽高度と昼の長さが変わり季節が生じます。",
    "hint": "地球儀が少し斜めに傾いて取り付けられている理由と同じです。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「赤道傾斜角」",
      "url": "https://ja.wikipedia.org/wiki/%E8%B5%A4%E9%81%93%E5%82%BE%E6%96%9C%E8%A7%92#%E5%9C%B0%E7%90%83:~:text=%E3%81%93%E3%81%AE%E5%9C%B0%E8%BB%B8%E3%81%AE%E5%82%BE%E3%81%8D%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E5%9B%9B%E5%AD%A3%E3%81%8C%E7%94%9F%E3%81%98%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "shooting-star",
    "category": "天文",
    "prompt": "流れ星（流星）が光って見える\n本来の正体は？",
    "choices": [
      "星が寿命で爆発する光",
      "宇宙のちりが大気とぶつかる発光",
      "人工衛星の反射光",
      "雷の放電現象"
    ],
    "answer": 1,
    "explanation": "流れ星は宇宙空間を漂う数ミリほどのちりが地球の大気に猛スピードで飛び込み、周囲の空気が高温になって光る現象です。",
    "hint": "本物の恒星が落ちているのではなく、小さな粒が大気圏に突入しています。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「流星」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B5%81%E6%98%9F#%E4%BA%BA%E5%B7%A5%E7%89%A9%E3%81%AB%E3%82%88%E3%82%8B%E6%B5%81%E6%98%9F:~:text=%E5%AE%87%E5%AE%99%E7%A9%BA%E9%96%93%E3%81%AB%E3%81%82%E3%82%8B%E4%BA%BA%E5%B7%A5%E7%89%A9,%E3%81%8C%E5%A4%A7%E6%B0%97%E5%9C%8F%E3%81%AB%E7%AA%81%E5%85%A5%E3%81%99%E3%82%8C%E3%81%B0"
    }
  },
  {
    "id": "moon-gravity",
    "category": "天文",
    "prompt": "月面の重力は、\n地球のおよそどれくらい？",
    "choices": [
      "約2分の1",
      "約4分の1",
      "約6分の1",
      "約10分の1"
    ],
    "answer": 2,
    "explanation": "月の質量は地球よりずっと小さいため、表面の重力は地球の約6分の1です。体重60kgの人なら月面では約10kg相当の重さになります。",
    "hint": "地球より大きくジャンプでき、重さはおよそ6分の1に感じられます。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「月」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9C%88#%E6%80%A7%E8%B3%AA:~:text=%E8%A1%A8%E9%9D%A2%E3%81%8B%E3%82%8960km%E3%81%AE%E9%83%A8%E5%88%86%E3%81%8C%E5%9C%B0%E7%90%83%E3%81%AE%E5%9C%B0%E6%AE%BB%E3%81%AB%E7%9B%B8%E5%BD%93%E3%81%97%E3%80%81%E6%96%9C%E9%95%B7%E7%9F%B3%E3%81%AE%E6%AF%94%E7%8E%87%E3%81%8C%E9%AB%98%E3%81%84%E3%80%82"
    }
  },
  {
    "id": "neptune-farthest",
    "category": "天文",
    "prompt": "現在の太陽系で最も外側を\n公転している惑星はどれ？",
    "choices": [
      "土星",
      "天王星",
      "海王星",
      "冥王星"
    ],
    "answer": 2,
    "explanation": "2006年に冥王星が準惑星に分類されたため、現在の太陽系8惑星の中で最も太陽から遠い軌道を回るのは海王星です。",
    "hint": "美しい青色をした8番目の惑星で、海の神にちなんだ名前です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「海王星」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B5%B7%E7%8E%8B%E6%98%9F#%E7%8A%B6%E6%B3%81:~:text=2006%E5%B9%B4%E3%81%AB%E5%9B%BD%E9%9A%9B%E5%A4%A9%E6%96%87%E5%AD%A6%E9%80%A3%E5%90%88%EF%BC%88IAU%EF%BC%89%E3%81%AF%E5%88%9D%E3%82%81%E3%81%A6%E6%83%91%E6%98%9F%E3%81%AE%E5%AE%9A%E7%BE%A9%E3%82%92%E5%88%B6%E5%AE%9A%E3%81%97%E3%81%9F%E3%81%93%E3%81%A8%E3%81%AB%E3%82%88%E3%82%8A"
    }
  },
  {
    "id": "summer-triangle",
    "category": "天文",
    "prompt": "夏の夜空でベガ・アルタイル・デネブが\n作る有名な星の並びは？",
    "choices": [
      "夏の大三角",
      "北斗七星",
      "オリオンの三つ星",
      "南十字星"
    ],
    "answer": 0,
    "explanation": "こと座のベガ（織姫）、わし座のアルタイル（彦星）、はくちょう座のデネブの3つの一等星を結ぶと大きな三角形「夏の大三角」になります。",
    "hint": "3つの一等星を結んでできる図形の名前が入っています。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「夏の大三角」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%8F%E3%81%AE%E5%A4%A7%E4%B8%89%E8%A7%92#%E5%BF%9C%E7%94%A8:~:text=%E3%83%99%E3%82%AC%E3%81%A8%E3%83%87%E3%83%8D%E3%83%96%E3%82%92%E8%BB%B8%E3%81%AB%E3%81%97%E3%81%A6%E3%81%93%E3%81%AE%E4%B8%89%E8%A7%92%E5%BD%A2%E3%82%92%E5%8F%8D%E8%BB%A2%E3%81%95%E3%81%9B%E3%82%8B%E3%81%A8"
    }
  },
  {
    "id": "leap-year",
    "category": "天文",
    "prompt": "公転周期の端数を調整するため、\n原則4年に1度設けられる年は？",
    "choices": [
      "平年",
      "うるう年",
      "厄年",
      "太陽年"
    ],
    "answer": 1,
    "explanation": "地球が太陽を1周するのに約365.2422日かかるため、暦のずれを防ぐ目的で2月29日を加える「うるう年」が設けられています。",
    "hint": "2月が29日まである年のことです。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「閏年」",
      "url": "https://ja.wikipedia.org/wiki/%E9%96%8F%E5%B9%B4#:~:text=%E5%A4%AA%E9%99%B0%E5%A4%AA%E9%99%BD%E6%9A%A6%E3%81%A7%E3%81%AF"
    }
  },
  {
    "id": "aurora-cause",
    "category": "天文",
    "prompt": "極地方の夜空に現れるオーロラを\n引き起こす主な要因は？",
    "choices": [
      "氷山の光の反射",
      "太陽風と大気の衝突",
      "海底火山の噴火",
      "月の満ち欠け"
    ],
    "answer": 1,
    "explanation": "太陽から吹き出す電気を帯びた粒子（太陽風）が地球の磁場に導かれて極地方の上空へ入り、酸素や窒素などの大気と衝突して発光します。",
    "hint": "太陽から飛んでくる電気を帯びた粒子と、地球の上空の空気が関係します。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「オーロラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%BC%E3%83%AD%E3%83%A9#:~:text=%E5%A4%AA%E9%99%BD%E9%A2%A8%E3%81%AE%E3%83%97%E3%83%A9%E3%82%BA%E3%83%9E%E3%81%8C%E5%9C%B0%E7%90%83%E3%81%AE,%E7%99%BA%E5%85%89%E3%81%99%E3%82%8B%E3%81%A8%E8%80%83%E3%81%88%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "everest-height",
    "category": "地理",
    "prompt": "世界で最も標高が高い山は\n次のうちどれ？",
    "choices": [
      "K2",
      "エベレスト",
      "キリマンジャロ",
      "モンブラン"
    ],
    "answer": 1,
    "explanation": "ヒマラヤ山脈にあるエベレスト（チョモランマ）は標高約8,849mで、海抜標高として世界最高峰の山です。",
    "hint": "ネパールと中国チベット自治区の国境にそびえるヒマラヤの最高峰です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「エベレスト」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%83%99%E3%83%AC%E3%82%B9%E3%83%88#:~:text=%E3%83%92%E3%83%9E%E3%83%A9%E3%83%A4%E5%B1%B1%E8%84%88%E3%81%AB%E3%81%82%E3%82%8B%E4%B8%96%E7%95%8C%E6%9C%80%E9%AB%98%E5%B3%B0%E3%81%AE%E5%B1%B1%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mariana-trench",
    "category": "地理",
    "prompt": "世界の海で最も深い場所がある\n海溝はどれ？",
    "choices": [
      "日本海溝",
      "マリアナ海溝",
      "トンガ海溝",
      "プエルトリコ海溝"
    ],
    "answer": 1,
    "explanation": "北西太平洋にあるマリアナ海溝のチャレンジャー海淵は水深約1万900mに達し、世界で最も深い海底として知られています。",
    "hint": "グアム島などの近く、西太平洋にある水深1万メートル超の海溝です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「マリアナ海溝」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%AA%E3%82%A2%E3%83%8A%E6%B5%B7%E6%BA%9D#:~:text=%E5%8C%97%E8%A5%BF%E5%A4%AA%E5%B9%B3%E6%B4%8B%E3%81%AE%E3%83%9E%E3%83%AA%E3%82%A2%E3%83%8A%E8%AB%B8%E5%B3%B6%E3%81%AE%E6%9D%B1%E3%81%8B%E3%82%89%E5%8D%97%E3%81%AB%E3%81%8B%E3%81%91%E3%81%A6%E5%AD%98%E5%9C%A8%E3%81%99%E3%82%8B"
    }
  },
  {
    "id": "pacific-ocean",
    "category": "地理",
    "prompt": "地球上で最も面積が広い大洋は\n次のうちどれ？",
    "choices": [
      "大西洋",
      "インド洋",
      "太平洋",
      "北極海"
    ],
    "answer": 2,
    "explanation": "太平洋は地球の表面積のおよそ3分の1を占める最大の海で、すべての陸地を合わせた面積よりも広大です。",
    "hint": "日本の東側に広がり、アメリカ大陸まで続く海です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「太平洋」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%AA%E5%B9%B3%E6%B4%8B#%E6%A6%82%E8%A6%81:~:text=%E3%81%93%E3%82%8C%E3%81%AF%E4%B8%96%E7%95%8C%E3%81%AE%E6%B5%B7%E3%81%AE%E7%B7%8F%E9%9D%A2%E7%A9%8D%E3%81%AE46%25%E3%82%92%E5%8D%A0%E3%82%81%E3%80%81%E3%81%BE%E3%81%9F%E5%9C%B0%E7%90%83%E3%81%AE%E3%81%99%E3%81%B9%E3%81%A6%E3%81%AE%E9%99%B8%E5%9C%B0%E3%82%92%E8%B6%B3%E3%81%97%E3%81%9F%E5%90%88%E8%A8%88%E3%82%88%E3%82%8A%E3%82%82%E5%BA%83%E3%81%84"
    }
  },
  {
    "id": "vatican-smallest",
    "category": "地理",
    "prompt": "世界で最も面積が小さい\n独立国はどれ？",
    "choices": [
      "モナコ",
      "サンマリノ",
      "バチカン市国",
      "ナウル"
    ],
    "answer": 2,
    "explanation": "イタリアのローマ市内にあるバチカン市国の面積は約0.44平方kmで、東京ディズニーランドよりやや狭い世界最小の独立国です。",
    "hint": "イタリアのローマの中にある、カトリック教会の総本山です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「バチカン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%83%81%E3%82%AB%E3%83%B3#%E5%9B%BD%E5%9C%9F:~:text=%E3%81%A8%E7%8B%AC%E7%AB%8B%E5%9B%BD%E3%81%A8%E3%81%97%E3%81%A6%E3%81%AF%E4%B8%96%E7%95%8C%E6%9C%80%E5%B0%8F%E3%81%A7%E3%80%81%E6%9D%B1%E4%BA%AC%E3%83%87%E3%82%A3%E3%82%BA%E3%83%8B%E3%83%BC%E3%83%A9%E3%83%B3%E3%83%89"
    }
  },
  {
    "id": "russia-largest",
    "category": "地理",
    "prompt": "世界で最も国土面積が広い国は\n次のうちどれ？",
    "choices": [
      "カナダ",
      "中国",
      "アメリカ合衆国",
      "ロシア"
    ],
    "answer": 3,
    "explanation": "ロシア連邦の面積は約1,710万平方kmで、ユーラシア大陸の北部に大きく広がり、日本の約45倍の広さがあります。",
    "hint": "東ヨーロッパからシベリア・極東まで11もの標準時を持つ広大な国です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ロシア」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AD%E3%82%B7%E3%82%A2#%E6%A6%82%E8%A6%81:~:text=%E3%83%AD%E3%82%B7%E3%82%A2%E3%81%AE%E5%9B%BD%E5%9C%9F%E9%9D%A2%E7%A9%8D%E3%81%AF17%2C075%2C400"
    }
  },
  {
    "id": "sahara-desert",
    "category": "地理",
    "prompt": "アフリカ大陸北部に広がる、\n極地を除き世界最大の砂漠は？",
    "choices": [
      "ゴビ砂漠",
      "サハラ砂漠",
      "カラハリ砂漠",
      "アタカマ砂漠"
    ],
    "answer": 1,
    "explanation": "サハラ砂漠は面積約900万平方kmを超え、アメリカ合衆国とほぼ同じ広さを持つ世界最大の高温砂漠です。",
    "hint": "エジプトやモロッコなど北アフリカの多くの国にまたがる砂漠です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「サハラ砂漠」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%83%8F%E3%83%A9%E7%A0%82%E6%BC%A0#:~:text=%E3%81%BE%E3%81%9F%E3%81%AF%E5%8D%98%E3%81%AB%E3%82%B5%E3%83%8F%E3%83%A9%E3%81%AF%E3%80%81%E3%82%A2%E3%83%95%E3%83%AA%E3%82%AB%E5%A4%A7%E9%99%B8%E5%8C%97%E9%83%A8%E3%81%AB%E3%81%82%E3%82%8B%E7%A0%82%E6%BC%A0%E3%81%A7"
    }
  },
  {
    "id": "biwa-lake",
    "category": "地理",
    "prompt": "日本で最も面積が広い湖は\n次のうちどれ？",
    "choices": [
      "霞ヶ浦",
      "サロマ湖",
      "琵琶湖",
      "猪苗代湖"
    ],
    "answer": 2,
    "explanation": "滋賀県にある琵琶湖は面積約670平方kmで日本最大の湖です。滋賀県の全面積のおよそ6分の1を占めています。",
    "hint": "滋賀県の中央にあり、楽器の形に似ていることから名付けられました。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「琵琶湖」",
      "url": "https://ja.wikipedia.org/wiki/%E7%90%B5%E7%90%B6%E6%B9%96#%E5%9C%B0%E7%90%86:~:text=%E9%9D%A2%E7%A9%8D%E3%81%AF669.26%E5%B9%B3%E6%96%B9%E3%82%AD%E3%83%AD%E3%83%A1%E3%83%BC%E3%83%88%E3%83%AB%E3%81%A7%E3%80%81%E6%BB%8B%E8%B3%80%E7%9C%8C%E3%81%AE%E9%9D%A2%E7%A9%8D%E3%81%AE6%E5%88%86%E3%81%AE1%E3%82%92%E5%8D%A0%E3%82%81%E3%80%81%E6%97%A5%E6%9C%AC%E6%9C%80%E5%A4%A7%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "shinano-river",
    "category": "地理",
    "prompt": "日本で最も長い川は\n次のうちどれ？",
    "choices": [
      "利根川",
      "信濃川",
      "石狩川",
      "最上川"
    ],
    "answer": 1,
    "explanation": "長野県（千曲川）から新潟県を通って日本海へ注ぐ信濃川は、全長367kmで日本最長の河川です。",
    "hint": "長野県では「千曲川」と呼ばれ、新潟県から日本海へ流れ出ます。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「信濃川」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BF%A1%E6%BF%83%E5%B7%9D#:~:text=%E5%85%A8%E9%95%B7367%E3%82%AD%E3%83%AD%E3%83%A1%E3%83%BC%E3%83%88%E3%83%AB%20(km)%E3%81%AE%E3%81%86%E3%81%A1"
    }
  },
  {
    "id": "hokkaido-largest",
    "category": "地理",
    "prompt": "日本の都道府県で\n最も面積が広いのは？",
    "choices": [
      "岩手県",
      "福島県",
      "長野県",
      "北海道"
    ],
    "answer": 3,
    "explanation": "北海道は面積約8万3,400平方kmで日本の総面積の約22%を占めており、2位の岩手県の5倍以上の広さがあります。",
    "hint": "日本の最北に位置し、道庁所在地は札幌市です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「北海道」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8C%97%E6%B5%B7%E9%81%93#%E5%BA%83%E8%A2%A4%EF%BC%88%E3%81%93%E3%81%86%E3%81%BC%E3%81%86%EF%BC%89:~:text=%E5%9B%BD%E5%9C%9F%E5%9C%B0%E7%90%86%E9%99%A2%E3%81%AE%E5%85%A8%E5%9B%BD%E9%83%BD%E9%81%93%E5%BA%9C%E7%9C%8C%E5%B8%82%E5%8C%BA%E7%94%BA%E6%9D%91%E5%88%A5%E9%9D%A2%E7%A9%8D%E8%AA%BF%E3%81%AB%E3%82%88%E3%82%8B%E3%81%A8%E3%80%81%E5%8C%97%E6%B5%B7%E9%81%93%E3%81%AE%E9%9D%A2%E7%A9%8D%E3%81%AF"
    }
  },
  {
    "id": "kagawa-smallest",
    "category": "地理",
    "prompt": "日本の都道府県で\n最も面積が小さいのは？",
    "choices": [
      "東京都",
      "大阪府",
      "香川県",
      "沖縄県"
    ],
    "answer": 2,
    "explanation": "香川県は面積約1,877平方kmで、47都道府県の中で最も小さい県です（2番目に小さいのは大阪府）。",
    "hint": "瀬戸内海に面した四国の県で、讃岐うどんで知られます。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「香川県」",
      "url": "https://ja.wikipedia.org/wiki/%E9%A6%99%E5%B7%9D%E7%9C%8C#%E6%A6%82%E8%A6%81:~:text=%E6%97%A5%E6%9C%AC%E3%81%A7%E6%9C%80%E3%82%82%E9%9D%A2%E7%A9%8D%E3%81%8C%E7%8B%AD%E3%81%84%E9%83%BD%E9%81%93%E5%BA%9C%E7%9C%8C%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "greenwich-meridian",
    "category": "地理",
    "prompt": "経度0度の「本初子午線」が通る\nグリニッジ天文台がある都市は？",
    "choices": [
      "パリ",
      "ロンドン",
      "ニューヨーク",
      "ジュネーブ"
    ],
    "answer": 1,
    "explanation": "国際的な経度0度の基準となる本初子午線は、イギリスの首都ロンドン郊外の旧グリニッジ天文台を通る線として定められました。",
    "hint": "テムズ川が流れるイギリスの首都です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「本初子午線」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9C%AC%E5%88%9D%E5%AD%90%E5%8D%88%E7%B7%9A#%E6%AD%B4%E5%8F%B2:~:text=%E3%82%A4%E3%82%AE%E3%83%AA%E3%82%B9%E3%81%A7%E3%81%AF%E3%83%AD%E3%83%B3%E3%83%89%E3%83%B3%E3%81%AE%E6%99%82%E9%96%93,%E3%81%A8%E3%81%97%E3%81%A6%E6%8E%A1%E7%94%A8%E3%81%8C%E5%A7%8B%E3%81%BE%E3%81%A3%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "amazon-river",
    "category": "地理",
    "prompt": "南アメリカ大陸を流れ、\n流域面積が世界最大の川は？",
    "choices": [
      "ナイル川",
      "ミシシッピ川",
      "アマゾン川",
      "長江"
    ],
    "answer": 2,
    "explanation": "アマゾン川はアンデス山脈に源流を持ち、広大な熱帯雨林を潤しながら大西洋へ注ぎます。流域面積と水量は世界最大です。",
    "hint": "世界最大の熱帯雨林と同じ名前を持つ南米の大河です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「アマゾン川」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%9E%E3%82%BE%E3%83%B3%E5%B7%9D#:~:text=%E5%8D%97%E7%B1%B3%E3%81%AE%E3%83%96%E3%83%A9%E3%82%B8%E3%83%AB%E3%81%A8%E3%81%9D%E3%81%AE%E5%91%A8%E8%BE%BA%E5%9B%BD%E3%81%AE%E7%86%B1%E5%B8%AF%E9%9B%A8%E6%9E%97%EF%BC%88%E3%82%A2%E3%83%9E%E3%82%BE%E3%83%B3%E7%86%B1%E5%B8%AF%E9%9B%A8%E6%9E%97%EF%BC%89%E3%82%92%E6%B5%81%E3%82%8C%E5%A4%A7%E8%A5%BF%E6%B4%8B%E3%81%AB%E6%B3%A8%E3%81%90"
    }
  },
  {
    "id": "australia-capital",
    "category": "地理",
    "prompt": "オーストラリアの首都は\n次のうちどこ？",
    "choices": [
      "シドニー",
      "メルボルン",
      "キャンベラ",
      "ブリスベン"
    ],
    "answer": 2,
    "explanation": "オーストラリアの首都は、シドニーとメルボルンの誘致競争の末に両都市の中間地点に計画建設されたキャンベラです。",
    "hint": "シドニーでもメルボルンでもなく、両都市の間に新しく造られた計画都市です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「キャンベラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AD%E3%83%A3%E3%83%B3%E3%83%99%E3%83%A9#:~:text=%E5%90%8C%E5%9B%BD%E3%81%AE%E4%BA%8C%E5%A4%A7%E9%83%BD%E5%B8%82%E3%81%A7%E3%81%82%E3%82%8B%E3%82%B7%E3%83%89%E3%83%8B%E3%83%BC%E3%81%A8%E3%83%A1%E3%83%AB%E3%83%9C%E3%83%AB%E3%83%B3%E3%81%AE%E9%96%93%E3%81%A7%E9%A6%96%E9%83%BD%E6%A9%9F%E8%83%BD%E3%81%AE%E8%AA%98%E8%87%B4%E3%82%92%E3%82%81%E3%81%90%E3%82%8B%E4%BA%89%E3%81%84%E3%81%8C%E3%81%82%E3%81%A3%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "brazil-capital",
    "category": "地理",
    "prompt": "ブラジルの首都は\n次のうちどこ？",
    "choices": [
      "リオデジャネイロ",
      "サンパウロ",
      "ブラジリア",
      "サルバドール"
    ],
    "answer": 2,
    "explanation": "ブラジルは内陸部の開発を進めるため、1960年にリオデジャネイロから新設の計画都市ブラジリアへ遷都しました。",
    "hint": "国名によく似た名前を持つ、内陸に造られた計画都市です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ブラジリア」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%96%E3%83%A9%E3%82%B8%E3%83%AA%E3%82%A2#%E5%BB%BA%E8%A8%AD%E9%96%8B%E5%A7%8B:~:text=%E6%96%B0%E9%A6%96%E9%83%BD%E5%BB%BA%E8%A8%AD%E3%81%A7%E5%86%85%E9%99%B8%E9%83%A8%E3%81%AE%E9%96%8B%E7%99%BA%E3%81%A8%E3%81%9D%E3%82%8C%E3%81%AB%E3%82%88%E3%82%8B%E5%9B%BD%E5%9C%9F%E3%81%AE%E5%9D%87%E8%A1%A1%E7%9A%84%E7%99%BA%E5%B1%95%E3%82%92%E4%BC%81%E5%9B%B3%E3%81%97"
    }
  },
  {
    "id": "dead-sea",
    "category": "地理",
    "prompt": "塩分濃度が非常に高く、\n人が自然に浮くことで有名な塩湖は？",
    "choices": [
      "バイカル湖",
      "死海",
      "カスピ海",
      "チチカカ湖"
    ],
    "answer": 1,
    "explanation": "イスラエルとヨルダンの国境にある死海は、塩分濃度が約30%と海水の約10倍もあり、強い浮力で仰向けに寝そべるように浮くことができます。",
    "hint": "名前に「海」と付きますが、イスラエルとヨルダンの間にある塩湖です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「死海」",
      "url": "https://ja.wikipedia.org/wiki/%E6%AD%BB%E6%B5%B7#%E3%80%8C%E5%85%A5%E6%B5%B4%E3%80%8D%E3%81%AE%E9%9A%9B%E3%81%AE%E6%B3%A8%E6%84%8F:~:text=%E3%81%9D%E3%82%8C%E3%81%A7%E3%82%82%E5%A1%A9%E5%88%86%E6%BF%83%E5%BA%A6%E3%81%AE%E9%AB%98%E3%81%95%E3%81%8B%E3%82%89%E6%B0%B4%E4%B8%AD%E7%9C%BC%E9%8F%A1%E3%81%8C%E8%82%8C%E3%81%AB%E8%A7%A6%E3%82%8C%E3%82%8B%E9%83%A8%E5%88%86%E3%81%AB%E8%A3%82%E5%82%B7%E3%82%84%E8%82%8C%E8%8D%92%E3%82%8C%E3%82%92%E8%B5%B7%E3%81%93%E3%81%99%E5%A0%B4%E5%90%88%E3%81%8C%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "suez-canal",
    "category": "地理",
    "prompt": "地中海と紅海を結び、\n欧州とアジアの航路を縮めた運河は？",
    "choices": [
      "パナマ運河",
      "スエズ運河",
      "キール運河",
      "コリントス運河"
    ],
    "answer": 1,
    "explanation": "エジプトにあるスエズ運河は1869年に開通し、アフリカ大陸南端の喜望峰を回らずにヨーロッパとアジアを船で行き来できるようになりました。",
    "hint": "エジプトを南北に貫く、世界有数の国際運河です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「スエズ運河」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%82%A8%E3%82%BA%E9%81%8B%E6%B2%B3#%E6%A6%82%E8%A6%81:~:text=%E3%82%A2%E3%83%95%E3%83%AA%E3%82%AB%E3%82%92%E5%9B%9E%E3%82%89%E3%81%9A%E3%81%AB%E3%83%A8%E3%83%BC%E3%83%AD%E3%83%83%E3%83%91%E3%81%A8%E3%82%A2%E3%82%B8%E3%82%A2%E3%82%92%E6%B5%B7%E9%81%8B%E3%81%A7%E9%80%A3%E7%B5%90%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8C%E3%81%A7%E3%81%8D%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "panama-canal",
    "category": "地理",
    "prompt": "中央アメリカで太平洋と大西洋を\n直接結んでいる運河は？",
    "choices": [
      "スエズ運河",
      "パナマ運河",
      "エリー運河",
      "大運河"
    ],
    "answer": 1,
    "explanation": "パナマ運河は高低差のある地形を閘門（ロック）で船を上下させながら通過する運河で、南米最南端を迂回せずに両大洋を結んでいます。",
    "hint": "中米の細くくびれた地峡に造られ、国名と同じ名が付いています。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「パナマ運河」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%83%8A%E3%83%9E%E9%81%8B%E6%B2%B3#:~:text=%E4%B8%AD%E7%B1%B3%E3%81%AB%E3%81%82%E3%82%8B%E3%83%91%E3%83%8A%E3%83%9E%E5%85%B1%E5%92%8C%E5%9B%BD%E3%81%AE%E3%83%91%E3%83%8A%E3%83%9E%E5%9C%B0%E5%B3%A1%E3%82%92%E9%96%8B%E5%89%8A%E3%81%97%E3%80%81%E5%A4%AA%E5%B9%B3%E6%B4%8B%E3%81%A8%E5%A4%A7%E8%A5%BF%E6%B4%8B"
    }
  },
  {
    "id": "fuji-prefectures",
    "category": "地理",
    "prompt": "富士山がまたがっている2つの県は、\n静岡県とどこ？",
    "choices": [
      "神奈川県",
      "長野県",
      "山梨県",
      "愛知県"
    ],
    "answer": 2,
    "explanation": "富士山は静岡県と山梨県の県境に位置しており、富士五湖は山梨県側、三保松原や富士市からの眺望は静岡県側にあります。",
    "hint": "河口湖や山中湖などの富士五湖がある県です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「富士山」",
      "url": "https://ja.wikipedia.org/wiki/%E5%AF%8C%E5%A3%AB%E5%B1%B1#%E5%AF%8C%E5%A3%AB%E5%B1%B1%E3%81%A8%E5%9C%B0%E5%9F%9F%E6%8C%AF%E8%88%88:~:text=%E9%9D%99%E5%B2%A1%E7%9C%8C%E5%81%B4%E3%81%8C%E8%87%AA%E7%84%B6%E3%83%BB%E6%96%87%E5%8C%96%E3%81%AE%E4%BF%9D%E8%AD%B7%E3%82%92%E9%87%8D%E8%A6%96%E3%81%99%E3%82%8B%E3%81%AE%E3%81%AB%E5%AF%BE%E3%81%97"
    }
  },
  {
    "id": "antarctica-continent",
    "category": "地理",
    "prompt": "陸地のほとんどが厚い氷床に\n覆われている大陸は？",
    "choices": [
      "北極大陸",
      "南極大陸",
      "グリーンランド",
      "ユーラシア大陸"
    ],
    "answer": 1,
    "explanation": "南極大陸は面積の約98%が平均厚さ2,000m近い氷床に覆われています。なお北極の中心部は陸地ではなく凍結した海（北極海）です。",
    "hint": "北極は氷に覆われた海ですが、こちらは氷の下に巨大な陸地があります。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「南極大陸」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8D%97%E6%A5%B5%E5%A4%A7%E9%99%B8#%E5%9C%B0%E7%90%86:~:text=%E5%8D%97%E6%A5%B5%E5%A4%A7%E9%99%B8%E5%9C%B0%E8%A1%A8%E3%81%AE%E7%B4%8498%25%E3%81%AF"
    }
  },
  {
    "id": "sweet-potato",
    "category": "植物",
    "prompt": "サツマイモの食べる部分は、\n植物のどこが太ったもの？",
    "choices": [
      "根",
      "茎",
      "葉",
      "花"
    ],
    "answer": 0,
    "explanation": "ジャガイモは茎が太ったものですが、サツマイモは根に栄養を蓄えて肥大した「塊根」です。",
    "hint": "ジャガイモ（茎）とは違い、土の中から水や養分を吸う器官です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「サツマイモ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%83%84%E3%83%9E%E3%82%A4%E3%83%A2#:~:text=%E3%81%82%E3%82%8B%E3%81%84%E3%81%AF%E3%81%9D%E3%81%AE%E9%A3%9F%E7%94%A8%E9%83%A8%E5%88%86%E3%81%A7%E3%81%82%E3%82%8B%E5%A1%8A%E6%A0%B9%EF%BC%88%E9%A4%8A%E5%88%86%E3%82%92%E8%93%84%E3%81%88%E3%81%A6%E3%81%84%E3%82%8B%E8%82%A5%E5%A4%A7%E3%81%97%E3%81%9F%E6%A0%B9%E3%80%81%E8%8A%8B%EF%BC%89%E3%80%82"
    }
  },
  {
    "id": "onion-part",
    "category": "植物",
    "prompt": "タマネギの丸く重なり合った\n食べる部分は、どこが発達したもの？",
    "choices": [
      "根",
      "茎",
      "葉",
      "種子"
    ],
    "answer": 2,
    "explanation": "タマネギの食用部分は、葉の付け根（葉鞘）が養分を蓄えて厚く重なり合った「鱗茎」です。",
    "hint": "何枚もの層が重なっており、本来は光合成をする器官の付け根です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「タマネギ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BF%E3%83%9E%E3%83%8D%E3%82%AE#:~:text=%E3%81%8C%E9%87%8E%E8%8F%9C%E3%81%A8%E3%81%97%E3%81%A6%E9%A3%9F%E7%94%A8%E3%81%AB%E3%81%95%E3%82%8C%E3%80%81%E5%80%92%E4%BC%8F%E5%89%8D%E3%81%AB%E5%8F%8E%E7%A9%AB%E3%81%97%E3%81%9F%E8%91%89%EF%BC%88%E8%91%89%E3%82%BF%E3%83%9E%E3%83%8D%E3%82%AE%EF%BC%89%E3%82%82%E3%83%8D%E3%82%AE%E3%81%A8%E5%90%8C%E6%A7%98%E3%81%AB%E8%AA%BF%E7%90%86%E3%81%A7%E3%81%8D%E3%82%8B"
    }
  },
  {
    "id": "photosynthesis-gas",
    "category": "植物",
    "prompt": "植物が光合成をするとき、\n空気中から取り込む気体は？",
    "choices": [
      "窒素",
      "酸素",
      "二酸化炭素",
      "水素"
    ],
    "answer": 2,
    "explanation": "植物は太陽の光エネルギーを使って、水と空気中の二酸化炭素からデンプンなどの養分と酸素を作り出します。",
    "hint": "人間が息を吐くときに多く含まれている気体です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「光合成」",
      "url": "https://ja.wikipedia.org/wiki/%E5%85%89%E5%90%88%E6%88%90#%E5%AE%9F%E9%A8%93%E3%81%AE%E6%AD%B4%E5%8F%B2:~:text=%E3%81%93%E3%81%AE%E7%B5%90%E6%9E%9C%E3%81%8B%E3%82%89%E5%BD%BC%E3%81%AF"
    }
  },
  {
    "id": "photosynthesis-output",
    "category": "植物",
    "prompt": "植物が光合成によって作り出し、\n空気中へ放出する気体は？",
    "choices": [
      "酸素",
      "二酸化炭素",
      "メタン",
      "アルゴン"
    ],
    "answer": 0,
    "explanation": "光合成では水の分解に伴って酸素が発生し、葉の気孔から外へ放出されます。これが地球の生きものの呼吸を支えています。",
    "hint": "人間や動物が呼吸で体内に取り込むために欠かせない気体です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「光合成」",
      "url": "https://ja.wikipedia.org/wiki/%E5%85%89%E5%90%88%E6%88%90#:~:text=%E7%8F%BE%E5%9C%A8%E3%81%AE%E5%9C%B0%E7%90%83%E4%B8%8A%E3%81%A7%E6%94%AF%E9%85%8D%E7%9A%84%E3%81%AA%E3%81%AE%E3%81%AF"
    }
  },
  {
    "id": "chlorophyll",
    "category": "植物",
    "prompt": "多くの植物の葉が緑色に見える\n主な色素は何？",
    "choices": [
      "メラニン",
      "クロロフィル",
      "カロテン",
      "ヘモグロビン"
    ],
    "answer": 1,
    "explanation": "クロロフィル（葉緑素）は光合成に必要な光（赤や青の光）を吸収し、緑色の光を反射するため、葉は緑色に見えます。",
    "hint": "日本語では「葉緑素」と呼ばれる色素です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「クロロフィル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%AD%E3%83%AD%E3%83%95%E3%82%A3%E3%83%AB#%E6%80%A7%E8%B3%AA:~:text=%E6%A4%8D%E7%89%A9%E3%81%AB%E7%89%B9%E6%9C%89%E3%81%AE%E8%89%B2%E7%B4%A0%E3%81%AE%E3%81%9F%E3%82%81%EF%BC%88%E5%85%89%E5%90%88%E6%88%90%E3%83%90%E3%82%AF%E3%83%86%E3%83%AA%E3%82%A2%E3%82%92%E9%99%A4%E3%81%84%E3%81%A6%EF%BC%89"
    }
  },
  {
    "id": "stomata",
    "category": "植物",
    "prompt": "植物の葉にあり、水蒸気や気体が\n出入りする小さな穴を何という？",
    "choices": [
      "道管",
      "師管",
      "気孔",
      "根毛"
    ],
    "answer": 2,
    "explanation": "気孔は主に葉の裏側に多く分布し、2つの孔辺細胞が開閉することで蒸散（水分の放出）や光合成・呼吸のガス交換を調節します。",
    "hint": "「気体」が通る「孔（あな）」と書く名称です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「気孔」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B0%97%E5%AD%94#%E6%A6%82%E8%A6%81:~:text=%E8%92%B8%E6%95%A3%E3%81%AB%E3%82%88%E3%82%8B%E7%A9%BA%E6%B0%97%E4%B8%AD%E3%81%B8%E3%81%AE%E6%B0%B4%E8%92%B8%E6%B0%97%E3%81%AE%E6%94%BE%E5%87%BA%E3%82%82%E5%90%8C%E6%A7%98%E3%81%AB"
    }
  },
  {
    "id": "sunflower-name",
    "category": "植物",
    "prompt": "つぼみの時期に太陽の向きを追う\n性質から名付けられた夏の花は？",
    "choices": [
      "アサガオ",
      "ヒマワリ",
      "コスモス",
      "ハイビスカス"
    ],
    "answer": 1,
    "explanation": "ヒマワリは漢字で「向日葵」と書き、成長期の若い茎が太陽の動きに合わせて向きを変える性質があります。大輪が咲いた後は東向きに固定されます。",
    "hint": "漢字では「向日葵」と書く、黄色い大きな花です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ヒマワリ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%92%E3%83%9E%E3%83%AF%E3%83%AA#%E7%89%B9%E5%BE%B4:~:text=%E5%A4%AA%E9%99%BD%E3%81%AE%E5%8B%95%E3%81%8D%E3%81%AB%E3%81%A4%E3%82%8C%E3%81%A6%E3%81%9D%E3%81%AE%E6%96%B9%E5%90%91%E3%82%92%E8%BF%BD%E3%81%86%E3%82%88%E3%81%86%E3%81%AB%E8%8A%B1%E3%81%8C%E5%9B%9E%E3%82%8B%E3%81%A8%E3%81%84%E3%82%8F%E3%82%8C%E3%81%9F%E3%81%93%E3%81%A8%E3%81%8B%E3%82%89%E3%80%82"
    }
  },
  {
    "id": "venus-flytrap",
    "category": "植物",
    "prompt": "葉のトゲに虫が触れると素早く閉じて\n捕らえる食虫植物は？",
    "choices": [
      "ハエトリソウ",
      "ウツボカズラ",
      "モウセンゴケ",
      "オジギソウ"
    ],
    "answer": 0,
    "explanation": "ハエトリソウは葉の内側にある感覚毛に虫が短時間に2回触れると葉を素早く閉じ、消化液で養分を吸収します。",
    "hint": "二枚貝のような形の葉で虫を挟み込む姿が特徴的です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ハエトリグサ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%82%A8%E3%83%88%E3%83%AA%E3%82%B0%E3%82%B5#:~:text=%E5%8C%97%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E5%8E%9F%E7%94%A3%E3%81%AE%E9%A3%9F%E8%99%AB%E6%A4%8D%E7%89%A9%E3%80%82"
    }
  },
  {
    "id": "bamboo-growth",
    "category": "植物",
    "prompt": "イネ科に属し、成長期には1日で\n数十センチ伸びることもある植物は？",
    "choices": [
      "スギ",
      "タケ",
      "ヤシ",
      "カエデ"
    ],
    "answer": 1,
    "explanation": "タケは木のように見えますがイネ科の植物で、複数の節が同時に伸びるため、タケノコから親竹になる時期は驚異的な速さで成長します。",
    "hint": "若い芽は春の食材「タケノコ」として食べられます。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「竹」",
      "url": "https://ja.wikipedia.org/wiki/%E7%AB%B9#:~:text=%E3%82%A4%E3%83%8D%E7%A7%91%E3%82%BF%E3%82%B1%E4%BA%9C%E7%A7%91%E3%81%AB%E5%B1%9E%E3%81%99%E3%82%8B%E6%A4%8D%E7%89%A9%E3%81%AE%E3%81%86%E3%81%A1"
    }
  },
  {
    "id": "cactus-spines",
    "category": "植物",
    "prompt": "サボテンのトゲは、もともと植物の\nどの器官が変化したもの？",
    "choices": [
      "根",
      "茎",
      "葉",
      "花びら"
    ],
    "answer": 2,
    "explanation": "乾燥地に暮らすサボテンは水分の蒸発を抑えるために葉を細いトゲへと変化させ、代わりに緑色の太い茎で光合成と貯水を行っています。",
    "hint": "水分の蒸発を防ぐため、本来は平たく広がる器官が細く変化しました。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「サボテン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%83%9C%E3%83%86%E3%83%B3#:~:text=%E3%80%8C%E5%A4%9A%E8%82%89%E8%B3%AA%E3%81%AE%E8%91%89%E3%82%84%E8%8C%8E%E3%80%81%E6%A0%B9%E3%81%AB%E3%81%9F%E3%81%A3%E3%81%B7%E3%82%8A%E6%B0%B4%E3%82%92%E8%93%84%E3%81%88%E3%81%9F%E5%A4%9A%E6%A7%98%E3%81%AA%E6%A4%8D%E7%89%A9%E3%81%AE%E7%B7%8F%E7%A7%B0%E3%80%8D%E3%81%8C"
    }
  },
  {
    "id": "lotus-root",
    "category": "植物",
    "prompt": "レンコンにたくさんの穴が開いている\n主な役割は何？",
    "choices": [
      "虫を追い出すため",
      "空気を通すため",
      "種を保存するため",
      "音を出すため"
    ],
    "answer": 1,
    "explanation": "レンコン（ハスの地下茎）は酸素の少ない泥の中に伸びるため、水面の上にある葉から取り込んだ空気を地下へ運ぶ通気口として穴があります。",
    "hint": "酸素が少ない泥の中で呼吸を続けるための通り道です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「レンコン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AC%E3%83%B3%E3%82%B3%E3%83%B3#%E6%A6%82%E8%A6%81:~:text=%E3%81%93%E3%81%AE%E7%A9%B4%E3%81%AB%E3%81%AF%E7%A9%BA%E6%B0%97%E3%81%8C%E5%B0%91%E3%81%AA%E3%81%84%E6%B3%A5%E3%81%AE%E4%B8%AD%E3%81%A7%E3%81%AE%E3%83%AC%E3%83%B3%E3%82%B3%E3%83%B3%E8%87%AA%E8%BA%AB%E3%81%AE%E5%91%BC%E5%90%B8%E3%82%92%E5%8A%A9%E3%81%91%E3%82%8B%E5%BD%B9%E5%89%B2%E3%82%82%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "peanut-growth",
    "category": "植物",
    "prompt": "花が咲いたあと、地面にもぐって\n土の中で実をつける植物は？",
    "choices": [
      "ダイズ",
      "エンドウ",
      "ラッカセイ",
      "ゴマ"
    ],
    "answer": 2,
    "explanation": "ラッカセイ（ピーナッツ）は受粉後に子房柄が下へ伸びて土の中にもぐり、地中でさやと豆を育てます。「落ちた花から生まれる」という意味の名です。",
    "hint": "漢字で「落花生」と書く、おつまみでもおなじみの豆です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ラッカセイ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A9%E3%83%83%E3%82%AB%E3%82%BB%E3%82%A4#%E5%90%8D%E7%A7%B0:~:text=%E8%8A%B1%E3%81%8C%E5%92%B2%E3%81%84%E3%81%9F%E3%81%82%E3%81%A8%E3%81%AB%E4%B8%8B%E3%81%AB%E5%90%91%E3%81%8B%E3%81%A3%E3%81%A6%E5%AD%90%E6%88%BF%E6%9F%84%E3%82%92%E4%BC%B8%E3%81%B0%E3%81%97%E3%81%A6%E5%9C%B0%E4%B8%AD%E3%81%AB%E6%BD%9C%E3%81%A3%E3%81%A6%E5%AE%9F%E3%82%92%E3%81%A4%E3%81%91%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8B%E3%82%89"
    }
  },
  {
    "id": "ginkgo-fossil",
    "category": "植物",
    "prompt": "恐竜時代から姿があまり変わらず\n「生きた化石」と呼ばれる木は？",
    "choices": [
      "サクラ",
      "イチョウ",
      "クスノキ",
      "ケヤキ"
    ],
    "answer": 1,
    "explanation": "イチョウは約2億年前の中生代に繁栄した仲間の唯一の生き残りで、扇形の葉や精子を作って受精する古い特徴を今に伝えています。",
    "hint": "秋に扇形の葉が鮮やかな黄色に色づき、ギンナンが実る並木道でおなじみの木です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「イチョウ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%83%81%E3%83%A7%E3%82%A6#:~:text=%E7%89%B9%E5%BE%B4%E7%9A%84%E3%81%AA%E5%BA%83%E8%91%89%E3%82%92%E6%8C%81%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B%E3%81%8C%E5%BA%83%E8%91%89%E6%A8%B9"
    }
  },
  {
    "id": "tree-rings",
    "category": "植物",
    "prompt": "木の切り株に見られる「年輪」から\n主に読み取れるものは？",
    "choices": [
      "木の種類",
      "樹齢や成長環境",
      "花の色",
      "根の本数"
    ],
    "answer": 1,
    "explanation": "木は春〜夏に速く成長して明るい層を、秋にゆっくり成長して濃い層を作るため、年輪の枚数から樹齢が、幅の広さから当時の気候がわかります。",
    "hint": "1年ごとに輪が1つ増えていく模様です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「年輪」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B9%B4%E8%BC%AA#%E5%B9%B4%E8%BC%AA%E3%81%AE%E8%A6%B3%E5%AF%9F:~:text=%E5%88%87%E3%82%8A%E6%A0%AA%E3%81%AE%E3%82%88%E3%81%86%E3%81%AB%E6%9C%A8%E5%8F%A3%E9%9D%A2%EF%BC%88%E5%B9%B4%E8%BC%AA%E9%9D%A2%EF%BC%89%E3%81%8C%E5%87%BA%E3%81%A6%E3%81%84%E3%82%8C%E3%81%B0%E6%AF%94%E8%BC%83%E7%9A%84%E7%B0%A1%E5%8D%98%E3%81%AB%E6%A8%B9%E9%BD%A2%E3%81%AF%E6%B1%82%E3%82%81%E3%82%89%E3%82%8C%E3%82%8B"
    }
  },
  {
    "id": "dandelion-seeds",
    "category": "植物",
    "prompt": "タンポポの種が綿毛をつけて\n遠くへ運ばれる仕組みは何散布？",
    "choices": [
      "風散布",
      "水散布",
      "重力散布",
      "自動散布"
    ],
    "answer": 0,
    "explanation": "タンポポは軽い種にパラシュートのような冠毛（綿毛）をつけ、風の力を利用して遠くへ子孫を運ぶ「風散布」を行います。",
    "hint": "綿毛がふわりと空中に舞い上がるのを助ける自然の力です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「タンポポ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BF%E3%83%B3%E3%83%9D%E3%83%9D#:~:text=%E7%90%83%E7%8A%B6%E3%81%AE%E7%99%BD%E3%81%84%E7%B6%BF%E6%AF%9B%E3%82%92%E3%81%A4%E3%81%91%E3%81%A6%E9%A2%A8%E3%81%AB%E4%B9%97%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7%E9%A3%9B%E6%95%A3%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "cacao-seed",
    "category": "植物",
    "prompt": "チョコレートの原料になるカカオ豆は、\nカカオの実のどの部分？",
    "choices": [
      "果皮",
      "果肉",
      "種子",
      "がく"
    ],
    "answer": 2,
    "explanation": "カカオの大きな果実（カカオポッド）を割ると白い果肉に包まれた種子が数十粒入っており、これを発酵・乾燥させたものがカカオ豆です。",
    "hint": "果実の中の白い果肉に包まれた粒を発酵・焙煎して使います。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「カカオ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%82%AB%E3%82%AA#%E6%A6%82%E8%A6%81:~:text=%E4%B8%AD%E3%81%AB20%E3%81%8B%E3%82%8960%E5%80%8B%E3%81%BB%E3%81%A9%E3%81%AE%E7%A8%AE%E5%AD%90%E3%82%92%E6%8C%81%E3%81%A1%E3%80%81%E3%81%93%E3%82%8C%E3%81%8C%E3%82%AB%E3%82%AB%E3%82%AA%E8%B1%86"
    }
  },
  {
    "id": "moss-spores",
    "category": "植物",
    "prompt": "コケ植物やシダ植物が、種子の代わりに\n増えるために作るものは？",
    "choices": [
      "花粉",
      "胞子",
      "球根",
      "胚乳"
    ],
    "answer": 1,
    "explanation": "コケやシダは花を咲かせず種子も作らない代わりに、とても小さな「胞子」を飛ばして増えます。",
    "hint": "シダの葉の裏側にある小さな粒の集まりから飛び出すものです。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「胞子」",
      "url": "https://ja.wikipedia.org/wiki/%E8%83%9E%E5%AD%90#%E5%AE%9A%E7%BE%A9:~:text=%E8%83%9A%E5%9A%A2%E7%B4%B0%E8%83%9E%E3%82%84%E8%8A%B1%E7%B2%89%E5%9B%9B%E5%88%86%E5%AD%90%E3%81%8C%E3%82%B7%E3%83%80%E6%A4%8D%E7%89%A9%E3%81%AE%E8%83%9E%E5%AD%90%E3%81%A8%E7%9B%B8%E5%90%8C%E3%81%AE%E5%99%A8%E5%AE%98%E3%81%A7%E3%81%AF%E3%81%82%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "banana-herb",
    "category": "植物",
    "prompt": "バナナの「木」のように見える\n太い幹の正体は何？",
    "choices": [
      "硬い木材",
      "葉の付け根が重なったもの",
      "空中に出た根の束",
      "固まった樹液"
    ],
    "answer": 1,
    "explanation": "バナナは木ではなく背の高い草（多年草）です。幹のように見える部分は「偽茎」と呼ばれ、大きな葉の付け根が何重にも巻き付いています。",
    "hint": "実は木ではなく巨大な草で、タマネギとも少し似た重なり方をしています。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「バナナ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%83%8A%E3%83%8A#%E6%A4%8D%E7%89%A9%E5%AD%A6%E4%B8%8A%E3%81%AE%E7%89%B9%E5%BE%B4:~:text=%E3%81%9D%E3%81%AE%E9%AB%98%E3%81%8F%E4%BC%B8%E3%81%B3%E3%81%9F%E8%8C%8E%E3%81%AE%E3%82%88%E3%81%86%E3%81%AA%E9%83%A8%E5%88%86%E3%81%AF%E5%81%BD%E8%8C%8E%EF%BC%88%E4%BB%AE%E8%8C%8E%EF%BC%89%E3%81%A8%E5%91%BC%E3%81%B0%E3%82%8C"
    }
  },
  {
    "id": "autumn-leaves",
    "category": "植物",
    "prompt": "秋にカエデの葉が赤く紅葉するとき、\n葉の中で作られる主な色素は？",
    "choices": [
      "クロロフィル",
      "アントシアニン",
      "ビリルビン",
      "リコピン"
    ],
    "answer": 1,
    "explanation": "秋に日照時間が短くなり気温が下がると緑色の葉緑素が分解され、代わりに葉に残った糖分から赤い色素「アントシアニン」が合成されます。",
    "hint": "ブルーベリーやブドウの皮に含まれる紫・赤系のポリフェノールと同じ仲間です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「紅葉」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B4%85%E8%91%89#%E7%B4%85%E8%91%89%E3%81%AE%E5%8E%9F%E7%90%86:~:text=%E3%82%A2%E3%83%B3%E3%83%88%E3%82%B7%E3%82%A2%E3%83%8B%E3%83%B3%E3%81%AF%E5%85%89%E3%81%AE%E5%AE%B3%E3%81%8B%E3%82%89%E6%A4%8D%E7%89%A9%E3%81%AE%E4%BD%93%E3%82%92%E5%AE%88%E3%82%8B%E5%83%8D%E3%81%8D%E3%82%92%E6%8C%81%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B%E3%81%9F%E3%82%81"
    }
  },
  {
    "id": "piano-keys",
    "category": "音楽",
    "prompt": "標準的なグランドピアノの鍵盤は、\n白鍵と黒鍵を合わせていくつ？",
    "choices": [
      "61鍵",
      "76鍵",
      "88鍵",
      "100鍵"
    ],
    "answer": 2,
    "explanation": "標準的なピアノは白鍵52個、黒鍵36個の合計88鍵で構成されており、7オクターブ以上の広い音域を演奏できます。",
    "hint": "白鍵が52個、黒鍵が36個あります。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ピアノ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%94%E3%82%A2%E3%83%8E#%E9%8D%B5%E7%9B%A4:~:text=%E7%99%BD%E9%8D%B552%E3%81%AE%E8%A8%8888%E9%8D%B5%E3%82%92%E5%82%99%E3%81%88%E3%82%8B%EF%BC%88A0%E3%81%8B%E3%82%89C8%E3%81%AB%E5%8F%8A%E3%81%B67%E3%82%AA%E3%82%AF%E3%82%BF%E3%83%BC%E3%83%B4%E3%81%A8%E7%9F%AD3%E5%BA%A6%EF%BC%89%E3%80%82"
    }
  },
  {
    "id": "octave-notes",
    "category": "音楽",
    "prompt": "「ド」から次の高い「ド」までの\n音程を何という？",
    "choices": [
      "コード",
      "オクターブ",
      "ハーモニー",
      "アルペジオ"
    ],
    "answer": 1,
    "explanation": "同じ音名の1つ高い音（周波数が2倍）までの幅を1オクターブと呼びます。ラテン語で「8番目」を意味する言葉に由来します。",
    "hint": "ド・レ・ミ・ファ・ソ・ラ・シ・ドの「8番目」を意味する語源です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「オクターヴ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%82%AF%E3%82%BF%E3%83%BC%E3%83%B4#:~:text=%E3%80%8C%E3%82%AA%E3%82%AF%E3%82%BF%E3%83%BC%E3%83%96%E3%80%8D%E3%81%A8%E3%82%82%E8%A1%A8%E8%A8%98%E3%81%95%E3%82%8C%E3%82%8B"
    }
  },
  {
    "id": "treble-clef",
    "category": "音楽",
    "prompt": "楽譜の左端に書かれる「ト音記号」は、\nどの音の位置を示している？",
    "choices": [
      "ド",
      "ミ",
      "ソ",
      "ラ"
    ],
    "answer": 2,
    "explanation": "ト音記号の渦巻きの中心は五線譜の下から2番目の線にあり、そこが日本音名で「ト」（イタリア音名でソ）であることを示します。",
    "hint": "ドレミファソラシをハニホヘトイロハに対応させると「ト」になる音です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「音部記号」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9F%B3%E9%83%A8%E8%A8%98%E5%8F%B7#%E3%82%BD%E3%83%97%E3%83%A9%E3%83%8E%E8%A8%98%E5%8F%B7:~:text=%E3%82%BD%E3%83%97%E3%83%A9%E3%83%8E%E3%83%91%E3%83%BC%E3%83%88%E3%82%92%E7%A4%BA%E3%81%99%E3%81%AE%E3%81%AB%E4%BD%BF%E3%82%8F%E3%82%8C%E3%82%8B%E4%BB%96"
    }
  },
  {
    "id": "bass-clef",
    "category": "音楽",
    "prompt": "低い音域の楽譜に書かれる\n「ヘ音記号」は、どの音の位置を示す？",
    "choices": [
      "ド",
      "レ",
      "ファ",
      "シ"
    ],
    "answer": 2,
    "explanation": "ヘ音記号は2つの点の間の線（上から2番目の線）が日本音名の「ヘ」（イタリア音名でファ）であることを示します。",
    "hint": "「ハ・ニ・ホ・ヘ」の4番目の音です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「音部記号」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9F%B3%E9%83%A8%E8%A8%98%E5%8F%B7#%E3%83%86%E3%83%8E%E3%83%BC%E3%83%AB%E8%A8%98%E5%8F%B7:~:text=%E3%83%95%E3%82%A1%E3%82%B4%E3%83%83%E3%83%88%E3%82%84%E3%83%81%E3%82%A7%E3%83%AD%E3%81%AE%E9%AB%98%E9%9F%B3%E5%9F%9F%E3%82%92%E6%9B%B8%E3%81%8D%E8%A1%A8%E3%81%99%E3%81%AE%E3%81%AB%E4%BD%BF%E3%82%8F%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "forte-meaning",
    "category": "音楽",
    "prompt": "楽譜に書かれる強弱記号\n「f（フォルテ）」の意味は？",
    "choices": [
      "速く",
      "強く",
      "弱く",
      "ゆっくり"
    ],
    "answer": 1,
    "explanation": "イタリア語の「forte」は「強く」を意味します。さらに強く演奏する場合は「ff（フォルティッシモ）」と書かれます。",
    "hint": "「ピアノフォルテ」は「弱くも強くも弾ける楽器」という意味です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「強弱法」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BC%B7%E5%BC%B1%E6%B3%95#%E4%B8%80%E5%AE%9A%E3%81%AE%E5%BC%B7%E5%BC%B1%E3%82%92%E8%A1%A8%E3%81%99%E3%82%82%E3%81%AE:~:text=%E3%83%A2%E3%83%AB%E3%83%88%E3%83%BB%E3%83%95%E3%82%A9%E3%83%AB%E3%83%86%E3%81%AF,%E3%83%95%E3%82%A9%E3%83%AB%E3%83%86%E3%82%A3%E3%83%83%E3%82%B7%E3%83%A2%E3%82%88%E3%82%8A%E3%81%AF%E5%B0%8F%E3%81%95%E3%81%84%E3%81%A8%E3%81%95%E3%82%8C"
    }
  },
  {
    "id": "piano-dynamic",
    "category": "音楽",
    "prompt": "楽譜に書かれる強弱記号\n「p（ピアノ）」の意味は？",
    "choices": [
      "強く",
      "弱く",
      "軽やかに",
      "重々しく"
    ],
    "answer": 1,
    "explanation": "音楽用語の「piano」はイタリア語で「弱く・静かに」という意味です。さらに弱くする場合は「pp（ピアニッシモ）」と書きます。",
    "hint": "「フォルテ（強く）」と対になる強弱記号です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「強弱法」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BC%B7%E5%BC%B1%E6%B3%95#%E4%B8%80%E5%AE%9A%E3%81%AE%E5%BC%B7%E5%BC%B1%E3%82%92%E8%A1%A8%E3%81%99%E3%82%82%E3%81%AE:~:text=%E3%83%A2%E3%83%AB%E3%83%88%E3%83%BB%E3%83%94%E3%82%A2%E3%83%8E,%E3%83%94%E3%82%A2%E3%83%8B%E3%83%83%E3%82%B7%E3%83%A2%E3%82%88%E3%82%8A%E3%81%AF%E5%A4%A7%E3%81%8D%E3%81%84%E3%81%A8%E3%81%95%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "crescendo-meaning",
    "category": "音楽",
    "prompt": "音楽用語「クレッシェンド」が\n表す指示はどれ？",
    "choices": [
      "だんだん強く",
      "だんだん弱く",
      "だんだん速く",
      "だんだん遅く"
    ],
    "answer": 0,
    "explanation": "クレッシェンド（cresc. または「＜」の記号）は音を徐々に強くしていく指示です。反対にだんだん弱くするのはデクレッシェンドといいます。",
    "hint": "楽譜では左から右へ開いていく「＜」の記号で表されます。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「強弱法」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BC%B7%E5%BC%B1%E6%B3%95#:~:text=%E7%89%B9%E3%81%AB%E8%A5%BF%E6%B4%8B%E9%9F%B3%E6%A5%BD%E3%81%AB%E3%81%8A%E3%81%84%E3%81%A6%E3%80%81%E9%9F%B3%E3%81%AE%E5%BC%B7%E5%BC%B1%E3%81%AE%E5%A4%89%E5%8C%96%E3%81%AA%E3%81%84%E3%81%97%E5%AF%BE%E6%AF%94%E3%81%AB%E3%82%88%E3%82%8B%E9%9F%B3%E6%A5%BD%E8%A1%A8%E7%8F%BE%E3%82%92%E8%A8%80%E3%81%84"
    }
  },
  {
    "id": "fermata-meaning",
    "category": "音楽",
    "prompt": "音符の上に書かれる「フェルマータ」\n（目玉のような記号）の指示は？",
    "choices": [
      "音を短く切る",
      "ほどよく延ばす",
      "半音上げる",
      "最初に戻る"
    ],
    "answer": 1,
    "explanation": "フェルマータはイタリア語で「停止」を意味し、その音符や休符を元の長さよりほどよく延ばして演奏する指示です。",
    "hint": "曲の最後などで余韻を残してゆっくり伸ばすときによく使われます。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「フェルマータ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A7%E3%83%AB%E3%83%9E%E3%83%BC%E3%82%BF#:~:text=%E3%81%AE%E8%A8%98%E8%AD%9C%E4%B8%8A%E3%81%AE%E5%AE%9A%E9%87%8F%E6%99%82%E9%96%93%E3%81%8C%E5%BB%B6%E9%95%B7%E3%81%95%E3%82%8C%E3%82%8B%E3%81%93%E3%81%A8%E3%82%84%E3%81%9D%E3%82%8C%E3%82%92%E6%8C%87%E7%A4%BA%E3%81%97%E3%81%9F%E9%9F%B3%E6%A5%BD%E8%A8%98%E5%8F%B7%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "violin-strings",
    "category": "音楽",
    "prompt": "標準的なバイオリンの弦は、\n全部で何本？",
    "choices": [
      "3本",
      "4本",
      "5本",
      "6本"
    ],
    "answer": 1,
    "explanation": "バイオリンは低い方からソ（G）・レ（D）・ラ（A）・ミ（E）の4本の弦が張られています。ビオラやチェロも同じく4本です。",
    "hint": "ギター（6本）より2本少ない本数です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ヴァイオリン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%B4%E3%82%A1%E3%82%A4%E3%82%AA%E3%83%AA%E3%83%B3#%E5%BC%A6:~:text=%E3%82%A8%E3%83%B3%E3%83%89%E3%83%94%E3%83%B3%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E6%9C%AC%E4%BD%93%E3%81%AB%E5%9B%BA%E5%AE%9A%E3%81%95%E3%82%8C%E3%81%9F%E7%B7%92%E6%AD%A2%E3%82%81%E6%9D%BF%EF%BC%88%E3%83%86%E3%83%BC%E3%83%AB%E3%83%94%E3%83%BC%E3%82%B9%EF%BC%89%E3%81%8B%E3%82%89%E9%A7%92%E3%81%AE%E4%B8%8A%E3%82%92%E9%80%9A%E3%82%8A"
    }
  },
  {
    "id": "guitar-strings",
    "category": "音楽",
    "prompt": "標準的なクラシックギターの弦は、\n全部で何本？",
    "choices": [
      "4本",
      "5本",
      "6本",
      "8本"
    ],
    "answer": 2,
    "explanation": "一般的なギターは6本の弦で構成され、標準チューニングでは低い方からミ・ラ・レ・ソ・シ・ミ（E・A・D・G・B・E）に調弦します。",
    "hint": "ウクレレやベース（4本）より2本多い本数です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ギター」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AE%E3%82%BF%E3%83%BC#%E5%BC%A6%E3%81%AE%E6%9C%AC%E6%95%B0%E3%81%AB%E3%82%88%E3%82%8B%E5%88%86%E9%A1%9E:~:text=%E4%B8%80%E8%88%AC%E7%9A%84%E3%81%AA%E3%82%AE%E3%82%BF%E3%83%BC%E3%81%AF6%E6%9C%AC%E3%81%AE%E5%BC%A6%E3%82%92%E6%8C%81%E3%81%A4%E3%81%8C%E3%80%81%E4%BB%A5%E4%B8%8B%E3%81%AE%E3%82%88%E3%81%86%E3%81%AA%E5%BC%A6%E3%81%AE%E6%95%B0%E3%82%92%E5%A2%97%E3%82%84%E3%81%97%E3%81%9F%E3%82%AE%E3%82%BF%E3%83%BC%E3%82%82%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "a4-frequency",
    "category": "音楽",
    "prompt": "国際基準として広く使われる\n調律の基準音「ラ（A4）」の周波数は？",
    "choices": [
      "220Hz",
      "330Hz",
      "440Hz",
      "550Hz"
    ],
    "answer": 2,
    "explanation": "国際標準化機構（ISO）で定められた基準音（コンサートピッチ）はA4＝440Hzです。時報の直前の音にも使われています。",
    "hint": "時報の「ポ・ポ・ポ」の音がこの周波数で鳴っています。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「標準音」",
      "url": "https://ja.wikipedia.org/wiki/%E6%A8%99%E6%BA%96%E9%9F%B3#%E6%A8%99%E6%BA%96%E9%9F%B3%E3%81%AE%E6%AD%B4%E5%8F%B2:~:text=%E6%A8%99%E6%BA%96%E9%9F%B3%E3%81%AF%E4%B8%AD%E5%A4%AE%E3%83%8F%E3%81%AE%E4%B8%8A%E3%81%AE%E3%82%A4%E9%9F%B3440%20Hz%E3%81%A8%E6%B1%BA%E5%AE%9A%E3%81%95%E3%82%8C"
    }
  },
  {
    "id": "beethoven-ninth",
    "category": "音楽",
    "prompt": "「歓喜の歌」が登場する\n『交響曲第9番』を作曲したのは？",
    "choices": [
      "モーツァルト",
      "ベートーヴェン",
      "バッハ",
      "ブラームス"
    ],
    "answer": 1,
    "explanation": "ルートヴィヒ・ヴァン・ベートーヴェンが1824年に初演した交響曲第9番は、第4楽章に初めて本格的な声楽・合唱を取り入れた名作です。",
    "hint": "『運命』や『月光』でも知られるドイツの作曲家です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「交響曲第9番 (ベートーヴェン)」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BA%A4%E9%9F%BF%E6%9B%B2%E7%AC%AC9%E7%95%AA_(%E3%83%99%E3%83%BC%E3%83%88%E3%83%BC%E3%83%B4%E3%82%A7%E3%83%B3)#:~:text=%E3%83%AB%E3%83%BC%E3%83%88%E3%83%B4%E3%82%A3%E3%83%92%E3%83%BB%E3%83%B4%E3%82%A1%E3%83%B3%E3%83%BB%E3%83%99%E3%83%BC%E3%83%88%E3%83%BC%E3%83%B4%E3%82%A7%E3%83%B3%E3%81%8C1824%E5%B9%B4%E3%81%AB%E4%BD%9C%E6%9B%B2%E3%81%97%E3%81%9F%E7%8B%AC%E5%94%B1%E3%81%A8%E5%90%88%E5%94%B1%E3%82%92%E4%BC%B4%E3%81%86%E4%BA%A4%E9%9F%BF%E6%9B%B2%E3%80%82"
    }
  },
  {
    "id": "vivaldi-seasons",
    "category": "音楽",
    "prompt": "バイオリン協奏曲集『四季』を\n作曲したイタリアの作曲家は？",
    "choices": [
      "ヴェルディ",
      "プッチーニ",
      "ヴィヴァルディ",
      "パガニーニ"
    ],
    "answer": 2,
    "explanation": "アントニオ・ヴィヴァルディはバロック時代のイタリアで活躍し、「春」「夏」「秋」「冬」の4曲からなる『四季』で広く親しまれています。",
    "hint": "特に『春』の第1楽章はクラシック入門曲として有名です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「四季 (ヴィヴァルディ)」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9B%9B%E5%AD%A3_(%E3%83%B4%E3%82%A3%E3%83%B4%E3%82%A1%E3%83%AB%E3%83%87%E3%82%A3)#:~:text=%E3%82%A2%E3%83%B3%E3%83%88%E3%83%8B%E3%82%AA%E3%83%BB%E3%83%B4%E3%82%A3%E3%83%B4%E3%82%A1%E3%83%AB%E3%83%87%E3%82%A3,%E4%BD%9C%E5%93%818%E3%81%AE%E3%81%86%E3%81%A1"
    }
  },
  {
    "id": "chopin-piano",
    "category": "音楽",
    "prompt": "生涯のほとんどをピアノ曲に捧げ\n「ピアノの詩人」と呼ばれた作曲家は？",
    "choices": [
      "リスト",
      "ショパン",
      "シューベルト",
      "ドビュッシー"
    ],
    "answer": 1,
    "explanation": "ポーランド出身のフレデリック・ショパンは『別れの曲』『英雄ポロネーズ』『ノクターン』など数多くのピアノ名曲を残しました。",
    "hint": "ポーランド出身で、5年に1度ワルシャワで名を冠した国際コンクールが開かれます。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「フレデリック・ショパン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%83%AC%E3%83%87%E3%83%AA%E3%83%83%E3%82%AF%E3%83%BB%E3%82%B7%E3%83%A7%E3%83%91%E3%83%B3#:~:text=%E3%83%9D%E3%83%BC%E3%83%A9%E3%83%B3%E3%83%89%E5%87%BA%E8%BA%AB%E3%81%AE%E3%80%81%E5%89%8D%E6%9C%9F%E3%83%AD%E3%83%9E%E3%83%B3%E6%B4%BE%E9%9F%B3%E6%A5%BD%E3%82%92%E4%BB%A3%E8%A1%A8%E3%81%99%E3%82%8B%E4%BD%9C%E6%9B%B2%E5%AE%B6%E3%80%82"
    }
  },
  {
    "id": "metronome-use",
    "category": "音楽",
    "prompt": "一定の速さ（テンポ）を刻んで\n演奏練習を助ける道具は？",
    "choices": [
      "チューナー",
      "メトロノーム",
      "音叉",
      "カポタスト"
    ],
    "answer": 1,
    "explanation": "メトロノームは振り子や電子音で1分あたりの拍数（BPM）を正確に刻み、リズムやテンポを安定させるための練習道具です。",
    "hint": "カチッ、カチッと振り子が左右に揺れる三角錐の道具がおなじみです。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「メトロノーム」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A1%E3%83%88%E3%83%AD%E3%83%8E%E3%83%BC%E3%83%A0#:~:text=%E6%A5%BD%E5%99%A8%E3%82%92%E6%BC%94%E5%A5%8F%E3%81%82%E3%82%8B%E3%81%84%E3%81%AF%E7%B7%B4%E7%BF%92%E3%81%99%E3%82%8B%E9%9A%9B%E3%81%AB%E3%83%86%E3%83%B3%E3%83%9D%E3%82%92%E5%90%88%E3%82%8F%E3%81%9B%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AB%E4%BD%BF%E3%81%86%E9%9F%B3%E6%A5%BD%E7%94%A8%E5%85%B7%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "timpani-percussion",
    "category": "音楽",
    "prompt": "オーケストラの打楽器のうち、\n明確な音程を変えて演奏できる太鼓は？",
    "choices": [
      "スネアドラム",
      "バスドラム",
      "ティンパニ",
      "タンバリン"
    ],
    "answer": 2,
    "explanation": "ティンパニは銅やファイバー製の釜に皮を張った太鼓で、足元のペダルで皮の張力を調整してドレミの音程を自在に変えられます。",
    "hint": "オーケストラの後方で複数の大きな釜状の太鼓を並べて叩く楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ティンパニ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%86%E3%82%A3%E3%83%B3%E3%83%91%E3%83%8B#%E5%A5%8F%E6%B3%95:~:text=%E3%81%9D%E3%81%AE%E3%83%8D%E3%82%B8%E3%81%8C%E3%83%81%E3%82%A7%E3%83%BC%E3%83%B3%E3%81%A7%E9%80%A3%E5%8B%95%E3%81%97%E3%81%A6%E9%9F%B3%E7%A8%8B%E3%82%92%E8%AA%BF%E7%AF%80%E3%81%99%E3%82%8B%E4%BB%95%E7%B5%84%E3%81%BF%E3%81%A0%E3%81%A3%E3%81%9F%E3%81%8C"
    }
  },
  {
    "id": "woodwind-flute",
    "category": "音楽",
    "prompt": "金属製が多いものの、発音の仕組みから\n「木管楽器」に分類される楽器は？",
    "choices": [
      "トランペット",
      "ホルン",
      "フルート",
      "トロンボーン"
    ],
    "answer": 2,
    "explanation": "現代のフルートは洋銀や銀・金などで作られますが、かつて木製だった歴史と唇を振動させず空気の渦で鳴らす仕組みから木管楽器に分類されます。",
    "hint": "横向きに構えて、吹き口に息を当てて鳴らす高音の管楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「フルート」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%83%AB%E3%83%BC%E3%83%88#%E6%A6%82%E8%A6%81:~:text=%E3%83%95%E3%83%AB%E3%83%BC%E3%83%88%E3%81%AF%E5%94%87%E3%81%AE%E6%8C%AF%E5%8B%95%E3%82%92%E7%94%A8%E3%81%84%E3%81%AA%E3%81%84%E3%82%A8%E3%82%A2%E3%83%AA%E3%83%BC%E3%83%89%E5%BC%8F%E3%81%AE%E6%A5%BD%E5%99%A8%E3%81%AA%E3%81%AE%E3%81%A7"
    }
  },
  {
    "id": "staccato-meaning",
    "category": "音楽",
    "prompt": "音符の上や下に小さな点を打つ\n「スタッカート」の奏法は？",
    "choices": [
      "音を滑らかにつなぐ",
      "音を短く切って弾く",
      "音を震わせる",
      "音を1オクターブ上げる"
    ],
    "answer": 1,
    "explanation": "スタッカートはイタリア語で「切り離された」という意味があり、1つ1つの音を短く歯切れよく切って演奏する指示です。",
    "hint": "跳ねるように軽快に、1音ずつ短く区切って演奏します。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「スタッカート」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%82%BF%E3%83%83%E3%82%AB%E3%83%BC%E3%83%88#:~:text=%E3%82%B9%E3%82%BF%E3%83%83%E3%82%AB%E3%83%BC%E3%83%88%20(%E9%9F%B3%E6%A5%BD)%20%2D%20%E6%BC%94%E5%A5%8F%E8%A8%98%E5%8F%B7%E3%81%AE%E4%B8%80%E7%A8%AE%E3%80%82"
    }
  },
  {
    "id": "a-cappella",
    "category": "音楽",
    "prompt": "楽器の伴奏をつけず、人の声だけで\n歌う音楽形式を何という？",
    "choices": [
      "アカペラ",
      "オペラ",
      "ソナタ",
      "カンタータ"
    ],
    "answer": 0,
    "explanation": "アカペラ（a cappella）はイタリア語で「教会風に」を意味し、無伴奏の声楽やコーラス演奏を指す言葉として定着しました。",
    "hint": "複数のメンバーがボーカルとボイスパーカッションだけでハモるスタイルでも有名です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ア・カペラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%BB%E3%82%AB%E3%83%9A%E3%83%A9#%E3%83%AB%E3%83%8D%E3%82%B5%E3%83%B3%E3%82%B9%E6%9C%9F%E3%81%AE%E3%82%A2%E3%83%BB%E3%82%AB%E3%83%9A%E3%83%A9:~:text=%E3%82%A2%E3%82%AB%E3%83%9A%E3%83%A9%E3%81%AB%E3%82%88%E3%82%8B%E6%AD%8C%E5%94%B1%E3%81%8C%E5%BA%83%E3%81%8F%E5%AE%9F%E6%96%BD%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%81%9F"
    }
  },
  {
    "id": "ani-dolphin-sleep",
    "category": "生きもの",
    "prompt": "イルカが海中で溺れずに呼吸を続けながら眠るための、\n特殊な睡眠方法は次のうちどれ？",
    "choices": [
      "肺の空気をすべて抜いて浮いて眠る",
      "海底の砂に潜って数時間眠る",
      "片方の脳ずつ交互に眠る",
      "生まれてから一度も眠らない"
    ],
    "answer": 2,
    "explanation": "イルカなどのクジラ類は左右の大脳半球を交互に休ませる「半球睡眠」を行い、片方の脳が起きている間に呼吸や周囲の警戒を続けます。",
    "hint": "脳の右と左を同時には休ませない仕組みを持っています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「イルカ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%83%AB%E3%82%AB#%E7%94%9F%E6%85%8B%E3%81%A8%E5%BD%A2%E6%85%8B:~:text=%E3%82%A4%E3%83%AB%E3%82%AB%E3%81%AF%E5%8D%8A%E7%90%83%E7%9D%A1%E7%9C%A0%EF%BC%88%E5%8F%B3%E3%81%AE%E8%84%B3%E3%81%A8%E5%B7%A6%E3%81%AE%E8%84%B3%E3%82%92%E4%BA%A4%E4%BA%92%E3%81%AB%E7%9C%A0%E3%82%89%E3%81%9B%E3%82%8B%E4%BA%8B%EF%BC%89%E3%81%AE%E8%83%BD%E5%8A%9B%E3%82%92%E6%8C%81%E3%81%A4%E3%81%93%E3%81%A8%E3%81%8C%E5%88%86%E3%81%8B%E3%81%A3%E3%81%A6%E3%81%8D%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "ani-koala-eucalyptus",
    "category": "生きもの",
    "prompt": "コアラが主食とするユーカリの葉には、他の動物が\nあまり食べない理由となる特徴があります。それは何？",
    "choices": [
      "有毒な成分を含んでいる",
      "強い塩分を含んでいる",
      "ほとんど水分を含まない",
      "金属のように硬くて噛めない"
    ],
    "answer": 0,
    "explanation": "ユーカリの葉には多くの動物にとって有毒な成分が含まれ栄養も乏しいですが、コアラは肝臓で解毒し長い盲腸で時間をかけて消化します。",
    "hint": "コアラは特別な解毒機能と長い盲腸を進化させて対応しています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「コアラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%82%A2%E3%83%A9#%E7%94%9F%E6%85%8B:~:text=%E6%98%86%E8%99%AB%E3%82%84%E9%87%8E%E7%94%9F%E5%8B%95%E7%89%A9%E3%81%AB%E9%A3%9F%E3%81%B9%E3%82%89%E3%82%8C%E3%82%8B%E3%81%AE%E3%82%92%E9%98%B2%E3%81%90%E3%81%9F%E3%82%81%E3%81%AB%E3%82%BF%E3%83%B3%E3%83%8B%E3%83%B3%E3%82%84%E6%B2%B9%E5%88%86%E3%81%8C%E5%90%AB%E3%81%BE%E3%82%8C%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "ani-hippo-red-secretion",
    "category": "生きもの",
    "prompt": "カバの皮膚から分泌される赤っぽい粘液\n（俗に「血の汗」）の主な役割は次のうちどれ？",
    "choices": [
      "仲間を呼び寄せるフェロモンを出す",
      "紫外線や細菌から皮膚を守る",
      "水中での浮力を高める",
      "体内の余分な塩分を排出する"
    ],
    "answer": 1,
    "explanation": "カバには一般的な汗腺がなく、代わりに紫外線吸収作用と抗菌作用を持つ赤い色素を含む粘液を分泌し、日焼け止めや皮膚保護に役立てています。",
    "hint": "強い日差しが降り注ぐアフリカで、日焼け止めのような働きをします。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「カバ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%90#%E5%BD%A2%E6%85%8B:~:text=%E7%9A%AE%E8%86%9A%E8%A1%A8%E9%9D%A2%E3%82%92%E4%BF%9D%E8%AD%B7%E3%81%99%E3%82%8B%E7%9A%AE%E8%84%82%E8%85%BA%E3%83%BB%E4%BD%93%E6%B8%A9%E8%AA%BF%E7%AF%80%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E6%B1%97%E8%85%BA%E3%82%92%E6%8C%81%E3%81%9F%E3%81%AA%E3%81%84%E3%81%8C"
    }
  },
  {
    "id": "ani-wombat-cube-poop",
    "category": "生きもの",
    "prompt": "オーストラリアに生息する哺乳類ウォンバットのフンは、\n動物界でも非常に珍しいどんな形をしている？",
    "choices": [
      "星形",
      "ドーナツ形",
      "立方体（サイコロ状）",
      "円錐形"
    ],
    "answer": 2,
    "explanation": "ウォンバットは腸の伸縮性の違いによって四角いフンを作ります。岩や倒木の上に置いて縄張りを示す際、転がり落ちにくい利点があります。",
    "hint": "岩の上などに置いてもコロコロ転がりにくい角ばった形です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ウォンバット」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%82%A9%E3%83%B3%E3%83%90%E3%83%83%E3%83%88#%E7%94%9F%E6%85%8B:~:text=%E8%85%B8%E3%81%AE%E7%B5%84%E7%B9%94%E3%81%AE%E6%9F%94%E8%BB%9F%E6%80%A7%E3%81%8C%E9%83%A8%E5%88%86%E7%9A%84%E3%81%AB%E7%95%B0%E3%81%AA%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7"
    }
  },
  {
    "id": "ani-elephant-trunk-bones",
    "category": "生きもの",
    "prompt": "ゾウの長く器用な鼻の中には、\n骨が何本入っているでしょう？",
    "choices": [
      "0本（骨はない）",
      "7本",
      "24本",
      "約100本"
    ],
    "answer": 0,
    "explanation": "ゾウの鼻には骨が1本もなく、数万個もの筋肉の束だけで構成されています。そのため重い丸太を持ち上げたり小さな実をつまんだりできます。",
    "hint": "自在に曲げ伸ばしできるのは、すべて筋肉だけでできているからです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ゾウ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BE%E3%82%A6#%E5%BD%A2%E6%85%8B:~:text=%E3%81%93%E3%81%AE%E9%BC%BB%E3%81%AF%E4%B8%8A%E5%94%87%E3%81%A8%E9%BC%BB%E3%81%AB%E7%9B%B8%E5%BD%93%E3%81%99%E3%82%8B%E9%83%A8%E5%88%86%E3%81%8C%E7%99%BA%E9%81%94%E3%81%97%E3%81%9F%E3%82%82%E3%81%AE%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "ani-sloth-algae-fur",
    "category": "生きもの",
    "prompt": "樹上で暮らすナマケモノの体毛が、\n緑色っぽく見えることがある主な理由は？",
    "choices": [
      "毛の中に藻類が生えているから",
      "自分で葉をすりつけているから",
      "食べた葉の色素が毛に染み出るから",
      "光の角度で色が変わる構造色だから"
    ],
    "answer": 0,
    "explanation": "ナマケモノの毛には細かな溝があり、湿度の高い熱帯雨林ではそこに緑色の藻類が繁殖します。これが森の葉に紛れる保護色の役割も果たします。",
    "hint": "動きが遅く湿度の高い環境にいるため、小さな光合成生物が住みつきます。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ナマケモノ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8A%E3%83%9E%E3%82%B1%E3%83%A2%E3%83%8E#%E6%A6%82%E8%A6%81:~:text=%E3%83%8A%E3%83%9E%E3%82%B1%E3%83%A2%E3%83%8E%E3%81%AE%E8%A2%AB%E6%AF%9B%E3%81%AE%E4%B8%AD%E3%81%AB%E6%A3%B2,%E3%81%97%E3%82%84%E3%81%99%E3%81%84%E3%82%88%E3%81%86%E3%81%AB%E3%81%99%E3%82%8B%E3%81%9F%E3%82%81%E3%81%A7"
    }
  },
  {
    "id": "ani-kangaroo-walk-backward",
    "category": "生きもの",
    "prompt": "カンガルーがその体の構造上、\nほとんどできない動きは次のうちどれ？",
    "choices": [
      "後ろ向きに歩くこと",
      "首を左右に回すこと",
      "水中を泳ぐこと",
      "片足で立つこと"
    ],
    "answer": 0,
    "explanation": "カンガルーは太く強靭な尾と大きな後ろ脚の構造により後ろ向きに歩くことができません。前進しかしない象徴としてオーストラリアの国章にも描かれています。",
    "hint": "オーストラリアの国章にエミューと並んで選ばれた理由にもなっています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「カンガルー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%B3%E3%82%AC%E3%83%AB%E3%83%BC#%E8%B1%A1%E5%BE%B4:~:text=%E3%82%AA%E3%83%BC%E3%82%B9%E3%83%88%E3%83%A9%E3%83%AA%E3%82%A2%E3%81%AE%E5%9B%BD%E7%AB%A0%E3%81%AB%E3%82%A8%E3%83%9F%E3%83%A5%E3%83%BC%E3%81%A8%E3%81%A8%E3%82%82%E3%81%AB%E6%8F%8F%E3%81%8B%E3%82%8C%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "ani-beaver-iron-teeth",
    "category": "生きもの",
    "prompt": "木をかじってダムを作るビーバーの前歯が\nオレンジ色っぽく見える主な理由は？",
    "choices": [
      "ビタミンAが歯に蓄積するから",
      "樹皮の汁が着色しているから",
      "泥に含まれる砂がついているから",
      "エナメル質に鉄分を多く含むから"
    ],
    "answer": 3,
    "explanation": "ビーバーの前歯の表面には鉄分を豊富に含むエナメル質があり、非常に硬く摩耗しにくいため、硬い木の幹を次々とかじり倒すことができます。",
    "hint": "サビのような赤茶色・オレンジ色のもとになる金属元素が関係しています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ビーバー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%93%E3%83%BC%E3%83%90%E3%83%BC#%E6%AD%AF:~:text=%E3%83%93%E3%83%BC%E3%83%90%E3%83%BC%E3%81%AE%E5%A4%A7%E3%81%8D%E3%81%8F%E4%B8%88%E5%A4%AB%E3%81%AA%E6%AD%AF%E3%81%AE%E3%82%A8%E3%83%8A%E3%83%A1%E3%83%AB%E8%B3%AA%E3%81%AF"
    }
  },
  {
    "id": "ani-cat-sweet-taste",
    "category": "生きもの",
    "prompt": "ネコが人間と違ってほとんど感じることができないと\nされている味覚は、次のうちどれ？",
    "choices": [
      "甘味",
      "苦味",
      "酸味",
      "塩味"
    ],
    "answer": 0,
    "explanation": "ネコ科の動物は甘味を感じる受容体の遺伝子が機能していないため、砂糖などの甘味をほとんど感知できません。完全な肉食性に適応した結果とされます。",
    "hint": "果物や砂糖に多く含まれる、デザートでおなじみの味です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ネコ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8D%E3%82%B3#%E8%88%8C%E3%83%BB%E5%91%B3%E8%A6%9A:~:text=%E3%81%BE%E3%81%9F%E6%A5%B5%E7%AB%AF%E3%81%AA%E8%82%89%E9%A3%9F%E6%80%A7%E3%81%8C%E7%A0%82%E7%B3%96%E3%81%AB%E5%AF%BE%E3%81%99%E3%82%8B%E5%91%B3%E8%A6%9A%E3%82%92%E7%84%A1%E9%96%A2%E4%BF%82%E3%81%AE%E3%82%82%E3%81%AE%E3%81%A8%E3%81%97"
    }
  },
  {
    "id": "ani-dog-paw-sweat",
    "category": "生きもの",
    "prompt": "イヌの体で、体温調節のための汗をかく\nエクリン汗腺が集中している場所はどこ？",
    "choices": [
      "背中の正中線",
      "耳の内側",
      "尻尾の付け根",
      "足の裏（肉球）"
    ],
    "answer": 3,
    "explanation": "イヌの全身にはエクリン汗腺がほとんどなく、主に肉球に集中しています。そのため暑いときは口を開けて速く呼吸するパンティングで熱を逃がします。",
    "hint": "イヌが歩くときに地面と触れる、ぷにぷにした部分です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「イヌ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%83%8C#%E5%91%BC%E5%90%B8:~:text=%E3%82%A4%E3%83%8C%E3%81%AF%E8%B6%B3%E3%81%AE%E8%A3%8F%E3%81%AE%E8%82%89%E7%90%83%E4%BB%A5%E5%A4%96%E3%81%AB%E3%81%AF%E6%B1%97%E8%85%BA%E3%82%92%E6%8C%81%E3%81%9F%E3%81%AA%E3%81%84%E5%8B%95%E7%89%A9%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "ani-tiger-striped-skin",
    "category": "生きもの",
    "prompt": "トラの体毛をすべて剃った場合、\nその下の地肌（皮膚）はどのようになっている？",
    "choices": [
      "全身が真っ黒になっている",
      "毛と同じ縞模様がある",
      "ヒョウのような斑点模様がある",
      "全身が真っ白になっている"
    ],
    "answer": 1,
    "explanation": "トラの縞模様は毛だけでなく皮膚の色素にも刻まれており、毛を剃っても同じ模様が現れます。模様の配置は人間の指紋のように個体ごとに異なります。",
    "hint": "毛の色だけでなく、皮膚のメラニン色素の分布も連動しています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「トラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%88%E3%83%A9#%E5%BD%A2%E6%85%8B:~:text=%E7%B8%9E%E6%A8%A1%E6%A7%98%E3%81%AF%E8%97%AA%E3%81%AA%E3%81%A9%E3%81%A7%E3%81%AF%E5%91%A8%E5%9B%B2%E3%81%AB%E6%BA%B6%E3%81%91%E3%81%93%E3%81%BF%E8%BC%AA%E9%83%AD%E3%82%92%E4%B8%8D%E6%98%8E%E7%9E%AD%E3%81%AB%E3%81%97"
    }
  },
  {
    "id": "ani-pangolin-keratin-scales",
    "category": "生きもの",
    "prompt": "センザンコウの体を覆う硬いウロコは、\n人間の体のどの部分と同じ成分でできている？",
    "choices": [
      "肋骨などの骨",
      "耳の軟骨",
      "歯のエナメル質",
      "爪や髪の毛"
    ],
    "answer": 3,
    "explanation": "センザンコウのウロコは骨ではなく、人間の爪や髪と同じ「ケラチン」というタンパク質でできており、危険を感じると体を丸めて身を守ります。",
    "hint": "ケラチンというタンパク質から作られている、伸びて切り揃える部分です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「センザンコウ科」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BB%E3%83%B3%E3%82%B6%E3%83%B3%E3%82%B3%E3%82%A6%E7%A7%91#:~:text=%E3%82%BB%E3%83%B3%E3%82%B6%E3%83%B3%E3%82%B3%E3%82%A6%E7%A7%91"
    }
  },
  {
    "id": "ani-naked-mole-rat-eusocial",
    "category": "生きもの",
    "prompt": "哺乳類としては極めて珍しい「ハダカデバネズミ」の\n社会の特徴は、次のうちどれ？",
    "choices": [
      "子育てをすべてオスだけで行う",
      "毎年数千キロメートルの大移動をする",
      "一生を完全に単独で生活する",
      "女王を中心とした階級社会をつくる"
    ],
    "answer": 3,
    "explanation": "ハダカデバネズミはアリやハチのような「真社会性」を持つ珍しい哺乳類で、繁殖を担う1匹の女王と、巣作りや防衛を担う働き手などに役割分担しています。",
    "hint": "ミツバチやアリの巣に見られる「真社会性」と同じ仕組みです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ハダカデバネズミ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%80%E3%82%AB%E3%83%87%E3%83%90%E3%83%8D%E3%82%BA%E3%83%9F#%E7%94%9F%E6%85%8B:~:text=%E5%BE%8C%E8%BF%B0%E3%81%99%E3%82%8B%E3%82%88%E3%81%86%E3%81%AB%E6%9C%AC%E7%A8%AE%E3%81%AF%E5%93%BA%E4%B9%B3%E9%A1%9E%E3%81%A7%E3%81%AF%E6%95%B0%E5%B0%91%E3%81%AA%E3%81%84%E7%9C%9F%E7%A4%BE%E4%BC%9A%E6%80%A7%E3%81%AE%E7%A4%BE%E4%BC%9A%E6%A7%8B%E9%80%A0%E3%82%92%E6%8C%81%E3%81%A4"
    }
  },
  {
    "id": "ani-okapi-giraffe-family",
    "category": "生きもの",
    "prompt": "脚にシマウマのような縞模様がある「オカピ」は、\n分類上どの動物の仲間？",
    "choices": [
      "シカ",
      "キリン",
      "ウマ",
      "バク"
    ],
    "answer": 1,
    "explanation": "オカピは見た目がシマウマに似ていますが、現生ではキリンと2種のみを含むキリン科の動物です。コンゴ民主共和国の熱帯雨林に生息しています。",
    "hint": "首が極端に長いことで知られる、アフリカのサバンナの動物と同じ科です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「オカピ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%82%AB%E3%83%94#%E5%BD%A2%E6%85%8B:~:text=%E4%BD%93%E5%9E%8B%E3%82%84%E6%AF%9B%E7%9A%AE%E3%81%AE%E6%A8%A1%E6%A7%98%E3%81%AA%E3%81%A9%E3%81%8B%E3%82%89%E3%82%B7%E3%83%9E%E3%82%A6%E3%83%9E%E3%81%AE%E4%BB%B2%E9%96%93%E3%81%A0%E3%81%A8%E6%80%9D%E3%82%8F%E3%82%8C%E3%81%8C%E3%81%A1%E3%81%A0%E3%81%8C"
    }
  },
  {
    "id": "ani-sperm-whale-brain",
    "category": "生きもの",
    "prompt": "現生する地球上のすべての動物の中で、\n最も大きな脳を持つ動物はどれ？",
    "choices": [
      "シャチ",
      "マッコウクジラ",
      "アフリカゾウ",
      "バンドウイルカ"
    ],
    "answer": 1,
    "explanation": "マッコウクジラの脳の重さは約7〜9キログラムに達し、現生動物の中で最大です。深海へ潜ってダイオウイカなどを捕食する最大のハクジラでもあります。",
    "hint": "四角い大きな頭を持ち、深海へ潜ってダイオウイカなどを狙う巨大な海洋哺乳類です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「マッコウクジラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%83%E3%82%B3%E3%82%A6%E3%82%AF%E3%82%B8%E3%83%A9#%E6%BD%9C%E6%B0%B4%E3%81%A8%E6%B7%B1%E6%B5%B7%E3%81%B8%E3%81%AE%E9%81%A9%E5%BF%9C:~:text=%E3%83%80%E3%82%A4%E3%82%AA%E3%82%A6%E3%82%A4%E3%82%AB%E3%81%AA%E3%81%A9%E3%81%AE%E9%A4%8C%E3%82%92%E7%9B%AE%E7%9A%84%E3%81%A8%E3%81%97%E3%81%9F%E6%B7%B1%E6%B5%B7%E3%81%B8%E3%81%AE%E6%BD%9C%E8%A1%8C%E3%81%AB%E9%AB%98%E5%BA%A6%E3%81%AB%E9%80%B2%E5%8C%96%E9%81%A9%E5%BF%9C%E3%82%92%E9%81%82%E3%81%92%E3%81%9F%E7%A8%AE%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "ani-capybara-largest-rodent",
    "category": "生きもの",
    "prompt": "ネズミやリスの仲間（齧歯類）の中で、\n現生する世界最大の動物は次のうちどれ？",
    "choices": [
      "カピバラ",
      "ヤマアラシ",
      "ビーバー",
      "マーラ"
    ],
    "answer": 0,
    "explanation": "カピバラは南米の川辺などに生息する世界最大の齧歯類で、成獣は体長1メートル以上、体重50キログラムを超えることもあります。",
    "hint": "日本の動物園では冬に露天風呂へ入る姿でも大人気の南米の動物です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「カピバラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%94%E3%83%90%E3%83%A9#%E5%BD%A2%E6%85%8B:~:text=%E4%BD%93%E9%87%8D%E3%82%AA%E3%82%B935%20%2D%2064%E3%82%AD%E3%83%AD%E3%82%B0%E3%83%A9%E3%83%A0%E3%80%81%E3%83%A1%E3%82%B937%2D%2066%E3%82%AD%E3%83%AD%E3%82%B0%E3%83%A9%E3%83%A0%E3%81%A8%E7%8F%BE%E7%94%9F%E3%81%AE%E9%BD%A7%E6%AD%AF%E9%A1%9E%E3%81%A7%E3%82%82%E6%9C%80%E5%A4%A7"
    }
  },
  {
    "id": "ani-cow-four-stomachs",
    "category": "生きもの",
    "prompt": "ウシが硬い草を効率よく消化するために持っている胃は、\nいくつに分かれている？",
    "choices": [
      "2つ",
      "3つ",
      "4つ",
      "6つ"
    ],
    "answer": 2,
    "explanation": "ウシなどの反芻動物は第1胃から第4胃まで4つの部屋を持ちます。第1胃の微生物の力を借りて草を分解し、口に戻して噛み直す反芻を行います。",
    "hint": "焼肉の部位として知られるミノ、ハチノス、センマイ、ギアラの数と同じです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ウシ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%82%B7#%E7%94%9F%E6%85%8B%E3%83%BB%E5%BD%A2%E8%B3%AA:~:text=%E5%8F%8D%E8%8A%BB%E5%8B%95%E7%89%A9%E3%81%AE%E8%83%83%E3%82%92%E3%80%8C%E5%8F%8D%E8%8A%BB%E8%83%83%EF%BC%88%E3%81%AF%E3%82%93%E3%81%99%E3%81%86%E3%81%84%EF%BC%89%E3%80%8D%E3%81%A8%E3%81%84%E3%81%84"
    }
  },
  {
    "id": "ani-musasabi-gliding",
    "category": "生きもの",
    "prompt": "ムササビやモモンガが木から木へ空中を移動するとき、\nどのような仕組みで飛んでいる？",
    "choices": [
      "前足を翼のように羽ばたかせる",
      "尻尾をプロペラのように回す",
      "体内に空気をためて浮かぶ",
      "飛膜を広げて滑空する"
    ],
    "answer": 3,
    "explanation": "ムササビはコウモリのように羽ばたいて飛ぶことはできず、手足の間にある「飛膜」をマントのように広げて高い木から低い木へと滑空します。",
    "hint": "自力で上昇することはできず、パラグライダーのように風を受けます。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ムササビ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A0%E3%82%B5%E3%82%B5%E3%83%93#%E5%BD%A2%E6%85%8B:~:text=%E9%A3%9B%E8%86%9C%E3%82%92%E5%BA%83%E3%81%92%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7%E3%82%B0%E3%83%A9%E3%82%A4%E3%83%80%E3%83%BC%E3%81%AE%E3%82%88%E3%81%86%E3%81%AB%E6%BB%91%E7%A9%BA%E3%81%A7%E3%81%8D"
    }
  },
  {
    "id": "ani-hummingbird-backward-flight",
    "category": "生きもの",
    "prompt": "ハチドリが花の蜜を吸うときなどに行う、\n他のほとんどの鳥にはできない特殊な飛び方は？",
    "choices": [
      "後ろ向きに飛ぶ",
      "翼を畳んで垂直に急上昇する",
      "片翼だけで旋回する",
      "水面を羽ばたかずに滑走する"
    ],
    "answer": 0,
    "explanation": "ハチドリは肩関節の柔軟な構造により翼を8の字に高速で羽ばたかせることができ、空中静止（ホバリング）だけでなく後ろ向きにも飛行できます。",
    "hint": "花の奥からくちばしをすっと引き抜くときに役立つ飛行方法です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ハチドリ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%81%E3%83%89%E3%83%AA#%E9%A3%9F%E6%80%A7:~:text=%E3%83%9B%E3%83%90%E3%83%AA%E3%83%B3%E3%82%B0%E3%81%A7%E7%A9%BA%E4%B8%AD%E3%81%A7%E9%9D%99%E6%AD%A2%E3%81%97%E3%81%AA%E3%81%8C%E3%82%89"
    }
  },
  {
    "id": "ani-owl-silent-feathers",
    "category": "生きもの",
    "prompt": "フクロウが獲物に気づかれずに、ほとんど羽音を立てず\n飛ぶことができる主な理由は？",
    "choices": [
      "ほとんど羽ばたかず滑空しかしないから",
      "羽の縁がギザギザになっているから",
      "羽の表面が厚い油で覆われているから",
      "翼の骨がすべて軟骨でできているから"
    ],
    "answer": 1,
    "explanation": "フクロウの風切羽の前縁はクシのようにギザギザになっており、空気の渦を細かく分散させることで飛行時の風切り音を大幅に抑えています。",
    "hint": "風切羽の端に並んだノコギリ歯やクシのような構造が空気の乱れを消します。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「フクロウ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%AF%E3%83%AD%E3%82%A6#%E7%94%9F%E6%85%8B:~:text=%E9%A6%96%E3%82%92%E5%9B%9E%E3%81%97%E3%81%AA%E3%81%8C%E3%82%89%E5%B0%8F%E5%8B%95%E7%89%A9%E3%81%AE%E7%AB%8B%E3%81%A6%E3%82%8B%E7%89%A9%E9%9F%B3%E3%82%92%E5%AF%9F%E7%9F%A5%E3%81%97%E7%8D%B2%E7%89%A9%E3%82%92%E8%A6%8B%E3%81%A4%E3%81%91%E3%82%8B%E3%81%A8%E7%BE%BD%E9%9F%B3%E3%82%92%E7%AB%8B%E3%81%A6%E3%81%9A%E3%81%AB"
    }
  },
  {
    "id": "ani-cuckoo-brood-parasitism",
    "category": "生きもの",
    "prompt": "カッコウが自分で巣を作らず、他の鳥の巣に卵を産んで\n育てさせる生態を生物学で何という？",
    "choices": [
      "換羽",
      "冬眠",
      "擬態",
      "托卵"
    ],
    "answer": 3,
    "explanation": "托卵は、オオヨシキリやモズなどの巣に卵を産み込み、仮親にヒナを育てさせる繁殖戦略です。カッコウのヒナは他の卵を巣から落とす習性を持ちます。",
    "hint": "他の鳥に「卵を託す」という意味の漢字二文字の言葉です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「カッコウ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%83%E3%82%B3%E3%82%A6#%E6%89%98%E5%8D%B5:~:text=%E6%89%98%E5%8D%B5%E3%81%AE%E3%82%BF%E3%82%A4%E3%83%9F%E3%83%B3%E3%82%B0%E3%81%8C%E9%81%85%E3%81%84%E3%81%A8"
    }
  },
  {
    "id": "ani-peregrine-falcon-dive",
    "category": "生きもの",
    "prompt": "急降下時のスピードが時速300キロメートルを超え、\n世界最速の鳥として知られる猛禽類は？",
    "choices": [
      "ハヤブサ",
      "イヌワシ",
      "コンドル",
      "オオタカ"
    ],
    "answer": 0,
    "explanation": "ハヤブサは上空から獲物を狙って急降下する際、時速300キロメートルを超える速度に達するとされ、鳥類だけでなく全動物中でも最速級のスピードを誇ります。",
    "hint": "日本の新幹線や小惑星探査機の愛称にも使われている鳥です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ハヤブサ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%A4%E3%83%96%E3%82%B5#:~:text=%E6%80%A5%E9%99%8D%E4%B8%8B%E6%99%82%E3%81%AE%E6%9C%80%E9%AB%98%E9%80%9F%E5%BA%A6%E3%81%AF%E6%99%82%E9%80%9F300%E3%82%AD%E3%83%AD%E3%83%A1%E3%83%BC%E3%83%88%E3%83%AB%E4%BB%A5%E4%B8%8A%E3%81%AB%E3%82%82%E9%81%94%E3%81%97"
    }
  },
  {
    "id": "ani-albatross-wingspan",
    "category": "生きもの",
    "prompt": "現生する鳥類の中で、翼を広げた幅（翼開長）が\n最も大きいとされる鳥はどれ？",
    "choices": [
      "ワタリアホウドリ",
      "アンデスコンドル",
      "モモイロペリカン",
      "オジロワシ"
    ],
    "answer": 0,
    "explanation": "ワタリアホウドリは翼を広げると最大3.5メートル近くに達し、現生鳥類最大の翼開長を誇ります。海上の風を利用してほとんど羽ばたかずに長距離を滑空します。",
    "hint": "南半球の海を旅するように滑空する、大型の海鳥です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ワタリアホウドリ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AF%E3%82%BF%E3%83%AA%E3%82%A2%E3%83%9B%E3%82%A6%E3%83%89%E3%83%AA#%E5%BD%A2%E6%85%8B:~:text=%E6%9C%80%E5%A4%A7%E3%81%A7%E7%BF%BC%E9%96%8B%E9%95%B7363cm%E3%81%AE%E5%80%8B%E4%BD%93%E3%81%AE%E8%A8%98%E9%8C%B2%E3%81%8C%E3%81%82%E3%82%8A%E3%80%81%E3%81%93%E3%82%8C%E3%81%AF%E7%BF%BC%E9%96%8B%E9%95%B7%E3%81%A8%E3%81%97%E3%81%A6%E3%81%AF%E9%B3%A5%E9%A1%9E%E6%9C%80%E5%A4%A7%E3%81%AE%E3%82%82%E3%81%AE%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ani-arctic-tern-migration",
    "category": "生きもの",
    "prompt": "北極圏と南極圏の間を毎年往復し、鳥類の中で\n最長距離の渡りを行うことで知られる鳥は？",
    "choices": [
      "オオハクチョウ",
      "カツオドリ",
      "キョクアジサシ",
      "ツバメ"
    ],
    "answer": 2,
    "explanation": "キョクアジサシは北極圏で繁殖し南極圏で越冬するため、年間で数万キロメートルにも及ぶ地球規模の渡りを行います。",
    "hint": "北極と南極の「極」を名前に持つ、カモメの仲間の海鳥です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「キョクアジサシ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AD%E3%83%A7%E3%82%AF%E3%82%A2%E3%82%B8%E3%82%B5%E3%82%B7#%E7%94%9F%E6%85%8B:~:text=%E3%83%8F%E3%82%B7%E3%83%9C%E3%82%BD%E3%83%9F%E3%82%BA%E3%83%8A%E3%82%AE%E3%83%89%E3%83%AA%EF%BC%88%E3%83%9F%E3%82%BA%E3%83%8A%E3%82%AE%E3%83%89%E3%83%AA%E7%9B%AE%EF%BC%89%E3%81%A8%E3%81%A8%E3%82%82%E3%81%AB%E3%80%81%E6%9C%80%E3%82%82%E9%95%B7%E8%B7%9D%E9%9B%A2%E3%81%AE%E6%B8%A1%E3%82%8A%E3%82%92%E3%81%99%E3%82%8B%E9%B3%A5"
    }
  },
  {
    "id": "ani-kiwi-beak-nostrils",
    "category": "生きもの",
    "prompt": "ニュージーランドの国鳥「キーウィ」の鼻の穴は、\n他の鳥と違ってくちばしのどこにある？",
    "choices": [
      "くちばしの先端",
      "くちばしの裏側",
      "目の真上",
      "喉の付け根"
    ],
    "answer": 0,
    "explanation": "キーウィは鳥類で唯一くちばしの先端に鼻の穴があり、発達した嗅覚を使って土の中のミミズや昆虫を嗅ぎ当てて捕食します。",
    "hint": "細長いくちばしを土に差し込んで、地中のエサのにおいを直接嗅ぎます。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「キーウィ (鳥)」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AD%E3%83%BC%E3%82%A6%E3%82%A3_(%E9%B3%A5)#:~:text=%E9%A4%8C%E3%82%92%E8%A6%8B%E3%81%A4%E3%81%91%E3%82%8B%E9%9A%9B%E3%81%AB%E7%9B%AE%E3%81%A7%E8%A6%8B%E3%82%8B%E3%82%88%E3%82%8A%E3%82%82%E5%85%88%E3%81%AB%E9%95%B7%E3%81%84%E3%81%8F%E3%81%A1%E3%81%B0%E3%81%97%E3%81%AE%E5%85%88%E7%AB%AF%E3%81%AB%E3%81%82%E3%82%8B%E9%BC%BB%E5%AD%94%E3%82%92%E4%BD%BF%E3%81%86"
    }
  },
  {
    "id": "ani-bird-hollow-bones",
    "category": "生きもの",
    "prompt": "空を飛ぶ多くの鳥の骨は、体を軽くするために\n内部がどのような構造になっている？",
    "choices": [
      "全体が柔らかい軟骨になっている",
      "空洞が多く網目状に補強された構造",
      "水分をたっぷり含んだスポンジ構造",
      "中心に重い鉄分が詰まった構造"
    ],
    "answer": 1,
    "explanation": "飛ぶ鳥の骨の多くは「含気骨」と呼ばれ、内部が空洞になっていて細い骨の柱で補強されています。軽さと強度を両立し、飛行に適した体を作っています。",
    "hint": "中が詰まっておらず、空気の入る隙間と補強の柱で軽さと丈夫さを両立します。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「鳥類」",
      "url": "https://ja.wikipedia.org/wiki/%E9%B3%A5%E9%A1%9E#%E9%AA%A8%E6%A0%BC:~:text=%E9%A3%9B%E3%81%B9%E3%81%AA%E3%81%84%E9%B3%A5%E9%A1%9E%E3%82%92%E3%81%AE%E3%81%9E%E3%81%84%E3%81%A6%E3%80%81%E8%82%8B%E9%AA%A8%E3%81%AF%E5%B9%B3%E5%9D%A6%E3%81%AB%E3%81%AA%E3%81%A3%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "ani-crow-walnut-cars",
    "category": "生きもの",
    "prompt": "日本の都市部などで見られるカラスが、\n硬いクルミを割るために行うことで有名な行動は？",
    "choices": [
      "電線に結びつけて風に揺らす",
      "川の水に何日も浸けて柔らかくする",
      "仲間に頼んでくちばしで叩かせる",
      "道路に置いて車にひかせる"
    ],
    "answer": 3,
    "explanation": "ハシボソガラスなどはクルミを車道に落として車に殻を割らせ、赤信号で車が止まった隙に中身を食べるという高度な学習行動を見せます。",
    "hint": "横断歩道や信号のタイミングまで学習して利用することが観察されています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「カラス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%A9%E3%82%B9#%E9%A3%9F%E6%80%A7:~:text=%E9%83%BD%E5%B8%82%E9%83%A8%E3%81%A7%E3%81%AF%E9%A3%9F%E7%89%A9%E3%82%92%E5%BE%97%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AB%E3%82%B4%E3%83%9F%E9%9B%86%E7%A9%8D%E6%89%80%E3%82%92%E8%8D%92%E3%82%89%E3%81%99%E3%81%A8%E3%81%84%E3%81%86%E8%A1%8C%E5%8B%95%E3%82%84"
    }
  },
  {
    "id": "ani-kingfisher-shinkansen",
    "category": "生きもの",
    "prompt": "500系新幹線の先頭形状のヒントになった、\n水面に飛び込む際しぶきが少ない鳥は？",
    "choices": [
      "カモメ",
      "ミサゴ",
      "アオサギ",
      "カワセミ"
    ],
    "answer": 3,
    "explanation": "カワセミの細長いくちばしは水面の抵抗を極限まで減らす形をしています。この形状を応用することで、新幹線がトンネルに入る際の騒音が大きく軽減されました。",
    "hint": "鮮やかな青い背中と長いくちばしを持ち、「清流の宝石」とも呼ばれる小鳥です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「カワセミ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%AF%E3%82%BB%E3%83%9F#%E5%BF%9C%E7%94%A8:~:text=%E6%97%A5%E6%9C%AC%E3%81%A7%E5%88%9D%E3%82%81%E3%81%A6300%E3%8E%9E%2Fh,%E3%81%AB%E3%83%92%E3%83%B3%E3%83%88%E3%82%92%E5%BE%97%E3%81%A6%E8%A8%AD%E8%A8%88%E3%81%95%E3%82%8C%E3%81%9F"
    }
  },
  {
    "id": "ani-peacock-tail-coverts",
    "category": "生きもの",
    "prompt": "クジャクのオスが扇状に広げる目玉模様の飾り羽は、\n正しくは体のどの部分の羽が伸びたもの？",
    "choices": [
      "尾羽（しっぽの羽）",
      "風切羽（翼の羽）",
      "上尾筒（腰付近の羽）",
      "冠羽（頭の羽）"
    ],
    "answer": 2,
    "explanation": "クジャクの豪華な飾り羽は尾羽ではなく「上尾筒」という腰付近の羽が発達したものです。本物の尾羽はその裏側にあり、飾り羽を後ろから支えています。",
    "hint": "しっぽの羽そのものではなく、その少し上側から生えている羽です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「クジャク」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%82%B8%E3%83%A3%E3%82%AF#%E5%BD%A2%E6%85%8B:~:text=%E8%A4%90%E8%89%B2%E3%82%92%E3%81%97%E3%81%9F%E5%AE%9F%E9%9A%9B%E3%81%AE%E5%B0%BE%E7%BE%BD%E3%81%AF%E3%81%9D%E3%81%AE%E4%B8%8B%E3%81%AB%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "ani-pigeon-crop-milk",
    "category": "生きもの",
    "prompt": "ハトの親鳥がヒナに口移しで与える、食道の一部から\n分泌される栄養豊富な物質を何という？",
    "choices": [
      "ピジョンミルク",
      "ハニーデュー",
      "バードネクター",
      "ロイヤルゼリー"
    ],
    "answer": 0,
    "explanation": "ハトの仲間はオス・メスともに食道の一部である素嚢から、タンパク質や脂質に富んだ「ピジョンミルク（素嚢乳）」を分泌してヒナを育てます。",
    "hint": "ハトを英語で呼んだ言葉と、乳を意味する言葉が組み合わさっています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「素嚢乳」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B4%A0%E5%9A%A2%E4%B9%B3#:~:text=%E8%82%B2%E9%9B%9B%E3%81%AE%E9%9A%9B%E3%81%AB%E5%90%90%E3%81%8D%E6%88%BB%E3%81%97%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E5%AD%90%E3%81%AB%E4%B8%8E%E3%81%88%E3%82%89%E3%82%8C%E3%82%8B%E6%B6%B2%E4%BD%93%E3%81%A7"
    }
  },
  {
    "id": "ani-seahorse-male-birth",
    "category": "生きもの",
    "prompt": "タツノオトシゴの繁殖では、メスの産んだ卵は\nどのようにして育てられる？",
    "choices": [
      "メスが口の中で孵化まで守る",
      "オスが腹部の袋の中で育てて出産する",
      "オスとメスが交代で背中に乗せて運ぶ",
      "海藻の根元に産み付けて放置する"
    ],
    "answer": 1,
    "explanation": "タツノオトシゴはメスがオスの腹部にある「育児嚢」に卵を産み込み、オスが孵化まで保護して稚魚を出産するという魚類でも珍しい繁殖方法をとります。",
    "hint": "人間とは逆で、お父さんのほうが大きなお腹をして子どもを産み出します。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「タツノオトシゴ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BF%E3%83%84%E3%83%8E%E3%82%AA%E3%83%88%E3%82%B7%E3%82%B4#%E7%B9%81%E6%AE%96%E8%A1%8C%E5%8B%95:~:text=%E3%81%93%E3%81%93%E3%81%A7%E3%83%A1%E3%82%B9%E3%81%8C%E7%94%A3%E3%82%93%E3%81%A0%E5%8D%B5%E3%82%92%E7%A8%9A%E9%AD%9A%E3%81%AB%E3%81%AA%E3%82%8B%E3%81%BE%E3%81%A7%E4%BF%9D%E8%AD%B7%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ani-clownfish-sex-change",
    "category": "生きもの",
    "prompt": "クマノミの群れで最も体の大きいメスがいなくなると、\n群れの中ではどのような変化が起きる？",
    "choices": [
      "新しい卵から必ずメスが生まれる",
      "オスだけで繁殖できるようになる",
      "群れが解散して別のイソギンチャクへ移る",
      "一番大きなオスがメスに性転換する"
    ],
    "answer": 3,
    "explanation": "クマノミは雄性先熟の性転換を行う魚です。群れで最も大きい1匹がメスとなり、そのメスがいなくなると次に大きいオスがメスへと変化します。",
    "hint": "群れの中で性別が切り替わる「雄性先熟」という仕組みを持っています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「クマノミ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%9E%E3%83%8E%E3%83%9F#%E7%94%9F%E6%85%8B:~:text=%E9%9B%84%E6%80%A7%E5%85%88%E7%86%9F%E6%80%A7%E3%81%A7%E3%80%81%E5%A4%A7%E3%81%8D%E3%81%8F%E6%88%90%E9%95%B7%E3%81%97%E3%81%9F%E9%9B%84%E3%81%8C%E9%9B%8C%E3%81%AB%E6%80%A7%E8%BB%A2%E6%8F%9B%E3%81%99%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "ani-starfish-regeneration",
    "category": "生きもの",
    "prompt": "ヒトデが敵に襲われるなどして腕を1本失った場合、\n通常その腕はどうなる？",
    "choices": [
      "残りの腕もすべて抜け落ちる",
      "時間をかけて再生する",
      "二度と生えず4本腕のまま生きる",
      "数日以内に必ず死んでしまう"
    ],
    "answer": 1,
    "explanation": "ヒトデは非常に高い再生能力を持っており、腕が1本千切れても数か月ほどかけて元通りに再生します。一部の種では腕1本から体全体が再生することもあります。",
    "hint": "トカゲの尾などと同じように、失われた組織を作り直す強い力があります。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ヒトデ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%92%E3%83%88%E3%83%87#%E5%86%8D%E7%94%9F%E3%81%A8%E5%88%86%E8%A3%82:~:text=%E5%A4%B1%E3%81%A3%E3%81%9F%E8%85%95%E3%81%8C%E5%86%8D%E7%94%9F%E3%81%99%E3%82%8B%E3%81%AE%E3%81%AF%E3%82%82%E3%81%A1%E3%82%8D%E3%82%93"
    }
  },
  {
    "id": "ani-nautilus-living-fossil",
    "category": "生きもの",
    "prompt": "オウムガイが「生きた化石」と呼ばれる理由として、\n最も適切なものはどれ？",
    "choices": [
      "数億年前から姿をほとんど変えていないから",
      "殻が本物の岩石と同じ鉱物でできているから",
      "1匹の寿命が数百年以上あるから",
      "化石の発掘現場の近くでしか見つからないから"
    ],
    "answer": 0,
    "explanation": "オウムガイの仲間は古生代から現代まで数億年にわたり、大きな形態変化をせずに生き残ってきた頭足類であるため「生きた化石」と呼ばれます。",
    "hint": "恐竜が登場するよりもずっと大昔から、ほぼ同じ姿で海を泳ぎ続けています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「オウムガイ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%82%A6%E3%83%A0%E3%82%AC%E3%82%A4#%E6%A6%82%E8%A6%81:~:text=%E4%BF%8A%E6%95%8F%E3%81%AB%E7%A7%BB%E5%8B%95%E3%81%A7%E3%81%8D%E3%81%AA%E3%81%84%E3%81%AE%E3%81%A7%E3%80%81%E3%82%A4%E3%82%AB%E3%82%84%E3%82%BF%E3%82%B3%E3%81%AE%E3%82%88%E3%81%86%E3%81%AB%E7%94%9F%E3%81%8D%E3%81%9F%E9%AD%9A%E4%BB%8B%E9%A1%9E%E3%82%92%E6%8D%95%E3%81%BE%E3%81%88%E3%81%A6%E9%A3%9F%E3%81%B9%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8C%E3%81%A7%E3%81%8D%E3%81%AA%E3%81%84%E3%80%82"
    }
  },
  {
    "id": "ani-electric-eel-voltage",
    "category": "生きもの",
    "prompt": "南米の淡水に生息するデンキウナギが獲物をしびれさせる際、\n発生する最大電圧はおよそ何ボルト？",
    "choices": [
      "約10〜20ボルト",
      "約100ボルト",
      "約600〜800ボルト",
      "約1万ボルト"
    ],
    "answer": 2,
    "explanation": "デンキウナギは筋肉が変化した発電器官を持ち、最大で600〜800ボルト（近縁種では約860ボルト）もの高電圧を発生させて獲物を捕らえたり敵を撃退したりします。",
    "hint": "日本の家庭用コンセント（100ボルト）の数倍にあたる高電圧です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「デンキウナギ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%83%B3%E3%82%AD%E3%82%A6%E3%83%8A%E3%82%AE#%E9%9B%BB%E6%B0%97%E7%99%BA%E7%94%9F%E3%81%AE%E4%BB%95%E7%B5%84%E3%81%BF:~:text=%E3%83%87%E3%83%B3%E3%82%AD%E3%82%A6%E3%83%8A%E3%82%AE%E3%81%AF%E4%B8%BB%E5%99%A8%E5%AE%98%E3%81%AB1,6000%E5%80%8B%E3%81%BB%E3%81%A9%E7%9B%B4%E5%88%97%E3%81%AB%E9%85%8D%E5%88%97%E3%81%95%E3%81%9B"
    }
  },
  {
    "id": "ani-pufferfish-diet-toxin",
    "category": "生きもの",
    "prompt": "フグの体内にある猛毒「テトロドトキシン」は、\nもともとどのようにしてフグの体にたまる？",
    "choices": [
      "フグの肝臓が海水の塩分から合成する",
      "親フグから卵を通じて遺伝的に作られる",
      "毒を持つ生きものを食べて取り込む",
      "深海で浴びる紫外線によって発生する"
    ],
    "answer": 2,
    "explanation": "フグは体内で毒を合成しているのではなく、海洋細菌が作った毒を食物連鎖を通じてエサから取り込み、肝臓や卵巣などに蓄積しています。",
    "hint": "毒のないエサだけを与えて養殖すると、無毒のフグに育つことが知られています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「フグ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%B0#%E4%BD%93%E5%BD%A2%E7%9A%84%E7%89%B9%E5%BE%B4:~:text=%E9%A3%9F%E7%89%A9%E9%80%A3%E9%8E%96%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E3%83%95%E3%82%B0%E3%81%AE%E4%BD%93%E5%86%85%E3%81%AB%E8%93%84%E7%A9%8D%E3%81%95%E3%82%8C%E3%82%8B%E3%81%A8%E3%81%BF%E3%82%8B%E5%A4%96%E5%9B%A0%E8%AA%AC%E3%81%8C%E6%9C%89%E5%8A%9B%E3%81%A8%E3%81%AA%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "ani-squid-ten-arms",
    "category": "生きもの",
    "prompt": "イカの足（腕）の数は、\nタコの8本に対して合計で何本ある？",
    "choices": [
      "6本",
      "10本",
      "12本",
      "16本"
    ],
    "answer": 1,
    "explanation": "イカは8本の腕と、獲物を素早く捕らえるために長く伸びる2本の「触腕」を合わせた合計10本を持っています。",
    "hint": "タコと同じ8本に加えて、獲物を捕らえるための長い2本があります。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「イカ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%82%AB#%E5%BD%A2%E6%85%8B:~:text=10%E6%9C%AC%E3%81%AE%E8%85%95%E3%81%AF%E7%AD%8B%E8%82%89%E8%B3%AA%E3%81%A7%E3%81%97%E3%81%AA%E3%82%84%E3%81%8B%E3%81%AB%E4%BC%B8%E7%B8%AE%E3%81%97%E3%80%81%E8%85%95%E3%81%AE%E5%86%85%E5%81%B4%E3%81%AB%E3%81%AF%E3%82%AD%E3%83%81%E3%83%B3%E8%B3%AA%E3%81%AE%E5%90%B8%E7%9B%A4%20(%E5%8B%95%E7%89%A9%E5%AD%A6)"
    }
  },
  {
    "id": "ani-jellyfish-water-body",
    "category": "生きもの",
    "prompt": "海を漂うクラゲの体のうち、\n水分が占めている割合はおよそどれくらい？",
    "choices": [
      "約30%",
      "約50%",
      "約70%",
      "約95%以上"
    ],
    "answer": 3,
    "explanation": "クラゲの体の約95%以上は水分でできており、脳や心臓も持ちません。残りの数パーセントがコラーゲンなどのタンパク質やミネラルで構成されています。",
    "hint": "砂浜に打ち上げられて乾くと、ほとんど跡形もなく小さくなってしまうほどです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「クラゲ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%A9%E3%82%B2#:~:text=%E5%88%BA%E8%83%9E%E5%8B%95%E7%89%A9%E9%96%80%E3%81%AB%E5%B1%9E%E3%81%99%E3%82%8B%E5%8B%95%E7%89%A9%E3%81%AE%E3%81%86%E3%81%A1"
    }
  },
  {
    "id": "ani-immortal-jellyfish",
    "category": "生きもの",
    "prompt": "成熟したあとに再び若いポリプの状態へ若返ることができ、\n「不老不死のクラゲ」とも呼ばれる生きものは？",
    "choices": [
      "ミズクラゲ",
      "カツオノエボシ",
      "ベニクラゲ",
      "エチゼンクラゲ"
    ],
    "answer": 2,
    "explanation": "ベニクラゲは傷ついたり老化したりすると、細胞を分化転換させて再びポリプの状態へ戻り、何度も生活史をやり直すことができる極めて珍しい生物です。",
    "hint": "傘の中心にある消化器が鮮やかな赤色に見えることから名付けられた小型クラゲです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ベニクラゲ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%99%E3%83%8B%E3%82%AF%E3%83%A9%E3%82%B2#:~:text=%E3%80%8C%E4%B8%8D%E8%80%81%E4%B8%8D%E6%AD%BB%E3%81%AE%E3%82%AF%E3%83%A9%E3%82%B2%E3%80%8D%E3%81%A8%E3%81%97%E3%81%A6%E7%9F%A5%E3%82%89%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ani-tuna-ram-ventilation",
    "category": "生きもの",
    "prompt": "マグロが生涯ほとんど休まずに泳ぎ続けなければならない\n主な理由は次のうちどれ？",
    "choices": [
      "止まると体が冷えて凍ってしまうから",
      "泳がないと心臓が止まってしまうから",
      "筋肉が硬直して動かなくなるから",
      "泳いで口から水を流さないと呼吸できないから"
    ],
    "answer": 3,
    "explanation": "マグロはエラ蓋を動かして水を送る力が弱いため、口を開けて泳ぎ続けることで新鮮な海水をエラに通す「ラム換水」によって呼吸しています。",
    "hint": "止まってしまうとエラに酸素を含んだ水が送られず、窒息してしまいます。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「マグロ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%82%B0%E3%83%AD#%E7%94%9F%E6%85%8B:~:text=%E6%B5%B7%E4%B8%AD%E3%81%A7%E3%81%AF%E5%8F%A3%E3%81%A8%E9%B0%93%E8%93%8B%E3%82%92%E9%96%8B%E3%81%91%E3%81%A6%E9%81%8A%E6%B3%B3%E3%81%97%E3%80%81%E3%81%93%E3%81%93%E3%82%92%E9%80%9A%E3%82%8A%E6%8A%9C%E3%81%91%E3%82%8B%E6%B5%B7%E6%B0%B4%E3%81%A7%E5%91%BC%E5%90%B8%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ani-flounder-larva-eyes",
    "category": "生きもの",
    "prompt": "成長すると体の片側に目が集まるヒラメやカレイですが、\n生まれたばかりの稚魚の目はどこにある？",
    "choices": [
      "生まれたときから片側に2つ並んでいる",
      "成長するまで目が存在しない",
      "体の左右に1つずつある",
      "頭のてっぺんに1つだけある"
    ],
    "answer": 2,
    "explanation": "ヒラメやカレイの稚魚は普通の魚と同じく左右対称の姿で生まれますが、成長に伴って片方の目が頭を越えて移動し、海底での生活に適した姿になります。",
    "hint": "最初はタイやアジなど他の一般的な魚と同じ顔つきで泳いでいます。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ヒラメ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%92%E3%83%A9%E3%83%A1#%E7%89%B9%E5%BE%B4:~:text=%E4%BB%96%E3%81%AE%E3%82%AB%E3%83%AC%E3%82%A4%E7%9B%AE%E3%81%AE%E9%AD%9A%E3%81%A8%E5%90%8C%E3%81%98%E3%82%88%E3%81%86%E3%81%AB%E5%B7%A6%E5%8F%B3%E3%81%AB%E6%89%81%E5%B9%B3%E3%81%AA%E4%BD%93%E5%9E%8B%E3%82%92%E3%81%97%E3%81%A6%E3%81%84%E3%81%A6%E3%82%AB%E3%83%AC%E3%82%A4%E3%81%A8%E5%8C%BA%E5%88%A5%E3%81%8C%E4%BB%98%E3%81%8D%E3%81%AB%E3%81%8F%E3%81%84%E3%81%8C"
    }
  },
  {
    "id": "ani-mantis-shrimp-punch",
    "category": "生きもの",
    "prompt": "強力なパンチで硬い貝の殻や水槽のガラスを割ることも\nある甲殻類は、次のうちどれ？",
    "choices": [
      "ヤドカリ",
      "タラバガニ",
      "シャコ",
      "オキアミ"
    ],
    "answer": 2,
    "explanation": "モンハナシャコなどのシャコの仲間は、バネのように蓄えた力で捕脚を高速に打ち出し、衝撃波も生じさせて貝殻を砕きます。",
    "hint": "寿司ネタとしても知られる、エビに似た細長い甲殻類です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「シャコ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%A3%E3%82%B3#%E7%94%9F%E6%85%8B:~:text=%E7%A1%AC%E3%81%84%E6%AE%BB%E3%81%AB%E5%8C%85%E3%81%BE%E3%82%8C%E3%81%9F%E4%BB%96%E3%81%AE%E7%94%B2%E6%AE%BB%E9%A1%9E%E3%81%A8%E8%B2%9D%E9%A1%9E%E3%82%92%E6%8D%95%E9%A3%9F%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%82%82%E3%81%A7%E3%81%8D%E3%82%8B%E4%B8%80%E6%96%B9"
    }
  },
  {
    "id": "ani-anglerfish-dorsal-fin",
    "category": "生きもの",
    "prompt": "深海魚チョウチンアンコウの頭から伸びる「提灯」のような\n突起は、体のどの部分が変化したもの？",
    "choices": [
      "背びれ",
      "ひげ",
      "胸びれ",
      "上あごの歯"
    ],
    "answer": 0,
    "explanation": "チョウチンアンコウの誘引突起（イリシウム）は背びれの第1棘が伸びて変化したものです。先端には発光バクテリアが共生し、暗い深海で獲物を誘います。",
    "hint": "魚の背中側についているひれの一番前のトゲが長く進化しました。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「チョウチンアンコウ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%83%A7%E3%82%A6%E3%83%81%E3%83%B3%E3%82%A2%E3%83%B3%E3%82%B3%E3%82%A6#:~:text=%E9%A4%8C%E3%82%92%E8%AA%98%E3%81%86%E3%81%9F%E3%82%81%E3%81%AB%E7%94%A8%E3%81%84%E3%82%89%E3%82%8C%E3%82%8B%E9%A0%AD%E9%83%A8%E3%81%AE%E8%AA%98%E5%BC%95%E7%AA%81%E8%B5%B7%EF%BC%88%E3%82%A4%E3%83%AA%E3%82%B7%E3%82%A6%E3%83%A0%EF%BC%89%E3%82%92%E7%89%B9%E5%BE%B4%E3%81%A8%E3%81%97"
    }
  },
  {
    "id": "ani-narwhal-tusk-tooth",
    "category": "生きもの",
    "prompt": "北極海に生息するクジラの仲間「イッカク」の\n頭から伸びた長い角のようなものの正体は何？",
    "choices": [
      "頭蓋骨が突き出たもの",
      "伸びた鼻の軟骨",
      "伸びた歯",
      "硬くなった皮膚のイボ"
    ],
    "answer": 2,
    "explanation": "イッカクの角のように見える螺旋状の突起は、主にオスの左上顎の犬歯が最長2〜3メートルほどに伸びた「牙」で、感覚器官としての役割も持つと考えられています。",
    "hint": "ゾウの牙と同じように、口の中から生える器官が長く発達したものです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「イッカク」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%83%83%E3%82%AB%E3%82%AF#:~:text=nar%EF%BC%88%EF%BC%9D%E3%80%8C%E6%AD%BB%E4%BD%93%E3%80%8D%EF%BC%89%E3%81%A8%20hval%EF%BC%88%EF%BC%9D%E3%80%8C%E3%82%AF%E3%82%B8%E3%83%A9%E3%80%8D%EF%BC%89%E3%81%AE%E7%B5%90%E5%90%88%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E6%A7%8B%E6%88%90%E3%81%95%E3%82%8C%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "ani-crocodile-temp-sex",
    "category": "生きもの",
    "prompt": "ワニや多くのカメの仲間では、生まれてくる子どもの\nオスとメスは何によって決まる？",
    "choices": [
      "親の体格の大きさ",
      "卵が温められる温度",
      "産卵された季節の日照時間",
      "卵の殻の厚さ"
    ],
    "answer": 1,
    "explanation": "ワニ類や多くのカメ類では、染色体ではなく卵の孵化期の温度によって性別が決まる「温度依存性性決定」という仕組みを持っています。",
    "hint": "巣の砂や枯れ葉がどれくらい暖かいか、あるいは涼しいかで決まります。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ワニ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AF%E3%83%8B#%E7%B9%81%E6%AE%96:~:text=%E3%83%AF%E3%83%8B%E3%81%A7%E3%82%82%E8%83%9A%E3%81%AE%E7%99%BA%E7%94%9F%E6%99%82%E3%81%AE%E7%92%B0%E5%A2%83%E6%B8%A9%E5%BA%A6%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E6%80%A7%E5%88%A5%E3%81%8C%E5%88%86%E5%8C%96%E3%81%97"
    }
  },
  {
    "id": "ani-snake-tongue-smell",
    "category": "生きもの",
    "prompt": "ヘビが先の分かれた細い舌をチロチロと出し入れする\n主な目的は次のうちどれ？",
    "choices": [
      "体内の熱を逃がすため",
      "空気中のにおい物質を集めるため",
      "空気の湿度を測るため",
      "小さな虫を舌で絡め取るため"
    ],
    "answer": 1,
    "explanation": "ヘビは舌で空気中のにおい粒子を採取し、口の上部にある「ヤコブソン器官」へ運んで嗅ぎ分けます。舌先が二股に分かれているため、においの方向も探れます。",
    "hint": "獲物の気配を嗅覚で追うために、口の中の感覚器官へ情報を運んでいます。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ヘビ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%98%E3%83%93#%E6%84%9F%E8%A6%9A%E5%99%A8:~:text=%E8%88%8C%E3%81%AB%E3%81%AB%E3%81%8A%E3%81%84%E3%81%AE%E5%88%86%E5%AD%90%E3%82%92%E5%90%B8%E7%9D%80%E3%81%95%E3%81%9B"
    }
  },
  {
    "id": "ani-gecko-van-der-waals",
    "category": "生きもの",
    "prompt": "ヤモリがツルツルのガラス窓や天井を落ちずに\n歩ける主な理由は次のうちどれ？",
    "choices": [
      "指先に小さな吸盤が並んでいるから",
      "足裏から強力な粘液を出すから",
      "足裏の極小の毛による分子間力",
      "鋭い爪でガラスに傷をつけて引っ掛けるから"
    ],
    "answer": 2,
    "explanation": "ヤモリの足裏には数百万本もの微細な毛が生えており、壁面の分子との間に働く「ファンデルワールス力（分子間力）」によって吸盤や粘液なしで張り付きます。",
    "hint": "吸盤や接着剤ではなく、目に見えないほど細い毛と壁の分子が引き合う力です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ヤモリ科」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A4%E3%83%A2%E3%83%AA%E7%A7%91#%E5%BD%A2%E6%85%8B:~:text=%E3%81%9D%E3%82%8C%E3%81%9E%E3%82%8C%E3%81%AE%E8%B6%B3%E3%81%AE%E8%A3%8F%E3%81%AB%E3%81%82%E3%82%8B%E7%B4%84,%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8C%E8%A8%BC%E6%98%8E%E3%81%95%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "ani-komodo-dragon-largest",
    "category": "生きもの",
    "prompt": "インドネシアの限られた島々に生息する、\n現生する世界最大のトカゲはどれ？",
    "choices": [
      "エリマキトカゲ",
      "アメリカドクトカゲ",
      "グリーンイグアナ",
      "コモドオオトカゲ"
    ],
    "answer": 3,
    "explanation": "コモドオオトカゲ（コモドドラゴン）は最大で全長約3メートルに達する世界最大のトカゲです。強い顎や毒腺を持ち、シカやイノシシなどの大型動物も捕食します。",
    "hint": "生息地の島の名前を冠し、「ドラゴン」の別名でも呼ばれる大型トカゲです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「コモドオオトカゲ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%A2%E3%83%89%E3%82%AA%E3%82%AA%E3%83%88%E3%82%AB%E3%82%B2#:~:text=%E7%8F%BE%E7%94%9F%E3%81%AE%E3%83%88%E3%82%AB%E3%82%B2%E3%81%A8%E3%81%97%E3%81%A6%E3%81%AF%E4%B8%96%E7%95%8C%E6%9C%80%E5%A4%A7%E7%B4%9A%E3%81%A7%E3%81%82%E3%82%8A%E3%80%81%E7%B5%B6%E6%BB%85%E3%81%97%E3%81%9F%E6%81%90%E7%AB%9C%E3%81%AB%E5%96%A9%E3%81%88%E3%82%89%E3%82%8C%E3%82%8B%E3%81%93%E3%81%A8%E3%82%82%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "ani-turtle-shell-ribs",
    "category": "生きもの",
    "prompt": "カメの硬い甲羅は、骨格のどの部分が\n変化してできたもの？",
    "choices": [
      "前足と後ろ足の骨",
      "肋骨や背骨",
      "骨ではなく角質のウロコのみ",
      "頭蓋骨と顎の骨"
    ],
    "answer": 1,
    "explanation": "カメの甲羅は肋骨や背骨が広がって皮膚の骨板と融合した骨格の一部です。そのため、アニメのようにカメが甲羅を脱いで外に出ることはできません。",
    "hint": "胸や背中を守る胴体の中心の骨が、鎧のように広がって一体化しました。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「カメ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%A1#%E7%94%B2%E7%BE%85:~:text=%E3%82%AB%E3%83%A1%E3%81%AE%E7%94%B2%E7%BE%85%EF%BC%88%E9%AA%A8%E7%94%B2%E6%9D%BF%EF%BC%89%E3%81%AF%E8%82%8B%E9%AA%A8%E3%82%84%E8%83%8C%E9%AA%A8%E3%81%AE%E3%81%BF%E3%81%8C%E5%A4%89%E5%BD%A2%E3%81%97%E3%81%A6%E3%81%A7%E3%81%8D%E3%81%9F%E3%81%A8%E3%81%99%E3%82%8B%E8%AA%AC%E3%81%A8"
    }
  },
  {
    "id": "ani-axolotl-neoteny",
    "category": "生きもの",
    "prompt": "「ウーパールーパー」の名で知られるメキシコサンショウウオのように、\n幼生の姿のまま成熟して繁殖する現象を何という？",
    "choices": [
      "完全変態",
      "共進化",
      "ネオテニー（幼形成熟）",
      "単為生殖"
    ],
    "answer": 2,
    "explanation": "メキシコサンショウウオは変態せず外エラを持った幼生の姿のまま生殖能力を持つ「ネオテニー（幼形成熟）」の代表例として生物学でも広く知られています。",
    "hint": "「子どもの形のまま大人になる」という意味のカタカナ用語です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「メキシコサンショウウオ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A1%E3%82%AD%E3%82%B7%E3%82%B3%E3%82%B5%E3%83%B3%E3%82%B7%E3%83%A7%E3%82%A6%E3%82%A6%E3%82%AA#%E5%BD%A2%E6%85%8B:~:text=%E9%80%9A%E5%B8%B8%E3%81%AF%E5%B9%BC%E7%94%9F%E3%81%AE%E5%BD%A2%E6%85%8B%E3%82%92%E6%AE%8B%E3%81%97%E3%81%9F%E3%81%BE%E3%81%BE%E6%80%A7%E6%88%90%E7%86%9F%E3%81%99%E3%82%8B%EF%BC%88%E5%B9%BC%E5%BD%A2%E6%88%90%E7%86%9F%E3%80%81%E3%83%8D%E3%82%AA%E3%83%86%E3%83%8B%E3%83%BC%EF%BC%89"
    }
  },
  {
    "id": "ani-lizard-tail-autotomy",
    "category": "生きもの",
    "prompt": "トカゲが天敵に襲われた際、自ら尾を切り離して\n逃げる防御行動を生物学で何という？",
    "choices": [
      "休眠",
      "脱皮",
      "擬死",
      "自切"
    ],
    "answer": 3,
    "explanation": "トカゲの尾の骨には切れやすい構造があり、危険時に自ら切り離す「自切」を行います。切れた尾が動き続けて敵の注意を引く間に本体が逃げ、尾は後日再生します。",
    "hint": "文字通り「自分の体の一部を自ら切り離す」ことを表す二文字の言葉です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「トカゲ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%88%E3%82%AB%E3%82%B2#%E7%94%9F%E6%85%8B:~:text=%E4%B8%80%E9%83%A8%E3%81%AE%E3%83%88%E3%82%AB%E3%82%B2%E3%81%AF%E3%80%81%E5%A4%96%E6%95%B5%E3%81%AB%E8%A5%B2%E3%82%8F%E3%82%8C%E3%81%9F%E3%81%A8%E3%81%8D%E3%81%AB%E8%BA%AB%E3%82%92%E5%AE%88%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AB%E5%B0%BE%E3%82%92%E8%87%AA%E5%88%87%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ani-sea-turtle-salt-tears",
    "category": "生きもの",
    "prompt": "ウミガメが産卵のときなどに目から涙のような\n液体を流す本当の理由は？",
    "choices": [
      "産卵の痛みで涙腺が刺激されるから",
      "卵の殻を湿らせて柔らかくするため",
      "砂浜の乾燥から目を守る油を出しているから",
      "体内の余分な塩分を排出するため"
    ],
    "answer": 3,
    "explanation": "海水とともに多くの塩分を取り込むウミガメには目の後ろに「塩類腺」があり、濃い塩分を含む液体を涙のように排出して体内の塩分濃度を保っています。",
    "hint": "海で生活する中で飲み込んでしまう「しょっぱい成分」を外へ出しています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ウミガメ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%83%9F%E3%82%AC%E3%83%A1#%E3%82%AB%E3%83%A1%E3%81%AE%E6%B6%99%E3%81%A8%E6%B5%B8%E9%80%8F%E5%9C%A7%E8%AA%BF%E7%AF%80:~:text=%E3%81%93%E3%82%8C%E3%81%AB%E3%82%88%E3%82%8A%E4%BD%93%E5%86%85%E3%81%AB%E5%8F%96%E3%82%8A%E8%BE%BC%E3%82%93%E3%81%A0%E4%BD%99%E5%88%86%E3%81%AA%E5%A1%A9%E5%88%86%E3%82%92%E6%BF%BE%E9%81%8E%E3%81%97"
    }
  },
  {
    "id": "ani-poison-dart-frog-skin",
    "category": "生きもの",
    "prompt": "中南米の熱帯雨林に生息するヤドクガエルの強い毒は、\n体のどの部分から分泌される？",
    "choices": [
      "後ろ足の爪",
      "舌の先端",
      "皮膚",
      "牙（歯）"
    ],
    "answer": 2,
    "explanation": "ヤドクガエルはアリやダニなど毒を持つエサから成分を蓄積し、皮膚の毒腺から分泌します。派手な体色は天敵に毒の存在を知らせる「警戒色」の役割を果たします。",
    "hint": "先住民が吹き矢の先にこのカエルの体の表面をこすりつけて使ったことが名の由来です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ヤドクガエル科」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A4%E3%83%89%E3%82%AF%E3%82%AC%E3%82%A8%E3%83%AB%E7%A7%91#%E6%AF%92:~:text=%E3%83%A2%E3%82%A6%E3%83%89%E3%82%AF%E3%83%95%E3%82%AD%E3%83%A4%E3%82%AC%E3%82%A8%E3%83%AB%20Phyllobates%20terribilis"
    }
  },
  {
    "id": "ani-spider-radial-threads",
    "category": "生きもの",
    "prompt": "クモが自分で張った丸い網（円網）の上を移動するとき、\n糸にくっつかない主な工夫の一つは？",
    "choices": [
      "網の上では常に糸から少し浮いて移動する",
      "粘り気のない縦糸の上を歩く",
      "足先に小さな空気の泡をまとっている",
      "移動するたびに網の粘液を拭き取る"
    ],
    "answer": 1,
    "explanation": "クモの円網では、渦巻き状の横糸には獲物を捕らえる粘球がついていますが、放射状の縦糸には粘着性がありません。クモは主に縦糸を選び、足先の爪で巧みに歩きます。",
    "hint": "網に使われる糸はすべてがネバネバしているわけではありません。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「クモ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%A2#%E7%B3%B8%E3%81%AE%E5%88%A9%E7%94%A8:~:text=%E5%B7%A3%E3%81%AE%E5%91%A8%E3%82%8A%E3%81%AE%E8%A1%A8%E9%9D%A2%E3%81%AB%E3%81%BE%E3%81%B0%E3%82%89%E3%81%AB%E6%94%BE%E5%B0%84%E7%8A%B6%E3%81%AE%E7%B3%B8%E3%82%92%E5%BC%B5%E3%82%8A"
    }
  },
  {
    "id": "ani-mosquito-female-blood",
    "category": "生きもの",
    "prompt": "人間などの血を吸うカ（蚊）について、\n生物学的に正しい説明は次のうちどれ？",
    "choices": [
      "縄張りを守るオスだけが血を吸う",
      "オスとメスの両方が毎日血を吸う",
      "産卵を控えたメスだけが血を吸う",
      "水中で育つ幼虫の時期だけ血を吸う"
    ],
    "answer": 2,
    "explanation": "吸血を行うのはメスのみで、卵を発達させるためのタンパク質や鉄分を得るのが目的です。オスは吸血せず、花の蜜や植物の汁などを吸って生活します。",
    "hint": "血に含まれる栄養は、自分の空腹を満たすためではなく卵を作るために必要です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「カ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB#%E9%A4%8C%E3%83%BB%E5%90%B8%E8%A1%80:~:text=%E3%83%A1%E3%82%B9%E3%81%AF%E5%8D%B5%E3%82%92%E7%99%BA%E9%81%94%E3%81%95%E3%81%9B%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AB%E5%BF%85%E8%A6%81%E3%81%AA%E3%80%81%E3%82%BF%E3%83%B3%E3%83%91%E3%82%AF%E8%B3%AA%E3%82%92%E5%BE%97%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AB%E5%90%B8%E8%A1%80%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ani-butterfly-taste-feet",
    "category": "生きもの",
    "prompt": "チョウが卵を産む葉の種類を確かめるため、\n味を感じ取る器官がある体の部分はどこ？",
    "choices": [
      "脚の先",
      "羽の縁",
      "腹部の先端",
      "複眼の表面"
    ],
    "answer": 0,
    "explanation": "チョウの前脚などの先端には化学受容器（味覚器官）があり、葉の上を歩くことで幼虫が食べられる食草かどうかを見分けてから産卵します。",
    "hint": "葉っぱの上にとまってトントンと歩くだけで成分を判別できます。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「チョウ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%83%A7%E3%82%A6#%E7%89%B9%E5%BE%B4:~:text=%E5%B9%BC%E8%99%AB%E3%81%AF%E3%81%BB%E3%81%A8%E3%82%93%E3%81%A9%E3%81%8C%E6%A4%8D%E7%89%A9%E9%A3%9F%E3%81%A7%E3%80%81%E7%A8%AE%E9%A1%9E%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E9%A3%9F%E3%81%B9%E3%82%8B%E6%A4%8D%E7%89%A9%EF%BC%88%E9%A3%9F%E8%8D%89%EF%BC%89%E3%81%8C%E3%81%BB%E3%81%BC%E6%B1%BA%E3%81%BE%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ani-dragonfly-nymph-water",
    "category": "生きもの",
    "prompt": "トンボの幼虫である「ヤゴ」は、\n主にどのような環境で生活している？",
    "choices": [
      "枯れ木の中のトンネル",
      "木の枝に作った繭の中",
      "乾いた砂地の下",
      "池や川などの水中"
    ],
    "answer": 3,
    "explanation": "ヤゴは水中生活に適応した幼虫で、直腸にあるエラで呼吸し、下唇を素早く伸ばして小魚やオタマジャクシを捕食します。羽化の際に陸へ上がります。",
    "hint": "トンボが水面に尻尾をちょんちょんとつけて卵を産む場所を思い出しましょう。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「トンボ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%88%E3%83%B3%E3%83%9C#%E7%89%B9%E5%BE%B4:~:text=%E5%B9%BC%E8%99%AB%E3%81%AF%E8%85%B9%E8%85%94%E4%B8%AD%E3%81%AB%E4%B8%80%E7%A8%AE%E3%81%AE%E3%82%A8%E3%83%A9%E3%82%92%E3%82%82%E3%81%A1"
    }
  },
  {
    "id": "ani-cicada-underground-nymph",
    "category": "生きもの",
    "prompt": "セミの一生のうち、成虫として地上に出る前の幼虫は\n主にどこで何を食べて過ごしている？",
    "choices": [
      "落ち葉の下で小さな虫を食べる",
      "土の中で木の根の樹液を吸う",
      "木の幹の中で木くずを食べる",
      "池の底で水草を食べる"
    ],
    "answer": 1,
    "explanation": "セミの幼虫は孵化すると土の中へ潜り、数年間かけて木の根に口吻を刺して樹液を吸いながら成長します。十分に育つと夏の夜に地上へ出て羽化します。",
    "hint": "成虫と同じようにストロー状の口を持ち、地下で植物から栄養をもらいます。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「セミ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BB%E3%83%9F#%E6%88%90%E8%99%AB:~:text=%E6%88%90%E8%99%AB%E3%82%82%E5%B9%BC%E8%99%AB%E3%81%A8%E5%90%8C%E6%A7%98%E3%80%81%E6%9C%A8%E3%81%AB%E5%8F%A3%E5%90%BB%E3%82%92%E5%88%BA%E3%81%97%E3%81%A6%E6%A8%B9%E6%B6%B2%E3%82%92%E5%90%B8%E3%81%86%E3%80%82"
    }
  },
  {
    "id": "ani-mantis-forelegs",
    "category": "生きもの",
    "prompt": "カマキリが獲物を素早く捕らえるのに使う鋭い「カマ」は、\n体のどの部分が変化したもの？",
    "choices": [
      "大あご",
      "触角",
      "前脚",
      "前翅（前の羽）"
    ],
    "answer": 2,
    "explanation": "カマキリも昆虫なので脚は6本あり、そのうち一番前の2本の前脚が獲物を挟み込むための「捕脚（カマ）」へと発達しました。歩くときは主に残りの4本を使います。",
    "hint": "歩くときに使っている4本の脚と合わせると、昆虫の基本の数である6本になります。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「カマキリ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%9E%E3%82%AD%E3%83%AA#:~:text=%E5%89%8D%E8%84%9A%E3%81%8C%E9%8E%8C%E7%8A%B6%E3%81%AB%E5%A4%89%E5%8C%96%E3%81%97%E3%80%81%E4%BB%96%E3%81%AE%E6%98%86%E8%99%AB%E3%81%AA%E3%81%A9%E3%81%AE%E5%B0%8F%E5%8B%95%E7%89%A9%E3%82%92%E6%8D%95%E9%A3%9F%E3%81%99%E3%82%8B%E8%82%89%E9%A3%9F%E6%80%A7%E3%81%AE%E6%98%86%E8%99%AB%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ani-dung-beetle-milky-way",
    "category": "生きもの",
    "prompt": "フンコロガシが夜の暗闇でフンをまっすぐ転がすとき、\n方角の目印にすることが研究で分かったものは？",
    "choices": [
      "仲間の鳴き声の方向",
      "地面のわずかな傾き",
      "地磁気の向き",
      "天の川の光"
    ],
    "answer": 3,
    "explanation": "スウェーデンのルンド大学などの研究により、フンコロガシは月が出ていない夜でも天の川が放つ帯状の光を頼りに一直線へ進路を保てることが分かりました。",
    "hint": "プラネタリウムを使った実験でも確かめられた、夜空に帯状に広がる星の集まりです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「スカラベ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%82%AB%E3%83%A9%E3%83%99#%E9%A3%9F%E6%80%A7:~:text=%E3%82%B9%E3%82%A6%E3%82%A7%E3%83%BC%E3%83%87%E3%83%B3%E3%83%BB%E3%83%AB%E3%83%B3%E3%83%89%E5%A4%A7%E5%AD%A6%E3%81%AE%E7%A0%94%E7%A9%B6%E8%80%85%E3%81%9F%E3%81%A1%E3%81%AF"
    }
  },
  {
    "id": "ani-earthworm-hermaphrodite",
    "category": "生きもの",
    "prompt": "ミミズの性別に関する正しい特徴は、\n次のうちどれ？",
    "choices": [
      "1匹の女王ミミズだけが卵を産む",
      "夏はオス、冬はメスに毎年入れ替わる",
      "生まれた個体はすべてメスでオスがいない",
      "1匹の体にオスとメスの両方の器官を持つ"
    ],
    "answer": 3,
    "explanation": "ミミズは1個体に精巣と卵巣の両方を備える「雌雄同体」の動物です。ただし自家受精はせず、別の個体と体を密着させて精子を交換し合い繁殖します。",
    "hint": "カタツムリなどと同じ「雌雄同体」という性質を持っています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ミミズ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9F%E3%83%9F%E3%82%BA#%E7%94%9F%E6%AE%96%E3%81%A8%E7%99%BA%E7%94%9F:~:text=%E4%B8%8A%E8%A8%98%E3%81%AE%E3%82%88%E3%81%86%E3%81%AB%E3%80%81%E5%A4%9A%E3%81%8F%E3%81%AE%E3%83%9F%E3%83%9F%E3%82%BA%E9%A1%9E%E3%81%AF%E9%9B%8C%E9%9B%84%E5%90%8C%E4%BD%93%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ani-snail-calcium-concrete",
    "category": "生きもの",
    "prompt": "カタツムリが雨上がりにコンクリート塀に張り付いて\nいることがある、主な理由の一つは？",
    "choices": [
      "コンクリートに卵を産み付けるため",
      "殻を作るためのカルシウムを摂るため",
      "天敵の鳥から見つかりにくくするため",
      "太陽の熱で殻を乾かすため"
    ],
    "answer": 1,
    "explanation": "カタツムリの殻の主成分は炭酸カルシウムです。口の中にあるヤスリ状の「歯舌」でコンクリート表面を削り、殻を成長・修復させるためのカルシウムを補給します。",
    "hint": "セメントの原料である石灰石に豊富に含まれる、殻の材料となる成分が目当てです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「カタツムリ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%82%BF%E3%83%84%E3%83%A0%E3%83%AA#%E9%A4%8C:~:text=%E3%83%96%E3%83%AD%E3%83%83%E3%82%AF%E5%A1%80%E3%82%84%E3%82%B3%E3%83%B3%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%88%E5%A3%81%E3%81%AB%E3%82%AB%E3%82%BF%E3%83%84%E3%83%A0%E3%83%AA%E3%81%8C%E6%B2%A2%E5%B1%B1%E7%8F%BE%E3%82%8C%E3%82%8B%E6%89%80%E3%82%92%E8%A6%8B%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8C%E3%81%82%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "ani-monarch-butterfly-migration",
    "category": "生きもの",
    "prompt": "北アメリカ大陸で数世代をかけ数千キロメートルもの\n長距離移動（渡り）をするチョウはどれ？",
    "choices": [
      "モルフォチョウ",
      "オオカバマダラ",
      "アレクサンドラトリバネアゲハ",
      "オオムラサキ"
    ],
    "answer": 1,
    "explanation": "オオカバマダラは秋にカナダやアメリカ北部からメキシコの越冬地へ南下し、春になると複数世代の命をつなぎながら再び北上する壮大な渡りを行います。",
    "hint": "オレンジと黒の模様を持ち、英名では「モナークバタフライ」と呼ばれます。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「オオカバマダラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%82%AA%E3%82%AB%E3%83%90%E3%83%9E%E3%83%80%E3%83%A9#%E5%88%86%E5%B8%83:~:text=%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E5%A4%A7%E9%99%B8%E3%81%A7%E3%81%AF%E3%80%81%E6%9C%AC%E7%A8%AE%E3%81%AF%E3%82%AB%E3%83%8A%E3%83%80%E5%8D%97%E9%83%A8%E3%81%8B%E3%82%89%E5%8D%97%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E5%8C%97%E9%83%A8%E3%81%BE%E3%81%A7%E5%88%86%E5%B8%83%E3%81%99%E3%82%8B"
    }
  },
  {
    "id": "ani-pillbug-crustacean",
    "category": "生きもの",
    "prompt": "庭や落ち葉の下で見かける「ダンゴムシ」は、\n分類上どの生きものの仲間？",
    "choices": [
      "カブトムシと同じ昆虫類",
      "クモやサソリと同じクモ類",
      "ムカデと同じ多足類",
      "エビやカニと同じ甲殻類"
    ],
    "answer": 3,
    "explanation": "ダンゴムシは昆虫ではなく、エビやカニと同じ甲殻類（ワラジムシ目）の陸生動物です。そのため陸上で暮らしながらも、腹部の裏側にあるエラで呼吸します。",
    "hint": "実は海で暮らすフナムシやダイオウグソクムシにとても近い親戚です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ダンゴムシ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%80%E3%83%B3%E3%82%B4%E3%83%A0%E3%82%B7#:~:text=%E5%88%BA%E6%BF%80%E3%81%AA%E3%81%A9%E3%81%AE%E8%A6%81%E5%9B%A0%E3%81%A7%E5%9B%A3%E5%AD%90%E3%81%AE%E3%82%88%E3%81%86%E3%81%AA%E4%BD%93%E5%8B%A2%E3%81%AB%E3%81%AA%E3%82%8B%E7%90%83%E4%BD%93%E5%8C%96"
    }
  },
  {
    "id": "ani-termite-cockroach-order",
    "category": "生きもの",
    "prompt": "木材を食べる「シロアリ」は名前にアリとつきますが、\n分類上はどの昆虫の仲間？",
    "choices": [
      "ゴキブリ",
      "バッタ",
      "ハチ",
      "カメムシ"
    ],
    "answer": 0,
    "explanation": "シロアリはハチの仲間であるアリとは系統が異なり、現在の分類学ではゴキブリ目に含まれます。腸内の共生微生物の力で木材のセルロースを分解します。",
    "hint": "台所などで嫌われがちな、黒くて平たい身近な昆虫と同じ目に分類されます。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「シロアリ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%AD%E3%82%A2%E3%83%AA#%E7%89%B9%E5%BE%B4:~:text=%E3%82%B7%E3%83%AD%E3%82%A2%E3%83%AA%E3%81%AF%E6%9C%BD%E6%9C%A8%E3%81%AA%E3%81%A9%E3%81%AE%E6%A4%8D%E7%89%A9%E9%81%BA%E4%BD%93,%E3%81%95%E3%81%9B%E3%81%9F%E7%B3%BB%E7%B5%B1%E3%81%AE%E6%98%86%E8%99%AB%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ani-birds-theropod-dinosaurs",
    "category": "生きもの",
    "prompt": "現代の古生物学で、恐竜（獣脚類）から進化した\n直接の子孫と考えられている生きものは？",
    "choices": [
      "コウモリ類",
      "ワニ類",
      "オオトカゲ類",
      "鳥類"
    ],
    "answer": 3,
    "explanation": "羽毛や骨格の共通点など多くの化石証拠から、現在の鳥類はティラノサウルスなどと同じ獣脚類恐竜の一系統から進化した直系の子孫とされています。",
    "hint": "羽毛を持ち二足歩行する、私たちの空や街角でも毎日見かける生きものです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「恐竜」",
      "url": "https://ja.wikipedia.org/wiki/%E6%81%90%E7%AB%9C#%E6%A6%82%E8%A6%81:~:text=%E5%8F%A4%E7%94%9F%E7%89%A9%E5%AD%A6%E8%80%85%E3%81%AF900%E4%BB%A5%E4%B8%8A%E3%81%AE%E7%95%B0%E3%81%AA%E3%82%8B%E5%B1%9E%E3%81%A81%2C000%E4%BB%A5%E4%B8%8A%E3%81%AE%E7%95%B0%E3%81%AA%E3%82%8B%E7%A8%AE%E3%81%AE%E9%9D%9E%E9%B3%A5%E9%A1%9E%E5%9E%8B%E6%81%90%E7%AB%9C%E3%82%92%E7%89%B9%E5%AE%9A%E3%81%97%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "ani-pterosaur-not-dinosaur",
    "category": "生きもの",
    "prompt": "ジュラ紀から白亜紀にかけて栄えた生物のうち、\n分類上「恐竜」に含まれないものはどれ？",
    "choices": [
      "プテラノドン",
      "ブラキオサウルス",
      "ティラノサウルス",
      "ステゴサウルス"
    ],
    "answer": 0,
    "explanation": "プテラノドンなどの翼竜は恐竜と同じ中生代に栄えた近縁の爬虫類ですが、骨盤の構造や系統が異なり、厳密な分類学上は恐竜には含まれません。",
    "hint": "陸上ではなく空を飛んでいた「翼竜」の仲間は、恐竜とは別グループです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「翼竜」",
      "url": "https://ja.wikipedia.org/wiki/%E7%BF%BC%E7%AB%9C#%E9%A3%9B%E8%A1%8C%E3%81%AA%E3%81%A9%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6:~:text=%E7%99%BD%E4%BA%9C%E7%B4%80%E5%BE%8C%E6%9C%9F%E3%81%AB%E3%81%AF%E3%83%97%E3%83%86%E3%83%A9%E3%83%8E%E3%83%89%E3%83%B3,%E5%B1%9E%E3%81%99%E3%82%8B%E3%82%82%E3%81%AE%E3%81%B0%E3%81%8B%E3%82%8A%E3%81%AB%E3%81%AA%E3%81%A3%E3%81%9F"
    }
  },
  {
    "id": "ani-archaeopteryx-fossil",
    "category": "生きもの",
    "prompt": "翼や羽毛を持つ一方で歯や長い尾骨も備え、\n恐竜と鳥類の特徴をあわせ持つ化石生物は？",
    "choices": [
      "アンキロサウルス",
      "始祖鳥",
      "ディメトロドン",
      "プレシオサウルス"
    ],
    "answer": 1,
    "explanation": "始祖鳥（アーケオプテリクス）はジュラ紀後期のドイツの地層から発見され、羽毛や翼といった鳥類の特徴と、歯や骨のある尾など恐竜の特徴を併せ持ちます。",
    "hint": "「最初の鳥」という意味合いの漢字三文字の名で親しまれています。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「始祖鳥」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A7%8B%E7%A5%96%E9%B3%A5#%E6%A6%82%E8%A6%81:~:text=%E7%89%B9%E5%BE%B4%E7%9A%84%E3%81%AA%E7%BE%BD%E6%AF%9B%E3%81%8B%E3%82%89%E4%B8%96%E7%95%8C%E3%81%A7%E5%88%9D%E3%82%81%E3%81%A6%E9%B3%A5%E9%A1%9E%E3%81%A8%EF%BC%88%E3%81%84%E3%82%8F%E3%82%86%E3%82%8B%EF%BC%89%E6%81%90%E7%AB%9C%E3%81%AE%E9%96%A2%E4%BF%82%E3%82%92%E5%BC%B7%E3%81%8F%E7%A4%BA%E5%94%86%E3%81%97%E3%81%9F"
    }
  },
  {
    "id": "ani-dodo-mauritius",
    "category": "生きもの",
    "prompt": "インド洋のモーリシャス島に生息し、人間による乱獲などで\n17世紀に絶滅した飛べない鳥はどれ？",
    "choices": [
      "ドードー",
      "リョコウバト",
      "オオウミガラス",
      "ジャイアントモア"
    ],
    "answer": 0,
    "explanation": "ドードーは天敵のいないモーリシャス島で飛ぶ能力を失ったハト目の大型鳥類でしたが、大航海時代以降の乱獲や外来動物によって17世紀後半に絶滅しました。",
    "hint": "『不思議の国のアリス』にも登場する、丸い体と大きなくちばしの鳥です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ドードー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%89%E3%83%BC%E3%83%89%E3%83%BC#%E6%A6%82%E8%A6%81:~:text=%E4%BE%B5%E5%85%A5%E3%81%97%E3%81%A6%E3%81%8D%E3%81%9F%E4%BA%BA%E9%96%93%E3%81%AB%E3%82%88%E3%82%8B%E4%B9%B1%E7%8D%B2%E3%81%A8%E4%BA%BA%E9%96%93%E3%81%8C%E6%8C%81%E3%81%A1%E8%BE%BC%E3%82%93%E3%81%A0%E5%BE%93%E6%9D%A5%E3%83%A2%E3%83%BC%E3%83%AA%E3%82%B7%E3%83%A3%E3%82%B9%E5%B3%B6%E3%81%AB%E5%AD%98%E5%9C%A8%E3%81%97%E3%81%AA%E3%81%8B%E3%81%A3%E3%81%9F%E3%82%A4%E3%83%8C%E3%82%84%E3%83%96%E3%82%BF"
    }
  },
  {
    "id": "ani-triceratops-three-horns",
    "category": "生きもの",
    "prompt": "白亜紀末期の北アメリカに生息した植物食恐竜\n「トリケラトプス」の頭にある角は何本？",
    "choices": [
      "2本",
      "3本",
      "4本",
      "5本"
    ],
    "answer": 1,
    "explanation": "トリケラトプスはギリシャ語で「3本の角を持つ顔」を意味し、目の上に長い2本、鼻の上に短い1本の計3本の角と、首を守る大きなフリルを備えていました。",
    "hint": "名前の最初の「トリ（tri-）」は、トリオやトライアングルと同じ数字を表します。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「トリケラトプス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%88%E3%83%AA%E3%82%B1%E3%83%A9%E3%83%88%E3%83%97%E3%82%B9#%E6%A6%82%E8%A6%81:~:text=%E9%A0%AD%E9%AA%A8%E3%81%AB%E3%81%AF%E5%A4%A7%E3%81%8D%E3%81%AA%E9%AA%A8%E8%B3%AA%E3%81%AE%E3%83%95%E3%83%AA%E3%83%AB%E3%81%A83%E6%9C%AC%E3%81%AE%E8%A7%92%E3%81%8C%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "ani-coelacanth-1938",
    "category": "生きもの",
    "prompt": "白亜紀末に絶滅したと考えられていたが、1938年に\n南アフリカ沖で生きた姿が見つかった魚は？",
    "choices": [
      "シーラカンス",
      "ガーパイク",
      "チョウザメ",
      "ハイギョ"
    ],
    "answer": 0,
    "explanation": "シーラカンスは約6600万年前に絶滅したとされていましたが、1938年に南アフリカ沖で捕獲され世界を驚かせました。肉質のひれを持つ「生きた化石」です。",
    "hint": "恐竜と同じ時代に絶滅したと思われていた、深海にすむ古代魚です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「シーラカンス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%BC%E3%83%A9%E3%82%AB%E3%83%B3%E3%82%B9#%E6%AD%B4%E5%8F%B2:~:text=%E7%99%BD%E4%BA%9C%E7%B4%80%E6%9C%AB%E3%81%AB%E7%B5%B6%E6%BB%85%E3%81%97%E3%81%9F%E3%82%82%E3%81%AE%E3%81%A8%E8%80%83%E3%81%88%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%81%9F%E5%8F%A4%E4%BB%A3%E9%AD%9A%E3%80%8C%E3%82%B7%E3%83%BC%E3%83%A9%E3%82%AB%E3%83%B3%E3%82%B9%E3%80%8D%E3%81%A8%E7%89%B9%E5%AE%9A%E3%81%97"
    }
  },
  {
    "id": "ani-ammonite-cephalopod",
    "category": "生きもの",
    "prompt": "渦巻き状の殻の化石で知られる絶滅生物「アンモナイト」は、\n現生のどの生きものに近い仲間？",
    "choices": [
      "ヤドカリの仲間",
      "イカやタコの仲間",
      "ウニの仲間",
      "巻貝の仲間"
    ],
    "answer": 1,
    "explanation": "アンモナイトは巻貝ではなく、イカやタコ、オウムガイと同じ「頭足類」に属する海洋生物です。中生代の海で繁栄しましたが、約6600万年前に絶滅しました。",
    "hint": "見た目はカタツムリやサザエに似ていますが、頭から足が生えた軟体動物です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「アンモナイト」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%B3%E3%83%A2%E3%83%8A%E3%82%A4%E3%83%88#:~:text=%E3%81%8B%E3%82%89%E4%B8%AD%E7%94%9F%E4%BB%A3%E7%99%BD%E4%BA%9C%E7%B4%80%E6%9C%AB%E3%81%BE%E3%81%A7%E3%81%AE%E3%81%8A%E3%82%88%E3%81%9D3%E5%84%845000%E4%B8%87%E5%B9%B4%E5%89%8D%E5%BE%8C%E3%81%AE%E9%96%93%E3%82%92"
    }
  },
  {
    "id": "ani-japanese-giant-salamander",
    "category": "生きもの",
    "prompt": "日本の国の特別天然記念物に指定されており、\n世界最大級の両生類として知られる生きものは？",
    "choices": [
      "イシガメ",
      "モリアオガエル",
      "アカハライモリ",
      "オオサンショウウオ"
    ],
    "answer": 3,
    "explanation": "オオサンショウウオは本州西部から九州北部の清流に生息する日本固有種で、全長1.5メートル近くまで成長する世界最大級の両生類です。",
    "hint": "京都の鴨川や岐阜・広島などの川にも生息する、大きな頭と長い尾を持つ生きものです。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「オオサンショウウオ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%82%AA%E3%82%B5%E3%83%B3%E3%82%B7%E3%83%A7%E3%82%A6%E3%82%A6%E3%82%AA#%E4%BA%BA%E9%96%93%E3%81%A8%E3%81%AE%E9%96%A2%E4%BF%82:~:text=1952%E5%B9%B4%E3%81%AB%E7%89%B9%E5%88%A5%E5%A4%A9%E7%84%B6%E8%A8%98%E5%BF%B5%E7%89%A9%E3%81%AB%E6%8C%87%E5%AE%9A%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "ani-japanese-macaque-north",
    "category": "生きもの",
    "prompt": "冬に温泉に入る姿でも世界的に知られる、\nヒト以外で最も北に生息するサルはどれ？",
    "choices": [
      "バーバリーマカク",
      "アカゲザル",
      "ニホンザル",
      "キンシコウ"
    ],
    "answer": 2,
    "explanation": "ニホンザルは本州最北端の下北半島まで生息しており、ヒトを除く霊長類の中で世界最北限の分布記録を持ちます。厚い冬毛と脂肪で厳寒をしのぎます。",
    "hint": "青森県の下北半島まで分布し、英語では「スノーモンキー」とも呼ばれます。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ニホンザル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8B%E3%83%9B%E3%83%B3%E3%82%B6%E3%83%AB#%E4%BA%BA%E9%96%93%E3%81%A8%E3%81%AE%E9%96%A2%E4%BF%82:~:text=1970%E5%B9%B4%E3%81%AB%E4%B8%8B%E5%8C%97%E5%8D%8A%E5%B3%B6%E5%8C%97%E8%A5%BF%E9%83%A8,%E5%A4%A9%E7%84%B6%E8%A8%98%E5%BF%B5%E7%89%A9%E3%81%AB%E6%8C%87%E5%AE%9A%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "ani-japanese-serow-bovid",
    "category": "生きもの",
    "prompt": "日本の国の特別天然記念物「ニホンカモシカ」は\n名前にシカとつきますが、分類上どの動物の仲間？",
    "choices": [
      "イノシシの仲間",
      "ウマの仲間",
      "ウシの仲間",
      "シカの仲間"
    ],
    "answer": 2,
    "explanation": "ニホンカモシカはシカ科ではなくウシ科の動物です。シカのように毎年角が生え替わることはなく、オス・メスともに枝分かれしない角を一生持ち続けます。",
    "hint": "ヤギやヒツジと同じ科に属し、枝分かれしない角が一生抜け替わりません。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ニホンカモシカ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8B%E3%83%9B%E3%83%B3%E3%82%AB%E3%83%A2%E3%82%B7%E3%82%AB#:~:text=%E3%81%BE%E3%81%9F%E3%80%81%E6%9C%AC%E7%A8%AE%E3%82%84%E7%94%9F%E6%81%AF%E5%9C%B0%E3%81%AE%E4%B8%80%E9%83%A8%E3%81%AF%E6%97%A5%E6%9C%AC%E5%9B%BD%E3%81%AE%E5%A4%A9%E7%84%B6%E8%A8%98%E5%BF%B5%E7%89%A9%E3%81%8A%E3%82%88%E3%81%B3%E7%89%B9%E5%88%A5%E5%A4%A9%E7%84%B6%E8%A8%98%E5%BF%B5%E7%89%A9%E3%81%AB%E6%8C%87%E5%AE%9A%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "ani-yanbaru-kuina-okinawa",
    "category": "生きもの",
    "prompt": "沖縄本島北部の森林だけに生息し、1981年に\n新種として発表された飛べない鳥はどれ？",
    "choices": [
      "ヤンバルクイナ",
      "ノグチゲラ",
      "ルリカケス",
      "カンムリワシ"
    ],
    "answer": 0,
    "explanation": "ヤンバルクイナは沖縄本島北部の「やんばる」地域にのみ生息する日本固有種です。翼が小さくほとんど飛べないため、地上を歩いて昆虫やカタツムリなどを食べます。",
    "hint": "赤い脚とくちばしを持ち、沖縄北部の森の呼び名を名前に持つ鳥です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ヤンバルクイナ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A4%E3%83%B3%E3%83%90%E3%83%AB%E3%82%AF%E3%82%A4%E3%83%8A#:~:text=%E6%97%A5%E6%9C%AC%E3%81%AE%E6%B2%96%E7%B8%84%E6%9C%AC%E5%B3%B6%E5%8C%97%E9%83%A8%E3%81%AE%E5%B1%B1%E5%8E%9F%EF%BC%88%E3%82%84%E3%82%93%E3%81%B0%E3%82%8B%EF%BC%89%E5%9C%B0%E5%9F%9F%E3%81%AE%E3%81%BF%E3%81%AB%E7%94%9F%E6%81%AF%E3%81%99%E3%82%8B%E5%9B%BA%E6%9C%89%E7%A8%AE%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "ani-salmon-homing-smell",
    "category": "生きもの",
    "prompt": "サケが海で成長したあと生まれた川へ戻る「母川回帰」で、\n川を見分ける主な手がかりは何？",
    "choices": [
      "水温の高さ",
      "川のにおい",
      "川底の石の色",
      "川の流れの速さ"
    ],
    "answer": 1,
    "explanation": "サケの稚魚は川を下る際にその川特有のにおい（アミノ酸組成など）を記憶します。成魚になって沿岸に戻ると、鋭い嗅覚を頼りに生まれた川を探し当てます。",
    "hint": "稚魚のときに覚えた水中の化学物質を、優れた嗅覚で嗅ぎ分けます。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「サケ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%82%B1#%E7%94%9F%E6%85%8B:~:text=%E9%AB%98%E3%81%84%E6%AF%8D%E5%B7%9D%E5%9B%9E%E5%B8%B0%E6%80%A7%E3%81%AE%E3%81%9F%E3%82%81%E6%B2%B3%E5%B7%9D%E9%96%93%E3%81%AE%E4%BA%A4%E9%9B%91%E3%81%8C%E8%B5%B7%E3%81%8D%E9%9B%A3%E3%81%8F"
    }
  },
  {
    "id": "ani-ptarmigan-winter-white",
    "category": "生きもの",
    "prompt": "日本アルプスなどの高山に生息する特別天然記念物\n「ライチョウ」は、冬になると羽の色がどう変わる？",
    "choices": [
      "一年中まったく変わらない",
      "鮮やかな赤褐色になる",
      "雪に紛れるように白くなる",
      "熱を吸収するため真っ黒になる"
    ],
    "answer": 2,
    "explanation": "ライチョウは季節によって換羽し、夏は岩肌に紛れる茶褐色ですが、冬は尾羽を除き全身が真っ白になって雪原での保護色となります。",
    "hint": "雪に覆われた冬の北アルプスで天敵から見つかりにくくなる色です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「ライチョウ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A9%E3%82%A4%E3%83%81%E3%83%A7%E3%82%A6#:~:text=%E6%97%A5%E6%9C%AC%E3%81%A7%E3%81%AF%E5%9B%BD%E3%81%AE%E7%89%B9%E5%88%A5%E5%A4%A9%E7%84%B6%E8%A8%98%E5%BF%B5%E7%89%A9%E3%81%A7%E7%B5%B6%E6%BB%85%E5%8D%B1%E6%83%A7%E7%A8%AE"
    }
  },
  {
    "id": "ani-stick-insect-mimicry",
    "category": "生きもの",
    "prompt": "ナナフシが敵から身を守るため、体の形や色を\n木の枝そっくりに似せる現象を生物学で何という？",
    "choices": [
      "変態",
      "共生",
      "擬態",
      "帰巣"
    ],
    "answer": 2,
    "explanation": "周囲の環境や他の生物に姿や色を似せて敵の目を欺く現象を「擬態」と呼びます。ナナフシは細長い体で静止し、風に合わせて揺れることで木の枝に成りすまします。",
    "hint": "「姿を似せてごまかす」という意味の漢字二文字の用語です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「擬態」",
      "url": "https://ja.wikipedia.org/wiki/%E6%93%AC%E6%85%8B#:~:text=%E5%8B%95%E3%81%8D%E3%81%AA%E3%81%A9%E3%82%92%E4%BC%BC%E3%81%9B%E3%82%8B%E3%81%93%E3%81%A8%E3%81%AB%E3%82%88%E3%82%8A"
    }
  },
  {
    "id": "ani-coral-cnidarian",
    "category": "生きもの",
    "prompt": "美しいサンゴ礁をつくり出す「サンゴ」は、\n生物学の分類では次のうちどれにあたる？",
    "choices": [
      "動物",
      "鉱物",
      "植物",
      "菌類"
    ],
    "answer": 0,
    "explanation": "サンゴはイソギンチャクやクラゲと同じ「刺胞動物」に属する動物です。サンゴ虫（ポリプ）が石灰質の骨格を積み重ねることで巨大なサンゴ礁が形成されます。",
    "hint": "海底に固定され枝のように伸びますが、実はクラゲやイソギンチャクの仲間です。",
    "art": "octopus",
    "reference": {
      "title": "Wikipedia「サンゴ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%83%B3%E3%82%B4#:~:text=%E3%82%B5%E3%83%B3%E3%82%B4%EF%BC%88%E7%8F%8A%E7%91%9A%EF%BC%89%E3%81%AF%E3%80%81%E5%88%BA%E8%83%9E%E5%8B%95%E7%89%A9%E9%96%80%E3%81%AB%E5%B1%9E%E3%81%99%E3%82%8B%E5%8B%95%E7%89%A9%E3%81%AE%E3%81%86%E3%81%A1%E3%80%81%E5%9B%BA%E3%81%84%E9%AA%A8%E6%A0%BC%E3%82%92%E7%99%BA%E9%81%94%E3%81%95%E3%81%9B%E3%82%8B%E3%82%82%E3%81%AE%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ast-uranus-axial-tilt",
    "category": "天文",
    "prompt": "自転軸が公転面に対して約98度も傾き、\nほぼ横倒しの状態で自転している惑星はどれ？",
    "choices": [
      "海王星",
      "土星",
      "天王星",
      "金星"
    ],
    "answer": 2,
    "explanation": "天王星は自転軸の傾きが約98度あり、公転軌道に対してほぼ横倒しで転がるように回っています。過去に巨大な天体が衝突したことが原因と考えられています。",
    "hint": "土星と海王星の間に位置する青白い氷巨大惑星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「天王星」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%A9%E7%8E%8B%E6%98%9F#%E8%87%AA%E8%BB%A2%E8%BB%B8:~:text=%E5%A4%A9%E7%8E%8B%E6%98%9F%E3%81%8C%E7%8F%BE%E5%9C%A8%E3%81%AE%E3%82%88%E3%81%86%E3%81%AB%E8%87%AA%E8%BB%A2%E8%BB%B8%E3%81%8C%E5%85%AC%E8%BB%A2%E9%9D%A2%E3%81%AB%E5%AF%BE%E3%81%97%E3%81%A6%E6%A8%AA%E5%80%92%E3%81%97%E3%81%AB%E3%81%AA%E3%82%8B%E3%81%AB%E3%81%AF"
    }
  },
  {
    "id": "ast-mars-olympus-mons",
    "category": "天文",
    "prompt": "裾野からの高さが約25キロメートルに達する\n太陽系最大の火山「オリンポス山」がある惑星は？",
    "choices": [
      "火星",
      "金星",
      "水星",
      "木星"
    ],
    "answer": 0,
    "explanation": "オリンポス山は火星にある巨大な盾状火山で、裾野からの高さはエベレストの約3倍に及びます。プレート運動がないため溶岩が同じ場所に積み重なり巨大化しました。",
    "hint": "地球のすぐ外側を公転している惑星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「オリンポス山 (火星)」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%AA%E3%83%B3%E3%83%9D%E3%82%B9%E5%B1%B1_(%E7%81%AB%E6%98%9F)#%E6%A6%82%E8%A6%81:~:text=%E7%81%AB%E6%98%9F%E3%81%AE%E6%A8%99%E9%AB%98%E5%9F%BA%E6%BA%96%E9%9D%A2%E3%81%8B%E3%82%89%E3%81%AE%E9%AB%98%E5%BA%A6%E3%81%AF25%2C000%E3%83%A1%E3%83%BC%E3%83%88%E3%83%AB%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "ast-jupiter-great-red-spot",
    "category": "天文",
    "prompt": "木星の表面に数百年以上も存在し続けている\n巨大な高気圧性の渦を何と呼ぶ？",
    "choices": [
      "大暗斑",
      "大赤斑",
      "大白斑",
      "大黒斑"
    ],
    "answer": 1,
    "explanation": "大赤斑は木星の南半球に見られる地球がすっぽり入るほど巨大な渦で、17世紀頃から観測記録が残っています。周囲には時速数百キロメートルの猛烈な風が吹いています。",
    "hint": "赤褐色の見た目に由来する漢字3文字の名前です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「大赤斑」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%A7%E8%B5%A4%E6%96%91#:~:text=%E3%81%A8%E3%81%AF%E3%80%81%E6%9C%A8%E6%98%9F%E3%81%AB%E5%AD%98%E5%9C%A8%E3%81%99%E3%82%8B%E9%AB%98%E6%B0%97%E5%9C%A7%E6%80%A7%E3%81%AE%E5%B7%A8%E5%A4%A7%E3%81%AA%E6%B8%A6%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ast-pluto-dwarf-planet",
    "category": "天文",
    "prompt": "2006年の国際天文学連合総会で、\n冥王星が新たに分類された天体の区分はどれ？",
    "choices": [
      "小惑星",
      "衛星",
      "周期彗星",
      "準惑星"
    ],
    "answer": 3,
    "explanation": "冥王星は軌道周辺の他の天体を排除できていないため惑星の定義から外れ、新たに設けられた「準惑星」に分類されました。ケレスやエリスも同じ区分に含まれます。",
    "hint": "惑星に「準ずる」という意味を持つ漢字3文字の分類名です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「冥王星」",
      "url": "https://ja.wikipedia.org/wiki/%E5%86%A5%E7%8E%8B%E6%98%9F#%E5%88%86%E9%A1%9E:~:text=%EF%BC%88%E6%BA%96%E6%83%91%E6%98%9F%EF%BC%89%E3%80%8D%E3%81%A8%E3%81%84%E3%81%86%E5%88%86%E9%A1%9E%E3%82%92%E6%96%B0%E3%81%9F%E3%81%AB%E8%A8%AD%E3%81%91%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8C%E6%8E%A1%E6%8A%9E%E3%81%95%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "ast-jupiter-fastest-rotation",
    "category": "天文",
    "prompt": "太陽系の惑星の中で、自転周期が約9時間55分と\n最も速く自転している惑星はどれ？",
    "choices": [
      "水星",
      "木星",
      "土星",
      "火星"
    ],
    "answer": 1,
    "explanation": "木星は巨大なガス惑星でありながら1日が約10時間弱という猛スピードで自転しています。この強い遠心力の影響で、木星は赤道方向がわずかに膨らんだ楕円形をしています。",
    "hint": "大赤斑やガリレオ衛星で知られる太陽系第5惑星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「木星」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9C%A8%E6%98%9F#%E8%87%AA%E8%BB%A2:~:text=%E8%B5%A4%E9%81%93%E6%96%B9%E5%90%91%E3%81%AE%E7%9B%B4%E5%BE%84%E3%81%8C%E8%87%AA%E8%BB%A2%E8%BB%B8%E6%96%B9%E5%90%91,%E3%82%89%E3%82%93%E3%81%A0%E6%A5%95%E5%86%86%E7%90%83%E3%81%AE%E7%8A%B6%E6%85%8B%E3%81%AB%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "ast-saturn-density-water",
    "category": "天文",
    "prompt": "太陽系の惑星の中で平均密度が水より小さく、\n「巨大な海に浮かぶ」とたとえられる惑星は？",
    "choices": [
      "木星",
      "天王星",
      "海王星",
      "土星"
    ],
    "answer": 3,
    "explanation": "土星の平均密度は1立方センチメートルあたり約0.69グラムと水（1.0グラム）を下回ります。主成分が軽い水素やヘリウムのガスであるため太陽系の惑星で最も低密度です。",
    "hint": "太陽から6番目を公転し、タイタンなどの衛星を持つガス惑星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「土星」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9C%9F%E6%98%9F#%E5%86%85%E9%83%A8%E6%A7%8B%E9%80%A0:~:text=%E6%B6%B2%E6%BB%B4%E5%8C%96%E3%81%97%E3%81%9F%E3%83%98%E3%83%AA%E3%82%A6%E3%83%A0%E3%81%8C%E6%B0%B4%E7%B4%A0%E3%81%AE%E5%AF%86%E5%BA%A6%E3%81%8C%E4%BD%8E%E3%81%84%E3%81%A8%E3%81%93%E3%82%8D%E3%82%92%E9%80%9A%E3%82%8B%E9%9A%9B%E3%81%AB%E6%91%A9%E6%93%A6%E3%81%AB%E3%82%88%E3%82%8B%E7%86%B1%E3%81%8C%E7%99%BA%E7%94%9F%E3%81%99%E3%82%8B%E3%81%A8%E3%81%84%E3%81%86%E3%82%82%E3%81%AE%E3%81%A7"
    }
  },
  {
    "id": "ast-asteroid-belt-location",
    "category": "天文",
    "prompt": "数多くの小惑星が集まる「小惑星帯」は、\nどの2つの惑星の軌道の間に広がっている？",
    "choices": [
      "火星と木星",
      "地球と火星",
      "木星と土星",
      "金星と地球"
    ],
    "answer": 0,
    "explanation": "小惑星帯（アステロイドベルト）は火星と木星の軌道の間に広がっています。巨大な木星の重力に妨げられたため、微惑星が1つの惑星にまとまらずに残ったと考えられています。",
    "hint": "岩石惑星の一番外側と、ガス惑星の一番内側の間です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「小惑星帯」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B0%8F%E6%83%91%E6%98%9F%E5%B8%AF#:~:text=%E4%BB%96%E3%81%AE%E5%B0%8F%E6%83%91%E6%98%9F%E9%9B%86%E4%B8%AD%E5%9C%B0%E5%9F%9F%E3%81%AB%E5%AF%BE%E3%81%97%E3%81%A6"
    }
  },
  {
    "id": "ast-ceres-dwarf-planet",
    "category": "天文",
    "prompt": "火星と木星の間の小惑星帯にあり、\n準惑星にも分類されている天体はどれ？",
    "choices": [
      "エリス",
      "マケマケ",
      "ケレス",
      "ハウメア"
    ],
    "answer": 2,
    "explanation": "ケレスは1801年に発見された直径約940キロメートルの天体で、小惑星帯で最大の質量を持ちます。冥王星などと同じく2006年に準惑星に分類されました。",
    "hint": "ローマ神話の豊穣の女神にちなんで名付けられた天体です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ケレス (準惑星)」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B1%E3%83%AC%E3%82%B9_(%E6%BA%96%E6%83%91%E6%98%9F)#%E5%88%86%E9%A1%9E:~:text=%E3%82%B1%E3%83%AC%E3%82%B9%E3%81%AF%E5%B0%8F%E6%83%91%E6%98%9F%E5%B8%AF%E6%9C%80%E5%A4%A7%E3%81%AE%E5%A4%A9%E4%BD%93%E3%81%A7%E3%81%82%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "ast-kuiper-belt",
    "category": "天文",
    "prompt": "海王星の軌道の外側に広がり、冥王星などの\n氷天体が多数分布する円盤状の領域を何と呼ぶ？",
    "choices": [
      "カイパーベルト",
      "アステロイドベルト",
      "バン・アレン帯",
      "オゾン層"
    ],
    "answer": 0,
    "explanation": "カイパーベルト（エッジワース・カイパーベルト）は海王星軌道の外側に広がる領域で、太陽系誕生時の氷や岩石が数多く残されています。短周期彗星の供給源でもあります。",
    "hint": "天文学者の名前に英語で「帯」を意味する語が続きます。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「エッジワース・カイパーベルト」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%83%83%E3%82%B8%E3%83%AF%E3%83%BC%E3%82%B9%E3%83%BB%E3%82%AB%E3%82%A4%E3%83%91%E3%83%BC%E3%83%99%E3%83%AB%E3%83%88#:~:text=%E5%A4%AA%E9%99%BD%E7%B3%BB%E3%81%AE%E6%B5%B7%E7%8E%8B%E6%98%9F%E8%BB%8C%E9%81%93,%E3%81%BE%E3%81%A7%E3%81%AE%E9%BB%84%E9%81%93%E9%9D%A2%E4%BB%98%E8%BF%91%E3%81%AB%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "ast-oort-cloud",
    "category": "天文",
    "prompt": "太陽系を球殻状に取り囲み、長周期彗星の\nふるさとと考えられている仮想的な天体群は？",
    "choices": [
      "マゼラン雲",
      "分子雲",
      "オールトの雲",
      "暗黒星雲"
    ],
    "answer": 2,
    "explanation": "オールトの雲は太陽から数万天文単位の彼方に球状に分布すると考えられている氷天体の集まりです。1950年にオランダの天文学者ヤン・オールトが提唱しました。",
    "hint": "オランダの天文学者の姓に「の雲」が付いた名称です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「オールトの雲」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%BC%E3%83%AB%E3%83%88%E3%81%AE%E9%9B%B2#:~:text=%E5%90%8D%E7%A7%B0%E3%81%AF%E3%82%AA%E3%83%A9%E3%83%B3%E3%83%80%E3%81%AE%E5%A4%A9%E6%96%87%E5%AD%A6%E8%80%85%E3%83%A4%E3%83%B3%E3%83%BB%E3%82%AA%E3%83%BC%E3%83%AB%E3%83%88%E3%81%8C"
    }
  },
  {
    "id": "ast-sun-main-element",
    "category": "天文",
    "prompt": "太陽を構成している元素の中で、\n質量比でも原子数比でも最も多いものはどれ？",
    "choices": [
      "ヘリウム",
      "酸素",
      "炭素",
      "水素"
    ],
    "answer": 3,
    "explanation": "太陽は質量の約7割以上を水素が占め、残りの大部分がヘリウムです。中心部の超高温・超高圧の環境で水素がヘリウムに変わる核融合反応によって膨大なエネルギーを生んでいます。",
    "hint": "宇宙で最も軽く、原子番号1番の元素です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「太陽」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%AA%E9%99%BD#%E4%B8%BB%E7%B3%BB%E5%88%97:~:text=%E5%A4%AA%E9%99%BD%E3%81%AE%E4%B8%AD%E5%BF%83%E6%A0%B8%E3%81%A7%E3%81%AF%E6%B0%B4%E7%B4%A0%E5%8E%9F%E5%AD%904%E5%80%8B%E3%81%8C%E3%83%98%E3%83%AA%E3%82%A6%E3%83%A0%E5%8E%9F%E5%AD%901%E5%80%8B%E3%81%AB%E5%A4%89%E6%8F%9B%E3%81%95%E3%82%8C%E3%82%8B%E7%86%B1%E6%A0%B8%E8%9E%8D%E5%90%88%E3%81%8C%E8%B5%B7%E3%81%8D%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "ast-sunspot-temperature",
    "category": "天文",
    "prompt": "太陽の表面に現れる「黒点」が\n周囲よりも暗く見える主な理由はどれ？",
    "choices": [
      "黒い岩石が浮かんでいるため",
      "周囲より温度が低いため",
      "太陽の影が落ちているため",
      "光を通さない塵が覆うため"
    ],
    "answer": 1,
    "explanation": "黒点では強い磁場によって内部からの熱の対流が妨げられ、約4000度と周囲の光球（約6000度）より低温になります。実際には明るく輝いていますが対比で黒く見えます。",
    "hint": "本当に真っ暗なわけではなく、周囲との「熱さの差」による対比が原因です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「太陽黒点」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%AA%E9%99%BD%E9%BB%92%E7%82%B9#%E9%BB%92%E7%82%B9%E7%99%BA%E7%94%9F:~:text=%E5%BC%B7%E3%81%84%E7%A3%81%E5%8A%9B%E7%B7%9A%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E3%83%97%E3%83%A9%E3%82%BA%E3%83%9E%E3%82%AC%E3%82%B9%E3%81%AE%E5%AF%BE%E6%B5%81%E3%81%8C%E5%A6%A8%E3%81%92%E3%82%89%E3%82%8C%E3%82%8B%E3%81%9F%E3%82%81"
    }
  },
  {
    "id": "ast-solar-corona",
    "category": "天文",
    "prompt": "太陽の大気の最も外側に広がり、\n100万度以上の超高温に達する層を何と呼ぶ？",
    "choices": [
      "コロナ",
      "光球",
      "彩層",
      "対流層"
    ],
    "answer": 0,
    "explanation": "コロナは太陽の彩層のさらに外側に広がる希薄なプラズマの大気で、温度は100万度を超えます。通常は太陽のまぶしさに隠れていますが、皆既日食のときに真珠色に輝いて見えます。",
    "hint": "ラテン語で「王冠」を意味するカタカナ3文字の言葉です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「コロナ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%AD%E3%83%8A#:~:text=%E5%A4%AA%E9%99%BD%E3%81%AE%E5%A4%96%E5%B1%A4%E5%A4%A7%E6%B0%97%E3%81%AE%E6%9C%80%E3%82%82%E5%A4%96%E5%81%B4%E3%81%AB%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "ast-mercury-no-atmosphere",
    "category": "天文",
    "prompt": "水星の昼と夜の表面温度差が約600度にも達し、\n無数のクレーターが残っている主な理由は？",
    "choices": [
      "海が凍りついているため",
      "自転が極端に速いため",
      "大気がほとんどないため",
      "強い磁場がないため"
    ],
    "answer": 2,
    "explanation": "水星は重力が小さく太陽に近いため、大気をほとんど保持できません。熱を運ぶ空気がないため昼は約430度、夜は約マイナス170度と寒暖差が極端に大きくなります。",
    "hint": "地球のように熱を保ったり隕石を燃やし尽くしたりする「空気の層」に注目しましょう。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「水星」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B0%B4%E6%98%9F#%E6%A6%82%E8%A6%81:~:text=%E6%B0%B4%E6%98%9F%E3%81%AE%E8%A1%A8%E9%9D%A2%E3%81%AB%E3%81%AF%E5%A4%9A%E6%95%B0%E3%81%AE%E3%82%AF%E3%83%AC%E3%83%BC%E3%82%BF%E3%83%BC%E3%81%8C%E6%9C%89%E3%82%8A"
    }
  },
  {
    "id": "ast-venus-hottest-planet",
    "category": "天文",
    "prompt": "太陽系の惑星の中で、平均表面温度が約460度と\n最も高温になっている惑星はどれ？",
    "choices": [
      "水星",
      "金星",
      "火星",
      "地球"
    ],
    "answer": 1,
    "explanation": "金星は水星より太陽から遠いものの、大気の約96パーセントを占める二酸化炭素が強烈な温室効果を生み出しています。そのため昼夜を問わず鉛が溶けるほどの高温が保たれます。",
    "hint": "分厚い二酸化炭素の雲に覆われ、「宵の明星」とも呼ばれる惑星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「金星」",
      "url": "https://ja.wikipedia.org/wiki/%E9%87%91%E6%98%9F#%E5%9C%B0%E7%90%83%E5%A4%A7%E6%B0%97%E3%81%A8%E3%81%AE%E6%AF%94%E8%BC%83:~:text=%E6%B8%A9%E5%AE%A4%E5%8A%B9%E6%9E%9C%E3%82%92%E6%8C%81%E3%81%A4%E6%B0%B4%E8%92%B8%E6%B0%97%E3%81%8C%E6%94%BE%E5%87%BA,%E8%87%B3%E3%81%A3%E3%81%9F%E3%81%A8%E8%80%83%E3%81%88%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ast-comet-tail-direction",
    "category": "天文",
    "prompt": "太陽に近づいた彗星が引く「尾」は、\n基本的にどちらの向きに伸びる？",
    "choices": [
      "常に進行方向の後ろ側",
      "常に進行方向の前側",
      "太陽に向かう向き",
      "太陽とは反対の向き"
    ],
    "answer": 3,
    "explanation": "彗星の核から噴き出したガスや塵は、太陽から吹き出す粒子や光の圧力によって吹き飛ばされます。そのため彗星がどちらへ進んでいても、尾は常に太陽の反対側へ伸びます。",
    "hint": "太陽から外向きに吹く流れや光の圧力に押し流される様子を想像してみましょう。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「彗星」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BD%97%E6%98%9F#:~:text=%E3%82%A4%E3%82%AA%E3%83%B3%E3%81%AE%E5%B0%BE%EF%BC%88%E3%83%86%E3%82%A4%E3%83%AB%EF%BC%89%E3%82%92%E7%94%9F%E3%81%98%E3%82%8B%E3%82%82%E3%81%AE%E3%82%92%E6%8C%87%E3%81%99%E3%80%82"
    }
  },
  {
    "id": "ast-ganymede-largest-moon",
    "category": "天文",
    "prompt": "太陽系で最大の衛星であり、水星よりも\n大きな直径を持つ木星の衛星はどれ？",
    "choices": [
      "タイタン",
      "カリスト",
      "ガニメデ",
      "エウロパ"
    ],
    "answer": 2,
    "explanation": "ガニメデの直径は約5268キロメートルで、惑星である水星（約4879キロメートル）を上回ります。太陽系の衛星の中で唯一、独自の固有磁場を持つことでも知られています。",
    "hint": "ギリシャ神話に登場する美少年の名が付いた、ガリレオ衛星の一つです。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ガニメデ (衛星)」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AC%E3%83%8B%E3%83%A1%E3%83%87_(%E8%A1%9B%E6%98%9F)#:~:text=%E7%9B%B4%E5%BE%84%E3%81%AF%205%2C268%20km%20%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "ast-titan-thick-atmosphere",
    "category": "天文",
    "prompt": "窒素を主成分とする厚い大気を持ち、表面に\n液体メタンの湖が存在する土星の衛星はどれ？",
    "choices": [
      "タイタン",
      "エンケラドゥス",
      "レア",
      "ミマス"
    ],
    "answer": 0,
    "explanation": "タイタンは土星最大の衛星で、地球以外の天体で唯一、表面に安定した液体の湖や海が確認されています。ただし極低温のため水ではなくメタンやエタンが液体として循環しています。",
    "hint": "ギリシャ神話の巨神族にちなんで名付けられた衛星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「タイタン (衛星)」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BF%E3%82%A4%E3%82%BF%E3%83%B3_(%E8%A1%9B%E6%98%9F)#:~:text=%E5%9C%B0%E8%A1%A8%E3%81%AB%E6%B6%B2%E4%BD%93%E3%81%8C%E5%AE%89%E5%AE%9A%E7%9A%84%E3%81%AB%E5%AD%98%E5%9C%A8%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8C%E7%A2%BA%E8%AA%8D%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E5%A4%A9%E4%BD%93%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "ast-europa-subsurface-ocean",
    "category": "天文",
    "prompt": "厚い氷の地殻の下に広大な液体の海が存在し、\n生命の可能性が注目される木星の衛星はどれ？",
    "choices": [
      "イオ",
      "フォボス",
      "トリトン",
      "エウロパ"
    ],
    "answer": 3,
    "explanation": "エウロパの表面は滑らかな氷で覆われており、その下には地球の全海洋を上回る水を含む内部海があると推定されています。太陽系内で地球外生命を探す有力候補の一つです。",
    "hint": "ヨーロッパ大陸の語源にもなったギリシャ神話の王女と同じ名前です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「エウロパ (衛星)」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%82%A6%E3%83%AD%E3%83%91_(%E8%A1%9B%E6%98%9F)#:~:text=%E3%81%9D%E3%81%AE%E6%B5%B7%E3%81%AB%E5%9C%B0%E7%90%83%E5%A4%96%E7%94%9F%E5%91%BD%E3%81%8C%E5%AD%98%E5%9C%A8%E3%81%99%E3%82%8B%E5%8F%AF%E8%83%BD%E6%80%A7%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%82%82%E8%AD%B0%E8%AB%96%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "ast-io-volcanism",
    "category": "天文",
    "prompt": "木星の強い潮汐力によって内部が加熱され、\n太陽系で最も活発な火山活動が起きている衛星は？",
    "choices": [
      "ガニメデ",
      "イオ",
      "カリスト",
      "トリトン"
    ],
    "answer": 1,
    "explanation": "イオはガリレオ衛星の中で木星に最も近く、重力の綱引きで内部が激しく揉まれて高温になります。表面には400以上の活火山があり、硫黄を含む噴出物に覆われています。",
    "hint": "カタカナわずか2文字の名前を持つ木星の衛星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「イオ (衛星)」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%82%AA_(%E8%A1%9B%E6%98%9F)#:~:text=%E6%9C%A8%E6%98%9F%E3%81%A8%E4%BB%96%E3%81%AE%E3%82%AC%E3%83%AA%E3%83%AC%E3%82%AA%E8%A1%9B%E6%98%9F%E3%81%A7%E3%81%82%E3%82%8B%E3%82%A8%E3%82%A6%E3%83%AD%E3%83%91"
    }
  },
  {
    "id": "ast-mars-moons-phobos-deimos",
    "category": "天文",
    "prompt": "ギリシャ神話の「恐怖」と「敗走」にちなむ\n衛星「フォボス」と「ダイモス」を持つ惑星は？",
    "choices": [
      "火星",
      "木星",
      "土星",
      "海王星"
    ],
    "answer": 0,
    "explanation": "フォボスとダイモスはいずれも不規則な形をした小さな衛星で、1877年に米国の天文学者アサフ・ホールが発見しました。戦いの神マルスに仕える2柱にちなんでいます。",
    "hint": "ローマ神話の戦いの神マルスが名前の由来となった赤い惑星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「火星の衛星」",
      "url": "https://ja.wikipedia.org/wiki/%E7%81%AB%E6%98%9F%E3%81%AE%E8%A1%9B%E6%98%9F#%E7%99%BA%E8%A6%8B%E3%81%A8%E5%91%BD%E5%90%8D:~:text=%E3%81%84%E3%81%9A%E3%82%8C%E3%82%821877%E5%B9%B4%E3%81%AB%E3%82%A2%E3%82%B5%E3%83%95%E3%83%BB%E3%83%9B%E3%83%BC%E3%83%AB%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E7%99%BA%E8%A6%8B%E3%81%95%E3%82%8C"
    }
  },
  {
    "id": "ast-triton-retrograde",
    "category": "天文",
    "prompt": "海王星最大の衛星であり、主星の自転とは\n逆向きに公転していることで知られる衛星は？",
    "choices": [
      "カロン",
      "ミランダ",
      "トリトン",
      "オベロン"
    ],
    "answer": 2,
    "explanation": "トリトンは海王星の自転と逆向きに回る逆行衛星で、もともとカイパーベルト天体だったものが重力に捕獲されたと考えられています。表面には窒素の氷を噴く間欠泉もあります。",
    "hint": "ギリシャ神話の海神ポセイドンの息子の名前が付けられています。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「トリトン (衛星)」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%88%E3%83%AA%E3%83%88%E3%83%B3_(%E8%A1%9B%E6%98%9F)#:~:text=%E6%B5%B7%E7%8E%8B%E6%98%9F%E6%9C%80%E5%A4%A7%E3%81%AE%E8%87%AA%E7%84%B6%E8%A1%9B%E6%98%9F%E3%81%A7%E3%80%81%E6%B5%B7%E7%8E%8B%E6%98%9F%E3%81%A7%E7%99%BA%E8%A6%8B%E3%81%95%E3%82%8C%E3%81%9F%E5%88%9D%E3%82%81%E3%81%A6%E3%81%AE%E8%A1%9B%E6%98%9F%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ast-enceladus-plumes",
    "category": "天文",
    "prompt": "南極付近の裂け目から氷の粒や水蒸気を宇宙空間へ\n噴き上げる「プリューム」が観測された土星の衛星は？",
    "choices": [
      "イアペトゥス",
      "エンケラドゥス",
      "テティス",
      "ディオネ"
    ],
    "answer": 1,
    "explanation": "探査機カッシーニの観測により、エンケラドゥスの地下に液体の海と熱水活動がある証拠が見つかりました。噴出した氷の粒は、土星の淡いE環の供給源にもなっています。",
    "hint": "白く輝く氷の衛星で、「エ」から始まるカタカナ7文字の名前です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「エンケラドゥス (衛星)」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%83%B3%E3%82%B1%E3%83%A9%E3%83%89%E3%82%A5%E3%82%B9_(%E8%A1%9B%E6%98%9F)#%E5%86%85%E9%83%A8%E6%B5%B7%E3%81%AE%E5%AD%98%E5%9C%A8:~:text=%E6%9C%80%E5%88%9D%E3%81%AB%E5%A0%B1%E5%91%8A%E3%81%95%E3%82%8C%E3%81%9F%E3%81%AE%E3%81%AF%E5%8D%97%E6%A5%B5%E3%81%8B%E3%82%89%E3%81%AE%E6%B0%B4%E8%92%B8%E6%B0%97%E3%82%92%E5%90%AB%E3%82%93%E3%81%A0%E5%99%B4%E5%87%BA%E7%89%A9%E3%81%AE%E8%A6%B3%E6%B8%AC%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "ast-moon-tidal-locking",
    "category": "天文",
    "prompt": "地球から月の「裏側」を直接見ることができない\n天文学的な理由はどれ？",
    "choices": [
      "月がまったく自転していないため",
      "地球の影が裏側を隠すため",
      "裏側には太陽光が当たらないため",
      "月の自転周期と公転周期が同じため"
    ],
    "answer": 3,
    "explanation": "月は地球の周りを1周する間にちょうど1回だけ自転する「同期自転」の状態にあります。そのため地球からは常に同じ面しか見えず、裏側は探査機によって初めて撮影されました。",
    "hint": "地球の周りを1周する時間と、月自身が1回転する時間の関係に注目しましょう。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「月」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9C%88#%E5%B7%A8%E5%A4%A7%E8%A1%9D%E7%AA%81%E8%AA%AC:~:text=%E5%9C%B0%E7%90%83%E3%81%A8%E6%9C%88%E3%81%AE%E5%B2%A9%E7%9F%B3%E3%81%AE%E9%85%B8%E7%B4%A0%E3%81%AA%E3%81%A9%E3%81%AE%E5%90%8C%E4%BD%8D%E4%BD%93%E6%AF%94%E3%81%AF%E3%81%BB%E3%81%BC%E5%90%8C%E4%B8%80%E3%81%A7%E3%81%82%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8C%E7%9F%A5%E3%82%89%E3%82%8C%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "ast-galilean-moons",
    "category": "天文",
    "prompt": "1610年にガリレオ・ガリレイが自作の望遠鏡で\n発見した4つの大型衛星は、どの惑星を回っている？",
    "choices": [
      "土星",
      "火星",
      "木星",
      "金星"
    ],
    "answer": 2,
    "explanation": "ガリレオはイオ、エウロパ、ガニメデ、カリストの4衛星が木星を回る様子を観測しました。地球以外の天体の周りを回る天体の発見は、当時の天動説を揺るがす証拠となりました。",
    "hint": "太陽系第5惑星で、イオやエウロパなどを従えています。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ガリレオ衛星」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AC%E3%83%AA%E3%83%AC%E3%82%AA%E8%A1%9B%E6%98%9F#%E5%91%BD%E5%90%8D%E8%80%85:~:text=%E8%A1%9B%E6%98%9F%E3%81%8C%E6%9C%A8%E6%98%9F%EF%BC%88%E3%83%A6%E3%83%BC%E3%83%94%E3%83%86%E3%83%AB%E3%80%81%E3%82%AE%E3%83%AA%E3%82%B7%E3%82%A2%E7%A5%9E%E8%A9%B1%E3%81%A7%E3%81%AF%E3%82%BC%E3%82%A6%E3%82%B9%EF%BC%89%E3%81%AB%E4%BB%98%E3%81%8D%E5%BE%93%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8B%E3%82%89"
    }
  },
  {
    "id": "ast-moon-maria-basalt",
    "category": "天文",
    "prompt": "月の表面で黒っぽく見え、ウサギの模様にも\n見立てられる「月の海」の正体は主に何？",
    "choices": [
      "玄武岩の溶岩が固まった平野",
      "凍りついた氷の平原",
      "深いクレーターの影",
      "鉄の隕石が積もった盆地"
    ],
    "answer": 0,
    "explanation": "月の海には液体の水はなく、約30億〜40億年前の巨大衝突でできた盆地に暗い色の玄武岩質マグマが流れ出して固まった平野です。周囲の高地より光を反射しにくいため黒く見えます。",
    "hint": "太古の火山活動で流れ出した暗い色の岩石が関係しています。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「月の海」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9C%88%E3%81%AE%E6%B5%B7#%E6%A6%82%E8%A6%81:~:text=%E3%81%99%E3%81%AA%E3%82%8F%E3%81%A1%E7%8E%84%E6%AD%A6%E5%B2%A9%E8%B3%AA%E3%81%AE%E6%88%90%E5%88%86%E3%81%A0%E3%81%91%E3%81%8C%E6%BA%B6%E8%9E%8D%E3%81%97%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "ast-sirius-brightest-star",
    "category": "天文",
    "prompt": "太陽を除いて、地球から見た全天で最も明るい\nおおいぬ座の1等星はどれ？",
    "choices": [
      "カノープス",
      "ベガ",
      "アルクトゥルス",
      "シリウス"
    ],
    "answer": 3,
    "explanation": "シリウスは視等級マイナス1.46等の青白い恒星で、地球から約8.6光年という近さにあるため圧倒的な明るさで輝きます。古代エジプトではナイル川の増水を知る目印とされました。",
    "hint": "ギリシャ語で「焼き焦がすもの」を意味する語源を持つ冬の星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「シリウス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%AA%E3%82%A6%E3%82%B9#:~:text=%E3%81%8A%E3%81%8A%E3%81%84%E3%81%AC%E5%BA%A7%E3%81%A7%E6%9C%80%E3%82%82%E6%98%8E%E3%82%8B%E3%81%84%E6%81%92%E6%98%9F%E3%81%A7"
    }
  },
  {
    "id": "ast-proxima-centauri",
    "category": "天文",
    "prompt": "太陽を除いて、地球から最も近い位置\n（約4.2光年）にある恒星はどれ？",
    "choices": [
      "バーナード星",
      "プロキシマ・ケンタウリ",
      "シリウス",
      "アルタイル"
    ],
    "answer": 1,
    "explanation": "プロキシマ・ケンタウリはケンタウルス座にある暗い赤色矮星で、太陽系から約4.24光年の距離にあります。肉眼では見えませんが、周囲に地球型系外惑星も見つかっています。",
    "hint": "ラテン語で「最も近い」を意味する言葉が名前に含まれています。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「プロキシマ・ケンタウリ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%97%E3%83%AD%E3%82%AD%E3%82%B7%E3%83%9E%E3%83%BB%E3%82%B1%E3%83%B3%E3%82%BF%E3%82%A6%E3%83%AA#:~:text=%E3%82%B1%E3%83%B3%E3%82%BF%E3%82%A6%E3%83%AB%E3%82%B9%E5%BA%A7%E3%81%AE%E6%96%B9%E5%90%91%E3%81%AB4.246%E5%85%89%E5%B9%B4"
    }
  },
  {
    "id": "ast-winter-triangle",
    "category": "天文",
    "prompt": "オリオン座のベテルギウス、おおいぬ座のシリウスと\nともに「冬の大三角」をつくる恒星はどれ？",
    "choices": [
      "プロキオン",
      "リゲル",
      "アルデバラン",
      "カペラ"
    ],
    "answer": 0,
    "explanation": "プロキオンはこいぬ座の1等星で、ベテルギウス、シリウスとほぼ正三角形を形づくります。名はギリシャ語で「犬の前」を意味し、おおいぬ座のシリウスより先に昇ることに由来します。",
    "hint": "こいぬ座で最も明るい星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「冬の大三角」",
      "url": "https://ja.wikipedia.org/wiki/%E5%86%AC%E3%81%AE%E5%A4%A7%E4%B8%89%E8%A7%92#%E5%86%AC%E3%81%AE%E3%83%80%E3%82%A4%E3%83%A4%E3%83%A2%E3%83%B3%E3%83%89:~:text=%E5%86%AC%E3%81%AE%E5%A4%A7%E4%B8%89%E8%A7%92%E3%81%A8%E3%82%B7%E3%83%AA%E3%82%A6%E3%82%B9%E3%81%A8%E3%83%97%E3%83%AD%E3%82%AD%E3%82%AA%E3%83%B3%E3%82%92%E5%85%B1%E6%9C%89%E3%81%97%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "ast-betelgeuse-red-supergiant",
    "category": "天文",
    "prompt": "オリオン座の左肩の位置で赤く輝き、\n一生の終わりに近づいた赤色超巨星として知られる星は？",
    "choices": [
      "アルデバラン",
      "アンタレス",
      "ベテルギウス",
      "フォーマルハウト"
    ],
    "answer": 2,
    "explanation": "ベテルギウスは直径が太陽の数百倍以上にも膨らんだ赤色超巨星です。2019年から2020年にかけて急激に暗くなった際には、大量の塵の放出が原因と判明し話題を呼びました。",
    "hint": "冬の夜空でオリオン座の左上を彩る1等星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ベテルギウス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%99%E3%83%86%E3%83%AB%E3%82%AE%E3%82%A6%E3%82%B9#%E6%A6%82%E8%A6%81:~:text=%E3%82%B9%E3%83%9A%E3%82%AF%E3%83%88%E3%83%AB%E5%88%86%E9%A1%9EM1%2D2%E5%9E%8B%E3%81%AE%E8%B5%A4%E8%89%B2%E8%B6%85%E5%B7%A8%E6%98%9F%E3%81%AB%E5%88%86%E9%A1%9E%E3%81%95%E3%82%8C%E3%82%8B%E3%83%99%E3%83%86%E3%83%AB%E3%82%AE%E3%82%A6%E3%82%B9%E3%81%AF"
    }
  },
  {
    "id": "ast-canopus-second-brightest",
    "category": "天文",
    "prompt": "シリウスに次いで全天で2番目に明るく、\n中国では「南極老人星」とも呼ばれた1等星はどれ？",
    "choices": [
      "アルクトゥルス",
      "カノープス",
      "リゲル",
      "フォーマルハウト"
    ],
    "answer": 1,
    "explanation": "カノープスはりゅうこつ座の1等星で、日本からは南の水平線すれすれにしか見えないため、見ると長寿になる「南極老人星（寿星）」として古くから尊ばれました。",
    "hint": "りゅうこつ座に属し、日本からは冬の夜に南の低い空でわずかに見える星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「カノープス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%8E%E3%83%BC%E3%83%97%E3%82%B9#%E8%A6%B3%E6%B8%AC%E3%81%A8%E5%88%A9%E7%94%A8:~:text=%E5%A4%A7%E6%B0%97%E3%82%92%E9%80%9A%E3%82%8B%E8%B7%9D%E9%9B%A2%E3%82%82%E9%95%B7%E3%81%84%E3%81%9F%E3%82%81%E5%85%A8%E5%A4%A9%E3%81%A7%E3%82%B7%E3%83%AA%E3%82%A6%E3%82%B9%E3%81%AB%E6%AC%A1%E3%81%84%E3%81%A7%E6%98%8E%E3%82%8B%E3%81%84%E3%81%A8%E3%81%AF%E6%80%9D%E3%81%88%E3%81%AA%E3%81%84%E3%81%BB%E3%81%A9%E3%81%AB%E6%B8%9B%E5%85%89%E3%81%97%E3%81%A6%E8%B5%A4%E3%81%8F%E3%81%AA%E3%82%8A"
    }
  },
  {
    "id": "ast-southern-cross-smallest",
    "category": "天文",
    "prompt": "国際天文学連合が定める全88星座の中で、\n天球上の面積が最も小さい星座はどれ？",
    "choices": [
      "こうま座",
      "や座",
      "いるか座",
      "みなみじゅうじ座"
    ],
    "answer": 3,
    "explanation": "みなみじゅうじ座は南天の代表的な星座で、オーストラリアやニュージーランドの国旗にも描かれています。極めて小さい領域ながら、1等星を2つも含む明るい星座です。",
    "hint": "南半球の夜空で十字架の形を描く有名な星座です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「みなみじゅうじ座」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%BF%E3%81%AA%E3%81%BF%E3%81%98%E3%82%85%E3%81%86%E3%81%98%E5%BA%A7#%E7%89%B9%E5%BE%B4:~:text=%E9%A0%98%E5%9F%9F%E9%9D%A2%E7%A9%8D%E3%81%8C68.447%E5%B9%B3%E6%96%B9%E5%BA%A6%E3%81%A8%E3%80%81%E7%8F%BE%E4%BB%A3%E3%81%AE88%E6%98%9F%E5%BA%A7%E3%81%AE%E4%B8%AD%E3%81%A7%E6%9C%80%E3%82%82%E5%B0%8F%E3%81%95%E3%81%84"
    }
  },
  {
    "id": "ast-hydra-largest-constellation",
    "category": "天文",
    "prompt": "国際天文学連合が定める全88星座の中で、\n天球上の面積が最も大きい星座はどれ？",
    "choices": [
      "おとめ座",
      "うみへび座",
      "おおぐま座",
      "くじら座"
    ],
    "answer": 1,
    "explanation": "うみへび座は春の南の空に細長く横たわる星座で、頭から尾まで東西に100度以上もの広がりがあります。最も小さいみなみじゅうじ座の約19倍もの広さを占めています。",
    "hint": "ギリシャ神話に登場する多頭の怪物ヒュドラをモチーフにした長い星座です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「うみへび座」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%86%E3%81%BF%E3%81%B8%E3%81%B3%E5%BA%A7#%E7%94%B1%E6%9D%A5%E3%81%A8%E6%AD%B4%E5%8F%B2:~:text=1922%E5%B9%B45%E6%9C%88%E3%81%AB%E3%83%AD%E3%83%BC%E3%83%9E%E3%81%A7,%E3%81%AB%E3%81%9D%E3%81%AE%E3%81%86%E3%81%A1%E3%81%AE1%E3%81%A4%E3%81%A8%E3%81%97%E3%81%A6%E9%81%B8%E5%AE%9A%E3%81%95%E3%82%8C"
    }
  },
  {
    "id": "ast-iau-88-constellations",
    "category": "天文",
    "prompt": "国際天文学連合（IAU）によって公式に\n定められている星座の総数はいくつ？",
    "choices": [
      "48",
      "72",
      "108",
      "88"
    ],
    "answer": 3,
    "explanation": "国際天文学連合は1922年の総会で全天を88の星座に区分することを決定し、1928年に正確な境界線を確定しました。これにより夜空のあらゆる領域がいずれかの星座に属します。",
    "hint": "ピアノの鍵盤の数と同じ二桁のゾロ目の数字です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「星座」",
      "url": "https://ja.wikipedia.org/wiki/%E6%98%9F%E5%BA%A7#%E6%A6%82%E8%A6%81:~:text=%E5%9B%BD%E9%9A%9B%E5%A4%A9%E6%96%87%E5%AD%A6%E9%80%A3%E5%90%88%EF%BC%88IAU%EF%BC%89%E3%81%8C%E5%AE%9A%E3%82%81%E3%81%9F88%E3%81%AE%E6%98%9F%E5%BA%A7%E3%81%AB%E3%81%AF%E3%80%81%E5%A2%83%E7%95%8C%E7%B7%9A%E3%81%AF%E5%AE%9A%E3%82%81%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "ast-star-color-temperature",
    "category": "天文",
    "prompt": "恒星の表面温度が最も高いグループでは、\n星の色は主にどのように見える？",
    "choices": [
      "青白色",
      "赤色",
      "黄色",
      "橙色"
    ],
    "answer": 0,
    "explanation": "恒星の色は表面温度で決まり、約3000度の低温な星は赤く、太陽のような約6000度の星は黄色く、1万度を超える高温の星は青白く輝きます。ガスコンロの炎の色の違いと同じ原理です。",
    "hint": "ガスバーナーの炎で最も熱い部分の色を思い出してみましょう。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「スペクトル分類」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%9A%E3%82%AF%E3%83%88%E3%83%AB%E5%88%86%E9%A1%9E#%E3%83%8F%E3%83%BC%E3%83%90%E3%83%BC%E3%83%89%E5%88%86%E9%A1%9E:~:text=%E5%A4%A7%E9%83%A8%E5%88%86%E3%81%AE%E6%81%92%E6%98%9F%E3%81%AF%E8%82%89%E7%9C%BC%E3%81%A7%E3%81%AF%E8%89%B2%E8%A6%9A%E3%81%8C%E5%83%8D%E3%81%8F%E3%81%AB%E3%81%AF%E6%9A%97%E3%81%99%E3%81%8E%E3%82%8B%E3%81%9F%E3%82%81%E3%80%81%E7%99%BD%E8%89%B2%E3%82%84%E9%9D%92%E7%99%BD%E8%89%B2%E3%81%AB%E8%A6%8B%E3%81%88%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ast-pleiades-subaru",
    "category": "天文",
    "prompt": "おうし座にある散開星団で、日本では古くから\n「すばる」の名で親しまれてきた天体はどれ？",
    "choices": [
      "ヒアデス星団",
      "プレセペ星団",
      "プレアデス星団",
      "二重星団"
    ],
    "answer": 2,
    "explanation": "プレアデス星団は肉眼でも6〜7個の青白い星が寄り添うように見え、清少納言の『枕草子』にも「星はすばる」と記されています。自動車メーカーSUBARUのエンブレムの由来でもあります。",
    "hint": "ギリシャ神話の7人姉妹に由来し、英語ではセブン・シスターズとも呼ばれます。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「プレアデス星団」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%97%E3%83%AC%E3%82%A2%E3%83%87%E3%82%B9%E6%98%9F%E5%9B%A3#:~:text=%E3%81%8A%E3%81%86%E3%81%97%E5%BA%A7%E3%81%AE%E6%95%A3%E9%96%8B%E6%98%9F%E5%9B%A3%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ast-antares-scorpius",
    "category": "天文",
    "prompt": "さそり座の心臓の位置で赤く輝き、ギリシャ語で\n「火星に対抗するもの」という意味の名を持つ星は？",
    "choices": [
      "アンタレス",
      "アルデバラン",
      "スピカ",
      "レグルス"
    ],
    "answer": 0,
    "explanation": "アンタレスはギリシャ語の「対抗する（アンチ）」と「火星（アレス）」を組み合わせた名を持ちます。黄道の近くにあるため、赤い火星と接近して明るさを競うように見えることが由来です。",
    "hint": "宮沢賢治『銀河鉄道の夜』にも「さそりの火」として登場する夏の1等星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「アンタレス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%B3%E3%82%BF%E3%83%AC%E3%82%B9#%E5%90%8D%E7%A7%B0:~:text=%E9%BB%84%E9%81%93%E3%81%AE%E8%BF%91%E3%81%8F%E3%81%AB%E4%BD%8D%E7%BD%AE%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8B%E3%82%89%E3%80%81%E3%81%93%E3%81%AE%E6%98%9F%E3%81%AF%E3%81%A8%E3%81%8D%E3%81%8A%E3%82%8A%E7%81%AB%E6%98%9F%E3%81%A8%E6%8E%A5%E8%BF%91%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8C%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ast-big-dipper-ursa-major",
    "category": "天文",
    "prompt": "北の夜空にひしゃくの形に並ぶ「北斗七星」は、\nどの星座の一部をなしている？",
    "choices": [
      "こぐま座",
      "カシオペヤ座",
      "おおぐま座",
      "りゅう座"
    ],
    "answer": 2,
    "explanation": "北斗七星は独立した星座ではなく、おおぐま座の腰から長い尾にかけて並ぶ7つの明るい星の呼び名です。日本では古くから方角を知る目印や季節を測る時計として利用されました。",
    "hint": "大きなクマの姿が描かれた北天の星座です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「北斗七星」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8C%97%E6%96%97%E4%B8%83%E6%98%9F#:~:text=%E3%81%8A%E3%81%8A%E3%81%90%E3%81%BE%E5%BA%A7%E3%81%AE%E8%85%B0%E3%81%8B%E3%82%89%E5%B0%BB%E5%B0%BE%E3%82%92%E6%A7%8B%E6%88%90%E3%81%99%E3%82%8B7%E3%81%A4%E3%81%AE%E6%98%8E%E3%82%8B%E3%81%84%E6%81%92%E6%98%9F%E3%81%A7%E3%81%8B%E3%81%9F%E3%81%A9%E3%82%89%E3%82%8C%E3%82%8B%E6%98%9F%E5%88%97%E3%81%AE%E3%81%93%E3%81%A8%E3%80%82"
    }
  },
  {
    "id": "ast-star-magnitude-scale",
    "category": "天文",
    "prompt": "星の明るさを表す等級の定義では、\n1等星は6等星より何倍明るいとされている？",
    "choices": [
      "10倍",
      "50倍",
      "1000倍",
      "100倍"
    ],
    "answer": 3,
    "explanation": "19世紀に天文学者ポグソンが、等級が5違うと明るさがちょうど100倍異なるように定義しました。したがって1等級ごとの明るさの差は、100の5乗根である約2.512倍となります。",
    "hint": "5等級の差でちょうどキリのよい3桁の倍率になります。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「等級 (天文)」",
      "url": "https://ja.wikipedia.org/wiki/%E7%AD%89%E7%B4%9A_(%E5%A4%A9%E6%96%87)#:~:text=19%E4%B8%96%E7%B4%80%E4%B8%AD%E9%A0%83%E3%81%AB%E3%82%A4%E3%82%AE%E3%83%AA%E3%82%B9%E3%81%AE,%E9%80%86%E5%AF%BE%E6%95%B0%E3%82%B9%E3%82%B1%E3%83%BC%E3%83%AB%E3%81%A8%E3%81%97%E3%81%A6%E5%AE%9A%E7%BE%A9%E3%81%97%E3%81%9F"
    }
  },
  {
    "id": "ast-supernova-explosion",
    "category": "天文",
    "prompt": "太陽の約8倍以上の質量を持つ恒星が\n一生の最期に起こす大爆発現象を何と呼ぶ？",
    "choices": [
      "太陽フレア",
      "超新星爆発",
      "惑星状星雲",
      "核分裂"
    ],
    "answer": 1,
    "explanation": "重い恒星は中心部で核融合の燃料が尽きると自らの重力で一気に崩壊し、猛烈な爆発を起こします。この現象によって銀河1個分に匹敵するほど輝き、鉄より重い元素も宇宙へ広がります。",
    "hint": "英語で「スーパーノヴァ」と呼ばれる宇宙最大級の爆発です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「超新星」",
      "url": "https://ja.wikipedia.org/wiki/%E8%B6%85%E6%96%B0%E6%98%9F#:~:text=%E5%A4%A7%E8%B3%AA%E9%87%8F%E3%81%AE%E6%81%92%E6%98%9F%E3%82%84%E8%BF%91%E6%8E%A5%E9%80%A3%E6%98%9F%E7%B3%BB%E3%81%AE%E7%99%BD%E8%89%B2%E7%9F%AE%E6%98%9F%E3%81%8C%E8%B5%B7%E3%81%93%E3%81%99%E5%A4%A7%E8%A6%8F%E6%A8%A1%E3%81%AA%E8%B6%85%E6%96%B0%E6%98%9F%E7%88%86%E7%99%BA%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E8%BC%9D%E3%81%8F%E5%A4%A9%E4%BD%93%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "ast-andromeda-galaxy",
    "category": "天文",
    "prompt": "天の川銀河のすぐ隣にあり、約250万光年離れながらも\n肉眼でぼんやり見ることができる大型の渦巻銀河は？",
    "choices": [
      "アンドロメダ銀河",
      "ソンブレロ銀河",
      "子持ち銀河",
      "さんかく座銀河"
    ],
    "answer": 0,
    "explanation": "アンドロメダ銀河（M31）は肉眼で見える最も遠い天体の一つで、直径は天の川銀河を上回る規模を持ちます。約40億〜45億年後には天の川銀河と衝突・合体すると予測されています。",
    "hint": "秋の夜空に広がる王女の名を冠した星座と同じ名前です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「アンドロメダ銀河」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%B3%E3%83%89%E3%83%AD%E3%83%A1%E3%83%80%E9%8A%80%E6%B2%B3#%E6%A6%82%E8%A6%81:~:text=%E3%82%A2%E3%83%B3%E3%83%89%E3%83%AD%E3%83%A1%E3%83%80%E9%8A%80%E6%B2%B3%EF%BC%88M31%EF%BC%89%E3%81%AF"
    }
  },
  {
    "id": "ast-sagittarius-a-star",
    "category": "天文",
    "prompt": "天の川銀河の中心部に存在するとされる\n超大質量ブラックホールを何と呼ぶ？",
    "choices": [
      "はくちょう座X-1",
      "おとめ座A*",
      "いて座A*",
      "ケンタウルス座A"
    ],
    "answer": 2,
    "explanation": "いて座A*（エースター）は地球から約2万6000光年離れた銀河中心にあり、太陽の約400万倍の質量を持ちます。2022年には国際研究チームによってその影の直接撮影に成功しました。",
    "hint": "夏の南の空にあり、天の川が最も濃く見える星座の名が付いています。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「いて座A*」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%84%E3%81%A6%E5%BA%A7A%2A#%E9%9B%BB%E6%B3%A2:~:text=%E3%81%84%E3%81%A6%E5%BA%A7A*%E3%81%AB%E5%AD%98%E5%9C%A8%E3%81%99%E3%82%8B%E8%B6%85%E5%A4%A7%E8%B3%AA%E9%87%8F%E3%83%96%E3%83%A9%E3%83%83%E3%82%AF%E3%83%9B%E3%83%BC%E3%83%AB%E3%81%AE%E7%9B%B4%E6%8E%A5%E8%A6%B3%E6%B8%AC%E3%81%AB%E6%88%90%E5%8A%9F%E3%81%97%E3%81%9F%E3%81%A8%E7%99%BA%E8%A1%A8%E3%81%95%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "ast-event-horizon",
    "category": "天文",
    "prompt": "ブラックホールの周囲で、一度内側に入ると\n光さえも二度と脱出できない境界面を何と呼ぶ？",
    "choices": [
      "シュワルツシルト核",
      "事象の地平面",
      "特異点",
      "降着円盤"
    ],
    "answer": 1,
    "explanation": "事象の地平面（イベント・ホライズン）の内側では重力が極端に強いため、秒速約30万キロメートルの光でも外へ逃げ出せません。そのため外部の観測者は内部の出来事を知ることができません。",
    "hint": "英語の「イベント・ホライズン」を日本語に訳した言葉です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「事象の地平面」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BA%8B%E8%B1%A1%E3%81%AE%E5%9C%B0%E5%B9%B3%E9%9D%A2#%E3%83%96%E3%83%A9%E3%83%83%E3%82%AF%E3%83%9B%E3%83%BC%E3%83%AB:~:text=%E9%87%8D%E5%8A%9B%E3%81%8C%E5%A4%A7%E3%81%8D%E3%81%8F%E3%80%81%E5%85%89%E3%81%A7%E3%81%95%E3%81%88%E3%82%82%E8%84%B1%E5%87%BA%E4%B8%8D%E5%8F%AF%E8%83%BD%E3%81%AA%E5%A4%A9%E4%BD%93%E3%82%92%E3%83%96%E3%83%A9%E3%83%83%E3%82%AF%E3%83%9B%E3%83%BC%E3%83%AB%E3%81%A8%E3%81%84%E3%81%86%E3%80%82"
    }
  },
  {
    "id": "ast-eht-m87-blackhole",
    "category": "天文",
    "prompt": "2019年に人類史上初めてブラックホールの影が\n直接撮影されたのは、どの銀河の中心にあるもの？",
    "choices": [
      "アンドロメダ銀河",
      "天の川銀河",
      "大マゼラン雲",
      "M87"
    ],
    "answer": 3,
    "explanation": "地球規模の電波望遠鏡網「イベントホライズンテレスコープ」が、約5500万光年離れた楕円銀河M87の中心にある太陽の約65億倍の質量を持つブラックホールを撮影しました。",
    "hint": "おとめ座銀河団の中心に位置する巨大楕円銀河のメシエ番号です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「M87 (天体)」",
      "url": "https://ja.wikipedia.org/wiki/M87_(%E5%A4%A9%E4%BD%93)#:~:text=%E3%81%AE65%E5%84%84%E5%80%8D%E3%82%82%E3%81%AE%E8%B3%AA%E9%87%8F%E3%82%92%E6%8C%81%E3%81%A4,%E3%81%8C%E3%81%82%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7%E7%9F%A5%E3%82%89%E3%82%8C"
    }
  },
  {
    "id": "ast-big-bang-theory",
    "category": "天文",
    "prompt": "約138億年前に宇宙が超高温・超高密度の状態から\n急膨張して始まったとする標準的な宇宙論はどれ？",
    "choices": [
      "定常宇宙論",
      "天動説",
      "ビッグバン理論",
      "振動宇宙論"
    ],
    "answer": 2,
    "explanation": "ビッグバン理論は、宇宙の膨張や宇宙マイクロ波背景放射、軽い元素の存在比率など複数の観測事実によって強く支持されています。宇宙の歴史を説明する現代宇宙論の柱となっています。",
    "hint": "英語で「大きな爆発」を意味する言葉が使われています。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ビッグバン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%93%E3%83%83%E3%82%B0%E3%83%90%E3%83%B3#%E6%AD%B4%E5%8F%B2:~:text=1964%E5%B9%B4%E3%81%AB%E5%AE%87%E5%AE%99%E3%83%9E%E3%82%A4%E3%82%AF%E3%83%AD%E6%B3%A2%E8%83%8C%E6%99%AF%E6%94%BE%E5%B0%84%E3%81%8C%E7%99%BA%E8%A6%8B%E3%81%95%E3%82%8C%E3%81%A6%E4%BB%A5%E9%99%8D%E3%81%AF"
    }
  },
  {
    "id": "ast-cmb-radiation",
    "category": "天文",
    "prompt": "宇宙誕生から約38万年後に光が直進できるようになった\n名残として全天から届く微弱な電波を何と呼ぶ？",
    "choices": [
      "宇宙マイクロ波背景放射",
      "ガンマ線バースト",
      "宇宙線",
      "シンクロトロン放射"
    ],
    "answer": 0,
    "explanation": "宇宙マイクロ波背景放射（CMB）は1964年にペンジアスとウィルソンによって偶然発見されました。絶対温度約2.7ケルビンに相当する均一な電波で、ビッグバン理論の決定的な証拠です。",
    "hint": "略称「CMB」で呼ばれる、宇宙最古の光の痕跡です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「宇宙マイクロ波背景放射」",
      "url": "https://ja.wikipedia.org/wiki/%E5%AE%87%E5%AE%99%E3%83%9E%E3%82%A4%E3%82%AF%E3%83%AD%E6%B3%A2%E8%83%8C%E6%99%AF%E6%94%BE%E5%B0%84#:~:text=%E5%AE%87%E5%AE%99%E3%83%9E%E3%82%A4%E3%82%AF%E3%83%AD%E6%B3%A2%E8%83%8C%E6%99%AF%E6%94%BE%E5%B0%84"
    }
  },
  {
    "id": "ast-dark-matter",
    "category": "天文",
    "prompt": "光や電波を出さず直接見えないものの、重力の影響から\n宇宙に大量に存在するとされる未知の物質は？",
    "choices": [
      "反物質",
      "プラズマ",
      "中性微子",
      "暗黒物質"
    ],
    "answer": 3,
    "explanation": "暗黒物質（ダークマター）は銀河の回転速度や重力レンズ効果の観測から存在が推定されています。通常の原子からなる物質の約5倍以上の質量が宇宙に存在すると考えられています。",
    "hint": "英語で「ダークマター」と呼ばれる正体不明の物質です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「暗黒物質」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9A%97%E9%BB%92%E7%89%A9%E8%B3%AA#%E6%A6%82%E8%A6%81:~:text=%E9%8A%80%E6%B2%B3%E3%81%AE%E5%9B%9E%E8%BB%A2%E9%80%9F%E5%BA%A6%E3%80%81%E5%BC%BE%E4%B8%B8%E9%8A%80%E6%B2%B3%E5%9B%A3%E3%81%AE%E3%82%88%E3%81%86%E3%81%AA%E9%8A%80%E6%B2%B3%E5%9B%A3%E3%81%AB%E3%82%88%E3%82%8B%E8%83%8C%E6%99%AF%E7%89%A9%E4%BD%93%E3%81%AE%E9%87%8D%E5%8A%9B%E3%83%AC%E3%83%B3%E3%82%BA%E5%8A%B9%E6%9E%9C"
    }
  },
  {
    "id": "ast-crab-nebula-1054",
    "category": "天文",
    "prompt": "1054年の超新星爆発の残骸として広がり、\n藤原定家の『明月記』にも記録が残る天体はどれ？",
    "choices": [
      "環状星雲",
      "かに星雲",
      "馬頭星雲",
      "網状星雲"
    ],
    "answer": 1,
    "explanation": "かに星雲（M1）はおうし座にある超新星残骸で、1054年には昼間でも見えるほどの「客星」として日本や中国で記録されました。中心部には1秒間に約30回転するパルサーが存在します。",
    "hint": "甲殻類の生き物に似た形から名付けられたメシエ番号1番の天体です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「かに星雲」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%8B%E3%81%AB%E6%98%9F%E9%9B%B2#:~:text=%E3%81%93%E3%81%AE%E6%98%9F%E9%9B%B2%E3%81%AE%E5%85%83%E3%81%A8%E3%81%AA%E3%81%A3%E3%81%9F%E8%B6%85%E6%96%B0%E6%98%9F%E7%88%86%E7%99%BA%E3%81%8C1054%E5%B9%B4%E3%81%AB%E5%87%BA%E7%8F%BE%E3%81%97%E3%81%9F%E3%81%93%E3%81%A8%E3%81%8C"
    }
  },
  {
    "id": "ast-orion-nebula-m42",
    "category": "天文",
    "prompt": "「トラペジウム」と呼ばれる生まれたての星々を抱え、\n肉眼でもぼんやり見える冬の代表的な散光星雲は？",
    "choices": [
      "オリオン大星雲",
      "干潟星雲",
      "ばら星雲",
      "わし星雲"
    ],
    "answer": 0,
    "explanation": "オリオン大星雲（M42）は地球から約1300光年と比較的近く、肉眼でもかすかに見える星形成領域です。中心部の熱い若い星々が周囲のガスを照らして輝いています。",
    "hint": "冬の代表星座の「小三つ星」の中央あたりに位置するメシエ42番（M42）の天体です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「オリオン大星雲」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%AA%E3%82%AA%E3%83%B3%E5%A4%A7%E6%98%9F%E9%9B%B2#:~:text=%E5%A4%A9%E3%81%AE%E5%B7%9D%E9%8A%80%E6%B2%B3%E5%86%85%E3%81%AB%E3%81%82%E3%82%8B%E6%95%A3%E5%85%89%E6%98%9F%E9%9B%B2%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "ast-neutron-star-pulsar",
    "category": "天文",
    "prompt": "超高密度な中性子星のうち、高速で自転しながら\n規則的な周期で電波などを放つ天体を何と呼ぶ？",
    "choices": [
      "クエーサー",
      "白色矮星",
      "パルサー",
      "褐色矮星"
    ],
    "answer": 2,
    "explanation": "パルサーは強い磁場を持つ中性子星が灯台のように電磁波のビームを放ちながら高速回転する天体です。1967年にジョスリン・ベルが発見した当初は宇宙人からの信号かと議論されました。",
    "hint": "灯台のように規則的な間隔で電波のビームを放つ姿から名付けられました。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「パルサー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%83%AB%E3%82%B5%E3%83%BC#%E6%A6%82%E8%A6%81:~:text=%E9%9B%BB%E6%B3%A2%E3%81%AE%E5%91%A8%E6%9C%9F%E3%81%8C%E8%87%AA%E7%84%B6%E7%94%B1%E6%9D%A5%E3%81%AE%E3%82%82%E3%81%AE%E3%81%A8%E3%81%AF%E6%80%9D%E3%81%88%E3%81%AA%E3%81%84%E3%81%BB%E3%81%A9%E8%A6%8F%E5%89%87%E7%9A%84%E3%81%A0%E3%81%A3%E3%81%9F%E3%81%9F%E3%82%81"
    }
  },
  {
    "id": "ast-magellanic-clouds",
    "category": "天文",
    "prompt": "南半球の夜空で肉眼でも見える、天の川銀河の\n伴銀河である大小2つの銀河を合わせて何と呼ぶ？",
    "choices": [
      "オールトの雲",
      "マゼラン雲",
      "星間雲",
      "分子雲"
    ],
    "answer": 1,
    "explanation": "大マゼラン雲と小マゼラン雲は天の川銀河から約16万〜20万光年離れた不規則銀河です。大航海時代に世界周航を率いたフェルディナンド・マゼランの名にちなんで呼ばれるようになりました。",
    "hint": "世界一周の航海で知られる探検家の名前が付いています。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「マゼラン雲」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%82%BC%E3%83%A9%E3%83%B3%E9%9B%B2#%E6%AD%B4%E5%8F%B2:~:text=%E3%83%9E%E3%82%BC%E3%83%A9%E3%83%B3%E3%82%89%E3%81%AF%E5%A4%9C%E7%A9%BA%E3%81%AE%E6%98%9F%E3%80%85%E3%81%AE%E4%B8%AD%E3%81%AB%E7%99%BD%E3%81%A3%E3%81%BD%E3%81%84%E6%98%9F%E9%9B%B2%EF%BC%88%E3%83%9E%E3%82%BC%E3%83%A9%E3%83%B3%E9%9B%B2%EF%BC%89%E3%82%92%E8%A6%8B%E3%81%A4%E3%81%91%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7%E3%81%9D%E3%82%8C%E3%82%92%E8%A1%8C%E3%81%A3%E3%81%9F"
    }
  },
  {
    "id": "ast-gravitational-wave-ligo",
    "category": "天文",
    "prompt": "アインシュタインが一般相対性理論で予言し、\n2015年に初めて直接検出された時空のさざ波は？",
    "choices": [
      "電磁波",
      "衝撃波",
      "マイクロ波",
      "重力波"
    ],
    "answer": 3,
    "explanation": "2015年に米国の観測装置LIGOが、約13億光年彼方のブラックホール同士の合体で生じた重力波を人類史上初めて捉えました。この功績により2017年のノーベル物理学賞が授与されました。",
    "hint": "重い天体が激しく動くときに生じる「引力」に関係した波です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「重力波 (相対論)」",
      "url": "https://ja.wikipedia.org/wiki/%E9%87%8D%E5%8A%9B%E6%B3%A2_(%E7%9B%B8%E5%AF%BE%E8%AB%96)#GW150914:~:text=2015%E5%B9%B49%E6%9C%8814%E6%97%A5%E3%81%AB%E7%B1%B3%E5%9B%BD%E3%81%AB%E3%81%82%E3%82%8B%E5%B7%A8%E5%A4%A7%E8%A6%B3%E6%B8%AC%E8%A3%85%E7%BD%AELIGO%E3%81%A7%E9%87%8D%E5%8A%9B%E6%B3%A2%E3%82%92%E6%A4%9C%E5%87%BA%E3%81%97%E3%81%9F%E3%81%A8%E7%99%BA%E8%A1%A8%E3%81%97%E3%81%9F"
    }
  },
  {
    "id": "ast-sputnik-1",
    "category": "天文",
    "prompt": "1957年10月にソビエト連邦が打ち上げた、\n人類史上初の人工衛星の名前はどれ？",
    "choices": [
      "ボストーク1号",
      "スプートニク1号",
      "エクスプローラー1号",
      "ルナ1号"
    ],
    "answer": 1,
    "explanation": "スプートニク1号は直径約58センチの金属球に4本のアンテナが付いた人工衛星で、軌道上から電波信号を発信しました。この成功は宇宙時代の幕開けとなり米ソの宇宙開発競争を加速させました。",
    "hint": "ロシア語で「旅の道連れ」や「衛星」を意味する名前です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「スプートニク1号」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%97%E3%83%BC%E3%83%88%E3%83%8B%E3%82%AF1%E5%8F%B7#:~:text=%E3%82%BD%E3%83%93%E3%82%A8%E3%83%88%E9%80%A3%E9%82%A6%E3%81%8C1957%E5%B9%B410%E6%9C%884%E6%97%A5%E3%81%AB%E6%89%93%E3%81%A1%E4%B8%8A%E3%81%92%E3%81%9F%E4%B8%96%E7%95%8C%E5%88%9D%E3%81%AE%E4%BA%BA%E5%B7%A5%E8%A1%9B%E6%98%9F%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "ast-yuri-gagarin",
    "category": "天文",
    "prompt": "1961年にボストーク1号で宇宙へ飛び立ち、\n人類初の宇宙飛行を成し遂げた宇宙飛行士は誰？",
    "choices": [
      "アレクセイ・レオーノフ",
      "ジョン・グレン",
      "アラン・シェパード",
      "ユーリイ・ガガーリン"
    ],
    "answer": 3,
    "explanation": "ガガーリンは1961年4月12日に地球を約108分かけて1周し無事に帰還しました。「地球は青かった」という言葉でも知られ、4月12日は国際有人宇宙飛行の日とされています。",
    "hint": "「地球は青かった」の言葉で有名なソ連の飛行士です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ユーリイ・ガガーリン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A6%E3%83%BC%E3%83%AA%E3%82%A4%E3%83%BB%E3%82%AC%E3%82%AC%E3%83%BC%E3%83%AA%E3%83%B3#%E3%82%BD%E9%80%A3%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E5%AE%87%E5%AE%99%E9%96%8B%E7%99%BA:~:text=%E5%90%8C%E5%B9%B48%E6%9C%88%E3%81%AB%E3%83%9C%E3%82%B9%E3%83%88%E3%83%BC%E3%82%AF2%E5%8F%B7,%E5%AE%87%E5%AE%99%E9%A3%9B%E8%A1%8C%E5%A3%AB%E3%81%AB%E3%81%AA%E3%81%A3%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "ast-apollo-11-armstrong",
    "category": "天文",
    "prompt": "1969年7月にアポロ11号で、人類として初めて\n月面に降り立った宇宙飛行士は誰？",
    "choices": [
      "ニール・アームストロング",
      "バズ・オルドリン",
      "マイケル・コリンズ",
      "ジム・ラベル"
    ],
    "answer": 0,
    "explanation": "アポロ11号の船長ニール・アームストロングは月着陸船イーグルから「静かの海」へ降り立ち、「一人の人間にとっては小さな一歩だが、人類にとっては偉大な飛躍だ」と語りました。",
    "hint": "アポロ11号の船長を務め、オルドリンより先に月面へ足を踏み出しました。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「アポロ11号」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%9D%E3%83%AD11%E5%8F%B7#%E6%A6%82%E7%95%A5:~:text=%E3%82%A2%E3%83%9D%E3%83%AD11%E5%8F%B7%E3%81%AF1969%E5%B9%B4,%E5%AE%87%E5%AE%99%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC%E3%82%88%E3%82%8A%E7%99%BA%E5%B0%84%E3%81%95%E3%82%8C"
    }
  },
  {
    "id": "ast-voyager-1-interstellar",
    "category": "天文",
    "prompt": "1977年に打ち上げられ、2012年に人類の探査機で\n初めて太陽圏を脱出して星間空間に達したのは？",
    "choices": [
      "パイオニア10号",
      "ニュー・ホライズンズ",
      "ボイジャー1号",
      "カッシーニ"
    ],
    "answer": 2,
    "explanation": "ボイジャー1号は木星と土星を接近観測した後も太陽系外縁へ進み続け、地球から最も遠い距離に到達した人工探査機となりました。地球の文化を収めたゴールデンレコードも搭載しています。",
    "hint": "英語で「航海者」を意味する名前を持つNASAの双子探査機の1号機です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ボイジャー1号」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9C%E3%82%A4%E3%82%B8%E3%83%A3%E3%83%BC1%E5%8F%B7#%E3%83%98%E3%83%AA%E3%82%AA%E3%83%9D%E3%83%BC%E3%82%BA:~:text=2012%E5%B9%B43%E6%9C%88%E3%81%AE%E5%A4%AA%E9%99%BD%E3%81%8B%E3%82%89%E3%81%AE%E5%A4%A7%E9%87%8F%E3%81%AE%E8%B3%AA%E9%87%8F%E6%94%BE%E5%87%BA%E3%81%8C2013%E5%B9%B44%E6%9C%88%E3%81%AB%E3%83%9C%E3%82%A4%E3%82%B8%E3%83%A3%E3%83%BC1%E5%8F%B7%E3%81%AB%E5%88%B0%E9%81%94%E3%81%97"
    }
  },
  {
    "id": "ast-alma-telescope",
    "category": "天文",
    "prompt": "南米チリの標高約5000メートルの高地に国際協力で\n建設された、66台のアンテナからなる電波望遠鏡群は？",
    "choices": [
      "アルマ望遠鏡",
      "すばる望遠鏡",
      "ケック望遠鏡",
      "アレシボ天文台"
    ],
    "answer": 0,
    "explanation": "アルマ望遠鏡（ALMA）は乾燥して水蒸気の少ないチリのアタカマ砂漠に設置され、日本・欧米・東アジアが共同運用しています。惑星誕生の現場やブラックホール観測で活躍しています。",
    "hint": "チリのアタカマ砂漠に日本や欧米が共同で建設し、ミリ波・サブミリ波で宇宙を観測します。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「アタカマ大型ミリ波サブミリ波干渉計」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%BF%E3%82%AB%E3%83%9E%E5%A4%A7%E5%9E%8B%E3%83%9F%E3%83%AA%E6%B3%A2%E3%82%B5%E3%83%96%E3%83%9F%E3%83%AA%E6%B3%A2%E5%B9%B2%E6%B8%89%E8%A8%88#:~:text=%E3%83%81%E3%83%AA%E3%83%BB%E3%82%A2%E3%82%BF%E3%82%AB%E3%83%9E%E7%A0%82%E6%BC%A0%E3%81%AB%E5%BB%BA%E8%A8%AD%E3%81%95%E3%82%8C%E3%81%9F%E5%A4%A7%E5%9E%8B%E9%9B%BB%E6%B3%A2%E5%B9%B2%E6%B8%89%E8%A8%88%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ast-hayabusa-itokawa",
    "category": "天文",
    "prompt": "2010年に世界で初めて小惑星の微粒子を地球へ\n持ち帰った日本の探査機「はやぶさ」の目的地は？",
    "choices": [
      "リュウグウ",
      "ベンヌ",
      "イトカワ",
      "ベスタ"
    ],
    "answer": 2,
    "explanation": "JAXAの探査機「はやぶさ」は2005年に小惑星イトカワへ着陸し、数々のトラブルを乗り越えて2010年にカプセルを地球へ帰還させました。小惑星の名はロケット開発の父・糸川英夫に由来します。",
    "hint": "日本の宇宙開発の父とされる科学者の姓にちなんだ小惑星です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「はやぶさ (探査機)」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%AF%E3%82%84%E3%81%B6%E3%81%95_(%E6%8E%A2%E6%9F%BB%E6%A9%9F)#%E7%9B%AE%E7%9A%84%E5%9C%B0%E5%A4%89%E6%9B%B4:~:text=%E7%B3%B8%E5%B7%9D%E8%8B%B1%E5%A4%AB%E3%81%AB%E5%9B%A0%E3%82%93%E3%81%A7%E3%80%81%E3%80%8C%E3%82%A4%E3%83%88%E3%82%AB%E3%83%AF%E3%80%8D%E3%81%A8%E5%91%BD%E5%90%8D%E3%81%95%E3%82%8C%E3%81%9F"
    }
  },
  {
    "id": "ast-leonov-first-spacewalk",
    "category": "天文",
    "prompt": "1965年にボスホート2号から宇宙空間へ出て、\n人類史上初の宇宙遊泳（船外活動）を行った飛行士は？",
    "choices": [
      "ユーリイ・ガガーリン",
      "エドワード・ホワイト",
      "ニール・アームストロング",
      "アレクセイ・レオーノフ"
    ],
    "answer": 3,
    "explanation": "ソ連の宇宙飛行士レオーノフは1965年3月18日に命綱を付けて宇宙船の外へ出て、約12分間の船外活動に成功しました。宇宙服が膨張して船内へ戻る際に苦労した逸話でも知られます。",
    "hint": "ガガーリンと同じソ連の宇宙飛行士で、約12分間にわたり宇宙空間を漂いました。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「アレクセイ・レオーノフ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%AC%E3%82%AF%E3%82%BB%E3%82%A4%E3%83%BB%E3%83%AC%E3%82%AA%E3%83%BC%E3%83%8E%E3%83%95#:~:text=1965%E5%B9%B43%E6%9C%8818%E6%97%A5%E3%81%AB%E4%B8%96%E7%95%8C%E3%81%A7%E5%88%9D%E3%82%81%E3%81%A6%E5%AE%87%E5%AE%99%E9%81%8A%E6%B3%B3%E3%82%92%E8%A1%8C%E3%81%A3%E3%81%9F"
    }
  },
  {
    "id": "ast-iss-altitude",
    "category": "天文",
    "prompt": "宇宙飛行士が長期滞在する国際宇宙ステーション（ISS）は、\n地表からおよそどのくらいの高度を周回している？",
    "choices": [
      "約40km",
      "約400km",
      "約4000km",
      "約3万6000km"
    ],
    "answer": 1,
    "explanation": "国際宇宙ステーションは高度約400キロメートルの地球低軌道を秒速約7.7キロメートルで飛行し、約90分で地球を1周します。東京から大阪ほどの距離の真上を毎日約16周しています。",
    "hint": "東京から京都・大阪くらいまでの距離とほぼ同じ高さです。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「国際宇宙ステーション」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9B%BD%E9%9A%9B%E5%AE%87%E5%AE%99%E3%82%B9%E3%83%86%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3#%E8%B2%BB%E7%94%A8:~:text=2010%E5%B9%B4%E3%81%BE%E3%81%A7%E3%81%AE%E5%9B%BD%E9%9A%9B%E5%AE%87%E5%AE%99%E3%82%B9%E3%83%86%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3%E8%A8%88%E7%94%BB%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E5%90%84%E5%9B%BD%E3%81%AE%E6%94%AF%E5%87%BA%E3%81%AF"
    }
  },
  {
    "id": "ast-kibo-jaxa-module",
    "category": "天文",
    "prompt": "国際宇宙ステーション（ISS）に取り付けられた、\n日本初の有人宇宙実験施設の愛称はどれ？",
    "choices": [
      "きぼう",
      "こうのとり",
      "みちびき",
      "ひまわり"
    ],
    "answer": 0,
    "explanation": "「きぼう」は日本実験棟として2008年から2009年にかけてISSに組み付けられました。船内実験室だけでなく、宇宙空間に直接装置をさらせる「船外実験プラットフォーム」を備えています。",
    "hint": "未来への明るい願いを表すひらがな3文字の言葉です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「きぼう」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%8D%E3%81%BC%E3%81%86#%E9%96%8B%E7%99%BA%E3%81%AE%E6%AD%B4%E5%8F%B2:~:text=%E6%97%A2%E3%81%AB%E4%B8%8E%E5%9C%A7%E9%83%A8%EF%BC%88%E7%8F%BE%E5%9C%A8%E3%81%AE%E8%88%B9%E5%86%85%E5%AE%9F%E9%A8%93%E5%AE%A4%EF%BC%89%E3%81%A8%E6%9B%9D%E9%9C%B2%E9%83%A8%EF%BC%88%E7%8F%BE%E5%9C%A8%E3%81%AE%E8%88%B9%E5%A4%96%E5%AE%9F%E9%A8%93%E3%83%97%E3%83%A9%E3%83%83%E3%83%88%E3%83%95%E3%82%A9%E3%83%BC%E3%83%A0%EF%BC%89"
    }
  },
  {
    "id": "ast-hubble-space-telescope",
    "category": "天文",
    "prompt": "1990年に打ち上げられ、地球の大気による揺らぎを\n受けずに数々の深宇宙画像を撮影してきた宇宙望遠鏡は？",
    "choices": [
      "チャンドラ宇宙望遠鏡",
      "ケプラー宇宙望遠鏡",
      "ハッブル宇宙望遠鏡",
      "スピッツァー宇宙望遠鏡"
    ],
    "answer": 2,
    "explanation": "ハッブル宇宙望遠鏡は高度約540キロメートルを周回し、宇宙の膨張速度の精密測定や「創造の柱」などの名画像を残しました。宇宙膨張を発見した米国人天文学者の名にちなんでいます。",
    "hint": "宇宙が膨張していることを発見した天文学者の姓が付いています。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ハッブル宇宙望遠鏡」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%83%E3%83%96%E3%83%AB%E5%AE%87%E5%AE%99%E6%9C%9B%E9%81%A0%E9%8F%A1#:~:text=%E5%9C%B0%E4%B8%8A%E7%B4%84600km%E4%B8%8A%E7%A9%BA%E3%81%AE%E8%BB%8C%E9%81%93%E4%B8%8A%E3%82%92%E5%91%A8%E5%9B%9E%E3%81%99%E3%82%8B%E5%AE%87%E5%AE%99%E6%9C%9B%E9%81%A0%E9%8F%A1%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ast-jwst-infrared",
    "category": "天文",
    "prompt": "2021年12月に打ち上げられたジェイムズ・ウェッブ\n宇宙望遠鏡が主に観測に用いる電磁波はどれ？",
    "choices": [
      "X線",
      "赤外線",
      "紫外線",
      "ガンマ線"
    ],
    "answer": 1,
    "explanation": "遠方の初期銀河の光は宇宙の膨張によって波長の長い赤外線へと引き伸ばされます。ジェイムズ・ウェッブ宇宙望遠鏡は直径約6.5メートルの金色の鏡で赤外線を捉え、初期宇宙を観測します。",
    "hint": "可視光線より波長が長く、塵の雲を見通して熱源を捉えやすい光です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ジェイムズ・ウェッブ宇宙望遠鏡」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%82%A7%E3%82%A4%E3%83%A0%E3%82%BA%E3%83%BB%E3%82%A6%E3%82%A7%E3%83%83%E3%83%96%E5%AE%87%E5%AE%99%E6%9C%9B%E9%81%A0%E9%8F%A1#:~:text=%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E8%88%AA%E7%A9%BA%E5%AE%87%E5%AE%99%E5%B1%80,%E8%B5%A4%E5%A4%96%E7%B7%9A%E8%A6%B3%E6%B8%AC%E7%94%A8%E5%AE%87%E5%AE%99%E6%9C%9B%E9%81%A0%E9%8F%A1%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "ast-ohsumi-first-japan-satellite",
    "category": "天文",
    "prompt": "1970年2月に東京大学宇宙航空研究所が打ち上げに\n成功した、日本初の人工衛星の名前はどれ？",
    "choices": [
      "きく",
      "ひまわり",
      "はやぶさ",
      "おおすみ"
    ],
    "answer": 3,
    "explanation": "おおすみはL-4Sロケット5号機で打ち上げられ、日本はソ連・米国・フランスに次ぎ世界で4番目に自力で人工衛星を軌道投入した国となりました。名は鹿児島県の半島の地名に由来します。",
    "hint": "内之浦宇宙空間観測所がある鹿児島県の半島の名前から付けられました。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「おおすみ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%8A%E3%81%8A%E3%81%99%E3%81%BF#:~:text=1970%E5%B9%B42%E6%9C%8811%E6%97%A5%E3%81%AB%E6%9D%B1%E4%BA%AC%E5%A4%A7%E5%AD%A6%E5%AE%87%E5%AE%99%E8%88%AA%E7%A9%BA%E7%A0%94%E7%A9%B6%E6%89%80,%E6%97%A5%E6%9C%AC%E6%9C%80%E5%88%9D%E3%81%AE%E4%BA%BA%E5%B7%A5%E8%A1%9B%E6%98%9F%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "ast-tereshkova-first-woman",
    "category": "天文",
    "prompt": "1963年にボストーク6号に搭乗し、\n人類初の女性宇宙飛行士となったソ連の人物は誰？",
    "choices": [
      "サリー・ライド",
      "向井千秋",
      "ワレンチナ・テレシコワ",
      "スベトラーナ・サビツカヤ"
    ],
    "answer": 2,
    "explanation": "テレシコワは1963年6月に単独で宇宙へ飛び立ち、約70時間かけて地球を48周しました。飛行中の無線交信で使ったコールサイン「チャイカ（かもめ）」でも広く親しまれました。",
    "hint": "「私はかもめ」という交信の言葉で知られる人物です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ワレンチナ・テレシコワ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AF%E3%83%AC%E3%83%B3%E3%83%81%E3%83%8A%E3%83%BB%E3%83%86%E3%83%AC%E3%82%B7%E3%82%B3%E3%83%AF#%E5%AE%87%E5%AE%99%E9%A3%9B%E8%A1%8C:~:text=%E3%83%86%E3%83%AC%E3%82%B7%E3%82%B3%E3%83%AF%E3%81%AF%E3%83%9C%E3%82%B9%E3%83%88%E3%83%BC%E3%82%AF6%E5%8F%B7%E3%81%AB%E5%8D%98%E7%8B%AC%E6%90%AD%E4%B9%97%E3%81%97%E3%81%A670%E6%99%82%E9%96%9350%E5%88%86%E3%81%A7%E5%9C%B0%E7%90%83%E3%82%9248%E5%91%A8%E3%81%99%E3%82%8B%E8%BB%8C%E9%81%93%E9%A3%9B%E8%A1%8C%E3%82%92%E8%A1%8C%E3%81%84"
    }
  },
  {
    "id": "ast-akiyama-first-japanese-space",
    "category": "天文",
    "prompt": "1990年にソ連のソユーズ宇宙船に搭乗し、\n日本人として初めて宇宙飛行を行った人物は誰？",
    "choices": [
      "秋山豊寛",
      "毛利衛",
      "若田光一",
      "土井隆雄"
    ],
    "answer": 0,
    "explanation": "当時TBSのジャーナリストだった秋山豊寛は、1990年12月にソユーズTM-11で宇宙ステーション「ミール」へ滞在しました。日本人初の宇宙飛行であり世界初の記者による飛行でした。",
    "hint": "当時テレビ局の記者であり、宇宙から中継リポートを行いました。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「秋山豊寛」",
      "url": "https://ja.wikipedia.org/wiki/%E7%A7%8B%E5%B1%B1%E8%B1%8A%E5%AF%9B#%E6%97%A5%E6%9C%AC%E4%BA%BA%E5%88%9D%E5%AE%87%E5%AE%99%E3%81%B8:~:text=%E3%82%BD%E9%80%A3%E3%81%AE%E3%83%90%E3%82%A4%E3%82%B3%E3%83%8C%E3%83%BC%E3%83%AB%E5%AE%87%E5%AE%99%E5%9F%BA%E5%9C%B0%E3%82%88%E3%82%8A%E5%AE%87%E5%AE%99%E8%88%B9%E3%82%BD%E3%83%A6%E3%83%BC%E3%82%BATM%2D11%E6%90%AD%E4%B9%97%E3%81%AE%E7%A7%8B%E5%B1%B1%E3%81%8C"
    }
  },
  {
    "id": "ast-copernicus-heliocentrism",
    "category": "天文",
    "prompt": "16世紀に『天球の回転について』を著し、\n太陽中心の「地動説」を体系的に提唱した天文学者は？",
    "choices": [
      "クラウディオス・プトレマイオス",
      "ティコ・ブラーエ",
      "エドモンド・ハレー",
      "ニコラウス・コペルニクス"
    ],
    "answer": 3,
    "explanation": "ポーランド出身のコペルニクスは、地球ではなく太陽を中心に惑星が公転する地動説をまとめ1543年の没年に出版しました。価値観の大転換を指す「コペルニクス的転回」の語源でもあります。",
    "hint": "発想の大転換を表す慣用句に名前が残るポーランドの天文学者です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ニコラウス・コペルニクス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8B%E3%82%B3%E3%83%A9%E3%82%A6%E3%82%B9%E3%83%BB%E3%82%B3%E3%83%9A%E3%83%AB%E3%83%8B%E3%82%AF%E3%82%B9#:~:text=%E3%83%9D%E3%83%BC%E3%83%A9%E3%83%B3%E3%83%89%E5%87%BA%E8%BA%AB%E3%81%AE%E5%A4%A9%E6%96%87%E5%AD%A6%E8%80%85%E3%80%82"
    }
  },
  {
    "id": "ast-kepler-elliptical-orbit",
    "category": "天文",
    "prompt": "精密な観測データから、惑星の公転軌道が\n真円ではなく「楕円」であると発見した天文学者は？",
    "choices": [
      "ガリレオ・ガリレイ",
      "ヨハネス・ケプラー",
      "アイザック・ニュートン",
      "クリスティアーン・ホイヘンス"
    ],
    "answer": 1,
    "explanation": "ドイツの天文学者ケプラーは師ティコ・ブラーエが残した火星の膨大な観測記録を解析し、惑星の運動に関する3つの法則を発見しました。これは後のニュートンの万有引力の法則につながりました。",
    "hint": "「惑星運動の三法則」や系外惑星探査機の名に刻まれているドイツ人です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ヨハネス・ケプラー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A8%E3%83%8F%E3%83%8D%E3%82%B9%E3%83%BB%E3%82%B1%E3%83%97%E3%83%A9%E3%83%BC#%E3%82%B1%E3%83%97%E3%83%A9%E3%83%BC%E3%81%AE%E6%B3%95%E5%89%87:~:text=%E6%AD%A3%E7%A2%BA%E3%81%AB%E3%81%AF%E4%B8%87%E6%9C%89%E5%BC%95%E5%8A%9B%E3%81%AF%E6%83%91%E6%98%9F%E3%82%92%E5%A4%AA%E9%99%BD%E7%B3%BB%E4%B8%AD%E5%BF%83%E3%81%AB%E5%BC%95%E3%81%8D%E4%BB%98%E3%81%91%E3%81%A6%E3%81%84%E3%82%8B%E3%81%A0%E3%81%91%E3%81%A7"
    }
  },
  {
    "id": "ast-hubble-expanding-universe",
    "category": "天文",
    "prompt": "遠い銀河ほど速く遠ざかっていることを観測から示し、\n宇宙の膨張を明らかにした米国の天文学者は誰？",
    "choices": [
      "エドウィン・ハッブル",
      "カール・セーガン",
      "パーシヴァル・ローウェル",
      "ジョージ・ガモフ"
    ],
    "answer": 0,
    "explanation": "ハッブルは1929年に銀河の距離と後退速度が比例する関係を発表し、宇宙が膨張していることを実証しました。この法則は現在「ハッブル＝ルメートルの法則」と呼ばれています。",
    "hint": "1990年に打ち上げられた有名な宇宙望遠鏡の由来となった人物です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「エドウィン・ハッブル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%83%89%E3%82%A6%E3%82%A3%E3%83%B3%E3%83%BB%E3%83%8F%E3%83%83%E3%83%96%E3%83%AB#%E3%83%8F%E3%83%83%E3%83%96%E3%83%AB%E3%81%AE%E6%B3%95%E5%89%87:~:text=%E8%B5%A4%E6%96%B9%E5%81%8F%E7%A7%BB%E3%82%92%E5%BE%8C%E9%80%80%E9%80%9F%E5%BA%A6%E3%81%AE%E5%B0%BA%E5%BA%A6%E3%81%A8%E8%80%83%E3%81%88%E3%82%8C%E3%81%B0"
    }
  },
  {
    "id": "ast-herschel-uranus",
    "category": "天文",
    "prompt": "1781年に自作の望遠鏡で、古代から知られた\n5惑星以外で人類初の新惑星「天王星」を発見したのは？",
    "choices": [
      "ジョヴァンニ・カッシーニ",
      "クリスティアーン・ホイヘンス",
      "ウィリアム・ハーシェル",
      "ユルバン・ルヴェリエ"
    ],
    "answer": 2,
    "explanation": "ドイツ出身で英国で活動した音楽家兼天文学者のハーシェルは、1781年に天王星を発見して一躍名声を得ました。さらに太陽光のプリズム実験から「赤外線」を発見した功績でも知られます。",
    "hint": "赤外線の発見者でもあり、妹カロラインとともに観測を行った天文学者です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ウィリアム・ハーシェル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%82%A3%E3%83%AA%E3%82%A2%E3%83%A0%E3%83%BB%E3%83%8F%E3%83%BC%E3%82%B7%E3%82%A7%E3%83%AB#:~:text=%E3%83%89%E3%82%A4%E3%83%84%E3%81%AE%E3%83%8F%E3%83%8E%E3%83%BC%E3%83%95%E3%82%A1%E3%83%BC%E5%87%BA%E8%BA%AB%E3%81%AE%E3%82%A4%E3%82%AE%E3%83%AA%E3%82%B9%E3%81%AE%E5%A4%A9%E6%96%87%E5%AD%A6%E8%80%85%E3%83%BB%E9%9F%B3%E6%A5%BD%E5%AE%B6%E3%83%BB%E6%9C%9B%E9%81%A0%E9%8F%A1%E8%A3%BD%E4%BD%9C%E8%80%85%E3%80%82"
    }
  },
  {
    "id": "ast-messier-catalog",
    "category": "天文",
    "prompt": "彗星と間違えやすい星雲や星団に「M1」「M31」などの\n番号を振った天体カタログを作った天文学者は？",
    "choices": [
      "ピエール＝シモン・ラプラス",
      "シャルル・メシエ",
      "エドモンド・ハレー",
      "ヨハン・ボーデ"
    ],
    "answer": 1,
    "explanation": "フランスの彗星捜索家メシエは、観測中に彗星と見誤りやすい動かない天体を一覧にまとめました。現在110個の天体が収録される「メシエカタログ」は天体観測の定番リストとして愛用されています。",
    "hint": "天体番号の頭文字「M」はこのフランス人天文学者のイニシャルです。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「シャルル・メシエ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%A3%E3%83%AB%E3%83%AB%E3%83%BB%E3%83%A1%E3%82%B7%E3%82%A8#:~:text=%E6%98%9F%E9%9B%B2%E3%83%BB%E6%98%9F%E5%9B%A3%E3%83%BB%E9%8A%80%E6%B2%B3%E3%81%AB%E7%95%AA%E5%8F%B7%E3%82%92%E6%8C%AF%E3%82%8A%E3%80%81%E3%80%8E%E3%83%A1%E3%82%B7%E3%82%A8%E3%82%AB%E3%82%BF%E3%83%AD%E3%82%B0%E3%80%8F%E3%82%92%E4%BD%9C%E3%81%A3%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "ast-newton-reflecting-telescope",
    "category": "天文",
    "prompt": "レンズの色収差を避けるため、凹面鏡を使って光を集める\n実用的な反射望遠鏡を1668年に製作した科学者は？",
    "choices": [
      "ガリレオ・ガリレイ",
      "ロバート・フック",
      "ヨハネス・ケプラー",
      "アイザック・ニュートン"
    ],
    "answer": 3,
    "explanation": "ニュートンは光を鏡で反射させて焦点に集める「ニュートン式反射望遠鏡」を完成させました。色のにじみが起きない反射方式は、現在の大型天文台や宇宙望遠鏡の基本設計に受け継がれています。",
    "hint": "万有引力の法則やプリズムによる光の分散の研究で知られる英国の物理学者です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「アイザック・ニュートン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%A4%E3%82%B6%E3%83%83%E3%82%AF%E3%83%BB%E3%83%8B%E3%83%A5%E3%83%BC%E3%83%88%E3%83%B3#%E5%85%89%E5%AD%A6:~:text=%E5%85%89%E3%81%AE%E3%82%B9%E3%83%9A%E3%82%AF%E3%83%88%E3%83%AB%E5%88%86%E6%9E%90%E3%81%AA%E3%81%A9%E3%81%AE%E6%A5%AD%E7%B8%BE%E3%82%82%E6%AE%8B%E3%81%97%E3%81%9F%E3%81%BB%E3%81%8B%E3%80%81%E3%83%8B%E3%83%A5%E3%83%BC%E3%83%88%E3%83%B3%E5%BC%8F%E5%8F%8D%E5%B0%84%E6%9C%9B%E9%81%A0%E9%8F%A1%E3%82%92%E8%A3%BD%E4%BD%9C%E3%81%97%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "ast-tombaugh-pluto",
    "category": "天文",
    "prompt": "1930年にローウェル天文台で写真乾板を比較し、\n冥王星を発見した米国の天文学者は誰？",
    "choices": [
      "ジェラルド・カイパー",
      "クライド・トンボー",
      "ヘンリエッタ・リービット",
      "マイク・ブラウン"
    ],
    "answer": 1,
    "explanation": "当時24歳だったトンボーは、数日おきに撮影した夜空の写真乾板を交互に見比べて動く小さな点を探し出し冥王星を発見しました。遺灰の一部は探査機ニュー・ホライズンズに積まれました。",
    "hint": "ローウェル天文台に雇われた当時24歳の観測員で、冥王星のハート形地形に名を残します。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「クライド・トンボー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%A9%E3%82%A4%E3%83%89%E3%83%BB%E3%83%88%E3%83%B3%E3%83%9C%E3%83%BC#:~:text=%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E3%81%AE%E5%A4%A9%E6%96%87%E5%AD%A6%E8%80%85%E3%80%82"
    }
  },
  {
    "id": "ast-shibukawa-shunkai-jokyo",
    "category": "天文",
    "prompt": "江戸時代に天体観測を行い、日本人の手による初の暦\n「貞享暦」を作成した天文学者は誰？",
    "choices": [
      "伊能忠敬",
      "関孝和",
      "麻田剛立",
      "渋川春海"
    ],
    "answer": 3,
    "explanation": "渋川春海（安井算哲）は約800年使われ季節とずれていた宣明暦を改めるため観測を重ね、1684年に貞享暦を完成させました。幕府初代天文方に任じられ小説『天地明察』の主人公にもなりました。",
    "hint": "もともとは囲碁の家元の出身で、小説『天地明察』の主人公となった人物です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「渋川春海」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B8%8B%E5%B7%9D%E6%98%A5%E6%B5%B7#:~:text=%E6%B1%9F%E6%88%B8%E6%99%82%E4%BB%A3%E5%89%8D%E6%9C%9F%E3%81%AE%E5%A4%A9%E6%96%87%E6%9A%A6%E5%AD%A6%E8%80%85%E3%80%81%E5%9B%B2%E7%A2%81%E6%A3%8B%E5%A3%AB%E3%80%81%E7%A5%9E%E9%81%93%E5%AE%B6%E3%80%82"
    }
  },
  {
    "id": "ast-astronomical-unit",
    "category": "天文",
    "prompt": "地球と太陽の平均距離（約1億5000万km）を基準とする、\n太陽系内の距離を表す単位はどれ？",
    "choices": [
      "天文単位",
      "パーセク",
      "オングストローム",
      "海里"
    ],
    "answer": 0,
    "explanation": "天文単位（記号au）は2012年の国際天文学連合の決議により、正確に1億4959万7870.7キロメートルと定義されました。惑星や小惑星までの距離を比較する際に広く使われます。",
    "hint": "英語の頭文字をとって「au」と表記される漢字4文字の単位です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「天文単位」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%A9%E6%96%87%E5%8D%98%E4%BD%8D#1976%E5%B9%B4%E3%81%AE%E5%AE%9A%E7%BE%A9:~:text=%E7%B5%90%E6%9E%9C%E3%81%A8%E3%81%97%E3%81%A6%E3%81%93%E3%81%AE%E5%AE%9A%E7%BE%A9%E3%81%AB%E3%81%8A%E3%81%84%E3%81%A6%E3%82%82%E5%A4%A9%E6%96%87%E5%8D%98%E4%BD%8D%E3%81%AF%E5%9C%B0%E7%90%83%E3%81%A8%E5%A4%AA%E9%99%BD%E3%81%AE%E5%B9%B3%E5%9D%87%E8%B7%9D%E9%9B%A2%E3%81%AB%E8%BF%91%E3%81%84%E3%82%82%E3%81%AE%E3%81%A8%E3%81%AA%E3%82%8B"
    }
  },
  {
    "id": "ast-parsec-unit",
    "category": "天文",
    "prompt": "年周視差が1秒角となる距離（約3.26光年）として\n定義される、天文学の距離の単位はどれ？",
    "choices": [
      "天文単位",
      "ケルビン",
      "パーセク",
      "ルーメン"
    ],
    "answer": 2,
    "explanation": "パーセク（記号pc）は視差を表す「パララックス」と秒角を表す「セカンド」を組み合わせた造語です。星や銀河の距離を測る専門的な天文学では、光年よりも頻繁に用いられます。",
    "hint": "英語の「パララックス（視差）」と「セカンド（秒）」を合成した名前です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「パーセク」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%83%BC%E3%82%BB%E3%82%AF#:~:text=%E9%95%B7%E3%81%95%E3%82%92%E8%A1%A8%E3%81%99%E8%A8%88%E9%87%8F%E5%8D%98%E4%BD%8D%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "ast-ecliptic-sun-path",
    "category": "天文",
    "prompt": "地球から見た太陽が、1年をかけて星座の間を\n移動していく天球上の通り道を何と呼ぶ？",
    "choices": [
      "黄道",
      "白道",
      "天の赤道",
      "子午線"
    ],
    "answer": 0,
    "explanation": "黄道は地球の公転面を天球上に投影した大円にあたり、太陽はこの線上を1年かけて1周します。星占いで知られる12の星座はこの通り道に沿って並んでいるため、黄道十二星座と呼ばれます。",
    "hint": "星占いの「十二星座」の前に付く漢字2文字の言葉です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「黄道」",
      "url": "https://ja.wikipedia.org/wiki/%E9%BB%84%E9%81%93#%E6%A6%82%E8%A6%81:~:text=%E3%81%BE%E3%81%9F%E3%80%81%E3%81%93%E3%81%AE%E3%81%A8%E3%81%8D%E5%A4%AA%E9%99%BD%E3%81%8C%E3%81%9D%E3%81%AE%E4%B8%AD%E3%82%92%E9%80%9A%E3%81%A3%E3%81%A6%E3%81%84%E3%81%8F12%E5%80%8B%E3%81%AE%E6%98%9F%E5%BA%A7%E3%82%92%E9%BB%84%E9%81%93%E5%8D%81%E4%BA%8C%E6%98%9F%E5%BA%A7%E3%81%A8%E3%81%84%E3%81%86%E3%80%82"
    }
  },
  {
    "id": "ast-karman-line",
    "category": "天文",
    "prompt": "国際航空連盟（FAI）が地球の大気圏と宇宙空間の\n境界として定めている高度100kmの線を何と呼ぶ？",
    "choices": [
      "ロシュ限界",
      "シュワルツシルト半径",
      "カーマン・ライン",
      "バン・アレン帯"
    ],
    "answer": 2,
    "explanation": "カーマン・ラインは高度100キロメートルに設定されており、この高さでは大気が極めて薄く航空機が揚力で飛べません。ハンガリー出身の航空工学者セオドア・フォン・カルマンに由来します。",
    "hint": "ハンガリー出身の著名な航空工学者の姓にちなんで名付けられた境界線です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「カーマン・ライン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%BC%E3%83%9E%E3%83%B3%E3%83%BB%E3%83%A9%E3%82%A4%E3%83%B3#:~:text=%E5%9B%BD%E9%9A%9B%E8%88%AA%E7%A9%BA%E9%80%A3%E7%9B%9F%20(FAI)%20%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E5%AE%9A%E3%82%81%E3%82%89%E3%82%8C"
    }
  },
  {
    "id": "ast-cosmological-redshift",
    "category": "天文",
    "prompt": "地球から遠ざかる銀河の光を観測したとき、\n光の波長が長い側へ引き伸ばされる現象を何と呼ぶ？",
    "choices": [
      "青方偏移",
      "赤方偏移",
      "回折現象",
      "偏光現象"
    ],
    "answer": 1,
    "explanation": "遠ざかる救急車のサイレン音が低く聞こえるドップラー効果と同じく、遠ざかる銀河や宇宙膨張で引き伸ばされた光は波長の長い赤い側へずれます。この測定から銀河までの距離を推定できます。",
    "hint": "可視光線の中で波長が最も長い色の名前が頭につく4文字の専門用語です。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「赤方偏移」",
      "url": "https://ja.wikipedia.org/wiki/%E8%B5%A4%E6%96%B9%E5%81%8F%E7%A7%BB#%E5%AE%87%E5%AE%99%E8%AB%96%E7%9A%84%E8%B5%A4%E6%96%B9%E5%81%8F%E7%A7%BB:~:text=%E9%8A%80%E6%B2%B3%E3%82%92%E5%87%BA%E3%81%9F%E5%85%89%E3%81%8C%E5%9C%B0%E7%90%83%E3%81%AB%E5%B1%8A%E3%81%8F%E3%81%BE%E3%81%A7%E3%81%AE,%E3%81%B0%E3%81%95%E3%82%8C%E3%82%8B%E3%81%9F%E3%82%81%E3%81%A7%E3%81%82%E3%82%8B%E3%81%A8%E8%A7%A3%E9%87%88%E3%81%A7%E3%81%8D"
    }
  },
  {
    "id": "ast-habitable-zone",
    "category": "天文",
    "prompt": "恒星の周囲で、惑星の表面に液体の水が安定して\n存在できる温度条件を満たす領域を何と呼ぶ？",
    "choices": [
      "アステロイドベルト",
      "カイパーベルト",
      "コロナ領域",
      "ハビタブルゾーン"
    ],
    "answer": 3,
    "explanation": "ハビタブルゾーン（生命居住可能領域）は、恒星に近すぎて水が蒸発することも、遠すぎて凍りつくこともない絶妙な距離帯を指します。太陽系外で地球型生命を探す際の重要な指標です。",
    "hint": "英語で「居住可能な領域」を意味し、「ゴルディロックス・ゾーン」とも呼ばれます。",
    "art": "moon",
    "reference": {
      "title": "Wikipedia「ハビタブルゾーン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%93%E3%82%BF%E3%83%96%E3%83%AB%E3%82%BE%E3%83%BC%E3%83%B3#%E6%AD%B4%E5%8F%B2:~:text=%E5%8D%81%E5%88%86%E3%81%AB%E5%A4%A7%E3%81%8D%E3%81%AA%E5%A4%A9%E4%BD%93%E4%B8%8A%E3%81%AB%E6%B6%B2%E4%BD%93,zone%E3%80%8D%E3%81%A8%E3%81%84%E3%81%86%E7%94%A8%E8%AA%9E%E3%82%92"
    }
  },
  {
    "id": "geo-turkey-capital",
    "category": "地理",
    "prompt": "アジアとヨーロッパにまたがるトルコの首都は、\n次のうちどれ？",
    "choices": [
      "イスタンブール",
      "アンカラ",
      "イズミル",
      "アンタルヤ"
    ],
    "answer": 1,
    "explanation": "トルコの首都はアナトリア半島中央部に位置するアンカラです。最大都市はイスタンブールですが、1923年の共和国建国時にアンカラが首都となりました。",
    "hint": "最大都市はイスタンブールですが、首都は内陸部の都市に置かれています。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「アンカラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%B3%E3%82%AB%E3%83%A9#%E6%AD%B4%E5%8F%B2:~:text=1923%E5%B9%B4%E3%81%AB%E5%85%B1%E5%92%8C%E5%88%B6%E3%82%92%E5%AE%A3%E8%A8%80%E3%81%97%E3%81%A6%E3%82%A2%E3%83%B3%E3%82%AB%E3%83%A9%E3%82%92%E9%A6%96%E9%83%BD%E3%81%A8%E3%81%99%E3%82%8B%E3%83%88%E3%83%AB%E3%82%B3%E5%85%B1%E5%92%8C%E5%9B%BD%E3%81%8C%E6%A8%B9%E7%AB%8B%E3%81%95%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "geo-canada-capital",
    "category": "地理",
    "prompt": "北アメリカに位置するカナダの首都は、\n次のうちどれ？",
    "choices": [
      "トロント",
      "バンクーバー",
      "オタワ",
      "モントリオール"
    ],
    "answer": 2,
    "explanation": "カナダの首都はオンタリオ州南東部に位置するオタワです。1857年にイギリスのヴィクトリア女王によって首都に選定されました。",
    "hint": "トロントやバンクーバーよりも東側にあり、川沿いに連邦議会議事堂が建つ都市です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「オタワ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%82%BF%E3%83%AF#%E6%A6%82%E8%A6%81:~:text=%E3%82%AB%E3%83%8A%E3%83%80%E3%81%AB%E3%81%AF%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E3%81%AE%E9%A6%96%E9%83%BD%E3%83%AF%E3%82%B7%E3%83%B3%E3%83%88%E3%83%B3D.C.%E3%81%A8%E3%81%AF%E9%81%95%E3%81%84%E3%80%81%E9%80%A3%E9%82%A6%E6%94%BF%E5%BA%9C%E3%81%AE%E7%89%B9%E5%88%A5%E5%9C%B0%E5%8C%BA"
    }
  },
  {
    "id": "geo-new-zealand-capital",
    "category": "地理",
    "prompt": "ニュージーランドの首都であり、独立国の首都として\n世界最南端に位置する都市は、次のうちどれ？",
    "choices": [
      "ウェリントン",
      "オークランド",
      "クライストチャーチ",
      "ダニーデン"
    ],
    "answer": 0,
    "explanation": "ニュージーランドの首都は北島南端のウェリントンです。南緯約41度に位置し、主権国家の首都として世界で最も南にあります。",
    "hint": "最大都市はオークランドですが、首都は北島の南端の海峡沿いにあります。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ウェリントン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%82%A7%E3%83%AA%E3%83%B3%E3%83%88%E3%83%B3#:~:text=%E3%83%8B%E3%83%A5%E3%83%BC%E3%82%B8%E3%83%BC%E3%83%A9%E3%83%B3%E3%83%89%E5%8C%97%E5%B3%B6%E3%81%AE%E5%8D%97%E7%AB%AF%E3%81%AB%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "geo-switzerland-bern",
    "category": "地理",
    "prompt": "連邦政府や議会が置かれているスイスの\n連邦都市（事実上の首都）は、次のうちどれ？",
    "choices": [
      "チューリッヒ",
      "ジュネーブ",
      "バーゼル",
      "ベルン"
    ],
    "answer": 3,
    "explanation": "スイスは憲法上の首都を定めていませんが、連邦政府が置かれるベルンが事実上の首都です。旧市街はユネスコ世界文化遺産に登録されています。",
    "hint": "クマにまつわる伝説や地名の由来があり、アーレ川に囲まれた旧市街で知られる都市です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ベルン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%99%E3%83%AB%E3%83%B3#%E4%B8%96%E7%95%8C%E9%81%BA%E7%94%A3:~:text=1983%E5%B9%B4%E3%81%AB%E6%97%A7%E5%B8%82%E8%A1%97%E3%81%8C,%E3%81%A8%E3%81%97%E3%81%A6%E7%99%BB%E9%8C%B2%E3%81%95%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "geo-iceland-reykjavik",
    "category": "地理",
    "prompt": "独立国の首都の中で、世界最北に位置する\nアイスランドの都市は、次のうちどれ？",
    "choices": [
      "オスロ",
      "ヘルシンキ",
      "レイキャヴィーク",
      "ストックホルム"
    ],
    "answer": 2,
    "explanation": "アイスランドの首都レイキャヴィークは北緯約64度に位置し、独立国の首都として世界最北です。地熱を利用した暖房や温泉でも知られます。",
    "hint": "北極圏にほど近い北大西洋の島国にあり、「煙の湾」という意味の名を持つ都市です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「レイキャヴィーク」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AC%E3%82%A4%E3%82%AD%E3%83%A3%E3%83%B4%E3%82%A3%E3%83%BC%E3%82%AF#%E6%A6%82%E8%A6%81:~:text=%E9%A6%96%E9%83%BD%E3%81%A8%E3%81%97%E3%81%A6%E3%81%AF%E4%B8%96%E7%95%8C%E6%9C%80%E5%8C%97%E3%81%AE%E5%8C%97%E7%B7%AF64%E5%BA%A68%E5%88%86%E3%81%AB%E4%BD%8D%E7%BD%AE%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "geo-morocco-capital",
    "category": "地理",
    "prompt": "北アフリカに位置するモロッコの首都は、\n次のうちどれ？",
    "choices": [
      "カサブランカ",
      "ラバト",
      "マラケシュ",
      "フェズ"
    ],
    "answer": 1,
    "explanation": "モロッコの首都は大西洋沿岸に位置するラバトです。商業の中心であるカサブランカと混同されやすいですが、王宮や政府機関はラバトにあります。",
    "hint": "映画で有名なカサブランカより少し北東の大西洋岸にある都市です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ラバト」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A9%E3%83%90%E3%83%88#:~:text=%E4%BA%BA%E5%8F%A3%E3%81%A7%E3%81%AF%E3%83%A2%E3%83%AD%E3%83%83%E3%82%B3%E6%9C%80%E5%A4%A7%E3%81%AE%E5%95%86%E6%A5%AD%E9%83%BD%E5%B8%82%E3%82%AB%E3%82%B5%E3%83%96%E3%83%A9%E3%83%B3%E3%82%AB%E3%81%AA%E3%81%A9%E3%81%AB%E6%AC%A1%E3%81%8E%E7%AC%AC5%E4%BD%8D%E3%81%AE%E9%83%BD%E5%B8%82%E3%81%A8%E3%81%97%E3%81%A6"
    }
  },
  {
    "id": "geo-pakistan-capital",
    "category": "地理",
    "prompt": "南アジアに位置するパキスタンの首都は、\n次のうちどれ？",
    "choices": [
      "イスラマバード",
      "カラチ",
      "ラホール",
      "ペシャーワル"
    ],
    "answer": 0,
    "explanation": "パキスタンの首都は1960年代に建設された計画都市イスラマバードです。以前はアラビア海に面した最大都市カラチが首都でした。",
    "hint": "かつての首都カラチから移転するため、国の北部に新たに造られた計画都市です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「イスラマバード」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%82%B9%E3%83%A9%E3%83%9E%E3%83%90%E3%83%BC%E3%83%89#%E6%AD%B4%E5%8F%B2:~:text=%E9%A6%96%E9%83%BD%E3%81%AF%E3%82%AB%E3%83%A9%E3%83%81%E3%81%AB%E7%BD%AE%E3%81%8B%E3%82%8C%E3%81%9F%E3%81%8C"
    }
  },
  {
    "id": "geo-vietnam-capital",
    "category": "地理",
    "prompt": "東南アジアのインドシナ半島東部に位置する\nベトナムの首都は、次のうちどれ？",
    "choices": [
      "ホーチミン",
      "ダナン",
      "フエ",
      "ハノイ"
    ],
    "answer": 3,
    "explanation": "ベトナムの首都は北部の紅河デルタに位置するハノイです。南部の商業都市ホーチミン市に対し、ハノイは政治と文化の中心地となっています。",
    "hint": "ベトナム北部に位置し、かつて「タンロン（昇龍）」とも呼ばれた千年以上の歴史を持つ都市です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ハノイ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%8E%E3%82%A4#:~:text=%E6%9D%B1%E5%8D%97%E3%82%A2%E3%82%B8%E3%82%A2%E6%9C%89%E6%95%B0%E3%81%AE%E4%B8%96%E7%95%8C%E9%83%BD%E5%B8%82%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "geo-danube-countries",
    "category": "地理",
    "prompt": "ヨーロッパを流れ、世界で最も多くの国\n（10か国）を通過する川は、次のうちどれ？",
    "choices": [
      "ライン川",
      "ドナウ川",
      "ヴォルガ川",
      "セーヌ川"
    ],
    "answer": 1,
    "explanation": "ドイツの黒い森に発し黒海へ注ぐドナウ川は、ウィーンやブダペストなど4つの首都を含む10か国を流れ、流域国数が世界最多の国際河川です。",
    "hint": "オーストリアのウィーンやハンガリーのブダペストを通る、「美しく青き」の名曲でも有名な川です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ドナウ川」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%89%E3%83%8A%E3%82%A6%E5%B7%9D#:~:text=%E4%B8%AD%E6%AC%A7%E3%83%BB%E6%9D%B1%E6%AC%A710%E3%83%B6%E5%9B%BD%E4%BB%A5%E4%B8%8A%E3%82%92%E9%80%9A%E3%81%A3%E3%81%A6%E9%BB%92%E6%B5%B7%E3%81%AB%E6%B3%A8%E3%81%90%E5%9B%BD%E9%9A%9B%E6%B2%B3%E5%B7%9D%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "geo-caspian-sea",
    "category": "地理",
    "prompt": "「海」の名が付いていますが、世界で最も\n面積が大きい湖（塩湖）は、次のうちどれ？",
    "choices": [
      "アラル海",
      "黒海",
      "カスピ海",
      "紅海"
    ],
    "answer": 2,
    "explanation": "中央アジアと東ヨーロッパの境にあるカスピ海は、面積約37万平方kmの世界最大の湖です。キャビアで知られるチョウザメの生息地でもあります。",
    "hint": "ロシアやイラン、カザフスタンなど5か国に囲まれ、日本の国土とほぼ同じ広さを持つ塩湖です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「カスピ海」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%82%B9%E3%83%94%E6%B5%B7#:~:text=%E4%B8%AD%E5%A4%AE%E3%82%A2%E3%82%B8%E3%82%A2%E3%81%A8%E6%9D%B1%E3%83%A8%E3%83%BC%E3%83%AD%E3%83%83%E3%83%91%E3%81%AE%E5%A2%83%E7%95%8C%E3%81%AB%E3%81%82%E3%82%8B%E5%A1%A9%E6%B9%96%E3%81%A7%E3%80%81%E9%9D%A2%E7%A9%8D%E3%81%AF%E6%97%A5%E6%9C%AC%E3%81%A8%E3%81%BB%E3%81%BC%E5%90%8C%E3%81%98%E4%B8%96%E7%95%8C%E6%9C%80%E5%A4%A7%E3%81%AE%E6%B9%96%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "geo-lake-baikal",
    "category": "地理",
    "prompt": "最大水深が1642mに達し、\n世界で最も深い湖は、次のうちどれ？",
    "choices": [
      "バイカル湖",
      "タンガニーカ湖",
      "チチカカ湖",
      "ヴィクトリア湖"
    ],
    "answer": 0,
    "explanation": "ロシアのシベリア南部にあるバイカル湖は、最大水深1642mで世界最深の湖です。貯水量は世界の地表淡水の約2割を占めるとされます。",
    "hint": "ロシアのシベリア地方に位置し、固有種のアザラシが棲む「シベリアの真珠」と呼ばれる湖です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「バイカル湖」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%82%A4%E3%82%AB%E3%83%AB%E6%B9%96#%E6%A6%82%E8%A6%81:~:text=%E6%B7%A1%E6%B0%B4%E6%B9%96%E3%81%A7%E6%AF%94%E8%BC%83%E3%81%97%E3%81%9F%E5%A0%B4%E5%90%88%E3%80%81%E9%9D%A2%E7%A9%8D%E3%81%AF%E4%B8%96%E7%95%8C%E6%9C%80%E5%A4%A7%E3%81%AE%E3%82%B9%E3%83%9A%E3%83%AA%E3%82%AA%E3%83%AB%E6%B9%96%E3%81%AB%E3%81%AF%E5%8F%8A%E3%81%B0%E3%81%AA%E3%81%84%E3%82%82%E3%81%AE%E3%81%AE"
    }
  },
  {
    "id": "geo-lake-superior",
    "category": "地理",
    "prompt": "北アメリカの五大湖の中で、\n最も面積が大きい湖は、次のうちどれ？",
    "choices": [
      "ミシガン湖",
      "ヒューロン湖",
      "エリー湖",
      "スペリオル湖"
    ],
    "answer": 3,
    "explanation": "アメリカとカナダの国境にあるスペリオル湖は、面積約8万2100平方kmで五大湖最大です。北海道とほぼ同じ広さを持つ巨大な淡水湖です。",
    "hint": "五大湖のうち最も北西に位置し、英語で「より上・優れた」を意味する名を持つ湖です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「スペリオル湖」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%9A%E3%83%AA%E3%82%AA%E3%83%AB%E6%B9%96#%E6%A6%82%E8%A6%81:~:text=%E3%81%82%E3%82%8A%E3%80%81%E3%83%81%E3%82%A7%E3%82%B3%E5%85%B1%E5%92%8C%E5%9B%BD%E3%81%AE%E5%9B%BD%E5%9C%9F%E3%82%88%E3%82%8A%E3%82%82%E5%A4%A7%E3%81%8D%E3%81%8F%E3%80%81%E5%8C%97%E6%B5%B7%E9%81%93%E6%9C%AC%E5%B3%B6%E3%81%AE%E9%9D%A2%E7%A9%8D%E3%82%88%E3%82%8A%E5%A4%A7%E3%81%8D%E3%81%84%E3%80%82"
    }
  },
  {
    "id": "geo-angel-falls",
    "category": "地理",
    "prompt": "ベネズエラのギアナ高地にあり、落差が\n979mと世界一高い滝は、次のうちどれ？",
    "choices": [
      "ナイアガラの滝",
      "エンジェルフォール",
      "イグアスの滝",
      "ヨセミテ滝"
    ],
    "answer": 1,
    "explanation": "エンジェルフォールは、テーブルマウンテンのアウヤンテプイから流れ落ちる世界最高落差の滝です。あまりの高さのため水は途中で霧状になります。",
    "hint": "テーブルマウンテンの頂上から流れ落ち、1933年に発見したアメリカ人飛行士の名に由来します。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「エンジェルフォール」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%83%B3%E3%82%B8%E3%82%A7%E3%83%AB%E3%83%95%E3%82%A9%E3%83%BC%E3%83%AB#:~:text=%E3%82%AE%E3%82%A2%E3%83%8A%E9%AB%98%E5%9C%B0%E6%9C%80%E5%A4%A7%E3%81%AE%E3%83%86%E3%83%97%E3%82%A4,%E3%82%A2%E3%82%A6%E3%83%A4%E3%83%B3%E3%83%86%E3%83%97%E3%82%A4%E3%81%8B%E3%82%89%E6%B5%81%E3%82%8C%E8%90%BD%E3%81%A1%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "geo-iguazu-falls",
    "category": "地理",
    "prompt": "アルゼンチンとブラジルの国境に位置する、\n世界三大瀑布のひとつは、次のうちどれ？",
    "choices": [
      "ナイアガラの滝",
      "ヴィクトリアの滝",
      "イグアスの滝",
      "カイエチュールの滝"
    ],
    "answer": 2,
    "explanation": "イグアスの滝は、大小270以上の滝が連なる南米屈指の大瀑布です。中でも「悪魔の喉笛」と呼ばれる落差約80mの地点は圧倒的な迫力です。",
    "hint": "「悪魔の喉笛」と呼ばれる巨大な滝壺があり、先住民の言葉で「大いなる水」を意味します。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「イグアスの滝」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%82%B0%E3%82%A2%E3%82%B9%E3%81%AE%E6%BB%9D#:~:text=%E5%8D%97%E7%B1%B3%E5%A4%A7%E9%99%B8%E3%81%AE%E3%82%A2%E3%83%AB%E3%82%BC%E3%83%B3%E3%83%81%E3%83%B3%20(80%25)%E3%81%A8%E3%83%96%E3%83%A9%E3%82%B8%E3%83%AB(20%25)%E3%81%AE%E4%BA%8C%E5%9B%BD%E3%81%AB%E3%81%BE%E3%81%9F%E3%81%8C%E3%82%8B%E4%B8%96%E7%95%8C%E6%9C%80%E5%A4%A7%E3%81%AE%E6%BB%9D%E3%80%82"
    }
  },
  {
    "id": "geo-victoria-falls",
    "category": "地理",
    "prompt": "ザンビアとジンバブエの国境にあり、現地語で\n「雷鳴のとどろく煙」を意味する滝はどれ？",
    "choices": [
      "ヴィクトリアの滝",
      "イグアスの滝",
      "ナイアガラの滝",
      "エンジェルフォール"
    ],
    "answer": 0,
    "explanation": "ザンベジ川にかかるヴィクトリアの滝は、現地語で「モシ・オア・トゥンヤ」と呼ばれます。1855年に探検家リビングストンが英国女王にちなみ命名しました。",
    "hint": "アフリカのザンベジ川にあり、当時のイギリス女王の名前にちなんで名付けられた世界三大瀑布です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ヴィクトリアの滝」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%B4%E3%82%A3%E3%82%AF%E3%83%88%E3%83%AA%E3%82%A2%E3%81%AE%E6%BB%9D#%E3%83%B4%E3%82%A3%E3%82%AF%E3%83%88%E3%83%AA%E3%82%A2%E3%81%AE%E6%BB%9D:~:text=%E3%82%B6%E3%83%B3%E3%83%99%E3%82%B8%E5%B7%9D%E3%81%8C%E3%82%B6%E3%83%B3%E3%83%93%E3%82%A2%E3%81%A8%E3%82%B8%E3%83%B3%E3%83%90%E3%83%96%E3%82%A8%E3%81%AE%E5%9B%BD%E5%A2%83%E3%81%AB%E3%81%AA%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8B%E3%82%89"
    }
  },
  {
    "id": "geo-yangtze-river",
    "category": "地理",
    "prompt": "チベット高原に源流を持ち、\nアジアで最も長い川は、次のうちどれ？",
    "choices": [
      "黄河",
      "メコン川",
      "インダス川",
      "長江"
    ],
    "answer": 3,
    "explanation": "中国を西から東へ流れる長江は、全長約6300kmでアジア最長の河川です。河口付近には中国最大の商業都市・上海が発展しています。",
    "hint": "かつて下流域が「揚子江」とも呼ばれ、上海の近くで東シナ海に注ぐ中国の大河です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「長江」",
      "url": "https://ja.wikipedia.org/wiki/%E9%95%B7%E6%B1%9F#:~:text=%E9%9D%92%E6%B5%B7%E7%9C%81%E3%81%AE%E3%82%BF%E3%83%B3%E3%83%A9%E5%B1%B1%E8%84%88%E3%81%8B%E3%82%89%E3%83%81%E3%83%99%E3%83%83%E3%83%88%E9%AB%98%E5%8E%9F"
    }
  },
  {
    "id": "geo-lake-titicaca",
    "category": "地理",
    "prompt": "ペルーとボリビアの国境にまたがり、\n標高約3810mに位置するアンデス山中の湖はどれ？",
    "choices": [
      "マラカイボ湖",
      "チチカカ湖",
      "ポオポ湖",
      "マナグア湖"
    ],
    "answer": 1,
    "explanation": "チチカカ湖は汽船が航行可能な湖として世界最高所にあることで知られます。湖上にはトトラという葦で造られた浮島で暮らす人々もいます。",
    "hint": "インカ帝国発祥の伝説が残る湖で、葦（トトラ）で造られた浮島があることで有名です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「チチカカ湖」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%83%81%E3%82%AB%E3%82%AB%E6%B9%96#:~:text=%E5%8D%97%E7%B1%B3%E5%A4%A7%E9%99%B8%E3%81%AE%E3%82%A2%E3%83%B3%E3%83%87%E3%82%B9%E5%B1%B1%E8%84%88%E3%81%AE%E3%83%9A%E3%83%AB%E3%83%BC%E5%8D%97%E9%83%A8%E3%81%A8%E3%83%9C%E3%83%AA%E3%83%93%E3%82%A2%E8%A5%BF%E9%83%A8%E3%81%AB%E3%81%BE%E3%81%9F%E3%81%8C%E3%82%8B%E6%B7%A1%E6%B0%B4%E6%B9%96%E3%80%82"
    }
  },
  {
    "id": "geo-nile-mediterranean",
    "category": "地理",
    "prompt": "エジプトの首都カイロを貫き、広大な三角州を経て\n地中海へ注ぐアフリカの大河は、次のうちどれ？",
    "choices": [
      "ナイル川",
      "コンゴ川",
      "ニジェール川",
      "ザンベジ川"
    ],
    "answer": 0,
    "explanation": "アフリカ大陸北東部を北へ流れるナイル川は、古代エジプト文明を育みました。青ナイルと白ナイルがスーダンのハルツームで合流して北上します。",
    "hint": "古代ギリシャの歴史家ヘロドトスが「エジプトはこの川の賜物」と評した大河です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ナイル川」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8A%E3%82%A4%E3%83%AB%E5%B7%9D#:~:text=%E3%82%A2%E3%83%95%E3%83%AA%E3%82%AB%E5%A4%A7%E9%99%B8%E5%8C%97%E6%9D%B1%E9%83%A8%E3%82%92%E6%A6%82%E3%81%AD%E5%8C%97%E3%81%B8%E3%81%A8%E6%B5%81%E3%82%8C%E5%9C%B0%E4%B8%AD%E6%B5%B7%E3%81%AB%E6%B3%A8%E3%81%90%E3%80%81%E3%82%A2%E3%83%95%E3%83%AA%E3%82%AB%E5%A4%A7%E9%99%B8%E3%81%A7%E6%9C%80%E9%95%B7%E7%B4%9A%E3%81%AE%E6%B2%B3%E5%B7%9D%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "geo-andes-range",
    "category": "地理",
    "prompt": "南アメリカ大陸の西岸を南北約7000kmにわたって\n縦断する、世界最長の陸上山脈はどれ？",
    "choices": [
      "ロッキー山脈",
      "ヒマラヤ山脈",
      "アンデス山脈",
      "アルプス山脈"
    ],
    "answer": 2,
    "explanation": "アンデス山脈はベネズエラからチリ南部まで続く世界最長の陸上山脈です。マチュ・ピチュやインカ帝国の遺跡もこの山脈の中に築かれました。",
    "hint": "ペルーやチリなど南米7か国を貫き、マチュ・ピチュ遺跡が築かれた大山脈です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「アンデス山脈」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%B3%E3%83%87%E3%82%B9%E5%B1%B1%E8%84%88#:~:text=km%E3%81%AB%E3%82%8F%E3%81%9F%E3%82%8B%E4%B8%96%E7%95%8C%E6%9C%80%E9%95%B7%E3%81%AE%E9%80%A3%E7%B6%9A%E3%81%97%E3%81%9F"
    }
  },
  {
    "id": "geo-kilimanjaro",
    "category": "地理",
    "prompt": "標高5895mのアフリカ大陸最高峰\nキリマンジャロがある国は、次のうちどれ？",
    "choices": [
      "ケニア",
      "エチオピア",
      "ウガンダ",
      "タンザニア"
    ],
    "answer": 3,
    "explanation": "キリマンジャロはタンザニア北東部、ケニアとの国境近くに位置する独立峰です。赤道に近いものの、標高が高いため山頂付近には氷河が残っています。",
    "hint": "東アフリカに位置し、セレンゲティ国立公園やザンジバル島でも知られる国です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「キリマンジャロ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AD%E3%83%AA%E3%83%9E%E3%83%B3%E3%82%B8%E3%83%A3%E3%83%AD#%E5%9C%B0%E7%90%86:~:text=%E5%8C%97%E9%BA%93%E3%81%8B%E3%82%89%E6%9D%B1%E9%BA%93%E3%81%AB%E3%81%8B%E3%81%91%E3%81%A6%E3%82%BF%E3%83%B3%E3%82%B6%E3%83%8B%E3%82%A2%E3%81%A8%E3%82%B1%E3%83%8B%E3%82%A2%E3%81%AE%E5%9B%BD%E5%A2%83%E7%B7%9A%E3%81%8C%E8%B5%B0%E3%81%A3%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "geo-mont-blanc",
    "category": "地理",
    "prompt": "フランスとイタリアの国境に位置する、\nアルプス山脈の最高峰は、次のうちどれ？",
    "choices": [
      "マッターホルン",
      "モンブラン",
      "アイガー",
      "ユングフラウ"
    ],
    "answer": 1,
    "explanation": "標高約4800mのモンブランはアルプス山脈の最高峰です。フランス語で「白い山」を意味し、同名の栗のケーキの由来にもなりました。",
    "hint": "フランス語で「白い山」を意味し、栗を使った洋菓子の名前にもなっている山です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「モンブラン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%B3%E3%83%96%E3%83%A9%E3%83%B3#:~:text=%E3%83%95%E3%83%A9%E3%83%B3%E3%82%B9%E3%81%A8%E3%82%A4%E3%82%BF%E3%83%AA%E3%82%A2%E3%81%AE%E5%9B%BD%E5%A2%83%E3%81%AB%E4%BD%8D%E7%BD%AE%E3%81%99%E3%82%8B"
    }
  },
  {
    "id": "geo-atacama-desert",
    "category": "地理",
    "prompt": "チリ北部を中心に広がり、極地を除いて地球上で\n最も乾燥した砂漠は、次のうちどれ？",
    "choices": [
      "アタカマ砂漠",
      "カラハリ砂漠",
      "ナミブ砂漠",
      "ソノラ砂漠"
    ],
    "answer": 0,
    "explanation": "アンデス山脈と寒流のペルー海流の影響で雨雲ができにくいアタカマ砂漠は、極地を除き世界一乾燥しています。晴天率が高く国際天文台も設置されています。",
    "hint": "南アメリカ太平洋岸にあり、澄んだ夜空を活かしてアルマ望遠鏡などの天文台が置かれています。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「アタカマ砂漠」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%BF%E3%82%AB%E3%83%9E%E7%A0%82%E6%BC%A0#%E6%A6%82%E8%AA%AC:~:text=%E3%83%81%E3%83%AA%E6%B2%96%E5%90%88%E3%81%AE%E5%AF%92%E6%B5%81%E3%81%AE%E5%BD%B1%E9%9F%BF%E3%81%AB%E5%8A%A0%E3%81%88"
    }
  },
  {
    "id": "geo-gobi-desert",
    "category": "地理",
    "prompt": "モンゴル南部から中国北部にかけて広がり、\n岩石や砂利が多いことで知られる砂漠はどれ？",
    "choices": [
      "タクラマカン砂漠",
      "カラクム砂漠",
      "ゴビ砂漠",
      "ルブアルハリ砂漠"
    ],
    "answer": 2,
    "explanation": "ゴビ砂漠はアジア最大級の砂漠で、モンゴル語で草木がほとんど生えない荒地を指します。恐竜化石の宝庫としても世界的に有名です。",
    "hint": "東アジア内陸部に広がり、春に日本へ飛来する黄砂の発生源の一つとしても知られます。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ゴビ砂漠」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B4%E3%83%93%E7%A0%82%E6%BC%A0#:~:text=%E4%B8%AD%E5%9B%BD%E3%81%AE%E5%86%85%E3%83%A2%E3%83%B3%E3%82%B4%E3%83%AB%E8%87%AA%E6%B2%BB%E5%8C%BA%E3%81%8B%E3%82%89%E3%83%A2%E3%83%B3%E3%82%B4%E3%83%AB%E5%8D%97%E9%83%A8%E3%81%AB%E3%81%8B%E3%81%91%E3%81%A6%E5%BA%83%E3%81%8C%E3%82%8B%E7%A0%82%E6%BC%A0%E3%80%82"
    }
  },
  {
    "id": "geo-uluru",
    "category": "地理",
    "prompt": "オーストラリア中央部にそびえ、かつて\n「エアーズロック」と呼ばれていた一枚岩はどれ？",
    "choices": [
      "ウェーブ・ロック",
      "デビルズ・タワー",
      "ピナクルズ",
      "ウルル"
    ],
    "answer": 3,
    "explanation": "先住民アナング族の聖地であるウルルは、周囲約9.4km・高さ約348mの巨大な砂岩の一枚岩です。太陽の角度により赤く色を変える景観で知られます。",
    "hint": "オーストラリア先住民の言葉による名称で、世界複合遺産の一部となっています。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ウルル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%83%AB%E3%83%AB#%E4%BA%BA%E3%81%8C%E9%96%A2%E3%82%8F%E3%82%8B%E6%AD%B4%E5%8F%B2:~:text=%E3%82%A6%E3%83%AB%E3%83%AB%E3%81%AE%E6%89%80%E6%9C%89%E6%A8%A9%E3%81%AF%E3%82%AA%E3%83%BC%E3%82%B9%E3%83%88%E3%83%A9%E3%83%AA%E3%82%A2%E6%94%BF%E5%BA%9C%E3%81%8B%E3%82%89%E6%9C%AC%E6%9D%A5%E3%81%AE%E6%89%80%E6%9C%89%E8%80%85%E3%81%A7%E3%81%82%E3%82%8B%E3%81%93%E3%81%AE%E5%9C%B0%E5%9F%9F%E3%81%AE%E5%85%88%E4%BD%8F%E6%B0%91"
    }
  },
  {
    "id": "geo-tibetan-plateau",
    "category": "地理",
    "prompt": "平均標高が4000mを超え、世界で最も面積が\n大きく標高も高い高原は、次のうちどれ？",
    "choices": [
      "デカン高原",
      "チベット高原",
      "モンゴル高原",
      "アナトリア高原"
    ],
    "answer": 1,
    "explanation": "ヒマラヤ山脈の北側に広がるチベット高原は、面積約250万平方km・平均標高約4500mに達します。長江やメコン川などアジアの大河の源流です。",
    "hint": "インドプレートとユーラシアプレートの衝突で隆起し、「世界の屋根」とも称される高原です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「チベット高原」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%83%99%E3%83%83%E3%83%88%E9%AB%98%E5%8E%9F#%E8%A6%8F%E6%A8%A1:~:text=%E9%9D%A2%E7%A9%8D%E7%B4%84250%E4%B8%87%E5%B9%B3%E6%96%B9%E3%82%AD%E3%83%AD%E3%83%A1%E3%83%BC%E3%83%88%E3%83%AB%EF%BC%88%E6%97%A5%E6%9C%AC%E3%81%AE%E5%9B%BD%E5%9C%9F%E9%9D%A2%E7%A9%8D%E3%81%AE%E7%B4%846%E5%80%8D%EF%BC%89%E3%80%82"
    }
  },
  {
    "id": "geo-mauna-kea",
    "category": "地理",
    "prompt": "太平洋の海底の麓から測ると高さが1万mを超える、\nハワイ島の火山は、次のうちどれ？",
    "choices": [
      "マウナ・ケア",
      "キラウエア火山",
      "ダイヤモンドヘッド",
      "ハレアカラ"
    ],
    "answer": 0,
    "explanation": "ハワイ島のマウナ・ケアは海抜4205mですが、海底からの比高は約1万200mに達します。山頂付近には日本の「すばる望遠鏡」などが並んでいます。",
    "hint": "ハワイ語で「白い山」を意味し、日本の「すばる望遠鏡」など各国の天文台が置かれています。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「マウナ・ケア」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%82%A6%E3%83%8A%E3%83%BB%E3%82%B1%E3%82%A2#%E5%9C%B0%E5%8B%A2:~:text=%E5%B1%B1%E9%A0%82%E4%BB%98%E8%BF%91%E3%81%AE%E6%A8%99%E9%AB%983970%20m%E3%81%AE%E5%9C%B0%E7%82%B9%E3%81%AB%E3%81%AF%E3%83%AF%E3%82%A4%E3%82%A2%E3%82%A6%E6%B9%96"
    }
  },
  {
    "id": "geo-aconcagua",
    "category": "地理",
    "prompt": "アルゼンチンのチリ国境付近に位置する、\n南アメリカ大陸の最高峰は、次のうちどれ？",
    "choices": [
      "デナリ",
      "コトパクシ",
      "アコンカグア",
      "チンボラソ"
    ],
    "answer": 2,
    "explanation": "標高約6961mのアコンカグアは、南アメリカ大陸および南半球・西半球の最高峰です。アジア以外で最も高い山としても知られています。",
    "hint": "標高約6961mで、アジア以外では世界で最も標高が高い七大陸最高峰の一つです。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「アコンカグア」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%B3%E3%83%B3%E3%82%AB%E3%82%B0%E3%82%A2#:~:text=%E3%81%BE%E3%81%9F%E3%82%A2%E3%82%B8%E3%82%A2%E5%B7%9E%E4%BB%A5%E5%A4%96%E3%80%81%E5%8D%97%E5%8D%8A%E7%90%83%E3%81%A7%E3%81%AE%E6%9C%80%E9%AB%98%E5%B3%B0%E3%81%A7%E3%82%82%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "geo-greenland-island",
    "category": "地理",
    "prompt": "大陸を除き、世界で最も面積が大きい島は、\n次のうちどれ？",
    "choices": [
      "ニューギニア島",
      "ボルネオ島",
      "マダガスカル島",
      "グリーンランド"
    ],
    "answer": 3,
    "explanation": "北大西洋と北極海に挟まれたグリーンランドは、面積約216万平方kmの世界最大の島です。デンマーク王国の自治領で、国土の約8割が氷床に覆われています。",
    "hint": "デンマークの自治領で、大部分が厚い氷に覆われているにもかかわらず「緑の島」の名を持ちます。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「グリーンランド」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%83%AA%E3%83%BC%E3%83%B3%E3%83%A9%E3%83%B3%E3%83%89#:~:text=%E5%8C%97%E6%A5%B5%E6%B5%B7%E3%81%A8%E5%8C%97%E5%A4%A7%E8%A5%BF%E6%B4%8B%E3%81%AE%E9%96%93%E3%81%AB%E3%81%82%E3%82%8B%E4%B8%96%E7%95%8C%E6%9C%80%E5%A4%A7%E3%81%AE%E5%B3%B6%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "geo-gibraltar-strait",
    "category": "地理",
    "prompt": "スペインとモロッコを隔て、大西洋と地中海を\n結ぶ海峡は、次のうちどれ？",
    "choices": [
      "ドーバー海峡",
      "ホルムズ海峡",
      "ジブラルタル海峡",
      "メッシーナ海峡"
    ],
    "answer": 2,
    "explanation": "ジブラルタル海峡は最も狭い部分の幅が約14kmで、地中海と大西洋をつなぐ唯一の自然水路です。北岸にはイギリス領ジブラルタルがあります。",
    "hint": "イベリア半島の南端に位置し、晴れた日には対岸のアフリカ大陸が望める海峡です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ジブラルタル海峡」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%96%E3%83%A9%E3%83%AB%E3%82%BF%E3%83%AB%E6%B5%B7%E5%B3%A1#%E6%A6%82%E8%A6%81:~:text=%E8%A5%BF%E3%81%AE%E5%A4%A7%E8%A5%BF%E6%B4%8B%E3%81%A8%E6%9D%B1%E3%81%AE%E5%9C%B0%E4%B8%AD%E6%B5%B7%EF%BC%88%E3%82%A2%E3%83%AB%E3%83%9C%E3%83%A9%E3%83%B3%E6%B5%B7%EF%BC%89%E3%82%92%E3%81%A4%E3%81%AA%E3%81%90%E5%9B%BD%E9%9A%9B%E6%B5%B7%E5%B3%A1%E3%81%A8%E3%81%97%E3%81%A6"
    }
  },
  {
    "id": "geo-bering-strait",
    "category": "地理",
    "prompt": "ロシアとアメリカ（アラスカ）の間で、ユーラシア大陸と\n北アメリカ大陸を隔てる海峡はどれ？",
    "choices": [
      "ベーリング海峡",
      "マゼラン海峡",
      "デービス海峡",
      "トレス海峡"
    ],
    "answer": 0,
    "explanation": "ベーリング海峡は幅約85kmの浅い海峡で、中央付近を国際日付変更線が通ります。氷期には陸続きとなり、人類が北米へ渡ったルートとされます。",
    "hint": "北極海と太平洋を結び、氷河期には陸橋となって人類や動物が渡ったとされる海峡です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ベーリング海峡」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%99%E3%83%BC%E3%83%AA%E3%83%B3%E3%82%B0%E6%B5%B7%E5%B3%A1#%E6%A6%82%E8%A6%81:~:text=%E3%83%AD%E3%82%B7%E3%82%A2%E4%BA%BA%E6%8E%A2%E6%A4%9C%E5%AE%B6%E3%81%AE%E3%82%BB%E3%83%9F%E3%83%A8%E3%83%B3%E3%83%BB%E3%83%87%E3%82%B8%E3%83%8B%E3%83%A7%E3%83%95,%E6%B5%B7%E5%B3%A1%E3%81%A8%E3%81%AF%E8%AA%8D%E8%AD%98%E3%81%97%E3%81%AA%E3%81%8B%E3%81%A3%E3%81%9F%E3%81%9F%E3%82%81"
    }
  },
  {
    "id": "geo-malacca-strait",
    "category": "地理",
    "prompt": "マレー半島とスマトラ島の間を通り、インド洋と\n南シナ海を結ぶ海上交通の要衝はどれ？",
    "choices": [
      "スンダ海峡",
      "ホルムズ海峡",
      "ロンボク海峡",
      "マラッカ海峡"
    ],
    "answer": 3,
    "explanation": "マラッカ海峡は中東と東アジアを結ぶ世界有数の海上交易路です。南東の出口には国際貿易港として栄えるシンガポールが位置しています。",
    "hint": "シンガポールやマレーシアに面し、日本の原油輸入タンカーの多くが通過する海峡です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「マラッカ海峡」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%A9%E3%83%83%E3%82%AB%E6%B5%B7%E5%B3%A1#:~:text=%E5%8D%97%E6%9D%B1%E7%AB%AF%E3%81%A7%E6%8E%A5%E7%B6%9A%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B%E3%82%B7%E3%83%B3%E3%82%AC%E3%83%9D%E3%83%BC%E3%83%AB,%E6%B5%B7%E4%B8%8A%E4%BA%A4%E9%80%9A%E4%B8%8A%E3%81%AE%E8%A6%81%E8%A1%9D%E3%81%A8%E3%81%AA%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "geo-bosphorus-strait",
    "category": "地理",
    "prompt": "トルコのイスタンブールを貫き、ヨーロッパ側と\nアジア側を隔てる海峡は、次のうちどれ？",
    "choices": [
      "ダーダネルス海峡",
      "ボスポラス海峡",
      "オトラント海峡",
      "ケルチ海峡"
    ],
    "answer": 1,
    "explanation": "黒海とマルマラ海を結ぶボスポラス海峡は、全長約30km・最狭部約700mの狭い海峡です。橋や海底鉄道トンネルで欧州側とアジア側が結ばれています。",
    "hint": "黒海とマルマラ海をつなぎ、イスタンブール市街を東西の2大陸に分けている海峡です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ボスポラス海峡」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9C%E3%82%B9%E3%83%9D%E3%83%A9%E3%82%B9%E6%B5%B7%E5%B3%A1#:~:text=%E3%82%92%E9%9A%94%E3%81%A6%E3%82%8B%E6%B5%B7%E5%B3%A1%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "geo-arabian-peninsula",
    "category": "地理",
    "prompt": "サウジアラビアやイエメンなどが位置する、\n世界で最も面積が大きい半島は、次のうちどれ？",
    "choices": [
      "インド半島",
      "スカンディナヴィア半島",
      "アラビア半島",
      "イベリア半島"
    ],
    "answer": 2,
    "explanation": "面積約320万平方kmのアラビア半島は世界最大の半島です。紅海・アラビア海・ペルシャ湾に囲まれ、大部分を砂漠が占めています。",
    "hint": "紅海とペルシャ湾に挟まれ、豊富な石油資源で知られる西アジアの巨大な半島です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「アラビア半島」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%A9%E3%83%93%E3%82%A2%E5%8D%8A%E5%B3%B6#%E5%9C%B0%E7%90%86:~:text=%E3%82%B5%E3%82%A6%E3%82%B8%E3%82%A2%E3%83%A9%E3%83%93%E3%82%A2%E3%81%AF%E3%82%A2%E3%83%A9%E3%83%93%E3%82%A2%E5%8D%8A%E5%B3%B6%E3%81%AE80%25%E3%81%AE%E9%9D%A2%E7%A9%8D%E3%82%92%E5%8D%A0%E3%82%81%E3%81%A6%E3%81%84%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "geo-borneo-three-countries",
    "category": "地理",
    "prompt": "インドネシア・マレーシア・ブルネイの3か国が\n領土を分け合う、東南アジア最大の島はどれ？",
    "choices": [
      "ボルネオ島",
      "ニューギニア島",
      "スマトラ島",
      "ジャワ島"
    ],
    "answer": 0,
    "explanation": "ボルネオ島（カリマンタン島）は世界で3番目に大きい島で、3つの独立国に分割領有されている唯一の島です。オランウータンの生息地としても知られます。",
    "hint": "インドネシア側では「カリマンタン」と呼ばれ、熱帯雨林とオランウータンで有名な島です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ボルネオ島」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9C%E3%83%AB%E3%83%8D%E3%82%AA%E5%B3%B6#:~:text=%E6%9D%B1%E5%8D%97%E3%82%A2%E3%82%B8%E3%82%A2%E3%81%AE%E5%B3%B6%E3%80%82"
    }
  },
  {
    "id": "geo-sargasso-sea",
    "category": "地理",
    "prompt": "北大西洋にあり、海流に囲まれて陸岸を持たない\n世界で唯一の海は、次のうちどれ？",
    "choices": [
      "カリブ海",
      "アドリア海",
      "ティレニア海",
      "サルガッソ海"
    ],
    "answer": 3,
    "explanation": "サルガッソ海はメキシコ湾流など4つの海流に囲まれた海域で、周囲に陸地がありません。海面に浮遊する海藻ホンダワラの仲間にちなんで名付けられました。",
    "hint": "バミューダ諸島の周辺に広がり、海藻が漂う静かな海域でウナギの産卵場としても知られます。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「サルガッソ海」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%83%AB%E3%82%AC%E3%83%83%E3%82%BD%E6%B5%B7#:~:text=%E5%8C%97%E5%A4%A7%E8%A5%BF%E6%B4%8B%E6%B5%B7%E6%B5%81%E3%80%81%E3%82%AB%E3%83%8A%E3%83%AA%E3%82%A2%E6%B5%B7%E6%B5%81"
    }
  },
  {
    "id": "geo-hormuz-strait",
    "category": "地理",
    "prompt": "イランとオマーンの間にあり、ペルシャ湾と\nオマーン湾を結ぶ原油輸送の要衝はどれ？",
    "choices": [
      "バブ・エル・マンデブ海峡",
      "ホルムズ海峡",
      "ジブラルタル海峡",
      "マラッカ海峡"
    ],
    "answer": 1,
    "explanation": "ホルムズ海峡は中東産原油の多くが通過する戦略的に極めて重要な海峡です。最も狭い部分の幅は約33kmしかなく、国際経済への影響が大きい海域です。",
    "hint": "ペルシャ湾の出入り口にあたり、世界の石油輸送の大動脈と呼ばれる海峡です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ホルムズ海峡」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9B%E3%83%AB%E3%83%A0%E3%82%BA%E6%B5%B7%E5%B3%A1#%E3%82%A2%E3%83%96%E3%83%80%E3%83%93%E5%8E%9F%E6%B2%B9%E3%83%91%E3%82%A4%E3%83%97%E3%83%A9%E3%82%A4%E3%83%B3:~:text=%E3%83%9B%E3%83%AB%E3%83%A0%E3%82%BA%E6%B5%B7%E5%B3%A1%E3%81%AF%E5%8E%9F%E6%B2%B9%E8%BC%B8%E5%87%BA%E3%81%AE%E8%A6%81%E8%A1%9D%E3%81%A7%E3%81%82%E3%82%8B%E3%81%9F%E3%82%81"
    }
  },
  {
    "id": "geo-madagascar-island",
    "category": "地理",
    "prompt": "アフリカ大陸の南東のインド洋に浮かび、\nキツネザルなど固有種が多い世界4位の大きさの島はどれ？",
    "choices": [
      "スリランカ島",
      "タスマニア島",
      "マダガスカル島",
      "ソコトラ島"
    ],
    "answer": 2,
    "explanation": "モザンビーク海峡を隔ててアフリカ大陸の東にあるマダガスカル島は、長期間孤立していたため動植物の多くが固有種です。島全体が一つの国家になっています。",
    "hint": "アフリカ大陸からモザンビーク海峡を隔てた巨大な島国で、バオバブの並木道が有名です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「マダガスカル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%80%E3%82%AC%E3%82%B9%E3%82%AB%E3%83%AB#:~:text=%E3%82%A2%E3%83%95%E3%83%AA%E3%82%AB%E5%A4%A7%E9%99%B8%E3%81%AE%E5%8D%97%E6%9D%B1%E6%B5%B7%E5%B2%B8%E9%83%A8,%E5%91%A8%E8%BE%BA%E3%81%AE%E5%B3%B6%E3%80%85%E3%81%8B%E3%82%89%E3%81%AA%E3%82%8B%E5%B3%B6%E5%9B%BD%E3%80%82"
    }
  },
  {
    "id": "geo-dover-strait",
    "category": "地理",
    "prompt": "イギリスとフランスを隔て、海底に英仏海峡トンネルが\n通る海峡は、次のうちどれ？",
    "choices": [
      "ジブラルタル海峡",
      "カテガット海峡",
      "セントジョージ海峡",
      "ドーバー海峡"
    ],
    "answer": 3,
    "explanation": "ドーバー海峡はイギリス海峡の最も狭い部分で、最狭部の幅は約33kmです。フランス側ではカレー海峡と呼ばれ、高速列車ユーロスターが海底を通過します。",
    "hint": "フランスでは「カレー海峡」と呼ばれ、白い断崖絶壁やユーロスターの海底トンネルで有名です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ドーバー海峡」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%89%E3%83%BC%E3%83%90%E3%83%BC%E6%B5%B7%E5%B3%A1#%E6%A6%82%E8%A6%81:~:text=%E3%82%AB%E3%83%AC%E3%83%BC%E9%96%93%E3%81%AB%E8%8B%B1%E4%BB%8F%E6%B5%B7%E5%B3%A1%E3%83%88%E3%83%B3%E3%83%8D%E3%83%AB%E3%81%8C%E9%96%8B%E9%80%9A%E3%81%97"
    }
  },
  {
    "id": "geo-tropic-of-cancer",
    "category": "地理",
    "prompt": "夏至の日の正午に太陽が真上に来る、\n北緯約23度26分の緯線を何と呼ぶ？",
    "choices": [
      "北回帰線",
      "北極圏",
      "本初子午線",
      "南回帰線"
    ],
    "answer": 0,
    "explanation": "北回帰線は地球の地軸の傾きによって決まる北緯約23度26分の緯線で、太陽が天頂に達する北限です。台湾やメキシコ、エジプトなどを通過します。",
    "hint": "太陽が北上して南へ「折り返す」限界の緯線で、台湾の嘉義などを通過しています。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「北回帰線」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8C%97%E5%9B%9E%E5%B8%B0%E7%B7%9A#:~:text=%E5%8C%97%E7%B7%AF23%E5%BA%A626%E5%88%8621%E7%A7%92%E3%81%AB%E4%BD%8D%E7%BD%AE%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "geo-international-date-line",
    "category": "地理",
    "prompt": "太平洋の経度180度付近に沿って引かれ、\n東から西へ越えると日付が1日進む線はどれ？",
    "choices": [
      "本初子午線",
      "日付変更線",
      "標準時子午線",
      "国際緯度基準線"
    ],
    "answer": 1,
    "explanation": "日付変更線は経度180度を基準に、同じ島国や陸地で日付が分かれないよう一部折れ曲がって設定されています。日本からハワイへ西から東へ越えると1日戻ります。",
    "hint": "日本とハワイの間など太平洋上を南北に走り、同じ国の中で日付がずれないよう屈曲しています。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「国際日付変更線」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9B%BD%E9%9A%9B%E6%97%A5%E4%BB%98%E5%A4%89%E6%9B%B4%E7%B7%9A#%E3%82%B4%E3%83%AB%E3%82%B413:~:text=%E6%97%A5%E4%BB%98%E5%A4%89%E6%9B%B4%E7%B7%9A%EF%BC%88%E7%B5%8C%E5%BA%A6180%E5%BA%A6%EF%BC%89%E3%81%AB%E3%81%BB%E3%81%A9%E8%BF%91%E3%81%84"
    }
  },
  {
    "id": "geo-utc-japan-offset",
    "category": "地理",
    "prompt": "日本標準時（JST）は、\n協定世界時（UTC）より何時間進んでいる？",
    "choices": [
      "7時間",
      "8時間",
      "9時間",
      "10時間"
    ],
    "answer": 2,
    "explanation": "地球は24時間で360度、つまり1時間で経度15度自転します。日本標準時は東経135度を基準としているため、135÷15でUTCより9時間進んでいます。",
    "hint": "東経135度の子午線を基準としており、経度15度ごとに1時間の時差が生じます。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「日本標準時」",
      "url": "https://ja.wikipedia.org/wiki/%E6%97%A5%E6%9C%AC%E6%A8%99%E6%BA%96%E6%99%82#:~:text=%E7%B7%8F%E5%8B%99%E7%9C%81%E6%89%80%E7%AE%A1%E3%81%AE%E5%9B%BD%E7%AB%8B%E7%A0%94%E7%A9%B6%E9%96%8B%E7%99%BA%E6%B3%95%E4%BA%BA%E6%83%85%E5%A0%B1%E9%80%9A%E4%BF%A1%E7%A0%94%E7%A9%B6%E6%A9%9F%E6%A7%8B,%E3%81%99%E3%81%AA%E3%82%8F%E3%81%A1UTC%2B9%EF%BC%89%E3%82%92%E3%82%82%E3%81%A3%E3%81%A6"
    }
  },
  {
    "id": "geo-akashi-meridian",
    "category": "地理",
    "prompt": "日本標準時の基準となる東経135度の子午線が通る\n「時のまち」として有名な兵庫県の市はどれ？",
    "choices": [
      "姫路市",
      "西宮市",
      "尼崎市",
      "明石市"
    ],
    "answer": 3,
    "explanation": "兵庫県明石市には東経135度子午線が通っており、その直上に明石市立天文科学館が建てられています。なお同子午線は国内の12市を通過しています。",
    "hint": "瀬戸内海に面し、淡路島と結ぶ世界有数の吊り橋や名物の玉子焼きでも知られる市です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「明石市」",
      "url": "https://ja.wikipedia.org/wiki/%E6%98%8E%E7%9F%B3%E5%B8%82#%E6%A6%82%E8%A6%81:~:text=%E6%97%A5%E6%9C%AC%E6%A8%99%E6%BA%96%E6%99%82%E3%81%AF%E6%98%8E%E6%B2%BB%E5%88%9D%E6%9C%9F%E3%81%AF%E4%BA%AC%E9%83%BD%E3%83%BB%E4%BC%8F%E8%A6%8B%E3%82%92%E5%9F%BA%E6%BA%96%E5%9C%B0%E7%82%B9%E3%81%A8%E3%81%97%E3%81%9F%E3%81%8C"
    }
  },
  {
    "id": "geo-koppen-climate",
    "category": "地理",
    "prompt": "植生の分布に着目し、世界の気候を熱帯・乾燥帯・\n温帯・亜寒帯・寒帯の5つに大別した分類法はどれ？",
    "choices": [
      "ケッペンの気候区分",
      "アリソフの気候区分",
      "ソーンスウェイトの気候区分",
      "ビューフォート風力階級"
    ],
    "answer": 0,
    "explanation": "ドイツの気候学者ウラジミール・ケッペンが考案した分類法は、気温と降水量から世界の気候をA〜Eの記号で示し、現代の地理教育でも広く使われます。",
    "hint": "ドイツの気候学者の名に由来し、熱帯を「A」、温帯を「C」などアルファベットで表します。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ケッペンの気候区分」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B1%E3%83%83%E3%83%9A%E3%83%B3%E3%81%AE%E6%B0%97%E5%80%99%E5%8C%BA%E5%88%86#:~:text=%E3%83%89%E3%82%A4%E3%83%84%E3%81%AE%E6%B0%97%E5%80%99%E5%AD%A6%E8%80%85%E3%82%A6%E3%83%A9%E3%82%B8%E3%83%9F%E3%83%BC%E3%83%AB%E3%83%BB%E3%83%9A%E3%83%BC%E3%82%BF%E3%83%BC%E3%83%BB%E3%82%B1%E3%83%83%E3%83%9A%E3%83%B3%E3%81%8C"
    }
  },
  {
    "id": "geo-mediterranean-climate",
    "category": "地理",
    "prompt": "夏は乾燥して晴れが多く、冬に雨が降るのが\n特徴の温帯気候は、次のうちどれ？",
    "choices": [
      "西岸海洋性気候",
      "地中海性気候",
      "温暖湿潤気候",
      "サバナ気候"
    ],
    "answer": 1,
    "explanation": "地中海性気候（Cs）はイタリアやギリシャのほか、米カリフォルニア州などに見られます。夏の乾燥に強いオリーブやブドウ、柑橘類の栽培が盛んです。",
    "hint": "イタリアやギリシャなどの沿岸が代表例で、オリーブやブドウの栽培が盛んな気候です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「地中海性気候」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9C%B0%E4%B8%AD%E6%B5%B7%E6%80%A7%E6%B0%97%E5%80%99#%E7%94%A3%E6%A5%AD%E3%81%AE%E7%89%B9%E8%89%B2:~:text=%E3%81%93%E3%81%AE%E6%B0%97%E5%80%99%E5%8C%BA%E3%81%A7%E3%81%AF%E5%A4%8F%E3%81%AE%E4%B9%BE%E7%87%A5%E3%82%92%E5%88%A9%E7%94%A8%E3%81%97%E3%81%9F%E8%80%90%E5%B9%B2%E6%80%A7%E3%81%AE%E6%A8%B9%E6%9C%A8%E6%80%A7%E4%BD%9C%E7%89%A9%EF%BC%88%E3%82%AA%E3%83%AA%E3%83%BC%E3%83%96%E3%82%84%E3%83%96%E3%83%89%E3%82%A6%E3%81%AA%E3%81%A9%EF%BC%89"
    }
  },
  {
    "id": "geo-china-single-timezone",
    "category": "地理",
    "prompt": "東西に約5000kmもの広大な国土を持ちながら、\n全国で単一の標準時（UTC+8）を採用している国はどれ？",
    "choices": [
      "ロシア",
      "カナダ",
      "ブラジル",
      "中国"
    ],
    "answer": 3,
    "explanation": "中国は地理的には5つの時間帯にまたがりますが、1949年以降は首都に基づく北京時間（UTC+8）に統一されています。西部では日の出が非常に遅くなります。",
    "hint": "北京時間を全国共通の公式標準時としており、日本との時差は全土で1時間となっています。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「中国標準時」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E6%A8%99%E6%BA%96%E6%99%82#%E6%B2%BF%E9%9D%A9:~:text=%E4%B8%AD%E8%8F%AF%E4%BA%BA%E6%B0%91%E5%85%B1%E5%92%8C%E5%9B%BD%E3%81%A7%E3%81%AF%E4%B8%AD%E5%8E%9F%E6%A8%99%E6%BA%96%E6%99%82%E9%96%93%E3%82%92%E3%80%8C%E5%8C%97%E4%BA%AC%E6%99%82%E9%96%93%E3%80%8D%E3%81%AB%E6%94%B9%E7%A7%B0%E3%81%97"
    }
  },
  {
    "id": "geo-lesotho-enclave",
    "category": "地理",
    "prompt": "国土の周囲すべてを南アフリカ共和国に\n囲まれている内陸国は、次のうちどれ？",
    "choices": [
      "レソト",
      "エスワティニ",
      "ボツワナ",
      "ナミビア"
    ],
    "answer": 0,
    "explanation": "レソトは国土全体が標高1400m以上の高地にあり、「天空の王国」とも呼ばれます。周囲を1か国だけに囲まれた世界でも珍しい完全内陸国の一つです。",
    "hint": "アフリカ南部にあり、国土の最低標高が世界一高いことから「天空の王国」とも呼ばれます。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「レソト」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AC%E3%82%BD%E3%83%88#:~:text=%E5%91%A8%E5%9B%B2%E3%82%92%E5%8D%97%E3%82%A2%E3%83%95%E3%83%AA%E3%82%AB%E5%85%B1%E5%92%8C%E5%9B%BD%E3%81%AB%E5%9B%B2%E3%81%BE%E3%82%8C%E3%81%9F%E4%B8%96%E7%95%8C%E6%9C%80%E5%8D%97%E3%81%AE%E5%86%85%E9%99%B8%E5%9B%BD%E3%81%A7%E3%80%81%E9%A6%96%E9%83%BD%E3%81%AF%E3%83%9E%E3%82%BB%E3%83%AB%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "geo-san-marino-enclave",
    "category": "地理",
    "prompt": "イタリア半島の中に位置し、周囲すべてをイタリアに\n囲まれている世界最古級の共和国はどれ？",
    "choices": [
      "モナコ",
      "アンドラ",
      "サンマリノ",
      "リヒテンシュタイン"
    ],
    "answer": 2,
    "explanation": "サンマリノ共和国は面積約61平方kmの小国で、4世紀初頭の建国伝承を持ちます。ティターノ山の歴史地区はユネスコ世界遺産に登録されています。",
    "hint": "面積約61平方kmで、イタリア北東部のティターノ山周辺に広がる独立国です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「サンマリノ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%83%B3%E3%83%9E%E3%83%AA%E3%83%8E#%E6%AD%B4%E5%8F%B2:~:text=%E3%83%9C%E3%83%AB%E3%82%B4%E3%83%BB%E3%83%9E%E3%83%83%E3%82%B8%E3%83%A7%E3%83%BC%E3%83%AC%E5%B8%82%E3%81%AA%E3%81%A9%E3%81%AE%E4%B8%80%E9%83%A8%E3%81%8C%E3%83%A6%E3%83%8D%E3%82%B9%E3%82%B3%E3%81%AE%E4%B8%96%E7%95%8C%E9%81%BA%E7%94%A3%EF%BC%88%E6%96%87%E5%8C%96%E9%81%BA%E7%94%A3%EF%BC%89%E3%81%AB%E7%99%BB%E9%8C%B2%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "geo-double-landlocked",
    "category": "地理",
    "prompt": "海へ出るために最低2回は国境を越える「二重内陸国」は、\nウズベキスタンとどこの国？",
    "choices": [
      "スイス",
      "リヒテンシュタイン",
      "ルクセンブルク",
      "アンドラ"
    ],
    "answer": 1,
    "explanation": "二重内陸国は自国も隣接国もすべて内陸国である国を指し、世界でウズベキスタンとリヒテンシュタインの2か国だけです。後者はスイスとオーストリアに挟まれています。",
    "hint": "スイスとオーストリアという2つの内陸国に挟まれた、ヨーロッパの小さな公国です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「内陸国」",
      "url": "https://ja.wikipedia.org/wiki/%E5%86%85%E9%99%B8%E5%9B%BD#%E4%BA%8C%E9%87%8D%E5%86%85%E9%99%B8%E5%9B%BD:~:text=%E7%8F%BE%E5%9C%A8%E4%B8%96%E7%95%8C%E3%81%AB%E3%81%82%E3%82%8B%E4%BA%8C%E9%87%8D%E5%86%85%E9%99%B8%E5%9B%BD%E3%81%AF%E3%80%81%E3%83%AA%E3%83%92%E3%83%86%E3%83%B3%E3%82%B7%E3%83%A5%E3%82%BF%E3%82%A4%E3%83%B3%E3%81%A8%E3%82%A6%E3%82%BA%E3%83%99%E3%82%AD%E3%82%B9%E3%82%BF%E3%83%B3%E3%81%AE%E4%BA%8C%E3%81%A4%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "geo-great-barrier-reef",
    "category": "地理",
    "prompt": "オーストラリア北東岸に沿って2000km以上続き、\n宇宙からも確認できる世界最大のサンゴ礁地帯はどれ？",
    "choices": [
      "ベリーズのバリアリーフ",
      "ニューカレドニアのラグーン",
      "モルディブ諸島",
      "グレート・バリア・リーフ"
    ],
    "answer": 3,
    "explanation": "グレート・バリア・リーフはクイーンズランド州沖に広がる世界最大級のサンゴ礁群です。1981年に世界自然遺産に登録され、多様な海洋生物が暮らします。",
    "hint": "ケアンズなどが観光の拠点となっており、英語で「偉大な防壁の礁」を意味する世界遺産です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「グレートバリアリーフ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%83%AC%E3%83%BC%E3%83%88%E3%83%90%E3%83%AA%E3%82%A2%E3%83%AA%E3%83%BC%E3%83%95#:~:text=%E3%82%AA%E3%83%BC%E3%82%B9%E3%83%88%E3%83%A9%E3%83%AA%E3%82%A2%E5%A4%A7%E9%99%B8%E5%8C%97%E6%9D%B1%E5%B2%B8%E3%81%AB%E5%BA%83%E3%81%8C%E3%82%8B%E4%B8%96%E7%95%8C%E6%9C%80%E5%A4%A7%E3%81%AE%E3%82%B5%E3%83%B3%E3%82%B4%E7%A4%81%E5%9C%B0%E5%B8%AF"
    }
  },
  {
    "id": "geo-galapagos-ecuador",
    "category": "地理",
    "prompt": "ゾウガメやウミイグアナなど独自の生態系で知られる\nガラパゴス諸島は、どの国の領土？",
    "choices": [
      "ペルー",
      "エクアドル",
      "チリ",
      "コロンビア"
    ],
    "answer": 1,
    "explanation": "太平洋上の赤道直下に浮かぶガラパゴス諸島はエクアドル領です。ダーウィンが進化論の着想を得た地とされ、1978年に最初の世界遺産の一つに選ばれました。",
    "hint": "南アメリカ北西部に位置し、国名がスペイン語で「赤道」を意味する国です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ガラパゴス諸島」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AC%E3%83%A9%E3%83%91%E3%82%B4%E3%82%B9%E8%AB%B8%E5%B3%B6#%E5%9C%B0%E7%90%86:~:text=%E3%82%A8%E3%82%AF%E3%82%A2%E3%83%89%E3%83%AB%E6%9C%AC%E5%9C%9F%E3%81%8B%E3%82%89%E5%A4%AA%E5%B9%B3%E6%B4%8B,%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E6%9D%B1%E9%83%A8%E5%9C%B0%E5%8C%BA%E3%81%8C%E8%AA%95%E7%94%9F%E3%81%97%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "geo-grand-canyon",
    "category": "地理",
    "prompt": "アメリカのアリゾナ州にあり、コロラド川の浸食によって\n削り出された巨大な峡谷は、次のうちどれ？",
    "choices": [
      "グランド・キャニオン",
      "ヨセミテ渓谷",
      "モニュメント・バレー",
      "ブライスキャニオン"
    ],
    "answer": 0,
    "explanation": "グランド・キャニオンは全長約446km・最大深度約1800mに達する大峡谷です。断崖の露出した地層から約20億年に及ぶ地球の歴史をたどることができます。",
    "hint": "約20億年分の地層がむき出しになった世界自然遺産で、英語で「偉大な峡谷」を意味します。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「グランド・キャニオン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%83%A9%E3%83%B3%E3%83%89%E3%83%BB%E3%82%AD%E3%83%A3%E3%83%8B%E3%82%AA%E3%83%B3#:~:text=%E3%82%B3%E3%83%AD%E3%83%A9%E3%83%89%E9%AB%98%E5%8E%9F%E3%81%8C%E9%95%B7%E5%B9%B4%E3%81%AE%E3%82%B3%E3%83%AD%E3%83%A9%E3%83%89%E5%B7%9D%E3%81%AB%E3%82%88%E3%82%8B%E6%B5%B8%E9%A3%9F%E4%BD%9C%E7%94%A8%E3%81%A7%E5%89%8A%E3%82%8A%E5%87%BA%E3%81%95%E3%82%8C%E3%81%9F%E5%9C%B0%E5%BD%A2%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "geo-yellowstone-park",
    "category": "地理",
    "prompt": "1872年に指定された、世界で最初の国立公園として\n知られるアメリカの自然保護区はどれ？",
    "choices": [
      "ヨセミテ国立公園",
      "エバーグレーズ国立公園",
      "イエローストーン国立公園",
      "セコイア国立公園"
    ],
    "answer": 2,
    "explanation": "ワイオミング州を中心に広がるイエローストーン国立公園は世界初の国立公園です。オールド・フェイスフルなどの間欠泉や熱水泉が多数存在します。",
    "hint": "間欠泉や色鮮やかな熱水泉「グランド・プリズマティック・スプリング」で有名な公園です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「イエローストーン国立公園」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%82%A8%E3%83%AD%E3%83%BC%E3%82%B9%E3%83%88%E3%83%BC%E3%83%B3%E5%9B%BD%E7%AB%8B%E5%85%AC%E5%9C%92#:~:text=1872%E5%B9%B4%E3%81%AB%E4%B8%96%E7%95%8C%E5%88%9D%E3%81%AE%E5%9B%BD%E7%AB%8B%E5%85%AC%E5%9C%92%E3%81%AB%E6%8C%87%E5%AE%9A%E3%81%95%E3%82%8C%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "geo-bolivia-uyuni",
    "category": "地理",
    "prompt": "雨季になると水面が鏡のように空を映す絶景\n「ウユニ塩原」がある南米の国は、次のうちどれ？",
    "choices": [
      "ペルー",
      "チリ",
      "アルゼンチン",
      "ボリビア"
    ],
    "answer": 3,
    "explanation": "ボリビア西部のアンデス高地に広がるウユニ塩原は、標高約3700mにある世界最大級の塩の平原です。高低差が極めて小さいため、雨季に巨大な鏡面が現れます。",
    "hint": "事実上の首都ラパスやチチカカ湖の南側を擁する、南アメリカの内陸国です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「ウユニ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%83%A6%E3%83%8B#:~:text=%E5%8D%97%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E4%B8%AD%E5%A4%AE%E9%83%A8%E3%80%81%E3%83%9C%E3%83%AA%E3%83%93%E3%82%A2%E3%81%AE%E5%8D%97%E8%A5%BF%E9%83%A8%E3%80%81%E3%82%A2%E3%83%AB%E3%83%86%E3%82%A3%E3%83%97%E3%83%A9%E3%83%8E%E9%AB%98%E5%8E%9F%E3%81%AB%E3%81%82%E3%82%8B%E7%94%BA%E3%80%82"
    }
  },
  {
    "id": "geo-norway-fjord",
    "category": "地理",
    "prompt": "氷河の浸食でできたU字谷に海水が入り込んで形成された、\nノルウェー沿岸などで見られる地形はどれ？",
    "choices": [
      "リアス海岸",
      "フィヨルド",
      "カルスト地形",
      "三角州"
    ],
    "answer": 1,
    "explanation": "フィヨルドは氷河の削剥作用で生まれた細長く深い入り江です。ノルウェー西岸やニュージーランド南島、チリ南部などかつて氷河に覆われた高緯度地域に分布します。",
    "hint": "ノルウェー語に由来する用語で、切り立った断崖の間を奥深くまで海が入り込む地形です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「フィヨルド」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A3%E3%83%A8%E3%83%AB%E3%83%89#:~:text=%E3%81%A8%E3%82%82%E3%81%84%E3%81%84%E3%80%81%E6%B0%B7%E6%B2%B3%E3%81%AB%E3%82%88%E3%82%8B%E4%BE%B5%E9%A3%9F%E4%BD%9C%E7%94%A8%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E5%BD%A2%E6%88%90%E3%81%95%E3%82%8C%E3%81%9F%E8%A4%87%E9%9B%91%E3%81%AA%E5%9C%B0%E5%BD%A2%E3%81%AE%E6%B9%BE%E3%83%BB%E5%85%A5%E3%82%8A%E6%B1%9F%E3%81%AE%E3%81%93%E3%81%A8%E3%80%82"
    }
  },
  {
    "id": "geo-canada-longest-coastline",
    "category": "地理",
    "prompt": "複雑な入り江や北極圏の数多くの島々を含め、\n世界で最も海岸線が長い国は、次のうちどれ？",
    "choices": [
      "カナダ",
      "インドネシア",
      "オーストラリア",
      "ノルウェー"
    ],
    "answer": 0,
    "explanation": "カナダの海岸線の総延長は約20万km以上に達し、世界最長を誇ります。北極諸島の無数の島々や深い入り江が、圧倒的な長さを生み出しています。",
    "hint": "大西洋・太平洋・北極海の3つの海に面し、北極圏に巨大な島々を多く抱える北米の国です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「カナダ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%8A%E3%83%80#%E5%9C%B0%E7%90%86:~:text=%E6%9D%B1%E3%81%AF%E5%A4%A7%E8%A5%BF%E6%B4%8B%E3%80%81%E8%A5%BF%E3%81%AF%E5%A4%AA%E5%B9%B3%E6%B4%8B%E3%80%81%E5%8C%97%E3%81%AF%E5%8C%97%E6%A5%B5%E6%B5%B7%E3%81%AB%E9%9D%A2%E3%81%97%E3%80%81%E5%8C%97%E9%83%A8%E3%81%AB%E3%81%AF%E5%BA%83%E5%A4%A7%E3%81%AA%E5%8C%97%E6%A5%B5%E8%AB%B8%E5%B3%B6%E3%81%8C%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "geo-chile-narrow-country",
    "category": "地理",
    "prompt": "南アメリカ大陸西岸に沿って南北約4300kmも細長く伸び、\nイースター島も領有する国はどれ？",
    "choices": [
      "ペルー",
      "アルゼンチン",
      "チリ",
      "エクアドル"
    ],
    "answer": 2,
    "explanation": "チリは南北約4300kmに対し平均東西幅が約175kmと極めて細長い国土を持ちます。北部は乾燥した砂漠、南部は氷河が広がるなど多彩な気候が特徴です。",
    "hint": "アンデス山脈と太平洋に挟まれ、銅の産出量やワインの生産でも世界的に知られる国です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「チリ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%83%AA#%E6%B0%97%E5%80%99:~:text=%E5%9B%BD%E5%9C%9F%E3%81%AE%E5%8C%973%E5%88%86%E3%81%AE1%E3%82%92%E5%8D%A0%E3%82%81%E3%80%81%E4%B8%96%E7%95%8C%E3%81%A7%E6%9C%80%E3%82%82%E4%B9%BE%E7%87%A5%E3%81%97%E3%81%9F%E7%A0%82%E6%BC%A0%E3%81%A8%E3%81%95%E3%82%8C%E3%82%8B%E3%82%A2%E3%82%BF%E3%82%AB%E3%83%9E%E7%A0%82%E6%BC%A0"
    }
  },
  {
    "id": "geo-japan-minamitorishima",
    "category": "地理",
    "prompt": "日本の領土の中で最も東に位置する島「南鳥島」は、\nどの都道府県に属している？",
    "choices": [
      "北海道",
      "東京都",
      "千葉県",
      "沖縄県"
    ],
    "answer": 1,
    "explanation": "南鳥島は本州から南東へ約1800km離れた太平洋上の孤島ですが、行政上は東京都小笠原村に属します。一般の立ち入りはできず、気象庁や自衛隊の職員が常駐します。",
    "hint": "小笠原諸島を管轄する「小笠原村」と同じ都道府県に属しています。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「南鳥島」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8D%97%E9%B3%A5%E5%B3%B6#:~:text=%E5%8D%97%E9%B3%A5%E5%B3%B6%EF%BC%88%E3%81%BF%E3%81%AA%E3%81%BF%E3%81%A8%E3%82%8A%E3%81%97%E3%81%BE%EF%BC%89%E3%81%AF%E3%80%81%E6%9D%B1%E4%BA%AC%E9%83%BD%E5%B0%8F%E7%AC%A0%E5%8E%9F%E6%9D%91%E3%81%AB%E6%89%80%E5%B1%9E%E3%81%99%E3%82%8B%E5%B0%8F%E7%AC%A0%E5%8E%9F%E8%AB%B8%E5%B3%B6%E3%81%AE%E5%B3%B6%E3%80%82"
    }
  },
  {
    "id": "geo-japan-yonaguni",
    "category": "地理",
    "prompt": "日本の領土の中で最も西に位置する島は、\n次のうちどれ？",
    "choices": [
      "石垣島",
      "西表島",
      "宮古島",
      "与那国島"
    ],
    "answer": 3,
    "explanation": "沖縄県八重山諸島に属する与那国島は、西崎（いりざき）が日本最西端にあたります。台湾まではわずか約111kmで、条件が良ければ島から台湾の山並みが見えます。",
    "hint": "沖縄県の八重山諸島にあり、晴れて視界が良い日には約111km先の台湾を望める島です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「与那国島」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%8E%E9%82%A3%E5%9B%BD%E5%B3%B6#%E6%A6%82%E8%A6%81:~:text=%E6%97%A5%E6%9C%AC%E6%9C%80%E8%A5%BF%E7%AB%AF%E3%81%AE%E5%B3%B6%E3%81%A7%E3%81%82%E3%82%8A%EF%BC%88%E4%B8%8E%E9%82%A3%E5%9B%BD%E5%B3%B6%E8%A5%BF%E7%AB%AF%E3%81%AE%E8%A5%BF%E5%B4%8E%EF%BC%88%E3%81%84%E3%82%8A%E3%81%96%E3%81%8D%EF%BC%89%E3%81%AE%E4%BD%8D%E7%BD%AE%E3%81%AF"
    }
  },
  {
    "id": "geo-japan-cape-soya",
    "category": "地理",
    "prompt": "北海道稚内市にあり、一般の人が訪れることができる\n日本本土最北端の岬は、次のうちどれ？",
    "choices": [
      "宗谷岬",
      "納沙布岬",
      "襟裳岬",
      "知床岬"
    ],
    "answer": 0,
    "explanation": "北緯45度31分に位置する宗谷岬は、一般の人が自由に訪れることができる日本最北端の地です。晴れた日には約43km先のロシア領サハリンを望むことができます。",
    "hint": "間宮林蔵の立像や最北端の碑が建てられており、対岸にはサハリン（樺太）が迫る岬です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「宗谷岬」",
      "url": "https://ja.wikipedia.org/wiki/%E5%AE%97%E8%B0%B7%E5%B2%AC#%E6%97%A5%E6%9C%AC%E6%9C%80%E5%8C%97%E7%AB%AF%E3%81%AE%E6%96%BD%E8%A8%AD:~:text=%E7%A8%9A%E5%86%85%E5%B8%82%E5%AE%97%E8%B0%B7%E5%B2%AC%E3%81%A8%E3%81%9D%E3%81%AE%E5%91%A8%E8%BE%BA%E3%81%AB%E3%81%AF%E3%80%81%E5%8C%97%E6%96%B9%E9%A0%98%E5%9C%9F%E3%82%92%E9%99%A4%E3%81%8F%E3%80%81%E6%97%A5%E6%9C%AC%E6%9C%AC%E5%9C%9F%E6%9C%80%E5%8C%97%E7%AB%AF%E3%81%A8%E3%81%AA%E3%82%8B%E5%90%84%E6%96%BD%E8%A8%AD%E3%81%8C%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "geo-japan-tone-river",
    "category": "地理",
    "prompt": "流域面積が約1万6840平方kmあり、\n日本で最も流域面積が広い川は、次のうちどれ？",
    "choices": [
      "石狩川",
      "北上川",
      "利根川",
      "淀川"
    ],
    "answer": 2,
    "explanation": "関東平野を貫き千葉県銚子市で太平洋に注ぐ利根川は、日本最大の流域面積を誇ります。「坂東太郎」の異名を持ち、首都圏の重要な水源となっています。",
    "hint": "「坂東太郎」の異名を持ち、群馬県から関東平野を流れて千葉県銚子市で太平洋に注ぐ川です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「利根川」",
      "url": "https://ja.wikipedia.org/wiki/%E5%88%A9%E6%A0%B9%E5%B7%9D#%E5%90%8D%E7%A7%B0:~:text=%E5%88%A9%E6%A0%B9%E5%B7%9D%E3%81%AE%E5%88%A5%E7%A7%B0%E3%81%A7%E3%81%82%E3%82%8B%E3%80%8C%E5%9D%82%E6%9D%B1%E5%A4%AA%E9%83%8E%E3%80%8D%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%81%AF"
    }
  },
  {
    "id": "geo-japan-lake-tazawa",
    "category": "地理",
    "prompt": "最大水深が423.4mに達し、\n日本で最も深い湖は、次のうちどれ？",
    "choices": [
      "支笏湖",
      "十和田湖",
      "摩周湖",
      "田沢湖"
    ],
    "answer": 3,
    "explanation": "秋田県仙北市にある田沢湖は、最大水深423.4mで日本最深のカルデラ湖です。深いため真冬でも湖面が凍結せず、湖畔には伝説にちなむ「たつこ像」が立ちます。",
    "hint": "秋田県にあるほぼ円形のカルデラ湖で、真冬でも凍らないことや「たつこ像」で有名です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「田沢湖」",
      "url": "https://ja.wikipedia.org/wiki/%E7%94%B0%E6%B2%A2%E6%B9%96#:~:text=%E7%94%B0%E6%B2%A2%E6%B9%96%EF%BC%88%E3%81%9F%E3%81%96%E3%82%8F%E3%81%93%EF%BC%89%E3%81%AF%E3%80%81%E7%A7%8B%E7%94%B0%E7%9C%8C%E4%BB%99%E5%8C%97%E5%B8%82%E3%81%AB%E3%81%82%E3%82%8B%E6%B7%A1%E6%B0%B4%E6%B9%96%E3%80%82"
    }
  },
  {
    "id": "geo-japan-kitadake",
    "category": "地理",
    "prompt": "山梨県の南アルプス（赤石山脈）にあり、日本で富士山に\n次いで2番目に標高が高い山は、次のうちどれ？",
    "choices": [
      "奥穂高岳",
      "北岳",
      "間ノ岳",
      "槍ヶ岳"
    ],
    "answer": 1,
    "explanation": "標高3193mの北岳は、富士山（3776m）に次ぐ日本第2位の高峰です。固有の高山植物キタダケソウの自生地としても知られています。",
    "hint": "標高3193mで、間ノ岳や農鳥岳とともに「白峰三山」を構成する山です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「北岳」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8C%97%E5%B2%B3#:~:text=%E5%AF%8C%E5%A3%AB%E5%B1%B1%E3%81%AB%E6%AC%A1%E3%81%90%E6%97%A5%E6%9C%AC%E7%AC%AC2%E4%BD%8D%E3%81%AE%E9%AB%98%E5%B3%B0"
    }
  },
  {
    "id": "geo-japan-landlocked-prefs",
    "category": "地理",
    "prompt": "海に面していない「内陸県」は、\n日本の47都道府県のうち全部でいくつある？",
    "choices": [
      "8県",
      "6県",
      "7県",
      "9県"
    ],
    "answer": 0,
    "explanation": "日本の内陸県は栃木・群馬・埼玉・山梨・長野・岐阜・滋賀・奈良の8県です。九州・四国・中国・東北地方には内陸県が一つもありません。",
    "hint": "関東地方・中部地方・近畿地方にのみ存在し、東北や中国・四国・九州には一つもありません。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「内陸県」",
      "url": "https://ja.wikipedia.org/wiki/%E5%86%85%E9%99%B8%E7%9C%8C#:~:text=%E6%97%A5%E6%9C%AC%E5%85%A8%E5%9B%BD%E3%81%AE47%E9%83%BD%E9%81%93%E5%BA%9C%E7%9C%8C%E3%81%AE%E3%81%86%E3%81%A1"
    }
  },
  {
    "id": "geo-japan-nagano-borders",
    "category": "地理",
    "prompt": "隣接する都道府県の数が8つと、日本で最も多くの県と\n境を接している県は、次のうちどれ？",
    "choices": [
      "岐阜県",
      "埼玉県",
      "長野県",
      "群馬県"
    ],
    "answer": 2,
    "explanation": "長野県は新潟・富山・岐阜・愛知・静岡・山梨・埼玉・群馬の8県と隣接し、全国最多です。次いで岐阜県と埼玉県がそれぞれ7都府県と接しています。",
    "hint": "日本アルプスを抱える中部地方の内陸県で、関東から北陸・東海まで広く接しています。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「長野県」",
      "url": "https://ja.wikipedia.org/wiki/%E9%95%B7%E9%87%8E%E7%9C%8C#%E5%9C%B0%E7%90%86:~:text=%E6%9C%AC%E7%9C%8C%E3%81%AF%E7%BE%A4%E9%A6%AC%E7%9C%8C%E3%83%BB%E5%9F%BC%E7%8E%89%E7%9C%8C%E3%83%BB%E5%B1%B1%E6%A2%A8%E7%9C%8C%E3%83%BB%E9%9D%99%E5%B2%A1%E7%9C%8C%E3%83%BB%E6%84%9B%E7%9F%A5%E7%9C%8C%E3%83%BB%E5%B2%90%E9%98%9C%E7%9C%8C%E3%83%BB%E5%AF%8C%E5%B1%B1%E7%9C%8C%E3%83%BB%E6%96%B0%E6%BD%9F%E7%9C%8C%E3%81%A88%E3%81%A4%E3%81%AE%E7%9C%8C%E3%81%A8%E9%9A%A3%E6%8E%A5%E3%81%97"
    }
  },
  {
    "id": "geo-japan-kanmon-strait",
    "category": "地理",
    "prompt": "本州の山口県下関市と九州の福岡県北九州市を\n隔てる海峡は、次のうちどれ？",
    "choices": [
      "明石海峡",
      "関門海峡",
      "鳴門海峡",
      "豊予海峡"
    ],
    "answer": 1,
    "explanation": "関門海峡は最も狭い部分の幅が約650mで、関門橋や鉄道・人道トンネルで本州と九州を結んでいます。源平合戦の「壇ノ浦の戦い」の舞台としても有名です。",
    "hint": "下関市と北九州市門司区を隔て、歩行者が歩いて渡れる海底人道トンネルがあります。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「関門海峡」",
      "url": "https://ja.wikipedia.org/wiki/%E9%96%A2%E9%96%80%E6%B5%B7%E5%B3%A1#:~:text=%E6%97%A5%E6%9C%AC%E3%81%AE%E6%9C%AC%E5%B7%9E%EF%BC%88%E5%B1%B1%E5%8F%A3%E7%9C%8C%E4%B8%8B%E9%96%A2%E5%B8%82%EF%BC%89%E3%81%A8%E4%B9%9D%E5%B7%9E%EF%BC%88%E7%A6%8F%E5%B2%A1%E7%9C%8C%E5%8C%97%E4%B9%9D%E5%B7%9E%E5%B8%82%EF%BC%89%E3%82%92%E9%9A%94%E3%81%A6%E3%82%8B%E6%B5%B7%E5%B3%A1%E3%80%82"
    }
  },
  {
    "id": "geo-japan-tsugaru-strait",
    "category": "地理",
    "prompt": "本州（青森県）と北海道を隔て、青函トンネルが\n海底を通っている海峡は、次のうちどれ？",
    "choices": [
      "宗谷海峡",
      "根室海峡",
      "対馬海峡",
      "津軽海峡"
    ],
    "answer": 3,
    "explanation": "津軽海峡は動物相の境界である「ブラキストン線」が通ることで生物学上も重要です。1988年に開通した青函トンネルによって鉄路で結ばれました。",
    "hint": "青森県西部の地域名にちなみ、演歌の名曲「冬景色」の舞台としても広く知られる海峡です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「津軽海峡」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B4%A5%E8%BB%BD%E6%B5%B7%E5%B3%A1#:~:text=%E5%8C%97%E6%B5%B7%E9%81%93%EF%BC%88%E9%81%93%E5%8D%97%EF%BC%89%E3%81%A8%E6%9C%AC%E5%B7%9E%EF%BC%88%E9%9D%92%E6%A3%AE%E7%9C%8C%EF%BC%89%E3%81%AE%E9%96%93%E3%81%AB%E3%81%82%E3%81%A3%E3%81%A6"
    }
  },
  {
    "id": "geo-japan-seto-inland-sea",
    "category": "地理",
    "prompt": "本州・四国・九州に囲まれ、700以上の島々が浮かぶ\n日本最大の内海は、次のうちどれ？",
    "choices": [
      "瀬戸内海",
      "有明海",
      "駿河湾",
      "伊勢湾"
    ],
    "answer": 0,
    "explanation": "瀬戸内海は穏やかな海と多島美で知られ、1934年に日本で最初に指定された国立公園の一つです。温暖で雨が少ない瀬戸内式気候を生み出します。",
    "hint": "しまなみ海道が架かり、温暖少雨の気候や穏やかな多島美で知られる海域です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「瀬戸内海」",
      "url": "https://ja.wikipedia.org/wiki/%E7%80%AC%E6%88%B8%E5%86%85%E6%B5%B7#:~:text=%E4%B9%9D%E5%B7%9E%E3%81%AB%E5%9B%B2%E3%81%BE%E3%82%8C%E3%81%9F%E6%97%A5%E6%9C%AC%E6%9C%80%E5%A4%A7%E3%81%AE%E5%86%85%E6%B5%B7%E3%81%A7%E9%9D%A2%E7%A9%8D%E3%81%AF2%E4%B8%873203%20km"
    }
  },
  {
    "id": "geo-japan-awaji-island",
    "category": "地理",
    "prompt": "兵庫県の南部に位置し、瀬戸内海で\n最も面積が大きい島は、次のうちどれ？",
    "choices": [
      "小豆島",
      "厳島",
      "淡路島",
      "大三島"
    ],
    "answer": 2,
    "explanation": "淡路島は面積約592平方kmで瀬戸内海最大の島です。北の明石海峡大橋と南の大鳴門橋によって、本州と四国を陸路で結ぶ中継点となっています。",
    "hint": "明石海峡大橋と大鳴門橋で本州・四国と結ばれ、タマネギの名産地としても知られる島です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「淡路島」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B7%A1%E8%B7%AF%E5%B3%B6#%E9%81%93%E8%B7%AF:~:text=%E6%9C%AC%E5%B7%9E%E3%81%A8%E5%9B%9B%E5%9B%BD%E3%82%92%E7%B5%90%E3%81%B6%E7%A5%9E%E6%88%B8%E6%B7%A1%E8%B7%AF%E9%B3%B4%E9%96%80%E8%87%AA%E5%8B%95%E8%BB%8A%E9%81%93%E3%81%8C%E6%B7%A1%E8%B7%AF%E5%B3%B6%E3%82%92%E7%B8%A6%E6%96%AD%E3%81%97%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "geo-japan-suruga-bay",
    "category": "地理",
    "prompt": "最大水深が約2500mに達し、\n日本で最も深い湾は、次のうちどれ？",
    "choices": [
      "相模湾",
      "駿河湾",
      "富山湾",
      "鹿児島湾"
    ],
    "answer": 1,
    "explanation": "静岡県に面する駿河湾は、湾の中央を駿河トラフが走っているため水深約2500mに達する日本最深の湾です。深海魚やサクラエビの漁場としても有名です。",
    "hint": "静岡県の中部から伊豆半島の西側に広がり、サクラエビ漁や深海生物の宝庫として知られます。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「駿河湾」",
      "url": "https://ja.wikipedia.org/wiki/%E9%A7%BF%E6%B2%B3%E6%B9%BE#:~:text=%E6%9C%80%E6%B7%B1%E9%83%A8%E3%81%AF%E6%B0%B4%E6%B7%B12500%E3%83%A1%E3%83%BC%E3%83%88%E3%83%AB%E3%81%AB%E9%81%94%E3%81%97%E3%80%81%E6%97%A5%E6%9C%AC%E3%81%A7%E6%9C%80%E3%82%82%E6%B7%B1%E3%81%84%E6%B9%BE%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "geo-japan-ariake-sea",
    "category": "地理",
    "prompt": "福岡・佐賀・長崎・熊本の4県に囲まれ、最大約6mという\n日本一の干満差で知られる海はどれ？",
    "choices": [
      "八代海",
      "錦江湾",
      "響灘",
      "有明海"
    ],
    "answer": 3,
    "explanation": "九州最大の湾である有明海は、干潮時に広大な干潟が現れます。ムツゴロウなどの独特な生物が生息し、全国有数の養殖海苔の産地としても知られます。",
    "hint": "干潮時に広大な干潟が出現し、ムツゴロウや養殖海苔の産地として有名な九州の海域です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「有明海」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9C%89%E6%98%8E%E6%B5%B7#%E7%AF%84%E5%9B%B2:~:text=%E4%B9%9D%E5%B7%9E%E6%9C%80%E5%A4%A7%E3%81%AE%E6%B9%BE%E3%81%A7%E3%81%82%E3%82%8A%E3%80%81%E7%A6%8F%E5%B2%A1%E7%9C%8C%E3%80%81%E4%BD%90%E8%B3%80%E7%9C%8C%E3%80%81%E9%95%B7%E5%B4%8E%E7%9C%8C%E3%80%81%E7%86%8A%E6%9C%AC%E7%9C%8C%E3%81%AB%E3%81%BE%E3%81%9F%E3%81%8C%E3%82%8A"
    }
  },
  {
    "id": "geo-japan-shirakami-sanchi",
    "category": "地理",
    "prompt": "青森県と秋田県にまたがり、世界最大級のブナの\n原生林が広がる世界自然遺産は、次のうちどれ？",
    "choices": [
      "白神山地",
      "知床",
      "小笠原諸島",
      "屋久島"
    ],
    "answer": 0,
    "explanation": "白神山地は人の手がほとんど入っていない広大なブナ林が評価され、1993年に屋久島とともに日本初の世界自然遺産に登録されました。",
    "hint": "1993年に屋久島と同時に日本初の世界自然遺産となり、青池などの「十二湖」が周辺にあります。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「白神山地」",
      "url": "https://ja.wikipedia.org/wiki/%E7%99%BD%E7%A5%9E%E5%B1%B1%E5%9C%B0#%E4%B8%96%E7%95%8C%E9%81%BA%E7%94%A3:~:text=%E6%97%A5%E6%9C%AC%E3%81%A7%E6%9C%80%E5%88%9D%E3%81%AB%E4%B8%96%E7%95%8C%E9%81%BA%E7%94%A3%E3%81%AB%E7%99%BB%E9%8C%B2%E3%81%95%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "geo-japan-yakushima",
    "category": "地理",
    "prompt": "鹿児島県に属し、樹齢数千年とされる縄文杉や\n豊かな降水量で知られる世界自然遺産の島はどれ？",
    "choices": [
      "種子島",
      "奄美大島",
      "屋久島",
      "西表島"
    ],
    "answer": 2,
    "explanation": "九州最高峰の宮之浦岳を擁する屋久島は、海岸から山頂まで亜熱帯から亜寒帯に及ぶ多様な植生を持ちます。1993年に世界自然遺産に登録されました。",
    "hint": "九州最高峰の宮之浦岳があり、「一月に三十五日雨が降る」と形容されるほど雨が多い島です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「屋久島」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B1%8B%E4%B9%85%E5%B3%B6#%E5%85%A5%E5%B1%B1%E5%88%B6%E9%99%90%E3%81%AE%E6%A4%9C%E8%A8%8E:~:text=%E6%9E%97%E9%87%8E%E5%BA%81%E3%83%BB%E7%92%B0%E5%A2%83%E7%9C%81%E3%83%BB%E6%96%87%E5%8C%96%E5%BA%81%E3%81%A8%E9%B9%BF%E5%85%90%E5%B3%B6%E7%9C%8C%E5%8F%8A%E3%81%B3%E5%B1%8B%E4%B9%85%E5%B3%B6%E7%94%BA%E3%81%AF%E6%96%B0%E3%81%9F%E3%81%AA%E5%B1%8B%E4%B9%85%E5%B3%B6%E4%B8%96%E7%95%8C%E9%81%BA%E7%94%A3%E5%9C%B0%E5%9F%9F%E7%AE%A1%E7%90%86%E8%A8%88%E7%94%BB"
    }
  },
  {
    "id": "geo-japan-shiretoko",
    "category": "地理",
    "prompt": "流氷が接岸する北半球の南限として知られ、\n北海道東部に位置する世界自然遺産はどれ？",
    "choices": [
      "釧路湿原",
      "知床",
      "阿寒摩周",
      "利尻礼文"
    ],
    "answer": 1,
    "explanation": "オホーツク海に突き出た知床半島は、流氷が運ぶ栄養分が海と陸の豊かな食物連鎖を支えています。2005年に世界自然遺産に登録されました。",
    "hint": "アイヌ語で「地の果て」を意味する名を持ち、ヒグマやシマフクロウが生息する北海道の半島です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「知床半島」",
      "url": "https://ja.wikipedia.org/wiki/%E7%9F%A5%E5%BA%8A%E5%8D%8A%E5%B3%B6#:~:text=%E5%8C%97%E6%B5%B7%E9%81%93%E6%9D%B1%E9%83%A8%E3%81%AE%E6%96%9C%E9%87%8C%E9%83%A1%E6%96%9C%E9%87%8C%E7%94%BA%E3%81%A8%E7%9B%AE%E6%A2%A8%E9%83%A1%E7%BE%85%E8%87%BC%E7%94%BA%E3%81%AB%E3%81%BE%E3%81%9F%E3%81%8C%E3%82%8B"
    }
  },
  {
    "id": "geo-japan-noto-peninsula",
    "category": "地理",
    "prompt": "石川県の北部に位置し、日本海へ向かって\n大きく突き出した半島は、次のうちどれ？",
    "choices": [
      "男鹿半島",
      "丹後半島",
      "島根半島",
      "能登半島"
    ],
    "answer": 3,
    "explanation": "能登半島は本州の日本海側で最も大きく突き出た半島です。白米千枚田の棚田景観や輪島塗などの伝統文化、豊かな里山里海で知られています。",
    "hint": "輪島や珠洲、七尾などの市があり、千枚田や伝統工芸の漆器で知られる北陸の半島です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「能登半島」",
      "url": "https://ja.wikipedia.org/wiki/%E8%83%BD%E7%99%BB%E5%8D%8A%E5%B3%B6#:~:text=%E6%97%A5%E6%9C%AC%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E6%97%A5%E6%9C%AC%E6%B5%B7%E5%81%B4%E6%B5%B7%E5%B2%B8%E7%B7%9A%E3%81%A7%E6%9C%80%E3%82%82%E7%AA%81%E5%87%BA%E9%9D%A2%E7%A9%8D%E3%81%8C%E5%A4%A7%E3%81%8D%E3%81%84%E5%8D%8A%E5%B3%B6%E3%81%A7%E3%82%82%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "geo-japan-kii-peninsula",
    "category": "地理",
    "prompt": "三重県・奈良県・和歌山県などにまたがる、\n日本で最も面積が大きい半島は、次のうちどれ？",
    "choices": [
      "紀伊半島",
      "房総半島",
      "伊豆半島",
      "薩摩半島"
    ],
    "answer": 0,
    "explanation": "紀伊半島は日本最大の半島で、南端には本州最南端の潮岬があります。急峻な紀伊山地には高野山や熊野古道など世界文化遺産に登録された霊場が点在します。",
    "hint": "本州最南端の潮岬を先端に持ち、熊野古道や高野山などの聖地を抱える近畿地方の半島です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「紀伊半島」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B4%80%E4%BC%8A%E5%8D%8A%E5%B3%B6#%E5%9C%B0%E5%BD%A2:~:text=%E4%B8%AD%E9%83%A8%E4%BB%A5%E5%8D%97%E3%81%AE%E5%A4%A7%E9%83%A8%E5%88%86%E3%81%AF%E7%B4%80%E4%BC%8A%E5%B1%B1%E5%9C%B0%E3%81%AB%E5%B1%9E%E3%81%99%E3%82%8B%E5%A4%96%E5%B8%AF%E5%B1%B1%E5%9C%B0%E3%81%A7"
    }
  },
  {
    "id": "geo-japan-akiyoshidai",
    "category": "地理",
    "prompt": "山口県の中西部に広がり、巨大な鍾乳洞「秋芳洞」を\n地下に抱える日本最大級のカルスト台地はどれ？",
    "choices": [
      "平尾台",
      "四国カルスト",
      "秋吉台",
      "阿蘇カルスト"
    ],
    "answer": 2,
    "explanation": "秋吉台は数億年前に海底でできたサンゴ礁の石灰岩が隆起し、雨水による溶食で生まれたカルスト台地です。毎年2月の山焼きの風景でも知られます。",
    "hint": "山口県美祢市にあり、白い石灰岩の柱が草原に並ぶ風景と早春の山焼きで有名な台地です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「秋吉台」",
      "url": "https://ja.wikipedia.org/wiki/%E7%A7%8B%E5%90%89%E5%8F%B0#%E6%A6%82%E8%A6%81:~:text=400%E3%82%92%E8%B6%85%E3%81%88%E3%82%8B%E9%8D%BE%E4%B9%B3%E6%B4%9E%E3%81%8C%E3%81%82%E3%82%8B%EF%BC%88%E8%BF%91%E5%B9%B4%E3%82%82%E6%96%B0%E3%81%97%E3%81%84%E6%B4%9E%E7%AA%9F%E3%81%8C%E7%99%BA%E8%A6%8B%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%EF%BC%89%E3%80%82"
    }
  },
  {
    "id": "geo-japan-tottori-dunes",
    "category": "地理",
    "prompt": "中国地方の日本海沿岸に広がり、観光できる砂丘としては\n日本最大級の規模を誇る砂丘はどれ？",
    "choices": [
      "中田島砂丘",
      "鳥取砂丘",
      "吹上浜砂丘",
      "庄内砂丘"
    ],
    "answer": 1,
    "explanation": "鳥取砂丘は千代川が運んだ土砂と日本海の波・風によって約10万年かけて形成されました。東西約16km・南北約2.4kmに及び、風紋の美しさで人気です。",
    "hint": "「馬の背」と呼ばれる急斜面や風紋で知られ、山陰海岸ジオパークに含まれる有名な砂丘です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「鳥取砂丘」",
      "url": "https://ja.wikipedia.org/wiki/%E9%B3%A5%E5%8F%96%E7%A0%82%E4%B8%98#%E6%A6%82%E8%A6%81:~:text=%E5%BA%83%E7%BE%A9%E3%81%AE%E9%B3%A5%E5%8F%96%E7%A0%82%E4%B8%98%E3%81%AF%E9%B3%A5%E5%8F%96%E5%B8%82%E7%A6%8F%E9%83%A8%E7%94%BA%E5%B2%A9%E6%88%B8%E3%81%8B%E3%82%89%E9%B3%A5%E5%8F%96%E5%B8%82%E7%99%BD%E5%85%8E%E3%81%AB%E3%81%8B%E3%81%91%E3%81%A6%E6%9D%B1%E8%A5%BF16km"
    }
  },
  {
    "id": "geo-japan-shimanto-river",
    "category": "地理",
    "prompt": "本流に大規模なダムがなく、「日本最後の清流」とも\n呼ばれる四国最長の川は、次のうちどれ？",
    "choices": [
      "吉野川",
      "仁淀川",
      "肱川",
      "四万十川"
    ],
    "answer": 3,
    "explanation": "高知県西部を流れる四万十川は全長196kmで四国最長です。増水時に水没する構造の「沈下橋」が数多く残され、昔ながらの川の風景を伝えています。",
    "hint": "高知県を流れ、欄干がなく増水時に水面下へ沈む「沈下橋」の風景で有名な川です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「四万十川」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9B%9B%E4%B8%87%E5%8D%81%E5%B7%9D#:~:text=%E6%9C%AC%E6%B5%81%E3%81%AB%E5%A4%A7%E8%A6%8F%E6%A8%A1%E3%81%AA%E3%83%80%E3%83%A0%E3%81%8C%E5%BB%BA%E8%A8%AD%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%81%AA%E3%81%84%E3%81%93%E3%81%A8%E3%81%8B%E3%82%89%E3%80%8C%E6%97%A5%E6%9C%AC%E6%9C%80%E5%BE%8C%E3%81%AE%E6%B8%85%E6%B5%81%E3%80%8D"
    }
  },
  {
    "id": "geo-japan-fossa-magna",
    "category": "地理",
    "prompt": "糸魚川静岡構造線を西縁とし、本州の中央部を南北に\n横断する巨大な地溝帯は、次のうちどれ？",
    "choices": [
      "フォッサマグナ",
      "中央構造線",
      "南海トラフ",
      "日本海溝"
    ],
    "answer": 0,
    "explanation": "フォッサマグナはラテン語で「大きな溝」を意味し、明治時代にドイツ人地質学者ナウマンが命名しました。日本列島が東西に分断された痕跡と考えられています。",
    "hint": "ラテン語で「大きな溝」を意味し、ナウマンゾウの名にも残るドイツ人地質学者が命名しました。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「フォッサマグナ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A9%E3%83%83%E3%82%B5%E3%83%9E%E3%82%B0%E3%83%8A#%E5%A2%83%E7%95%8C%E7%B7%9A:~:text=%E5%B7%A8%E5%A4%A7%E3%81%AA%E5%9C%B0%E6%BA%9D%E5%B8%AF%E3%81%AE%E5%AD%98%E5%9C%A8%E3%82%92%E6%80%9D%E3%81%84%E3%81%A4%E3%81%8D"
    }
  },
  {
    "id": "geo-japan-kuroshio-current",
    "category": "地理",
    "prompt": "フィリピン東方沖から日本の太平洋岸に沿って北東へ\n流れる、世界最大級の暖流は、次のうちどれ？",
    "choices": [
      "親潮",
      "対馬海流",
      "黒潮",
      "リマン海流"
    ],
    "answer": 2,
    "explanation": "黒潮（日本海流）は栄養塩が少なく透明度が高いため、海面が濃い藍黒色に見えることから名付けられました。東北沖で寒流の親潮とぶつかり豊かな漁場を作ります。",
    "hint": "「日本海流」の別名を持ち、透明度が高く濃い青黒色に見えることから名付けられた暖流です。",
    "art": "compass",
    "reference": {
      "title": "Wikipedia「黒潮」",
      "url": "https://ja.wikipedia.org/wiki/%E9%BB%92%E6%BD%AE#:~:text=%E5%8D%97%E4%B8%8B%E3%81%97%E3%81%A6%E3%81%8F%E3%82%8B%E5%AF%92%E6%B5%81%E3%81%AE%E8%A6%AA%E6%BD%AE%E3%81%A8%E3%81%B6%E3%81%A4%E3%81%8B%E3%81%A3%E3%81%A6%E4%B8%96%E7%95%8C%E4%B8%89%E5%A4%A7%E6%BC%81%E5%A0%B4%E3%81%AE%E4%B8%80%E3%81%A4%E3%82%92%E5%BD%A2%E6%88%90%E3%81%99%E3%82%8B"
    }
  },
  {
    "id": "plt-flower-pistil-ovary",
    "category": "植物",
    "prompt": "被子植物の花で、受粉・受精のあとに\n成長して「果実」になることが多い部分はどれ？",
    "choices": [
      "葯",
      "花弁",
      "子房",
      "がく"
    ],
    "answer": 2,
    "explanation": "めしべの根元にある子房は内部に胚珠を包んでおり、受精後に肥大して果実になります。モモやエンドウのさやなどが典型的な例です。",
    "hint": "めしべの根元のふくらんだ部分で、中に種のもとを包んでいます。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「子房」",
      "url": "https://ja.wikipedia.org/wiki/%E5%AD%90%E6%88%BF#:~:text=%E8%A2%AB%E5%AD%90%E6%A4%8D%E7%89%A9%E4%BB%A5%E5%A4%96%E3%81%AE%E7%A8%AE%E5%AD%90%E6%A4%8D%E7%89%A9%EF%BC%88%E8%A3%B8%E5%AD%90%E6%A4%8D%E7%89%A9%EF%BC%89%E3%81%A7%E3%81%AF"
    }
  },
  {
    "id": "plt-flower-stamen-anther",
    "category": "植物",
    "prompt": "花のおしべの先端にあり、\n花粉をつくって蓄える袋状の部分を何という？",
    "choices": [
      "葯",
      "柱頭",
      "胚珠",
      "花床"
    ],
    "answer": 0,
    "explanation": "おしべは細い柄の「花糸」と先端の「葯（やく）」からなります。成熟した葯が裂けると、中から花粉が放出されて受粉に使われます。",
    "hint": "おしべの細い柄の先端についている、成熟すると裂けて花粉を出す袋状の器官です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「雄蕊」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9B%84%E8%95%8A#:~:text=%E9%9B%84%E8%95%8A%E3%81%AF%E3%81%B5%E3%81%A4%E3%81%86%E8%8A%B1%E7%B2%89%E3%82%92%E5%BD%A2%E6%88%90%E3%81%99%E3%82%8B%E8%91%AF%EF%BC%88%E3%82%84%E3%81%8F%3B%20anther%EF%BC%89"
    }
  },
  {
    "id": "plt-ovule-becomes-seed",
    "category": "植物",
    "prompt": "種子植物の花で、受精したあとに\n成長して「種子」になる部分はどれ？",
    "choices": [
      "花柱",
      "胚珠",
      "子房",
      "花糸"
    ],
    "answer": 1,
    "explanation": "胚珠は内部に卵細胞などを含んでおり、受精すると胚や種皮が発達して種子になります。被子植物では子房の中に包まれています。",
    "hint": "子房の中に入っている小さな粒状の組織で、受精すると種のもとになります。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「胚珠」",
      "url": "https://ja.wikipedia.org/wiki/%E8%83%9A%E7%8F%A0#%E6%A7%8B%E9%80%A0:~:text=%E8%A2%AB%E5%AD%90%E6%A4%8D%E7%89%A9%E3%81%AE%E5%A0%B4%E5%90%88%E3%80%81%E8%83%9A%E7%8F%A0%E3%81%AF%E7%8F%A0%E6%9F%84%E3%81%A7%E5%AD%90%E6%88%BF%E3%81%AE%E7%B6%AD%E7%AE%A1%E6%9D%9F%E3%81%A8%E3%81%A4%E3%81%AA%E3%81%8C%E3%81%A3%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "plt-gymnosperm-definition",
    "category": "植物",
    "prompt": "マツやスギのように、胚珠が子房に包まれず\nむき出しになっている植物の仲間を何という？",
    "choices": [
      "被子植物",
      "シダ植物",
      "単子葉植物",
      "裸子植物"
    ],
    "answer": 3,
    "explanation": "裸子植物は子房を持たず、鱗片の上などに胚珠が露出した状態でつきます。マツ・スギ・ヒノキなどの針葉樹やソテツが代表例です。",
    "hint": "子房という覆いがなく、種のもとがむき出しの状態でつくことから名付けられました。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「裸子植物」",
      "url": "https://ja.wikipedia.org/wiki/%E8%A3%B8%E5%AD%90%E6%A4%8D%E7%89%A9#:~:text=%E8%83%9A%E7%8F%A0%E3%81%8C%E5%BF%83%E7%9A%AE%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E5%8C%85%E3%81%BE%E3%82%8C%E3%81%9A%E3%80%81%E9%9C%B2%E5%87%BA%E7%8A%B6%E6%85%8B%E3%81%AB%E3%81%AA%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B%E7%A8%AE%E5%AD%90%E6%A4%8D%E7%89%A9%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "plt-cycad-gymnosperm",
    "category": "植物",
    "prompt": "ヤシに似た南国の姿をしており、実はマツと同じ\n裸子植物に分類される樹木はどれ？",
    "choices": [
      "ソテツ",
      "ココヤシ",
      "ハイビスカス",
      "ガジュマル"
    ],
    "answer": 0,
    "explanation": "ソテツはヤシに似ていますが被子植物ではなく裸子植物です。九州南部から沖縄などに自生し、受精の際に泳ぐ精子をつくることでも有名です。",
    "hint": "弱ったときに鉄くぎを打ち込むと元気になるという言い伝えが名前の由来です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ソテツ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BD%E3%83%86%E3%83%84#%E7%89%B9%E5%BE%B4:~:text=%E8%A3%B8%E5%AD%90%E6%A4%8D%E7%89%A9%E3%81%A7%E3%81%AF%E3%82%A4%E3%83%81%E3%83%A7%E3%82%A6%E3%81%AB%E7%B6%9A%E3%81%8F2%E4%BE%8B%E7%9B%AE%E3%81%A8%E3%81%97%E3%81%A6%E5%A0%B1%E5%91%8A%E3%81%95%E3%82%8C%E3%81%9F"
    }
  },
  {
    "id": "plt-monocot-parallel-veins",
    "category": "植物",
    "prompt": "イネやユリなどの単子葉類に多く見られる、\n葉脈がまっすぐ並んだ形を何という？",
    "choices": [
      "網状脈",
      "羽状脈",
      "平行脈",
      "掌状脈"
    ],
    "answer": 2,
    "explanation": "イネ・トウモロコシ・ユリなどの単子葉類は、葉の付け根から先端へ向かって葉脈がほぼ平行に走る「平行脈」を持つのが特徴です。",
    "hint": "双子葉類の網目状に対して、複数の筋が交わらずに並んで走る様子を表した名前です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「葉脈」",
      "url": "https://ja.wikipedia.org/wiki/%E8%91%89%E8%84%88#:~:text=%E8%84%88%E7%B3%BB%E3%81%AF%E3%80%81%E4%B8%80%E8%88%AC%E7%9A%84%E3%81%AB%E7%B6%B2%E7%8A%B6%E8%84%88%E3%80%81%E5%B9%B3%E8%A1%8C%E8%84%88%E3%80%81%E4%BA%8C%E5%8F%88%E8%84%88%E3%80%81%E5%8D%98%E4%B8%80%E8%84%88%E3%81%AB%E5%88%86%E3%81%91%E3%82%89%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "plt-dicot-vascular-ring",
    "category": "植物",
    "prompt": "双子葉類の茎を輪切りにしたとき、\n維管束は断面の中でどのように並んでいる？",
    "choices": [
      "全体にばらばらに散らばる",
      "輪のように規則正しく並ぶ",
      "中心に1本だけ太く通る",
      "表皮の外側に突き出る"
    ],
    "answer": 1,
    "explanation": "ホウセンカやアサガオなどの双子葉類は、茎の断面に維管束が輪状に並びます。一方、トウモロコシなどの単子葉類は全体に散在します。",
    "hint": "円形に整列しているため、木本植物ではこの層が外側へ広がって幹が太くなります。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「維管束」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B6%AD%E7%AE%A1%E6%9D%9F#%E6%A6%82%E8%AA%AC:~:text=%E8%8C%8E%E3%81%AE%E6%96%AD%E9%9D%A2%E3%82%92%E8%A6%8B%E3%82%8C%E3%81%B0%E3%80%81%E3%81%9D%E3%82%8C%E3%82%89%E3%81%8C%E4%B8%80%E5%AE%9A%E3%81%AE%E9%85%8D%E5%88%97%E3%81%A7%E6%A4%8D%E7%89%A9%E4%BD%93%E3%81%AE%E4%B8%AD%E3%81%AB%E9%85%8D%E7%BD%AE%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B%E3%81%AE%E3%81%8C%E8%A6%8B%E3%82%89%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "plt-wind-pollinated-flower",
    "category": "植物",
    "prompt": "スギやイネ、トウモロコシなどの花に共通する、\n花粉の運ばれ方による分類はどれ？",
    "choices": [
      "虫媒花",
      "鳥媒花",
      "水媒花",
      "風媒花"
    ],
    "answer": 3,
    "explanation": "風媒花は昆虫を呼ぶ必要がないため、花びらや蜜・香りが目立たない代わりに、軽くて大量の花粉を風に乗せて飛ばす特徴があります。",
    "hint": "派手な花びらや蜜を持たず、空気の流れに乗って花粉を遠くへ運びます。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「風媒花」",
      "url": "https://ja.wikipedia.org/wiki/%E9%A2%A8%E5%AA%92%E8%8A%B1#%E6%A6%82%E8%AB%96:~:text=%E3%82%88%E3%81%84%E9%A6%99%E3%82%8A%E3%81%8C%E3%81%97%E3%81%9F%E3%82%8A%E3%80%81%E8%9C%9C%E3%82%92%E5%88%86%E6%B3%8C%E3%81%97%E3%81%9F%E3%82%8A%E3%81%99%E3%82%8B%E3%81%AE%E3%81%AF"
    }
  },
  {
    "id": "plt-double-fertilization",
    "category": "植物",
    "prompt": "花粉管内の2つの精細胞が卵細胞と中央細胞に\nそれぞれ受精する、被子植物特有の現象は？",
    "choices": [
      "重複受精",
      "単為生殖",
      "栄養生殖",
      "自家受粉"
    ],
    "answer": 0,
    "explanation": "重複受精では1つの精細胞が卵細胞と合体して胚になり、もう1つが中央細胞と合体して胚乳になります。被子植物に広く見られる仕組みです。",
    "hint": "2組の合体が同じタイミングで重なって起きることを表す生物学用語です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「被子植物」",
      "url": "https://ja.wikipedia.org/wiki/%E8%A2%AB%E5%AD%90%E6%A4%8D%E7%89%A9#%E9%87%8D%E8%A4%87%E5%8F%97%E7%B2%BE:~:text=%E5%8F%97%E7%B2%89%E3%81%97%E3%81%9F%E8%8A%B1%E7%B2%89%E3%81%8B%E3%82%89%E4%BC%B8%E9%95%B7%E3%81%97%E3%81%9F%E8%8A%B1%E7%B2%89%E7%AE%A1%E5%86%85%E3%81%A7%E7%94%9F%E3%81%98%E3%81%9F2%E5%80%8B%E3%81%AE%E7%B2%BE%E7%B4%B0%E8%83%9E%EF%BC%88%E7%B2%BE%E6%A0%B8%EF%BC%89%E3%81%8C"
    }
  },
  {
    "id": "plt-chrysanthemum-capitulum",
    "category": "植物",
    "prompt": "キクやガーベラのように、1輪の花に見えて実は\n多数の小さな花が集まった構造を何という？",
    "choices": [
      "総状花序",
      "散形花序",
      "頭状花序",
      "穂状花序"
    ],
    "answer": 2,
    "explanation": "キク科の花は平らな花床の上に柄のない小花がびっしり集まった「頭状花序」です。外側の舌状花と内側の管状花で1輪のように見えます。",
    "hint": "小さな花が丸く密集して、ひとつの「頭」のような形をつくる花序のタイプです。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「花序」",
      "url": "https://ja.wikipedia.org/wiki/%E8%8A%B1%E5%BA%8F#%E3%82%88%E3%82%8A%E7%89%B9%E6%AE%8A%E3%81%AA%E8%8A%B1%E5%BA%8F:~:text=%E8%8A%B1%E8%BB%B8%E3%81%AE%E5%85%88%E7%AB%AF%E3%81%8C%E5%A4%A7%E3%81%8D%E3%81%8F%E8%86%A8%E3%82%89%E3%82%93%E3%81%A7%E5%A3%B7%E5%9E%8B%E3%81%A8%E3%81%AA%E3%82%8A%E3%80%81%E3%81%9D%E3%81%AE%E5%A3%B7%E3%81%AE%E5%86%85%E5%81%B4%E9%9D%A2%E3%81%AB%E5%8D%98%E6%80%A7%E3%81%AE%E8%8A%B1%E3%82%92%E5%AF%86%E7%94%9F%E3%81%99%E3%82%8B%E3%82%82%E3%81%AE%E3%80%82"
    }
  },
  {
    "id": "plt-poinsettia-bracts",
    "category": "植物",
    "prompt": "クリスマスの時期に人気があるポインセチアで、\n赤く色づいて花びらのように見える部分はどれ？",
    "choices": [
      "花弁",
      "苞",
      "子房",
      "おしべ"
    ],
    "answer": 1,
    "explanation": "ポインセチアの赤い部分は花びらではなく、つぼみを包む葉が変化した「苞（ほう）」です。本当の花は中央にある黄色い小さな粒の部分です。",
    "hint": "花びらではなく、つぼみを包んでいた葉が変化して赤く色づいた器官です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ポインセチア」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9D%E3%82%A4%E3%83%B3%E3%82%BB%E3%83%81%E3%82%A2#%E5%BD%A2%E6%85%8B:~:text=%E4%B8%80%E8%88%AC%E3%81%AB%E8%8A%B1%E5%86%A0%EF%BC%88%E8%8A%B1%E3%81%B3%E3%82%89%EF%BC%89%E3%81%A8%E8%A6%8B%E3%82%89%E3%82%8C%E3%82%8B%E3%82%82%E3%81%AE%E3%81%AF%E3%81%9D%E3%81%AE%E4%B8%8B%E3%81%AB%E7%9D%80%E3%81%8F%E8%8B%9E%EF%BC%88%E8%91%89%EF%BC%89%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "plt-phytoncide-forest",
    "category": "植物",
    "prompt": "樹木が傷ついたときなどに放出し、細菌や害虫から\n身を守る働きをもつ揮発性物質の総称は？",
    "choices": [
      "カロテノイド",
      "セルロース",
      "フラボノイド",
      "フィトンチッド"
    ],
    "answer": 3,
    "explanation": "フィトンチッドはロシア語で「植物が殺す」という意味に由来します。抗菌・防虫作用があり、森林浴の爽やかな香りのもとにもなります。",
    "hint": "森林浴のリフレッシュ効果と結びつけてよく紹介されるカタカナ語です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「フィトンチッド」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A3%E3%83%88%E3%83%B3%E3%83%81%E3%83%83%E3%83%89#:~:text=%E6%A4%8D%E7%89%A9%E3%81%8C%E5%82%B7%E3%81%A4%E3%81%91%E3%82%89%E3%82%8C%E3%81%9F%E9%9A%9B%E3%81%AB%E6%94%BE%E5%87%BA%E3%81%97%E3%80%81%E6%AE%BA%E8%8F%8C%E5%8A%9B%E3%82%92%E6%8C%81%E3%81%A4%E6%8F%AE%E7%99%BA%E6%80%A7%E7%89%A9%E8%B3%AA%E3%81%AE%E3%81%93%E3%81%A8%E3%82%92%E6%8C%87%E3%81%99%E3%80%82"
    }
  },
  {
    "id": "plt-rafflesia-largest-flower",
    "category": "植物",
    "prompt": "東南アジアに分布し、単一の花として\n世界最大級の大きさを誇る寄生植物はどれ？",
    "choices": [
      "ショクダイオオコンニャク",
      "ラフレシア",
      "バオバブ",
      "キングプロテア"
    ],
    "answer": 1,
    "explanation": "ラフレシア・アルノルディなどは直径約1メートルに達する巨大な単一の花を咲かせます。ブドウ科のつるに寄生し、葉や茎を持ちません。",
    "hint": "腐肉のような臭いでハエを引き寄せる、5枚の赤い肉厚な花被片をもつ巨大な花です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ラフレシア」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A9%E3%83%95%E3%83%AC%E3%82%B7%E3%82%A2#:~:text=%E6%9D%B1%E5%8D%97%E3%82%A2%E3%82%B8%E3%82%A2%E5%B3%B6%E5%B6%BC%E9%83%A8%E3%83%A9%E3%83%95%E3%83%AC%E3%82%B7%E3%82%A2%E7%A7%91%E3%83%A9%E3%83%95%E3%83%AC%E3%82%B7%E3%82%A2%E5%B1%9E%E3%81%AE%E5%85%A8%E5%AF%84%E7%94%9F%E6%A4%8D%E7%89%A9%E3%81%A7%E3%80%81%E5%8D%81%E6%95%B0%E7%A8%AE%E3%82%92%E5%90%AB%E3%82%80%E3%80%82"
    }
  },
  {
    "id": "plt-titan-arum-inflorescence",
    "category": "植物",
    "prompt": "インドネシアのスマトラ島原産で、巨大な花序をもち\n強烈な腐敗臭を放つサトイモ科の植物は？",
    "choices": [
      "ショクダイオオコンニャク",
      "ラフレシア",
      "ヒスイカズラ",
      "ミズバショウ"
    ],
    "answer": 0,
    "explanation": "ショクダイオオコンニャクは高さ2〜3メートルにもなる世界最大級の花序をつけます。開花は数年に一度で、数日でしぼんでしまいます。",
    "hint": "英語で「死体花」とも呼ばれ、名前に「燭台」と日本の食材名が入っています。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ショクダイオオコンニャク」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%A7%E3%82%AF%E3%83%80%E3%82%A4%E3%82%AA%E3%82%AA%E3%82%B3%E3%83%B3%E3%83%8B%E3%83%A3%E3%82%AF#:~:text=%E4%B8%96%E7%95%8C%E6%9C%80%E5%A4%A7%E7%B4%9A%E3%81%AE%E9%9D%9E%E5%88%86%E6%9E%9D%E8%8A%B1%E5%BA%8F%E3%82%92%E5%BD%A2%E6%88%90%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7%E7%9F%A5%E3%82%89%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "plt-baobab-water-trunk",
    "category": "植物",
    "prompt": "アフリカやマダガスカルに自生し、太い幹に\n大量の水分を蓄えることで知られる巨木はどれ？",
    "choices": [
      "ユーカリ",
      "マホガニー",
      "バオバブ",
      "チーク"
    ],
    "answer": 2,
    "explanation": "バオバブは乾季を乗り切るため、スポンジ状の柔らかな木部に大量の水分を蓄えます。枝が根のように見える姿から「逆さの木」とも呼ばれます。",
    "hint": "小説『星の王子さま』にも登場する、ずんぐりとした太い幹が特徴の巨木です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「バオバブ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%82%AA%E3%83%90%E3%83%96#%E7%89%B9%E5%BE%B4:~:text=%E5%A4%A7%E6%9C%A8%E3%81%AE%E5%B9%B9%E3%81%AB%E3%81%AF10%E3%83%88%E3%83%B3%E3%82%82%E3%81%AE%E6%B0%B4%E5%88%86%E3%82%92%E8%93%84%E3%81%88%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "plt-mangrove-brackish-water",
    "category": "植物",
    "prompt": "熱帯や亜熱帯の、海水と淡水が混ざり合う\n汽水域の沿岸に生育する植物群落を何という？",
    "choices": [
      "サバンナ",
      "タイガ",
      "ツンドラ",
      "マングローブ"
    ],
    "answer": 3,
    "explanation": "マングローブは特定の1種ではなく、ヒルギ科など潮間帯に生育する樹木群の総称です。日本では沖縄県や鹿児島県の沿岸に見られます。",
    "hint": "塩分を排出する仕組みや呼吸根をもち、日本では西表島などが有名な群生地です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「マングローブ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%B3%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%96#:~:text=%E7%86%B1%E5%B8%AF%E3%81%8A%E3%82%88%E3%81%B3%E4%BA%9C%E7%86%B1%E5%B8%AF%E5%9C%B0%E5%9F%9F%E3%81%AE%E6%B2%B3%E5%8F%A3%E6%B1%BD%E6%B0%B4%E5%9F%9F,%E3%81%99%E3%82%8B%E5%B8%B8%E7%B7%91%E3%81%AE%E9%AB%98%E6%9C%A8%E3%82%84%E4%BD%8E%E6%9C%A8%E3%81%AE%E7%B7%8F%E7%A7%B0"
    }
  },
  {
    "id": "plt-coast-redwood-tallest",
    "category": "植物",
    "prompt": "北アメリカ西海岸に生育し、世界で最も\n樹高が高い木として知られる針葉樹はどれ？",
    "choices": [
      "セコイア",
      "バオバブ",
      "ユーカリ",
      "アカシア"
    ],
    "answer": 0,
    "explanation": "アメリカ西海岸の霧が多い地域に育つセコイア（セコイアメスギ）は樹高100メートルを超え、世界最高記録の木「ハイペリオン」もこの種です。",
    "hint": "英語では「コースト・レッドウッド」と呼ばれ、カリフォルニア州の国立公園で有名です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「セコイア」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BB%E3%82%B3%E3%82%A4%E3%82%A2#%E7%89%B9%E7%AD%86%E3%81%95%E3%82%8C%E3%82%8B%E5%80%8B%E4%BD%93:~:text=%E3%82%BB%E3%82%B3%E3%82%A4%E3%82%A2%E3%81%AF%E4%B8%96%E7%95%8C%E3%81%A7%E6%9C%80%E3%82%82%E9%AB%98%E3%81%84%E6%9C%A8%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "plt-timberline-alpine",
    "category": "植物",
    "prompt": "標高や緯度が高くなり、低温や強風のため\n高木が生育できなくなる境界線を何という？",
    "choices": [
      "積雪限界",
      "等高線",
      "森林限界",
      "樹冠線"
    ],
    "answer": 2,
    "explanation": "森林限界より高い高山帯では、高木が育たずハイマツなどの低木帯や高山植物のお花畑が広がります。本州中部では標高約2500m付近です。",
    "hint": "これより上は高い木が森をつくれなくなる「森の境目」を意味する漢字4文字です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「森林限界」",
      "url": "https://ja.wikipedia.org/wiki/%E6%A3%AE%E6%9E%97%E9%99%90%E7%95%8C#%E5%AE%9A%E7%BE%A9:~:text=%E3%81%82%E3%82%8B%E7%89%B9%E6%AE%8A%E3%81%AA%E7%94%9F%E8%82%B2%E6%9D%A1%E4%BB%B6%E3%82%92%E5%82%99%E3%81%88%E3%81%9F%E6%A4%8D%E7%89%A9%E3%81%AF%E6%A3%AE%E6%9E%97%E9%99%90%E7%95%8C%E3%82%92%E8%B6%8A%E3%81%88%E3%81%A6%E8%82%B2%E3%81%A4%E3%81%93%E3%81%A8%E3%81%8C%E3%81%A7%E3%81%8D"
    }
  },
  {
    "id": "plt-welwitschia-two-leaves",
    "category": "植物",
    "prompt": "アフリカのナミブ砂漠に自生し、一生のうちに\nたった2枚の本葉を伸ばし続ける裸子植物は？",
    "choices": [
      "アガベ",
      "ウェルウィッチア",
      "アロエベラ",
      "ユッカ"
    ],
    "answer": 1,
    "explanation": "ウェルウィッチアは和名で「キソウテンガイ（奇想天外）」と呼ばれ、2枚の葉が基部から何百年も伸び続け、風で裂けて帯状になります。",
    "hint": "和名は「奇想天外」で、発見したオーストリアの植物学者の姓が学名になっています。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ウェルウィッチア」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%82%A7%E3%83%AB%E3%82%A6%E3%82%A3%E3%83%83%E3%83%81%E3%82%A2#:~:text=%E5%92%8C%E5%90%8D%E3%81%AF%E3%82%B5%E3%83%90%E3%82%AF%E3%82%AA%E3%83%A2%E3%83%88%EF%BC%88%E7%A0%82%E6%BC%A0%E4%B8%87%E5%B9%B4%E9%9D%92%EF%BC%89%E3%82%84%E3%82%AD%E3%82%BD%E3%82%A6%E3%83%86%E3%83%B3%E3%82%AC%E3%82%A4%EF%BC%88%E5%A5%87%E6%83%B3%E5%A4%A9%E5%A4%96%EF%BC%89%E3%80%82"
    }
  },
  {
    "id": "plt-banyan-aerial-roots",
    "category": "植物",
    "prompt": "沖縄など熱帯・亜熱帯に分布し、枝から多数の\n「気根」を垂らして地面に根を下ろすクワ科の木は？",
    "choices": [
      "デイゴ",
      "ハイビスカス",
      "ソテツ",
      "ガジュマル"
    ],
    "answer": 3,
    "explanation": "ガジュマルは枝から伸びた気根が地面に届くと支柱根として太くなり、複雑に絡み合った姿になります。沖縄では精霊キジムナーが宿るとされます。",
    "hint": "沖縄の伝説で「キジムナー」という精霊が棲むと伝えられる、太く絡まる木です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ガジュマル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AC%E3%82%B8%E3%83%A5%E3%83%9E%E3%83%AB#:~:text=%E4%BA%9C%E7%86%B1%E5%B8%AF%E3%81%8B%E3%82%89%E7%86%B1%E5%B8%AF%E5%9C%B0%E6%96%B9%E3%81%AB%E5%88%86%E5%B8%83%E3%81%99%E3%82%8B%E3%82%AF%E3%83%AF%E7%A7%91%E3%82%A4%E3%83%81%E3%82%B8%E3%82%AF%E5%B1%9E%E3%81%AE%E5%B8%B8%E7%B7%91%E9%AB%98%E6%9C%A8%E3%80%82"
    }
  },
  {
    "id": "plt-eucalyptus-koala",
    "category": "植物",
    "prompt": "オーストラリアを原産とし、コアラの主な食料となる\nことで知られるフトモモ科の樹木はどれ？",
    "choices": [
      "アカシア",
      "ユーカリ",
      "マカダミア",
      "パパイヤ"
    ],
    "answer": 1,
    "explanation": "ユーカリの葉には多くの動物にとって有毒な精油やタンニンが含まれますが、コアラは特殊な腸内細菌と長い盲腸で解毒して食べることができます。",
    "hint": "爽やかな香りのオイルがアロマにも使われる、成長がとても速いオーストラリアの木です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ユーカリ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A6%E3%83%BC%E3%82%AB%E3%83%AA#%E3%82%B3%E3%82%A2%E3%83%A9:~:text=%E3%83%A6%E3%83%BC%E3%82%AB%E3%83%AA%E3%81%AF%E3%82%B3%E3%82%A2%E3%83%A9%E3%81%AE%E9%A3%9F%E6%96%99%E3%81%A8%E3%81%97%E3%81%A6%E7%9F%A5%E3%82%89%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "plt-victoria-amazonica",
    "category": "植物",
    "prompt": "南米アマゾン川流域に分布し、縁が立ち上がった\n巨大な円形の浮葉をもつスイレン科の植物はどれ？",
    "choices": [
      "オオオニバス",
      "ハス",
      "ホテイアオイ",
      "ジュンサイ"
    ],
    "answer": 0,
    "explanation": "オオオニバスの葉は直径2メートル近くに達し、裏側に張り巡らされた太い葉脈と空気の浮力によって、小さな子どもが乗れるほどの強度を持ちます。",
    "hint": "植物園のイベントで子どもが大きな丸い葉の上に乗る体験が有名な水草です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「オオオニバス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%82%AA%E3%82%AA%E3%83%8B%E3%83%90%E3%82%B9#:~:text=%E5%8D%97%E7%B1%B3%E3%81%AE%E3%82%A2%E3%83%9E%E3%82%BE%E3%83%B3%E5%B7%9D%E6%B5%81%E5%9F%9F%E3%81%AB%E7%94%9F%E8%82%B2%E3%81%97%E3%80%81%E6%A4%8D%E7%89%A9%E5%9C%92%E3%81%AA%E3%81%A9%E3%81%A7%E6%A0%BD%E5%9F%B9%E3%81%95%E3%82%8C%E3%82%8B%E3%81%93%E3%81%A8%E3%82%82%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "plt-coconut-mesocarp",
    "category": "植物",
    "prompt": "ココヤシの果実が海に浮いて遠くの島へ運ばれるのを\n助ける、厚い繊維質の部分はどれ？",
    "choices": [
      "胚乳",
      "種皮",
      "中果皮",
      "がく"
    ],
    "answer": 2,
    "explanation": "ココヤシの果実は外果皮・厚い繊維質の中果皮・硬い内果皮からなります。空気を多く含む中果皮が浮き輪の役目を果たし、海流散布を可能にします。",
    "hint": "果実の皮を3層に分けたときの真ん中の層で、ヤシ繊維（コイア）の原料になります。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ココヤシ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%82%B3%E3%83%A4%E3%82%B7#%E7%94%9F%E6%85%8B:~:text=%E5%85%B8%E5%9E%8B%E7%9A%84%E3%81%AA%E6%B0%B4%E6%95%A3%E5%B8%83%E5%9E%8B%E3%81%AE%E7%A8%AE%E5%AD%90%E3%81%A7%E6%B0%B4%E3%81%AB%E6%B5%AE%E3%81%8B%E3%81%B6%E6%9E%9C%E5%AE%9F%E3%81%AF%E6%B5%B7%E6%B5%81%E3%81%AB%E4%B9%97%E3%82%8A"
    }
  },
  {
    "id": "plt-papyrus-egypt",
    "category": "植物",
    "prompt": "古代エジプトで筆記媒体の原料として使われ、\n英語の「paper」の語源になった水生植物はどれ？",
    "choices": [
      "アシ",
      "ガマ",
      "マコモ",
      "パピルス"
    ],
    "answer": 3,
    "explanation": "パピルスはナイル川流域などに生えるカヤツリグサ科の大型植物です。茎の髄を薄く切って縦横に並べ、圧着・乾燥させて書写材料にしました。",
    "hint": "ナイル川流域の湿地に茂り、茎を薄く裂いて圧着することで書写材料にしました。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「パピルス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%83%94%E3%83%AB%E3%82%B9#:~:text=%E5%8F%A4%E4%BB%A3%E3%82%A8%E3%82%B8%E3%83%97%E3%83%88%E3%81%A7%E4%BD%BF%E7%94%A8%E3%81%95%E3%82%8C%E3%81%9F%E6%96%87%E5%AD%97%E3%81%AE%E7%AD%86%E8%A8%98%E5%AA%92%E4%BD%93%E3%81%AE%E3%81%93%E3%81%A8%E3%80%82"
    }
  },
  {
    "id": "plt-someiyoshino-parents",
    "category": "植物",
    "prompt": "日本で最も広く植えられているサクラ「ソメイヨシノ」は、\nエドヒガンとどのサクラの交雑種？",
    "choices": [
      "ヤマザクラ",
      "オオシマザクラ",
      "カワヅザクラ",
      "カンヒザクラ"
    ],
    "answer": 1,
    "explanation": "DNA解析により、ソメイヨシノはエドヒガンを母系、オオシマザクラを父系とする雑種と確認されています。江戸末期に染井村から広まりました。",
    "hint": "伊豆諸島や伊豆半島に自生し、塩漬けの葉が桜餅を包むのに使われるサクラです。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ソメイヨシノ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E#%E6%A0%BD%E5%9F%B9%E5%93%81%E7%A8%AE:~:text=%E3%82%92%E7%88%B6%E3%81%A8%E3%81%99%E3%82%8B%E6%A0%BD%E5%9F%B9%E5%93%81%E7%A8%AE%E3%81%AE%E3%82%AF%E3%83%AD%E3%83%BC%E3%83%B3%E3%81%A7%E3%81%82%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8C%E8%A8%BC%E6%98%8E%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%EF%BC%88%23%E9%81%BA%E4%BC%9D%E5%AD%90%E8%A7%A3%E6%9E%90%E3%81%AE%E7%B5%90%E6%9E%9C%EF%BC%89%E3%80%82"
    }
  },
  {
    "id": "plt-sakura-petal-notch",
    "category": "植物",
    "prompt": "ウメやモモと見分ける代表的な特徴として、\n一般的なサクラの花びらの先端はどうなっている？",
    "choices": [
      "切れ込みがある",
      "丸くなっている",
      "細く尖っている",
      "らせん状に巻いている"
    ],
    "answer": 0,
    "explanation": "バラ科の3種は花びらの先端で見分けやすく、ウメは丸く、モモはやや尖り、サクラは先端が小さく割れた切れ込みがあるのが基本の特徴です。",
    "hint": "ハート形の上部のように、花びらの先が2つに小さく分かれているのが目印です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「サクラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%82%AF%E3%83%A9#%E6%97%A5%E6%9C%AC%E5%9B%BD%E5%A4%96%E3%81%A7%E3%81%AE%E3%82%B5%E3%82%AF%E3%83%A9:~:text=%E3%81%9D%E3%82%8C%E3%82%89%E3%81%AE%E7%A8%AE%E3%81%AF%E5%B0%8F%E3%81%95%E3%81%AA%E8%8A%B1%E3%82%92%E3%81%A4%E3%81%91%E3%82%8B%E3%82%82%E3%81%AE%E3%81%8C%E5%A4%9A%E3%81%8F"
    }
  },
  {
    "id": "plt-hydrangea-soil-ph",
    "category": "植物",
    "prompt": "アジサイの花（がく）の色が青系や赤系に変化する\n主な要因として知られる土壌の性質はどれ？",
    "choices": [
      "塩分濃度",
      "砂の割合",
      "酸性度",
      "鉄の磁力"
    ],
    "answer": 2,
    "explanation": "酸性の土壌ではアルミニウムが溶け出してアジサイに吸収され青系になり、中性〜アルカリ性では吸収されにくく赤・ピンク系になりやすくなります。",
    "hint": "pH（ペーハー）の値で表される、土の性質の度合いです。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「アジサイ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%B8%E3%82%B5%E3%82%A4#%E8%8A%B1%E3%81%AE%E8%89%B2:~:text=%E3%82%A2%E3%82%B8%E3%82%B5%E3%82%A4%E3%81%AF%E5%9C%9F%E5%A3%8C%E3%81%AEpH%EF%BC%88%E9%85%B8%E6%80%A7%E5%BA%A6%EF%BC%89%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E8%8A%B1%E3%81%AE%E8%89%B2%E3%81%8C%E5%A4%89%E3%82%8F%E3%82%8A"
    }
  },
  {
    "id": "plt-sugi-japanese-cedar",
    "category": "植物",
    "prompt": "日本固有の針葉樹で、日本の人工林の中で\n最も広い面積を占めている樹木はどれ？",
    "choices": [
      "ヒノキ",
      "アカマツ",
      "カラマツ",
      "スギ"
    ],
    "answer": 3,
    "explanation": "スギは日本特産の常緑針葉樹で、成長が速くまっすぐ育つため戦後の拡大造林で全国に植えられ、現在も日本の人工林面積の約4割を占めます。",
    "hint": "春に大量の花粉を飛ばすことでも知られる、日本の林業の主役となる木です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「スギ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%82%AE#%E4%BA%BA%E9%96%93%E3%81%A8%E3%81%AE%E9%96%A2%E3%82%8F%E3%82%8A:~:text=%E6%97%A5%E6%9C%AC%E3%81%A7%E3%81%AF%E6%9C%A8%E6%9D%90%E7%94%A8%E3%81%AE%E3%82%B9%E3%82%AE%E3%81%AE%E6%A4%8D%E6%9E%97%E3%81%8C%E6%88%A6%E5%BE%8C%E7%9B%9B%E3%82%93%E3%81%AB%E8%A1%8C%E3%82%8F%E3%82%8C%E3%81%9F%E3%81%9F%E3%82%81%E4%BA%BA%E5%B7%A5%E6%9E%97%E9%9D%A2%E7%A9%8D%E3%81%AE%E7%B4%8445%25%E3%82%92%E5%8D%A0%E3%82%81"
    }
  },
  {
    "id": "plt-hinoki-cypress",
    "category": "植物",
    "prompt": "日本特産の針葉樹で、優れた耐久性と芳香から\n神社仏閣の建築材や高級浴槽に用いられてきた木は？",
    "choices": [
      "ブナ",
      "ヒノキ",
      "ケヤキ",
      "クヌギ"
    ],
    "answer": 1,
    "explanation": "ヒノキは耐水性や保存性が極めて高く、法隆寺などの歴史的木造建築にも使われてきました。さわやかな香りには抗菌作用のある成分が含まれます。",
    "hint": "漢字で「檜」と書き、高級な木の風呂や能舞台の床材としても有名な木です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ヒノキ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%92%E3%83%8E%E3%82%AD#%E6%9C%A8%E6%9D%90:~:text=%E5%A5%88%E8%89%AF%E6%99%82%E4%BB%A3%E4%BB%A5%E9%99%8D%E3%81%AB%E7%9B%9B%E3%82%93%E3%81%AB%E5%BB%BA%E3%81%A6%E3%82%89%E3%82%8C%E3%81%9F%E5%AE%AE%E6%AE%BF%E3%82%84%E7%A5%9E%E7%A4%BE%E4%BB%8F%E9%96%A3%E3%80%81%E5%9F%8E%E3%81%AB%E3%81%AF%E3%80%81%E3%83%92%E3%83%8E%E3%82%AD%E6%9D%90%E3%81%8C%E4%B8%BB%E3%81%AB%E4%BD%BF%E3%82%8F%E3%82%8C%E3%81%9F"
    }
  },
  {
    "id": "plt-yakusugi-age",
    "category": "植物",
    "prompt": "鹿児島県の屋久島に自生するスギのうち、\n一般に「屋久杉」と呼ばれる基準となる樹齢は？",
    "choices": [
      "300年以上",
      "500年以上",
      "1000年以上",
      "3000年以上"
    ],
    "answer": 2,
    "explanation": "屋久島の標高500メートル以上に自生するスギのうち、樹齢1000年以上のものが屋久杉、1000年未満のものは小杉（こすぎ）と呼ばれます。",
    "hint": "「千年」をひとつの節目とし、それに満たない若い木は「小杉」と呼ばれます。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「屋久杉」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B1%8B%E4%B9%85%E6%9D%89#:~:text=%E3%81%93%E3%81%AE%E3%81%86%E3%81%A1%E6%A8%B9%E9%BD%A21000%E5%B9%B4%E4%BB%A5%E4%B8%8A%E3%81%AE%E3%82%82%E3%81%AE%E3%82%92%E6%8C%87%E3%81%97"
    }
  },
  {
    "id": "plt-karamatsu-deciduous-conifer",
    "category": "植物",
    "prompt": "日本に自生する針葉樹の中で、唯一秋に葉が\n黄色く色づいて冬に落葉する樹木はどれ？",
    "choices": [
      "カラマツ",
      "アカマツ",
      "モミ",
      "ツガ"
    ],
    "answer": 0,
    "explanation": "針葉樹の多くは冬も緑の常緑樹ですが、日本固有種のカラマツは秋に黄金色に黄葉して葉を落とします。長野県や北海道の林でよく見られます。",
    "hint": "漢字で「落葉松」とも書き、信州の高原で見られる黄金色の紅葉が有名です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「カラマツ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%A9%E3%83%9E%E3%83%84#:~:text=%E6%97%A5%E6%9C%AC%E7%94%A3%E9%87%9D%E8%91%89%E6%A8%B9%E3%81%AE%E4%B8%AD%E3%81%A7%E3%81%AF%E3%80%81%E5%94%AF%E4%B8%80%E3%81%AE%E8%90%BD%E8%91%89%E6%A8%B9%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "plt-beech-shirakami",
    "category": "植物",
    "prompt": "青森県と秋田県にまたがる世界自然遺産・白神山地に\n広がる原生林の主役となっている落葉広葉樹は？",
    "choices": [
      "スギ",
      "クスノキ",
      "シラカバ",
      "ブナ"
    ],
    "answer": 3,
    "explanation": "白神山地には人為的な影響をほとんど受けていない世界最大級のブナ原生林が広がっています。ブナの森は保水力が高く「緑のダム」とも呼ばれます。",
    "hint": "漢字で木へんに「無」と書く、東日本を中心とした冷温帯を代表する落葉広葉樹です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ブナ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%96%E3%83%8A#%E8%B1%A1%E5%BE%B4:~:text=%E3%83%96%E3%83%8A%E3%81%AE%E5%8E%9F%E7%94%9F%E6%9E%97%E3%81%8C%E5%A4%A7%E9%9D%A2%E7%A9%8D%E3%81%A7%E6%AE%8B%E3%82%8B%E7%99%BD%E7%A5%9E%E5%B1%B1%E5%9C%B0%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E8%87%AA%E7%84%B6%E4%BF%9D%E8%AD%B7%E9%81%8B%E5%8B%95%E3%81%AE%E5%BD%B1%E9%9F%BF%E3%82%82%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "plt-camphor-tree-camphor",
    "category": "植物",
    "prompt": "神社のご神木として親しまれ、古くから防虫剤\n「樟脳（しょうのう）」の原料とされた常緑高木は？",
    "choices": [
      "ケヤキ",
      "クスノキ",
      "エノキ",
      "イヌマキ"
    ],
    "answer": 1,
    "explanation": "クスノキの葉や材には爽やかな香りの樟脳が含まれ、虫を寄せ付けにくいため古くからタンスの防虫剤や仏像の彫刻材として重宝されてきました。",
    "hint": "木へんに「章」と書く大木で、葉をもむとスッとする清涼感のある香りがします。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「クスノキ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%82%B9%E3%83%8E%E3%82%AD#%E8%91%97%E5%90%8D%E3%81%AA%E3%82%AF%E3%82%B9%E3%83%8E%E3%82%AD:~:text=%E5%9C%B0%E5%85%83%E3%81%A7%E3%81%AF%E3%80%8C%E5%A4%A7%E3%81%8F%E3%81%99%E3%81%95%E3%82%93%E3%80%8D%E3%81%AE%E5%91%BC%E3%81%B3%E5%90%8D%E3%81%A7%E8%A6%AA%E3%81%97%E3%81%BE%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E6%B0%B4%E5%B1%8B%E7%A5%9E%E7%A4%BE%E3%81%AE%E5%BE%A1%E7%A5%9E%E6%9C%A8"
    }
  },
  {
    "id": "plt-akamatsu-matsutake",
    "category": "植物",
    "prompt": "秋の高級食材として知られるマツタケは、\n日本の山林で主にどの木の根に共生して生える？",
    "choices": [
      "スギ",
      "ブナ",
      "アカマツ",
      "クヌギ"
    ],
    "answer": 2,
    "explanation": "マツタケは生きたアカマツなどの根に菌根をつくって共生する菌類です。栄養の少ない痩せた土壌のアカマツ林で発生しやすい性質があります。",
    "hint": "樹皮が赤みがかっており、名前に「赤」とつく日本を代表するマツの仲間です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「アカマツ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%AB%E3%83%9E%E3%83%84#%E7%94%9F%E6%85%8B:~:text=%E6%A8%B9%E6%9C%A8%E3%81%AB%E3%81%A8%E3%81%A3%E3%81%A6%E3%81%AF%E8%8F%8C%E6%A0%B9%E3%82%92%E5%BD%A2%E6%88%90,%E7%97%85%E5%8E%9F%E5%BE%AE%E7%94%9F%E7%89%A9%E3%81%AE%E9%A7%86%E9%99%A4%E7%AD%89%E3%81%AE%E5%88%A9%E7%82%B9%E3%81%8C%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "plt-ooga-lotus",
    "category": "植物",
    "prompt": "1951年に千葉県の遺跡から発掘された約2000年前の\n種子から発芽・開花したハスを何という？",
    "choices": [
      "大賀ハス",
      "平泉ハス",
      "縄文ハス",
      "古代紅ハス"
    ],
    "answer": 0,
    "explanation": "植物学者の大賀一郎博士らが千葉市の検見川遺跡の泥炭層から発掘した種子を育て、翌1952年に開花に成功しました。現在も各地で受け継がれています。",
    "hint": "発掘と開花を主導した植物学者の苗字を冠した名前で、千葉市の花にもなっています。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「大賀ハス」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%A7%E8%B3%80%E3%83%8F%E3%82%B9#:~:text=%E5%8D%83%E8%91%89%E7%9C%8C%E5%8D%83%E8%91%89%E5%B8%82%E6%A4%9C%E8%A6%8B%E5%B7%9D,%E3%81%AE%E8%90%BD%E5%90%88%E9%81%BA%E8%B7%A1%E3%81%A7%E7%99%BA%E6%8E%98%E3%81%95%E3%82%8C%E3%81%9F"
    }
  },
  {
    "id": "plt-lycoris-radiata-poison",
    "category": "植物",
    "prompt": "秋分の頃に鮮やかな赤い花を咲かせ、\n球根に「リコリン」という毒を含む植物はどれ？",
    "choices": [
      "コスモス",
      "キキョウ",
      "アザミ",
      "ヒガンバナ"
    ],
    "answer": 3,
    "explanation": "ヒガンバナは別名「曼珠沙華（まんじゅしゃげ）」といい、全草とくに鱗茎に強い毒のリコリンを含みます。モグラやネズミ除けに田のあぜに植えられました。",
    "hint": "「曼珠沙華」とも呼ばれ、花が枯れたあとに葉が伸びてくる不思議な特徴があります。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ヒガンバナ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%92%E3%82%AC%E3%83%B3%E3%83%90%E3%83%8A#%E5%90%8D%E5%89%8D:~:text=%E5%88%A5%E5%90%8D%E3%81%AE%E6%9B%BC%E7%8F%A0%E6%B2%99%E8%8F%AF%EF%BC%88%E3%83%9E%E3%83%B3%E3%82%B8%E3%83%A5%E3%82%B7%E3%83%A3%E3%82%B2%EF%BC%89%E3%81%AF%E5%8F%A4%E3%81%8F%E3%81%8B%E3%82%89%E6%AD%8C%E3%81%AB%E8%A9%A0%E3%81%BE%E3%82%8C%E3%81%9F%E3%81%93%E3%81%A8%E3%81%A7%E3%82%82%E7%9F%A5%E3%82%89%E3%82%8C"
    }
  },
  {
    "id": "plt-camellia-mejiro",
    "category": "植物",
    "prompt": "昆虫が少ない冬に咲くヤブツバキの花の蜜を吸い、\n花粉を運ぶ主な役割を担う小鳥はどれ？",
    "choices": [
      "スズメ",
      "メジロ",
      "ツバメ",
      "セキレイ"
    ],
    "answer": 1,
    "explanation": "ヤブツバキは冬に赤い花と豊富な蜜で鳥を誘う「鳥媒花」です。特にメジロが蜜を吸う際、顔についた花粉を別の花へ運ぶ重要な役割を果たします。",
    "hint": "ウグイス色の体に目の周りの白い輪が特徴の、甘い蜜が大好きな小鳥です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ツバキ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%84%E3%83%90%E3%82%AD#%E5%88%86%E5%B8%83%E3%83%BB%E7%94%9F%E8%82%B2%E5%9C%B0:~:text=%E3%83%A1%E3%82%B8%E3%83%AD%E3%81%AA%E3%81%A9%E3%81%AE%E9%87%8E%E9%B3%A5%E3%81%AB%E8%9C%9C%E3%82%92%E5%90%B8%E3%82%8F%E3%81%9B%E3%80%81%E8%8A%B1%E7%B2%89%E3%82%92%E5%8F%97%E3%81%91%E6%B8%A1%E3%81%99%E9%B3%A5%E5%AA%92%E8%8A%B1%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "plt-ume-rosaceae",
    "category": "植物",
    "prompt": "早春に香り高い花を咲かせる「ウメ」は、\n植物の分類では次のうちどの科に属する？",
    "choices": [
      "バラ科",
      "ツバキ科",
      "ミカン科",
      "モクセイ科"
    ],
    "answer": 0,
    "explanation": "ウメはサクラやモモ、アンズ、リンゴと同じバラ科の落葉高木です。果実の梅干しや梅酒のほか、花を観賞する「花梅」も古くから親しまれています。",
    "hint": "サクラ、モモ、イチゴ、リンゴなども同じグループに属する大きな科です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ウメ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%83%A1#:~:text=%E3%83%90%E3%83%A9%E7%A7%91%E3%82%B5%E3%82%AF%E3%83%A9%E5%B1%9E%E3%81%AE%E8%90%BD%E8%91%89%E9%AB%98%E6%9C%A8"
    }
  },
  {
    "id": "plt-kudzu-starch",
    "category": "植物",
    "prompt": "秋の七草のひとつに数えられ、乾燥させた根が\n漢方薬「葛根湯」の原料にもなるマメ科の植物は？",
    "choices": [
      "ハギ",
      "オミナエシ",
      "クズ",
      "フジバカマ"
    ],
    "answer": 2,
    "explanation": "クズは繁殖力が非常に強いマメ科のつる性多年草です。肥大した根から取れるでんぷんは葛餅や葛切りに、乾燥させた根は漢方薬の葛根湯に使われます。",
    "hint": "太い根から採れるでんぷんは、和菓子の材料としても広く使われるつる植物です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「クズ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%82%BA#:~:text=%E8%8A%B1%E3%81%AF%E4%B8%87%E8%91%89%E3%81%AE%E6%98%94%E3%81%8B%E3%82%89%E7%A7%8B%E3%81%AE%E4%B8%83%E8%8D%89%E3%81%AE%E4%B8%80%E3%81%A4%E3%81%AB%E6%95%B0%E3%81%88%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "plt-strawberry-receptacle",
    "category": "植物",
    "prompt": "イチゴの赤くて甘い可食部は、植物学的には\n花のどの部分が肥大してできたもの？",
    "choices": [
      "子房",
      "花弁",
      "がく",
      "花托"
    ],
    "answer": 3,
    "explanation": "イチゴの赤い実のように見える部分は花茎の先端の「花托（花床）」が膨らんだ偽果です。表面の小さな粒ひとつひとつが本来の果実（痩果）にあたります。",
    "hint": "花びらやめしべを載せる茎の先端の土台が、赤く大きく膨らんだ部分です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「イチゴ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%83%81%E3%82%B4#%E6%A0%BD%E5%9F%B9:~:text=%E8%8A%B1%E3%81%AE%E4%BB%98%E3%81%91%E6%A0%B9%E3%81%AE%E8%8A%B1%E6%89%98%E9%83%A8%E5%88%86%E3%81%8C%E8%82%A5%E5%A4%A7%E3%81%97%E3%81%A6%E3%81%A7%E3%81%8D%E3%81%9F%E5%81%BD%E6%9E%9C%E3%81%A7"
    }
  },
  {
    "id": "plt-fig-syconium",
    "category": "植物",
    "prompt": "イチジクが漢字で「無花果」と書く由来になっている、\n花の咲き方の特徴はどれ？",
    "choices": [
      "一生花を咲かせない",
      "袋状の花托の内側に咲く",
      "地下の根の先に咲く",
      "葉の裏にだけ咲く"
    ],
    "answer": 1,
    "explanation": "イチジクは外から花が見えないため「無花果」と書かれますが、実は私たちが食べる果実のような袋（花嚢）の内側に無数の小さな花が咲いています。",
    "hint": "実を半分に割ったときに見える赤くてつぶつぶした部分こそが、たくさんの花の集まりです。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「イチジク」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%83%81%E3%82%B8%E3%82%AF#:~:text=%E3%82%A4%E3%83%81%E3%82%B8%E3%82%AF%EF%BC%88%E7%84%A1%E8%8A%B1%E6%9E%9C"
    }
  },
  {
    "id": "plt-pineapple-multiple-fruit",
    "category": "植物",
    "prompt": "パイナップルの果実は、ひとつの花からではなく\n植物学的にはどのような構造でできている？",
    "choices": [
      "多数の花の実が合体したもの",
      "1つの巨大な種子が膨らんだもの",
      "地下の塊茎がせり出したもの",
      "葉柄が丸く巻き込んだもの"
    ],
    "answer": 0,
    "explanation": "パイナップルは茎の先に100個以上の小さな花が密集して咲き、それぞれの果実と花軸が合体して1つの大きな塊（複合果）になったものです。",
    "hint": "表面のうろこのような模様ひとつひとつが、もともとは別々の花だった名残です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「パイナップル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%82%A4%E3%83%8A%E3%83%83%E3%83%97%E3%83%AB#%E5%BD%A2%E6%85%8B:~:text=60%E3%82%BB%E3%83%B3%E3%83%81%E3%83%A1%E3%83%BC%E3%83%88%E3%83%AB%20(cm)%20%E3%81%8B%E3%82%89%E9%95%B7%E3%81%84%E3%82%82%E3%81%AE%E3%81%A7%E3%81%AF100%20cm%E3%81%AB%E8%87%B3%E3%82%8B%E8%8A%B1%E8%BB%B8%E3%81%8C%E4%BC%B8%E3%81%B3"
    }
  },
  {
    "id": "plt-tomato-solanaceae",
    "category": "植物",
    "prompt": "トマト、ピーマン、トウガラシ、ペチュニアなどが\n共通して属する植物の分類上の「科」はどれ？",
    "choices": [
      "ウリ科",
      "アブラナ科",
      "ナス科",
      "マメ科"
    ],
    "answer": 2,
    "explanation": "トマトやピーマン、トウガラシ、タバコなどはすべてナス科に属します。花の形がよく似ており、中南米を原産とする野菜が多いのも特徴です。",
    "hint": "夏に実る紫色の身近な野菜の名前が、そのまま科の名前になっています。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ナス科」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8A%E3%82%B9%E7%A7%91#%E7%89%B9%E5%BE%B4:~:text=%E3%82%B8%E3%83%A3%E3%82%AC%E3%82%A4%E3%83%A2%E3%81%AA%E3%81%A9%E3%81%8C%E5%B1%9E%E3%81%99%E3%82%8B%E3%83%8A%E3%82%B9%E5%B1%9E"
    }
  },
  {
    "id": "plt-cucumber-cucurbitaceae",
    "category": "植物",
    "prompt": "キュウリ、スイカ、メロン、カボチャなどが\n共通して属する植物の分類上の「科」はどれ？",
    "choices": [
      "ナス科",
      "バラ科",
      "キク科",
      "ウリ科"
    ],
    "answer": 3,
    "explanation": "キュウリやスイカ、メロン、ゴーヤ、ヘチマなどはウリ科のつる性植物です。巻きひげを持ち、雄花と雌花が別々に咲くものが多いのが特徴です。",
    "hint": "巻きひげを伸ばして育ち、スイカやキュウリの漢字にも共通する文字がつく科です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ウリ科」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%83%AA%E7%A7%91#%E7%89%B9%E5%BE%B4:~:text=%E3%82%AD%E3%83%A5%E3%82%A6%E3%83%AA%E3%80%81%E3%82%B9%E3%82%A4%E3%82%AB%E3%80%81%E3%82%AB%E3%83%9C%E3%83%81%E3%83%A3"
    }
  },
  {
    "id": "plt-poaceae-staple-crops",
    "category": "植物",
    "prompt": "コムギ、トウモロコシ、サトウキビ、ススキなどが\n共通して属する植物の分類上の「科」はどれ？",
    "choices": [
      "マメ科",
      "イネ科",
      "ユリ科",
      "タデ科"
    ],
    "answer": 1,
    "explanation": "人類の主食を支える世界三大穀物はすべてイネ科の単子葉植物です。細長い葉と節のある茎を持ち、風媒花で効率よく大量の種子をつくります。",
    "hint": "日本の主食であるお米ができる作物の名前が、そのまま科の名前になっています。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「イネ科」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%83%8D%E7%A7%91#%E5%88%A9%E7%94%A8%E3%81%AE%E4%BE%8B:~:text=%E7%A9%8E%E6%9E%9C%E9%83%A8%E5%88%86%E3%82%92%E9%A3%9F%E7%94%A8%E3%81%A8%E3%81%97%E3%81%9F%E3%82%82%E3%81%AE%E3%81%8C%E7%8B%AD%E7%BE%A9%E3%81%AE%E7%A9%80%E7%89%A9%E3%81%A7%E3%81%82%E3%82%8A%E3%80%81%E5%85%A8%E3%81%A6%E3%82%A4%E3%83%8D%E7%A7%91%E3%81%AB%E5%B1%9E%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "plt-buckwheat-polygonaceae",
    "category": "植物",
    "prompt": "蕎麦（そば）の原料となる植物「ソバ」は、\nコムギなどのイネ科ではなくどの科に属する？",
    "choices": [
      "イネ科",
      "マメ科",
      "タデ科",
      "セリ科"
    ],
    "answer": 2,
    "explanation": "ソバは穀物のように利用されますがイネ科ではなく、双子葉植物のタデ科に属します。痩せた土地でも短期間で育つため、古くから救荒作物としても重宝されました。",
    "hint": "「蓼食う虫も好きずき」のことわざに出てくる植物と同じグループです。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ソバ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BD%E3%83%90#%E6%A6%82%E8%A6%81:~:text=%E3%82%BD%E3%83%90%E3%81%AF%E3%82%BF%E3%83%87%E7%A7%91%EF%BC%88%E5%8F%8C%E5%AD%90%E8%91%89%E9%A1%9E%EF%BC%89%E3%81%A7%E3%81%82%E3%82%8A%E7%A9%80%E7%89%A9%E3%81%AE%E4%B8%AD%E3%81%A7%E3%81%AF%E5%B0%91%E6%95%B0%E6%B4%BE%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "plt-wasabi-brassicaceae",
    "category": "植物",
    "prompt": "独特のツンとした辛味をもつ日本原産のワサビは、\nキャベツやダイコンと同じどの科の植物？",
    "choices": [
      "アブラナ科",
      "ショウガ科",
      "セリ科",
      "ナス科"
    ],
    "answer": 0,
    "explanation": "ワサビはアブラナ科の多年草で、すりおろして細胞が壊れることで辛味成分のアリルイソチオシアネートが生成されます。清らかな湧き水でよく育ちます。",
    "hint": "春に黄色い十字形の花を咲かせる「菜の花」の仲間と同じ科です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ワサビ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AF%E3%82%B5%E3%83%93#%E6%9C%89%E5%8A%B9%E6%88%90%E5%88%86:~:text=%E8%8A%A5%E5%AD%90%E8%8F%9C%E3%81%AA%E3%81%A9%E3%82%A2%E3%83%96%E3%83%A9%E3%83%8A%E7%A7%91%E3%81%AE%E6%A4%8D%E7%89%A9,%E3%81%A8%E3%81%84%E3%81%86%E6%88%90%E5%88%86%E3%81%8C%E5%90%AB%E3%81%BE%E3%82%8C%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "plt-coffee-bean-seed",
    "category": "植物",
    "prompt": "焙煎して飲み物のコーヒーに使われる「コーヒー豆」は、\nコーヒーノキの果実のどの部分？",
    "choices": [
      "果皮",
      "果肉",
      "花芽",
      "種子"
    ],
    "answer": 3,
    "explanation": "コーヒーノキにはサクランボに似た赤い果実（コーヒーチェリー）が実り、その中に通常2粒入っている種子を取り出して乾燥・焙煎したものがコーヒー豆です。",
    "hint": "マメ科の豆ではなく、赤い実の中から取り出す「たね」の部分です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「コーヒーノキ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%BC%E3%83%92%E3%83%BC%E3%83%8E%E3%82%AD#%E6%A0%BD%E5%9F%B9%E3%81%AE%E6%96%B9%E6%B3%95:~:text=%E5%8F%8E%E7%A9%AB%E3%81%97%E3%81%9F%E5%AE%9F%E3%81%8B%E3%82%89%E7%A8%AE%E5%AD%90%E3%82%92%E5%8F%96%E3%82%8A%E5%87%BA%E3%81%97%E3%81%A6%E7%84%99%E7%85%8E%E3%81%97%E3%80%81%E3%82%B3%E3%83%BC%E3%83%92%E3%83%BC%E3%81%A8%E3%81%97%E3%81%A6%E9%A3%B2%E7%94%A8%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%82%82%E5%8F%AF%E8%83%BD%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "plt-tea-camellia-family",
    "category": "植物",
    "prompt": "緑茶・ウーロン茶・紅茶の原料になる「チャノキ」は、\n次のうちどの科に属する常緑樹？",
    "choices": [
      "バラ科",
      "ツバキ科",
      "ミカン科",
      "モクセイ科"
    ],
    "answer": 1,
    "explanation": "緑茶・ウーロン茶・紅茶はいずれもツバキ科のチャノキの葉から作られ、酸化（発酵）の度合いで分かれます。秋に白くて可憐な花を咲かせます。",
    "hint": "冬に赤い花を咲かせ、種子から油も採れる日本でおなじみの花木と同じ科です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「チャノキ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%83%A3%E3%83%8E%E3%82%AD#:~:text=%E3%83%84%E3%83%90%E3%82%AD%E7%A7%91%E3%83%84%E3%83%90%E3%82%AD%E5%B1%9E%E3%81%AE%E5%B8%B8%E7%B7%91%E6%A8%B9%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "plt-laurel-forest-japan",
    "category": "植物",
    "prompt": "西日本の低地などに本来広く見られる、ツバキや\nシイ、カシなど冬も葉を落とさない広葉樹の森は？",
    "choices": [
      "照葉樹林",
      "夏緑樹林",
      "針葉樹林",
      "紅樹林"
    ],
    "answer": 0,
    "explanation": "照葉樹林は、表面にツヤのある厚い葉をもつ常緑広葉樹からなる温暖帯の森林です。日本列島では関東以西の温暖な地域の自然林として代表的です。",
    "hint": "太陽の光を反射して、分厚い葉がツヤツヤと光り輝く様子から名付けられました。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「照葉樹林」",
      "url": "https://ja.wikipedia.org/wiki/%E7%85%A7%E8%91%89%E6%A8%B9%E6%9E%97#:~:text=%E7%85%A7%E8%91%89%E6%A8%B9%E6%9E%97%EF%BC%88%E3%81%97%E3%82%87%E3%81%86%E3%82%88%E3%81%86%E3%81%98%E3%82%85%E3%82%8A%E3%82%93"
    }
  },
  {
    "id": "plt-avocado-lauraceae",
    "category": "植物",
    "prompt": "「森のバター」とも呼ばれるアボカドは、\n次のうちどの科に属する常緑樹の果実？",
    "choices": [
      "バラ科",
      "ミカン科",
      "クスノキ科",
      "ブドウ科"
    ],
    "answer": 2,
    "explanation": "アボカドは中南米原産のクスノキ科ワニナシ属の常緑高木です。果肉に不飽和脂肪酸を豊富に含み、1つの大きな種子を中央に持っています。",
    "hint": "神社のご神木や樟脳の原料として知られる、日本の常緑高木と同じ科です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「アボカド」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%9C%E3%82%AB%E3%83%89#:~:text=%E3%81%A8%E3%81%AF%E3%80%81%E3%82%AF%E3%82%B9%E3%83%8E%E3%82%AD%E7%A7%91%E3%83%AF%E3%83%8B%E3%83%8A%E3%82%B7%E5%B1%9E%E3%81%AE%E5%B8%B8%E7%B7%91%E9%AB%98%E6%9C%A8%E3%81%8A%E3%82%88%E3%81%B3%E3%81%9D%E3%81%AE%E6%9E%9C%E5%AE%9F%E3%80%82"
    }
  },
  {
    "id": "plt-vanilla-orchid",
    "category": "植物",
    "prompt": "甘い香りの香料「バニラビーンズ」は、\n次のうちどの科のつる性植物の果実から作られる？",
    "choices": [
      "マメ科",
      "ショウガ科",
      "ヤシ科",
      "ラン科"
    ],
    "answer": 3,
    "explanation": "「ビーンズ」と呼ばれますがマメ科ではなく、メキシコ原産のラン科のつる植物の果実（さや）です。収穫後に発酵・乾燥を繰り返すことで独特の香りが生まれます。",
    "hint": "胡蝶蘭やカトレアなど、美しい花で人気のグループと同じ科です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「バニラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%83%8B%E3%83%A9#:~:text=%E3%83%A9%E3%83%B3%E7%A7%91%E3%83%90%E3%83%8B%E3%83%A9%E5%B1%9E%E3%81%AE%E5%B8%B8%E7%B7%91%E3%81%AE%E8%94%93%E6%80%A7%E6%A4%8D%E7%89%A9%E3%80%82"
    }
  },
  {
    "id": "plt-saffron-stigma",
    "category": "植物",
    "prompt": "パエリアやブイヤベースの色付けに使う高価な香辛料\n「サフラン」は、花のどの部分を乾燥させたもの？",
    "choices": [
      "花びら",
      "めしべ",
      "おしべ",
      "球根"
    ],
    "answer": 1,
    "explanation": "サフランはアヤメ科の紫色の花に3本だけある赤色のめしべ（柱頭）を手作業で摘み取って乾燥させます。1グラム採るのに百数十輪もの花が必要です。",
    "hint": "1輪の紫色の花からたった3本しか採れない、花の中央にある赤い糸状の器官です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「サフラン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%83%95%E3%83%A9%E3%83%B3#:~:text=%E3%81%AF%E3%82%A2%E3%83%A4%E3%83%A1%E7%A7%91%E3%81%AE%E5%A4%9A%E5%B9%B4%E8%8D%89%E3%81%8A%E3%82%88%E3%81%B3%E3%81%9D%E3%81%AE%E3%82%81%E3%81%97%E3%81%B9%E3%82%92%E4%B9%BE%E7%87%A5%E3%81%95%E3%81%9B%E3%81%9F%E9%A6%99%E8%BE%9B%E6%96%99%E3%82%92%E3%81%95%E3%81%99%E3%80%82"
    }
  },
  {
    "id": "plt-cinnamon-bark",
    "category": "植物",
    "prompt": "お菓子やカレーに広く使われる香辛料「シナモン」は、\nニッケイ属の樹木の主にどの部分から作られる？",
    "choices": [
      "樹皮",
      "果実",
      "種子",
      "根"
    ],
    "answer": 0,
    "explanation": "シナモン（桂皮）はクスノキ科ニッケイ属の樹木の枝から内樹皮を剥がして乾燥させたものです。乾燥すると自然に筒状に丸まり、シナモンスティックになります。",
    "hint": "クルクルと丸まった棒状のスティックの正体は、木の幹や枝を覆う外側の層です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「シナモン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%8A%E3%83%A2%E3%83%B3#:~:text=%E3%81%AE%E8%A4%87%E6%95%B0%E3%81%AE%E6%A8%B9%E6%9C%A8%E3%81%AE%E5%86%85%E6%A8%B9%E7%9A%AE%E3%81%8B%E3%82%89%E5%BE%97%E3%82%89%E3%82%8C%E3%82%8B%E9%A6%99%E8%BE%9B%E6%96%99%E3%82%92%E6%8C%87%E3%81%99%E3%80%82"
    }
  },
  {
    "id": "plt-chili-capsaicin-placenta",
    "category": "植物",
    "prompt": "トウガラシの辛味成分カプサイシンが、\n果実の中で最も多く含まれている部分はどれ？",
    "choices": [
      "果皮",
      "種子そのもの",
      "胎座（ワタ）",
      "へた"
    ],
    "answer": 2,
    "explanation": "種子が一番辛いと思われがちですが、カプサイシンが作られて最も高濃度に蓄えられるのは種子がついている白いワタ状の「胎座」の部分です。",
    "hint": "種ではなく、果実の内側で種を支えている白い筋やワタのような部分です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「カプサイシン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%97%E3%82%B5%E3%82%A4%E3%82%B7%E3%83%B3#%E7%89%B9%E6%80%A7:~:text=%E3%81%93%E3%82%8C%E3%82%89%E3%81%AF%E3%82%AB%E3%83%97%E3%82%B5%E3%82%A4%E3%82%B7%E3%83%B3%E3%82%92%E5%90%AB%E3%82%80%E3%83%88%E3%82%A6%E3%82%AC%E3%83%A9%E3%82%B7%E3%82%92%E9%A3%9F%E3%81%B9%E3%82%8B%E3%81%AE%E3%82%92%E9%81%BF%E3%81%91%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "plt-kiwi-matatabi-genus",
    "category": "植物",
    "prompt": "ネコが好んで体をこすりつける「マタタビ」と\n同じ属に分類される人気の果物はどれ？",
    "choices": [
      "マンゴー",
      "パパイヤ",
      "ドラゴンフルーツ",
      "キウイフルーツ"
    ],
    "answer": 3,
    "explanation": "キウイフルーツはマタタビ科マタタビ属の落葉つる性植物で、中国原産のオニマタタビをニュージーランドで品種改良したものです。木や枝に反応するネコもいます。",
    "hint": "茶色い産毛のある皮をむくと、鮮やかな緑色や黄色の果肉が現れるつる性の果物です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「マタタビ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%82%BF%E3%82%BF%E3%83%93#%E9%A3%9F%E7%94%A8:~:text=%E3%82%AD%E3%82%A6%E3%82%A4%E3%83%95%E3%83%AB%E3%83%BC%E3%83%84%E3%82%82%E3%83%9E%E3%82%BF%E3%82%BF%E3%83%93%E7%A7%91%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "plt-nepenthes-pitcher",
    "category": "植物",
    "prompt": "葉の先端が袋状（捕虫袋）に変化し、中に消化液を\nためて虫を捕らえる熱帯の食虫植物はどれ？",
    "choices": [
      "ウツボカズラ",
      "モウセンゴケ",
      "ムシトリスミレ",
      "タヌキモ"
    ],
    "answer": 0,
    "explanation": "ウツボカズラは落とし穴式の食虫植物で、甘い蜜で誘った虫を滑りやすい縁から捕虫袋へ落とし、底の消化液で溶かして養分を吸収します。",
    "hint": "矢を入れる筒「靱」に形が似ていることから和名がついたつる植物です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ウツボカズラ属」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%83%84%E3%83%9C%E3%82%AB%E3%82%BA%E3%83%A9%E5%B1%9E#:~:text=%E8%91%89%E5%85%88%E3%81%8B%E3%82%89%E4%BC%B8%E3%81%B3%E3%81%9F%E8%94%93%E3%81%AE%E5%85%88%E3%81%AB%E6%8D%95%E8%99%AB%E8%A2%8B%E3%82%92%E3%81%A4%E3%81%91%E3%82%8B%E9%A3%9F%E8%99%AB%E6%A4%8D%E7%89%A9%E3%80%82"
    }
  },
  {
    "id": "plt-drosera-sticky",
    "category": "植物",
    "prompt": "葉に生えた腺毛の先端からネバネバした粘液を出し、\n虫をくっつけて捕らえる食虫植物はどれ？",
    "choices": [
      "ウツボカズラ",
      "モウセンゴケ",
      "サラセニア",
      "タヌキモ"
    ],
    "answer": 1,
    "explanation": "モウセンゴケは粘着式の食虫植物で、露のように光る粘液に虫がくっつくと腺毛や葉がゆっくりと包み込んで消化します。名前にコケとつきますが被子植物です。",
    "hint": "赤い葉が湿地に広がる様子が「毛氈（赤い敷物）」に似ているのが名前の由来です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「モウセンゴケ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A2%E3%82%A6%E3%82%BB%E3%83%B3%E3%82%B4%E3%82%B1#:~:text=%E9%A3%9F%E8%99%AB%E6%A4%8D%E7%89%A9%E3%81%AE%E4%B8%80%E7%A8%AE%E3%81%A7%E3%80%81%E8%91%89%E3%81%AB%E3%81%82%E3%82%8B%E7%B2%98%E6%AF%9B%E3%81%8B%E3%82%89%E7%B2%98%E6%B6%B2%E3%82%92%E5%88%86%E6%B3%8C%E3%81%97%E3%81%A6%E8%99%AB%E3%82%92%E6%8D%95%E7%8D%B2%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "plt-utricularia-suction",
    "category": "植物",
    "prompt": "水中や湿地に生育し、小さな捕虫嚢を使って\nミジンコなどを一瞬で吸い込む食虫植物はどれ？",
    "choices": [
      "モウセンゴケ",
      "ウツボカズラ",
      "タヌキモ",
      "サラセニア"
    ],
    "answer": 2,
    "explanation": "タヌキモは捕虫嚢の中の圧力を低く保っており、入口の感覚毛にミジンコなどが触れると扉が開いて数ミリ秒で水ごと獲物を吸い込みます。",
    "hint": "水中に広がる葉の姿が「狸のしっぽ」に似ていることから名付けられました。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「タヌキモ属」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BF%E3%83%8C%E3%82%AD%E3%83%A2%E5%B1%9E#%E6%8D%95%E8%99%AB%E3%81%AE%E3%83%A1%E3%82%AB%E3%83%8B%E3%82%BA%E3%83%A0:~:text=%E3%83%A2%E3%82%A6%E3%82%BB%E3%83%B3%E3%82%B4%E3%82%B1%E3%81%AA%E3%81%A9%E3%81%AE%E4%BB%96%E3%81%AE%E9%A3%9F%E8%99%AB%E6%A4%8D%E7%89%A9%E3%81%A8%E3%81%AF%E9%81%95%E3%81%84"
    }
  },
  {
    "id": "plt-carnivorous-nitrogen",
    "category": "植物",
    "prompt": "食虫植物が昆虫を捕らえて消化する主な目的は、\n湿原などの痩せた土地で不足しがちな何を補うため？",
    "choices": [
      "水分",
      "二酸化炭素",
      "光エネルギー",
      "窒素などの栄養素"
    ],
    "answer": 3,
    "explanation": "食虫植物も通常の植物と同じく光合成で糖を作りますが、生息する湿地は肥料分が乏しいため、虫の体から窒素やリンなどの無機養分を補っています。",
    "hint": "植物がタンパク質を作るのに欠かせない、肥料の三要素にも含まれる元素などです。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「食虫植物」",
      "url": "https://ja.wikipedia.org/wiki/%E9%A3%9F%E8%99%AB%E6%A4%8D%E7%89%A9#%E7%89%B9%E5%BE%B4:~:text=%E7%AA%92%E7%B4%A0%E3%82%84%E3%83%AA%E3%83%B3%E7%AD%89%E3%81%8C%E4%B8%8D%E8%B6%B3%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B%E3%81%9F%E3%82%81%E4%BB%96%E3%81%AE%E6%A4%8D%E7%89%A9%E3%81%8C%E3%81%82%E3%81%BE%E3%82%8A%E5%85%A5%E3%82%8A%E8%BE%BC%E3%81%BE%E3%81%AA%E3%81%84%E3%82%88%E3%81%86%E3%81%AA%E5%9C%9F%E5%9C%B0"
    }
  },
  {
    "id": "plt-mistletoe-hemiparasite",
    "category": "植物",
    "prompt": "落葉樹の枝に根を差し込んで水分などを奪いつつ、\n自ら緑の葉で光合成も行う「半寄生植物」はどれ？",
    "choices": [
      "ラフレシア",
      "ネナシカズラ",
      "ヤドリギ",
      "ギンリョウソウ"
    ],
    "answer": 2,
    "explanation": "ヤドリギは冬に落葉したエノキやサクラの枝上で鳥の巣のように丸く目立ちます。粘り気のある実を鳥が食べて運ぶことで別の枝に広がります。",
    "hint": "別の木に宿って育つという意味の名前で、欧米ではクリスマスの飾りにも使われます。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ヤドリギ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A4%E3%83%89%E3%83%AA%E3%82%AE#%E7%89%B9%E5%BE%B4%EF%BC%88%E8%A6%8B%E3%81%9F%E7%9B%AE%EF%BC%89:~:text=%E4%BB%96%E3%81%AE%E6%A8%B9%E6%9C%A8%E3%81%AE%E5%B9%B9%E3%82%84%E6%9E%9D%E3%81%AB%E6%A0%B9%E3%82%92%E9%A3%9F%E3%81%84%E8%BE%BC%E3%81%BE%E3%81%9B%E3%81%A6%E6%88%90%E9%95%B7%E3%81%99%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "plt-monotropastrum-ghost",
    "category": "植物",
    "prompt": "葉緑素を持たず全身が白く透き通っており、\n菌類から養分を得て生きる植物はどれ？",
    "choices": [
      "ギンリョウソウ",
      "スズラン",
      "カタクリ",
      "ミズバショウ"
    ],
    "answer": 0,
    "explanation": "ギンリョウソウはツツジ科の菌従属栄養植物で、森の薄暗い林床に春から夏にかけて現れます。その幻想的な姿から「ユウレイタケ」の別名を持ちます。",
    "hint": "「銀竜草」と書き、白く透けた見た目から「ユウレイタケ」とも呼ばれます。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ギンリョウソウ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AE%E3%83%B3%E3%83%AA%E3%83%A7%E3%82%A6%E3%82%BD%E3%82%A6#:~:text=%E8%8F%8C%E9%A1%9E%E3%82%92%E7%82%AD%E7%B4%A0%E6%BA%90%E3%81%A8%E3%81%99%E3%82%8B%E8%8F%8C%E5%BE%93%E5%B1%9E%E6%A0%84%E9%A4%8A%E6%A4%8D%E7%89%A9%EF%BC%88%E8%85%90%E7%94%9F%E6%A4%8D%E7%89%A9%EF%BC%89"
    }
  },
  {
    "id": "plt-epiphyte-definition",
    "category": "植物",
    "prompt": "熱帯雨林などで他の樹木の幹や枝にくっついて育つが、\n宿主から養分を奪わない植物を何という？",
    "choices": [
      "寄生植物",
      "着生植物",
      "食虫植物",
      "腐生植物"
    ],
    "answer": 1,
    "explanation": "ラン科のコチョウランやエアプランツなどの着生植物は、光を浴びやすい高い場所を借りるだけで、雨水や空気中の水分・塵から自ら養分を得ます。",
    "hint": "他の植物の上にくっついて生きるという意味の漢字4文字の分類名です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「着生植物」",
      "url": "https://ja.wikipedia.org/wiki/%E7%9D%80%E7%94%9F%E6%A4%8D%E7%89%A9#%E4%B8%80%E8%88%AC%E7%9A%84%E7%89%B9%E5%BE%B4:~:text=%E6%A8%B9%E6%9C%A8%E3%81%AB%E3%81%8F%E3%81%A3%E3%81%A4%E3%81%84%E3%81%A6%E7%94%9F%E6%B4%BB%E3%81%99%E3%82%8B%E6%A4%8D%E7%89%A9%E3%82%92%E7%9D%80%E7%94%9F%E6%A4%8D%E7%89%A9%E3%81%A8%E8%A8%80%E3%81%86%E3%80%82"
    }
  },
  {
    "id": "plt-skunk-cabbage-heat",
    "category": "植物",
    "prompt": "早春に雪を溶かしながら開花することで知られ、\n花序が自ら発熱する性質をもつサトイモ科の植物は？",
    "choices": [
      "フキノトウ",
      "カタクリ",
      "スイセン",
      "ザゼンソウ"
    ],
    "answer": 3,
    "explanation": "ザゼンソウは周囲が氷点下でも肉穂花序を約20度に保つ発熱能力を持ち、雪を溶かして早春に花を咲かせ、熱と臭いでハエなどの虫を誘います。",
    "hint": "仏炎苞の中で花が鎮座する姿が、お坊さんが座禅を組む姿に似ているのが名前の由来です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ザゼンソウ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B6%E3%82%BC%E3%83%B3%E3%82%BD%E3%82%A6#%E3%82%B6%E3%82%BC%E3%83%B3%E3%82%BD%E3%82%A6%E3%81%AE%E7%99%BA%E7%86%B1:~:text=%E7%99%BA%E7%86%B1%E5%99%A8%E5%AE%98%E3%81%AF%E8%82%89%E7%A9%82%E8%8A%B1%E5%BA%8F%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "plt-eelgrass-marine-angiosperm",
    "category": "植物",
    "prompt": "浅い海の中に群落をつくる「アマモ」は、ワカメなどの\n海藻（藻類）ではなく、実はどんな植物？",
    "choices": [
      "胞子で増えるシダ植物",
      "花を咲かせる被子植物",
      "陸から流れたコケ植物",
      "菌類と藻類の共生体"
    ],
    "answer": 1,
    "explanation": "アマモは一度陸上に進出した被子植物の仲間が再び海へ戻った「海草（うみくさ）」です。海中で花を咲かせて種子をつくり、魚のゆりかごになります。",
    "hint": "海藻ではなく「海草」と呼ばれ、根・茎・葉をもち水中で受粉して種もつくります。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「アマモ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%9E%E3%83%A2#:~:text=%E6%B5%B7%E4%B8%AD%E3%81%AB%E7%94%9F%E3%81%88%E3%82%8B%E7%A8%AE%E5%AD%90%E6%A4%8D%E7%89%A9%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "plt-germination-three-conditions",
    "category": "植物",
    "prompt": "多くの植物の種子が発芽するために基本的に必要な\n3つの条件は、「水」「適当な温度」ともう1つは何？",
    "choices": [
      "酸素",
      "肥料",
      "土壌",
      "二酸化炭素"
    ],
    "answer": 0,
    "explanation": "種子が発芽する際には蓄えた養分を呼吸で分解してエネルギーを得るため、水・適当な温度に加えて酸素（空気）が必要です。肥料や土は発芽自体には不要です。",
    "hint": "種が眠りから覚めて盛んに「呼吸」を行うために欠かせない気体です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「発芽」",
      "url": "https://ja.wikipedia.org/wiki/%E7%99%BA%E8%8A%BD#%E9%85%B8%E7%B4%A0:~:text=%E9%85%B8%E7%B4%A0%E3%81%AE%E5%B0%91%E3%81%AA%E3%81%84%E5%AB%8C%E6%B0%97%E7%9A%84%E3%81%AA%E6%9D%A1%E4%BB%B6%E3%81%A7%E3%82%82%E7%99%BA%E8%8A%BD%E3%81%A7%E3%81%8D%E3%82%8B%E7%A8%AE%E3%81%AF"
    }
  },
  {
    "id": "plt-endosperm-rice-corn",
    "category": "植物",
    "prompt": "イネやトウモロコシなどの種子で、\n発芽に必要な養分を主に蓄えている組織はどれ？",
    "choices": [
      "種皮",
      "幼根",
      "胚乳",
      "子房壁"
    ],
    "answer": 2,
    "explanation": "イネやコムギ、トウモロコシは「有胚乳種子」と呼ばれ、私たちが白米や小麦粉として食べているでんぷん質の大部分はこの胚乳にあたります。",
    "hint": "私たちが普段食べている白米や小麦粉の大部分にあたる、でんぷんを蓄えた組織です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「胚乳」",
      "url": "https://ja.wikipedia.org/wiki/%E8%83%9A%E4%B9%B3#%E8%A3%B8%E5%AD%90%E6%A4%8D%E7%89%A9%E3%81%AE%E5%86%85%E4%B9%B3%EF%BC%88%E4%B8%80%E6%AC%A1%E8%83%9A%E4%B9%B3%EF%BC%89:~:text=%E5%8F%97%E7%B2%BE%E5%8D%B5%E3%81%AF%E3%81%93%E3%81%AE%E8%83%9A%E4%B9%B3%E7%B5%84%E7%B9%94%E3%81%AB%E5%9F%8B%E3%82%82%E3%82%8C%E3%81%A6%E8%83%9A%E3%81%AB%E3%81%BE%E3%81%A7%E6%88%90%E9%95%B7%E3%81%97"
    }
  },
  {
    "id": "plt-impatiens-explosive-seeds",
    "category": "植物",
    "prompt": "熟した果実に少し触れるだけで勢いよくはじけ、\n種子を周囲へ飛ばす性質で知られる園芸植物はどれ？",
    "choices": [
      "アサガオ",
      "チューリップ",
      "パンジー",
      "ホウセンカ"
    ],
    "answer": 3,
    "explanation": "ホウセンカは熟した果実の皮の張り（膨圧）が高まっており、わずかな振動で裂けて丸まる力を利用し、数メートル先まで種子を弾き飛ばします。",
    "hint": "小学校の理科の観察でも定番の、夏に赤やピンクの花を咲かせるツリフネソウ科の花です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ホウセンカ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9B%E3%82%A6%E3%82%BB%E3%83%B3%E3%82%AB#%E6%A0%BD%E5%9F%B9:~:text=%E7%86%9F%E3%81%99%E3%81%A8%E6%9E%9C%E7%9A%AE%E3%81%AE%E5%86%85%E5%A4%96%E3%81%AE%E7%B4%B0%E8%83%9E%E3%81%AE%E8%86%A8%E5%9C%A7%E3%81%AE%E5%B7%AE%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E5%BC%BE%E6%80%A7%E3%81%AE%E5%8A%9B%E3%82%92%E8%93%84%E7%A9%8D%E3%81%97"
    }
  },
  {
    "id": "plt-elaiosome-ant-dispersal",
    "category": "植物",
    "prompt": "スミレやカタクリの種子についており、アリを引き寄せて\n種子を運ばせる栄養豊かな付属物を何という？",
    "choices": [
      "冠毛",
      "エライオソーム",
      "胚乳",
      "カルス"
    ],
    "answer": 1,
    "explanation": "エライオソームは脂質や糖を含む白い塊です。アリは種子ごと巣へ持ち帰り、付属物だけを食べて無傷の種子を巣の外へ捨てるため、種子が遠くへ広がります。",
    "hint": "ギリシャ語で「油の体」を意味するカタカナ語です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「エライオソーム」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%83%A9%E3%82%A4%E3%82%AA%E3%82%BD%E3%83%BC%E3%83%A0#%E7%89%B9%E5%BE%B4:~:text=%E7%A8%AE%E5%AD%90%EF%BC%88%E3%81%BE%E3%81%9F%E3%81%AF%E5%B0%8F%E5%9E%8B%E3%81%AE%E6%9E%9C%E5%AE%9F%EF%BC%89%E3%81%AE%E4%BB%98%E5%B1%9E%E6%A7%8B%E9%80%A0%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "plt-xanthium-burr",
    "category": "植物",
    "prompt": "果実の表面に先端が曲がった多数のトゲがあり、\n動物の毛や服にくっついて運ばれる「ひっつき虫」は？",
    "choices": [
      "オナモミ",
      "レンゲソウ",
      "ツユクサ",
      "カタバミ"
    ],
    "answer": 0,
    "explanation": "キク科のオナモミの果実は先端がカギ状に曲がったトゲに覆われ、動物や人の衣服に引っかかって遠くへ運ばれる「付着散布」を行います。",
    "hint": "子どもの頃に友達の服へ投げつけて遊んだ経験がある人も多い、丸いトゲの実です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「オナモミ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%8A%E3%83%A2%E3%83%9F#%E3%81%B2%E3%81%A3%E3%81%A4%E3%81%8D%E8%99%AB%E3%81%A8%E5%90%8D%E3%81%AE%E7%94%B1%E6%9D%A5:~:text=%E5%85%88%E7%AB%AF%E3%81%8C%E9%87%A3%E3%82%8A%E9%87%9D%E3%81%AE%E3%82%88%E3%81%86%E3%81%AB%E3%81%8B%E3%81%8E%E7%8A%B6%E3%81%AB%E6%9B%B2%E3%81%8C%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B%E6%A7%8B%E9%80%A0%E3%82%92%E3%81%97%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "plt-mimosa-turgor-pressure",
    "category": "植物",
    "prompt": "オジギソウの葉に触れると素早く閉じるのは、\n葉の付け根の細胞から何が急に移動するから？",
    "choices": [
      "でんぷん",
      "酸素",
      "花粉",
      "水分"
    ],
    "answer": 3,
    "explanation": "刺激を受けると電気信号が伝わり、葉柄の付け根（葉枕）の細胞からイオンと水分が急激に抜けて膨圧が低下するため、一瞬でおじぎするように閉じます。",
    "hint": "風船から空気が抜けるように、細胞のハリを支えていた液体が外へ抜けます。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「オジギソウ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%82%B8%E3%82%AE%E3%82%BD%E3%82%A6#%E7%89%B9%E5%BE%B4:~:text=%E8%91%89%E3%81%AF%E3%80%81%E5%A4%A9%E6%95%B5%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E5%82%B7%E4%BB%98%E3%81%91%E3%82%89%E3%82%8C%E3%81%9F%E9%9A%9B%E3%80%81%E6%B0%B4%E5%88%86%E3%81%AE%E8%92%B8%E7%99%BA%E9%98%B2%E6%AD%A2%E3%80%81%E6%98%BC%E5%A4%9C%E3%81%AE%E5%B0%B1%E7%9C%A0%E9%81%8B%E5%8B%95%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E9%96%8B%E9%96%89%E3%81%99%E3%82%8B"
    }
  },
  {
    "id": "plt-morning-glory-twining",
    "category": "植物",
    "prompt": "アサガオのつるが支柱に巻き付く向きを、\n真上から見たとき次のうちどちら？",
    "choices": [
      "時計回り",
      "昼と夜で反転する",
      "反時計回り",
      "風向きでランダムに決まる"
    ],
    "answer": 2,
    "explanation": "アサガオのつるは植物固有の性質により、真上から見ると必ず反時計回りに伸びながら巻き付きます。逆にカナムグラやホップは時計回りに巻きます。",
    "hint": "時計の針が進む向きとは反対の方向に、上へ向かってくるくると伸びていきます。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「アサガオ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%B5%E3%82%AC%E3%82%AA#%E5%8E%9F%E7%94%A3%E5%9C%B0:~:text=%E3%81%AE%E3%81%A9%E3%81%A1%E3%82%89%E3%81%8B%E3%81%8C%E5%8E%9F%E7%94%A3%E5%9C%B0%E3%81%A7%E3%81%82%E3%82%8B%E3%81%A8%E3%81%99%E3%82%8B%E8%AA%AC%E3%81%8C%E6%9C%89%E5%8A%9B%E3%81%A7%E3%81%82%E3%81%A3%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "plt-xylem-water-transport",
    "category": "植物",
    "prompt": "植物の維管束のうち、根から吸い上げた水や\n無機養分を葉などへ運ぶ管を何という？",
    "choices": [
      "師管",
      "道管",
      "気管",
      "毛細管"
    ],
    "answer": 1,
    "explanation": "道管は維管束の内側（木部）にあり、上下の細胞壁がなくなってつながった細い管です。根から吸収した水と水に溶けた肥料分を地上部へ運びます。",
    "hint": "維管束の内側（木部）にあり、根から葉へ水を運ぶ通り道になる管です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「道管」",
      "url": "https://ja.wikipedia.org/wiki/%E9%81%93%E7%AE%A1#%E6%9C%A8%E9%83%A8%E8%BC%B8%E9%80%81:~:text=%E6%A0%B9%E3%81%AF%E7%84%A1%E6%A9%9F%E9%A4%8A%E5%88%86%EF%BC%88%E7%A1%9D%E9%85%B8%E3%82%A4%E3%82%AA%E3%83%B3%E3%81%AA%E3%81%A9%EF%BC%89%E3%82%92%E5%90%B8%E5%8F%8E%E3%81%97%E3%80%81%E3%81%93%E3%82%8C%E3%82%92%E7%B6%AD%E7%AE%A1%E6%9D%9F%E3%81%B8%E9%80%81%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "plt-phloem-sugar-transport",
    "category": "植物",
    "prompt": "植物の維管束のうち、葉で作られた糖などの\n栄養分を全身へ運ぶ管を何という？",
    "choices": [
      "師管",
      "道管",
      "導水路",
      "髄線"
    ],
    "answer": 0,
    "explanation": "師管は維管束の外側（師部）にあり、光合成で作られたスクロース（ショ糖）などの有機養分を根や果実、成長点など全身へ運ぶ役割を担います。",
    "hint": "維管束の外側にあり、光合成で作られた養分を根や果実へ運ぶ、道管と対になる管です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「師管」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B8%AB%E7%AE%A1#%E9%8E%AE%E5%8F%B0%E5%88%B6%E3%81%AE%E5%B8%AB%E7%AE%A1%EF%BC%881873_-_1888%EF%BC%89:~:text=%E5%8F%B8%E4%BB%A4%E5%AE%98%E3%81%AE%E6%9C%80%E9%87%8D%E8%A6%81%E4%BB%BB%E5%8B%99%E3%81%AF%E7%AE%A1%E5%86%85%E3%81%AE%E3%80%8C%E8%8D%89%E8%B3%8A%E3%80%8D"
    }
  },
  {
    "id": "plt-transpiration-phenomenon",
    "category": "植物",
    "prompt": "植物の葉などから水が水蒸気となって\n空気中へ放出される現象を何という？",
    "choices": [
      "凝結",
      "浸透",
      "蒸散",
      "発酵"
    ],
    "answer": 2,
    "explanation": "蒸散は葉から水蒸気を放出することで体温の上昇を防ぎ、さらに根から水を吸い上げる強力な原動力（吸水力）を生み出す重要な働きです。",
    "hint": "葉から水蒸気が抜けることで、根から水を吸い上げる力や葉の温度調節に役立ちます。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「蒸散」",
      "url": "https://ja.wikipedia.org/wiki/%E8%92%B8%E6%95%A3#:~:text=%E6%A4%8D%E7%89%A9%E3%81%AE%E5%9C%B0%E4%B8%8A%E9%83%A8%E3%81%8B%E3%82%89%E5%A4%A7%E6%B0%97%E4%B8%AD%E3%81%B8%E6%B0%B4%E8%92%B8%E6%B0%97%E3%81%8C%E6%94%BE%E5%87%BA%E3%81%95%E3%82%8C%E3%82%8B%E7%8F%BE%E8%B1%A1%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "plt-rhizobium-legumes",
    "category": "植物",
    "prompt": "ダイズやクローバーなどマメ科植物の根に共生し、\n空気中の窒素を植物が使える形に変える細菌は？",
    "choices": [
      "乳酸菌",
      "納豆菌",
      "酵母菌",
      "根粒菌"
    ],
    "answer": 3,
    "explanation": "根粒菌はマメ科植物の根に丸いこぶ（根粒）を作って住みつき、植物から糖を受け取る代わりに空気中の窒素をアンモニアに変えて供給します。",
    "hint": "マメの根にできる小さな粒状のこぶの中に住む細菌という意味の名前です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「根粒菌」",
      "url": "https://ja.wikipedia.org/wiki/%E6%A0%B9%E7%B2%92%E8%8F%8C#:~:text=%E6%A0%B9%E7%B2%92%E8%8F%8C%E3%81%AF%E3%83%8B%E3%83%88%E3%83%AD%E3%82%B2%E3%83%8A%E3%83%BC%E3%82%BC%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E7%AA%92%E7%B4%A0%E5%88%86%E5%AD%90%E3%82%92%E5%9B%BA%E5%AE%9A%E3%81%97%E3%81%A6%E3%82%A2%E3%83%B3%E3%83%A2%E3%83%8B%E3%82%A2%E3%82%92%E7%94%9F%E6%88%90"
    }
  },
  {
    "id": "plt-apple-ethylene-hormone",
    "category": "植物",
    "prompt": "熟したリンゴのそばに他の果物を置くと追熟が早まるのは、\nリンゴがどの植物ホルモンを出すから？",
    "choices": [
      "オーキシン",
      "エチレン",
      "ジベレリン",
      "サイトカイニン"
    ],
    "answer": 1,
    "explanation": "エチレンは常温で気体として働く植物ホルモンで、果実の成熟や老化、落葉を促します。固いキウイやアボカドをリンゴと一緒に袋に入れると早く熟します。",
    "hint": "常温では気体として働き、固いキウイやアボカドをリンゴと袋に入れると早く熟します。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「エチレン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%83%81%E3%83%AC%E3%83%B3#%E6%A4%8D%E7%89%A9%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E3%82%A8%E3%83%81%E3%83%AC%E3%83%B3:~:text=%E3%83%90%E3%83%8A%E3%83%8A%E3%81%AE%E6%88%90%E7%86%9F%E3%81%8C%E6%97%A9%E3%81%8F%E9%80%B2%E3%82%80%E3%80%82"
    }
  },
  {
    "id": "plt-gibberellin-seedless-grape",
    "category": "植物",
    "prompt": "種なしブドウの栽培にも利用される、日本の研究者が\nイネの病気から発見した植物ホルモンはどれ？",
    "choices": [
      "ジベレリン",
      "オーキシン",
      "エチレン",
      "アブシシン酸"
    ],
    "answer": 0,
    "explanation": "ジベレリンは1926年に日本の黒沢英一がイネの馬鹿苗病の研究から発見しました。茎の伸長や発芽を促し、ブドウの無核化（種なし化）にも使われます。",
    "hint": "デラウェアなどのブドウの房を液に浸して種なしにする処理で広く使われます。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「ジベレリン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%99%E3%83%AC%E3%83%AA%E3%83%B3#:~:text=%E9%BB%92%E6%B2%A2%E8%8B%B1%E4%B8%80%E3%81%8C%E4%B8%96%E7%95%8C%E3%81%A7%E5%88%9D%E3%82%81%E3%81%A6%E7%99%BA%E8%A6%8B%E3%81%97%E3%81%9F%E6%A4%8D%E7%89%A9%E3%83%9B%E3%83%AB%E3%83%A2%E3%83%B3%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "plt-cellulose-cell-wall",
    "category": "植物",
    "prompt": "植物の細胞壁の主成分であり、地球上で最も多く\n存在する有機化合物（多糖類）はどれ？",
    "choices": [
      "キチン",
      "ケラチン",
      "セルロース",
      "コラーゲン"
    ],
    "answer": 2,
    "explanation": "セルロースはブドウ糖が多数つながった丈夫な繊維状の多糖類で、植物の体を支える細胞壁の主成分です。紙や木綿の主成分でもあります。",
    "hint": "「細胞」を意味する英語に由来する名前をもち、紙や食物繊維の代表的な成分です。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「セルロース」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BB%E3%83%AB%E3%83%AD%E3%83%BC%E3%82%B9#:~:text=%E6%A4%8D%E7%89%A9%E7%B4%B0%E8%83%9E%E3%81%AE%E7%B4%B0%E8%83%9E%E5%A3%81%E3%81%8A%E3%82%88%E3%81%B3%E6%A4%8D%E7%89%A9%E7%B9%8A%E7%B6%AD%E3%81%AE%E4%B8%BB%E6%88%90%E5%88%86%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "plt-cork-oak-family",
    "category": "植物",
    "prompt": "ワインの栓などに使われる天然コルクを採取する木\n「コルクガシ」は、どの科に属する樹木？",
    "choices": [
      "マツ科",
      "スギ科",
      "カバノキ科",
      "ブナ科"
    ],
    "answer": 3,
    "explanation": "コルクガシは地中海沿岸に生育するブナ科の常緑樹です。木を伐採せず、約9〜10年ごとに厚く再生する外樹皮を剥がしてコルクを収穫します。",
    "hint": "ドングリの実をつけるシイやクヌギ、コナラと同じグループに属します。",
    "art": "leaf",
    "reference": {
      "title": "Wikipedia「コルクガシ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%AB%E3%82%AF%E3%82%AC%E3%82%B7#:~:text=%E3%83%96%E3%83%8A%E7%A7%91%E3%82%B3%E3%83%8A%E3%83%A9%E5%B1%9E%E3%81%AE%E5%B8%B8%E7%B7%91%E9%AB%98%E6%9C%A8%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-mozart-salzburg",
    "category": "音楽",
    "prompt": "天才作曲家モーツァルトが生まれた、\n現在のオーストリアにある都市は？",
    "choices": [
      "ウィーン",
      "ザルツブルク",
      "グラーツ",
      "インスブルック"
    ],
    "answer": 1,
    "explanation": "モーツァルトは1756年にザルツブルクで生まれました。生家は現在博物館として公開されており、毎年夏にはザルツブルク音楽祭も開催されます。",
    "hint": "ドイツとの国境近くに位置し、有名な国際音楽祭の開催地としても知られる古都です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ヴォルフガング・アマデウス・モーツァルト」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%B4%E3%82%A9%E3%83%AB%E3%83%95%E3%82%AC%E3%83%B3%E3%82%B0%E3%83%BB%E3%82%A2%E3%83%9E%E3%83%87%E3%82%A6%E3%82%B9%E3%83%BB%E3%83%A2%E3%83%BC%E3%83%84%E3%82%A1%E3%83%AB%E3%83%88#%E3%83%89%E3%82%A4%E3%83%84%E4%BA%BA%E8%AB%96%E8%AD%B0:~:text=%E5%BD%93%E6%99%82%E3%81%AF%E3%81%9D%E3%81%AE%E5%9F%9F%E5%A4%96%E3%81%A7%E3%81%82%E3%81%A3%E3%81%9F%E3%82%B6%E3%83%AB%E3%83%84%E3%83%96%E3%83%AB%E3%82%AF%E5%87%BA%E8%BA%AB%E8%80%85%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "mus-bach-father-of-music",
    "category": "音楽",
    "prompt": "バロック音楽を集大成し、\n「音楽の父」と称される作曲家は？",
    "choices": [
      "ヨハン・ゼバスティアン・バッハ",
      "ゲオルク・フリードリヒ・ヘンデル",
      "フランツ・ヨーゼフ・ハイドン",
      "ヨハネス・ブラームス"
    ],
    "answer": 0,
    "explanation": "ヨハン・ゼバスティアン・バッハは対位法を極め、西洋音楽の基礎を確立した功績から「音楽の父」と呼ばれます。同い年のヘンデルは「音楽の母」と称されます。",
    "hint": "『G線上のアリア』や『平均律クラヴィーア曲集』などで知られるドイツの作曲家です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ヨハン・ゼバスティアン・バッハ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A8%E3%83%8F%E3%83%B3%E3%83%BB%E3%82%BC%E3%83%90%E3%82%B9%E3%83%86%E3%82%A3%E3%82%A2%E3%83%B3%E3%83%BB%E3%83%90%E3%83%83%E3%83%8F#:~:text=%E3%83%90%E3%83%83%E3%83%8F%E3%81%AF%E3%83%90%E3%83%AD%E3%83%83%E3%82%AF%E9%9F%B3%E6%A5%BD%E3%81%AE%E6%9C%80%E5%BE%8C%E5%B0%BE,%E9%9B%86%E5%A4%A7%E6%88%90%E3%81%97%E3%81%9F%E3%81%A8%E3%82%82%E8%A9%95%E4%BE%A1%E3%81%95%E3%82%8C%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "mus-handel-messiah",
    "category": "音楽",
    "prompt": "「ハレルヤ」コーラスで有名な\nオラトリオ『メサイア』の作曲家は？",
    "choices": [
      "バッハ",
      "ハイドン",
      "ヘンデル",
      "モーツァルト"
    ],
    "answer": 2,
    "explanation": "『メサイア』はドイツ出身でイギリスに帰化したヘンデルが1741年に作曲しました。第2部の最後を飾る「ハレルヤ」は、世界で最も有名な合唱曲の一つです。",
    "hint": "バッハと同じ1685年に生まれ、イギリス王室とも深いつながりを持った「音楽の母」です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ゲオルク・フリードリヒ・ヘンデル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B2%E3%82%AA%E3%83%AB%E3%82%AF%E3%83%BB%E3%83%95%E3%83%AA%E3%83%BC%E3%83%89%E3%83%AA%E3%83%92%E3%83%BB%E3%83%98%E3%83%B3%E3%83%87%E3%83%AB#:~:text=%E3%83%89%E3%82%A4%E3%83%84%E5%87%BA%E8%BA%AB%E3%81%AE%E4%BD%9C%E6%9B%B2%E5%AE%B6%E3%80%81%E3%82%AA%E3%83%AB%E3%82%AC%E3%83%8B%E3%82%B9%E3%83%88%E3%80%82"
    }
  },
  {
    "id": "mus-haydn-father-of-symphony",
    "category": "音楽",
    "prompt": "100曲以上の交響曲を残し、\n「交響曲の父」と呼ばれる作曲家は？",
    "choices": [
      "ベートーヴェン",
      "モーツァルト",
      "シューベルト",
      "ハイドン"
    ],
    "answer": 3,
    "explanation": "フランツ・ヨーゼフ・ハイドンは100曲を超える交響曲を作曲し、4楽章形式を確立しました。弦楽四重奏の発展にも貢献し、「弦楽四重奏の父」とも呼ばれます。",
    "hint": "『驚愕』や『時計』などの愛称を持つ交響曲で知られる、ウィーン古典派の巨匠です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「フランツ・ヨーゼフ・ハイドン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%83%A9%E3%83%B3%E3%83%84%E3%83%BB%E3%83%A8%E3%83%BC%E3%82%BC%E3%83%95%E3%83%BB%E3%83%8F%E3%82%A4%E3%83%89%E3%83%B3#%E3%83%AD%E3%83%B3%E3%83%89%E3%83%B3%E6%97%85%E8%A1%8C:~:text=%E5%BC%A6%E6%A5%BD%E5%9B%9B%E9%87%8D%E5%A5%8F%E6%9B%B2%E7%AC%AC74%E7%95%AA,%E3%81%8C%E4%BD%9C%E6%9B%B2%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-schubert-king-of-song",
    "category": "音楽",
    "prompt": "600曲以上の歌曲を作曲し、\n「歌曲王」と称される作曲家は？",
    "choices": [
      "シューマン",
      "シューベルト",
      "ブラームス",
      "リスト"
    ],
    "answer": 1,
    "explanation": "オーストリアの作曲家フランツ・シューベルトは、31年という短い生涯で『魔王』や『冬の旅』など600曲以上の歌曲を残し、「歌曲王」と称えられています。",
    "hint": "『未完成交響曲』や『野ばら』、『アヴェ・マリア』なども手がけたウィーン出身の作曲家です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「フランツ・シューベルト」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%83%A9%E3%83%B3%E3%83%84%E3%83%BB%E3%82%B7%E3%83%A5%E3%83%BC%E3%83%99%E3%83%AB%E3%83%88#:~:text=%E3%82%AA%E3%83%BC%E3%82%B9%E3%83%88%E3%83%AA%E3%82%A2%E3%81%AE%E4%BD%9C%E6%9B%B2%E5%AE%B6%E3%80%82"
    }
  },
  {
    "id": "mus-tchaikovsky-ballet",
    "category": "音楽",
    "prompt": "『白鳥の湖』『くるみ割り人形』など、\n三大バレエ音楽を手がけた作曲家は？",
    "choices": [
      "チャイコフスキー",
      "プロコフィエフ",
      "ラフマニノフ",
      "ムソルグスキー"
    ],
    "answer": 0,
    "explanation": "ロシアの作曲家チャイコフスキーは『白鳥の湖』『眠れる森の美女』『くるみ割り人形』の三大バレエ音楽を生み出し、バレエ音楽の芸術性を大きく高めました。",
    "hint": "交響曲第6番『悲愴』や序曲『1812年』でも有名な、19世紀ロシアを代表する作曲家です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ピョートル・チャイコフスキー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%94%E3%83%A7%E3%83%BC%E3%83%88%E3%83%AB%E3%83%BB%E3%83%81%E3%83%A3%E3%82%A4%E3%82%B3%E3%83%95%E3%82%B9%E3%82%AD%E3%83%BC#%E4%BB%A3%E8%A1%A8%E7%9A%84%E3%81%AA%E4%BD%9C%E5%93%81:~:text=%E3%80%8C%E7%99%BD%E9%B3%A5%E3%81%AE%E6%B9%96%E3%80%8D,%E3%83%90%E3%83%AC%E3%82%A8%E3%81%A8%E3%81%97%E3%81%A6%E7%9F%A5%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-debussy-clair-de-lune",
    "category": "音楽",
    "prompt": "『ベルガマスク組曲』の名曲『月の光』を\n作曲したフランスの音楽家は？",
    "choices": [
      "ラヴェル",
      "サティ",
      "ドビュッシー",
      "フォーレ"
    ],
    "answer": 2,
    "explanation": "クロード・ドビュッシーは19世紀末から20世紀初頭に活躍し、印象主義音楽を代表する作曲家とされます。『月の光』はピアノ曲の中でも屈指の人気を誇ります。",
    "hint": "管弦楽曲『海』や『牧神の午後への前奏曲』など、繊細な色彩感あふれる作品で知られます。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「クロード・ドビュッシー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%AD%E3%83%BC%E3%83%89%E3%83%BB%E3%83%89%E3%83%93%E3%83%A5%E3%83%83%E3%82%B7%E3%83%BC#:~:text=19%E4%B8%96%E7%B4%80%E5%BE%8C%E5%8D%8A%E3%81%8B%E3%82%8920%E4%B8%96%E7%B4%80%E5%88%9D%E9%A0%AD%E3%81%AB%E3%81%8B%E3%81%91%E3%81%A6%E6%9C%80%E3%82%82%E5%BD%B1%E9%9F%BF%E5%8A%9B%E3%82%92%E6%8C%81%E3%81%A3%E3%81%9F%E4%BD%9C%E6%9B%B2%E5%AE%B6%E3%81%AE%E4%B8%80%E4%BA%BA"
    }
  },
  {
    "id": "mus-ravel-bolero",
    "category": "音楽",
    "prompt": "同じリズムと旋律を繰り返しながら\n音量を増す名曲『ボレロ』の作曲家は？",
    "choices": [
      "ビゼー",
      "サン＝サーンス",
      "ドビュッシー",
      "ラヴェル"
    ],
    "answer": 3,
    "explanation": "フランスの作曲家モーリス・ラヴェルが1928年にバレエ音楽として作曲した『ボレロ』は、小太鼓の一定のリズムの上で楽器が次々と加わる緻密な管弦楽法が魅力です。",
    "hint": "「管弦楽の魔術師」とも呼ばれ、『亡き王女のためのパヴァーヌ』も作曲したフランス人です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「モーリス・ラヴェル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%83%AA%E3%82%B9%E3%83%BB%E3%83%A9%E3%83%B4%E3%82%A7%E3%83%AB#:~:text=%E3%80%8E%E4%BA%A1%E3%81%8D%E7%8E%8B%E5%A5%B3%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E3%83%91%E3%83%B4%E3%82%A1%E3%83%BC%E3%83%8C,%E3%82%AF%E3%83%AD%E3%82%A8%E3%80%8F%E3%80%8E%E3%83%9C%E3%83%AC%E3%83%AD%E3%80%8F%E3%81%AE%E4%BD%9C%E6%9B%B2"
    }
  },
  {
    "id": "mus-brahms-three-bs",
    "category": "音楽",
    "prompt": "ドイツ音楽の「三大B」に数えられるのは、\nバッハ、ベートーヴェンと誰？",
    "choices": [
      "ブルックナー",
      "ブラームス",
      "ベルク",
      "ブクステフーデ"
    ],
    "answer": 1,
    "explanation": "指揮者ハンス・フォン・ビューローが提唱した「三大B」は、バッハ、ベートーヴェン、ブラームスの3人を指します。ブラームスは古典的な形式美を重んじました。",
    "hint": "『ハンガリー舞曲』や『子守歌』、4つの交響曲で知られるロマン派の巨匠です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ヨハネス・ブラームス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A8%E3%83%8F%E3%83%8D%E3%82%B9%E3%83%BB%E3%83%96%E3%83%A9%E3%83%BC%E3%83%A0%E3%82%B9#:~:text=%E6%8C%87%E6%8F%AE%E8%80%85%E3%81%AE%E3%83%8F%E3%83%B3%E3%82%B9%E3%83%BB%E3%83%95%E3%82%A9%E3%83%B3%E3%83%BB%E3%83%93%E3%83%A5%E3%83%BC%E3%83%AD%E3%83%BC,%E4%BA%A4%E9%9F%BF%E6%9B%B2%E7%AC%AC10%E7%95%AA%E3%80%8D%E3%81%A8%E8%A9%95%E3%81%97%E3%81%9F"
    }
  },
  {
    "id": "mus-wagner-bayreuth",
    "category": "音楽",
    "prompt": "作曲家ワーグナーが自身の楽劇のために\n祝祭劇場を建てたドイツの都市は？",
    "choices": [
      "バイロイト",
      "ミュンヘン",
      "ドレスデン",
      "ライプツィヒ"
    ],
    "answer": 0,
    "explanation": "リヒャルト・ワーグナーはバイエルン王ルートヴィヒ2世の支援を得てバイロイト祝祭劇場を建設しました。1876年の開館以来、ここでバイロイト音楽祭が開かれています。",
    "hint": "ドイツ南部バイエルン州にあり、現在も夏に有名な音楽祭が開かれる都市です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「リヒャルト・ワーグナー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AA%E3%83%92%E3%83%A3%E3%83%AB%E3%83%88%E3%83%BB%E3%83%AF%E3%83%BC%E3%82%B0%E3%83%8A%E3%83%BC#%E3%83%90%E3%82%A4%E3%83%AD%E3%82%A4%E3%83%88%E7%A5%9D%E7%A5%AD%E5%8A%87%E5%A0%B4%E3%81%AE%E5%BB%BA%E8%A8%AD:~:text=%E9%95%B7%E3%81%8F%E5%A4%A2%E8%A6%8B%E3%81%A6%E3%81%84%E3%81%9F%E8%87%AA%E8%BA%AB%E3%81%AE%E4%BD%9C%E5%93%81%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E3%83%90%E3%82%A4%E3%83%AD%E3%82%A4%E3%83%88%E7%A5%9D%E7%A5%AD%E5%8A%87%E5%A0%B4%E3%81%AE%E5%BB%BA%E7%AF%89%E3%82%92%E5%A7%8B%E3%82%81%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-verdi-aida",
    "category": "音楽",
    "prompt": "古代エジプトを舞台とし、「凱旋行進曲」で\n有名なオペラ『アイーダ』の作曲家は？",
    "choices": [
      "プッチーニ",
      "ロッシーニ",
      "ヴェルディ",
      "ドニゼッティ"
    ],
    "answer": 2,
    "explanation": "イタリア・オペラの巨匠ジュゼッペ・ヴェルディが作曲した『アイーダ』は1871年にカイロで初演されました。壮大な「凱旋行進曲」はスポーツの応援歌としても親しまれます。",
    "hint": "『椿姫』や『リゴレット』、『レクイエム』などを生み出した「オペラ王」です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ジュゼッペ・ヴェルディ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A5%E3%82%BC%E3%83%83%E3%83%9A%E3%83%BB%E3%83%B4%E3%82%A7%E3%83%AB%E3%83%87%E3%82%A3#%E3%83%B4%E3%82%A7%E3%83%AB%E3%83%87%E3%82%A3%E3%81%AE%E6%99%82%E4%BB%A3:~:text=1842%E5%B9%B4%E3%81%AE%E3%80%8E%E3%83%8A%E3%83%96%E3%83%83%E3%82%B3%E3%80%8F,%E3%83%B4%E3%82%A7%E3%83%AB%E3%83%87%E3%82%A3%E3%81%AE%E6%99%82%E4%BB%A3%E3%80%8D%E3%81%A8%E5%91%BC%E3%81%B0%E3%82%8C"
    }
  },
  {
    "id": "mus-mahler-symphony-eight",
    "category": "音楽",
    "prompt": "巨大な編成から『千人の交響曲』の\n愛称を持つ交響曲第8番の作曲家は？",
    "choices": [
      "ブルックナー",
      "リヒャルト・シュトラウス",
      "シベリウス",
      "マーラー"
    ],
    "answer": 3,
    "explanation": "オーストリアの作曲家グスタフ・マーラーが作曲した交響曲第8番は、大オーケストラと大規模な合唱・独唱を要します。1910年の初演時に約千人が出演したことが愛称の由来です。",
    "hint": "『巨人』や『復活』など壮大な交響曲を残し、ウィーン宮廷歌劇場の指揮者も務めました。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「グスタフ・マーラー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%82%B9%E3%82%BF%E3%83%95%E3%83%BB%E3%83%9E%E3%83%BC%E3%83%A9%E3%83%BC#%E4%BA%A4%E9%9F%BF%E6%9B%B2%E3%83%BB%E7%AE%A1%E5%BC%A6%E6%A5%BD%E6%9B%B2:~:text=%E4%BA%A4%E9%9F%BF%E6%9B%B2%E7%AC%AC8%E7%95%AA%E5%A4%89%E3%83%9B%E9%95%B7%E8%AA%BF%EF%BC%881906%EF%BC%89%20%2D%20%E7%8B%AC%E5%94%B1%EF%BC%88%E5%90%848%E5%A3%B0%E9%83%A8%EF%BC%89"
    }
  },
  {
    "id": "mus-stravinsky-rite-of-spring",
    "category": "音楽",
    "prompt": "1913年のパリ初演で斬新なリズムが\n大騒動を呼んだ『春の祭典』の作曲家は？",
    "choices": [
      "ショスタコーヴィチ",
      "ストラヴィンスキー",
      "バルトーク",
      "プロコフィエフ"
    ],
    "answer": 1,
    "explanation": "ロシア出身のイーゴリ・ストラヴィンスキーが作曲したバレエ音楽『春の祭典』は、不協和音や変拍子の連続が当時の観客に衝撃を与え、20世紀音楽の幕開けを象徴する作品となりました。",
    "hint": "『火の鳥』や『ペトルーシュカ』と並ぶロシア・バレエ団のための三大バレエ音楽の一つです。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「イーゴリ・ストラヴィンスキー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%83%BC%E3%82%B4%E3%83%AA%E3%83%BB%E3%82%B9%E3%83%88%E3%83%A9%E3%83%B4%E3%82%A3%E3%83%B3%E3%82%B9%E3%82%AD%E3%83%BC#%E4%BD%9C%E9%A2%A8:~:text=%E3%81%9D%E3%81%AE%E4%B8%AD%E3%81%A7%E3%82%82%E5%88%9D%E6%9C%9F%E3%81%AB%E4%BD%9C%E6%9B%B2%E3%81%95%E3%82%8C%E3%81%9F3%E3%81%A4%E3%81%AE%E3%83%90%E3%83%AC%E3%82%A8%E9%9F%B3%E6%A5%BD"
    }
  },
  {
    "id": "mus-gershwin-rhapsody-in-blue",
    "category": "音楽",
    "prompt": "ジャズの語法をクラシックに融合させた\n『ラプソディ・イン・ブルー』の作曲家は？",
    "choices": [
      "ガーシュウィン",
      "バーンスタイン",
      "コープランド",
      "バーバー"
    ],
    "answer": 0,
    "explanation": "アメリカの作曲家ジョージ・ガーシュウィンが1924年に初演した『ラプソディ・イン・ブルー』は、冒頭のクラリネットによるグリッサンドと軽快なジャズのリズムで親しまれています。",
    "hint": "管弦楽曲『パリのアメリカ人』やオペラ『ポーギーとベス』でも知られるアメリカ人作曲家です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ジョージ・ガーシュウィン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A7%E3%83%BC%E3%82%B8%E3%83%BB%E3%82%AC%E3%83%BC%E3%82%B7%E3%83%A5%E3%82%A6%E3%82%A3%E3%83%B3#:~:text=%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E9%9F%B3%E6%A5%BD%E3%82%92%E4%BD%9C%E3%82%8A%E4%B8%8A%E3%81%92%E3%81%9F%E4%BD%9C%E6%9B%B2%E5%AE%B6%E3%81%A8%E3%81%97%E3%81%A6%E7%9F%A5%E3%82%89%E3%82%8C%E3%82%8B"
    }
  },
  {
    "id": "mus-beethoven-pastoral",
    "category": "音楽",
    "prompt": "ベートーヴェンの交響曲のうち、\n『田園』の愛称で知られるのは第何番？",
    "choices": [
      "第3番",
      "第5番",
      "第6番",
      "第7番"
    ],
    "answer": 2,
    "explanation": "交響曲第6番『田園』は、ベートーヴェン自身が「田舎に着いたときの愉快な感情」などの標題を付けた作品です。通常の4楽章ではなく、5つの楽章で構成されています。",
    "hint": "『運命』と呼ばれる有名な交響曲のすぐ次の番号にあたり、同じ演奏会で初演されました。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ルートヴィヒ・ヴァン・ベートーヴェン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AB%E3%83%BC%E3%83%88%E3%83%B4%E3%82%A3%E3%83%92%E3%83%BB%E3%83%B4%E3%82%A1%E3%83%B3%E3%83%BB%E3%83%99%E3%83%BC%E3%83%88%E3%83%BC%E3%83%B4%E3%82%A7%E3%83%B3#%E4%B8%AD%E6%9C%9F:~:text=%E4%B8%AD%E6%9C%9F%E3%81%AE%E4%BA%A4%E9%9F%BF%E6%9B%B2%E3%81%AF%E3%83%A1%E3%83%8C%E3%82%A8%E3%83%83%E3%83%88%E3%81%A7%E3%81%AF%E3%81%AA%E3%81%8F%E3%82%B9%E3%82%B1%E3%83%AB%E3%83%84%E3%82%A9%E3%81%AE%E5%B0%8E%E5%85%A5%EF%BC%88%E7%AC%AC2%E7%95%AA%E4%BB%A5%E9%99%8D%EF%BC%89"
    }
  },
  {
    "id": "mus-dvorak-new-world",
    "category": "音楽",
    "prompt": "チェコの作曲家ドヴォルザークが米国で\n作曲した交響曲第9番の標題は？",
    "choices": [
      "悲愴",
      "新世界より",
      "未完成",
      "英雄"
    ],
    "answer": 1,
    "explanation": "ドヴォルザークはニューヨークの音楽院院長として滞米していた1893年に『新世界より』を作曲しました。第2楽章の旋律は『家路』の愛称で広く親しまれています。",
    "hint": "当時のヨーロッパから見たアメリカ大陸の呼び方に由来するタイトルです。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「アントニン・ドヴォルザーク」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%B3%E3%83%88%E3%83%8B%E3%83%B3%E3%83%BB%E3%83%89%E3%83%B4%E3%82%A9%E3%83%AB%E3%82%B6%E3%83%BC%E3%82%AF#%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E6%99%82%E4%BB%A3:~:text=1893%E5%B9%B41%E6%9C%88%E3%81%AB%E7%9D%80%E6%89%8B%E3%81%97%E3%81%9F%E4%BA%A4%E9%9F%BF%E6%9B%B2%E7%AC%AC9%E7%95%AA%E3%80%8C%E6%96%B0%E4%B8%96%E7%95%8C%E3%82%88%E3%82%8A%E3%80%8D%E3%81%AF5%E6%9C%8824%E6%97%A5%E3%81%AB%E5%AE%8C%E6%88%90%E3%81%99%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "mus-smetana-vltava",
    "category": "音楽",
    "prompt": "チェコを流れる大河を描写した交響詩\n『モルダウ（ヴルタヴァ）』の作曲家は？",
    "choices": [
      "ヤナーチェク",
      "ドヴォルザーク",
      "グリーグ",
      "スメタナ"
    ],
    "answer": 3,
    "explanation": "ベドルジハ・スメタナは連作交響詩『我が祖国』の第2曲として『ヴルタヴァ（ドイツ語名モルダウ）』を作曲しました。聴力を失った後に書き上げたことでも知られます。",
    "hint": "「チェコ国民音楽の父」と称され、連作交響詩『我が祖国』を書き上げた作曲家です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ベドルジハ・スメタナ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%99%E3%83%89%E3%83%AB%E3%82%B8%E3%83%8F%E3%83%BB%E3%82%B9%E3%83%A1%E3%82%BF%E3%83%8A#:~:text=%E7%AC%AC2%E6%9B%B2%E3%81%AE%E3%80%8C%E3%83%B4%E3%83%AB%E3%82%BF%E3%83%B4%E3%82%A1%E3%80%8D%EF%BC%88%E3%83%A2%E3%83%AB%E3%83%80%E3%82%A6%EF%BC%89%E3%81%8C%E7%89%B9%E3%81%AB%E8%91%97%E5%90%8D%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-mendelssohn-wedding-march",
    "category": "音楽",
    "prompt": "定番の『結婚行進曲』が含まれる劇付随音楽\n『真夏の夜の夢』の作曲家は？",
    "choices": [
      "メンデルスゾーン",
      "ワーグナー",
      "エルガー",
      "シューマン"
    ],
    "answer": 0,
    "explanation": "ドイツの作曲家メンデルスゾーンは、シェイクスピアの戯曲『真夏の夜の夢』のために序曲と劇付随音楽を作曲しました。その中の『結婚行進曲』は世界中で愛されています。",
    "hint": "『ヴァイオリン協奏曲』や『無言歌集』、バッハの『マタイ受難曲』復活上演でも有名です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「フェリックス・メンデルスゾーン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A7%E3%83%AA%E3%83%83%E3%82%AF%E3%82%B9%E3%83%BB%E3%83%A1%E3%83%B3%E3%83%87%E3%83%AB%E3%82%B9%E3%82%BE%E3%83%BC%E3%83%B3#%E6%97%A9%E7%86%9F%E3%81%95%E3%81%AE%E7%8F%BE%E3%82%8C:~:text=%E6%9C%89%E5%90%8D%E3%81%AA%E3%80%8C%E7%B5%90%E5%A9%9A%E8%A1%8C%E9%80%B2%E6%9B%B2%E3%80%8D%E3%82%92%E5%90%AB%E3%82%80%E3%80%8E%E5%A4%8F%E3%81%AE%E5%A4%9C%E3%81%AE%E5%A4%A2%E3%80%8FOp.61%E3%82%82%E4%BD%9C%E6%9B%B2%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B%EF%BC%89%E3%80%82"
    }
  },
  {
    "id": "mus-puccini-turandot",
    "category": "音楽",
    "prompt": "アリア「誰も寝てはならぬ」で有名な\nオペラ『トゥーランドット』の作曲家は？",
    "choices": [
      "ヴェルディ",
      "ロッシーニ",
      "プッチーニ",
      "マスカーニ"
    ],
    "answer": 2,
    "explanation": "イタリアの作曲家ジャコモ・プッチーニが晩年に手がけた『トゥーランドット』は、北京を舞台にした壮大なオペラです。未完のまま没し、弟子のアルファーノが補筆完成させました。",
    "hint": "日本を舞台にした『蝶々夫人』や『ラ・ボエーム』『トスカ』でも知られるイタリア人作曲家です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ジャコモ・プッチーニ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A3%E3%82%B3%E3%83%A2%E3%83%BB%E3%83%97%E3%83%83%E3%83%81%E3%83%BC%E3%83%8B#%E4%B8%BB%E3%81%AA%E4%BD%9C%E5%93%81:~:text=%E3%80%8E%E3%83%88%E3%82%A5%E3%83%BC%E3%83%A9%E3%83%B3%E3%83%89%E3%83%83%E3%83%88%E3%80%8F1926%E5%B9%B4%EF%BC%881924%E5%B9%B4%E4%BD%9C%E6%9B%B2%E8%80%85%E3%81%AE%E6%AD%BB%E3%81%AB%E3%82%88%E3%82%8A%E6%9C%AA%E5%AE%8C%E3%82%92%E3%82%A2%E3%83%AB%E3%83%95%E3%82%A1%E3%83%BC%E3%83%8E%E3%81%8C%E8%A3%9C%E7%AD%86%E5%AE%8C%E6%88%90%EF%BC%89"
    }
  },
  {
    "id": "mus-bizet-carmen",
    "category": "音楽",
    "prompt": "スペインのセビリアを舞台に描かれた\n名作オペラ『カルメン』の作曲家は？",
    "choices": [
      "グノー",
      "ビゼー",
      "オッフェンバック",
      "マスネ"
    ],
    "answer": 1,
    "explanation": "フランスの作曲家ジョルジュ・ビゼーが1875年に発表した『カルメン』は、「ハバネラ」や「闘牛士の歌」などの名曲を含み、現在も世界中で最も上演回数の多いオペラの一つです。",
    "hint": "劇音楽『アルルの女』も手がけたフランスの作曲家で、『カルメン』初演の3か月後に早世しました。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ジョルジュ・ビゼー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A7%E3%83%AB%E3%82%B8%E3%83%A5%E3%83%BB%E3%83%93%E3%82%BC%E3%83%BC#:~:text=%E6%9C%80%E5%BE%8C%E3%81%AE%E4%BD%9C%E5%93%81%E3%81%A8%E3%81%AA%E3%82%8B%E3%80%8E%E3%82%AB%E3%83%AB%E3%83%A1%E3%83%B3%E3%80%8F%E3%81%8C%E3%82%AA%E3%83%9A%E3%83%A9%E5%8F%B2%E3%81%AE%E4%B8%AD%E3%81%A7%E3%82%82%E6%9C%80%E5%A4%A7%E7%B4%9A%E3%81%AE%E4%BA%BA%E6%B0%97%E3%81%A8%E4%B8%8A%E6%BC%94%E5%9B%9E%E6%95%B0%E3%82%92%E7%8D%B2%E5%BE%97%E3%81%97%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "mus-saint-saens-carnival",
    "category": "音楽",
    "prompt": "チェロの名曲『白鳥』を含む組曲\n『動物の謝肉祭』を作曲したのは？",
    "choices": [
      "フォーレ",
      "ラヴェル",
      "デュカス",
      "サン＝サーンス"
    ],
    "answer": 3,
    "explanation": "フランスの作曲家サン＝サーンスが1886年に作曲した『動物の謝肉祭』は、ライオンや象、白鳥などの姿をユーモラスに描写した全14曲からなる室内楽組曲です。",
    "hint": "交響詩『死の舞踏』やオルガン付き交響曲第3番でも知られる、フランス近代の大家です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「カミーユ・サン＝サーンス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%9F%E3%83%BC%E3%83%A6%E3%83%BB%E3%82%B5%E3%83%B3%EF%BC%9D%E3%82%B5%E3%83%BC%E3%83%B3%E3%82%B9#:~:text=%E3%80%8E%E5%8B%95%E7%89%A9%E3%81%AE%E8%AC%9D%E8%82%89%E7%A5%AD%E3%80%8F%EF%BC%881886%E5%B9%B4%EF%BC%89%E3%81%AA%E3%81%A9%E3%81%8C%E6%8C%99%E3%81%92%E3%82%89%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-holst-planets",
    "category": "音楽",
    "prompt": "『火星』や『木星』など7つの惑星を題材とした\n組曲『惑星』の作曲家は？",
    "choices": [
      "ホルスト",
      "エルガー",
      "ブリテン",
      "ヴォーン・ウィリアムズ"
    ],
    "answer": 0,
    "explanation": "イギリスの作曲家グスターヴ・ホルストが1914〜1916年に作曲した組曲『惑星』は、占星術の象徴に着想を得ています。地球と当時未発見だった冥王星は含まれていません。",
    "hint": "『木星』の中間部の旋律は、後にイギリスの愛国歌やポップスにもアレンジされたイギリス人作曲家です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「グスターヴ・ホルスト」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%82%B9%E3%82%BF%E3%83%BC%E3%83%B4%E3%83%BB%E3%83%9B%E3%83%AB%E3%82%B9%E3%83%88#%E5%86%86%E7%86%9F%E6%9C%9F:~:text=%E4%BD%9C%E6%9B%B2%E5%AE%B6%E3%81%AE%E3%82%A2%E3%83%A9%E3%83%B3%E3%83%BB%E3%82%AE%E3%83%96%E3%82%BA%E3%81%AF%E3%81%93%E3%81%AE,%E3%81%99%E3%82%8B%E3%82%82%E3%81%AE%E3%81%A7%E3%81%82%E3%82%8B%E3%81%A8%E8%80%83%E3%81%88%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "mus-saxophone-woodwind",
    "category": "音楽",
    "prompt": "金属製の管体を持ちながら、リードを使うため\n「木管楽器」に分類される楽器は？",
    "choices": [
      "ホルン",
      "トランペット",
      "サクソフォーン",
      "ユーフォニアム"
    ],
    "answer": 2,
    "explanation": "サクソフォーンは主に真鍮（しんちゅう）などの金属で作られていますが、吹き口に木製のシングルリードを用いて発音するため、楽器学上は木管楽器に分類されます。",
    "hint": "ベルギーのアドルフ・サックスが1840年代に考案し、ジャズや吹奏楽で大活躍する楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「サクソフォーン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%82%AF%E3%82%BD%E3%83%95%E3%82%A9%E3%83%BC%E3%83%B3#%E6%A6%82%E8%A6%81:~:text=%E6%9C%A8%E7%AE%A1%E6%A5%BD%E5%99%A8%E3%81%AB%E5%88%86%E9%A1%9E%E3%81%95%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-bassoon-fagotto",
    "category": "音楽",
    "prompt": "イタリア語で「薪の束」を意味する名を持ち、\n木管楽器の低音域を担うダブルリード楽器は？",
    "choices": [
      "オーボエ",
      "ファゴット",
      "クラリネット",
      "イングリッシュホルン"
    ],
    "answer": 1,
    "explanation": "ファゴット（英語名バスーン）は長い管体をU字型に折り畳んだ姿が薪の束に似ていることから命名されました。豊かな低音と温かみのある音色でオーケストラを支えます。",
    "hint": "英語圏では「バスーン」とも呼ばれ、約2.5メートルの長い管を二つ折りにして演奏します。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ファゴット」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A1%E3%82%B4%E3%83%83%E3%83%88#%E5%BE%8C%E6%9C%9F%E3%83%BB%E7%8F%BE%E4%BB%A3%E3%82%A2%E3%83%B3%E3%82%B5%E3%83%B3%E3%83%96%E3%83%AB:~:text=%E3%82%88%E3%82%8A%E5%B0%8F%E5%9E%8B%E3%81%AE%E6%9C%A8%E7%AE%A1%E6%A5%BD%E5%99%A8%E3%81%A8%E5%90%8C%E3%81%98%E4%BF%8A%E6%95%8F%E3%81%95%E3%81%A7"
    }
  },
  {
    "id": "mus-trombone-slide",
    "category": "音楽",
    "prompt": "ピストンではなく、主にスライド管を伸縮させて\n音程を変える金管楽器は？",
    "choices": [
      "トランペット",
      "ホルン",
      "チューバ",
      "トロンボーン"
    ],
    "answer": 3,
    "explanation": "トロンボーンはU字型のスライド管を前後に動かして管の長さを変え、滑らかに音程を操作します。イタリア語で「大きなトランペット」を意味する言葉が名前の由来です。",
    "hint": "オーケストラやジャズビッグバンドで中低音を支え、グリッサンド奏法も得意な楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「トロンボーン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%88%E3%83%AD%E3%83%B3%E3%83%9C%E3%83%BC%E3%83%B3#%E3%83%90%E3%83%AB%E3%83%96%E3%83%88%E3%83%AD%E3%83%B3%E3%83%9C%E3%83%BC%E3%83%B3:~:text=19%E4%B8%96%E7%B4%80%E5%89%8D%E5%8D%8A%E3%81%AE%E9%87%91%E7%AE%A1%E6%A5%BD%E5%99%A8%E3%81%AE%E3%83%90%E3%83%AB%E3%83%96%E6%A9%9F%E6%A7%8B%E3%81%AE%E7%99%BA%E6%98%8E%E3%81%AB%E5%90%88%E3%82%8F%E3%81%9B%E3%81%A6%E8%AA%95%E7%94%9F%E3%81%97%E3%81%9F%E3%81%9F%E3%82%81"
    }
  },
  {
    "id": "mus-oboe-tuning",
    "category": "音楽",
    "prompt": "オーケストラの演奏前に、音合わせの基準音「ラ」を\n最初に鳴らす定番の楽器は？",
    "choices": [
      "オーボエ",
      "クラリネット",
      "ファゴット",
      "ホルン"
    ],
    "answer": 0,
    "explanation": "オーボエは音程が温度や湿度の影響を受けにくく、輪郭のはっきりしたよく通る音色を持つため、オーケストラ全体のチューニング基準音（A音）を出す役割を担います。",
    "hint": "2枚のリードを合わせたダブルリードを使い、チャルメラにも似た哀愁ある音色を持つ木管楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「オーボエ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%BC%E3%83%9C%E3%82%A8#%E6%A7%8B%E9%80%A0:~:text=%E3%83%AA%E3%83%BC%E3%83%89%E3%81%AE%E8%A8%AD%E8%A8%88%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E5%85%A8%E9%9F%B3%E5%9F%9F%E3%81%A7%E3%81%AE%E9%9F%B3%E7%A8%8B%E3%83%90%E3%83%A9%E3%83%B3%E3%82%B9"
    }
  },
  {
    "id": "mus-clarinet-single-reed",
    "category": "音楽",
    "prompt": "次の木管楽器のうち、リードを1枚だけ使う\n「シングルリード楽器」はどれ？",
    "choices": [
      "オーボエ",
      "ファゴット",
      "クラリネット",
      "イングリッシュホルン"
    ],
    "answer": 2,
    "explanation": "クラリネットはマウスピースに1枚のリードを固定して振動させるシングルリード楽器です。オーボエ、ファゴット、イングリッシュホルンはいずれも2枚重ねのダブルリードを用います。",
    "hint": "黒檀などの黒い管体を持ち、モーツァルトも愛した広い音域の定番木管楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「クラリネット」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%A9%E3%83%AA%E3%83%8D%E3%83%83%E3%83%88#:~:text=1%E6%9E%9A%E3%81%AE%E7%B0%A7%EF%BC%88%E3%83%AA%E3%83%BC%E3%83%89%EF%BC%89%E3%82%92%E6%8C%AF%E5%8B%95%E6%BA%90%E3%81%A8%E3%81%97%E3%81%A6%E9%9F%B3%E3%82%92%E5%87%BA%E3%81%99%E5%8D%98%E7%B0%A7%EF%BC%88%E3%82%B7%E3%83%B3%E3%82%B0%E3%83%AB%E3%83%BB%E3%83%AA%E3%83%BC%E3%83%89%EF%BC%89%E3%81%AE%E6%9C%A8%E7%AE%A1%E6%A5%BD%E5%99%A8%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "mus-double-bass-lowest",
    "category": "音楽",
    "prompt": "オーケストラを構成する4種類の擦弦楽器のうち、\n最も低い音域を担当するのは？",
    "choices": [
      "チェロ",
      "コントラバス",
      "ヴィオラ",
      "ヴァイオリン"
    ],
    "answer": 1,
    "explanation": "コントラバスは全長約1.8〜2メートルに達する最大の擦弦楽器で、オーケストラの低音基盤を支えます。ジャズでは指で弦をはじくピッツィカート奏法で「ウッドベース」とも呼ばれます。",
    "hint": "奏者が立って、あるいは高い椅子に腰掛けて演奏するほどの大きさを持つ楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「コントラバス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%B3%E3%83%88%E3%83%A9%E3%83%90%E3%82%B9#%E6%A5%BD%E5%99%A8:~:text=%E4%B8%AD%E5%A4%AE%E3%81%AE%E3%81%8F%E3%81%B3%E3%82%8C%E3%81%AF%E5%8F%A4%E3%81%84%E6%93%A6%E5%BC%A6%E6%A5%BD%E5%99%A8%E3%81%AB%E3%81%8A%E3%81%84%E3%81%A6%E5%BC%93%E3%82%92%E4%BD%BF%E3%81%86%E3%81%AE%E3%81%AB%E9%82%AA%E9%AD%94%E3%81%AB%E3%81%AA%E3%82%89%E3%81%AA%E3%81%84%E3%82%88%E3%81%86%E3%81%AA%E5%BD%A2%E7%8A%B6%E3%81%AB%E3%81%97%E3%81%9F%E5%90%8D%E6%AE%8B%E3%81%A7"
    }
  },
  {
    "id": "mus-harp-pedals",
    "category": "音楽",
    "prompt": "オーケストラで使われるグランドハープの足元にあり、\n音程を変えるペダルはいくつ？",
    "choices": [
      "3本",
      "4本",
      "5本",
      "7本"
    ],
    "answer": 3,
    "explanation": "グランドハープにはド・レ・ミ・ファ・ソ・ラ・シの7音それぞれに対応する7本のペダルが付いています。各ペダルを3段階で踏み分けることで、♭・♮・♯を切り替えます。",
    "hint": "「ド・レ・ミ・ファ・ソ・ラ・シ」の音階の数とぴったり同じ本数が並んでいます。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ハープ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%BC%E3%83%97#%E3%83%80%E3%83%96%E3%83%AB%E3%83%BB%E3%82%A2%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%BB%E3%83%9A%E3%83%80%E3%83%AB%E3%83%BB%E3%83%8F%E3%83%BC%E3%83%97:~:text=7%E6%9C%AC%E3%81%AE%E3%83%9A%E3%83%80%E3%83%AB%E3%81%AB%E3%81%AF%E3%80%81%E3%81%9D%E3%82%8C%E3%81%9E%E3%82%8C3%E6%AE%B5%E9%9A%8E%E3%81%AE%E4%BD%8D%E7%BD%AE%E3%81%8C%E5%AD%98%E5%9C%A8%E3%81%97"
    }
  },
  {
    "id": "mus-pipe-organ-mechanism",
    "category": "音楽",
    "prompt": "教会の「パイプオルガン」が音を出す\n仕組みとして正しいものはどれ？",
    "choices": [
      "パイプに空気を送って鳴らす",
      "金属弦をハンマーで叩いて鳴らす",
      "金属板を爪ではじいて鳴らす",
      "電気回路で波形を作って鳴らす"
    ],
    "answer": 0,
    "explanation": "パイプオルガンは送風機でためた圧縮空気を、鍵盤やペダルで選んだ多数のパイプへ送り込んで発音する気鳴楽器です。音色の多彩さと壮大な響きから「楽器の王様」とも呼ばれます。",
    "hint": "楽器学上は鍵盤楽器であると同時に、笛の仲間である「気鳴楽器」に分類されます。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「オルガン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%AB%E3%82%AC%E3%83%B3#:~:text=%E5%8A%A0%E5%9C%A7%E3%81%97%E3%81%9F%E7%A9%BA%E6%B0%97%E3%82%92%E9%8D%B5%E7%9B%A4%E3%81%A7%E9%81%B8%E6%8A%9E%E3%81%97%E3%81%9F%E3%83%91%E3%82%A4%E3%83%97%E3%81%AB%E9%80%81%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7%E7%99%BA%E9%9F%B3%E3%81%99%E3%82%8B%E9%8D%B5%E7%9B%A4%E6%A5%BD%E5%99%A8%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "mus-harpsichord-pluck",
    "category": "音楽",
    "prompt": "バロック音楽で活躍した鍵盤楽器チェンバロは、\nどのように弦を鳴らす？",
    "choices": [
      "弓で弦をこする",
      "フェルトの槌で弦を叩く",
      "爪で弦をはじく",
      "空気を吹き付けて揺らす"
    ],
    "answer": 2,
    "explanation": "チェンバロ（ハープシコード）は鍵盤を押すとジャックが上がり、鳥の羽軸や樹脂製の爪（プレクトラム）で金属弦をはじいて発音します。きらびやかで繊細な音色が特徴です。",
    "hint": "ギターやハープのように、弦を引っ掛けて弾（はじ）く発音原理を持っています。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「チェンバロ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%82%A7%E3%83%B3%E3%83%90%E3%83%AD#:~:text=%E5%BC%A6%E3%82%92%E3%83%97%E3%83%AC%E3%82%AF%E3%83%88%E3%83%A9%E3%83%A0%E3%81%A7%E5%BC%BE%E3%81%84%E3%81%A6%E7%99%BA%E9%9F%B3%E3%81%99%E3%82%8B%E9%8D%B5%E7%9B%A4%E6%A5%BD%E5%99%A8%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-accordion-bellows",
    "category": "音楽",
    "prompt": "蛇腹（じゃばら）を伸縮させて風を送り、\n金属リードを鳴らす鍵盤・ボタン楽器は？",
    "choices": [
      "ハーモニカ",
      "アコーディオン",
      "チェレスタ",
      "クラビコード"
    ],
    "answer": 1,
    "explanation": "アコーディオンは19世紀初頭にヨーロッパで考案された携帯用のリード楽器です。左手で蛇腹を開閉しながら伴奏ボタンを押し、右手で鍵盤やボタンを弾いて旋律を奏でます。",
    "hint": "フランスのシャンソンやヨーロッパの民族音楽で親しまれ、肩に掛けて抱えて弾きます。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「アコーディオン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%B3%E3%83%BC%E3%83%87%E3%82%A3%E3%82%AA%E3%83%B3#:~:text=%E8%9B%87%E8%85%B9%E3%81%AE%E3%81%B5%E3%81%84%E3%81%94%E3%81%A8%E9%8D%B5%E7%9B%A4%E3%81%AE%E6%93%8D%E4%BD%9C%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E6%BC%94%E5%A5%8F%E3%81%99%E3%82%8B%E5%8F%AF%E6%90%AC%E5%BC%8F%E3%81%AE%E3%83%95%E3%83%AA%E3%83%BC%E3%83%AA%E3%83%BC%E3%83%89%E3%81%AB%E3%82%88%E3%82%8B%E6%B0%97%E9%B3%B4%E6%A5%BD%E5%99%A8%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-horn-left-hand",
    "category": "音楽",
    "prompt": "金管楽器のホルンを演奏するとき、\n通常バルブ（レバー）を操作するのはどっちの手？",
    "choices": [
      "左手",
      "右手",
      "両手交互",
      "足ペダル"
    ],
    "answer": 0,
    "explanation": "ホルンは左手でロータリーバルブを操作し、右手は朝顔型のベルの中に差し入れて支えながら音色や音程を微調整します。もともと馬上で演奏された狩猟ホルンの名残とされます。",
    "hint": "もう一方の手は、楽器のベル（音の出口）の中に入れて音色を調整します。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ホルン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9B%E3%83%AB%E3%83%B3#%E5%90%8D%E7%A7%B0:~:text=%E3%83%9B%E3%83%AB%E3%83%B3%E3%81%A8%E5%90%8D%E3%81%AE%E3%81%A4%E3%81%8F%E9%87%91%E7%AE%A1%E6%A5%BD%E5%99%A8%E3%81%AB%E3%81%AF"
    }
  },
  {
    "id": "mus-celesta-tchaikovsky",
    "category": "音楽",
    "prompt": "チャイコフスキー『くるみ割り人形』の\n「こんぺい糖の精の踊り」で有名な楽器は？",
    "choices": [
      "グロッケンシュピール",
      "チェンバロ",
      "ヴィブラフォン",
      "チェレスタ"
    ],
    "answer": 3,
    "explanation": "チェレスタはアップライトピアノに似た外観を持ち、鍵盤を押すとフェルトのハンマーが内部の金属板を叩いて澄んだ音を響かせます。フランス語で「天上の」という意味が由来です。",
    "hint": "フランス語で「天上の音」を意味する名を持ち、鍵盤を押して内部の金属板を鳴らします。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「チェレスタ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%82%A7%E3%83%AC%E3%82%B9%E3%82%BF#%E7%AE%A1%E5%BC%A6%E6%A5%BD%E6%9B%B2:~:text=%E3%83%81%E3%83%A3%E3%82%A4%E3%82%B3%E3%83%95%E3%82%B9%E3%82%AD%E3%83%BC%EF%BC%9A%E3%83%90%E3%83%AC%E3%82%A8%E6%9B%B2%E3%80%8E%E3%81%8F%E3%82%8B%E3%81%BF%E5%89%B2%E3%82%8A%E4%BA%BA%E5%BD%A2%E3%80%8F%20%E7%AC%AC2%E5%B9%95%E3%81%AE%E6%9C%80%E5%88%9D%E3%81%AE%E6%9B%B2%E3%81%8B%E3%82%89%E9%9F%B3%E6%A5%BD%E3%81%AB%E5%BD%A9%E3%82%8A%E3%82%92%E6%B7%BB%E3%81%88"
    }
  },
  {
    "id": "mus-marimba-resonator",
    "category": "音楽",
    "prompt": "音板の下に長い共鳴管を備え、シロフォンより\n低音で温かな響きを持つ木琴の仲間は？",
    "choices": [
      "ヴィブラフォン",
      "マリンバ",
      "グロッケンシュピール",
      "カリンバ"
    ],
    "answer": 1,
    "explanation": "マリンバはアフリカ起源の楽器が中南米を経て発展した大型の木琴で、ローズウッドなどの木製音板の下に金属製の共鳴管が並びます。柔らかく深みのある響きが魅力です。",
    "hint": "マレットを左右2本ずつ計4本持って和音を奏でることも多い、大型の木製打楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「マリンバ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%AA%E3%83%B3%E3%83%90#:~:text=%E3%83%9E%E3%83%AA%E3%83%B3%E3%83%90%20(Marimba)%20%E3%81%AF%E3%80%81%E6%9C%A8%E8%A3%BD%E3%81%AE%E9%9F%B3%E6%9D%BF%E3%82%92%E3%82%82%E3%81%A4%E9%8D%B5%E7%9B%A4%E6%89%93%E6%A5%BD%E5%99%A8%E3%81%A7%E3%80%81%E6%9C%A8%E7%90%B4%E3%81%AE%E4%B8%80%E7%A8%AE%E3%80%82"
    }
  },
  {
    "id": "mus-piccolo-highest",
    "category": "音楽",
    "prompt": "オーケストラの木管楽器の中で、フルートより\n1オクターブ高い最高音域を受け持つのは？",
    "choices": [
      "オーボエ",
      "ソプラノサックス",
      "ピッコロ",
      "エスクラリネット"
    ],
    "answer": 2,
    "explanation": "ピッコロはイタリア語で「小さい」を意味し、フルートの約半分の長さを持つ小型の横笛です。記譜より1オクターブ高い鋭く澄んだ音を発し、大音量の中でもよく響きます。",
    "hint": "イタリア語で「小さい」という意味の言葉がそのまま楽器名になっています。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ピッコロ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%94%E3%83%83%E3%82%B3%E3%83%AD#%E6%A6%82%E8%A6%81:~:text=%E6%9C%80%E9%AB%98%E9%9F%B3%E3%82%92%E5%87%BA%E3%81%99%E6%A5%BD%E5%99%A8%E3%81%A8%E3%81%84%E3%81%86%E3%81%93%E3%81%A8%E3%81%8B%E3%82%89,%E3%81%AB%E8%A8%98%E8%AD%9C%E3%81%95%E3%82%8C%E3%82%8B%E5%A0%B4%E5%90%88%E3%81%A8"
    }
  },
  {
    "id": "mus-tuba-lowest-brass",
    "category": "音楽",
    "prompt": "オーケストラの金管楽器の中で、最大の管体と\n最も低い音域を受け持つ楽器は？",
    "choices": [
      "チューバ",
      "トロンボーン",
      "ホルン",
      "ユーフォニアム"
    ],
    "answer": 0,
    "explanation": "チューバは1835年にドイツで特許が取得された大型の金管楽器です。太く長い円錐管によって豊かな超低音を生み出し、オーケストラや吹奏楽全体の響きを土台から支えます。",
    "hint": "吹奏楽やオーケストラで膝の上やスタンドに抱え、上向きの大きなベルから重低音を響かせます。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「チューバ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%83%A5%E3%83%BC%E3%83%90#:~:text=%E3%83%96%E3%83%A9%E3%82%B9%E3%83%90%E3%83%B3%E3%83%89%E7%AD%89%E3%81%A7%E7%94%A8%E3%81%84%E3%82%89%E3%82%8C%E3%82%8B%E9%87%91%E7%AE%A1%E6%A5%BD%E5%99%A8%E3%81%AE%E4%B8%80%E7%A8%AE%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-snare-drum-wires",
    "category": "音楽",
    "prompt": "スネアドラム（小太鼓）の裏面に張られ、\n歯切れよい音を生み出す金属線を何という？",
    "choices": [
      "共鳴弦",
      "リム",
      "ペダル",
      "響き線"
    ],
    "answer": 3,
    "explanation": "スネアドラムの裏面の皮（スネアサイド）には「響き線（スナッピー）」と呼ばれる金属線が張られています。打面を叩くと裏面の皮と響き線が共鳴し、独特の歯切れよい音が出ます。",
    "hint": "英語では「スネアワイヤー」や「スナッピー」とも呼ばれ、レバーでオン・オフを切り替えられます。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「スネアドラム」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%8D%E3%82%A2%E3%83%89%E3%83%A9%E3%83%A0#%E6%A6%82%E8%A6%81:~:text=snare%20wire%E3%81%A8%E5%91%BC,%E5%BC%B5%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8C%E7%94%B1%E6%9D%A5%E3%81%A7"
    }
  },
  {
    "id": "mus-stradivarius-cremona",
    "category": "音楽",
    "prompt": "名器「ストラディバリウス」を生み出した\n製作者が活躍したイタリアの都市は？",
    "choices": [
      "ヴェネツィア",
      "クレモナ",
      "フィレンツェ",
      "ミラノ"
    ],
    "answer": 1,
    "explanation": "17〜18世紀に活躍した名工アントニオ・ストラディバリは、北イタリアのクレモナに工房を構えました。クレモナはアマティやグアルネリも輩出した「ヴァイオリンの聖地」です。",
    "hint": "イタリア北部ロンバルディア州に位置し、今も多くの弦楽器工房が集まる「ヴァイオリンの街」です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ストラディバリウス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%88%E3%83%A9%E3%83%87%E3%82%A3%E3%83%90%E3%83%AA%E3%82%A6%E3%82%B9#:~:text=18%E4%B8%96%E7%B4%80%E3%81%AE%E6%B3%95%E4%BB%A4%E3%81%AB%E5%9F%BA%E3%81%A5%E3%81%8D%E3%83%A9%E3%83%86%E3%83%B3,%E3%81%A8%E3%81%84%E3%81%86%E3%83%A9%E3%83%99%E3%83%AB"
    }
  },
  {
    "id": "mus-theremin-contactless",
    "category": "音楽",
    "prompt": "本体に直接触れず、空中で手を動かして\n音程や音量を操る世界初期の電子楽器は？",
    "choices": [
      "オンド・マルトノ",
      "シンセサイザー",
      "テルミン",
      "メロトロン"
    ],
    "answer": 2,
    "explanation": "テルミンは1920年にロシアの物理学者レフ・テルミンが発明した電子楽器です。2本のアンテナの周囲に生じる電界の変化を手の距離で操り、独特の浮遊感ある音色を奏でます。",
    "hint": "SF映画の不思議な効果音にもよく使われ、ロシア人発明家の名がそのまま付いた電子楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「テルミン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%86%E3%83%AB%E3%83%9F%E3%83%B3#:~:text=1920%E5%B9%B4%E3%81%AB%E3%83%AD%E3%82%B7%E3%82%A2%E3%81%AE%E7%99%BA%E6%98%8E%E5%AE%B6,%E3%81%97%E3%81%9F%E4%B8%96%E7%95%8C%E5%88%9D%E3%81%AE%E9%9B%BB%E5%AD%90%E6%A5%BD%E5%99%A8%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "mus-harmonica-breath",
    "category": "音楽",
    "prompt": "息を吹いても吸っても音が出る仕組みを持ち、\nポケットに収まる小型のリード楽器は？",
    "choices": [
      "ハーモニカ",
      "リコーダー",
      "オカリナ",
      "鍵盤ハーモニカ"
    ],
    "answer": 0,
    "explanation": "ハーモニカは内部に吹く息用と吸う息用の金属製フリーリードが並んでいるため、呼吸の両方で発音できます。19世紀のドイツで発展し、ブルースや童謡など幅広い音楽で親しまれます。",
    "hint": "ブルースやフォークソングの伴奏でよく使われ、10穴のブルースハープなどの種類があります。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ハーモニカ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%BC%E3%83%A2%E3%83%8B%E3%82%AB#:~:text=%E3%81%8A%E3%82%82%E3%81%AB%E3%83%9D%E3%83%94%E3%83%A5%E3%83%A9%E3%83%BC%E9%9F%B3%E6%A5%BD%E3%82%84%E6%B0%91%E4%BF%97%E9%9F%B3%E6%A5%BD%E3%81%A7%E4%BD%BF%E3%82%8F%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-trumpet-valves",
    "category": "音楽",
    "prompt": "現代の一般的なトランペットに付いており、\n組み合わせで音程を変えるピストンはいくつ？",
    "choices": [
      "1本",
      "2本",
      "4本",
      "3本"
    ],
    "answer": 3,
    "explanation": "標準的なトランペットには3本のピストンバルブがあり、押す組み合わせによって迂回管の長さを変え、唇の振動と合わせて半音階すべての音を演奏することができます。",
    "hint": "右手の人差し指・中指・薬指を使って押さえる数と同じです。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「トランペット」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%88%E3%83%A9%E3%83%B3%E3%83%9A%E3%83%83%E3%83%88#%E8%BF%91%E4%BB%A3:~:text=%E3%83%9A%E3%83%AA%E3%83%8D%E3%81%8C%E7%8F%BE%E5%9C%A8%E3%81%AE%E3%82%82%E3%81%AE%E3%81%A8%E3%81%BB%E3%81%A8%E3%82%93%E3%81%A9%E5%90%8C%E3%81%983%E6%9C%AC%E3%83%94%E3%82%B9%E3%83%88%E3%83%B3%E3%81%AE%E3%83%88%E3%83%A9%E3%83%B3%E3%83%9A%E3%83%83%E3%83%88%E3%82%92%E7%99%BA%E6%98%8E%E3%81%97"
    }
  },
  {
    "id": "mus-koto-strings",
    "category": "音楽",
    "prompt": "日本の伝統的な箏（こと）で、\n最も標準的に張られている弦の本数は？",
    "choices": [
      "7本",
      "13本",
      "17本",
      "21本"
    ],
    "answer": 1,
    "explanation": "日本の伝統的な箏は13本の弦を張るのが基本で、「十三絃」とも呼ばれます。現代音楽では低音域を広げた十七絃箏なども使われますが、標準は13本です。",
    "hint": "12より1本多く、現代の低音用として作られた「十七絃」より4本少ない数です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「箏」",
      "url": "https://ja.wikipedia.org/wiki/%E7%AE%8F#%E5%A5%88%E8%89%AF%E3%83%BB%E5%B9%B3%E5%AE%89%E6%99%82%E4%BB%A3:~:text=%E7%8F%BE%E5%9C%A8%E6%97%A5%E6%9C%AC%E3%81%A7%E5%BA%83%E3%81%8F%E7%9F%A5%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E5%BD%A2%E3%81%AE%E7%AE%8F%E3%81%AF"
    }
  },
  {
    "id": "mus-shinobue-bamboo",
    "category": "音楽",
    "prompt": "日本の祭囃子や歌舞伎の下座音楽で広く使われる、\n篠竹に穴を開けて作った横笛は？",
    "choices": [
      "龍笛",
      "尺八",
      "篠笛",
      "能管"
    ],
    "answer": 2,
    "explanation": "篠笛（しのぶえ）は細い篠竹（女竹）に歌口と指孔を開けた素朴な構造の横笛です。江戸時代以降、各地の祭礼や神楽、民謡、歌舞伎の伴奏などで広く親しまれています。",
    "hint": "材料となる細い竹の名称がそのまま楽器名になっており、祭りのお囃子に欠かせません。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「篠笛」",
      "url": "https://ja.wikipedia.org/wiki/%E7%AF%A0%E7%AC%9B#:~:text=%E7%AF%A0%E7%AB%B9%EF%BC%88%E9%9B%8C%E7%AB%B9%EF%BC%89%E3%81%AB%E6%AD%8C%E5%8F%A3%E3%81%A8%E6%8C%87%E5%AD%94%EF%BC%88%E6%89%8B%E5%AD%94%EF%BC%89%E3%82%92%E9%96%8B%E3%81%91"
    }
  },
  {
    "id": "mus-shamisen-sawari",
    "category": "音楽",
    "prompt": "三味線の独特の余韻や響きを生み出すため、\n一の糸が棹にわずかに触れる仕組みを何という？",
    "choices": [
      "さわり",
      "こぶし",
      "うなり",
      "かすり"
    ],
    "answer": 0,
    "explanation": "三味線では最も太い「一の糸」が棹の上部の溝にわずかに触れる構造になっており、これを「さわり」と呼びます。この微細なノイズ成分が三味線特有の豊かな倍音を生みます。",
    "hint": "「曲の一番の聴きどころ」を指す日常語にも転用されている日本語です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「三味線」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%89%E5%91%B3%E7%B7%9A#%E6%A6%82%E8%AA%AC:~:text=%E3%80%8C%E3%81%95%E3%82%8F%E3%82%8A%E3%80%8D%E3%81%AE%E6%A9%9F%E6%A7%8B%E3%82%92%E6%8C%81%E3%81%A4%E6%A5%BD%E5%99%A8%E3%81%AF%E7%90%B5%E7%90%B6%E3%81%AA%E3%81%A9%E4%BB%96%E3%81%AB%E3%82%82%E3%81%82%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "mus-shamisen-sanshin",
    "category": "音楽",
    "prompt": "本土の三味線のルーツとされ、胴に蛇皮を張る\n沖縄の伝統的な3弦楽器は？",
    "choices": [
      "琵琶",
      "胡弓",
      "一絃琴",
      "三線"
    ],
    "answer": 3,
    "explanation": "沖縄の伝統楽器「三線（さんしん）」は中国の三弦が琉球王国に伝わって成立し、16世紀頃に堺へ渡って三味線へと発展しました。胴にニシキヘビの皮を張るのが特徴です。",
    "hint": "沖縄民謡やエイサーの伴奏に欠かせない、「三本の糸」を意味する名の楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「三線」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%89%E7%B7%9A#%E8%83%B4%EF%BC%88%E3%83%81%E3%83%BC%E3%82%AC%EF%BC%89:~:text=%E3%81%93%E3%81%AE%E8%83%B4%E9%83%A8%E6%9D%90%E3%81%AB%E3%82%A4%E3%83%B3%E3%83%89%E3%83%8B%E3%82%B7%E3%82%AD%E3%83%98%E3%83%93%E3%81%AE%E8%9B%87%E7%9A%AE%E3%82%92%E5%BC%B5%E3%82%8B%E3%81%AE%E3%81%8C%E4%BC%9D%E7%B5%B1%E7%9A%84%E3%81%AA%E4%B8%89%E7%B7%9A%E3%81%AE%E8%83%B4%E3%81%AE%E8%A3%BD%E6%B3%95%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-shakuhachi-length",
    "category": "音楽",
    "prompt": "伝統楽器「尺八」の名前の由来となった、\n標準管（一尺八寸）の長さは約何センチ？",
    "choices": [
      "約36.5センチ",
      "約54.5センチ",
      "約72.5センチ",
      "約90.5センチ"
    ],
    "answer": 1,
    "explanation": "1尺は約30.3センチ、1寸は約3.03センチのため、一尺八寸（1.8尺）は約54.5センチになります。この標準管の全長がそのまま「尺八」という楽器名になりました。",
    "hint": "1尺が約30センチ強であることを思い出し、1.8倍するとおおよその長さが分かります。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「尺八」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B0%BA%E5%85%AB#:~:text=%E6%97%A5%E6%9C%AC%E3%81%AE%E6%B1%9F%E6%88%B8%E6%99%82%E4%BB%A3%E3%81%AE%E6%99%AE%E5%8C%96%E5%B0%BA%E5%85%AB%E3%81%A7%E3%81%AF%E7%B4%8454.5%20cm%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-taishogoto-keys",
    "category": "音楽",
    "prompt": "1912年に名古屋で考案された、タイプライター風の\n鍵盤を押さえて金属弦を弾く日本生まれの楽器は？",
    "choices": [
      "大正琴",
      "一絃琴",
      "十七絃",
      "八雲琴"
    ],
    "answer": 0,
    "explanation": "大正琴は大正元年（1912年）に名古屋の音楽家・森田吾郎が考案した和洋折衷の弦楽器です。左手で数字の振られたキーを押さえ、右手のピックで弦を弾くため親しみやすいのが特徴です。",
    "hint": "考案された日本の元号がそのまま楽器名に入っており、左手でボタン式の鍵盤を押さえます。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「大正琴」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%A7%E6%AD%A3%E7%90%B4#:~:text=%E9%8D%B5%E7%9B%A4%E3%82%92%E5%B7%A6%E6%89%8B%E3%81%A7%E6%8A%BC%E3%81%95%E3%81%88%E3%81%A6%E5%8F%B3%E6%89%8B%E3%81%AE%E7%BE%A9%E7%94%B2%EF%BC%88%E3%83%94%E3%83%83%E3%82%AF%EF%BC%89%E3%81%A7%E5%BC%BE%E3%81%84%E3%81%A6%E6%BC%94%E5%A5%8F%E3%81%99%E3%82%8B"
    }
  },
  {
    "id": "mus-biwa-heike",
    "category": "音楽",
    "prompt": "鎌倉時代以降、『平家物語』を語るときに\n伴奏として演奏された伝統的な弦楽器は？",
    "choices": [
      "箏",
      "三味線",
      "琵琶",
      "胡弓"
    ],
    "answer": 2,
    "explanation": "『平家物語』は「琵琶法師」と呼ばれる盲目の語り手たちが琵琶の伴奏に乗せて全国各地で語り広めました。この語り物は「平曲」と呼ばれ、日本の語り芸能に大きな影響を与えました。",
    "hint": "果物の「ビワ」の形にも似ているとされる、大きな撥（ばち）で弾くリュート系の和楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「琵琶」",
      "url": "https://ja.wikipedia.org/wiki/%E7%90%B5%E7%90%B6#%E5%B9%B3%E5%AE%B6%E7%90%B5%E7%90%B6:~:text=%E5%B9%B3%E5%AE%B6%E7%90%B5%E7%90%B6%E3%82%92%E7%94%A8%E3%81%84%E3%81%9F%E5%B9%B3%E5%AE%B6%E7%89%A9%E8%AA%9E%E3%81%AE%E8%AA%9E%E3%82%8A%E7%89%A9%E9%9F%B3%E6%A5%BD%E3%82%92%E3%80%8C%E5%B9%B3%E6%9B%B2%E3%80%8D%E3%81%A8%E5%91%BC%E3%81%B6"
    }
  },
  {
    "id": "mus-gagaku-sankan",
    "category": "音楽",
    "prompt": "日本の雅楽で用いられる3種類の管楽器「三管」は、\n龍笛・篳篥とあと1つは？",
    "choices": [
      "尺八",
      "篠笛",
      "能管",
      "笙"
    ],
    "answer": 3,
    "explanation": "雅楽の管絃で中心となる3つの管楽器は、横笛の「龍笛（りゅうてき）」、ダブルリードの「篳篥（ひちりき）」、和音を奏でる「笙（しょう）」で、合わせて「三管」と呼ばれます。",
    "hint": "多数の竹管を束ねた姿が鳳凰の翼にたとえられ、天から差し込む光を表す神秘的な和音を奏でます。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「雅楽」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9B%85%E6%A5%BD#%E7%AE%A1%E7%B5%83:~:text=%E7%AE%A1%E7%B5%83%E3%81%A7%E3%81%AF%E3%80%81%E7%AF%B3%E7%AF%A5%E3%81%8C%E4%B8%BB%E6%97%8B%E5%BE%8B%E3%82%92%E5%A5%8F%E3%81%97%E3%80%81%E9%BE%8D%E7%AC%9B%E3%81%8C%E5%90%8C%E3%81%98%E6%97%8B%E5%BE%8B%E3%82%92%E8%A3%85%E9%A3%BE%E7%9A%84%E3%81%AB%E5%A5%8F%E3%81%97%E3%80%81%E7%AC%99%E3%81%8C%E5%92%8C%E9%9F%B3%E3%82%92%E5%8A%A0%E3%81%88%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-sho-bamboo-pipes",
    "category": "音楽",
    "prompt": "雅楽で和音を奏でる管楽器「笙（しょう）」に\n束ねられている竹管の本数は何本？",
    "choices": [
      "12本",
      "17本",
      "21本",
      "24本"
    ],
    "answer": 1,
    "explanation": "雅楽の笙は17本の細い竹管が円形に束ねられており、そのうち15本に金属製のリードが入っていて、2本は音の鳴らない「無リード管」です。息を吸っても吐いても発音できます。",
    "hint": "15本にリードが入っており、音の鳴らない2本を合わせた総本数です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「笙」",
      "url": "https://ja.wikipedia.org/wiki/%E7%AC%99#%E6%A6%82%E8%A6%81:~:text=%E5%8C%8F%EF%BC%88%E3%81%BB%E3%81%86)%E3%81%A8%E5%91%BC%E3%81%B0%E3%82%8C%E3%82%8B%E9%83%A8%E5%88%86%E3%81%AE%E4%B8%8A%E3%81%AB17%E6%9C%AC%E3%81%AE%E7%B4%B0%E3%81%84%E7%AB%B9%E7%AE%A1%E3%82%92%E5%86%86%E5%BD%A2%E3%81%AB%E9%85%8D%E7%BD%AE%E3%81%97"
    }
  },
  {
    "id": "mus-wadaiko-nagado",
    "category": "音楽",
    "prompt": "和太鼓のうち、1本の丸太をくり抜いた胴に\n革を鋲で留めた最も代表的な種類は？",
    "choices": [
      "長胴太鼓",
      "締太鼓",
      "桶胴太鼓",
      "団扇太鼓"
    ],
    "answer": 0,
    "explanation": "長胴太鼓（宮太鼓）はケヤキなどの大木を丸ごとくり抜いた胴の両面に牛革などを張り、鋲で固定した太鼓です。神社のお祭りや和太鼓演奏の主役として重厚な響きを放ちます。",
    "hint": "神社に置かれることが多いため「宮太鼓」とも呼ばれる、どっしりとした形の和太鼓です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「和太鼓」",
      "url": "https://ja.wikipedia.org/wiki/%E5%92%8C%E5%A4%AA%E9%BC%93#%E8%83%B4%E6%9D%90:~:text=%E8%BC%AA%E5%88%87%E3%82%8A%E3%81%AB%E3%81%97%E3%81%9F%E6%9C%A8%E6%9D%90%E3%81%AE%E5%86%85%E9%83%A8%E3%82%92%E3%81%8F%E3%82%8A,%E3%82%AF%E3%82%B9%E3%83%8E%E3%82%AD%E3%81%AA%E3%81%A9%E3%81%AE%E5%BA%83%E8%91%89%E6%A8%B9%E3%82%92%E7%94%A8%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "mus-noh-hayashi",
    "category": "音楽",
    "prompt": "能楽の伴奏「四拍子」を構成する楽器は、\n笛（能管）・小鼓・大鼓とあと1つは？",
    "choices": [
      "三味線",
      "琵琶",
      "太鼓",
      "箏"
    ],
    "answer": 2,
    "explanation": "能の囃子方は「能管（笛）」「小鼓」「大鼓（おおつづみ）」「太鼓（締太鼓）」の4種の楽器で構成され、これらを「四拍子」と呼びます。すべて管楽器と打楽器からなります。",
    "hint": "床に置いた台に乗せ、2本のバチで叩いて演奏する和の打楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「能楽」",
      "url": "https://ja.wikipedia.org/wiki/%E8%83%BD%E6%A5%BD#%E5%9B%83%E5%AD%90:~:text=%E8%83%BD%E6%A5%BD%E5%9B%83%E5%AD%90%E3%81%AB%E7%94%A8%E3%81%84%E3%82%89%E3%82%8C%E3%82%8B%E6%A5%BD%E5%99%A8%E3%81%AF"
    }
  },
  {
    "id": "mus-kokyu-bowed",
    "category": "音楽",
    "prompt": "三味線に似た姿を持ちながら、馬の尾の毛を張った\n弓で弦をこすって奏でる和楽器は？",
    "choices": [
      "一絃琴",
      "薩摩琵琶",
      "三線",
      "胡弓"
    ],
    "answer": 3,
    "explanation": "胡弓（こきゅう）は江戸時代から伝わる日本の伝統的な擦弦楽器です。ヴァイオリンのように弓を傾けるのではなく、楽器本体を回転させて演奏する弦を切り替える独特の奏法を持ちます。",
    "hint": "箏・三味線とともに「三曲合奏」の一角を担った、名前に「弓」の字が入る和楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「胡弓」",
      "url": "https://ja.wikipedia.org/wiki/%E8%83%A1%E5%BC%93#%E6%A6%82%E8%AA%AC:~:text=%E5%A5%8F%E6%B3%95%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%81%AF%E5%86%85%E5%9C%B0%E3%81%AE%E8%83%A1%E5%BC%93%E3%81%A8%E5%90%8C%E3%81%98%E3%81%8F%E3%80%81%E5%BC%93%E3%81%A7%E3%81%AF%E3%81%AA%E3%81%8F%E6%9C%AC%E4%BD%93%E3%82%92%E5%9B%9E%E8%BB%A2%E3%81%95%E3%81%9B%E3%81%A6%E5%BC%A6%E3%82%92%E7%A7%BB%E5%8B%95%E3%81%97%E6%BC%94%E5%A5%8F%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-sitar-india",
    "category": "音楽",
    "prompt": "多数の共鳴弦による幻想的な響きを持ち、\n北インドの古典音楽で広く演奏される弦楽器は？",
    "choices": [
      "ウード",
      "シタール",
      "バラライカ",
      "ブズーキ"
    ],
    "answer": 1,
    "explanation": "シタールは長い竿に可動式のフレットと多数の共鳴弦を備えた北インドの代表的な撥弦楽器です。ラヴィ・シャンカルらの活躍により、1960年代にはロック音楽にも大きな影響を与えました。",
    "hint": "ビートルズの楽曲『ノルウェーの森』などにも取り入れられたインドの弦楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「シタール」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%82%BF%E3%83%BC%E3%83%AB#%E6%A6%82%E8%A6%81:~:text=1960%E5%B9%B4%E4%BB%A3%E5%8D%8A%E3%81%B0%E3%81%8B%E3%82%89%E3%81%AF%E3%80%81%E5%BE%8C%E8%A8%98%E3%81%AE%E9%80%9A%E3%82%8A"
    }
  },
  {
    "id": "mus-ukulele-strings",
    "category": "音楽",
    "prompt": "ハワイの音楽でおなじみの小型弦楽器\n「ウクレレ」の標準的な弦の本数は？",
    "choices": [
      "4本",
      "5本",
      "6本",
      "8本"
    ],
    "answer": 0,
    "explanation": "ウクレレは19世紀後半にポルトガル移民がハワイへ持ち込んだ小型弦楽器が起源で、標準的には4本のナイロン弦が張られています。軽やかで明るい音色が特徴です。",
    "hint": "一般的なアコースティックギターより2本少なく、弦楽器のヴァイオリンと同じ本数です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ウクレレ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%82%AF%E3%83%AC%E3%83%AC#%E8%A7%A3%E8%AA%AC:~:text=%E3%83%9D%E3%83%AB%E3%83%88%E3%82%AC%E3%83%AB%E3%81%8B%E3%82%89%E3%81%AE%E7%A7%BB%E6%B0%91%E3%81%8C%E6%8C%81,%E3%81%A8%E5%91%BC%E3%81%B0%E3%82%8C%E3%82%8B%E6%A5%BD%E5%99%A8%E3%82%92%E8%B5%B7%E6%BA%90%E3%81%A8%E3%81%97"
    }
  },
  {
    "id": "mus-bagpipe-scotland",
    "category": "音楽",
    "prompt": "空気袋にためた息を送り込んで持続音と旋律を\n同時に奏でる、スコットランド伝統の楽器は？",
    "choices": [
      "ハーディ・ガーディ",
      "ティン・ホイッスル",
      "バグパイプ",
      "アイリッシュハープ"
    ],
    "answer": 2,
    "explanation": "バグパイプは革袋（バッグ）に蓄えた空気を腕で圧迫し、複数のリード管（パイプ）へ送り込んで鳴らす木管楽器です。息継ぎの間も音が途切れず、スコットランドの民族象徴として有名です。",
    "hint": "チェック柄のキルトをまとった奏者が脇に袋を抱えて吹く姿が世界的に知られています。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「バグパイプ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%82%B0%E3%83%91%E3%82%A4%E3%83%97#:~:text=%E3%83%90%E3%82%B0%E3%83%91%E3%82%A4%E3%83%97%E3%81%AE%E7%99%BA%E9%9F%B3%E5%8E%9F%E7%90%86%E3%81%AF%E6%9C%89%E7%B0%A7%E6%9C%A8%E7%AE%A1%E6%A5%BD%E5%99%A8%E3%81%A8%E5%90%8C%E3%81%98%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "mus-didgeridoo-australia",
    "category": "音楽",
    "prompt": "シロアリに中を食われたユーカリの幹などから作る、\nオーストラリア先住民の伝統楽器は？",
    "choices": [
      "ケーナ",
      "サンポーニャ",
      "アルプホルン",
      "ディジュリドゥ"
    ],
    "answer": 3,
    "explanation": "ディジュリドゥはオーストラリア先住民アボリジニの伝統管楽器で、世界最古級の管楽器の一つとされます。循環呼吸という技法を使い、途切れない重低音のドローンを響かせます。",
    "hint": "木製ですが唇を振動させて鳴らすため、楽器分類上は金管楽器の仲間になります。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ディジュリドゥ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%82%A3%E3%82%B8%E3%83%A5%E3%83%AA%E3%83%89%E3%82%A5#:~:text=%E3%82%AA%E3%83%BC%E3%82%B9%E3%83%88%E3%83%A9%E3%83%AA%E3%82%A2%E5%A4%A7%E9%99%B8%E3%81%AE%E5%85%88%E4%BD%8F%E6%B0%91%E3%82%A2%E3%83%9C%E3%83%AA%E3%82%B8%E3%83%8B%E3%81%AE%E9%87%91%E7%AE%A1%E6%A5%BD%E5%99%A8%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-djembe-west-africa",
    "category": "音楽",
    "prompt": "ゴブレット型の木製胴に山羊皮などを張り、\n素手で叩いて演奏する西アフリカ起源の太鼓は？",
    "choices": [
      "コンガ",
      "ジャンベ",
      "タブラ",
      "カホン"
    ],
    "answer": 1,
    "explanation": "ジャンベはマリやギニアなど西アフリカのマンディンカ文化圏に伝わる片面太鼓です。叩く位置や手の形を変えることで、重低音から鋭い高音まで幅広い音色を素手で表現できます。",
    "hint": "杯（ゴブレット）のような細くくびれた胴を持ち、ロープで皮の張りを調整する太鼓です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ジャンベ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A3%E3%83%B3%E3%83%99#%E5%88%86%E5%B8%83:~:text=%E8%A5%BF%E3%82%A2%E3%83%95%E3%83%AA%E3%82%AB%E4%B8%80%E5%B8%AF"
    }
  },
  {
    "id": "mus-erhu-china",
    "category": "音楽",
    "prompt": "2本の弦の間に弓の毛を通して演奏する、\n中国の伝統的な擦弦楽器はどれ？",
    "choices": [
      "二胡",
      "琵琶",
      "古箏",
      "揚琴"
    ],
    "answer": 0,
    "explanation": "二胡（にこ）は2本の弦の間に馬の尾の毛を張った弓が挟み込まれており、弓を外さずに演奏する中国の伝統楽器です。人の歌声に近い哀愁を帯びた音色で日本でも高い人気があります。",
    "hint": "共鳴胴にニシキヘビの皮が張られ、名前に弦の本数である漢数字が含まれます。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「二胡」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BA%8C%E8%83%A1#%E6%97%A5%E6%9C%AC%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E3%80%8C%E4%BA%8C%E8%83%A1%E3%80%8D%E3%81%A8%E3%80%8C%E8%83%A1%E5%BC%93%E3%80%8D:~:text=%E3%81%8A%E3%82%88%E3%81%B3%E4%BC%9D%E7%B5%B1%E7%9A%84%E3%81%AA%E6%93%A6%E5%BC%A6%E6%A5%BD%E5%99%A8%E7%BE%A4%E3%81%AE%E7%B7%8F%E7%A7%B0%E3%82%92%E3%81%84%E3%81%86%E3%80%82"
    }
  },
  {
    "id": "mus-bandoneon-tango",
    "category": "音楽",
    "prompt": "アルゼンチンタンゴに欠かせない、\nドイツ生まれのボタン式蛇腹楽器は？",
    "choices": [
      "アコーディオン",
      "ハーモニウム",
      "バンドネオン",
      "コンサーティーナ"
    ],
    "answer": 2,
    "explanation": "バンドネオンは19世紀中頃にドイツのハインリヒ・バンドらが考案し、のちにアルゼンチンへ渡ってタンゴの象徴となりました。蛇腹を押すときと引くときで出る音が異なる構造が特徴です。",
    "hint": "鍵盤はなく左右に多数のボタンが並び、膝の上に置いて演奏するタンゴの主役楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「バンドネオン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%83%B3%E3%83%89%E3%83%8D%E3%82%AA%E3%83%B3#%E3%83%9C%E3%82%BF%E3%83%B3%E9%85%8D%E5%88%97%E3%81%AE%E5%90%84%E6%96%B9%E5%BC%8F:~:text=%E3%82%A2%E3%83%AB%E3%82%BC%E3%83%B3%E3%83%81%E3%83%B3%E4%BA%BA%E3%81%8C%E3%83%89%E3%82%A4%E3%83%84%E3%81%8B%E3%82%89,%E4%B8%8D%E8%A6%8F%E5%89%87%E6%80%A7%E3%81%AF%E8%A7%A3%E6%B6%88%E3%81%95%E3%82%8C%E3%81%AA%E3%81%8B%E3%81%A3%E3%81%9F%E3%81%8C"
    }
  },
  {
    "id": "mus-gamelan-indonesia",
    "category": "音楽",
    "prompt": "青銅製の打楽器群などを中心に編成される、\nインドネシアのジャワ島やバリ島の伝統音楽は？",
    "choices": [
      "サンバ",
      "フラメンコ",
      "ファド",
      "ガムラン"
    ],
    "answer": 3,
    "explanation": "ガムランはゴングや鉄琴、太鼓などの打楽器を中心としたインドネシアの伝統合奏音楽で、ドビュッシーら西洋の作曲家にも影響を与えました。2021年にユネスコ無形文化遺産に登録されています。",
    "hint": "パリ万国博覧会で披露され、ドビュッシーが魅了された東南アジアの金属打楽器アンサンブルです。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ガムラン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AC%E3%83%A0%E3%83%A9%E3%83%B3#%E6%A5%BD%E5%99%A8%E3%81%AE%E5%8E%9F%E6%9D%90%E6%96%99:~:text=%E3%82%B8%E3%83%A3%E3%83%AF%E5%B3%B6%E3%81%AE%E3%82%AC%E3%83%A0%E3%83%A9%E3%83%B3%E3%81%AE%E6%89%93%E6%A5%BD%E5%99%A8%E3%81%AB%E4%BD%BF%E3%82%8F%E3%82%8C%E3%82%8B%E7%B4%A0%E6%9D%90%E3%81%AF%E9%9D%92%E9%8A%85%E3%81%8C%E4%B8%BB%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "mus-steelpan-trinidad",
    "category": "音楽",
    "prompt": "ドラム缶を加工して作られる、\nトリニダード・トバゴ発祥の音階を持つ打楽器は？",
    "choices": [
      "カホン",
      "スティールパン",
      "ボンゴ",
      "ティンバレス"
    ],
    "answer": 1,
    "explanation": "スティールパン（スティールドラム）は20世紀にカリブ海のトリニダード・トバゴで生まれた楽器で、「20世紀最後のアコースティック楽器の発明」とも呼ばれます。明るく澄んだ音色が特徴です。",
    "hint": "金属製の容器の底をハンマーでくぼませて音程を作り、バチで叩いて旋律を奏でます。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「スティールパン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%86%E3%82%A3%E3%83%BC%E3%83%AB%E3%83%91%E3%83%B3#%E6%AD%B4%E5%8F%B2:~:text=%E3%81%93%E3%81%AE%E3%82%88%E3%81%86%E3%81%AA%E7%99%BA%E5%B1%95%E3%81%8B%E3%82%89%E3%80%8C20%E4%B8%96%E7%B4%80%E6%9C%80%E5%BE%8C%E3%81%AB%E3%81%97%E3%81%A6%E6%9C%80%E5%A4%A7%E3%81%AE%E3%82%A2%E3%82%B3%E3%83%BC%E3%82%B9%E3%83%86%E3%82%A3%E3%83%83%E3%82%AF%E6%A5%BD%E5%99%A8%E7%99%BA%E6%98%8E%E3%80%8D%E3%81%A8%E5%91%BC%E3%81%B0%E3%82%8C%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "mus-balalaika-russia",
    "category": "音楽",
    "prompt": "三角形の共鳴胴が特徴的な、\nロシアの民族音楽で親しまれる3弦楽器は？",
    "choices": [
      "バラライカ",
      "マンドリン",
      "バンジョー",
      "チャランゴ"
    ],
    "answer": 0,
    "explanation": "バラライカは三角形の木製胴に3本の弦を張ったロシアの伝統的な撥弦楽器です。19世紀末にアンドレーエフによって改良され、現在では大小さまざまなサイズによる合奏も行われます。",
    "hint": "ロシア民謡『カリンカ』や『黒い瞳』の伴奏でおなじみの、三角ボディの弦楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「バラライカ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%83%A9%E3%83%A9%E3%82%A4%E3%82%AB#:~:text=%E3%83%AD%E3%82%B7%E3%82%A2%E3%81%AE%E9%9F%B3%E6%A5%BD%E5%AE%B6%E3%83%AF%E3%82%B7%E3%83%BC%E3%83%AA%E3%83%BC%E3%83%BB%E3%82%A2%E3%83%B3%E3%83%89%E3%83%AC%E3%83%BC%E3%82%A8%E3%83%95%E3%82%89%E3%81%AB%E3%82%88%E3%82%8A%E6%94%B9%E8%89%AF%E3%83%BB%E5%AE%8C%E6%88%90%E3%81%95%E3%82%8C%E3%81%9F%E3%82%82%E3%81%AE%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-tempo-allegro",
    "category": "音楽",
    "prompt": "楽譜の速度記号「アレグロ（Allegro）」が\n示す演奏の速さの意味は？",
    "choices": [
      "きわめて遅く",
      "歩くような速さで",
      "速く",
      "しだいに遅く"
    ],
    "answer": 2,
    "explanation": "「アレグロ」はイタリア語で本来「陽気に・快活に」を意味し、音楽では「速く」演奏する速度記号として使われます。交響曲やソナタの第1楽章で非常に多く見られます。",
    "hint": "イタリア語で「陽気に・快活に」を語源とする、生き生きとしたテンポの指示です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「テンポ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%86%E3%83%B3%E3%83%9D#:~:text=%E6%A5%BD%E8%AD%9C%E4%B8%8A%E3%81%A7%E3%81%AF%E9%80%9F%E5%BA%A6%E8%A8%98%E5%8F%B7%E3%80%81%E9%80%9F%E5%BA%A6%E3%82%92%E7%A4%BA%E3%81%99%E8%A8%80%E8%91%89%EF%BC%88%E9%80%9F%E5%BA%A6%E6%A8%99%E8%AA%9E%EF%BC%89"
    }
  },
  {
    "id": "mus-tempo-adagio",
    "category": "音楽",
    "prompt": "楽譜の速度記号「アダージョ（Adagio）」が\n示す演奏の速さはどれ？",
    "choices": [
      "きわめて速く",
      "中くらいの速さで",
      "快活に速く",
      "ゆるやかに"
    ],
    "answer": 3,
    "explanation": "「アダージョ」はイタリア語で「くつろいで・楽に」が語源であり、音楽では「ゆるやかに（遅く）」を表す速度記号です。交響曲や協奏曲の緩徐楽章によく用いられます。",
    "hint": "アルビノーニやバーバーの有名な弦楽曲のタイトルにもなっている、落ち着いた遅いテンポです。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「テンポ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%86%E3%83%B3%E3%83%9D#:~:text=%E6%A5%BD%E8%AD%9C%E4%B8%8A%E3%81%A7%E3%81%AF%E9%80%9F%E5%BA%A6%E8%A8%98%E5%8F%B7%E3%80%81%E9%80%9F%E5%BA%A6%E3%82%92%E7%A4%BA%E3%81%99%E8%A8%80%E8%91%89%EF%BC%88%E9%80%9F%E5%BA%A6%E6%A8%99%E8%AA%9E%EF%BC%89"
    }
  },
  {
    "id": "mus-tempo-andante",
    "category": "音楽",
    "prompt": "楽譜の速度記号「アンダンテ（Andante）」の\n元のイタリア語が表す意味は？",
    "choices": [
      "走るような速さで",
      "歩くような速さで",
      "眠るように遅く",
      "跳ねるように軽く"
    ],
    "answer": 1,
    "explanation": "「アンダンテ」はイタリア語の動詞「行く・歩く（andare）」の現在分詞に由来し、楽譜では「歩くような速さで」を意味します。遅すぎず速すぎない穏やかなテンポの指標です。",
    "hint": "イタリア語の動詞「andare（行く）」に由来し、人の自然な歩調になぞらえた速度記号です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「テンポ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%86%E3%83%B3%E3%83%9D#:~:text=%E6%A5%BD%E8%AD%9C%E4%B8%8A%E3%81%A7%E3%81%AF%E9%80%9F%E5%BA%A6%E8%A8%98%E5%8F%B7%E3%80%81%E9%80%9F%E5%BA%A6%E3%82%92%E7%A4%BA%E3%81%99%E8%A8%80%E8%91%89%EF%BC%88%E9%80%9F%E5%BA%A6%E6%A8%99%E8%AA%9E%EF%BC%89"
    }
  },
  {
    "id": "mus-sharp-semitone-up",
    "category": "音楽",
    "prompt": "楽譜で音符の左に付く変化記号「シャープ（♯）」は、\n元の音の高さをどう変える？",
    "choices": [
      "半音高くする",
      "半音低くする",
      "1音高くする",
      "元の音に戻す"
    ],
    "answer": 0,
    "explanation": "シャープ（嬰記号）は、その音の高さを半音（鍵盤で右隣1つ分）高くする変化記号です。臨時記号として使われた場合、原則としてその小節の終わりまで効力が続きます。",
    "hint": "音階上で、元の音よりすぐ隣の1つ高い音へ移動させる記号です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「変化記号」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%89%E5%8C%96%E8%A8%98%E5%8F%B7#:~:text=%E5%A4%89%E5%8C%96%E8%A8%98%E5%8F%B7%EF%BC%88%E3%81%B8%E3%82%93%E3%81%8B%E3%81%8D%E3%81%94%E3%81%86%EF%BC%89%E3%81%A8%E3%81%AF"
    }
  },
  {
    "id": "mus-flat-semitone-down",
    "category": "音楽",
    "prompt": "楽譜で音符の左に付く変化記号「フラット（♭）」は、\n元の音の高さをどう変える？",
    "choices": [
      "半音高くする",
      "1音低くする",
      "半音低くする",
      "元の音に戻す"
    ],
    "answer": 2,
    "explanation": "フラット（変記号）は、その音の高さを半音（鍵盤で左隣1つ分）低くする変化記号です。記号の形は中世音楽で低いB音を示した小文字の「b」に由来するとされています。",
    "hint": "記号の形はアルファベットの小文字の「b」に似ており、音の高さをわずかに下げる働きをします。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「変化記号」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%89%E5%8C%96%E8%A8%98%E5%8F%B7#:~:text=%E8%A5%BF%E6%B4%8B%E9%9F%B3%E6%A5%BD%E3%81%AE%E6%A5%BD%E8%AD%9C%E8%A8%98%E8%AD%9C%E3%81%AB%E3%81%82%E3%81%9F%E3%81%A3%E3%81%A6"
    }
  },
  {
    "id": "mus-da-capo-return",
    "category": "音楽",
    "prompt": "楽譜に書かれる演奏記号「D.C.（ダ・カーポ）」が\n指示する演奏の進め方は？",
    "choices": [
      "だんだん弱くする",
      "その場で音を止める",
      "次の小節を飛ばす",
      "曲の最初に戻る"
    ],
    "answer": 3,
    "explanation": "「ダ・カーポ（Da Capo）」はイタリア語で「頭（最初）から」という意味です。楽譜にD.C.が現れたら曲の冒頭に戻り、通常は「Fine（終わり）」と記された箇所まで演奏します。",
    "hint": "イタリア語で「頭から」を意味し、曲の先頭へ立ち返るための反復指示です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「演奏記号」",
      "url": "https://ja.wikipedia.org/wiki/%E6%BC%94%E5%A5%8F%E8%A8%98%E5%8F%B7#:~:text=%E6%BC%94%E5%A5%8F%E8%A8%98%E5%8F%B7%EF%BC%88%E3%81%88%E3%82%93%E3%81%9D%E3%81%86%E3%81%8D%E3%81%94%E3%81%86%EF%BC%89%E3%81%AF"
    }
  },
  {
    "id": "mus-triad-chord",
    "category": "音楽",
    "prompt": "「ド・ミ・ソ」のように、基準となる音に\n3度ずつ重ねた3音の和音を何という？",
    "choices": [
      "四和音",
      "三和音",
      "協和音程",
      "分散和音"
    ],
    "answer": 1,
    "explanation": "根音・第3音・第5音の3つの音で構成される和音を「三和音（トライアド）」と呼びます。長三和音・短三和音・増三和音・減三和音の4種類があり、西洋和声の土台となっています。",
    "hint": "英語では「トライアド（triad）」と呼ばれ、構成する音の数がそのまま日本語名に入っています。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「三和音」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%89%E5%92%8C%E9%9F%B3#:~:text=3%E5%BA%A6%E9%9F%B3%E7%A8%8B%E3%82%92%E7%A9%8D%E3%81%BF%E9%87%8D%E3%81%AD%E3%81%9F%E3%80%81%E6%A0%B9%E9%9F%B3%E3%80%81%E7%AC%AC3%E9%9F%B3%E3%80%81%E7%AC%AC5%E9%9F%B3%E3%81%AE%E4%B8%89%E3%81%A4%E3%81%AE%E9%9F%B3%E3%81%8B%E3%82%89%E3%81%AA%E3%82%8B%E5%92%8C%E9%9F%B3%E3%81%AE%E3%81%93%E3%81%A8%E3%82%92%E8%A8%80%E3%81%86"
    }
  },
  {
    "id": "mus-pentatonic-scale",
    "category": "音楽",
    "prompt": "日本の民謡やスコットランド民謡など世界各地にある、\n1オクターブを5音で構成する音階は？",
    "choices": [
      "五音音階",
      "全音階",
      "半音階",
      "全音音階"
    ],
    "answer": 0,
    "explanation": "五音音階（ペンタトニックスケール）は1オクターブに5つの音を含む音階です。日本の「ヨナ抜き音階」や沖縄の「琉球音階」をはじめ、世界中の伝統音楽やロックのギターソロでも多用されます。",
    "hint": "英語の「ペンタ（5）」に由来する「ペンタトニックスケール」の日本語訳です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「五音音階」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BA%94%E9%9F%B3%E9%9F%B3%E9%9A%8E#:~:text=%E6%97%A5%E6%9C%AC%E3%81%AE%E6%B0%91%E8%AC%A1%E3%82%84%E6%BC%94%E6%AD%8C%E3%81%AB%E3%81%BF%E3%82%89%E3%82%8C%E3%82%8B%E3%83%A8%E3%83%8A%E6%8A%9C%E3%81%8D%E9%9F%B3%E9%9A%8E%E3%80%81%E3%81%8A%E3%82%88%E3%81%B3%E7%90%89%E7%90%83%E9%9F%B3%E9%9A%8E%E3%82%82%E4%BA%94%E9%9F%B3%E9%9F%B3%E9%9A%8E%E3%81%AE%E4%B8%80%E3%81%A4%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-symphony-movements",
    "category": "音楽",
    "prompt": "ハイドンやモーツァルトなどの古典派時代において、\n交響曲の標準的な楽章数はいくつ？",
    "choices": [
      "2楽章",
      "3楽章",
      "4楽章",
      "5楽章"
    ],
    "answer": 2,
    "explanation": "古典派の交響曲は「第1楽章：速いソナタ形式、第2楽章：緩徐楽章、第3楽章：メヌエットまたはスケルツォ、第4楽章：速いフィナーレ」という4楽章構成が標準とされました。",
    "hint": "協奏曲の標準である3楽章に、メヌエットなどの舞曲楽章が1つ加わった構成です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「交響曲」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BA%A4%E9%9F%BF%E6%9B%B2#%E6%AD%B4%E5%8F%B2:~:text=%E7%AC%AC4%E6%A5%BD%E7%AB%A0%20%2D%20%E3%82%BD%E3%83%8A%E3%82%BF%E5%BD%A2%E5%BC%8F%E3%81%BE%E3%81%9F%E3%81%AF%E3%83%AD%E3%83%B3%E3%83%89%E5%BD%A2%E5%BC%8F%20%E4%B8%BB%E8%AA%BF%E3%81%BE%E3%81%9F%E3%81%AF%E5%90%8C%E4%B8%BB%E8%AA%BF"
    }
  },
  {
    "id": "mus-concerto-soloist",
    "category": "音楽",
    "prompt": "ピアノやヴァイオリンなどの独奏楽器と\nオーケストラが協演する形式の楽曲は？",
    "choices": [
      "交響曲",
      "組曲",
      "交響詩",
      "協奏曲"
    ],
    "answer": 3,
    "explanation": "協奏曲（コンチェルト）は、1つまたは少数の独奏楽器とオーケストラが対話や競演を繰り広げる多楽章の楽曲です。独奏者が高度な技巧を披露する「カデンツァ」が設けられることも特徴です。",
    "hint": "イタリア語で「コンチェルト」と呼ばれ、ソリストの超絶技巧が見せ場になる楽曲形式です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「協奏曲」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8D%94%E5%A5%8F%E6%9B%B2#%E6%A6%82%E8%A6%81:~:text=%E3%80%8C%E2%97%8B%E2%97%8B%EF%BC%88%E7%8B%AC%E5%A5%8F%E6%A5%BD%E5%99%A8%E5%90%8D%EF%BC%89%E5%8D%94%E5%A5%8F%E6%9B%B2%E3%80%8D%E3%81%A8%E5%91%BC%E3%81%B6%E5%A0%B4%E5%90%88%E4%BB%A5%E5%A4%96%E3%81%AB"
    }
  },
  {
    "id": "mus-sonata-form",
    "category": "音楽",
    "prompt": "クラシック音楽の「ソナタ形式」を構成する\n3つの主要部分は、提示部・展開部と何？",
    "choices": [
      "序奏部",
      "間奏部",
      "再現部",
      "転調部"
    ],
    "answer": 2,
    "explanation": "ソナタ形式は、主題を示す「提示部」、主題を変容・発展させる「展開部」、再び主題を主調で戻す「再現部」の3部から成り、交響曲やソナタの第1楽章などに広く用いられます。",
    "hint": "提示部で示された第1・第2主題が、展開部を経て主調で戻ってくる終盤のセクションです。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ソナタ形式」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BD%E3%83%8A%E3%82%BF%E5%BD%A2%E5%BC%8F#%E5%8D%94%E5%A5%8F%E3%82%BD%E3%83%8A%E3%82%BF%E5%BD%A2%E5%BC%8F:~:text=%E7%AC%AC2%E4%B8%BB%E9%A1%8C%E3%81%8C%E7%8B%AC%E5%A5%8F%E6%A5%BD%E5%99%A8%E3%81%A8%E3%81%A8%E3%82%82%E3%81%AB,%E6%8F%90%E7%A4%BA%EF%BC%88%E7%AC%AC2%E6%8F%90%E7%A4%BA%E9%83%A8%EF%BC%89%E3%81%95%E3%82%8C%E3%81%9F%E5%BE%8C"
    }
  },
  {
    "id": "mus-opera-italy",
    "category": "音楽",
    "prompt": "歌唱・管弦楽・演劇・美術を融合させた総合芸術\n「オペラ」が16世紀末に誕生した国は？",
    "choices": [
      "フランス",
      "ドイツ",
      "オーストリア",
      "イタリア"
    ],
    "answer": 3,
    "explanation": "オペラは16世紀末、イタリアのフィレンツェで古代ギリシャ悲劇の復興を目指した芸術家集団「カメラータ」の試みから誕生しました。現在も音楽用語や上演言語でイタリア語が中心です。",
    "hint": "フィレンツェで生まれ、ヴェルディやプッチーニなど数々の巨匠を輩出した地中海の国です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「オペラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%9A%E3%83%A9#:~:text=16%E4%B8%96%E7%B4%80%E6%9C%AB%E3%81%AB%E3%82%A4%E3%82%BF%E3%83%AA%E3%82%A2%E3%81%AE%E3%83%AB%E3%83%8D%E3%82%B5%E3%83%B3%E3%82%B9%E9%81%8B%E5%8B%95%E3%81%AE%E4%B8%AD%E3%81%A7%E8%AA%95%E7%94%9F%E3%81%97%E3%81%9F%E3%81%8C"
    }
  },
  {
    "id": "mus-string-quartet",
    "category": "音楽",
    "prompt": "標準的な「弦楽四重奏」の編成に含まれる楽器は、\nヴァイオリン2本・ヴィオラとあと1つは？",
    "choices": [
      "コントラバス",
      "ハープ",
      "チェロ",
      "クラシックギター"
    ],
    "answer": 2,
    "explanation": "弦楽四重奏は第1ヴァイオリン、第2ヴァイオリン、ヴィオラ、チェロの4本で構成されます。ハイドンがその形式を確立し、モーツァルトやベートーヴェンらが数多くの傑作を残しました。",
    "hint": "椅子に座って両脚の間に挟んで弾き、弦楽四重奏の低音域を受け持つ擦弦楽器です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「弦楽四重奏」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BC%A6%E6%A5%BD%E5%9B%9B%E9%87%8D%E5%A5%8F#:~:text=%E4%B8%BB%E3%81%AB2%E6%9C%AC%E3%81%AE%E3%83%B4%E3%82%A1%E3%82%A4%E3%82%AA%E3%83%AA%E3%83%B3%E3%80%811%E6%9C%AC%E3%81%9A%E3%81%A4%E3%81%AE%E3%83%B4%E3%82%A3%E3%82%AA%E3%83%A9%E3%80%81%E3%83%81%E3%82%A7%E3%83%AD%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E6%A7%8B%E6%88%90%E3%81%95%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-jazz-new-orleans",
    "category": "音楽",
    "prompt": "19世紀末から20世紀初頭にかけて、\n「ジャズ」が誕生したアメリカの都市は？",
    "choices": [
      "ニューヨーク",
      "シカゴ",
      "メンフィス",
      "ニューオーリンズ"
    ],
    "answer": 3,
    "explanation": "ジャズはアメリカ南部ルイジアナ州の港湾都市ニューオーリンズで、アフリカ系音楽のリズムやブルース、ラグタイム、ヨーロッパの吹奏楽などが融合して誕生しました。",
    "hint": "ルイジアナ州のミシシッピ川河口に位置し、ルイ・アームストロングの出身地としても有名です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ジャズ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A3%E3%82%BA#:~:text=19%E4%B8%96%E7%B4%80%E6%9C%AB%E3%81%8B%E3%82%8920%E4%B8%96%E7%B4%80%E5%88%9D%E9%A0%AD,%E3%81%AB%E5%BD%A2%E6%88%90%E3%81%95%E3%82%8C%E3%81%9F%E9%9F%B3%E6%A5%BD%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "mus-blues-american-south",
    "category": "音楽",
    "prompt": "19世紀後半にアメリカ南部、特にミシシッピ・デルタ\n地域のアフリカ系社会から生まれた音楽ジャンルは？",
    "choices": [
      "タンゴ",
      "ブルース",
      "レゲエ",
      "ボサノヴァ"
    ],
    "answer": 1,
    "explanation": "ブルースは19世紀後半のアメリカ南部で、労働歌や黒人霊歌などを背景に誕生しました。12小節のコード進行や独特のブルー・ノートを特徴とし、ロックやジャズの源流となりました。",
    "hint": "英語で「憂鬱」を意味する言葉に由来し、B.B.キングらが代表する12小節形式の音楽です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ブルース」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%96%E3%83%AB%E3%83%BC%E3%82%B9#%E6%AD%B4%E5%8F%B2:~:text=19%E4%B8%96%E7%B4%80%E5%BE%8C%E5%8D%8A%E3%81%94%E3%82%8D%E3%81%AB%E7%B1%B3%E5%9B%BD%E6%B7%B1%E5%8D%97%E9%83%A8,%E7%99%BA%E5%B1%95%E3%81%97%E3%81%9F%E3%82%82%E3%81%AE%E3%81%A8%E8%A8%80%E3%82%8F%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "mus-bossa-nova-brazil",
    "category": "音楽",
    "prompt": "『イパネマの娘』などで知られ、1950年代末に\nブラジルのリオデジャネイロで誕生した音楽は？",
    "choices": [
      "ボサノヴァ",
      "サルサ",
      "フラメンコ",
      "シャンソン"
    ],
    "answer": 0,
    "explanation": "ボサノヴァはポルトガル語で「新しい傾向（新しい波）」を意味し、サンバのリズムとモダンジャズの和声を融合させて誕生しました。アントニオ・カルロス・ジョビンらが代表的存在です。",
    "hint": "ポルトガル語で「新しい感覚・新しい波」を意味し、ささやくような歌声とギターが魅力です。",
    "art": "music",
    "reference": {
      "title": "Wikipedia「ボサノヴァ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9C%E3%82%B5%E3%83%8E%E3%83%B4%E3%82%A1#:~:text=%E3%82%AF%E3%83%A9%E3%82%B7%E3%83%83%E3%82%AF%E3%82%AE%E3%82%BF%E3%83%BC%E3%82%84%E6%89%93%E6%A5%BD%E5%99%A8%E3%81%AB%E3%82%88%E3%82%8A%E5%A5%8F%E3%81%A7%E3%82%89%E3%82%8C%E3%82%8B%E3%82%B5%E3%83%B3%E3%83%90%E3%81%AB%E5%9F%BA%E3%81%A5%E3%81%84%E3%81%9F%E8%BB%BD%E5%BF%AB%E3%81%AA%E3%83%AA%E3%82%BA%E3%83%A0%E3%82%92%E4%BC%B4%E5%A5%8F%E3%81%A8%E3%81%97%E3%81%A6"
    }
  },
  {
    "id": "his-jomon-pottery",
    "category": "歴史",
    "prompt": "縄文時代の土器が「縄文土器」と\n名付けられた直接の由来は？",
    "choices": [
      "縄で吊るして保管したため",
      "縄を編む道具として使ったため",
      "縄を転がして表面に模様を付けたため",
      "縄を混ぜた粘土で焼いたため"
    ],
    "answer": 2,
    "explanation": "表面に縄を転がして付けた縄目文様が特徴で、1877年に大森貝塚を発掘したモースが英語で「縄目文様の土器」と表現したことに由来します。",
    "hint": "土器の表面を観察した外国人研究者が、装飾の模様に注目して名付けました。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「縄文土器」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B8%84%E6%96%87%E5%9C%9F%E5%99%A8#%E7%B8%84%E6%96%87%E5%9C%9F%E5%99%A8%E3%81%AE%E7%99%BA%E8%A6%8B%E3%81%A8%E5%AE%9A%E7%BE%A9:~:text=%E7%B8%84%E6%96%87%E5%9C%9F%E5%99%A8%E3%81%AF%E5%A4%A7%E6%A3%AE%E8%B2%9D%E5%A1%9A%E3%82%92%E7%99%BA%E6%8E%98%E3%81%97%E3%81%9F%E3%83%A2%E3%83%BC%E3%82%B9%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E8%A6%8B%E5%87%BA%E3%81%95%E3%82%8C"
    }
  },
  {
    "id": "his-sannai-maruyama",
    "category": "歴史",
    "prompt": "青森県にあり、大型掘立柱建物跡で知られる\n縄文時代の大規模集落遺跡は？",
    "choices": [
      "三内丸山遺跡",
      "登呂遺跡",
      "吉野ヶ里遺跡",
      "岩宿遺跡"
    ],
    "answer": 0,
    "explanation": "三内丸山遺跡は縄文時代前期から中期にかけて約1,500年間続いた大規模集落跡で、2021年に世界文化遺産に登録されました。",
    "hint": "青森市に位置し、6本柱の巨大なやぐら状建物が復元されていることで有名です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「三内丸山遺跡」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%89%E5%86%85%E4%B8%B8%E5%B1%B1%E9%81%BA%E8%B7%A1#:~:text=%E7%B8%84%E6%96%87%E6%99%82%E4%BB%A3%E5%89%8D%E6%9C%9F%E4%B8%AD%E9%A0%83%E3%81%8B%E3%82%89%E4%B8%AD%E6%9C%9F%E6%9C%AB%E8%91%89"
    }
  },
  {
    "id": "his-yoshinogari",
    "category": "歴史",
    "prompt": "佐賀県にあり、物見やぐらや濠を備えた\n弥生時代の大規模な環濠集落遺跡は？",
    "choices": [
      "大森貝塚",
      "加曽利貝塚",
      "板付遺跡",
      "吉野ヶ里遺跡"
    ],
    "answer": 3,
    "explanation": "吉野ヶ里遺跡は弥生時代を通して営まれた国内最大級の環濠集落跡で、甕棺墓や青銅器なども多数出土しています。",
    "hint": "九州の佐賀県にあり、現在は広大な歴史公園として整備されています。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「吉野ヶ里遺跡」",
      "url": "https://ja.wikipedia.org/wiki/%E5%90%89%E9%87%8E%E3%83%B6%E9%87%8C%E9%81%BA%E8%B7%A1#%E6%9C%AC%E6%A0%BC%E7%9A%84%E3%81%AA%E7%99%BA%E6%8E%98:~:text=%E3%81%93%E3%81%AE%E5%89%8D%E6%97%A5%E3%81%AE2%E6%9C%8822%E6%97%A5%E3%81%8C%E3%80%8C%E5%90%89%E9%87%8E%E3%83%B6%E9%87%8C%E9%81%BA%E8%B7%A1%E3%81%A7%E5%A4%A7%E8%A6%8F%E6%A8%A1%E3%81%AA%E7%92%B0%E6%BF%A0%E9%9B%86%E8%90%BD%E3%81%8C%E7%99%BA%E8%A6%8B%E3%81%95%E3%82%8C%E3%81%9F%E6%97%A5%E3%80%8D%E3%81%A8%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "his-gold-seal",
    "category": "歴史",
    "prompt": "「漢委奴国王」と刻まれた国宝の金印が\n江戸時代に発見された福岡県の島は？",
    "choices": [
      "対馬",
      "志賀島",
      "壱岐島",
      "能古島"
    ],
    "answer": 1,
    "explanation": "1784年に現在の福岡市東区にある志賀島で発見された金印は、西暦57年に後漢の光武帝が奴国王へ授けた印とされています。",
    "hint": "博多湾の北側に位置し、現在は海の中道と陸続きになっている島です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「漢委奴国王印」",
      "url": "https://ja.wikipedia.org/wiki/%E6%BC%A2%E5%A7%94%E5%A5%B4%E5%9B%BD%E7%8E%8B%E5%8D%B0#%E5%BB%A3%E9%99%B5%E7%8E%8B%E7%92%BD%E3%81%A8%E3%81%AE%E5%AF%BE%E5%BF%9C:~:text=%E8%A5%BF%E5%B6%8B%E5%AE%9A%E7%94%9F%E3%81%AF%E5%BB%A3%E9%99%B5%E7%8E%8B%E7%92%BD%E9%87%91%E5%8D%B0%E3%81%AF%E7%AE%B1%E5%BD%AB%E3%82%8A%E3%81%A7%E6%BC%A2%E5%A7%94%E5%A5%B4%E5%9B%BD%E7%8E%8B%E5%8D%B0%E3%81%AF%E8%96%AC%E7%A0%94%E5%BD%AB%E3%82%8A%E3%81%A7%E3%81%82%E3%82%8B%E3%81%93%E3%81%A8"
    }
  },
  {
    "id": "his-himiko-gishi",
    "category": "歴史",
    "prompt": "3世紀の邪馬台国と女王・卑弥呼について\n詳しく記した中国の歴史書の一部は？",
    "choices": [
      "漢書地理志",
      "後漢書東夷伝",
      "魏志倭人伝",
      "宋書倭国伝"
    ],
    "answer": 2,
    "explanation": "魏志倭人伝は陳寿が編纂した『三国志』魏書東夷伝倭人条の通称で、卑弥呼の統治や魏への朝貢など3世紀の日本列島を伝えています。",
    "hint": "『三国志』のうち、曹操らが建てた王朝の歴史をまとめた部分に含まれます。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「魏志倭人伝」",
      "url": "https://ja.wikipedia.org/wiki/%E9%AD%8F%E5%BF%97%E5%80%AD%E4%BA%BA%E4%BC%9D#:~:text=%E4%B8%AD%E5%9B%BD%E3%81%AE%E6%AD%B4%E5%8F%B2%E6%9B%B8%E3%80%8E%E4%B8%89%E5%9B%BD%E5%BF%97%E3%80%8F%E7%AC%AC30%E5%B7%BB%E3%80%8C%E9%AD%8F%E6%9B%B8%E3%80%8D%E3%80%8C%E7%83%8F%E4%B8%B8%E9%AE%AE%E5%8D%91%E6%9D%B1%E5%A4%B7%E4%BC%9D%E3%80%8D%E3%80%8C%E5%80%AD%E4%BA%BA%E3%80%8D%E6%9D%A1%E3%81%AE%E7%95%A5%E7%A7%B0"
    }
  },
  {
    "id": "his-daisen-kofun",
    "category": "歴史",
    "prompt": "大阪府堺市にあり、墳丘長約486mを誇る\n日本最大の前方後円墳は？",
    "choices": [
      "大仙陵古墳",
      "箸墓古墳",
      "石舞台古墳",
      "高松塚古墳"
    ],
    "answer": 0,
    "explanation": "大仙陵古墳は仁徳天皇陵に治定される日本最大の前方後円墳で、2019年に「百舌鳥・古市古墳群」の構成資産として世界遺産になりました。",
    "hint": "鍵穴のような形を三重の濠が囲んでおり、仁徳天皇陵古墳とも呼ばれます。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「大仙陵古墳」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%A7%E4%BB%99%E9%99%B5%E5%8F%A4%E5%A2%B3#%E4%B8%96%E7%95%8C%E9%81%BA%E7%94%A3%E7%99%BB%E9%8C%B2%E3%81%B8%E3%81%AE%E7%B5%8C%E7%B7%AF:~:text=%E6%97%A5%E6%9C%AC%E3%81%8C%E6%8E%A8%E8%96%A6%E3%81%99%E3%82%8B%E5%A4%A7%E9%98%AA%E5%BA%9C%E5%A0%BA%E5%B8%82,%E3%81%A8%E3%81%97%E3%81%A6%E7%99%BB%E9%8C%B2%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%82%92%E6%B1%BA%E5%AE%9A%E3%81%97%E3%81%9F"
    }
  },
  {
    "id": "his-horyuji-wood",
    "category": "歴史",
    "prompt": "現存する世界最古の木造建築群を含み、\n聖徳太子ゆかりの奈良県の寺院は？",
    "choices": [
      "東大寺",
      "法隆寺",
      "薬師寺",
      "興福寺"
    ],
    "answer": 1,
    "explanation": "奈良県斑鳩町の法隆寺西院伽藍は7世紀末〜8世紀初頭の再建とされ、現存する世界最古の木造建築群として1993年に世界遺産に登録されました。",
    "hint": "五重塔や金堂、夢殿で知られ、正岡子規の「柿くへば鐘が鳴るなり」の句にも詠まれました。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「法隆寺」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B3%95%E9%9A%86%E5%AF%BA#%E8%A5%BF%E9%99%A2%E4%BC%BD%E8%97%8D:~:text=%E5%BB%BB%E5%BB%8A%E3%81%AF%E8%81%96%E5%BE%B3%E5%A4%AA%E5%AD%90%E5%9C%A8%E4%B8%96%E6%99%82%E3%81%AE%E3%82%82%E3%81%AE%E3%81%A7%E3%81%AF%E3%81%AA%E3%81%8F7%E4%B8%96%E7%B4%80%E5%BE%8C%E5%8D%8A%E9%A0%83%E3%81%AE%E5%86%8D%E5%BB%BA%E3%81%A7%E3%81%AF%E3%81%82%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "his-seventeen-article-constitution",
    "category": "歴史",
    "prompt": "「和を以て貴しと為す」で始まり、\n聖徳太子が制定したと伝えられる法は？",
    "choices": [
      "大宝律令",
      "養老律令",
      "飛鳥浄御原令",
      "十七条憲法"
    ],
    "answer": 3,
    "explanation": "604年に制定されたと『日本書紀』に記される十七条憲法は、現代の憲法とは異なり、役人たちの道徳的な心構えを示した規範です。",
    "hint": "冠位十二階と同じ時期に作られ、条文の数がそのまま名前に入っています。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「十七条憲法」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8D%81%E4%B8%83%E6%9D%A1%E6%86%B2%E6%B3%95#:~:text=%E6%8E%A8%E5%8F%A4%E5%A4%A9%E7%9A%8712%E5%B9%B44%E6%9C%883%E6%97%A5,%E3%81%8B%E3%82%89%E3%81%AA%E3%82%8B%E6%97%A5%E6%9C%AC%E6%9C%80%E5%88%9D%E3%81%AE%E6%88%90%E6%96%87%E6%B3%95%E3%80%82"
    }
  },
  {
    "id": "his-isshi-incident",
    "category": "歴史",
    "prompt": "645年に中大兄皇子と中臣鎌足が\n蘇我入鹿を倒し、大化の改新の端緒となった政変は？",
    "choices": [
      "壬申の乱",
      "白村江の戦い",
      "乙巳の変",
      "長屋王の変"
    ],
    "answer": 2,
    "explanation": "乙巳の変は645年の干支に由来する名称で、飛鳥板蓋宮での蘇我入鹿暗殺をきっかけに蘇我本宗家が滅び、新政権による改革が始まりました。",
    "hint": "645年の干支（きのとみ）から名付けられたクーデターです。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「乙巳の変」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B9%99%E5%B7%B3%E3%81%AE%E5%A4%89#:~:text=%E9%A3%9B%E9%B3%A5%E6%99%82%E4%BB%A3645%E5%B9%B4,%E3%82%92%E6%BB%85%E3%81%BC%E3%81%97%E3%81%9F%E6%94%BF%E5%A4%89%E3%80%82"
    }
  },
  {
    "id": "his-wado-kaichin",
    "category": "歴史",
    "prompt": "708年に武蔵国での銅の献上を機に鋳造され、\n広く流通した日本の古い銅銭は？",
    "choices": [
      "和同開珎",
      "永楽通宝",
      "寛永通宝",
      "慶長小判"
    ],
    "answer": 0,
    "explanation": "和同開珎は708年（和銅元年）に発行された皇朝十二銭の最初の貨幣で、都の建設費の支払いや市場での取引に使われました。",
    "hint": "元号の「和銅」にちなみ、中央に四角い穴が開いた円形の銅銭です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「和同開珎」",
      "url": "https://ja.wikipedia.org/wiki/%E5%92%8C%E5%90%8C%E9%96%8B%E7%8F%8E#:~:text=708%E5%B9%B46%E6%9C%883%E6%97%A5%EF%BC%88%E5%92%8C%E9%8A%85%E5%85%83%E5%B9%B45%E6%9C%8811%E6%97%A5%EF%BC%89"
    }
  },
  {
    "id": "his-kojiki-oldest",
    "category": "歴史",
    "prompt": "712年に太安万侶が編纂した、\n現存する日本最古の歴史書は？",
    "choices": [
      "日本書紀",
      "風土記",
      "万葉集",
      "古事記"
    ],
    "answer": 3,
    "explanation": "古事記は天武天皇の命で稗田阿礼が記憶した帝紀・旧辞を太安万侶が筆録した全3巻の書で、日本神話から推古天皇までを収めています。",
    "hint": "『日本書紀』より8年早く完成し、ヤマタノオロチや因幡の白兎の神話が載っています。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「古事記」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8F%A4%E4%BA%8B%E8%A8%98#%E6%88%90%E7%AB%8B:~:text=%E5%A4%A9%E6%AD%A6%E5%A4%A9%E7%9A%87%E3%81%AE%E5%91%BD%E3%81%A7%E7%A8%97%E7%94%B0%E9%98%BF%E7%A4%BC%E3%81%8C,%E5%85%88%E4%BB%A3%E6%97%A7%E8%BE%9E%E3%80%8F%E3%82%92%E5%A4%AA%E5%AE%89%E4%B8%87%E4%BE%B6%E3%81%8C%E6%9B%B8%E3%81%8D%E8%A8%98%E3%81%97"
    }
  },
  {
    "id": "his-shosoin",
    "category": "歴史",
    "prompt": "奈良の東大寺にあり、聖武天皇ゆかりの\n宝物を納める校倉造の倉庫は？",
    "choices": [
      "金堂",
      "正倉院",
      "夢殿",
      "南大門"
    ],
    "answer": 1,
    "explanation": "正倉院には聖武天皇の遺愛品や東大寺の法要具、シルクロードを通じてもたらされた琵琶やガラス器など数千点の宝物が伝えられています。",
    "hint": "断面が三角形の木材を井桁に組んだ高床式の宝物庫で、毎年秋に展示会が開かれます。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「正倉院」",
      "url": "https://ja.wikipedia.org/wiki/%E6%AD%A3%E5%80%89%E9%99%A2#:~:text=%E8%81%96%E6%AD%A6%E5%A4%A9%E7%9A%87%E3%83%BB%E5%85%89%E6%98%8E%E7%9A%87%E5%90%8E%E3%82%86%E3%81%8B%E3%82%8A%E3%81%AE%E5%93%81%E3%82%92%E3%81%AF%E3%81%98%E3%82%81%E3%81%A8%E3%81%99%E3%82%8B"
    }
  },
  {
    "id": "his-ganjin",
    "category": "歴史",
    "prompt": "5度の渡航失敗と失明を乗り越えて来日し、\n唐招提寺を開いた唐の僧は？",
    "choices": [
      "鑑真",
      "行基",
      "最澄",
      "空海"
    ],
    "answer": 0,
    "explanation": "鑑真は753年に6度目の挑戦で日本へ到着し、東大寺に戒壇を設けて正式な仏教の戒律を伝えたのち、奈良に唐招提寺を創建しました。",
    "hint": "目を閉じた穏やかな表情の乾漆像が国宝として唐招提寺に伝えられています。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「鑑真」",
      "url": "https://ja.wikipedia.org/wiki/%E9%91%91%E7%9C%9F#%E6%97%A5%E6%9C%AC%E3%81%A7%E3%81%AE%E6%88%92%E5%BE%8B%E3%81%AE%E7%A2%BA%E7%AB%8B:~:text=%E5%A4%A9%E5%B9%B3%E5%AE%9D%E5%AD%973%E5%B9%B4%EF%BC%88759%EF%BC%89%E3%80%81%E6%96%B0%E7%94%B0%E9%83%A8%E8%A6%AA%E7%8E%8B%E3%81%AE%E6%97%A7%E9%82%B8%E5%AE%85%E8%B7%A1%E3%81%8C%E4%B8%8E%E3%81%88%E3%82%89%E3%82%8C%E5%94%90%E6%8B%9B%E6%8F%90%E5%AF%BA%E3%82%92%E5%89%B5%E5%BB%BA%E3%81%97"
    }
  },
  {
    "id": "his-heian-kyo",
    "category": "歴史",
    "prompt": "794年に長岡京から平安京へ遷都し、\n平安時代の幕を開けた天皇は？",
    "choices": [
      "天武天皇",
      "聖武天皇",
      "桓武天皇",
      "白河天皇"
    ],
    "answer": 2,
    "explanation": "桓武天皇は平城京の仏教勢力の影響を避けるため長岡京を経て794年に平安京へ遷都し、以降千年以上続く京都の都の礎を築きました。",
    "hint": "坂上田村麻呂を征夷大将軍に任じて東北地方の経営も進めた天皇です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「平安京」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B9%B3%E5%AE%89%E4%BA%AC#%E6%AD%B4%E5%8F%B2:~:text=%E6%A1%93%E6%AD%A6%E5%A4%A9%E7%9A%87%E3%81%AF%E5%BB%B6%E6%9A%A63%E5%B9%B4%EF%BC%88784%E5%B9%B4%EF%BC%89%E3%81%AB%E5%B9%B3%E5%9F%8E%E4%BA%AC%E3%81%8B%E3%82%89%E9%95%B7%E5%B2%A1%E4%BA%AC%E3%82%92%E9%80%A0%E5%96%B6%E3%81%97%E3%81%A6%E9%81%B7%E9%83%BD%E3%81%97%E3%81%9F%E3%81%8C"
    }
  },
  {
    "id": "his-sugawara-michizane",
    "category": "歴史",
    "prompt": "894年に唐の衰退を理由として\n遣唐使の派遣停止を建議した政治家は？",
    "choices": [
      "藤原道長",
      "紀貫之",
      "小野妹子",
      "菅原道真"
    ],
    "answer": 3,
    "explanation": "遣唐大使に任じられた菅原道真は唐の政情不安と航海の危険を理由に派遣停止を上奏し、これがきっかけで日本独自の国風文化が花開きました。",
    "hint": "のちに大宰府へ左遷され、現在は「学問の神様」として天満宮に祀られています。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「菅原道真」",
      "url": "https://ja.wikipedia.org/wiki/%E8%8F%85%E5%8E%9F%E9%81%93%E7%9C%9F#%E5%AE%87%E5%A4%9A%E5%A4%A9%E7%9A%87%E3%81%AE%E8%BF%91%E8%87%A3%E3%81%A8%E3%81%AA%E3%82%8A%E6%80%A5%E9%80%9F%E3%81%AB%E6%98%87%E9%80%B2:~:text=%E5%AF%9B%E5%B9%B36%E5%B9%B4%EF%BC%88894%E5%B9%B4%EF%BC%898%E6%9C%88%E3%81%AB%E4%BB%81%E6%98%8E%E6%9C%9D%E4%BB%A5%E6%9D%A5%E7%B4%8460%E5%B9%B4%E3%81%B6%E3%82%8A%E3%81%AB%E9%81%A3%E5%94%90%E4%BD%BF%E3%82%92%E6%B4%BE%E9%81%A3%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%81%AB%E3%81%AA%E3%82%8A"
    }
  },
  {
    "id": "his-genji-monogatari",
    "category": "歴史",
    "prompt": "平安時代中期に全54帖から成る長編\n『源氏物語』を書いた女流作家は？",
    "choices": [
      "清少納言",
      "紫式部",
      "和泉式部",
      "小野小町"
    ],
    "answer": 1,
    "explanation": "紫式部は一条天皇の中宮・彰子に仕えながら『源氏物語』を執筆し、光源氏を中心とする宮廷貴族の栄華と心の機微を繊細に描きました。",
    "hint": "『枕草子』を書いた清少納言と同じ時代に活躍し、旧二千円札にも描かれました。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「源氏物語」",
      "url": "https://ja.wikipedia.org/wiki/%E6%BA%90%E6%B0%8F%E7%89%A9%E8%AA%9E#:~:text=%E8%B2%B4%E6%97%8F%E9%9A%8E%E7%B4%9A%E3%81%AE%E5%85%A8%E7%9B%9B%E6%9C%9F%E3%81%A0%E3%81%A3%E3%81%9F%E5%B9%B3%E5%AE%89%E4%B8%AD%E6%9C%9F%E3%81%AB%E7%94%9F%E3%81%8D"
    }
  },
  {
    "id": "his-byodoin-coin",
    "category": "歴史",
    "prompt": "10円硬貨の表に描かれている、\n藤原頼通が宇治に建てた阿弥陀堂は？",
    "choices": [
      "中尊寺金色堂",
      "慈照寺銀閣",
      "平等院鳳凰堂",
      "三十三間堂"
    ],
    "answer": 2,
    "explanation": "平等院鳳凰堂は1053年に藤原頼通が極楽浄土を再現して建立した建物で、翼を広げた鳥のような外観と屋根の鳳凰像からその名があります。",
    "hint": "京都府宇治市にあり、池に映る優美な姿が硬貨のデザインになっています。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「平等院」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B9%B3%E7%AD%89%E9%99%A2#%E5%89%B5%E5%BB%BA:~:text=%E8%A5%BF%E6%96%B9%E6%A5%B5%E6%A5%BD%E6%B5%84%E5%9C%9F%E3%82%92%E3%81%93%E3%81%AE%E4%B8%96%E3%81%AB%E5%87%BA%E7%8F%BE%E3%81%95%E3%81%9B%E3%81%9F%E3%81%8B%E3%81%AE%E3%82%88%E3%81%86%E3%81%AA%E9%98%BF%E5%BC%A5%E9%99%80%E5%A0%82%EF%BC%88%E7%8F%BE%E3%83%BB%E9%B3%B3%E5%87%B0%E5%A0%82%EF%BC%89%E3%81%8C%E5%BB%BA%E7%AB%8B%E3%81%95%E3%82%8C"
    }
  },
  {
    "id": "his-dannoura-1185",
    "category": "歴史",
    "prompt": "1185年に関門海峡で源義経率いる源氏が\n平氏を滅ぼした海戦は？",
    "choices": [
      "壇ノ浦の戦い",
      "一の谷の戦い",
      "屋島の戦い",
      "富士川の戦い"
    ],
    "answer": 0,
    "explanation": "壇ノ浦の戦いで平氏は追い詰められて安徳天皇や一門が入水し、約20年続いた平氏政権が滅亡して武家政権成立への道が開かれました。",
    "hint": "現在の山口県下関市沖の海峡で行われた、源平合戦最後の戦いです。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「壇ノ浦の戦い」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A3%87%E3%83%8E%E6%B5%A6%E3%81%AE%E6%88%A6%E3%81%84#%E8%83%8C%E6%99%AF:~:text=%E6%BA%90%E7%BE%A9%E4%BB%B2%E3%81%AB%E6%94%BB%E3%82%81%E3%82%89%E3%82%8C%E3%81%9F%E5%B9%B3%E6%B0%8F%E3%81%AF%E5%AE%89%E5%BE%B3%E5%A4%A9%E7%9A%87%E3%81%A8%E4%B8%89%E7%A8%AE%E3%81%AE%E7%A5%9E%E5%99%A8%E3%82%92%E5%A5%89%E3%81%98%E3%81%A6%E9%83%BD%E3%82%92%E8%90%BD%E3%81%A1%E3%82%8B%E3%81%8C%EF%BC%88%E5%B9%B3%E5%AE%B6%E9%83%BD%E8%90%BD%EF%BC%89"
    }
  },
  {
    "id": "his-minamoto-yoritomo",
    "category": "歴史",
    "prompt": "1192年に征夷大将軍に任じられ、\n鎌倉に武家政権を確立した武将は？",
    "choices": [
      "平清盛",
      "源義経",
      "北条時政",
      "源頼朝"
    ],
    "answer": 3,
    "explanation": "源頼朝は平氏を滅ぼしたのち全国に守護・地頭を置いて支配権を固め、1192年に征夷大将軍となって約150年続く鎌倉幕府の礎を築きました。",
    "hint": "妻は「尼将軍」と呼ばれた北条政子で、義経の兄にあたります。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「源頼朝」",
      "url": "https://ja.wikipedia.org/wiki/%E6%BA%90%E9%A0%BC%E6%9C%9D#:~:text=%E5%BE%8C%E3%81%AB%E9%8E%8C%E5%80%89%E5%B9%95%E5%BA%9C%E3%81%A8%E5%91%BC%E3%81%B0%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "his-goseibai-shikimoku",
    "category": "歴史",
    "prompt": "1232年に日本初の武家法典『御成敗式目』を\n制定した鎌倉幕府の3代執権は？",
    "choices": [
      "北条義時",
      "北条泰時",
      "北条時頼",
      "北条時宗"
    ],
    "answer": 1,
    "explanation": "北条泰時は武士社会の慣習と道理に基づき全51か条の『御成敗式目（貞永式目）』を定め、公正な裁判基準を御家人たちに示しました。",
    "hint": "承久の乱で幕府軍を率いて勝利したのち、3代執権として合議制を整えた人物です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「御成敗式目」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BE%A1%E6%88%90%E6%95%97%E5%BC%8F%E7%9B%AE#:~:text=%E9%8E%8C%E5%80%89%E5%B9%95%E5%BA%9C%E5%9F%B7%E6%A8%A9%E3%81%AE%E5%8C%97%E6%9D%A1%E7%BE%A9%E6%99%82%E3%81%8C%E6%9C%9D%E5%BB%B7%E3%82%92%E6%AD%A6%E5%8A%9B%E3%81%A7%E5%80%92%E3%81%97"
    }
  },
  {
    "id": "his-mongol-invasions",
    "category": "歴史",
    "prompt": "鎌倉時代後期の1274年と1281年に\n元軍が九州北部へ襲来した出来事は？",
    "choices": [
      "承久の乱",
      "元寇",
      "刀伊の入寇",
      "文禄の役"
    ],
    "answer": 1,
    "explanation": "フビライ・ハン率いる元と高麗の連合軍が2度にわたり襲来した元寇では、防衛戦の恩賞不足が御家人の不満を招き幕府衰退の一因となりました。",
    "hint": "1度目を「文永の役」、2度目を「弘安の役」といい、博多湾には石築地が築かれました。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「元寇」",
      "url": "https://ja.wikipedia.org/wiki/%E5%85%83%E5%AF%87#:~:text=%E6%97%A5%E6%9C%AC%E3%81%AE%E9%8E%8C%E5%80%89%E6%99%82%E4%BB%A3%E4%B8%AD%E6%9C%9F%E3%81%AE1274%E5%B9%B4%E3%83%BB1281%E5%B9%B4%E3%81%AB"
    }
  },
  {
    "id": "his-kenmu-restoration",
    "category": "歴史",
    "prompt": "鎌倉幕府の滅亡後、天皇親政を目指して\n「建武の新政」を始めた天皇は？",
    "choices": [
      "後鳥羽上皇",
      "後白河天皇",
      "後三条天皇",
      "後醍醐天皇"
    ],
    "answer": 3,
    "explanation": "後醍醐天皇は1333年の鎌倉幕府滅亡後に天皇中心の政治を再興しましたが、武士の不満が高まり約2年半で崩壊して南北朝時代へ移りました。",
    "hint": "のちに奈良の吉野へ逃れて南朝を開いた天皇です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「建武の新政」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BB%BA%E6%AD%A6%E3%81%AE%E6%96%B0%E6%94%BF#:~:text=%E5%85%83%E5%BC%98%E3%81%AE%E4%B9%B1%E3%81%A7%E9%8E%8C%E5%80%89%E5%B9%95%E5%BA%9C%E3%82%92%E6%89%93%E5%80%92%E3%81%97%E3%81%9F%E5%BE%8C%E9%86%8D%E9%86%90%E5%A4%A9%E7%9A%87%E3%81%8C"
    }
  },
  {
    "id": "his-kinkakuji-yoshimitsu",
    "category": "歴史",
    "prompt": "南北朝の合一を果たし、京都の北山に\n金閣を建てた室町幕府3代将軍は？",
    "choices": [
      "足利義満",
      "足利尊氏",
      "足利義政",
      "足利義昭"
    ],
    "answer": 0,
    "explanation": "足利義満は1392年に南北朝を合一し、明との勘合貿易で財を成して北山山荘（現在の鹿苑寺金閣）を造営するなど室町幕府の全盛期を築きました。",
    "hint": "一休さんの頓智話にも将軍様として登場する人物です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「鹿苑寺」",
      "url": "https://ja.wikipedia.org/wiki/%E9%B9%BF%E8%8B%91%E5%AF%BA#:~:text=%E5%AF%BA%E5%90%8D%E3%81%AF%E9%96%8B%E5%9F%BA%E3%81%AE%E5%AE%A4%E7%94%BA%E5%B9%95%E5%BA%9C%E7%AC%AC3%E4%BB%A3%E5%B0%86%E8%BB%8D%E8%B6%B3%E5%88%A9%E7%BE%A9%E6%BA%80%E3%81%AE%E6%B3%95%E5%8F%B7%E3%80%8C%E9%B9%BF%E8%8B%91%E9%99%A2%E6%AE%BF%E3%80%8D%E3%81%AB%E3%81%A1%E3%81%AA%E3%82%93%E3%81%A7%E3%81%A4%E3%81%91%E3%82%89%E3%82%8C%E3%81%9F"
    }
  },
  {
    "id": "his-onin-war",
    "category": "歴史",
    "prompt": "1467年に京都を戦場として始まり、\n戦国時代の幕開けとなった約11年の大乱は？",
    "choices": [
      "観応の擾乱",
      "嘉吉の乱",
      "応仁の乱",
      "享徳の乱"
    ],
    "answer": 2,
    "explanation": "応仁の乱は8代将軍・足利義政の後継争いなどに細川勝元と山名宗全の対立が絡んで起き、京都が荒廃して幕府の権威が大きく失墜しました。",
    "hint": "「ひとの世むなし（1467）」の語呂合わせで覚えられる室町時代の大乱です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「応仁の乱」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BF%9C%E4%BB%81%E3%81%AE%E4%B9%B1#%E5%A4%A7%E4%B9%B1%E5%89%8D%E5%A4%9C:~:text=%E5%B9%95%E5%BA%9C%E4%B8%AD%E6%9E%A2%E3%81%8B%E3%82%89%E6%8E%92%E9%99%A4%E3%81%95%E3%82%8C%E3%81%9F%E6%A0%BC%E5%A5%BD%E3%81%A8%E3%81%AA%E3%81%A3%E3%81%9F%E7%B4%B0%E5%B7%9D%E5%8B%9D%E5%85%83%E3%81%AF%E5%BE%A1%E9%9C%8A%E5%90%88%E6%88%A6%E3%81%AE%E5%BE%8C%E3%82%82%E6%B2%A1%E8%90%BD%E3%81%9B%E3%81%9A"
    }
  },
  {
    "id": "his-tanegashima-gun",
    "category": "歴史",
    "prompt": "1543年にポルトガル人によって\n日本へ鉄砲が伝えられたとされる島は？",
    "choices": [
      "屋久島",
      "種子島",
      "五島列島",
      "奄美大島"
    ],
    "answer": 1,
    "explanation": "1543年にポルトガル人が乗った船が現在の鹿児島県種子島に漂着し、島主が火縄銃を買い入れて国産化を進めたことで全国へ広まりました。",
    "hint": "現在は日本の宇宙センターがあることでも有名な鹿児島県の島です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「鉄砲伝来」",
      "url": "https://ja.wikipedia.org/wiki/%E9%89%84%E7%A0%B2%E4%BC%9D%E6%9D%A5#:~:text=%E7%8B%AD%E7%BE%A9%E3%81%AB%E3%81%AF%E6%97%A5%E6%9C%AC%E3%81%AE%E7%A8%AE%E5%AD%90%E5%B3%B6%EF%BC%88%E5%BD%93%E6%99%82%E5%A4%A7%E9%9A%85%E5%9B%BD%E3%80%81%E7%8F%BE%E9%B9%BF%E5%85%90%E5%B3%B6%E7%9C%8C%EF%BC%89%E3%81%AB%E4%BC%9D%E6%9D%A5%E3%81%97%E3%81%9F%E3%81%93%E3%81%A8%E3%82%92%E6%8C%87%E3%81%99%E3%80%82"
    }
  },
  {
    "id": "his-francis-xavier",
    "category": "歴史",
    "prompt": "1549年に鹿児島へ上陸し、日本に初めて\nキリスト教を伝えたイエズス会の宣教師は？",
    "choices": [
      "ルイス・フロイス",
      "アレッサンドロ・ヴァリニャーノ",
      "マテオ・リッチ",
      "フランシスコ・ザビエル"
    ],
    "answer": 3,
    "explanation": "フランシスコ・ザビエルは日本人ヤジロウの案内で1549年に鹿児島へ来日し、平戸や山口、京都などで約2年間にわたり布教を行いました。",
    "hint": "「以後よく（1549）広まるキリスト教」で知られ、肖像画の髪型も印象的なスペイン出身者です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「フランシスコ・ザビエル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%83%A9%E3%83%B3%E3%82%B7%E3%82%B9%E3%82%B3%E3%83%BB%E3%82%B6%E3%83%93%E3%82%A8%E3%83%AB#%E6%97%A5%E6%9C%AC%E3%81%B8:~:text=%E3%82%B4%E3%82%A2%E3%81%A7%E6%B4%97%E7%A4%BC%E3%82%92%E5%8F%97%E3%81%91%E3%81%9F%E3%81%B0%E3%81%8B%E3%82%8A%E3%81%AE%E3%83%A4%E3%82%B8%E3%83%AD%E3%82%A6%E3%82%893%E4%BA%BA%E3%81%AE%E6%97%A5%E6%9C%AC%E4%BA%BA%E3%81%A8%E3%81%A8%E3%82%82%E3%81%AB%E3%82%B8%E3%83%A3%E3%83%B3%E3%82%AF%E8%88%B9%E3%81%A7%E3%82%B4%E3%82%A2%E3%82%92%E5%87%BA%E7%99%BA"
    }
  },
  {
    "id": "his-okehazama-1560",
    "category": "歴史",
    "prompt": "1560年に織田信長が今川義元の本陣を\n急襲して討ち取った戦いは？",
    "choices": [
      "姉川の戦い",
      "三方ヶ原の戦い",
      "桶狭間の戦い",
      "厳島の戦い"
    ],
    "answer": 2,
    "explanation": "桶狭間の戦いで尾張の織田信長は大軍を率いて上洛を目指した駿河の今川義元を破り、一躍戦国時代の有力大名として注目されました。",
    "hint": "現在の愛知県名古屋市緑区・豊明市周辺で行われた逆転勝利の合戦です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「桶狭間の戦い」",
      "url": "https://ja.wikipedia.org/wiki/%E6%A1%B6%E7%8B%AD%E9%96%93%E3%81%AE%E6%88%A6%E3%81%84#:~:text=%E6%B0%B8%E7%A6%843%E5%B9%B45%E6%9C%8819%E6%97%A5,%E7%B9%94%E7%94%B0%E4%BF%A1%E9%95%B7%E8%BB%8D%E3%81%A8%E4%BB%8A%E5%B7%9D%E7%BE%A9%E5%85%83%E8%BB%8D%E3%81%AE%E5%90%88%E6%88%A6"
    }
  },
  {
    "id": "his-nagashino-1575",
    "category": "歴史",
    "prompt": "1575年に織田信長・徳川家康連合軍が\n多数の鉄砲を用いて武田勝頼を破った戦いは？",
    "choices": [
      "長篠の戦い",
      "小牧・長久手の戦い",
      "手取川の戦い",
      "賤ヶ岳の戦い"
    ],
    "answer": 0,
    "explanation": "長篠の戦い（設楽原の戦い）では、織田・徳川連合軍が馬防柵を幾重にも築いて鉄砲を組織的に運用し、武田軍に大打撃を与えました。",
    "hint": "現在の愛知県新城市付近で行われ、馬防柵と鉄砲隊の運用で知られます。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「長篠の戦い」",
      "url": "https://ja.wikipedia.org/wiki/%E9%95%B7%E7%AF%A0%E3%81%AE%E6%88%A6%E3%81%84#:~:text=1%E4%B8%875%E5%8D%83%E4%BA%BA%E3%81%AE%E6%AD%A6%E7%94%B0%E5%8B%9D%E9%A0%BC%E3%81%AE%E8%BB%8D%E5%8B%A2%E3%81%8C%E6%88%A6%E3%81%A3%E3%81%9F%E5%90%88%E6%88%A6%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "his-honnoji-1582",
    "category": "歴史",
    "prompt": "1582年に家臣の明智光秀が京都で\n織田信長を急襲した事件は？",
    "choices": [
      "山崎の戦い",
      "本能寺の変",
      "清洲会議",
      "小谷城の戦い"
    ],
    "answer": 1,
    "explanation": "本能寺の変で天下統一を目前にしていた織田信長は自害に追い込まれましたが、中国大返しで駆けつけた羽柴秀吉が直後に光秀を破りました。",
    "hint": "「敵は〇〇にあり」という後世に広まった名言で知られる京都の寺院の名が付いています。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「本能寺の変」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9C%AC%E8%83%BD%E5%AF%BA%E3%81%AE%E5%A4%89#:~:text=%E3%81%8C%E8%AC%80%E5%8F%8D%E3%82%92%E8%B5%B7%E3%81%93%E3%81%97%E3%81%A6%E4%BA%AC%E9%83%BD%E6%9C%AC%E8%83%BD%E5%AF%BA%E3%81%AB%E6%BB%9E%E5%9C%A8%E3%81%99%E3%82%8B%E4%B8%BB%E5%90%9B%E3%83%BB%E7%B9%94%E7%94%B0%E4%BF%A1%E9%95%B7%E3%82%92%E8%A5%B2%E6%92%83%E3%81%97%E3%81%9F%E4%BA%8B%E4%BB%B6%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "his-taiko-kenchi",
    "category": "歴史",
    "prompt": "豊臣秀吉が全国の田畑の面積や収穫量を\n統一基準で測量した政策は？",
    "choices": [
      "楽市・楽座",
      "撰銭令",
      "惣無事令",
      "太閤検地"
    ],
    "answer": 3,
    "explanation": "太閤検地では全国統一の枡と竿で土地の石高を調べ、実際に耕作する農民を検地帳に登録することで荘園制を解体し石高制を確立しました。",
    "hint": "関白を譲った後の秀吉の敬称と、土地を調べる言葉が組み合わさった名称です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「太閤検地」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%AA%E9%96%A4%E6%A4%9C%E5%9C%B0#:~:text=%E7%A7%9F%E7%A8%8E%E8%B3%A6%E8%AA%B2%E3%81%AE%E5%9F%BA%E7%A4%8E%E6%9D%A1%E4%BB%B6%E3%82%92%E6%98%8E%E7%A2%BA,%E3%81%AE%E6%B8%AC%E9%87%8F%E5%8F%8A%E3%81%B3%E5%8F%8E%E7%A9%AB%E9%87%8F%E8%AA%BF%E6%9F%BB%EF%BC%89%E3%80%82"
    }
  },
  {
    "id": "his-sword-hunt",
    "category": "歴史",
    "prompt": "1588年に豊臣秀吉が農民から武器を取り上げ、\n兵農分離を進めた法令は？",
    "choices": [
      "刀狩",
      "バテレン追放令",
      "人掃令",
      "一国一城令"
    ],
    "answer": 0,
    "explanation": "刀狩令では方広寺の大仏造営の釘やかすがいにする名目で農民から刀や槍を没収し、一揆の防止と武士・農民の身分分離を推し進めました。",
    "hint": "農民が持っていた特定の武器の名前と「狩り」を合わせた言葉です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「刀狩」",
      "url": "https://ja.wikipedia.org/wiki/%E5%88%80%E7%8B%A9#:~:text=%E5%A4%A9%E4%B8%8B%E3%82%92%E7%B5%B1%E4%B8%80%E3%81%97%E3%81%A4%E3%81%A4%E3%81%82%E3%81%A3%E3%81%9F%E8%B1%8A%E8%87%A3%E7%A7%80%E5%90%89,%E3%81%8C%E7%89%B9%E3%81%AB%E7%9F%A5%E3%82%89%E3%82%8C%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "his-sen-no-rikyu",
    "category": "歴史",
    "prompt": "織田信長と豊臣秀吉に仕え、\n「わび茶」を大成した安土桃山時代の茶人は？",
    "choices": [
      "狩野永徳",
      "古田織部",
      "千利休",
      "小堀遠州"
    ],
    "answer": 2,
    "explanation": "堺の商家出身の千利休は、質素な草庵の茶室や黒楽茶碗を用いて精神性を重んじるわび茶を完成させ、表千家・裏千家などの祖となりました。",
    "hint": "のちに秀吉の怒りを買って切腹を命じられた、茶道三千家の祖です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「千利休」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8D%83%E5%88%A9%E4%BC%91#:~:text=%E8%B1%8A%E8%87%A3%E7%A7%80%E5%90%89%E3%81%8C%E6%97%A7%E4%B8%BB%E3%83%BB%E7%B9%94%E7%94%B0%E4%BF%A1%E9%95%B7%E3%81%8B%E3%82%89%E7%B6%99%E6%89%BF%E3%81%97%E3%81%9F%E3%80%8C%E5%BE%A1%E8%8C%B6%E6%B9%AF%E5%BE%A1%E6%94%BF%E9%81%93%E3%80%8D%E3%81%AE%E4%B8%AD%E3%81%A7"
    }
  },
  {
    "id": "his-sekigahara-1600",
    "category": "歴史",
    "prompt": "1600年に徳川家康率いる東軍と\n石田三成らの西軍が激突した合戦は？",
    "choices": [
      "大坂冬の陣",
      "大坂夏の陣",
      "山崎の戦い",
      "関ヶ原の戦い"
    ],
    "answer": 3,
    "explanation": "関ヶ原の戦いは小早川秀秋の寝返りなどもあってわずか1日で東軍の勝利に終わり、徳川家康が天下の覇権を握って江戸幕府開府へつながりました。",
    "hint": "現在の岐阜県西部に位置する盆地で行われた「天下分け目の戦い」です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「関ヶ原の戦い」",
      "url": "https://ja.wikipedia.org/wiki/%E9%96%A2%E3%83%B6%E5%8E%9F%E3%81%AE%E6%88%A6%E3%81%84#%E6%A6%82%E8%A6%81:~:text=%E5%BE%B3%E5%B7%9D%E5%AE%B6%E5%BA%B7%E3%82%92%E7%B7%8F%E5%A4%A7%E5%B0%86%E3%81%A8%E3%81%97%E7%A6%8F%E5%B3%B6%E6%AD%A3%E5%89%87%E3%83%BB%E9%BB%92%E7%94%B0%E9%95%B7%E6%94%BF%E3%82%89%E3%82%92%E4%B8%AD%E5%BF%83%E3%81%AB%E6%A7%8B%E6%88%90%E3%81%95%E3%82%8C%E3%81%9F%E6%9D%B1%E8%BB%8D%E3%81%A8"
    }
  },
  {
    "id": "his-himeji-castle",
    "category": "歴史",
    "prompt": "白漆喰の優美な姿から「白鷺城」とも呼ばれ、\n日本初の世界遺産に登録された城は？",
    "choices": [
      "松本城",
      "姫路城",
      "彦根城",
      "犬山城"
    ],
    "answer": 1,
    "explanation": "兵庫県姫路市にある姫路城は池田輝政により大規模改修され、江戸初期の天守群が戦火を免れて現存するため1993年に世界遺産に登録されました。",
    "hint": "兵庫県にある国宝の現存天守で、真っ白な外壁が羽を広げた鳥に例えられます。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「姫路城」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A7%AB%E8%B7%AF%E5%9F%8E#%E5%B9%B3%E6%88%90%E6%99%82%E4%BB%A3:~:text=%E6%B3%95%E9%9A%86%E5%AF%BA%E5%9C%B0%E5%9F%9F%E3%81%AE%E4%BB%8F%E6%95%99%E5%BB%BA%E9%80%A0%E7%89%A9%E3%81%A8%E3%81%A8%E3%82%82%E3%81%AB%E6%97%A5%E6%9C%AC%E5%88%9D%E3%81%AE%E4%B8%96%E7%95%8C%E9%81%BA%E7%94%A3%EF%BC%88%E6%96%87%E5%8C%96%E9%81%BA%E7%94%A3%EF%BC%89%E3%81%AB%E7%99%BB%E9%8C%B2%E3%81%95%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "his-tensho-embassy",
    "category": "歴史",
    "prompt": "1582年に九州のキリシタン大名らが\nローマ教皇のもとへ送った少年使節は？",
    "choices": [
      "天正遣欧少年使節",
      "慶長遣欧使節",
      "岩倉使節団",
      "万延元年遣米使節"
    ],
    "answer": 0,
    "explanation": "伊東マンショら4人の少年は宣教師ヴァリニャーノの勧めで渡欧し、教皇グレゴリウス13世に謁見したのち、活版印刷機などを日本へ持ち帰りました。",
    "hint": "織田信長や豊臣秀吉が活躍した時代の元号が頭についています。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「天正遣欧少年使節」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%A9%E6%AD%A3%E9%81%A3%E6%AC%A7%E5%B0%91%E5%B9%B4%E4%BD%BF%E7%AF%80#:~:text=%E5%A4%A9%E6%AD%A3%E9%81%A3%E6%AC%A7%E5%B0%91%E5%B9%B4%E4%BD%BF%E7%AF%80%EF%BC%88%E3%81%A6%E3%82%93%E3%81%97%E3%82%87%E3%81%86%E3%81%91%E3%82%93%E3%81%8A%E3%81%86%E3%81%97%E3%82%87%E3%81%86%E3%81%AD%E3%82%93%E3%81%97%E3%81%9B%E3%81%A4%EF%BC%89%EF%BC%88%E5%88%A5%E5%90%8D%3A%E5%A4%A9%E6%AD%A3%E9%81%A3%E6%AC%A7%E4%BD%BF%E7%AF%80%EF%BC%89%E3%81%AF"
    }
  },
  {
    "id": "his-kawanakajima",
    "category": "歴史",
    "prompt": "戦国時代に甲斐の武田信玄と川中島で\n5度にわたり対決した越後の武将は？",
    "choices": [
      "北条氏康",
      "毛利元就",
      "上杉謙信",
      "伊達政宗"
    ],
    "answer": 2,
    "explanation": "上杉謙信と武田信玄は1553年から1564年にかけて北信濃の川中島で5回にわたり対峙し、特に第4次合戦は激しい白兵戦として語り継がれています。",
    "hint": "「越後の龍」と称され、塩不足に苦しむ敵地へ塩を送った逸話でも有名です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「川中島の戦い」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B7%9D%E4%B8%AD%E5%B3%B6%E3%81%AE%E6%88%A6%E3%81%84#:~:text=%E3%81%95%E3%82%89%E3%81%AB%E5%8C%97%E4%BF%A1%E6%BF%83%E3%81%AB%E4%BE%B5%E6%94%BB%E3%81%97%E3%81%9F%E7%94%B2%E6%96%90%E5%9B%BD%EF%BC%88%E7%8F%BE%E5%9C%A8%E3%81%AE%E5%B1%B1%E6%A2%A8%E7%9C%8C%EF%BC%89%E3%81%AE%E6%88%A6%E5%9B%BD%E5%A4%A7%E5%90%8D%E3%81%A7%E3%81%82%E3%82%8B%E6%AD%A6%E7%94%B0%E4%BF%A1%E7%8E%84%EF%BC%88%E6%AD%A6%E7%94%B0%E6%99%B4%E4%BF%A1%EF%BC%89%E3%81%A8"
    }
  },
  {
    "id": "his-sankin-kotai",
    "category": "歴史",
    "prompt": "1635年に武家諸法度を改定し、大名の\n参勤交代を制度化した江戸幕府3代将軍は？",
    "choices": [
      "徳川秀忠",
      "徳川家光",
      "徳川綱吉",
      "徳川吉宗"
    ],
    "answer": 1,
    "explanation": "徳川家光は外様大名から参勤交代を義務づけて妻子を江戸に住まわせ、大名の移動費や滞在費を増やすことで反乱の余力を削ぎました。",
    "hint": "「生まれながらの将軍」と語り、鎖国の完成も進めた3代将軍です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「参勤交代」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8F%82%E5%8B%A4%E4%BA%A4%E4%BB%A3#%E5%88%B6%E5%BA%A6%E5%89%8D:~:text=%E5%AF%9B%E6%B0%B812%E5%B9%B4%EF%BC%881635%E5%B9%B4%EF%BC%89%E4%B8%89%E4%BB%A3%E5%B0%86%E8%BB%8D%E5%BE%B3%E5%B7%9D%E5%AE%B6%E5%85%89%E3%81%AE%E6%99%82%E4%BB%A3%E3%81%AB%E3%80%8E%E6%AD%A6%E5%AE%B6%E8%AB%B8%E6%B3%95%E5%BA%A6%E3%80%8F%E3%81%8C%E6%94%B9%E5%AE%9A%E3%81%95%E3%82%8C%EF%BC%88%E5%AF%9B%E6%B0%B8%E4%BB%A4%EF%BC%89"
    }
  },
  {
    "id": "his-dejima-nagasaki",
    "category": "歴史",
    "prompt": "江戸時代の鎖国下、オランダ商館が置かれ\n西洋との貿易窓口となった長崎の人工島は？",
    "choices": [
      "出島",
      "端島",
      "平戸島",
      "厳島"
    ],
    "answer": 0,
    "explanation": "1636年に築かれた扇形の人工島・出島には1641年に平戸からオランダ商館が移され、幕末の開国までヨーロッパとの唯一の貿易拠点となりました。",
    "hint": "長崎湾に突き出すように造られた扇形の島で、蘭学が伝わる玄関口でした。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「出島」",
      "url": "https://ja.wikipedia.org/wiki/%E5%87%BA%E5%B3%B6#:~:text=1636%E5%B9%B4%E3%81%8B%E3%82%891639%E5%B9%B4%E3%81%BE%E3%81%A7%E3%81%AF%E5%AF%BE%E3%83%9D%E3%83%AB%E3%83%88%E3%82%AC%E3%83%AB%E8%B2%BF%E6%98%93"
    }
  },
  {
    "id": "his-kaitai-shinsho",
    "category": "歴史",
    "prompt": "1774年に杉田玄白や前野良沢らがオランダ語の\n解剖書を翻訳して刊行した書物は？",
    "choices": [
      "養生訓",
      "蘭学事始",
      "日本山海名物図会",
      "解体新書"
    ],
    "answer": 3,
    "explanation": "『解体新書』はドイツ人医師クルムスの解剖書のオランダ語版『ターヘル・アナトミア』を苦心して翻訳したもので、日本の蘭学発展の契機となりました。",
    "hint": "江戸の小塚原で腑分けを見学した経験が翻訳のきっかけになった人体の医学書です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「解体新書」",
      "url": "https://ja.wikipedia.org/wiki/%E8%A7%A3%E4%BD%93%E6%96%B0%E6%9B%B8#%E7%B5%8C%E7%B7%AF:~:text=%E3%81%99%E3%81%A7%E3%81%AB%E8%A7%A3%E5%89%96%E5%AD%A6%E6%9B%B8%E3%82%BF%E3%83%BC%E3%83%98%E3%83%AB%E3%83%BB%E3%82%A2%E3%83%8A%E3%83%88%E3%83%9F%E3%82%A2,%E3%82%92%E5%85%A5%E6%89%8B%E3%81%97%E3%81%A6%E3%81%84%E3%81%9F%E6%9D%89%E7%94%B0%E7%8E%84%E7%99%BD%E3%81%AF"
    }
  },
  {
    "id": "his-ino-tadataka",
    "category": "歴史",
    "prompt": "50代半ばから全国を歩いて測量し、\n『大日本沿海輿地全図』の基礎を築いた人物は？",
    "choices": [
      "間宮林蔵",
      "平賀源内",
      "伊能忠敬",
      "二宮尊徳"
    ],
    "answer": 2,
    "explanation": "隠居後に天文学と測量術を学んだ伊能忠敬は1800年から17年間で全国を測量し、没後の1821年に弟子たちの手で精緻な日本地図が完成しました。",
    "hint": "一歩の歩幅を一定に保ちながら日本中の海岸線を歩き続けた測量家です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「伊能忠敬」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BC%8A%E8%83%BD%E5%BF%A0%E6%95%AC#%E6%AD%BB%E5%BE%8C:~:text=%E6%96%87%E6%94%BF4%E5%B9%B4%EF%BC%881821%E5%B9%B4%EF%BC%89%E3%80%81%E3%80%8E%E5%A4%A7%E6%97%A5%E6%9C%AC%E6%B2%BF%E6%B5%B7%E8%BC%BF%E5%9C%B0%E5%85%A8%E5%9B%B3%E3%80%8F%E3%81%A8%E5%90%8D%E3%81%A5%E3%81%91%E3%82%89%E3%82%8C%E3%81%9F%E5%9C%B0%E5%9B%B3%E3%81%AF%E3%82%88%E3%81%86%E3%82%84%E3%81%8F%E5%AE%8C%E6%88%90%E3%81%97%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "his-katsushika-hokusai",
    "category": "歴史",
    "prompt": "「神奈川沖浪裏」を含む連作『富嶽三十六景』で\n知られる江戸時代後期の浮世絵師は？",
    "choices": [
      "喜多川歌麿",
      "東洲斎写楽",
      "歌川広重",
      "葛飾北斎"
    ],
    "answer": 3,
    "explanation": "葛飾北斎は90年の生涯で3万点以上の作品を残し、大胆な構図と鮮やかな青（ベロ藍）を用いた『富嶽三十六景』は欧州の印象派にも大きな影響を与えました。",
    "hint": "「画狂老人卍」など生涯に30回以上も雅号を変えたことで有名な絵師です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「葛飾北斎」",
      "url": "https://ja.wikipedia.org/wiki/%E8%91%9B%E9%A3%BE%E5%8C%97%E6%96%8E#:~:text=%E6%B1%9F%E6%88%B8%E6%99%82%E4%BB%A3%E5%BE%8C%E6%9C%9F%E3%81%AE%E6%B5%AE%E4%B8%96%E7%B5%B5%E5%B8%AB%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "his-tokaido-53",
    "category": "歴史",
    "prompt": "江戸の日本橋と京都の三条大橋を\n53の宿場町で結んだ五街道の1つは？",
    "choices": [
      "中山道",
      "東海道",
      "甲州街道",
      "日光街道"
    ],
    "answer": 1,
    "explanation": "東海道は太平洋沿いを通る五街道で最も交通量が多く、歌川広重の浮世絵『東海道五十三次』や十返舎一九の滑稽本の舞台にもなりました。",
    "hint": "現在の新幹線や高速道路の名前にも受け継がれている太平洋沿いの大動脈です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「東海道」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9D%B1%E6%B5%B7%E9%81%93#%E4%BA%94%E8%A1%97%E9%81%93%E3%81%A8%E3%81%97%E3%81%A6%E3%81%AE%E6%9D%B1%E6%B5%B7%E9%81%93%E3%81%AE%E8%AA%95%E7%94%9F:~:text=%E6%97%A5%E6%9C%AC%E6%A9%8B%EF%BC%88%E6%B1%9F%E6%88%B8%EF%BC%89%E3%81%8B%E3%82%89%E4%B8%89%E6%9D%A1%E5%A4%A7%E6%A9%8B%EF%BC%88%E4%BA%AC%E9%83%BD%EF%BC%89%E3%81%AB%E8%87%B3%E3%82%8B%E5%AE%BF%E9%A7%85%E3%81%AF"
    }
  },
  {
    "id": "his-perry-uraga",
    "category": "歴史",
    "prompt": "1853年に4隻の黒船を率いて浦賀沖へ来航し、\n江戸幕府に開国を迫ったアメリカ軍人は？",
    "choices": [
      "タウンゼント・ハリス",
      "アダム・ラクスマン",
      "マシュー・ペリー",
      "アーネスト・サトウ"
    ],
    "answer": 2,
    "explanation": "アメリカ東インド艦隊司令長官マシュー・ペリーは蒸気船を含む4隻で浦賀に現れて大統領の国書を渡し、翌年の再来航で日米和親条約を締結しました。",
    "hint": "「泰平の眠りを覚ます上喜撰…」の狂歌に詠まれた黒船艦隊の司令官です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「マシュー・ペリー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%82%B7%E3%83%A5%E3%83%BC%E3%83%BB%E3%83%9A%E3%83%AA%E3%83%BC#%E3%83%9A%E3%83%AA%E3%83%BC%E8%89%A6%E9%9A%8A:~:text=%E5%98%89%E6%B0%B86%E5%B9%B46%E6%9C%883%E6%97%A5,%E3%82%A4%E3%83%B3%E3%83%89%E8%89%A6%E9%9A%8A%E3%81%AE4%E9%9A%BB%E3%81%AE%E8%BB%8D%E8%89%A6%E3%80%82"
    }
  },
  {
    "id": "his-treaty-kanagawa",
    "category": "歴史",
    "prompt": "1854年の日米和親条約で、江戸幕府が\nアメリカに開港を約束した2つの港は？",
    "choices": [
      "下田と箱館",
      "横浜と神戸",
      "長崎と新潟",
      "浦賀と堺"
    ],
    "answer": 0,
    "explanation": "日米和親条約ではアメリカ船への薪水・食料供給のため伊豆の下田と蝦夷地の箱館が開港され、200年以上続いた鎖国体制が終わりを迎えました。",
    "hint": "現在の静岡県南部の港と、北海道南部の港の組み合わせです。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「日米和親条約」",
      "url": "https://ja.wikipedia.org/wiki/%E6%97%A5%E7%B1%B3%E5%92%8C%E8%A6%AA%E6%9D%A1%E7%B4%84#:~:text=%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E3%81%AB%E5%AF%BE%E3%81%97%E4%B8%8B%E7%94%B0%E3%81%A8%E7%AE%B1%E9%A4%A8%EF%BC%88%E7%8F%BE%E5%9C%A8%E3%81%AE%E5%87%BD%E9%A4%A8%EF%BC%89%E3%81%AE2%E6%B8%AF%E3%82%92%E9%96%8B%E6%B8%AF%E3%81%97%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "his-satcho-alliance",
    "category": "歴史",
    "prompt": "1866年に京都で西郷隆盛らと木戸孝允が\n坂本龍馬らの仲介で結んだ軍事同盟は？",
    "choices": [
      "薩土盟約",
      "奥羽越列藩同盟",
      "公武合体",
      "薩長同盟"
    ],
    "answer": 3,
    "explanation": "かつて京都で戦った薩摩の西郷隆盛・小松帯刀らと長州の木戸孝允が坂本龍馬らの仲介で手を結び、倒幕運動が急速に進展しました。",
    "hint": "手を組んだ九州と中国地方の2つの有力藩の頭文字を並べた名称です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「薩長同盟」",
      "url": "https://ja.wikipedia.org/wiki/%E8%96%A9%E9%95%B7%E5%90%8C%E7%9B%9F#%E9%96%A2%E9%80%A3:~:text=%E8%96%A9%E6%91%A9%E8%97%A9%E3%83%BB%E8%A5%BF%E9%83%B7%E9%9A%86%E7%9B%9B%E3%82%89%E3%81%A8%E5%9C%9F%E4%BD%90%E8%97%A9,%E5%B0%8F%E6%9D%BE%E5%B8%AF%E5%88%80%E5%AF%93%E5%B1%85%E3%81%A7%E7%B7%A0%E7%B5%90%E3%81%95%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "his-taisei-hokan",
    "category": "歴史",
    "prompt": "1867年に京都の二条城で政権を朝廷へ返上する\n「大政奉還」を行った江戸幕府最後の将軍は？",
    "choices": [
      "徳川家定",
      "徳川家茂",
      "徳川慶喜",
      "徳川家斉"
    ],
    "answer": 2,
    "explanation": "第15代将軍・徳川慶喜は土佐藩の建白を受け入れて1867年10月に大政奉還を行い、約260年続いた江戸幕府の統治に終止符を打ちました。",
    "hint": "水戸徳川家の出身で、明治以降は公爵となり写真や自転車を趣味にした人物です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「大政奉還」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%A7%E6%94%BF%E5%A5%89%E9%82%84#:~:text=%E3%81%AB%E6%97%A5%E6%9C%AC%E3%83%BB%E4%BA%AC%E9%83%BD%E3%81%AE%E4%BA%8C%E6%9D%A1%E5%9F%8E%E3%81%A7%E6%B1%9F%E6%88%B8%E5%B9%95%E5%BA%9C%E7%AC%AC15%E4%BB%A3%E5%B0%86%E8%BB%8D%E3%83%BB%E5%BE%B3%E5%B7%9D%E6%85%B6%E5%96%9C%E3%81%8C%E6%94%BF%E6%A8%A9%E8%BF%94%E4%B8%8A%E3%82%92%E6%98%8E%E6%B2%BB%E5%A4%A9%E7%9A%87%E3%81%B8%E5%A5%8F%E4%B8%8A%E3%81%97"
    }
  },
  {
    "id": "his-boshin-war",
    "category": "歴史",
    "prompt": "1868年の鳥羽・伏見の戦いから翌年の箱館戦争まで、\n新政府軍と旧幕府軍が戦った内戦は？",
    "choices": [
      "戊辰戦争",
      "西南戦争",
      "禁門の変",
      "長州征討"
    ],
    "answer": 0,
    "explanation": "戊辰戦争は開戦した1868年の干支（つちのえたつ）に由来し、江戸無血開城や会津戦争を経て1869年の五稜郭降伏で終結しました。",
    "hint": "1868年の干支の漢字2文字がそのまま名前になっています。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「戊辰戦争」",
      "url": "https://ja.wikipedia.org/wiki/%E6%88%8A%E8%BE%B0%E6%88%A6%E4%BA%89#:~:text=%E7%8E%8B%E6%94%BF%E5%BE%A9%E5%8F%A4%E3%82%92%E7%B5%8C%E3%81%A6%E6%96%B0%E6%94%BF%E5%BA%9C%E3%82%92%E6%A8%B9%E7%AB%8B%E3%81%97%E3%81%9F%E8%96%A9%E6%91%A9%E8%97%A9%E3%83%BB%E9%95%B7%E5%B7%9E%E8%97%A9%E3%83%BB%E5%9C%9F%E4%BD%90%E8%97%A9%E7%AD%89%E3%82%92%E4%B8%AD%E6%A0%B8%E3%81%A8%E3%81%99%E3%82%8B%E6%96%B0%E6%94%BF%E5%BA%9C%E8%BB%8D%E3%81%A8"
    }
  },
  {
    "id": "his-goryokaku",
    "category": "歴史",
    "prompt": "北海道函館市にあり、戊辰戦争最後の戦場となった\n星形の西洋式城郭は？",
    "choices": [
      "松前城",
      "五稜郭",
      "鶴ヶ城",
      "仙台城"
    ],
    "answer": 1,
    "explanation": "五稜郭は蘭学者・武田斐三郎がヨーロッパの築城術を取り入れて設計した星形要塞で、榎本武揚や土方歳三ら旧幕府軍が最後の抵抗を行いました。",
    "hint": "上空から見ると5つの角が突き出した星の形をしていることから名付けられました。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「五稜郭」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BA%94%E7%A8%9C%E9%83%AD#%E6%A6%82%E8%A6%81:~:text=%E7%AE%B1%E9%A4%A8%E6%88%A6%E4%BA%89%E3%81%A7%E6%A6%8E%E6%9C%AC%E6%AD%A6%E6%8F%9A%E7%8E%87%E3%81%84%E3%82%8B%E6%97%A7%E5%B9%95%E5%BA%9C%E8%BB%8D%E3%81%AB%E5%8D%A0%E9%A0%98%E3%81%95%E3%82%8C"
    }
  },
  {
    "id": "his-terakoya",
    "category": "歴史",
    "prompt": "江戸時代に庶民の子どもたちが\n「読み・書き・そろばん」を学んだ教育施設は？",
    "choices": [
      "藩校",
      "私塾",
      "昌平坂学問所",
      "寺子屋"
    ],
    "answer": 3,
    "explanation": "寺子屋は町人や農民の子弟を対象に僧侶や浪人らが実用的な基礎学力を教えた施設で、幕末の日本の高い識字率と近代化の土台を支えました。",
    "hint": "中世に寺院で子どもを預かって教育した風習に由来する名前です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「寺子屋」",
      "url": "https://ja.wikipedia.org/wiki/%E5%AF%BA%E5%AD%90%E5%B1%8B#:~:text=%E6%89%8B%E7%BF%92%E5%B8%AB%E5%8C%A0%E3%81%8C%E5%BA%B6%E6%B0%91%E5%B1%A4,%E3%81%AE%E6%95%99%E8%82%B2%E6%96%BD%E8%A8%AD%E3%81%AE%E7%B7%8F%E7%A7%B0%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "his-shimabara-rebellion",
    "category": "歴史",
    "prompt": "1637年に天草四郎を総大将として九州で起き、\n鎖国完成の契機となった大規模な一揆は？",
    "choices": [
      "島原の乱",
      "大塩平八郎の乱",
      "慶安の変",
      "加賀一向一揆"
    ],
    "answer": 0,
    "explanation": "島原の乱は重い年貢とキリシタン弾圧に反発した農民らが原城に籠城して戦った一揆で、鎮圧後に幕府はポルトガル船の来航を禁止しました。",
    "hint": "現在の長崎県南部の半島と熊本県の島々が舞台となった反乱です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「島原の乱」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B3%B6%E5%8E%9F%E3%81%AE%E4%B9%B1#%E5%B3%B6%E5%8E%9F%E3%81%AE%E4%B8%80%E6%8F%86:~:text=%E3%82%AD%E3%83%AA%E3%82%B7%E3%82%BF%E3%83%B3%E3%81%AE%E9%96%93%E3%81%A7%E3%82%AB%E3%83%AA%E3%82%B9%E3%83%9E%E7%9A%84%E3%81%AA%E4%BA%BA%E6%B0%97%E3%82%92%E5%BE%97%E3%81%A6%E3%81%84%E3%81%9F%E5%BD%93%E6%99%8216%E6%AD%B3%E3%81%AE%E9%9D%92%E5%B9%B4%E5%A4%A9%E8%8D%89%E5%9B%9B%E9%83%8E"
    }
  },
  {
    "id": "his-haihan-chiken",
    "category": "歴史",
    "prompt": "1871年に明治政府が旧藩主を東京へ移住させ、\n全国を中央政府の直接統治へ切り替えた改革は？",
    "choices": [
      "版籍奉還",
      "地租改正",
      "廃藩置県",
      "秩禄処分"
    ],
    "answer": 2,
    "explanation": "廃藩置県では全国の藩をすべて廃止して旧藩主を東京へ移住させ、中央政府が任命する府知事・県令を配置して本格的な中央集権体制を確立しました。",
    "hint": "2年前の版籍奉還に続いて行われた、藩をなくして県を置く四字熟語の改革です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「廃藩置県」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BB%83%E8%97%A9%E7%BD%AE%E7%9C%8C#:~:text=%E6%98%8E%E6%B2%BB%E6%94%BF%E5%BA%9C%E3%81%8C%E5%BE%93%E6%9D%A5%E3%81%AE%E8%97%A9%E3%82%92%E5%BB%83%E6%AD%A2%E3%81%97%E3%81%A6%E5%9C%B0%E6%96%B9%E7%B5%B1%E6%B2%BB%E3%82%92%E4%B8%AD%E5%A4%AE%E7%AE%A1%E4%B8%8B%E3%81%AE%E5%BA%9C%E5%8F%88%E3%81%AF%E7%9C%8C%E3%81%AB%E4%B8%80%E5%85%83%E5%8C%96%E3%81%97%E3%81%9F%E8%A1%8C%E6%94%BF%E6%94%B9%E9%9D%A9%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "his-first-railway-japan",
    "category": "歴史",
    "prompt": "1872年10月に日本で初めて開業した鉄道が\n結んだ2つの駅は？",
    "choices": [
      "東京〜上野",
      "新橋〜横浜",
      "大阪〜神戸",
      "京都〜大津"
    ],
    "answer": 1,
    "explanation": "1872年10月14日にイギリスの技術支援で新橋〜横浜間（約29km）が開業し、蒸気機関車が約53分で結びました。この日は現在「鉄道の日」です。",
    "hint": "東京の港区側と神奈川県の開港地を結んだ、文明開化の象徴的路線です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「日本の鉄道開業」",
      "url": "https://ja.wikipedia.org/wiki/%E6%97%A5%E6%9C%AC%E3%81%AE%E9%89%84%E9%81%93%E9%96%8B%E6%A5%AD#:~:text=1872%E5%B9%B410%E6%9C%8814%E6%97%A5,%E9%89%84%E9%81%93%E5%BB%BA%E8%A8%AD%E3%81%A8%E9%96%8B%E6%A5%AD%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E8%A8%98%E3%81%99%E3%80%82"
    }
  },
  {
    "id": "his-tomioka-silk-mill",
    "category": "歴史",
    "prompt": "1872年に明治政府が生糸生産の近代化のため\n群馬県に設立した官営模範工場は？",
    "choices": [
      "富岡製糸場",
      "八幡製鉄所",
      "長崎造船所",
      "足尾銅山"
    ],
    "answer": 0,
    "explanation": "富岡製糸場はフランス人技術者ブリュナの指導で建設された器械製糸工場で、全国から集まった工女が最新技術を学び各地へ広めました。",
    "hint": "木骨レンガ造りの繰糸所が現存し、2014年に世界文化遺産に登録された群馬県の施設です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「富岡製糸場」",
      "url": "https://ja.wikipedia.org/wiki/%E5%AF%8C%E5%B2%A1%E8%A3%BD%E7%B3%B8%E5%A0%B4#%E6%A6%82%E8%A6%81:~:text=%E5%AF%8C%E5%B2%A1%E8%A3%BD%E7%B3%B8%E5%A0%B4%E3%81%AF1872%E5%B9%B4%EF%BC%88%E6%98%8E%E6%B2%BB5%E5%B9%B4%EF%BC%89%E3%81%AB%E3%83%95%E3%83%A9%E3%83%B3%E3%82%B9%E3%81%AE%E6%8A%80%E8%A1%93%E3%82%92%E5%B0%8E%E5%85%A5%E3%81%97%E3%81%A6%E8%A8%AD%E7%AB%8B%E3%81%95%E3%82%8C%E3%81%9F%E5%AE%98%E5%96%B6%E6%A8%A1%E7%AF%84%E5%B7%A5%E5%A0%B4%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "his-meiji-constitution",
    "category": "歴史",
    "prompt": "1889年2月11日に発布された、\n日本初の本格的な近代憲法は？",
    "choices": [
      "日本国憲法",
      "五箇条の御誓文",
      "政体書",
      "大日本帝国憲法"
    ],
    "answer": 3,
    "explanation": "大日本帝国憲法は伊藤博文らがプロイセン憲法を参考に起草して発布され、翌1890年の第1回帝国議会開設とともに施行されました。",
    "hint": "明治憲法とも呼ばれ、戦後に現行の日本国憲法へ改正されるまで施行されました。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「大日本帝国憲法」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%A7%E6%97%A5%E6%9C%AC%E5%B8%9D%E5%9B%BD%E6%86%B2%E6%B3%95#:~:text=1889%E5%B9%B4%EF%BC%88%E6%98%8E%E6%B2%BB22%E5%B9%B4%EF%BC%892%E6%9C%8811%E6%97%A5%E3%81%AB%E5%85%AC%E5%B8%83"
    }
  },
  {
    "id": "his-ito-hirobumi",
    "category": "歴史",
    "prompt": "1885年に内閣制度が創設された際、\n日本の初代内閣総理大臣になった人物は？",
    "choices": [
      "大隈重信",
      "伊藤博文",
      "山縣有朋",
      "黒田清隆"
    ],
    "answer": 1,
    "explanation": "長州藩出身の伊藤博文は太政官制に代わる内閣制度を創設して44歳で初代首相に就任し、生涯で計4度にわたり内閣総理大臣を務めました。",
    "hint": "旧千円札の肖像画にも採用された、憲法起草の中心人物です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「伊藤博文」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BC%8A%E8%97%A4%E5%8D%9A%E6%96%87#%E6%A6%82%E8%AA%AC:~:text=1885%E5%B9%B4%EF%BC%88%E6%98%8E%E6%B2%BB18%E5%B9%B4%EF%BC%8912%E6%9C%88%E3%81%AB%E5%A4%AA%E6%94%BF%E5%AE%98%E3%81%AB%E3%81%8B%E3%81%88%E3%81%A6%E5%86%85%E9%96%A3%E5%88%B6%E5%BA%A6%E3%82%92%E5%89%B5%E8%A8%AD%E3%81%97"
    }
  },
  {
    "id": "his-noguchi-hideyo",
    "category": "歴史",
    "prompt": "黄熱病の研究に生涯を捧げ、2004年発行の\n千円札の肖像にもなった福島県出身の細菌学者は？",
    "choices": [
      "北里柴三郎",
      "志賀潔",
      "野口英世",
      "高峰譲吉"
    ],
    "answer": 2,
    "explanation": "野口英世は幼少期に左手に大やけどを負いながらも苦学して医師となり、アメリカのロックフェラー医学研究所で病原体研究に打ち込みました。",
    "hint": "猪苗代湖のほとりに生家があり、西アフリカ・ガーナでの研究中に命を落としました。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「野口英世」",
      "url": "https://ja.wikipedia.org/wiki/%E9%87%8E%E5%8F%A3%E8%8B%B1%E4%B8%96#%E9%BB%84%E7%86%B1%E7%97%85%E7%A0%94%E7%A9%B6%E3%83%BB%E4%B8%A1%E8%A6%AA%E3%81%AE%E6%AD%BB%E5%8E%BB:~:text=%E3%83%AD%E3%83%83%E3%82%AF%E3%83%95%E3%82%A7%E3%83%A9%E3%83%BC%E5%9B%BD%E9%9A%9B%E8%A1%9B%E7%94%9F%E5%B1%80,%E3%81%A8%E3%81%97%E3%81%A6%E5%8C%BB%E5%AD%A6%E7%A0%94%E7%A9%B6%E6%89%80%E6%9C%AC%E9%83%A8%E3%82%92%E8%A8%AD%E7%BD%AE%E3%81%97"
    }
  },
  {
    "id": "his-great-kanto-earthquake",
    "category": "歴史",
    "prompt": "1923年9月1日に発生し、日本の\n「防災の日」の由来となった大地震は？",
    "choices": [
      "関東大震災",
      "濃尾地震",
      "福井地震",
      "昭和南海地震"
    ],
    "answer": 0,
    "explanation": "関東大震災は昼食時の11時58分に発生したため各地で大規模な火災が起き、東京・横浜を中心に10万人以上の死者・行方不明者を出しました。",
    "hint": "大正12年に首都圏を襲い、その後の耐震基準や都市計画を大きく変えた災害です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「関東大震災」",
      "url": "https://ja.wikipedia.org/wiki/%E9%96%A2%E6%9D%B1%E5%A4%A7%E9%9C%87%E7%81%BD#:~:text=%E9%96%A2%E6%9D%B1%E5%A4%A7%E9%9C%87%E7%81%BD%EF%BC%88%E3%81%8B%E3%82%93%E3%81%A8%E3%81%86%E3%81%A0%E3%81%84%E3%81%97%E3%82%93%E3%81%95%E3%81%84%EF%BC%89%E3%81%AF%E3%80%811923%E5%B9%B4%EF%BC%88%E5%A4%A7%E6%AD%A312%E5%B9%B4%EF%BC%899%E6%9C%881%E6%97%A511%E6%99%8258%E5%88%86"
    }
  },
  {
    "id": "his-tokaido-shinkansen",
    "category": "歴史",
    "prompt": "1964年の東京オリンピック開幕直前に開業した、\n世界初の本格的な高速鉄道は？",
    "choices": [
      "山陽新幹線",
      "東北新幹線",
      "上越新幹線",
      "東海道新幹線"
    ],
    "answer": 3,
    "explanation": "東海道新幹線は1964年10月1日に東京〜新大阪間で開業し、翌年には両都市を3時間10分で結ぶ「夢の超特急」として高度経済成長を支えました。",
    "hint": "東京と大阪を結び、0系車両の「ひかり」「こだま」が走り始めた路線です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「東海道新幹線」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9D%B1%E6%B5%B7%E9%81%93%E6%96%B0%E5%B9%B9%E7%B7%9A#:~:text=1964%E5%B9%B4%EF%BC%88%E6%98%AD%E5%92%8C39%E5%B9%B4%EF%BC%8910%E6%9C%881%E6%97%A5%E3%81%AB%E4%B8%96%E7%95%8C%E5%88%9D%E3%81%AE%E9%AB%98%E9%80%9F%E9%89%84%E9%81%93%E3%81%A8%E3%81%97%E3%81%A6%E9%96%8B%E6%A5%AD%E3%81%97"
    }
  },
  {
    "id": "his-yukawa-nobel",
    "category": "歴史",
    "prompt": "1949年に「中間子論」の業績で、日本人として\n初めてノーベル賞を受賞した物理学者は？",
    "choices": [
      "朝永振一郎",
      "湯川秀樹",
      "江崎玲於奈",
      "川端康成"
    ],
    "answer": 1,
    "explanation": "湯川秀樹は原子核内の陽子と中性子を結びつける力の媒介粒子「中間子」の存在を予言し、戦後まもない日本に大きな希望をもたらしました。",
    "hint": "京都大学で学び、物理学賞を受賞した理論物理学者です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「湯川秀樹」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B9%AF%E5%B7%9D%E7%A7%80%E6%A8%B9#:~:text=%E6%97%A5%E6%9C%AC%E4%BA%BA%E3%81%A8%E3%81%97%E3%81%A6%E5%88%9D%E3%82%81%E3%81%A6%E3%83%8E%E3%83%BC%E3%83%99%E3%83%AB%E8%B3%9E%E3%82%92%E5%8F%97%E8%B3%9E%E3%81%97%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "his-san-francisco-treaty",
    "category": "歴史",
    "prompt": "1951年に連合国48か国と調印され、\n日本の主権回復をもたらした講和条約は？",
    "choices": [
      "ポーツマス条約",
      "ベルサイユ条約",
      "サンフランシスコ平和条約",
      "日中平和友好条約"
    ],
    "answer": 2,
    "explanation": "正式名称「日本国との平和条約」は吉田茂首相らが調印し、翌1952年4月28日に発効して約6年半に及んだ連合国の占領が終わりました。",
    "hint": "調印式が行われたアメリカ西海岸の都市名が通称として使われています。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「日本国との平和条約」",
      "url": "https://ja.wikipedia.org/wiki/%E6%97%A5%E6%9C%AC%E5%9B%BD%E3%81%A8%E3%81%AE%E5%B9%B3%E5%92%8C%E6%9D%A1%E7%B4%84#%E4%B8%AD%E8%8F%AF%E6%B0%91%E5%9B%BD%E3%81%8A%E3%82%88%E3%81%B3%E4%B8%AD%E8%8F%AF%E4%BA%BA%E6%B0%91%E5%85%B1%E5%92%8C%E5%9B%BD:~:text=%E3%82%B5%E3%83%B3%E3%83%95%E3%83%A9%E3%83%B3%E3%82%B7%E3%82%B9%E3%82%B3%E5%B9%B3%E5%92%8C%E6%9D%A1%E7%B4%84%E7%99%BA%E5%8A%B9,%E3%81%A8%E3%81%AE%E9%96%93%E3%81%AE%E5%B9%B3%E5%92%8C%E6%9D%A1%E7%B4%84%E3%82%92%E7%B7%A0%E7%B5%90%E3%81%97"
    }
  },
  {
    "id": "his-osaka-expo-1970",
    "category": "歴史",
    "prompt": "1970年にアジア初の国際博覧会（大阪万博）が\n開かれた際、シンボルとして建てられた作品は？",
    "choices": [
      "太陽の塔",
      "通天閣",
      "平和祈念像",
      "札幌時計台"
    ],
    "answer": 0,
    "explanation": "芸術家・岡本太郎が制作した高さ約70mの『太陽の塔』は、約6,421万人が訪れた1970年の日本万国博覧会を象徴するモニュメントとして現存しています。",
    "hint": "両腕を大きく広げ、正面と背面に複数の顔を持つ岡本太郎の巨大彫刻です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「太陽の塔」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%AA%E9%99%BD%E3%81%AE%E5%A1%94#:~:text=1970%E5%B9%B4%E3%81%AB%E5%A4%A7%E9%98%AA%E5%BA%9C%E5%90%B9%E7%94%B0%E5%B8%82,%E3%83%86%E3%83%BC%E3%83%9E%E9%A4%A8%E3%81%AE%E4%B8%80%E9%83%A8%E3%81%A8%E3%81%97%E3%81%A6%E5%BB%BA%E9%80%A0%E3%81%95%E3%82%8C"
    }
  },
  {
    "id": "his-okinawa-reversion",
    "category": "歴史",
    "prompt": "第二次世界大戦後にアメリカの施政下に置かれ、\n1972年5月15日に日本へ返還された地域は？",
    "choices": [
      "奄美群島",
      "小笠原諸島",
      "沖縄",
      "対馬"
    ],
    "answer": 2,
    "explanation": "戦後27年間アメリカの施政下にあった沖縄は1972年5月15日に日本へ復帰しました。なお奄美群島は1953年、小笠原諸島は1968年に返還されています。",
    "hint": "復帰の6年後には道路交通法に合わせて「人は右、車は左」へ切り替える730が実施されました。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「沖縄返還」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B2%96%E7%B8%84%E8%BF%94%E9%82%84#:~:text=1972%E5%B9%B4%EF%BC%88%E6%98%AD%E5%92%8C47%E5%B9%B4%EF%BC%895%E6%9C%8815%E6%97%A5%E3%81%AB"
    }
  },
  {
    "id": "his-rosetta-stone",
    "category": "歴史",
    "prompt": "3種類の文字で同じ布告が刻まれ、古代エジプトの\nヒエログリフ解読の決め手となった石碑は？",
    "choices": [
      "ベヒストゥン碑文",
      "ロゼッタ・ストーン",
      "ハンムラビ法典碑",
      "ナルメル王のパレット"
    ],
    "answer": 1,
    "explanation": "1799年にエジプトで発見されたロゼッタ・ストーンにはヒエログリフ・デモティック・ギリシャ文字が刻まれ、1822年にシャンポリオンが解読に成功しました。",
    "hint": "現在はロンドンの大英博物館に展示されている黒い玄武岩質の石碑です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「ロゼッタ・ストーン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AD%E3%82%BC%E3%83%83%E3%82%BF%E3%83%BB%E3%82%B9%E3%83%88%E3%83%BC%E3%83%B3#:~:text=%E3%82%B8%E3%83%A3%E3%83%B3%EF%BC%9D%E3%83%95%E3%83%A9%E3%83%B3%E3%82%BD%E3%83%AF%E3%83%BB%E3%82%B7%E3%83%A3%E3%83%B3%E3%83%9D%E3%83%AA%E3%82%AA%E3%83%B3%E3%82%82%E3%81%97%E3%81%8F%E3%81%AF%E7%89%A9%E7%90%86%E5%AD%A6%E8%80%85%E3%81%AE%E3%83%88%E3%83%9E%E3%82%B9%E3%83%BB%E3%83%A4%E3%83%B3%E3%82%B0%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E8%A7%A3%E8%AA%AD%E3%81%95%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "his-papyrus",
    "category": "歴史",
    "prompt": "古代エジプトでナイル川沿いの植物から作られ、\n英語の「paper」の語源にもなった書写材料は？",
    "choices": [
      "羊皮紙",
      "粘土板",
      "竹簡",
      "パピルス"
    ],
    "answer": 3,
    "explanation": "パピルスはカヤツリグサ科の植物の茎を薄く裂いて縦横に重ね圧着したもので、巻物として古代エジプトや地中海世界で広く使われました。",
    "hint": "カヤツリグサ科の水草の名前がそのまま書写材料の名称になっています。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「パピルス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%83%94%E3%83%AB%E3%82%B9#:~:text=%E3%82%AB%E3%83%A4%E3%83%84%E3%83%AA%E3%82%B0%E3%82%B5%E7%A7%91%E3%81%AE%E6%A4%8D%E7%89%A9%E3%81%AE1%E7%A8%AE"
    }
  },
  {
    "id": "his-hammurabi-code",
    "category": "歴史",
    "prompt": "「目には目を、歯には歯を」の復讐法で知られる\n古代メソポタミアの法典は？",
    "choices": [
      "ハンムラビ法典",
      "十二表法",
      "ローマ法大全",
      "マヌ法典"
    ],
    "answer": 0,
    "explanation": "紀元前18世紀ごろにバビロン第1王朝のハンムラビ王が制定した法典で、過剰な報復を抑えるための同害復讐や身分別の刑罰が石碑に刻まれています。",
    "hint": "古バビロニア王国の有名な王の名前が冠された法典です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「ハンムラビ法典」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%B3%E3%83%A0%E3%83%A9%E3%83%93%E6%B3%95%E5%85%B8#:~:text=%E7%B4%80%E5%85%83%E5%89%8D1792%E5%B9%B4%E3%81%8B%E3%82%891750,%E7%8E%8B%E3%81%8C%E6%99%A9%E5%B9%B4%E3%81%AB%E7%99%BA%E5%B8%83%E3%81%97%E3%81%9F%E6%B3%95%E5%85%B8"
    }
  },
  {
    "id": "his-cuneiform",
    "category": "歴史",
    "prompt": "古代メソポタミアのシュメール人が\n湿った粘土板に葦のペンで刻んだ文字は？",
    "choices": [
      "甲骨文字",
      "楔形文字",
      "フェニキア文字",
      "線文字B"
    ],
    "answer": 1,
    "explanation": "楔形文字は紀元前3200年ごろにメソポタミアで生まれ、角のある葦のペンを粘土に押し付けた跡がくさびの形に似ていることから名付けられました。",
    "hint": "線の端が三角形にくぼんだ「くさび」の形に見えることが名前の由来です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「楔形文字」",
      "url": "https://ja.wikipedia.org/wiki/%E6%A5%94%E5%BD%A2%E6%96%87%E5%AD%97#%E6%AD%B4%E5%8F%B2:~:text=%E3%82%A6%E3%83%AB%E3%82%AF%E6%96%87%E5%8C%96%E6%9C%9F,%E3%82%A6%E3%83%AB%E3%82%AF%E5%8F%A4%E6%8B%99%E6%96%87%E5%AD%97%E3%81%8C%E7%99%BA%E6%98%8E%E3%81%95%E3%82%8C%E3%81%9F%E3%81%8C"
    }
  },
  {
    "id": "his-mohenjo-daro",
    "category": "歴史",
    "prompt": "現在のパキスタンにあり、格子状の街路や\n大浴場を備えたインダス文明の代表的遺跡は？",
    "choices": [
      "ウル",
      "ペルセポリス",
      "アンコール・ワット",
      "モヘンジョダロ"
    ],
    "answer": 3,
    "explanation": "モヘンジョダロは紀元前2500年ごろに栄えた計画都市で、焼成レンガの建物、整然とした道路網、各戸の排水設備など高度な都市インフラを備えていました。",
    "hint": "現地語で「死者の丘」を意味する名を持つ世界遺産の都市遺跡です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「モヘンジョダロ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%98%E3%83%B3%E3%82%B8%E3%83%A7%E3%83%80%E3%83%AD#:~:text=%E3%83%91%E3%82%AD%E3%82%B9%E3%82%BF%E3%83%B3%E3%81%AE%E3%82%B7%E3%83%B3%E3%83%89%E5%B7%9E%E3%81%AB%E3%81%82%E3%82%8B%E3%82%A4%E3%83%B3%E3%83%80%E3%82%B9%E6%96%87%E6%98%8E%E6%9C%80%E5%A4%A7%E7%B4%9A%E3%81%AE%E9%83%BD%E5%B8%82%E9%81%BA%E8%B7%A1%E3%80%82"
    }
  },
  {
    "id": "his-parthenon",
    "category": "歴史",
    "prompt": "古代アテネのアクロポリスの丘に、守護女神\nアテナを祀るために建てられた大理石神殿は？",
    "choices": [
      "パンテオン",
      "カルナック神殿",
      "パルテノン神殿",
      "アブ・シンベル神殿"
    ],
    "answer": 2,
    "explanation": "パルテノン神殿は紀元前5世紀のペリクレス時代にドーリア式で建造されたギリシャ古典建築の傑作で、ユネスコのロゴのモチーフにもなっています。",
    "hint": "ギリシャの首都アテネを見下ろす丘の上にそびえる、太い円柱が並ぶ神殿です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「パルテノン神殿」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%83%AB%E3%83%86%E3%83%8E%E3%83%B3%E7%A5%9E%E6%AE%BF#:~:text=%E5%8F%A4%E4%BB%A3%E3%82%AE%E3%83%AA%E3%82%B7%E3%82%A2%E6%99%82%E4%BB%A3%E3%81%AB%E3%82%A2%E3%83%86%E3%83%8A%E3%82%A4%E3%81%AE%E3%82%A2%E3%82%AF%E3%83%AD%E3%83%9D%E3%83%AA%E3%82%B9%E3%81%AE%E4%B8%8A%E3%81%AB%E5%BB%BA%E8%A8%AD%E3%81%95%E3%82%8C%E3%81%9F"
    }
  },
  {
    "id": "his-marathon-origin",
    "category": "歴史",
    "prompt": "近代オリンピックのマラソン競技の由来となった、\n紀元前490年のペルシア戦争の戦いは？",
    "choices": [
      "マラトンの戦い",
      "サラミスの海戦",
      "テルモピュライの戦い",
      "カンナエの戦い"
    ],
    "answer": 0,
    "explanation": "紀元前490年のマラトンの戦いでアテネ軍がペルシア軍を破り、伝令が戦場からアテネまで走って勝利を報じたという伝承がマラソン競技の起源になりました。",
    "hint": "競技の名前とよく似たギリシャの平原の地名が付いた戦いです。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「マラトンの戦い」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%A9%E3%83%88%E3%83%B3%E3%81%AE%E6%88%A6%E3%81%84#:~:text=%E7%B4%80%E5%85%83%E5%89%8D490%E5%B9%B4%E3%81%AB%E3%82%AE%E3%83%AA%E3%82%B7%E3%82%A2%E3%81%AE%E3%82%A2%E3%83%83%E3%83%86%E3%82%A3%E3%82%AB%E5%8D%8A%E5%B3%B6%E6%9D%B1%E9%83%A8%E3%81%AE%E3%83%9E%E3%83%A9%E3%83%88%E3%83%B3%E3%81%A7"
    }
  },
  {
    "id": "his-alexander-great",
    "category": "歴史",
    "prompt": "マケドニア王としてギリシャからインド北西部まで\n大帝国を築き、ヘレニズム文化を生んだ英雄は？",
    "choices": [
      "ダレイオス1世",
      "ハンニバル",
      "アウグストゥス",
      "アレクサンドロス3世"
    ],
    "answer": 3,
    "explanation": "哲学者アリストテレスに学んだアレクサンドロス3世はアケメネス朝ペルシアを滅ぼし、ギリシャとオリエント文化が融合するヘレニズム世界を開きました。",
    "hint": "エジプトに自らの名を冠した都市アレクサンドリアを建設した「大王」です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「アレクサンドロス3世」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%AC%E3%82%AF%E3%82%B5%E3%83%B3%E3%83%89%E3%83%AD%E3%82%B93%E4%B8%96#:~:text=%E3%83%9A%E3%83%AB%E3%82%B7%E3%82%A2%E5%B8%9D%E5%9B%BD%E3%82%92%E6%BB%85%E3%81%BC%E3%81%97%E3%80%81%E3%82%AE%E3%83%AA%E3%82%B7%E3%82%A2%E3%81%8B%E3%82%89%E3%82%A4%E3%83%B3%E3%83%89%E5%8C%97%E8%A5%BF%E9%83%A8%E3%81%AB%E8%87%B3%E3%82%8B%E5%BA%83%E5%A4%A7%E3%81%AA%E5%B8%9D%E5%9B%BD%E3%82%92%E7%AF%89%E3%81%8D%E4%B8%8A%E3%81%92%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "his-colosseum",
    "category": "歴史",
    "prompt": "1世紀後半に古代ローマで建設され、\n剣闘士の試合などが行われた巨大な円形闘技場は？",
    "choices": [
      "フォロ・ロマーノ",
      "コロッセオ",
      "カラカラ浴場",
      "サン・ピエトロ大聖堂"
    ],
    "answer": 1,
    "explanation": "正式名称フラウィウス円形闘技場（コロッセオ）は高さ約48m、収容人員約5万人を誇り、4層構造のアーチや地下の舞台装置を備えていました。",
    "hint": "イタリアのローマ中心部に今も壮大な外観を残す楕円形の古代建築です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「コロッセオ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%AD%E3%83%83%E3%82%BB%E3%82%AA#%E5%BB%BA%E8%A8%AD:~:text=%E3%83%AD%E3%83%BC%E3%83%9E%E3%81%A7%E5%89%A3%E9%97%98%E5%A3%AB%E8%A9%A6%E5%90%88%E3%82%92%E8%A1%8C%E3%81%88%E3%82%8B%E3%81%AE%E3%81%AF,%E4%B8%87%E4%BA%BA%E3%81%AE%E3%82%BF%E3%82%A6%E3%83%AB%E3%82%B9%E5%86%86%E5%BD%A2%E9%97%98%E6%8A%80%E5%A0%B4"
    }
  },
  {
    "id": "his-pompeii-vesuvius",
    "category": "歴史",
    "prompt": "西暦79年にヴェスヴィオ火山の噴火による\n火山灰に埋もれた古代ローマの都市は？",
    "choices": [
      "カルタゴ",
      "アレクサンドリア",
      "ポンペイ",
      "スパルタ"
    ],
    "answer": 2,
    "explanation": "ポンペイは79年の大噴火による火砕流と降灰で街ごと地中に封印されたため、18世紀以降の発掘で浴場やパン屋、壁画など当時の生活が鮮明に蘇りました。",
    "hint": "イタリア南部のナポリ近郊にある、火山灰が街をそのまま保存した遺跡都市です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「ポンペイ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9D%E3%83%B3%E3%83%9A%E3%82%A4#:~:text=%E8%A5%BF%E6%9A%A679%E5%B9%B4%E3%81%AE%E3%83%B4%E3%82%A7%E3%82%B9%E3%83%B4%E3%82%A3%E3%82%AA%E5%99%B4%E7%81%AB%E3%81%A7%E7%99%BA%E7%94%9F%E3%81%97%E3%81%9F%E7%81%AB%E7%A0%95%E6%B5%81%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E5%9C%B0%E4%B8%AD%E3%81%AB%E5%9F%8B%E3%82%82%E3%82%8C%E3%81%9F%E3%81%93%E3%81%A8%E3%81%A7%E7%9F%A5%E3%82%89%E3%82%8C"
    }
  },
  {
    "id": "his-julius-caesar",
    "category": "歴史",
    "prompt": "ルビコン川を渡る際の「賽は投げられた」の\n言葉で知られる古代ローマの政治家・軍人は？",
    "choices": [
      "ネロ",
      "キケロ",
      "コンスタンティヌス1世",
      "ユリウス・カエサル"
    ],
    "answer": 3,
    "explanation": "ユリウス・カエサルはガリア遠征で名声を得てルビコン川を渡り独裁官となり、太陽暦のユリウス暦も制定しましたが、紀元前44年に暗殺されました。",
    "hint": "英語で7月を表す「July」や、ロシア皇帝「ツァーリ」の語源にもなった人物です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「ガイウス・ユリウス・カエサル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AC%E3%82%A4%E3%82%A6%E3%82%B9%E3%83%BB%E3%83%A6%E3%83%AA%E3%82%A6%E3%82%B9%E3%83%BB%E3%82%AB%E3%82%A8%E3%82%B5%E3%83%AB#:~:text=%E3%81%A8%E3%82%82%E3%80%81%E7%B4%80%E5%85%83%E5%89%8D100%E5%B9%B4%20%2D%20%E7%B4%80%E5%85%83%E5%89%8D44%E5%B9%B43%E6%9C%8815%E6%97%A5"
    }
  },
  {
    "id": "his-qin-shi-huang",
    "category": "歴史",
    "prompt": "紀元前221年に中国を初めて統一し、\n兵馬俑や度量衡の統一で知られる皇帝は？",
    "choices": [
      "始皇帝",
      "武帝",
      "太宗",
      "永楽帝"
    ],
    "answer": 0,
    "explanation": "秦の始皇帝は戦国七雄を統一して中国史上初の「皇帝」を名乗り、文字・貨幣・度量衡の統一や長城の修築を行い、中央集権的な郡県制を敷きました。",
    "hint": "「最初の皇帝」という意味の称号を持ち、西安近郊に巨大な陵墓が築かれました。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「始皇帝」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A7%8B%E7%9A%87%E5%B8%9D#:~:text=%E7%B4%80%E5%85%83%E5%89%8D221%E5%B9%B4%E3%81%AB%E4%B8%AD%E5%9B%BD%E5%8F%B2%E4%B8%8A%E5%88%9D%E3%82%81%E3%81%A6%E5%A4%A9%E4%B8%8B%E7%B5%B1%E4%B8%80%E3%82%92%E6%9E%9C%E3%81%9F%E3%81%97%E3%81%9F%EF%BC%88%E7%A7%A6%E3%81%AE%E7%B5%B1%E4%B8%80%E6%88%A6%E4%BA%89%EF%BC%89%E3%80%82"
    }
  },
  {
    "id": "his-silk-road",
    "category": "歴史",
    "prompt": "古代に中国の長安と西アジア・地中海世界を結び、\n絹や仏教が往来した東西交易路は？",
    "choices": [
      "琥珀の道",
      "王の道",
      "シルクロード",
      "香辛料の道"
    ],
    "answer": 2,
    "explanation": "シルクロード（絹の道）は中央アジアのオアシス都市を経由する交易網で、19世紀にドイツの地理学者リヒトホーフェンが名付けました。",
    "hint": "中国が世界に誇った高級な織物の英語名がそのまま付いています。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「シルクロード」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%AB%E3%82%AF%E3%83%AD%E3%83%BC%E3%83%89#%E5%90%8D%E7%A7%B0:~:text=%E3%83%AA%E3%83%92%E3%83%88%E3%83%9B%E3%83%BC%E3%83%95%E3%82%A7%E3%83%B3%E3%81%AF%E5%8F%A4%E6%9D%A5%E4%B8%AD%E5%9B%BD%E3%81%A7%E3%80%8C%E8%A5%BF%E5%9F%9F%E3%80%8D%E3%81%A8%E5%91%BC%E3%81%B0%E3%82%8C%E3%81%A6%E3%81%84%E3%81%9F%E6%9D%B1%E3%83%88%E3%83%AB%E3%82%AD%E3%82%B9%E3%82%BF%E3%83%B3%E3%82%92%E6%9D%B1%E8%A5%BF%E3%81%AB%E6%A8%AA%E6%96%AD%E3%81%99%E3%82%8B%E4%BA%A4%E6%98%93%E8%B7%AF"
    }
  },
  {
    "id": "his-cai-lun-paper",
    "category": "歴史",
    "prompt": "後漢の105年に樹皮や麻くずなどから実用的な\n製紙法を改良したと伝えられる中国の人物は？",
    "choices": [
      "司馬遷",
      "蔡倫",
      "張騫",
      "玄奘"
    ],
    "answer": 1,
    "explanation": "後漢の宦官・蔡倫は樹皮や麻、ボロ布、古魚網を原料とする安価で良質な紙の製法を確立して皇帝に献上し、紙の普及と文化の発展を促しました。",
    "hint": "それまでの木簡や高価な絹に代わる書写材料の製法をまとめ、中国の四大発明の1つに数えられます。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「蔡倫」",
      "url": "https://ja.wikipedia.org/wiki/%E8%94%A1%E5%80%AB#:~:text=%E7%B5%B9%E3%81%AE%E5%B8%83%E3%81%AA%E3%81%A9%E3%81%AB%E6%96%87%E5%AD%97%E3%81%8C%E6%9B%B8%E3%81%8B%E3%82%8C%E3%81%A6%E3%81%84%E3%81%9F%E6%99%82%E4%BB%A3%E3%81%A7%E8%A3%BD%E7%B4%99%E6%B3%95%E3%82%92%E6%94%B9%E8%89%AF%E3%81%97"
    }
  },
  {
    "id": "his-magna-carta",
    "category": "歴史",
    "prompt": "1215年にイングランド王ジョンが貴族の要求を\n受け入れて認めた大憲章は？",
    "choices": [
      "権利章典",
      "人権宣言",
      "ナントの勅令",
      "マグナ・カルタ"
    ],
    "answer": 3,
    "explanation": "マグナ・カルタは王権を法の下に置き、議会（貴族会議）の同意ない課税や不当な逮捕を禁じた文書で、近代立憲主義と法の支配の源流とされます。",
    "hint": "ラテン語で「大きな証書（大憲章）」を意味する言葉です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「マグナ・カルタ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%82%B0%E3%83%8A%E3%83%BB%E3%82%AB%E3%83%AB%E3%82%BF#:~:text=%E3%82%A4%E3%83%B3%E3%82%B0%E3%83%A9%E3%83%B3%E3%83%89%E7%8E%8B%E5%9B%BD%E3%81%AB%E3%81%8A%E3%81%84%E3%81%A6%E3%82%B8%E3%83%A7%E3%83%B3%E7%8E%8B%E3%81%AE%E6%99%82%E4%BB%A3%E3%81%AB%E5%88%B6%E5%AE%9A%E3%81%95%E3%82%8C%E3%81%9F%E6%86%B2%E7%AB%A0%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "his-genghis-khan",
    "category": "歴史",
    "prompt": "1206年にモンゴル高原の遊牧部族を統一し、\nモンゴル帝国を建国した初代皇帝は？",
    "choices": [
      "フビライ・ハン",
      "ティムール",
      "チンギス・カン",
      "アッティラ"
    ],
    "answer": 2,
    "explanation": "本名テムジンのチンギス・カンは優れた騎馬軍団と駅伝制を整えて中央アジアや華北へ進出し、史上最大級の陸地帝国となるモンゴル帝国の礎を築きました。",
    "hint": "孫のフビライが元を建て、日本へ元寇を送ったことでもつながる英雄です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「チンギス・カン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%83%B3%E3%82%AE%E3%82%B9%E3%83%BB%E3%82%AB%E3%83%B3#:~:text=%E5%A4%A7%E5%B0%8F%E6%A7%98%E3%80%85%E3%81%AA%E9%9B%86%E5%9B%A3%E3%81%AB%E5%88%86%E3%81%8B%E3%82%8C%E3%81%A6%E3%81%8A%E4%BA%92%E3%81%84%E3%81%AB%E6%8A%97%E4%BA%89%E3%81%97%E3%81%A6%E3%81%84%E3%81%9F%E3%83%A2%E3%83%B3%E3%82%B4%E3%83%AB%E3%81%AE%E9%81%8A%E7%89%A7%E6%B0%91%E8%AB%B8%E9%83%A8%E6%97%8F%E3%82%92%E4%B8%80%E4%BB%A3%E3%81%A7%E7%B5%B1%E4%B8%80%E3%81%97"
    }
  },
  {
    "id": "his-marco-polo",
    "category": "歴史",
    "prompt": "元のフビライ・ハンに仕えたアジア旅行記を\n『東方見聞録』として伝えたイタリア商人は？",
    "choices": [
      "マルコ・ポーロ",
      "イブン・バットゥータ",
      "アメリゴ・ヴェスプッチ",
      "クリストファー・コロンブス"
    ],
    "answer": 0,
    "explanation": "ヴェネツィア出身のマルコ・ポーロは24年に及ぶ東方旅行の体験を牢獄で口述し、日本を「黄金の国ジパング」としてヨーロッパへ紹介しました。",
    "hint": "『世界の記述』とも呼ばれる旅行記を通じ、ジパングの名を欧州へ広めた人物です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「マルコ・ポーロ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%AB%E3%82%B3%E3%83%BB%E3%83%9D%E3%83%BC%E3%83%AD#:~:text=%E3%83%A8%E3%83%BC%E3%83%AD%E3%83%83%E3%83%91%E3%81%B8%E4%B8%AD%E5%A4%AE%E3%82%A2%E3%82%B8%E3%82%A2%E3%82%84,du%20monde)%E3%80%8F%EF%BC%89"
    }
  },
  {
    "id": "his-jeanne-darc",
    "category": "歴史",
    "prompt": "百年戦争でオルレアンを解放し、フランスを\n勝利へ導いた「オルレアンの乙女」は？",
    "choices": [
      "マリー・アントワネット",
      "ジャンヌ・ダルク",
      "エリザベス1世",
      "マリア・テレジア"
    ],
    "answer": 1,
    "explanation": "農民の娘ジャンヌ・ダルクは神の啓示を受けたと語り、イングランド軍に包囲されたオルレアンを解放しました。のち火刑に処されましたが国民的英雄となりました。",
    "hint": "甲冑を身に着けてフランス軍を鼓舞し、シャルル7世の戴冠を実現させた少女です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「ジャンヌ・ダルク」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A3%E3%83%B3%E3%83%8C%E3%83%BB%E3%83%80%E3%83%AB%E3%82%AF#%E6%A6%82%E8%A6%81:~:text=%E7%A5%9E%E3%81%AE%E5%95%93%E7%A4%BA%E3%82%92%E5%8F%97%E3%81%91%E3%81%9F%E3%81%A8%E3%81%97%E3%81%A6%E3%83%95%E3%83%A9%E3%83%B3%E3%82%B9%E8%BB%8D%E3%81%AB%E5%BE%93%E8%BB%8D%E3%81%97"
    }
  },
  {
    "id": "his-gutenberg-press",
    "category": "歴史",
    "prompt": "15世紀半ばのドイツで金属活版印刷術を\n実用化し、書物の大量普及をもたらした人物は？",
    "choices": [
      "ガリレオ・ガリレイ",
      "ニコラウス・コペルニクス",
      "ヨハネス・グーテンベルク",
      "アイザック・ニュートン"
    ],
    "answer": 2,
    "explanation": "ドイツ・マインツのヨハネス・グーテンベルクは合金活字と圧搾式印刷機を組み合わせて『42行聖書』を印刷し、知識の普及と宗教改革を後押ししました。",
    "hint": "ルネサンス三大発明の1つに数えられる印刷技術を欧州で実用化したドイツ人です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「ヨハネス・グーテンベルク」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A8%E3%83%8F%E3%83%8D%E3%82%B9%E3%83%BB%E3%82%B0%E3%83%BC%E3%83%86%E3%83%B3%E3%83%99%E3%83%AB%E3%82%AF#%E5%8D%B0%E5%88%B7%E6%8A%80%E8%A1%93%E3%81%AE%E7%99%BA%E6%98%8E%E8%80%85%E3%82%92%E3%82%81%E3%81%90%E3%81%A3%E3%81%A6:~:text=%E3%82%B0%E3%83%BC%E3%83%86%E3%83%B3%E3%83%99%E3%83%AB%E3%82%AF%E3%81%AE%E6%B4%BB%E7%89%88%E5%8D%B0%E5%88%B7%E8%A1%93%E3%81%AF%E3%82%82%E3%81%A8%E3%82%82%E3%81%A8%E3%82%AA%E3%83%A9%E3%83%B3%E3%83%80%E4%BA%BA%E3%83%A9%E3%82%A6%E3%83%AC%E3%83%B3%E3%82%B9%E3%83%BB%E3%82%B3%E3%82%B9%E3%82%BF%E3%83%BC"
    }
  },
  {
    "id": "his-leonardo-mona-lisa",
    "category": "歴史",
    "prompt": "『モナ・リザ』や『最後の晩餐』を描き、\n解剖学や機械設計でも活躍したルネサンスの天才は？",
    "choices": [
      "ミケランジェロ",
      "ラファエロ",
      "ボッティチェリ",
      "レオナルド・ダ・ヴィンチ"
    ],
    "answer": 3,
    "explanation": "レオナルド・ダ・ヴィンチは絵画にとどまらず人体解剖、土木工学、飛行機械のスケッチまで幅広い業績を残し、ルネサンスの「万能人」と称されます。",
    "hint": "左手で鏡文字のメモを書き残したことでも知られるイタリアの芸術家・科学者です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「レオナルド・ダ・ヴィンチ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AC%E3%82%AA%E3%83%8A%E3%83%AB%E3%83%89%E3%83%BB%E3%83%80%E3%83%BB%E3%83%B4%E3%82%A3%E3%83%B3%E3%83%81#:~:text=%E3%80%8C%E4%B8%87%E8%83%BD%E3%81%AE%E5%A4%A9%E6%89%8D%E3%80%8D%E3%81%A8%E7%A7%B0%E3%81%95%E3%82%8C%E3%82%8B%E3%83%AC%E3%82%AA%E3%83%8A%E3%83%AB%E3%83%89%E3%81%AF"
    }
  },
  {
    "id": "his-martin-luther",
    "category": "歴史",
    "prompt": "1517年に贖宥状（免罪符）の販売を批判し、\nドイツで宗教改革の口火を切った神学者は？",
    "choices": [
      "ジャン・カルヴァン",
      "マルティン・ルター",
      "デジデリウス・エラスムス",
      "イグナチオ・デ・ロヨラ"
    ],
    "answer": 1,
    "explanation": "マルティン・ルターは「95か条の論題」を発表してカトリック教会の腐敗を批判し、聖書をドイツ語へ翻訳したことでプロテスタント誕生のきっかけを作りました。",
    "hint": "ヴィッテンベルク大学の神学教授で、「信仰のみ」「聖書のみ」を説きました。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「マルティン・ルター」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%AB%E3%83%86%E3%82%A3%E3%83%B3%E3%83%BB%E3%83%AB%E3%82%BF%E3%83%BC#:~:text=1517%E5%B9%B4%E3%81%AB%E3%80%8E95%E3%83%B6%E6%9D%A1%E3%81%AE%E8%AB%96%E9%A1%8C%E3%80%8F%E3%82%92%E3%83%B4%E3%82%A3%E3%83%83%E3%83%86%E3%83%B3%E3%83%99%E3%83%AB%E3%82%AF%E3%81%AE%E6%95%99%E4%BC%9A%E3%81%AB%E6%8E%B2%E5%87%BA%E3%81%97%E3%81%9F%E3%81%93%E3%81%A8%E3%82%92%E7%99%BA%E7%AB%AF%E3%81%AB"
    }
  },
  {
    "id": "his-vasco-da-gama",
    "category": "歴史",
    "prompt": "1498年にアフリカ南端の喜望峰を回り、\nヨーロッパ人として初めてインド航路を開いたのは？",
    "choices": [
      "ヴァスコ・ダ・ガマ",
      "バルトロメウ・ディアス",
      "クリストファー・コロンブス",
      "ジェームズ・クック"
    ],
    "answer": 0,
    "explanation": "ポルトガルの航海者ヴァスコ・ダ・ガマは喜望峰を越えてインド洋を渡り、インド南西岸のカリカットへ到達して香辛料貿易の直接航路を開拓しました。",
    "hint": "ポルトガル国王の命を受け、アフリカ東岸からインドのカリカットへたどり着いた人物です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「ヴァスコ・ダ・ガマ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%B4%E3%82%A1%E3%82%B9%E3%82%B3%E3%83%BB%E3%83%80%E3%83%BB%E3%82%AC%E3%83%9E#:~:text=%E3%81%93%E3%81%AE%E3%82%A4%E3%83%B3%E3%83%89%E8%88%AA%E8%B7%AF%E3%81%AE%E9%96%8B%E6%8B%93%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E3%80%81%E3%83%9D%E3%83%AB%E3%83%88%E3%82%AC%E3%83%AB%E6%B5%B7%E4%B8%8A%E5%B8%9D%E5%9B%BD%E3%81%AE%E5%9F%BA%E7%A4%8E%E3%81%8C%E7%AF%89%E3%81%8B%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "his-magellan-expedition",
    "category": "歴史",
    "prompt": "1519年にスペインから出航し、部下の船が\n人類初の世界一周を達成した艦隊の初代隊長は？",
    "choices": [
      "フランシス・ドレーク",
      "エルナン・コルテス",
      "フェルディナンド・マゼラン",
      "フランシスコ・ピサロ"
    ],
    "answer": 2,
    "explanation": "マゼラン自身は航海途中の1521年にフィリピンで命を落としましたが、生き残ったビクトリア号が1522年にスペインへ帰還し人類初の世界一周を果たしました。",
    "hint": "南アメリカ最南端の海峡や、南天の銀河に名前が残るポルトガル出身の航海者です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「フェルディナンド・マゼラン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A7%E3%83%AB%E3%83%87%E3%82%A3%E3%83%8A%E3%83%B3%E3%83%89%E3%83%BB%E3%83%9E%E3%82%BC%E3%83%A9%E3%83%B3#%E6%A6%82%E8%A6%81:~:text=%E6%AE%8B%E3%81%95%E3%82%8C%E3%81%9F%E8%89%A6%E9%9A%8A%E3%81%8C1522%E5%B9%B4%E3%81%AB%E5%8F%B2%E4%B8%8A%E5%88%9D%E3%82%81%E3%81%A6%E3%81%AE%E4%B8%96%E7%95%8C%E4%B8%80%E5%91%A8%E3%82%92%E9%81%94%E6%88%90%E3%81%97%E3%81%9F"
    }
  },
  {
    "id": "his-machu-picchu",
    "category": "歴史",
    "prompt": "ペルーのアンデス山脈の尾根に築かれた、\n「空中都市」とも呼ばれるインカ帝国の遺跡は？",
    "choices": [
      "チチェン・イッツァ",
      "テオティワカン",
      "ナスカの地上絵",
      "マチュ・ピチュ"
    ],
    "answer": 3,
    "explanation": "標高約2,400mの急峻な尾根に広がるマチュ・ピチュは15世紀ごろに建造され、漆喰を使わず石を精緻にかみ合わせたインカ建築の技術が今に残ります。",
    "hint": "1911年にハイラム・ビンガムによって世界へ広く紹介されたペルーの世界遺産です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「マチュ・ピチュ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%81%E3%83%A5%E3%83%BB%E3%83%94%E3%83%81%E3%83%A5#:~:text=%E3%83%9A%E3%83%AB%E3%83%BC%E3%81%AE%E3%82%AF%E3%82%B9%E3%82%B3%E7%9C%8C%E3%81%AB%E3%81%82%E3%82%8B15%E4%B8%96%E7%B4%80%E3%81%AE%E3%82%A4%E3%83%B3%E3%82%AB%E5%B8%9D%E5%9B%BD%E3%81%AE%E9%81%BA%E8%B7%A1%E3%80%82"
    }
  },
  {
    "id": "his-taj-mahal",
    "category": "歴史",
    "prompt": "17世紀にムガル帝国皇帝シャー・ジャハーンが\n亡き愛妃のために建てた白大理石の霊廟は？",
    "choices": [
      "タージ・マハル",
      "アルハンブラ宮殿",
      "アヤソフィア",
      "ヴェルサイユ宮殿"
    ],
    "answer": 0,
    "explanation": "インド北部のアグラにあるタージ・マハルは、愛妃ムムターズ・マハルを悼んで20年以上かけて造営された左右対称の美しい白大理石の墓廟です。",
    "hint": "インドを代表する世界遺産で、中央の丸いドームと4本の尖塔が特徴です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「タージ・マハル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BF%E3%83%BC%E3%82%B8%E3%83%BB%E3%83%9E%E3%83%8F%E3%83%AB#:~:text=%E3%83%A0%E3%82%AC%E3%83%AB%E5%B8%9D%E5%9B%BD%E7%AC%AC5%E4%BB%A3%E7%9A%87%E5%B8%9D%E3%82%B7%E3%83%A3%E3%83%BC%E3%83%BB%E3%82%B8%E3%83%A3%E3%83%8F%E3%83%BC%E3%83%B3%E3%81%8C"
    }
  },
  {
    "id": "his-watt-steam-engine",
    "category": "歴史",
    "prompt": "18世紀後半に蒸気機関を飛躍的に改良し、\nイギリスの産業革命を大きく前進させた技術者は？",
    "choices": [
      "リチャード・アークライト",
      "ジェームズ・ワット",
      "ジョージ・スチーブンソン",
      "ロバート・フルトン"
    ],
    "answer": 1,
    "explanation": "スコットランドの技術者ジェームズ・ワットは分離復水器などを考案して蒸気機関の燃費と出力を大幅に高め、工場の機械化と工業化を一気に加速させました。",
    "hint": "電力の国際単位「W」の由来にもなっているスコットランド出身の発明家です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「ジェームズ・ワット」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%82%A7%E3%83%BC%E3%83%A0%E3%82%BA%E3%83%BB%E3%83%AF%E3%83%83%E3%83%88#:~:text=%E3%81%B8%E6%96%BD%E3%81%97%E3%81%9F%E6%94%B9%E8%89%AF%E3%82%92%E9%80%9A%E3%81%98%E3%81%A6%E3%80%81%E3%82%A4%E3%82%AE%E3%83%AA%E3%82%B9%E3%81%AE%E3%81%BF%E3%81%AA%E3%82%89%E3%81%9A%E5%85%A8%E4%B8%96%E7%95%8C%E3%81%AE%E7%94%A3%E6%A5%AD%E9%9D%A9%E5%91%BD%E3%81%AE%E9%80%B2%E5%B1%95%E3%81%AB%E5%AF%84%E4%B8%8E%E3%81%97%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "his-american-independence",
    "category": "歴史",
    "prompt": "アメリカ合衆国建国の礎となった\n「アメリカ独立宣言」が採択されたのは何年？",
    "choices": [
      "1688年",
      "1756年",
      "1776年",
      "1789年"
    ],
    "answer": 2,
    "explanation": "1776年7月4日にフィラデルフィアの大陸会議でトマス・ジェファーソン起草の独立宣言が採択され、7月4日は現在もアメリカの独立記念日となっています。",
    "hint": "フランス革命（1789年）より13年早く、18世紀の後半に採択されました。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「アメリカ独立宣言」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E7%8B%AC%E7%AB%8B%E5%AE%A3%E8%A8%80#:~:text=1776%E5%B9%B47%E6%9C%884%E6%97%A5%E3%81%AB%E5%A4%A7%E9%99%B8%E4%BC%9A%E8%AD%B0%E3%81%A7%E6%8E%A1%E6%8A%9E%E3%81%95%E3%82%8C%E3%81%9F"
    }
  },
  {
    "id": "his-bastille-1789",
    "category": "歴史",
    "prompt": "1789年7月14日にパリ市民が襲撃し、\nフランス革命勃発の象徴となった要塞兼監獄は？",
    "choices": [
      "バスティーユ牢獄",
      "ロンドン塔",
      "コンシェルジュリー",
      "チュイルリー宮殿"
    ],
    "answer": 0,
    "explanation": "武器や火薬を求めたパリ市民が専制政治の象徴だったバスティーユ牢獄を襲撃したことでフランス革命が本格化し、7月14日はフランスの革命記念日となりました。",
    "hint": "現在はパリの広場と地下鉄駅にその名を残し、7月14日の祝日の由来になった建物です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「バスティーユ牢獄」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%82%B9%E3%83%86%E3%82%A3%E3%83%BC%E3%83%A6%E7%89%A2%E7%8D%84#:~:text=1789%E5%B9%B4%E3%81%AE%E3%83%95%E3%83%A9%E3%83%B3%E3%82%B9%E9%9D%A9%E5%91%BD%E5%8B%83%E7%99%BA%E6%99%82%E3%81%AB%E6%B0%91%E8%A1%86%E3%81%AB%E3%82%88%E3%82%8A%E8%A5%B2%E6%92%83%E3%81%95%E3%82%8C%EF%BC%88%E3%83%90%E3%82%B9%E3%83%86%E3%82%A3%E3%83%BC%E3%83%A6%E8%A5%B2%E6%92%83%EF%BC%89"
    }
  },
  {
    "id": "his-napoleon-waterloo",
    "category": "歴史",
    "prompt": "1815年にナポレオンがイギリス・プロイセン連合軍に\n敗れ、完全な失脚が決定した最後の戦いは？",
    "choices": [
      "アウステルリッツの戦い",
      "トラファルガーの海戦",
      "ライプツィヒの戦い",
      "ワーテルローの戦い"
    ],
    "answer": 3,
    "explanation": "エルバ島を脱出して復位したナポレオンは1815年6月のワーテルローの戦いでウェリントン公らに敗れ、大西洋の孤島セントヘレナへ流刑となりました。",
    "hint": "現在のベルギーのブリュッセル近郊で行われ、ロンドンの主要駅の名にもなっています。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「ワーテルローの戦い」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AF%E3%83%BC%E3%83%86%E3%83%AB%E3%83%AD%E3%83%BC%E3%81%AE%E6%88%A6%E3%81%84#:~:text=%E3%83%99%E3%83%AB%E3%82%AE%E3%83%BC%EF%BC%88%E5%BD%93%E6%99%82%E3%83%8D%E3%83%BC%E3%83%87%E3%83%AB%E3%83%A9%E3%83%B3%E3%83%88,%E9%80%A3%E5%90%88%E8%BB%8D%E3%81%8A%E3%82%88%E3%81%B3%E3%83%97%E3%83%AD%E3%82%A4%E3%82%BB%E3%83%B3%E8%BB%8D%E3%81%A8"
    }
  },
  {
    "id": "his-lincoln-gettysburg",
    "category": "歴史",
    "prompt": "「人民の、人民による、人民のための政治」の\n演説で知られる第16代アメリカ大統領は？",
    "choices": [
      "ジョージ・ワシントン",
      "エイブラハム・リンカーン",
      "トマス・ジェファーソン",
      "フランクリン・ルーズベルト"
    ],
    "answer": 1,
    "explanation": "エイブラハム・リンカーンは南北戦争の最中に奴隷解放宣言を発表し、1863年のゲティスバーグ演説で民主主義の理念を簡潔な言葉で示しました。",
    "hint": "シルクハットとあごひげがトレードマークで、5ドル紙幣にも描かれています。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「エイブラハム・リンカーン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%82%A4%E3%83%96%E3%83%A9%E3%83%8F%E3%83%A0%E3%83%BB%E3%83%AA%E3%83%B3%E3%82%AB%E3%83%BC%E3%83%B3#%E4%BA%BA%E7%89%A9%E5%83%8F:~:text=%E6%88%A6%E6%B2%A1%E8%80%85%E3%82%92%E8%BF%BD%E6%82%BC%E3%81%97%E3%81%A6"
    }
  },
  {
    "id": "his-edison-lightbulb",
    "category": "歴史",
    "prompt": "白熱電球の実用化や蓄音機の発明で知られ、\n「発明王」と呼ばれたアメリカの人物は？",
    "choices": [
      "ニコラ・テスラ",
      "アレクサンダー・グラハム・ベル",
      "トーマス・エジソン",
      "サミュエル・モールス"
    ],
    "answer": 2,
    "explanation": "トーマス・エジソンは生涯で1,000件以上の特許を取得し、長時間点灯できる白熱電球の開発では日本の京都・八幡産の竹をフィラメントに採用しました。",
    "hint": "「天才は1%のひらめきと99%の努力」の言葉でも広く知られる人物です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「トーマス・エジソン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%88%E3%83%BC%E3%83%9E%E3%82%B9%E3%83%BB%E3%82%A8%E3%82%B8%E3%82%BD%E3%83%B3#%E7%99%BD%E7%86%B1%E9%9B%BB%E7%90%83:~:text=%E3%81%9D%E3%82%8C%E4%BB%A5%E5%89%8D%E3%81%AB%E7%99%BD%E7%86%B1%E9%9B%BB%E7%90%83%E3%81%AE%E5%8E%9F%E7%90%86%E3%81%AF%E3%81%BB%E3%81%BC%E5%AE%8C%E6%88%90%E3%81%95%E3%82%8C%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "his-wright-brothers",
    "category": "歴史",
    "prompt": "1903年12月にアメリカ・キティホークで\n人類初の有人動力飛行に成功した兄弟は？",
    "choices": [
      "ライト兄弟",
      "モンゴルフィエ兄弟",
      "リュミエール兄弟",
      "グリム兄弟"
    ],
    "answer": 0,
    "explanation": "自転車商だったウィルバーとオーヴィルのライト兄弟は、1903年12月17日に自作の「ライトフライヤー号」で12秒・約36mの初飛行に成功しました。",
    "hint": "兄ウィルバーと弟オーヴィルが自転車修理の技術を活かして飛行機を作りました。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「ライト兄弟」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A9%E3%82%A4%E3%83%88%E5%85%84%E5%BC%9F#%E6%9C%89%E4%BA%BA%E5%8B%95%E5%8A%9B%E9%A3%9B%E8%A1%8C%E3%81%AE%E6%88%90%E5%8A%9F:~:text=%E5%85%84%E5%BC%9F%E3%81%AF1903%E5%B9%B412%E6%9C%8817,%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E6%9C%89%E4%BA%BA%E5%8B%95%E5%8A%9B%E9%A3%9B%E8%A1%8C%E3%81%AB%E6%88%90%E5%8A%9F"
    }
  },
  {
    "id": "his-sarajevo-1914",
    "category": "歴史",
    "prompt": "1914年にオーストリア皇太子夫妻が暗殺され、\n第一次世界大戦の直接の引き金となった事件は？",
    "choices": [
      "血の日曜日事件",
      "サラエボ事件",
      "ミュンヘン会談",
      "ベルリン封鎖"
    ],
    "answer": 1,
    "explanation": "1914年6月28日にボスニアのサラエボでオーストリア＝ハンガリー帝国皇太子夫妻がセルビア人青年に暗殺され、欧州の同盟網が連鎖して世界大戦へ発展しました。",
    "hint": "現在のボスニア・ヘルツェゴビナの首都で起きた暗殺事件です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「サラエボ事件」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%83%A9%E3%82%A8%E3%83%9C%E4%BA%8B%E4%BB%B6#:~:text=1914%E5%B9%B46%E6%9C%8828%E6%97%A5%E3%81%AB%E3%82%AA%E3%83%BC%E3%82%B9%E3%83%88%E3%83%AA%E3%82%A2%EF%BC%9D%E3%83%8F%E3%83%B3%E3%82%AC%E3%83%AA%E3%83%BC%E5%B8%9D%E5%9B%BD%E3%81%AE%E7%9A%87%E4%BD%8D%E7%B6%99%E6%89%BF%E8%80%85"
    }
  },
  {
    "id": "his-wall-street-1929",
    "category": "歴史",
    "prompt": "1929年10月のニューヨーク株価大暴落に端を発し、\n1930年代に各国へ広がった深刻な経済危機は？",
    "choices": [
      "オイルショック",
      "南海泡沫事件",
      "チューリップ・バブル",
      "世界恐慌"
    ],
    "answer": 3,
    "explanation": "1929年10月24日の「暗黒の木曜日」に始まった株価暴落は世界恐慌へと拡大し、アメリカではルーズベルト大統領がニューディール政策で対策を講じました。",
    "hint": "大量の失業者を生み、各国がブロック経済へ進むきっかけとなった1929年発の大不況です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「世界恐慌」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%96%E7%95%8C%E6%81%90%E6%85%8C#:~:text=1929%E5%B9%B49%E6%9C%884%E6%97%A5%E9%A0%83%E3%81%8B%E3%82%89%E5%A7%8B%E3%81%BE%E3%81%A3%E3%81%9F%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E3%81%AE%E6%A0%AA%E4%BE%A1%E3%81%AE%E5%A4%A7%E6%9A%B4%E8%90%BD%E3%81%AB%E7%AB%AF%E3%82%92%E7%99%BA%E3%81%97"
    }
  },
  {
    "id": "his-united-nations-1945",
    "category": "歴史",
    "prompt": "第二次世界大戦後の1945年10月24日に、\n国際平和の維持を目指して発足した国際機関は？",
    "choices": [
      "国際連合",
      "国際連盟",
      "北大西洋条約機構",
      "欧州連合"
    ],
    "answer": 0,
    "explanation": "国際連合は第一次大戦後の国際連盟の教訓を踏まえて51の原加盟国で発足し、ニューヨークに本部を置いて安全保障や人道支援に取り組んでいます。",
    "hint": "英語の略称は「UN」で、安全保障理事会や総会を持つ国際機関です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「国際連合」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9B%BD%E9%9A%9B%E9%80%A3%E5%90%88#:~:text=1945%E5%B9%B410%E6%9C%8824%E6%97%A5%E3%81%AB51%E3%81%8B%E5%9B%BD%E3%81%AE%E5%8A%A0%E7%9B%9F%E5%9B%BD%E3%81%A7%E8%A8%AD%E7%AB%8B%E3%81%95%E3%82%8C%E3%81%9F"
    }
  },
  {
    "id": "his-gandhi-nonviolence",
    "category": "歴史",
    "prompt": "「非暴力・不服従」運動を貫き、\nインド独立の父と呼ばれる指導者は？",
    "choices": [
      "ジャワハルラール・ネルー",
      "ネルソン・マンデラ",
      "マハトマ・ガンディー",
      "マーティン・ルーサー・キング"
    ],
    "answer": 2,
    "explanation": "弁護士出身のマハトマ・ガンディーは「塩の行進」など武力に頼らない抗議運動を指導し、1947年のイギリスからのインド独立に大きな役割を果たしました。",
    "hint": "糸車で自ら綿を紡ぐ姿や「偉大な魂」を意味する敬称で知られる人物です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「マハトマ・ガンディー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%8F%E3%83%88%E3%83%9E%E3%83%BB%E3%82%AC%E3%83%B3%E3%83%87%E3%82%A3%E3%83%BC#%E4%BA%BA%E7%89%A9:~:text=%E5%B8%B0%E5%9B%BD%E5%BE%8C%E3%81%AF%E3%82%A4%E3%83%B3%E3%83%89%E3%81%AE%E3%82%A4%E3%82%AE%E3%83%AA%E3%82%B9%E3%81%8B%E3%82%89%E3%81%AE%E7%8B%AC%E7%AB%8B%E9%81%8B%E5%8B%95%E3%82%92%E6%8C%87%E6%8F%AE%E3%81%97%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "his-apollo-11",
    "category": "歴史",
    "prompt": "1969年7月に月面の「静かの海」へ着陸し、\n人類初の月面歩行を実現したアメリカの宇宙船は？",
    "choices": [
      "スプートニク1号",
      "ボストーク1号",
      "ボイジャー1号",
      "アポロ11号"
    ],
    "answer": 3,
    "explanation": "1969年7月20日にアポロ11号の月着陸船イーグルが月面へ降り立ち、ニール・アームストロング船長が「一人の人間にとっては小さな一歩だが…」の名言を残しました。",
    "hint": "ギリシャ神話の太陽神の名を冠したアメリカ有人月面探査計画の11番目の機体です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「アポロ11号」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%9D%E3%83%AD11%E5%8F%B7#%E6%A6%82%E7%95%A5:~:text=%E3%82%A2%E3%83%9D%E3%83%AD11%E5%8F%B7%E3%81%AF1969%E5%B9%B4,%E5%AE%87%E5%AE%99%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC%E3%82%88%E3%82%8A%E7%99%BA%E5%B0%84%E3%81%95%E3%82%8C"
    }
  },
  {
    "id": "his-berlin-wall-1989",
    "category": "歴史",
    "prompt": "冷戦の象徴とされ、1989年11月9日に\n市民の手で開放・崩壊した東西分断の壁は？",
    "choices": [
      "万里の長城",
      "ベルリンの壁",
      "ハドリアヌスの長城",
      "嘆きの壁"
    ],
    "answer": 1,
    "explanation": "1961年に東ドイツが住民の流出を防ぐため建設したベルリンの壁は、1989年11月9日に開放されて崩壊し、翌1990年の東西ドイツ再統一へとつながりました。",
    "hint": "ドイツの首都を28年間も東西に分断していたコンクリート製の壁です。",
    "art": "scroll",
    "reference": {
      "title": "Wikipedia「ベルリンの壁」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%99%E3%83%AB%E3%83%AA%E3%83%B3%E3%81%AE%E5%A3%81#%E6%A6%82%E8%A6%81:~:text=%E3%81%9D%E3%81%AE28%E5%B9%B4%E5%BE%8C%E3%81%AE1989%E5%B9%B411%E6%9C%889%E6%97%A5%E5%A4%95%E6%96%B9"
    }
  },
  {
    "id": "sci-hydrogen-lightest",
    "category": "科学",
    "prompt": "元素周期表で原子番号1番にあたり、\n宇宙で最も多く存在する最も軽い元素は？",
    "choices": [
      "ヘリウム",
      "リチウム",
      "水素",
      "酸素"
    ],
    "answer": 2,
    "explanation": "水素（H）は陽子1個と電子1個からなる最も単純で軽い元素です。宇宙全体の物質の大半を占め、恒星が輝く核融合反応の燃料にもなります。",
    "hint": "酸素と結びつくと、私たちの暮らしに欠かせない「水」になります。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「水素」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B0%B4%E7%B4%A0#%E5%88%86%E5%B8%83:~:text=%E5%AE%87%E5%AE%99%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E4%B8%BB%E7%B3%BB%E5%88%97%E6%98%9F%E3%81%AE%E3%82%A8%E3%83%8D%E3%83%AB%E3%82%AE%E3%83%BC,%E6%A0%B8%E8%9E%8D%E5%90%88%E3%81%99%E3%82%8B%E5%8F%8D%E5%BF%9C%E3%81%AB%E3%82%88%E3%82%8B%E3%82%82%E3%81%AE%E3%81%A7"
    }
  },
  {
    "id": "sci-gold-symbol",
    "category": "科学",
    "prompt": "元素記号「Au」で表される\n貴金属は次のうちどれ？",
    "choices": [
      "銀",
      "銅",
      "白金",
      "金"
    ],
    "answer": 3,
    "explanation": "金の元素記号「Au」は、ラテン語で「光り輝くもの」を意味する「aurum（アウルム）」に由来します。化学的に極めて安定しておりさびにくい金属です。",
    "hint": "オリンピックの優勝メダルや小判の材料として親しまれています。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「金」",
      "url": "https://ja.wikipedia.org/wiki/%E9%87%91#%E5%90%8D%E7%A7%B0:~:text=%E5%85%83%E7%B4%A0%E8%A8%98%E5%8F%B7Au%E3%81%AF%E3%80%81%E3%83%A9%E3%83%86%E3%83%B3%E8%AA%9E%E3%81%A7%E9%87%91%E3%82%92%E6%84%8F%E5%91%B3%E3%81%99%E3%82%8B%20aurum%20%E3%81%AB%E7%94%B1%E6%9D%A5%E3%81%99%E3%82%8B"
    }
  },
  {
    "id": "sci-silver-symbol",
    "category": "科学",
    "prompt": "電気や熱の伝導率が金属の中で最も高く、\n元素記号「Ag」で表される元素は？",
    "choices": [
      "アルミニウム",
      "アルゴン",
      "水銀",
      "銀"
    ],
    "answer": 3,
    "explanation": "銀の元素記号「Ag」はラテン語の「argentum（アルゲントゥム）」に由来します。すべての金属の中で電気伝導率・熱伝導率ともにトップクラスです。",
    "hint": "元素記号はアルゼンチンの国名の由来にもなったラテン語から来ています。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「銀」",
      "url": "https://ja.wikipedia.org/wiki/%E9%8A%80#%E5%90%8D%E7%A7%B0:~:text=%E5%85%83%E7%B4%A0%E8%A8%98%E5%8F%B7%E3%81%AE%20Ag%20%E3%81%AF%E3%80%81%E9%8A%80%E3%82%92%E6%84%8F%E5%91%B3%E3%81%99%E3%82%8B%E3%83%A9%E3%83%86%E3%83%B3%E8%AA%9E%20argentum%20%E3%81%AB%E7%94%B1%E6%9D%A5%E3%81%99%E3%82%8B"
    }
  },
  {
    "id": "sci-iron-symbol",
    "category": "科学",
    "prompt": "元素記号「Fe」で表され、\n鋼鉄の主成分となる金属元素は？",
    "choices": [
      "鉄",
      "フッ素",
      "亜鉛",
      "鉛"
    ],
    "answer": 0,
    "explanation": "鉄の元素記号「Fe」はラテン語の「ferrum（フェルム）」に由来します。地球の中心核の主成分でもあり、建築から乗り物まで幅広く使われています。",
    "hint": "磁石にくっつき、空気中で水分に触れると赤茶色のさびを生じます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「鉄」",
      "url": "https://ja.wikipedia.org/wiki/%E9%89%84#%E5%90%8D%E7%A7%B0:~:text=%E5%85%83%E7%B4%A0%E8%A8%98%E5%8F%B7%E3%81%AEFe%E3%81%AF%E3%80%81%E3%83%A9%E3%83%86%E3%83%B3%E8%AA%9E%E3%81%A7%E3%81%AE%E5%90%8D%E7%A7%B0%E3%80%8Cferrum%E3%80%8D%E3%81%AB%E7%94%B1%E6%9D%A5%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-mercury-liquid",
    "category": "科学",
    "prompt": "常温・常圧で液体として存在する\n唯一の金属元素は次のうちどれ？",
    "choices": [
      "スズ",
      "ナトリウム",
      "ガリウム",
      "水銀"
    ],
    "answer": 3,
    "explanation": "水銀（Hg）は融点が約マイナス38.8℃と非常に低いため、常温・常圧で液体となる唯一の金属元素です。かつては体温計や温度計に広く使われました。",
    "hint": "元素記号は「Hg」で、名前の中に液体を連想させる漢字が入っています。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「水銀」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B0%B4%E9%8A%80#:~:text=%E5%B8%B8%E6%B8%A9%E3%80%81%E5%B8%B8%E5%9C%A7%E3%81%A7%E5%87%9D%E5%9B%BA%E3%81%97%E3%81%AA%E3%81%84%E5%94%AF%E4%B8%80%E3%81%AE%E9%87%91%E5%B1%9E%E5%85%83%E7%B4%A0"
    }
  },
  {
    "id": "sci-sodium-symbol",
    "category": "科学",
    "prompt": "食塩の成分にも含まれ、\n元素記号「Na」で表される元素は？",
    "choices": [
      "ネオン",
      "窒素",
      "ニッケル",
      "ナトリウム"
    ],
    "answer": 3,
    "explanation": "ナトリウムの元素記号「Na」はラテン語の「natrium」に由来します。塩素と結びついた塩化ナトリウムが、私たちが普段口にする食塩の主成分です。",
    "hint": "英語では「ソディウム（Sodium）」と呼ばれますが、日本ではドイツ語読みが使われます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「ナトリウム」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8A%E3%83%88%E3%83%AA%E3%82%A6%E3%83%A0#%E5%90%8D%E7%A7%B0:~:text=%E5%85%83%E7%B4%A0%E8%A8%98%E5%8F%B7%E3%81%AF%E3%83%89%E3%82%A4%E3%83%84%E8%AA%9E%E3%81%8B%E3%82%89Na%E3%81%AB%E3%81%AA%E3%81%A3%E3%81%9F%E4%B8%80%E6%96%B9%E3%80%81IUPAC%E5%90%8D%E3%81%AF%E8%8B%B1%E8%AA%9E%E3%81%8B%E3%82%89"
    }
  },
  {
    "id": "sci-helium-balloon",
    "category": "科学",
    "prompt": "空気より軽く燃えない性質を持つため、\n浮く風船や飛行船に使われる気体は？",
    "choices": [
      "窒素",
      "ヘリウム",
      "アルゴン",
      "水素"
    ],
    "answer": 1,
    "explanation": "ヘリウム（He）は水素に次いで軽い気体でありながら、化学的に極めて安定で引火の危険がないため、イベント用の風船や飛行船に安全に利用されます。",
    "hint": "吸い込むと声が一時的に高く聞こえる現象でも知られる原子番号2番の元素です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「ヘリウム」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%98%E3%83%AA%E3%82%A6%E3%83%A0#%E7%94%A8%E9%80%94:~:text=%E3%83%98%E3%83%AA%E3%82%A6%E3%83%A0%E3%81%AF%E6%B0%B4%E7%B4%A0%E3%81%AE92.64%20%25%E3%82%82%E3%81%AE%E6%B5%AE%E6%8F%9A%E5%8A%9B%E3%81%8C%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "sci-diamond-graphite",
    "category": "科学",
    "prompt": "ダイヤモンドと鉛筆の芯（黒鉛）に\n共通して構成している元素は？",
    "choices": [
      "炭素",
      "ケイ素",
      "鉄",
      "カルシウム"
    ],
    "answer": 0,
    "explanation": "ダイヤモンドと黒鉛はどちらも炭素（C）だけから成る「同素体」です。原子同士の結びつき方（結晶構造）が違うだけで、硬さや見た目が大きく異なります。",
    "hint": "元素記号は「C」で表され、生物の体を作る有機物の基本骨格になる元素です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「炭素」",
      "url": "https://ja.wikipedia.org/wiki/%E7%82%AD%E7%B4%A0#%E7%89%B9%E5%BE%B4:~:text=%E7%82%AD%E7%B4%A0%E5%8E%9F%E5%AD%90%E5%90%8C%E5%A3%AB%E3%81%AE%E5%85%B1%E6%9C%89%E7%B5%90%E5%90%88%E3%81%AF%E9%9D%9E%E5%B8%B8%E3%81%AB%E5%A0%85%E7%89%A2%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "sci-nitrogen-air",
    "category": "科学",
    "prompt": "地球の乾燥した大気の中で、\n体積の約78%と最も多く含まれる気体は？",
    "choices": [
      "酸素",
      "アルゴン",
      "窒素",
      "二酸化炭素"
    ],
    "answer": 2,
    "explanation": "地球の乾燥空気は体積比で窒素が約78%、酸素が約21%、アルゴンが約0.9%、二酸化炭素が約0.04%で構成されています。",
    "hint": "ポテトチップスの袋の酸化防止用ガスや、マイナス196℃の冷却剤にも使われます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「窒素」",
      "url": "https://ja.wikipedia.org/wiki/%E7%AA%92%E7%B4%A0#%E7%AA%92%E7%B4%A0%E5%88%86%E5%AD%90:~:text=%E5%9C%B0%E7%90%83%E3%81%AE%E5%A4%A7%E6%B0%97%E4%B8%AD%E3%81%AB%E6%9C%80%E3%82%82%E5%A4%9A%E3%81%8F%E5%90%AB%E3%81%BE%E3%82%8C%E3%82%8B%E6%B0%97%E4%BD%93%E3%81%A7%E3%80%81%E5%A4%A7%E6%B0%97%E4%B8%AD%E3%81%AE%E4%BD%93%E7%A9%8D%E5%88%86%E7%8E%87%E3%81%AF%E5%9C%B0%E4%B8%8A%E3%81%A7%E3%81%8A%E3%82%88%E3%81%9D78%25%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "sci-oxygen-air",
    "category": "科学",
    "prompt": "地球の大気中に約21%含まれ、\n物の燃焼や生物の呼吸を支える気体は？",
    "choices": [
      "メタン",
      "水素",
      "窒素",
      "酸素"
    ],
    "answer": 3,
    "explanation": "酸素（O2）は乾燥大気の約21%を占め、物質が燃える「酸化」反応を助けます。植物の光合成によって大気中へ供給され続けています。",
    "hint": "火のついた線香を近づけると、炎を出して激しく燃える性質があります。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「酸素」",
      "url": "https://ja.wikipedia.org/wiki/%E9%85%B8%E7%B4%A0#%E5%85%89%E5%90%88%E6%88%90%E3%81%A8%E5%91%BC%E5%90%B8:~:text=%E6%B5%B7%E6%B4%8B%E4%B8%AD%E3%81%AE%E7%B7%91%E8%97%BB%E9%A1%9E%E3%82%84%E3%82%B7%E3%82%A2%E3%83%8E%E3%83%90%E3%82%AF%E3%83%86%E3%83%AA%E3%82%A2%E3%81%8C%E5%9C%B0%E7%90%83%E5%A4%A7%E6%B0%97%E4%B8%AD%E3%81%AE%E9%85%B8%E7%B4%A070%20%25%E3%82%92"
    }
  },
  {
    "id": "sci-tungsten-filament",
    "category": "科学",
    "prompt": "すべての金属元素の中で融点が最も高く、\n白熱電球のフィラメントに使われる元素は？",
    "choices": [
      "タングステン",
      "チタン",
      "ニッケル",
      "白金"
    ],
    "answer": 0,
    "explanation": "タングステン（W）の融点は約3,422℃と金属元素の中で最も高く、高温で白熱させても溶けにくいため白熱電球のフィラメントに採用されてきました。",
    "hint": "元素記号は「W」で、スウェーデン語で「重い石」を意味する名を持ちます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「タングステン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BF%E3%83%B3%E3%82%B0%E3%82%B9%E3%83%86%E3%83%B3#%E7%94%A8%E9%80%94:~:text=%E9%9B%BB%E7%90%83%E3%81%AE%E3%83%95%E3%82%A3%E3%83%A9%E3%83%A1%E3%83%B3%E3%83%88%E3%81%A8%E3%81%97%E3%81%A6%E5%88%A9%E7%94%A8%E3%81%95%E3%82%8C%E3%81%A6%E3%81%8D%E3%81%9F%E3%81%8C"
    }
  },
  {
    "id": "sci-bromine-liquid",
    "category": "科学",
    "prompt": "非金属元素の中で、常温・常圧において\n赤褐色の液体として存在する元素は？",
    "choices": [
      "塩素",
      "臭素",
      "フッ素",
      "ヨウ素"
    ],
    "answer": 1,
    "explanation": "常温・常圧で液体となる元素は全元素の中で金属の水銀と非金属の臭素（Br）の2つだけです。臭素は強い刺激臭を持つ赤褐色の液体です。",
    "hint": "強いにおいがあることに由来する漢字が名前に使われているハロゲン元素です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「臭素」",
      "url": "https://ja.wikipedia.org/wiki/%E8%87%AD%E7%B4%A0#%E6%80%A7%E8%B3%AA:~:text=%E9%9D%9E%E9%87%91%E5%B1%9E%E5%85%83%E7%B4%A0%E3%81%AE%E5%8D%98%E4%BD%93%E3%81%AE%E4%B8%AD%E3%81%A7%E3%81%AF%E5%B8%B8%E6%B8%A9%E3%83%BB%E5%B8%B8%E5%9C%A7%E3%81%A7%E6%B6%B2%E4%BD%93%E3%81%A7%E3%81%84%E3%82%8B%E5%94%AF%E4%B8%80%E3%81%AE%E5%85%83%E7%B4%A0%E3%81%A7%E3%80%81%E4%BA%8C%E5%8E%9F%E5%AD%90%E5%88%86%E5%AD%90"
    }
  },
  {
    "id": "sci-silicon-semiconductor",
    "category": "科学",
    "prompt": "地球の地殻に酸素の次に多く含まれ、\n半導体チップの主材料となる元素は？",
    "choices": [
      "ケイ素",
      "リン",
      "炭素",
      "ゲルマニウム"
    ],
    "answer": 0,
    "explanation": "ケイ素（Si、シリコン）は砂や水晶の主成分である二酸化ケイ素として地球の地殻に豊富に存在し、高純度に精製して集積回路や太陽電池に使われます。",
    "hint": "英語名の「シリコン」はアメリカのハイテク産業集積地の地名にもなっています。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「ケイ素」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B1%E3%82%A4%E7%B4%A0#%E7%B2%BE%E8%A3%BD:~:text=%E9%9B%86%E7%A9%8D%E5%9B%9E%E8%B7%AF%E3%81%AB%E4%BD%BF%E7%94%A8%E3%81%99%E3%82%8B%E5%8D%8A%E5%B0%8E%E4%BD%93%E7%B4%A0%E5%AD%90%E7%94%A8%E3%81%AE%E8%B6%85%E9%AB%98%E7%B4%94%E5%BA%A6%E3%81%AE%E3%82%B1%E3%82%A4%E7%B4%A0%EF%BC%88%E7%B4%94%E5%BA%A611N%E4%BB%A5%E4%B8%8A%EF%BC%89%E3%81%AF"
    }
  },
  {
    "id": "sci-aluminum-earth",
    "category": "科学",
    "prompt": "地球の地殻を構成する金属元素の中で、\n質量の割合が最も大きいものは？",
    "choices": [
      "鉄",
      "アルミニウム",
      "マグネシウム",
      "カルシウム"
    ],
    "answer": 1,
    "explanation": "地球の地殻に含まれる元素は質量比で酸素、ケイ素に次いで3番目がアルミニウム（約8%）であり、金属元素としては鉄を上回り第1位です。",
    "hint": "軽くて加工しやすく、1円玉や飲料缶、航空機の機体などに使われます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「アルミニウム」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%AB%E3%83%9F%E3%83%8B%E3%82%A6%E3%83%A0#%E6%A4%8D%E7%89%A9%E3%81%B8%E3%81%AE%E5%BD%B1%E9%9F%BF:~:text=%E5%9C%B0%E6%AE%BB%E3%82%92%E6%A7%8B%E6%88%90%E3%81%99%E3%82%8B%E5%85%83%E7%B4%A0%E3%81%A8%E3%81%97%E3%81%A6%E3%81%AF%E9%85%B8%E7%B4%A0"
    }
  },
  {
    "id": "sci-copper-verdigris",
    "category": "科学",
    "prompt": "銅が空気中の水分や二酸化炭素と反応し、\n表面にできる青緑色のさびを何という？",
    "choices": [
      "緑青",
      "白華",
      "黒さび",
      "赤さび"
    ],
    "answer": 0,
    "explanation": "銅の表面にできる青緑色の皮膜は緑青（ろくしょう）と呼ばれ、内部の腐食を防ぐ保護膜の役割を果たします。自由の女神像や銅屋根の独特の色の正体です。",
    "hint": "アメリカの自由の女神像や古いお寺の銅屋根が青緑色に見える原因です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「緑青」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B7%91%E9%9D%92#%E5%8C%96%E5%AD%A6:~:text=%E9%85%B8%E7%B4%A0%E3%83%BB%E4%BA%8C%E9%85%B8%E5%8C%96%E7%82%AD%E7%B4%A0%E3%83%BB%E6%B0%B4%E5%88%86%E3%83%BB%E5%A1%A9%E5%88%86%E3%81%AA%E3%81%A9%E3%81%A8%E5%8F%8D%E5%BF%9C%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7%E9%87%91%E5%B1%9E%E4%B8%8A%E3%81%AB%E7%94%9F%E6%88%90%E3%81%95%E3%82%8C%E3%82%8B%E9%9D%92%E7%B7%91%E8%89%B2%E3%81%AE%E9%8A%85%E5%A1%A9%E3%81%8C"
    }
  },
  {
    "id": "sci-flame-test-sodium",
    "category": "科学",
    "prompt": "ナトリウムを含む物質を炎に入れたとき、\n観察される炎色反応の色はどれ？",
    "choices": [
      "黄色",
      "赤色",
      "赤紫色",
      "青緑色"
    ],
    "answer": 0,
    "explanation": "ナトリウムの炎色反応は鮮やかな黄色を示します。みそ汁が吹きこぼれてガスコンロの炎が一瞬オレンジがかった明るい色に変わるのも食塩中のナトリウムの働きです。",
    "hint": "トンネル内の照明に使われてきたナトリウムランプと同じ色です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「炎色反応」",
      "url": "https://ja.wikipedia.org/wiki/%E7%82%8E%E8%89%B2%E5%8F%8D%E5%BF%9C#%E3%81%9D%E3%81%AE%E4%BB%96:~:text=%E3%83%8A%E3%83%88%E3%83%AA%E3%82%A6%E3%83%A0%E3%81%AF%E7%82%8E%E8%89%B2%E5%8F%8D%E5%BF%9C%E3%81%8C%E8%B5%B7%E3%81%93%E3%82%8A%E6%98%93%E3%81%8F"
    }
  },
  {
    "id": "sci-potassium-symbol",
    "category": "科学",
    "prompt": "元素記号「K」で表され、植物の三大栄養素の\nひとつにも数えられる元素は？",
    "choices": [
      "ケイ素",
      "カルシウム",
      "カリウム",
      "クリプトン"
    ],
    "answer": 2,
    "explanation": "カリウムの元素記号「K」はラテン語の「kalium」に由来します。窒素・リンと並ぶ植物の三大栄養素であり、バナナなどの食品にも多く含まれます。",
    "hint": "英語では「ポタシウム（Potassium）」と呼ばれ、肥料の三要素の「加里」に当たります。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「カリウム」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%AA%E3%82%A6%E3%83%A0#%E8%82%A5%E6%96%99:~:text=%E3%82%AB%E3%83%AA%E3%82%A6%E3%83%A0%E3%82%A4%E3%82%AA%E3%83%B3%E3%81%AF%E6%A4%8D%E7%89%A9%E3%81%AB%E3%81%A8%E3%81%A3%E3%81%A6%E9%87%8D%E8%A6%81%E3%81%AA%E4%B8%BB%E8%A6%81%E6%A0%84%E9%A4%8A%E5%85%83%E7%B4%A0%E3%81%AE%E3%81%B2%E3%81%A8%E3%81%A4%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "sci-nihonium-113",
    "category": "科学",
    "prompt": "日本の理化学研究所のチームが発見し命名した、\n原子番号113の元素はどれ？",
    "choices": [
      "ジャポニウム",
      "ニホニウム",
      "ヤマトニウム",
      "リケニウム"
    ],
    "answer": 1,
    "explanation": "原子番号113のニホニウム（Nh）は、理化学研究所の森田浩介博士らの研究グループが合成に成功し、2016年にアジアで初めて命名された元素です。",
    "hint": "元素記号は「Nh」で、日本の国名の読み方がそのまま取り入れられました。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「ニホニウム」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8B%E3%83%9B%E3%83%8B%E3%82%A6%E3%83%A0#%E6%AD%B4%E5%8F%B2:~:text=2004%E5%B9%B4%EF%BC%88%E5%B9%B3%E6%88%9016%E5%B9%B4%EF%BC%899%E6%9C%8828%E6%97%A5%E3%81%AB%E6%97%A5%E6%9C%AC%E3%81%AE%E7%90%86%E5%8C%96%E5%AD%A6%E7%A0%94%E7%A9%B6%E6%89%80%E3%81%AF"
    }
  },
  {
    "id": "sci-periodic-table-mendeleev",
    "category": "科学",
    "prompt": "1869年に元素の周期律を見出し、\n現在の周期表の基礎を築いたロシアの化学者は？",
    "choices": [
      "アメデオ・アヴォガドロ",
      "ジョン・ドルトン",
      "ドミトリ・メンデレーエフ",
      "アントワーヌ・ラヴォアジエ"
    ],
    "answer": 2,
    "explanation": "メンデレーエフは当時知られていた元素を原子量順に並べて周期表を作成し、空欄とした未発見元素の性質まで見事に予言しました。",
    "hint": "原子番号101番の元素の名前の由来にもなったロシアの科学者です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「ドミトリ・メンデレーエフ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%89%E3%83%9F%E3%83%88%E3%83%AA%E3%83%BB%E3%83%A1%E3%83%B3%E3%83%87%E3%83%AC%E3%83%BC%E3%82%A8%E3%83%95#%E7%B5%8C%E6%AD%B4:~:text=1869%E5%B9%B4%E3%81%AE3%E6%9C%886%E6%97%A5%E3%81%AB%E3%83%AD%E3%82%B7%E3%82%A2,%D0%96%D0%A0%D0%A4%D0%A5%D0%9E%E3%80%8F%E8%AA%8C%E3%81%AB%E6%8E%B2%E8%BC%89%E3%81%95%E3%82%8C"
    }
  },
  {
    "id": "sci-isotope-neutrons",
    "category": "科学",
    "prompt": "同じ元素でありながら質量数が異なる\n「同位体」同士で、数が違う粒子は？",
    "choices": [
      "陽子",
      "中性子",
      "光子",
      "電子"
    ],
    "answer": 1,
    "explanation": "同位体（アイソトープ）は原子番号（陽子の数）が同じで、原子核に含まれる中性子の数だけが異なります。年代測定に使う炭素14などが代表例です。",
    "hint": "原子核の中で陽子と一緒に入っている、電気を帯びていない粒子です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「同位体」",
      "url": "https://ja.wikipedia.org/wiki/%E5%90%8C%E4%BD%8D%E4%BD%93#:~:text=%E3%82%82%E3%81%AE%E3%81%AE%E4%B8%AD%E6%80%A7%E5%AD%90%E6%95%B0%EF%BC%88%E8%B3%AA%E9%87%8F%E6%95%B0%20A%20%2D%20%E5%8E%9F%E5%AD%90%E7%95%AA%E5%8F%B7%20Z%EF%BC%89%E3%81%8C%E7%95%B0%E3%81%AA%E3%82%8B%E6%A0%B8%E7%A8%AE%E3%81%AE%E9%96%A2%E4%BF%82%E3%82%92%E3%81%84%E3%81%86%E3%80%82"
    }
  },
  {
    "id": "sci-ph-neutral",
    "category": "科学",
    "prompt": "25℃の水溶液において「中性」を示す\npH（水素イオン指数）の値はいくつ？",
    "choices": [
      "0",
      "5",
      "7",
      "10"
    ],
    "answer": 2,
    "explanation": "25℃の水溶液ではpH7が中性で、それより小さいほど酸性が強く、大きいほどアルカリ性（塩基性）が強くなります。",
    "hint": "0から14までの目盛りで、ちょうど真ん中にあたる数字です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「水素イオン指数」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B0%B4%E7%B4%A0%E3%82%A4%E3%82%AA%E3%83%B3%E6%8C%87%E6%95%B0#%E6%A6%82%E8%A6%81:~:text=%E6%B0%B4%E6%BA%B6%E6%B6%B2%E3%81%AEpH%E3%81%8C7%E3%82%88%E3%82%8A%E5%B0%8F%E3%81%95%E3%81%84%E3%81%A8%E3%81%8D%E3%81%AF%E9%85%B8%E6%80%A7"
    }
  },
  {
    "id": "sci-litmus-acid",
    "category": "科学",
    "prompt": "レモン汁などの酸性の水溶液をつけたとき、\n青色リトマス試験紙は何色に変化する？",
    "choices": [
      "紫色",
      "無色",
      "黄緑色",
      "赤色"
    ],
    "answer": 3,
    "explanation": "青色リトマス試験紙は酸性の水溶液で赤色に変化します。反対に、赤色リトマス試験紙はアルカリ性の水溶液につけると青色になります。",
    "hint": "信号機の「止まれ」や梅干しの色を思い浮かべてみてください。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「リトマス試験紙」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AA%E3%83%88%E3%83%9E%E3%82%B9%E8%A9%A6%E9%A8%93%E7%B4%99#%E6%A6%82%E8%A6%81:~:text=%E3%83%AA%E3%83%88%E3%83%9E%E3%82%B9%E3%81%AE%E6%B0%B4%E6%BA%B6%E6%B6%B2%E3%81%AB%E6%B5%B8%E3%81%97%E3%81%9F%E3%82%8D%E7%B4%99%E3%82%92%E4%B9%BE%E7%87%A5%E3%81%95%E3%81%9B%E3%81%9F%E7%89%A9%E3%81%8C%E3%83%AA%E3%83%88%E3%83%9E%E3%82%B9%E8%A9%A6%E9%A8%93%E7%B4%99%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "sci-phenolphthalein-base",
    "category": "科学",
    "prompt": "アルカリ性の水溶液に加えると、\n無色から赤色（濃いピンク）に変化する指示薬は？",
    "choices": [
      "ヨウ素液",
      "BTB溶液",
      "ベネジクト液",
      "フェノールフタレイン"
    ],
    "answer": 3,
    "explanation": "フェノールフタレイン溶液は酸性・中性では無色透明ですが、アルカリ性になると鮮やかな赤色に変わるため、中和滴定などの実験でよく使われます。",
    "hint": "アンモニアの噴水実験で水を鮮やかな赤色に変えるために使われる長い名前の試薬です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「フェノールフタレイン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A7%E3%83%8E%E3%83%BC%E3%83%AB%E3%83%95%E3%82%BF%E3%83%AC%E3%82%A4%E3%83%B3#:~:text=%E5%BC%B7%E5%A1%A9%E5%9F%BA%E3%82%92%E7%94%A8%E3%81%84%E3%81%9F%E4%B8%AD%E5%92%8C%E6%BB%B4%E5%AE%9A%E3%81%AE%E3%81%BB%E3%81%8B%E3%80%81%E5%8C%96%E5%AD%A6%E9%A0%98%E5%9F%9F%E3%81%A7%E7%94%A8%E3%81%84%E3%82%89%E3%82%8C%E3%82%8B%E4%BB%A3%E8%A1%A8%E7%9A%84%E3%81%AA%E9%85%B8%E5%A1%A9%E5%9F%BA%E6%8C%87%E7%A4%BA%E8%96%AC%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "sci-limewater-co2",
    "category": "科学",
    "prompt": "二酸化炭素を通すと水に溶けない物質ができ、\n白く濁る性質で検出に使われる水溶液は？",
    "choices": [
      "過酸化水素水",
      "石灰水",
      "アンモニア水",
      "食塩水"
    ],
    "answer": 1,
    "explanation": "石灰水（水酸化カルシウム水溶液）に二酸化炭素を通すと、水に溶けにくい炭酸カルシウムの微粒子が生じるため白く濁ります。",
    "hint": "小学校の理科で、ストローで息を吹き込んで白く濁るか確かめる実験でおなじみです。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「水酸化カルシウム」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B0%B4%E9%85%B8%E5%8C%96%E3%82%AB%E3%83%AB%E3%82%B7%E3%82%A6%E3%83%A0#%E4%BA%8C%E9%85%B8%E5%8C%96%E7%82%AD%E7%B4%A0%E3%81%A8%E3%81%AE%E5%8F%8D%E5%BF%9C%E3%83%BB%E5%A4%89%E5%8C%96:~:text=%E6%B0%B4%E9%85%B8%E5%8C%96%E3%82%AB%E3%83%AB%E3%82%B7%E3%82%A6%E3%83%A0%E3%81%8C%E9%A3%BD%E5%92%8C%E3%81%97%E3%81%9F%E6%B0%B4%E6%BA%B6%E6%B6%B2%E3%81%AF%E7%9F%B3%E7%81%B0%E6%B0%B4%20(Lime%20water)%20%E3%81%A8%E5%91%BC%E3%81%B0%E3%82%8C"
    }
  },
  {
    "id": "sci-sublimation",
    "category": "科学",
    "prompt": "物質が液体の状態を経ずに、\n固体から直接気体へ変化する現象を何という？",
    "choices": [
      "蒸発",
      "凝縮",
      "融解",
      "昇華"
    ],
    "answer": 3,
    "explanation": "固体が液体にならず直接気体になる変化（およびその逆）を昇華といいます。ドライアイスやヨウ素、防虫剤のナフタレンなどが身近な例です。",
    "hint": "衣類用防虫剤がいつの間にか小さくなって消えていく現象も同じ言葉で表します。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「昇華 (化学)」",
      "url": "https://ja.wikipedia.org/wiki/%E6%98%87%E8%8F%AF_(%E5%8C%96%E5%AD%A6)#%E6%98%87%E8%8F%AF%E3%81%A8%E7%89%A9%E8%B3%AA:~:text=%EF%BC%88%E3%83%89%E3%83%A9%E3%82%A4%E3%82%A2%E3%82%A4%E3%82%B9%EF%BC%89%E3%82%92%E6%94%BE%E7%BD%AE%E3%81%99%E3%82%8C%E3%81%B0%E3%80%81%E6%B6%B2%E4%BD%93%E3%82%92%E7%B5%8C%E3%81%9A%E3%81%AB%E6%B0%97%E4%BD%93%E3%81%B8%E3%81%A8%E5%A4%89%E5%8C%96%E3%81%99%E3%82%8B%E3%81%AE%E3%81%8C%E8%A6%B3%E6%B8%AC%E3%81%A7%E3%81%8D%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-dry-ice-substance",
    "category": "科学",
    "prompt": "アイスクリームの保冷などに使われる\n「ドライアイス」は、何の気体を固めたもの？",
    "choices": [
      "水蒸気",
      "酸素",
      "窒素",
      "二酸化炭素"
    ],
    "answer": 3,
    "explanation": "ドライアイスは二酸化炭素（CO2）を冷却・加圧して固体にしたものです。常圧では約マイナス78.5℃で気体に戻り、水で濡れないため保冷に便利です。",
    "hint": "炭酸飲料のシュワシュワした泡の正体と同じ気体です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「ドライアイス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%89%E3%83%A9%E3%82%A4%E3%82%A2%E3%82%A4%E3%82%B9#%E8%A3%BD%E9%80%A0%E6%96%B9%E6%B3%95%E3%81%A8%E6%97%A5%E6%9C%AC%E3%81%A7%E3%81%AE%E9%9C%80%E7%B5%A6:~:text=%E7%B2%BE%E8%A3%BD%E3%81%95%E3%82%8C%E3%81%9F%E6%B0%97%E4%BD%93%E3%81%AE%E4%BA%8C%E9%85%B8%E5%8C%96%E7%82%AD%E7%B4%A0%E3%82%92%E3%80%81%E5%8A%A0%E5%9C%A7%E5%9C%A7%E7%B8%AE%E3%81%97%E3%81%9F%E5%BE%8C%E3%81%AB%E5%86%B7%E5%8D%B4%E3%81%97%E3%81%A6%E6%B6%B2%E5%8C%96%E3%81%95%E3%81%9B%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-water-density-4c",
    "category": "科学",
    "prompt": "標準気圧の下で、純粋な水の密度が\n最も大きくなる温度はおよそ何℃？",
    "choices": [
      "約0℃",
      "約2℃",
      "約4℃",
      "約10℃"
    ],
    "answer": 2,
    "explanation": "水は1気圧の下で3.98℃（約4℃）のとき最も密度が大きくなります。そのため寒い冬でも湖底には約4℃の重い水がたまり、水中の生きものが越冬できます。",
    "hint": "凍る温度である0℃よりわずかに高く、冷蔵庫の冷蔵室に近い温度です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「水」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B0%B4#:~:text=%E6%B6%B2%E4%BD%93%E3%81%A7%E3%81%AF%E3%81%82%E3%82%8B%E3%81%8C%E6%B8%A9%E5%BA%A6%E3%81%8C%E4%BD%8E%E3%81%8F%E3%80%81%E3%81%8B%E3%81%A4%E5%87%9D%E5%9B%BA%E3%81%97%E3%81%A6%E6%B0%B7%E3%81%AB%E3%81%AF%E3%81%AA%E3%81%A3%E3%81%A6%E3%81%84%E3%81%AA%E3%81%84%E3%82%82%E3%81%AE%E3%82%92%E8%A8%80%E3%81%86%E3%80%82"
    }
  },
  {
    "id": "sci-ice-floats",
    "category": "科学",
    "prompt": "多くの物質と異なり、水が凍って氷になると\n水に浮くようになる主な理由は？",
    "choices": [
      "冷えると質量が軽くなるから",
      "氷の中に空気が必ず入るから",
      "表面張力が急に大きくなるから",
      "体積が増えて密度が小さくなるから"
    ],
    "answer": 3,
    "explanation": "水分子が氷の結晶を作ると水素結合によってすき間の多い規則的な構造になるため、液体の水より体積が約1割増えて密度が小さくなり水に浮きます。",
    "hint": "冷凍庫でペットボトルの水を満タンのまま凍らせると膨らむ現象が手がかりです。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「氷」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B0%B7#%E6%B0%B7%E3%81%AE%E7%89%B9%E5%BE%B4:~:text=%E7%89%B9%E3%81%AB%E3%80%81%E6%A5%B5%E3%82%81%E3%81%A6%E9%AB%98%E3%81%84%E5%9C%A7%E5%8A%9B%E4%B8%8B%E3%81%A7%E3%81%AF%E3%80%81%E6%B0%B4%E7%B4%A0%E7%B5%90%E5%90%88%E3%81%8C%E7%B8%AE%E3%82%93%E3%81%A7%E6%B0%B4%E5%88%86%E5%AD%90%E3%81%AE%E9%85%8D%E5%88%97%E3%81%8C%E5%A4%89%E3%82%8F%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-catalyst-role",
    "category": "科学",
    "prompt": "化学反応の速度を速めるものの、\n反応の前後で自身は変化しない物質を何という？",
    "choices": [
      "電解質",
      "溶媒",
      "単体",
      "触媒"
    ],
    "answer": 3,
    "explanation": "触媒は反応に必要な活性化エネルギーを下げることで化学反応を進みやすくします。車の排ガス浄化装置や生物の体内で働く酵素もその一種です。",
    "hint": "過酸化水素水から酸素を素早く発生させるときに加える二酸化マンガンが代表例です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「触媒」",
      "url": "https://ja.wikipedia.org/wiki/%E8%A7%A6%E5%AA%92#:~:text=%E4%B8%80%E8%88%AC%E3%81%AB%E7%89%B9%E5%AE%9A%E3%81%AE%E5%8C%96%E5%AD%A6%E5%8F%8D%E5%BF%9C%E3%81%AE%E5%8F%8D%E5%BF%9C%E9%80%9F%E5%BA%A6%E3%82%92%E9%80%9F%E3%82%81%E3%82%8B%E7%89%A9%E8%B3%AA%E3%81%A7"
    }
  },
  {
    "id": "sci-electrolysis-water",
    "category": "科学",
    "prompt": "水を電気分解したとき、陰極に出る水素と\n陽極に出る酸素の体積比はいくつ？",
    "choices": [
      "1対1",
      "2対1",
      "1対2",
      "3対1"
    ],
    "answer": 1,
    "explanation": "水の化学式はH2Oであり、電気分解の反応式は「2H2O → 2H2 + O2」となるため、発生する気体の体積は常に水素2に対して酸素1の割合になります。",
    "hint": "水の化学式「H2O」に含まれる水素原子と酸素原子の個数の比と同じです。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「電気分解」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9B%BB%E6%B0%97%E5%88%86%E8%A7%A3#%E7%94%A8%E9%80%94:~:text=%E7%B4%94%E9%8A%85%E3%82%92%E9%99%B0%E6%A5%B5%E3%81%A8%E3%81%97%E3%81%A6%E7%A1%AB%E9%85%B8%E9%8A%85%E6%B0%B4%E6%BA%B6%E6%B6%B2%E4%B8%AD%E3%81%A7%E9%9B%BB%E6%B0%97%E5%88%86%E8%A7%A3%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%81%AB%E3%82%88%E3%82%8A"
    }
  },
  {
    "id": "sci-neutralization-salt",
    "category": "科学",
    "prompt": "酸とアルカリ（塩基）が反応して互いの性質を\n打ち消し合い、水と塩ができる反応は？",
    "choices": [
      "中和",
      "重合",
      "加水分解",
      "還元"
    ],
    "answer": 0,
    "explanation": "酸の水素イオンとアルカリの水酸化物イオンが結びついて水ができ、残りのイオンから「塩（えん）」が生じる反応を中和といいます。",
    "hint": "塩酸と水酸化ナトリウム水溶液を混ぜて食塩水ができる反応を指す二文字の言葉です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「中和 (化学)」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%AD%E5%92%8C_(%E5%8C%96%E5%AD%A6)#%E9%85%B8%E3%81%A8%E3%82%A2%E3%83%AB%E3%82%AB%E3%83%AA:~:text=%E4%B8%80%E8%88%AC%E7%9A%84%E3%81%AB%E3%80%81%E5%A1%A9%E5%9F%BA%E3%81%AF%E3%80%81%E6%B0%B4%E9%85%B8%E5%8C%96%E7%89%A9%E3%82%A4%E3%82%AA%E3%83%B3"
    }
  },
  {
    "id": "sci-ammonia-smell",
    "category": "科学",
    "prompt": "強い刺激臭があり水に極めてよく溶け、\n噴水実験でも知られるアルカリ性の気体は？",
    "choices": [
      "アンモニア",
      "硫化水素",
      "塩化水素",
      "メタン"
    ],
    "answer": 0,
    "explanation": "アンモニア（NH3）は空気より軽く水に非常に溶けやすいため、フラスコ内に水を入れると急激に減圧して水を勢いよく吸い上げる噴水実験ができます。",
    "hint": "肥料の原料として重要で、化学式は「NH3」で表されます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「アンモニア」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%B3%E3%83%A2%E3%83%8B%E3%82%A2#%E3%82%A2%E3%83%B3%E3%83%A2%E3%83%8B%E3%82%A2%E6%B0%B4:~:text=%E3%82%A2%E3%83%B3%E3%83%A2%E3%83%8B%E3%82%A2%E3%81%AF%E6%B0%B4%E3%81%AB%E5%AF%BE%E3%81%97%E3%81%8B%E3%81%AA%E3%82%8A%E7%99%BA%E7%86%B1%E7%9A%84%EF%BC%88%E3%81%99%E3%81%B9%E3%81%A6%E3%81%AE%E6%B0%97%E4%BD%93%E3%81%AE%E6%BA%B6%E8%A7%A3%E7%86%B1%E3%81%AF%E7%99%BA%E7%86%B1%E7%9A%84%E3%81%A7%E3%81%82%E3%82%8B%E3%81%8C%EF%BC%89%E3%81%AB%E6%BA%B6%E8%A7%A3%E3%81%97"
    }
  },
  {
    "id": "sci-stainless-steel-alloy",
    "category": "科学",
    "prompt": "さびにくい合金「ステンレス鋼」を作るため、\n主成分の鉄に必ず混ぜられる金属元素は？",
    "choices": [
      "銅",
      "クロム",
      "スズ",
      "マグネシウム"
    ],
    "answer": 1,
    "explanation": "ステンレス鋼は鉄にクロムを10.5%以上加えた合金です。クロムが空気中の酸素と結びついて表面に極薄の保護膜（不動態皮膜）を作るためさびにくくなります。",
    "hint": "元素記号「Cr」で表され、表面に目に見えない薄い保護膜を作ってさびを防ぎます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「ステンレス鋼」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B9%E3%83%86%E3%83%B3%E3%83%AC%E3%82%B9%E9%8B%BC#%E5%8E%9F%E6%96%99:~:text=%E5%90%88%E9%87%91%E5%85%83%E7%B4%A0%E3%81%A8%E3%81%97%E3%81%A6%E5%A4%A7%E9%87%8F%E3%81%AE%E3%82%AF%E3%83%AD%E3%83%A0%E3%82%92%E5%BF%85%E8%A6%81%E3%81%A8%E3%81%97"
    }
  },
  {
    "id": "sci-bronze-alloy",
    "category": "科学",
    "prompt": "銅に主にどの金属を混ぜて作られる合金を\n「青銅（ブロンズ）」という？",
    "choices": [
      "亜鉛",
      "ニッケル",
      "鉛",
      "スズ"
    ],
    "answer": 3,
    "explanation": "青銅（ブロンズ）は銅を主成分としてスズを加えた合金です。古代から銅鏡や銅鐸、武器などに使われ、現在も銅像やオリンピックの銅メダルに用いられます。",
    "hint": "元素記号は「Sn」で、はんだの主成分や酒器にも使われるやわらかい金属です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「青銅」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9D%92%E9%8A%85#:~:text=%E9%8A%85Cu%20%E3%82%92%E4%B8%BB%E6%88%90%E5%88%86%E3%81%A8%E3%81%97%E3%81%A6%E3%82%B9%E3%82%BASn%20%E3%82%92%E5%90%AB%E3%82%80%E5%90%88%E9%87%91%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-brass-alloy",
    "category": "科学",
    "prompt": "日本の五円硬貨やトランペットなどに使われる\n「黄銅（真鍮）」は、銅と何の合金？",
    "choices": [
      "アルミニウム",
      "ニッケル",
      "亜鉛",
      "スズ"
    ],
    "answer": 2,
    "explanation": "黄銅（真鍮・ブラス）は銅と亜鉛の合金で、美しい黄金色と加工のしやすさが特徴です。金管楽器の材料として親しまれ「ブラスバンド」の語源にもなりました。",
    "hint": "元素記号は「Zn」で、トタンのめっきや乾電池の材料にも使われる金属です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「黄銅」",
      "url": "https://ja.wikipedia.org/wiki/%E9%BB%84%E9%8A%85#%E6%97%A5%E6%9C%AC:~:text=%E6%97%A5%E6%9C%AC%E3%81%A7%E7%99%BA%E8%A1%8C%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E4%BA%94%E5%86%86%E7%A1%AC%E8%B2%A8"
    }
  },
  {
    "id": "sci-boiling-point-mountain",
    "category": "科学",
    "prompt": "標高の高い山の山頂でお湯を沸かすと、\n平地と比べて水の沸点はどうなる？",
    "choices": [
      "100℃より高くなる",
      "100℃より低くなる",
      "水は沸騰しなくなる",
      "平地と変わらず100℃のまま"
    ],
    "answer": 1,
    "explanation": "標高が高い場所では大気圧が低いため、水分子が気体として飛び出しやすくなり沸点が下がります。富士山頂（標高3,776m）では約88℃で沸騰します。",
    "hint": "山頂でご飯を炊くと芯が残りやすいのは、平地より低い温度で沸騰してしまうためです。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「沸点」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B2%B8%E7%82%B9#%E8%92%B8%E6%B0%97%E5%9C%A7%E6%9B%B2%E7%B7%9A%E3%81%A8%E6%B2%B8%E7%82%B9:~:text=%E6%A8%99%E9%AB%98%203000%20m%20%E3%81%AE%E5%B1%B1%E3%81%AE%E4%B8%8A%E3%81%A7%E3%81%AE%E6%B2%B8%E7%82%B9%E3%81%AF%2090%20%E2%84%83%20%E3%81%A8%E3%81%AA%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8C%E6%B0%B4%E3%81%AE%E8%92%B8%E6%B0%97%E5%9C%A7%E6%9B%B2%E7%B7%9A%E3%81%8B%E3%82%89%E5%88%86%E3%81%8B%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-brownian-motion",
    "category": "科学",
    "prompt": "水中の微粒子が周囲の水分子にぶつかることで、\n不規則に動き続ける現象を何という？",
    "choices": [
      "ブラウン運動",
      "単振動",
      "等速直線運動",
      "対流運動"
    ],
    "answer": 0,
    "explanation": "植物学者ロバート・ブラウンが花粉から出た微粒子の動きを観察したことから名付けられました。のちにアインシュタインが理論的に説明し分子の実在を示しました。",
    "hint": "1827年にイギリスの植物学者が顕微鏡で発見した、人名にちなむ現象です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「ブラウン運動」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%96%E3%83%A9%E3%82%A6%E3%83%B3%E9%81%8B%E5%8B%95#%E6%A6%82%E8%A6%81:~:text=%E6%B0%B4%E3%81%AE%E6%B5%B8%E9%80%8F%E5%9C%A7%E3%81%A7%E7%A0%B4%E8%A3%82%E3%81%97%E3%81%9F%E8%8A%B1%E7%B2%89%E3%81%8B%E3%82%89%E6%B0%B4%E4%B8%AD%E3%81%AB%E6%B5%81%E5%87%BA%E3%81%97%E6%B5%AE%E9%81%8A%E3%81%97%E3%81%9F%E5%BE%AE%E7%B2%92%E5%AD%90%E3%82%92"
    }
  },
  {
    "id": "sci-avogadro-number",
    "category": "科学",
    "prompt": "物質量1モルあたりに含まれる粒子の数\n（約6.02×10の23乗個）を表す定数は？",
    "choices": [
      "ボルツマン定数",
      "アボガドロ定数",
      "プランク定数",
      "気体定数"
    ],
    "answer": 1,
    "explanation": "アボガドロ定数は1モルの物質に含まれる原子や分子などの個数を表す基本物理定数で、イタリアの科学者アメデオ・アヴォガドロにちなんで名付けられました。",
    "hint": "同温・同圧・同体積の気体には同数の分子が含まれる法則を唱えた科学者の名が付いています。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「アボガドロ定数」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%9C%E3%82%AC%E3%83%89%E3%83%AD%E5%AE%9A%E6%95%B0#:~:text=%E3%81%AE%E5%8D%98%E4%BD%8D%E3%83%A2%E3%83%AB(mol)%E3%82%92%E5%AE%9A%E7%BE%A9%E3%81%99%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AB%E7%94%A8%E3%81%84%E3%82%89%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-inertia-law",
    "category": "科学",
    "prompt": "物体に外から力が働かない限り、静止や\n等速直線運動を続けようとする性質は？",
    "choices": [
      "展性",
      "慣性",
      "弾性",
      "粘性"
    ],
    "answer": 1,
    "explanation": "物体が今の運動状態を保ち続けようとする性質を慣性といいます。急ブレーキをかけた電車の中で体が前につんのめるのは、体がそのまま進み続けようとするためです。",
    "hint": "だるま落としやテーブルクロス引きが成功する理由を説明する物理の性質です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「慣性」",
      "url": "https://ja.wikipedia.org/wiki/%E6%85%A3%E6%80%A7#:~:text=%E5%9F%BA%E6%BA%96%E6%85%A3%E6%80%A7%E7%B3%BB%E3%81%AB%E5%AF%BE%E3%81%99%E3%82%8B%E9%81%8B%E5%8B%95%E7%8A%B6%E6%85%8B%E3%82%92%E4%B8%80%E5%AE%9A%E3%81%AB%E4%BF%9D%E3%81%A4%EF%BC%88%E7%AD%89%E9%80%9F%E7%9B%B4%E7%B7%9A%E9%81%8B%E5%8B%95%E3%81%99%E3%82%8B%EF%BC%89%E3%80%82"
    }
  },
  {
    "id": "sci-action-reaction",
    "category": "科学",
    "prompt": "物体AがBに力を加えると、BもAに同じ大きさで\n反対向きの力を返すという法則は？",
    "choices": [
      "慣性の法則",
      "エネルギー保存の法則",
      "作用・反作用の法則",
      "万有引力の法則"
    ],
    "answer": 2,
    "explanation": "ニュートンの運動の第3法則である作用・反作用の法則は、2つの物体間に働く力が必ず対になることを示します。ロケットがガスを噴射して進む原理もこれです。",
    "hint": "壁を手で押すと、自分の体も壁から押し返される関係を表す法則です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「運動の第3法則」",
      "url": "https://ja.wikipedia.org/wiki/%E9%81%8B%E5%8B%95%E3%81%AE%E7%AC%AC3%E6%B3%95%E5%89%87#%E5%AE%9A%E7%BE%A9:~:text=%E3%81%93%E3%81%AE%E6%B3%95%E5%89%87%E3%81%AF%E3%80%8C%E4%BD%9C%E7%94%A8%E3%83%BB%E5%8F%8D%E4%BD%9C%E7%94%A8%E3%81%AE%E6%B3%95%E5%89%87%E3%80%8D%E3%81%A8%E3%82%82%E3%81%84%E3%81%86"
    }
  },
  {
    "id": "sci-archimedes-buoyancy",
    "category": "科学",
    "prompt": "「流体中の物体は、押しのけた流体の重さと\n同じ大きさの浮力を受ける」という原理は？",
    "choices": [
      "フェルマーの原理",
      "アルキメデスの原理",
      "ホイヘンスの原理",
      "パスカルの原理"
    ],
    "answer": 1,
    "explanation": "古代ギリシャの数学者・物理学者アルキメデスが発見した浮力の原理です。鉄でできた巨大な船が海に浮かぶのも、船体が大量の水を押しのけて大きな浮力を得るためです。",
    "hint": "入浴中にあふれたお湯を見て「エウレカ（わかった！）」と叫んだ逸話で有名な学者の名です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「アルキメデスの原理」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%AB%E3%82%AD%E3%83%A1%E3%83%87%E3%82%B9%E3%81%AE%E5%8E%9F%E7%90%86#:~:text=%E7%89%A9%E4%BD%93%E3%81%8C%E6%B2%88%E3%82%80%E3%81%93%E3%81%A8%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E6%B0%B4%E3%82%92%E6%8A%BC%E3%81%97%E3%81%AE%E3%81%91%E3%81%A6%E3%81%84%E3%82%8B%E9%A0%98%E5%9F%9F%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E6%B0%B4%E3%81%AE%E8%B3%AA%E9%87%8F%E3%81%8C%E5%8F%8A%E3%81%BC%E3%81%99%E9%87%8D%E5%8A%9B%E3%81%A8%E5%90%8C%E3%81%98%E5%A4%A7%E3%81%8D%E3%81%95"
    }
  },
  {
    "id": "sci-pascal-principle",
    "category": "科学",
    "prompt": "密閉容器内の流体の一部にかけた圧力が、\n全体のあらゆる部分に等しく伝わる原理は？",
    "choices": [
      "ボイルの法則",
      "アルキメデスの原理",
      "シャルルの法則",
      "パスカルの原理"
    ],
    "answer": 3,
    "explanation": "パスカルの原理を利用すると、小さな面積に加えた小さな力で大きな面積に巨大な力を生み出せます。自動車の油圧ブレーキや油圧ジャッキなどに応用されています。",
    "hint": "気圧の単位「hPa」の由来にもなったフランスの思想家・科学者の名が付いています。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「パスカルの原理」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%82%B9%E3%82%AB%E3%83%AB%E3%81%AE%E5%8E%9F%E7%90%86#:~:text=%E3%83%96%E3%83%AC%E3%83%BC%E3%82%BA%E3%83%BB%E3%83%91%E3%82%B9%E3%82%AB%E3%83%AB%E3%81%AB%E3%82%88%E3%82%8B"
    }
  },
  {
    "id": "sci-bernoulli-principle",
    "category": "科学",
    "prompt": "理想流体の流れにおいて、流速が速い場所ほど\n圧力が低くなる関係を表した定理は？",
    "choices": [
      "ガウスの定理",
      "フェルマーの最終定理",
      "ベルヌーイの定理",
      "ピタゴラスの定理"
    ],
    "answer": 2,
    "explanation": "ベルヌーイの定理は流体のエネルギー保存則を表したもので、霧吹きが液体を吸い上げる仕組みやカーブボールの曲がり方、飛行機の翼の揚力の説明にも関わります。",
    "hint": "スイスの数学者・物理学者ダニエルの姓が付いた流体力学の基本定理です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「ベルヌーイの定理」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%99%E3%83%AB%E3%83%8C%E3%83%BC%E3%82%A4%E3%81%AE%E5%AE%9A%E7%90%86#%E6%A6%82%E8%A6%81:~:text=%E3%83%99%E3%83%AB%E3%83%8C%E3%83%BC%E3%82%A4%E3%81%AE%E5%BC%8F%E3%81%AF%E6%B5%81%E4%BD%93%E3%81%AE%E9%80%9F%E3%81%95%E3%81%A8%E5%9C%A7%E5%8A%9B%E3%81%A8%E5%A4%96%E5%8A%9B%E3%81%AE%E3%83%9D%E3%83%86%E3%83%B3%E3%82%B7%E3%83%A3%E3%83%AB%E3%81%AE%E9%96%A2%E4%BF%82%E3%82%92%E8%A8%98%E8%BF%B0%E3%81%99%E3%82%8B%E5%BC%8F%E3%81%A7"
    }
  },
  {
    "id": "sci-hooke-law",
    "category": "科学",
    "prompt": "弾性限界内で、ばねの伸びは\n加えた力の大きさに比例するという法則は？",
    "choices": [
      "フックの法則",
      "オームの法則",
      "クーロンの法則",
      "ケプラーの法則"
    ],
    "answer": 0,
    "explanation": "イギリスの科学者ロバート・フックが発見した弾性の法則です。おもりを2倍にするとばねの伸びも2倍になる性質は、ばねばかりで重さを測る仕組みに使われます。",
    "hint": "顕微鏡でコルクを観察して「細胞（セル）」を名付けたことでも知られる科学者の名です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「フックの法則」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%83%83%E3%82%AF%E3%81%AE%E6%B3%95%E5%89%87#:~:text=%E3%81%B0%E3%81%AD%E3%81%AE%E4%BC%B8%E3%81%B3%E3%81%A8%E5%BC%BE%E6%80%A7%E9%99%90%E5%BA%A6%E4%BB%A5%E4%B8%8B%E3%81%AE%E8%8D%B7%E9%87%8D%E3%81%AF%E6%AD%A3%E6%AF%94%E4%BE%8B%E3%81%99%E3%82%8B%E3%81%A8%E3%81%84%E3%81%86%E8%BF%91%E4%BC%BC%E7%9A%84%E3%81%AA%E6%B3%95%E5%89%87%E3%80%82"
    }
  },
  {
    "id": "sci-ohm-law",
    "category": "科学",
    "prompt": "電気回路において、電圧が電流と\n電気抵抗の積に等しいことを表す基本法則は？",
    "choices": [
      "レンツの法則",
      "ジュールの法則",
      "キルヒホッフの法則",
      "オームの法則"
    ],
    "answer": 3,
    "explanation": "オームの法則は「電圧（V）＝電流（I）×抵抗（R）」で表される電気回路の最も基本的な法則です。電気抵抗の単位「Ω」は発見者ゲオルク・オームに由来します。",
    "hint": "電気抵抗の単位記号「Ω」の読み方と同じドイツの物理学者の名前です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「オームの法則」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%BC%E3%83%A0%E3%81%AE%E6%B3%95%E5%89%87#:~:text=%E9%9B%BB%E6%B0%97%E5%9B%9E%E8%B7%AF%E3%81%AE%E9%83%A8%E5%88%86%E3%81%AB%E6%B5%81%E3%82%8C%E3%82%8B%E9%9B%BB%E6%B5%81%E3%81%A8%E3%81%9D%E3%81%AE%E4%B8%A1%E7%AB%AF%E3%81%AE%E9%9B%BB%E4%BD%8D%E5%B7%AE%E3%81%AE%E9%96%A2%E4%BF%82%E3%82%92%E4%B8%BB%E5%BC%B5%E3%81%99%E3%82%8B%E6%B3%95%E5%89%87%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-doppler-effect",
    "category": "科学",
    "prompt": "救急車が近づくときはサイレンが高く、\n遠ざかるときは低く聞こえる現象は？",
    "choices": [
      "ドップラー効果",
      "光電効果",
      "チンダル現象",
      "ゼーベック効果"
    ],
    "answer": 0,
    "explanation": "音源や観測者が動くことで音の波長が見かけ上縮んだり伸びたりし、音の高さ（周波数）が変化して聞こえる現象をドップラー効果といいます。",
    "hint": "気象レーダーで雨雲の移動速度や風速を測る技術にも応用されている効果です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「ドップラー効果」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%89%E3%83%83%E3%83%97%E3%83%A9%E3%83%BC%E5%8A%B9%E6%9E%9C#:~:text=%E9%9F%B3%E6%B3%A2%E3%82%84%E9%9B%BB%E7%A3%81%E6%B3%A2%E3%81%AA%E3%81%A9%E3%81%AE%E6%B3%A2%E3%81%AE%E7%99%BA%E7%94%9F%E6%BA%90%EF%BC%88%E9%9F%B3%E6%BA%90%E3%83%BB%E5%85%89%E6%BA%90%E3%81%AA%E3%81%A9%EF%BC%89%E3%81%8C%E7%A7%BB%E5%8B%95%E3%81%97%E3%81%9F%E3%82%8A%E3%81%9D%E3%81%AE%E8%A6%B3%E6%B8%AC%E8%80%85%E3%81%8C%E7%A7%BB%E5%8B%95%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%81%AB%E3%82%88%E3%82%8A"
    }
  },
  {
    "id": "sci-sound-speed-air",
    "category": "科学",
    "prompt": "気温15℃の乾燥した空気中を\n音が伝わる速さは、秒速およそ何メートル？",
    "choices": [
      "約34メートル",
      "約150メートル",
      "約340メートル",
      "約1,500メートル"
    ],
    "answer": 2,
    "explanation": "15℃の乾燥空気中の音速は秒速約340m（時速約1,224km）です。気温が高いほど速くなり、雷が光ってから約3秒後に音が聞こえれば約1km先の落雷と推定できます。",
    "hint": "雷が光ってから3秒で音が届けば、およそ1キロメートル離れている計算になります。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「音速」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9F%B3%E9%80%9F#%E7%A9%BA%E6%B0%97%E4%B8%AD%E3%81%AE%E9%9F%B3%E9%80%9F:~:text=%E3%81%9D%E3%82%8C%E3%81%A7%E4%B8%80%E8%88%AC%E3%81%AB%E3%80%81%E9%9F%B3%E9%80%9F%E3%82%9215%E2%84%83%E3%81%A7%E7%A7%92%E9%80%9F340m%E3%81%A8%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "sci-sound-vacuum",
    "category": "科学",
    "prompt": "空気などの物質がない完全な真空中では、\n音はどのように伝わる？",
    "choices": [
      "低い音だけ伝わる",
      "空気中より速く伝わる",
      "空気中と同じ速さで伝わる",
      "まったく伝わらない"
    ],
    "answer": 3,
    "explanation": "音は空気や水、金属などの媒質が振動することで伝わる波（弾性波）です。そのため、振動を伝える物質が存在しない真空中では音は一切伝わりません。",
    "hint": "光と違って、音は空気や水など振動を受け渡す「媒質」が不可欠です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「音波」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9F%B3%E6%B3%A2#:~:text=%E3%81%A8%E3%81%AF%E3%80%81%E7%8B%AD%E7%BE%A9%E3%81%AB%E3%81%AF%E5%BC%BE%E6%80%A7%E6%B3%A2%E3%81%AE%E3%81%86%E3%81%A1%E7%A9%BA%E6%B0%97%E4%B8%AD%E3%82%92%E4%BC%9D%E6%92%AD%E3%81%99%E3%82%8B%E4%BA%BA%E9%96%93%E3%82%84%E5%8B%95%E7%89%A9%E3%81%AE%E5%8F%AF%E8%81%B4%E5%91%A8%E6%B3%A2%E6%95%B0%E3%81%AE%E7%96%8E%E5%AF%86%E6%B3%A2%E3%82%92%E3%81%95%E3%81%99%E3%80%82"
    }
  },
  {
    "id": "sci-light-speed",
    "category": "科学",
    "prompt": "真空中における光の速さは、\n秒速およそ何キロメートル？",
    "choices": [
      "約3,000キロメートル",
      "約3万キロメートル",
      "約30万キロメートル",
      "約300万キロメートル"
    ],
    "answer": 2,
    "explanation": "真空中の光速は正確に秒速29万9,792.458km（約30万km）で、1秒間に地球の赤道周囲（約4万km）を約7周半も進める速さです。",
    "hint": "1秒間に地球をおよそ7周半できる速さとしてよく例えられます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「光速」",
      "url": "https://ja.wikipedia.org/wiki/%E5%85%89%E9%80%9F#%E6%B8%AC%E8%B7%9D:~:text=%E5%85%89%E3%81%AF1%E7%A7%92%E9%96%93%E3%81%AB%E7%B4%8430%E4%B8%87%E3%82%AD%E3%83%AD%E3%83%A1%E3%83%BC%E3%83%88%E3%83%AB%E9%80%B2%E3%82%80%E3%81%9F%E3%82%81"
    }
  },
  {
    "id": "sci-refraction-straw",
    "category": "科学",
    "prompt": "水の入ったコップにストローを斜めに入れると\n折れ曲がって見える光の現象は？",
    "choices": [
      "偏光",
      "屈折",
      "干渉",
      "回折"
    ],
    "answer": 1,
    "explanation": "光は空気と水のように進む速さが異なる物質の境目を斜めに通るとき、進行方向が曲がります。この現象を光の屈折といい、メガネやカメラのレンズにも利用されます。",
    "hint": "水中と空気中で光の進む速さが変わるために境界で進路が曲がる現象です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「屈折」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B1%88%E6%8A%98#%E6%A6%82%E8%A6%81:~:text=%E5%B7%A6%E3%81%AE%E5%9B%B3%E3%81%AE%E3%82%88%E3%81%86%E3%81%AB%E3%80%81%E6%B0%B4%E4%B8%AD%E3%81%AB%E5%B7%AE%E3%81%97%E8%BE%BC%E3%82%93%E3%81%A0%E6%A3%92%E3%81%8C%E4%B8%8A%E6%96%B9%E3%81%AB%E6%9B%B2%E3%81%8C%E3%81%A3%E3%81%A6%E8%A6%8B%E3%81%88%E3%82%8B%E7%8F%BE%E8%B1%A1%E3%81%AF%E5%85%89%E3%81%AE%E5%B1%88%E6%8A%98%E3%81%A7%E8%AA%AC%E6%98%8E%E3%81%A7%E3%81%8D%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-prism-violet",
    "category": "科学",
    "prompt": "白色の太陽光を三角プリズムに通したとき、\n可視光の中で最も大きく屈折する色は？",
    "choices": [
      "紫色",
      "黄色",
      "緑色",
      "赤色"
    ],
    "answer": 0,
    "explanation": "可視光は波長が短い光ほどガラスなどでの屈折率が大きくなるため、波長の最も短い紫色が最も大きく曲がり、逆に波長の長い赤色は最も小さく曲がります。",
    "hint": "虹の七色のうち、最も内側に現れる波長の短い光の色です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「プリズム」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%97%E3%83%AA%E3%82%BA%E3%83%A0#%E6%A6%82%E8%A6%81:~:text=%E5%85%89%E3%81%AE%E6%B3%A2%E9%95%B7%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E7%95%B0%E3%81%AA%E3%82%8B%E3%81%9F%E3%82%81"
    }
  },
  {
    "id": "sci-rayleigh-scattering",
    "category": "科学",
    "prompt": "晴れた昼間の空が青く見える主な原因となる、\n波長の短い光が強く散乱される現象は？",
    "choices": [
      "ミー散乱",
      "レイリー散乱",
      "コンプトン散乱",
      "ラマン散乱"
    ],
    "answer": 1,
    "explanation": "太陽光が大気中の酸素や窒素の分子にぶつかると、波長の短い青い光ほど強く四方へ散らばる「レイリー散乱」が起こるため、昼間の空は青く見えます。",
    "hint": "アルゴンの発見でもノーベル物理学賞を受けたイギリスの物理学者の名が付いています。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「レイリー散乱」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AC%E3%82%A4%E3%83%AA%E3%83%BC%E6%95%A3%E4%B9%B1#%E5%A4%A7%E6%B0%97%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E3%83%AC%E3%82%A4%E3%83%AA%E3%83%BC%E6%95%A3%E4%B9%B1:~:text=%E6%97%A5%E4%B8%AD%E3%81%AE%E6%99%B4%E5%A4%A9%E6%99%82%E3%81%AB%E7%A9%BA%E3%81%8C%E9%9D%92%E3%81%8F%E8%A6%8B%E3%81%88%E3%82%8B%E3%81%AE%E3%81%AF%E3%80%81%E5%A4%AA%E9%99%BD%E5%85%89%E3%81%8C%E5%A4%A7%E6%B0%97%E4%B8%AD%E3%81%A7%E3%83%AC%E3%82%A4%E3%83%AA%E3%83%BC%E6%95%A3%E4%B9%B1%E3%82%92%E5%8F%97%E3%81%91%E3%82%8B%E3%81%9F%E3%82%81%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-absolute-zero",
    "category": "科学",
    "prompt": "理論上これ以上低くならない温度\n「絶対零度」は、摂氏およそ何℃？",
    "choices": [
      "約−100℃",
      "約−196℃",
      "約−273.15℃",
      "約−459.67℃"
    ],
    "answer": 2,
    "explanation": "絶対温度0ケルビン（0K）は摂氏マイナス273.15℃にあたります。この温度は物質を構成する原子や分子の熱運動が最小となる理論上の下限です。",
    "hint": "絶対温度（ケルビン）で0Kにあたり、華氏では約−459.67℉となる温度です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「絶対零度」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B5%B6%E5%AF%BE%E9%9B%B6%E5%BA%A6#%E6%AD%B4%E5%8F%B2:~:text=%E4%BA%8C%E4%BA%BA%E3%81%AE%E5%B0%8E%E3%81%8D%E5%87%BA%E3%81%97%E3%81%9F%E2%88%92273.15%E2%84%83%E3%81%8C%E7%B5%B6%E5%AF%BE%E9%9B%B6%E5%BA%A6%E3%81%A8%E3%81%97%E3%81%A6%E5%AE%9A%E3%82%81%E3%82%89%E3%82%8C%E3%81%9F"
    }
  },
  {
    "id": "sci-heat-transfer-radiation",
    "category": "科学",
    "prompt": "太陽の熱が真空の宇宙空間を通って\n地球に届くときの熱の伝わり方は？",
    "choices": [
      "対流",
      "放射",
      "気化",
      "伝導"
    ],
    "answer": 1,
    "explanation": "熱の伝わり方には伝導・対流・放射の3つがあり、真空中では物質を介さず電磁波（光や赤外線）としてエネルギーが運ばれる「放射（熱放射）」だけで熱が伝わります。",
    "hint": "たき火のそばで空気を介さずに赤外線などでじんわり暖かさを感じる仕組みと同じです。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「熱放射」",
      "url": "https://ja.wikipedia.org/wiki/%E7%86%B1%E6%94%BE%E5%B0%84#%E6%B4%BE%E7%94%9F%E7%9A%84%E3%81%AA%E6%B3%95%E5%89%87:~:text=%E5%AE%A4%E6%B8%A9%E3%81%A7%E3%81%AF%E4%B8%BB%E3%81%AB%E8%B5%A4%E5%A4%96%E7%B7%9A%E3%82%92%E6%94%BE%E5%B0%84%E3%81%97"
    }
  },
  {
    "id": "sci-pendulum-isochronism",
    "category": "科学",
    "prompt": "振れ幅が小さい単振り子の1往復の時間（周期）は、\n主に何によって決まる？",
    "choices": [
      "ひもの長さ",
      "おもりの重さ",
      "おもりの材質",
      "糸の太さ"
    ],
    "answer": 0,
    "explanation": "振り子の等時性により、振れ幅が小さければ周期はおもりの重さには関係なく、ひもの長さ（と重力加速度）だけで決まります。ガリレオ・ガリレイが見出しました。",
    "hint": "おもりを重くしても1往復の時間は変わりませんが、吊るす距離を変えると速さが変わります。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「振り子」",
      "url": "https://ja.wikipedia.org/wiki/%E6%8C%AF%E3%82%8A%E5%AD%90#%E5%9F%BA%E6%9C%AC%E5%8E%9F%E7%90%86:~:text=%E6%8C%AF%E3%82%8A%E5%AD%90%E3%81%AE%E6%8F%BA%E3%82%8C%E3%81%AE%E5%91%A8%E6%9C%9F%E3%81%AF%E3%80%81%E9%87%8D%E3%82%8A%E3%81%AE%E9%87%8D%E3%81%95%E3%82%84%E6%8C%AF%E5%B9%85%E3%81%AB%E9%96%A2%E4%BF%82%E3%81%AA%E3%81%8F%E4%B8%80%E5%AE%9A%E3%81%A7%E3%81%82%E3%82%8B%E3%81%A8%E3%81%BF%E3%81%AA%E3%81%99%E3%81%93%E3%81%A8%E3%81%8C%E3%81%A7%E3%81%8D%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-ac-dc-power",
    "category": "科学",
    "prompt": "一定時間ごとに電流の向きと大きさが\n周期的に入れ替わる電気の流れを何という？",
    "choices": [
      "直流",
      "交流",
      "渦電流",
      "静電気"
    ],
    "answer": 1,
    "explanation": "向きと大きさが周期的に変化する電流を交流（AC）といいます。変圧器で電圧を変えやすく送電ロスを抑えられるため、日本の家庭用電源（東日本50Hz・西日本60Hz）に使われています。",
    "hint": "乾電池から流れる「直流」と対になる言葉で、英語では「AC」と略されます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「交流」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BA%A4%E6%B5%81#:~:text=%E3%81%A8%E3%81%AF%E3%80%81%E6%99%82%E9%96%93%E3%81%AE%E7%B5%8C%E9%81%8E%E3%81%A8%E3%81%A8%E3%82%82%E3%81%AB%E5%91%A8%E6%9C%9F%E7%9A%84%E3%81%AB%E5%A4%A7%E3%81%8D%E3%81%95%E3%82%84%E5%90%91%E3%81%8D%E3%81%8C%E5%A4%89%E5%8C%96%E3%81%99%E3%82%8B%E9%9B%BB%E6%B5%81%E3%82%84%E9%9B%BB%E5%9C%A7%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "sci-fleming-left-hand",
    "category": "科学",
    "prompt": "磁界の中を流れる電流が受ける力の向きを\n調べるのに使われる法則は？",
    "choices": [
      "右ねじの法則",
      "フレミングの左手の法則",
      "クーロンの法則",
      "オームの法則"
    ],
    "answer": 1,
    "explanation": "左手の親指・人差し指・中指を互いに直角に広げると、中指が電流、人差し指が磁界、親指が力の向きを示します。モーターが回転する仕組みの理解に役立ちます。",
    "hint": "親指・人差し指・中指を直角に立て、「電・磁・力」の向きを確かめる法則です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「フレミングの左手の法則」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%83%AC%E3%83%9F%E3%83%B3%E3%82%B0%E3%81%AE%E5%B7%A6%E6%89%8B%E3%81%AE%E6%B3%95%E5%89%87#:~:text=%E7%A3%81%E5%A0%B4%E4%B8%AD%E3%81%AE%E5%B0%8E%E4%BD%93%E3%81%AB%E9%9B%BB%E6%B5%81%E3%81%8C%E6%B5%81%E3%82%8C%E3%82%8B%E3%81%A8%E3%81%8D%E3%81%AB%E3%81%9D%E3%81%AE%E5%B0%8E%E4%BD%93%E3%81%AB%E5%8A%9B%EF%BC%88%E3%83%AD%E3%83%BC%E3%83%AC%E3%83%B3%E3%83%84%E5%8A%9B%EF%BC%89%E3%81%8C%E4%BD%9C%E7%94%A8%E3%81%99%E3%82%8B%E7%8F%BE%E8%B1%A1%E3%81%AB%E3%81%8A%E3%81%84%E3%81%A6"
    }
  },
  {
    "id": "sci-superconductivity",
    "category": "科学",
    "prompt": "特定の金属や化合物を極低温まで冷やすと\n電気抵抗がゼロになる現象を何という？",
    "choices": [
      "超伝導",
      "圧電効果",
      "電磁誘導",
      "半導体効果"
    ],
    "answer": 0,
    "explanation": "ある転移温度以下に冷やすと電気抵抗が完全にゼロになり、強い磁場を作れる現象を超伝導といいます。医療用のMRI装置やリニアモーターカーに応用されています。",
    "hint": "リニアモーターカーの強力な磁石や病院のMRIにも使われている極低温の現象です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「超伝導」",
      "url": "https://ja.wikipedia.org/wiki/%E8%B6%85%E4%BC%9D%E5%B0%8E#:~:text=%E9%9B%BB%E6%B0%97%E6%8A%B5%E6%8A%97%E3%81%8C0%E3%81%B8%E8%BB%A2%E7%A7%BB%E3%81%99%E3%82%8B%E7%8F%BE%E8%B1%A1%E3%83%BB%E7%8A%B6%E6%85%8B%E3%82%92%E6%8C%87%E3%81%99%EF%BC%88%E3%81%93%E3%81%AE%E8%BB%A2%E7%A7%BB%E6%B8%A9%E5%BA%A6%E3%82%92%E8%B6%85%E4%BC%9D%E5%B0%8E%E8%BB%A2%E7%A7%BB%E6%B8%A9%E5%BA%A6%E3%81%A8%E5%91%BC%E3%81%B6%EF%BC%89%E3%80%82"
    }
  },
  {
    "id": "sci-friction-force",
    "category": "科学",
    "prompt": "接している2つの物体の間ですべりを\n妨げる向きに働く力を何という？",
    "choices": [
      "摩擦力",
      "張力",
      "弾性力",
      "浮力"
    ],
    "answer": 0,
    "explanation": "接触面ですべりを妨げる力を摩擦力といいます。私たちが地面を蹴って歩けたり、車のブレーキで止まれたりするのはこの力が働いているおかげです。",
    "hint": "氷の上で滑りやすいのは、靴底と氷の間のこの力がとても小さいためです。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「摩擦」",
      "url": "https://ja.wikipedia.org/wiki/%E6%91%A9%E6%93%A6#%E6%91%A9%E6%93%A6%E3%81%AE%E5%9F%BA%E7%A4%8E:~:text=%E4%BA%92%E3%81%84%E3%81%AB%E6%8E%A5%E3%81%99%E3%82%8B%E4%BA%8C%E3%81%A4%E3%81%AE%E7%89%A9%E4%BD%93%E3%81%8C%E6%8E%A5%E8%A7%A6%E9%9D%A2%E3%81%AB%E6%B2%BF%E3%81%A3%E3%81%A6%E7%9B%B8%E5%AF%BE%E7%9A%84%E3%81%AA%E9%81%8B%E5%8B%95%E3%82%92%E8%A1%8C%E3%81%86%E3%81%93%E3%81%A8%E3%82%92%E5%A6%A8%E3%81%92%E3%82%8B%E5%8A%9B%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-centrifugal-force",
    "category": "科学",
    "prompt": "回転する物体と一緒に動く立場から見て、\n中心から外側へ働くように感じる見かけの力は？",
    "choices": [
      "重力",
      "遠心力",
      "揚力",
      "向心力"
    ],
    "answer": 1,
    "explanation": "回転座標系で外向きに感じる見かけの力を遠心力といいます。洗濯機の脱水機能やサラダスピナーは、高速回転でこの働きを利用して水分を吹き飛ばしています。",
    "hint": "車がカーブを曲がるときに体が外側へ引っ張られるように感じる力です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「遠心力」",
      "url": "https://ja.wikipedia.org/wiki/%E9%81%A0%E5%BF%83%E5%8A%9B#%E6%A6%82%E8%A6%81:~:text=%E3%81%93%E3%81%AE%E7%89%A9%E4%BD%93%E3%81%A8%E4%B8%80%E7%B7%92%E3%81%AB%E5%9B%9E%E8%BB%A2%E3%81%99%E3%82%8B%E5%9B%9E%E8%BB%A2%E5%BA%A7%E6%A8%99%E7%B3%BB%E3%81%AB%E3%81%8A%E3%81%84%E3%81%A6%E3%81%AF%E3%80%81%E7%89%A9%E4%BD%93%E3%81%8C%E9%9D%99%E6%AD%A2%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B%E3%82%88%E3%81%86%E3%81%AB%E8%A6%8B%E3%81%88%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-total-internal-reflection",
    "category": "科学",
    "prompt": "光ファイバーの中で光が外へ漏れず遠くまで\n伝わるために利用されている光の現象は？",
    "choices": [
      "全反射",
      "回折",
      "偏光",
      "乱反射"
    ],
    "answer": 0,
    "explanation": "屈折率の大きい媒質から小さい媒質へ光が一定の角度（臨界角）より浅く入射すると、境界面ですべて反射する「全反射」が起こります。光ファイバー通信の基本原理です。",
    "hint": "光が境界面を通り抜けず、100%内側へ跳ね返る現象を指す三文字の言葉です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「全反射」",
      "url": "https://ja.wikipedia.org/wiki/%E5%85%A8%E5%8F%8D%E5%B0%84#:~:text=%E5%B1%88%E6%8A%98%E7%8E%87%E3%81%8C%E5%A4%A7%E3%81%8D%E3%81%84%E5%AA%92%E8%B3%AA%E3%81%8B%E3%82%89%E5%B0%8F%E3%81%95%E3%81%84%E5%AA%92%E8%B3%AA%E3%81%AB%E5%85%89%E3%81%8C%E5%85%A5%E3%82%8B%E3%81%A8%E3%81%8D%E3%81%AB"
    }
  },
  {
    "id": "sci-static-electricity",
    "category": "科学",
    "prompt": "乾燥した冬に衣服を脱ぐとパチパチ鳴る\n原因となる、摩擦などで物質にたまる電気は？",
    "choices": [
      "地電流",
      "誘導電流",
      "静電気",
      "交流電流"
    ],
    "answer": 2,
    "explanation": "異なる素材がこすれ合うと電子が移動してプラスとマイナスに帯電し、流れずにとどまった静電気がたまります。冬は空気が乾燥して自然放電しにくいため起きやすくなります。",
    "hint": "ドアノブに触れた瞬間に指先がバチッと痛むあの現象の正体です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「静電気」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9D%99%E9%9B%BB%E6%B0%97#%E8%A3%BD%E9%80%A0%E7%8F%BE%E5%A0%B4%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E9%9D%99%E9%9B%BB%E6%B0%97%E5%AF%BE%E7%AD%96:~:text=%E4%BA%BA%E4%BD%93%E3%81%AE%E8%A1%A3%E6%9C%8D%E3%81%AA%E3%81%A9%E3%81%AB%E3%82%88%E3%82%8B%E6%91%A9%E6%93%A6%E5%B8%AF%E9%9B%BB%E7%AD%89%E3%81%AE%E9%9D%99%E9%9B%BB%E6%B0%97%E5%B8%AF%E9%9B%BB%E3%81%8C%E5%A7%8B%E3%81%BE%E3%82%8A"
    }
  },
  {
    "id": "sci-primary-colors-light",
    "category": "科学",
    "prompt": "テレビやスマートフォンの画面表示に使われる\n「光の三原色」の組み合わせはどれ？",
    "choices": [
      "シアン・マゼンタ・イエロー",
      "赤・黄・青",
      "赤・緑・青",
      "赤・白・青"
    ],
    "answer": 2,
    "explanation": "光の三原色は赤（R）・緑（G）・青（B）で、3つを均等に混ぜ合わせる（加法混合）と白色の光になります。絵の具の色料の三原色とは組み合わせが異なります。",
    "hint": "英語の頭文字をとって「RGB」と表記される3色の組み合わせです。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「原色」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8E%9F%E8%89%B2#:~:text=%E7%95%B0%E3%81%AA%E3%82%8B%E8%89%B2%E3%81%AE%E5%85%89%E3%82%92%E9%87%8D%E3%81%AD%E3%81%A6%E6%96%B0%E3%81%9F%E3%81%AA%E8%89%B2%E3%82%92%E4%BD%9C%E3%82%8B%E5%8A%A0%E6%B3%95%E6%B7%B7%E5%90%88%E3%81%AE%E4%B8%89%E5%8E%9F%E8%89%B2%E3%81%AF"
    }
  },
  {
    "id": "sci-ultrasound-frequency",
    "category": "科学",
    "prompt": "一般に人間の耳には聞き取れない、\nおよそ何Hz以上の高い音を「超音波」という？",
    "choices": [
      "約200Hz",
      "約2,000Hz",
      "約10,000Hz",
      "約20,000Hz"
    ],
    "answer": 3,
    "explanation": "人間の可聴域はおおむね20Hz〜20,000Hz（20kHz）とされ、それを超える高い周波数の音波を超音波と呼びます。魚群探知機や医療用エコー検査などに活用されます。",
    "hint": "人間の耳に聞こえる上限はおおよそ20キロヘルツ（20kHz）とされています。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「超音波」",
      "url": "https://ja.wikipedia.org/wiki/%E8%B6%85%E9%9F%B3%E6%B3%A2#:~:text=%E3%81%A8%E3%81%AF%E3%80%81%E4%BA%BA%E9%96%93%E3%81%AE%E5%8F%AF%E8%81%B4%E5%9F%9F%EF%BC%88%E7%B4%8420Hz%E3%80%9C20kHz%EF%BC%89%E3%82%92%E8%B6%85%E3%81%88%E3%82%8B%E9%AB%98%E3%81%84%E5%91%A8%E6%B3%A2%E6%95%B0%E3%82%92%E6%8C%81%E3%81%A4%E9%9F%B3%E6%B3%A2%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-seismic-p-wave",
    "category": "科学",
    "prompt": "地震の発生時に最も速く伝わり、\n初めの小さな揺れ（初期微動）を起こす波は？",
    "choices": [
      "S波",
      "P波",
      "表面波",
      "ラブ波"
    ],
    "answer": 1,
    "explanation": "地震波のうち最初に届くP波（縦波）は伝わる速さが秒速約5〜7kmと速く、後から大きな揺れをもたらすS波（横波）との到達時間差を利用して緊急地震速報が出されます。",
    "hint": "英語で「最初の」を意味する「Primary」の頭文字が名前に使われています。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「地震波」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9C%B0%E9%9C%87%E6%B3%A2#S%E6%B3%A2%EF%BC%88S-wave%EF%BC%89:~:text=P%E6%B3%A2%E3%81%AB%E7%B6%9A%E3%81%84%E3%81%A6%E5%88%B0%E9%81%94%E3%81%97%E3%80%81%E4%B8%BB%E8%A6%81%E5%8B%95%E3%81%A8%E5%91%BC%E3%81%B0%E3%82%8C%E3%82%8B%E5%A4%A7%E3%81%8D%E3%81%AA%E6%8F%BA%E3%82%8C%E3%82%92%E8%B5%B7%E3%81%93%E3%81%99%E3%80%82"
    }
  },
  {
    "id": "sci-plate-tectonics",
    "category": "科学",
    "prompt": "地球の表面が十数枚の巨大な岩盤に分かれて\n動いていると説明する地球科学の理論は？",
    "choices": [
      "プレートテクトニクス",
      "進化論",
      "量子力学",
      "ビッグバン理論"
    ],
    "answer": 0,
    "explanation": "プレートテクトニクスは、地球表層を覆うプレート（岩盤）の移動や沈み込みによって、地震・火山活動・造山運動・海溝の形成などを統一的に説明する理論です。",
    "hint": "日本列島の周辺では4枚の巨大な岩盤がせめぎ合っていると説明されます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「プレートテクトニクス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%97%E3%83%AC%E3%83%BC%E3%83%88%E3%83%86%E3%82%AF%E3%83%88%E3%83%8B%E3%82%AF%E3%82%B9#:~:text=%E5%9C%B0%E7%90%83%E7%A7%91%E5%AD%A6%E3%81%AB%E4%B8%80%E5%A4%A7%E8%BB%A2%E6%8F%9B%E3%82%92%E3%82%82%E3%81%9F%E3%82%89%E3%81%97%E3%81%9F"
    }
  },
  {
    "id": "sci-continental-drift",
    "category": "科学",
    "prompt": "かつて地球の大陸は一つにつながっていたとする\n「大陸移動説」を提唱したドイツの気象学者は？",
    "choices": [
      "アレクサンダー・フォン・フンボルト",
      "チャールズ・ダーウィン",
      "アルフレート・ヴェーゲナー",
      "エドウィン・ハッブル"
    ],
    "answer": 2,
    "explanation": "ヴェーゲナーは南米とアフリカの海岸線の一致や化石の分布から、かつて超大陸「パンゲア」が存在し分裂・移動したとする大陸移動説を1912年に発表しました。",
    "hint": "古代の超大陸を「パンゲア」と名付けた20世紀初頭のドイツ人学者です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「アルフレート・ヴェーゲナー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%AB%E3%83%95%E3%83%AC%E3%83%BC%E3%83%88%E3%83%BB%E3%83%B4%E3%82%A7%E3%83%BC%E3%82%B2%E3%83%8A%E3%83%BC#:~:text=%E5%A4%A7%E9%99%B8%E7%A7%BB%E5%8B%95%E8%AA%AC%E3%82%92%E6%8F%90%E5%94%B1%E3%81%97%E3%81%9F%E3%83%89%E3%82%A4%E3%83%84%E3%81%AE%E6%B0%97%E8%B1%A1%E5%AD%A6%E8%80%85%E3%80%82"
    }
  },
  {
    "id": "sci-earth-layers",
    "category": "科学",
    "prompt": "地球の内部構造で、地殻のすぐ下にあり\n地球全体の体積の約8割を占める層は？",
    "choices": [
      "内核",
      "成層圏",
      "マントル",
      "外核"
    ],
    "answer": 2,
    "explanation": "地球は外側から地殻・マントル・核の層構造になっており、地下約2,900kmまで広がるマントルは主に固体の岩石から成り、地球の体積の約82%を占めています。",
    "hint": "地殻と核の中間に位置し、長い年月をかけてゆっくり対流している岩石の層です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「マントル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%B3%E3%83%88%E3%83%AB#%E6%A6%82%E8%A6%81:~:text=%E9%87%91%E5%B1%9E%E3%81%AE%E6%A0%B8%E3%81%AB%E5%AF%BE%E3%81%97%E3%83%9E%E3%83%B3%E3%83%88%E3%83%AB%E3%81%AF%E5%B2%A9%E7%9F%B3%E3%81%8B%E3%82%89%E3%81%AA%E3%82%8A"
    }
  },
  {
    "id": "sci-ozone-layer",
    "category": "科学",
    "prompt": "高度約10〜50kmの成層圏に多く存在し、\n太陽からの有害な紫外線を吸収する層は？",
    "choices": [
      "中間圏",
      "電離層",
      "オゾン層",
      "対流圏界面"
    ],
    "answer": 2,
    "explanation": "成層圏には酸素原子3個からなるオゾン（O3）が多く集まるオゾン層があり、太陽の有害な紫外線を吸収して地上の生命を守っています。",
    "hint": "フロンガスによる破壊と南極上空の「ホール」が国際的な環境問題になりました。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「オゾン層」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%82%BE%E3%83%B3%E5%B1%A4#%E3%82%AA%E3%82%BE%E3%83%B3%E3%81%AE%E7%99%BA%E7%94%9F:~:text=%E5%A4%AA%E9%99%BD%E3%81%8B%E3%82%89%E3%81%AE242%20nm%E4%BB%A5%E4%B8%8B%E3%81%AE%E6%B3%A2%E9%95%B7%E3%81%AE%E7%B4%AB%E5%A4%96%E7%B7%9A%E3%82%92%E5%90%B8%E5%8F%8E%E3%81%97%E3%81%A6%E5%85%89%E8%A7%A3%E9%9B%A2%E3%81%97"
    }
  },
  {
    "id": "sci-troposphere-weather",
    "category": "科学",
    "prompt": "雲の発生や雨・風などの気象現象のほとんどが\n起こる、最も地表に近い大気の層は？",
    "choices": [
      "対流圏",
      "熱圏",
      "成層圏",
      "中間圏"
    ],
    "answer": 0,
    "explanation": "地表から高度約10〜16kmまでの対流圏では、太陽に温められた空気が上昇・下降して盛んに対流するため、雲・雨・雪・台風といった気象現象のほとんどが生じます。",
    "hint": "空気が上下に循環する「対流」が盛んに起きることから名付けられた層です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「対流圏」",
      "url": "https://ja.wikipedia.org/wiki/%E5%AF%BE%E6%B5%81%E5%9C%8F#%E5%AF%BE%E6%B5%81%E5%9C%8F%E5%86%85%E3%81%AE%E5%8C%BA%E5%88%86:~:text=%E6%B5%B7%E6%8A%9C0m%E3%81%8B%E3%82%89100m%E3%81%BE%E3%81%A7%E3%81%AE%E6%8E%A5%E5%9C%B0%E5%A2%83%E7%95%8C%E5%B1%A4%EF%BC%88%E6%8E%A5%E5%9C%B0%E5%B1%A4%EF%BC%89"
    }
  },
  {
    "id": "sci-cumulonimbus-cloud",
    "category": "科学",
    "prompt": "夏の夕立や雷、ひょうなど激しい天気を\nもたらす「入道雲」の気象学上の正式名は？",
    "choices": [
      "高積雲",
      "積乱雲",
      "乱層雲",
      "巻雲"
    ],
    "answer": 1,
    "explanation": "積乱雲は強い上昇気流によって高度1万m以上まで垂直に大きく発達する雲で、短時間の大雨・落雷・突風・ひょうなど激しい気象現象を引き起こします。",
    "hint": "十種雲形のうち、文字どおり雲が垂直に「積」み上がって「乱」れた天気をもたらします。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「積乱雲」",
      "url": "https://ja.wikipedia.org/wiki/%E7%A9%8D%E4%B9%B1%E9%9B%B2#%E9%99%8D%E6%B0%B4%E3%83%BB%E9%9B%B7%E3%83%BB%E7%AA%81%E9%A2%A8%E3%83%BB%E9%9B%B9:~:text=%E7%AB%9C%E5%B7%BB%E3%81%AF%E7%A9%8D%E4%B9%B1%E9%9B%B2%E3%81%AB%E4%BC%B4%E3%81%86%E4%B8%8A%E6%98%87%E6%B0%97%E6%B5%81%E3%81%8C%E3%82%82%E3%81%9F%E3%82%89%E3%81%99%E6%BF%80%E3%81%97%E3%81%84%E6%B0%97%E6%B5%81%E3%81%AE%E6%B8%A6%E5%B7%BB%E3%81%8D%E3%81%A7"
    }
  },
  {
    "id": "sci-typhoon-rotation",
    "category": "科学",
    "prompt": "北半球で台風（低気圧）の中心へ向かって\n吹き込む風の渦の向きはどちら回り？",
    "choices": [
      "毎回ランダムに変わる",
      "時計回り",
      "反時計回り",
      "渦を巻かず直線的に吹く"
    ],
    "answer": 2,
    "explanation": "地球の自転によるコリオリの力が働くため、北半球の低気圧や台風では風が進行方向の右へ曲げられ、中心へ向かって反時計回りの渦を巻きながら吹き込みます。",
    "hint": "南半球のサイクロンとは逆向きで、天気図の渦巻きは左回りになっています。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「台風」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8F%B0%E9%A2%A8#%E3%81%9D%E3%81%AE%E4%BB%96:~:text=%E5%8F%B0%E9%A2%A8%E3%81%AE%E5%8F%8D%E6%99%82%E8%A8%88%E5%9B%9E%E3%82%8A%E3%81%AE%E5%BC%B7%E9%A2%A8%E3%82%84%E3%81%9D%E3%82%8C%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6,%E3%82%92%E5%BC%95%E3%81%8D%E4%B8%8A%E3%81%92%E3%82%8B%EF%BC%88%E6%B9%A7%E6%98%87%EF%BC%89%E3%81%9F%E3%82%81"
    }
  },
  {
    "id": "sci-magnitude-vs-intensity",
    "category": "科学",
    "prompt": "各地の揺れの強さ（震度）とは異なり、\n地震そのものが放出した規模を表す尺度は？",
    "choices": [
      "ヘクトパスカル",
      "マグニチュード",
      "デシベル",
      "ガル"
    ],
    "answer": 1,
    "explanation": "震度が観測地点ごとの揺れの強さを表すのに対し、マグニチュード（M）は地震そのもののエネルギー規模を示します。Mが2増えるとエネルギーは約1,000倍になります。",
    "hint": "英語で「大きさ」を意味し、記号「M」と数字（例：M7.0）で表されます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「マグニチュード」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%82%B0%E3%83%8B%E3%83%81%E3%83%A5%E3%83%BC%E3%83%89#:~:text=%E5%9C%B0%E9%9C%87%E3%81%9D%E3%81%AE%E3%82%82%E3%81%AE%E3%81%AE%E8%A6%8F%E6%A8%A1%E3%82%92%E8%A1%A8%E3%81%99%E3%82%82%E3%81%AE%E3%81%A7%E3%80%81%E5%90%84%E5%9C%B0%E3%81%AE%E6%8F%BA%E3%82%8C%EF%BC%88%E5%9C%B0%E9%9C%87%E5%8B%95%EF%BC%89%E3%81%AE%E5%A4%A7%E3%81%8D%E3%81%95%E3%82%92%E8%A1%A8%E3%81%99%E9%9C%87%E5%BA%A6%E3%81%A8%E3%81%AF%E7%95%B0%E3%81%AA%E3%82%8B"
    }
  },
  {
    "id": "sci-foehn-phenomenon",
    "category": "科学",
    "prompt": "湿った風が山を越えて吹き下ろすとき、\n高温で乾燥した風に変わる気象現象は？",
    "choices": [
      "ヒートアイランド現象",
      "ラニーニャ現象",
      "エルニーニョ現象",
      "フェーン現象"
    ],
    "answer": 3,
    "explanation": "湿った空気が山の斜面を上る間に雨を降らせて水蒸気を失い、乾いた空気となって風下側へ吹き下りる際に圧縮されて気温が大きく上昇する現象をフェーン現象といいます。",
    "hint": "アルプス山脈を越えて吹く局地風の名に由来し、日本の日本海側などでも猛暑の原因になります。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「フェーン現象」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A7%E3%83%BC%E3%83%B3%E7%8F%BE%E8%B1%A1#:~:text=%E6%9A%96%E3%81%8B%E3%81%8F%E3%81%A6%E4%B9%BE%E3%81%84%E3%81%9F%E4%B8%8B%E9%99%8D%E6%B0%97%E6%B5%81%E3%81%A8%E3%81%AA%E3%81%A3%E3%81%A6%E3%81%9D%E3%81%AE%E4%BB%98%E8%BF%91%E3%81%AE%E6%B0%97%E6%B8%A9%E3%81%8C%E4%B8%8A%E3%81%8C%E3%82%8B%E7%8F%BE%E8%B1%A1%E3%82%92%E3%81%84%E3%81%86%E3%80%82"
    }
  },
  {
    "id": "sci-standard-pressure",
    "category": "科学",
    "prompt": "海面付近における標準的な1気圧は、\nおよそ何ヘクトパスカル（hPa）？",
    "choices": [
      "約760hPa",
      "約950hPa",
      "約1013hPa",
      "約1200hPa"
    ],
    "answer": 2,
    "explanation": "標準大気圧（1気圧）は正確に1013.25hPaと定義されています。天気図ではこの値を目安に、周囲より気圧が低いと低気圧、高いと高気圧と判断します。",
    "hint": "1000を少し超えた4桁の数値で、正確には「.25」が続きます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「気圧」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B0%97%E5%9C%A7#%E5%A4%A7%E6%B0%97%E5%9C%A7%E3%81%AE%E5%A4%89%E5%8B%95:~:text=%E6%A8%99%E6%BA%96%E5%A4%A7%E6%B0%97%E5%9C%A7(1%E6%B0%97%E5%9C%A7)%E3%81%AF%E6%B5%B7%E9%9D%A2%E4%B8%8A%E3%81%A7%201013.25%20hPa%20%E3%81%A8%E3%81%95%E3%82%8C%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "sci-caldera-volcano",
    "category": "科学",
    "prompt": "火山の大噴火によって山頂付近が大きく陥没し、\n広大なくぼ地ができた地形を何という？",
    "choices": [
      "フィヨルド",
      "扇状地",
      "リアス海岸",
      "カルデラ"
    ],
    "answer": 3,
    "explanation": "カルデラはスペイン語で「大鍋」を意味し、大量のマグマが噴出した後に地下の空洞へ地表が落ち込んでできる巨大なくぼ地です。阿蘇山や屈斜路湖が代表例です。",
    "hint": "熊本県の阿蘇山が世界有数の規模を誇る、スペイン語で「大鍋」を意味する火山地形です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「カルデラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%AB%E3%83%87%E3%83%A9#%E9%99%A5%E6%B2%A1%E3%82%AB%E3%83%AB%E3%83%87%E3%83%A9:~:text=%E3%83%9E%E3%82%B0%E3%83%9E%E3%81%8C%E5%9C%B0%E4%B8%8B%E3%82%92%E7%A7%BB%E5%8B%95%E3%81%97%E3%81%A6%E7%A9%BA%E6%B4%9E%E5%8C%96%E3%81%97%E3%81%9F"
    }
  },
  {
    "id": "sci-igneous-rock-granite",
    "category": "科学",
    "prompt": "マグマが地下深くでゆっくり冷え固まってできる\n「深成岩」の代表例は次のうちどれ？",
    "choices": [
      "花こう岩",
      "流紋岩",
      "安山岩",
      "玄武岩"
    ],
    "answer": 0,
    "explanation": "マグマが地下深部でゆっくり冷えると大きな鉱物の結晶が育ち、等粒状組織を持つ深成岩になります。花こう岩は石材として「御影石」の名でも広く使われます。",
    "hint": "建築石材や墓石として「御影石（みかげいし）」とも呼ばれる白っぽい岩石です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「花崗岩」",
      "url": "https://ja.wikipedia.org/wiki/%E8%8A%B1%E5%B4%97%E5%B2%A9#%E6%A6%82%E8%A6%81:~:text=%E5%9C%B0%E4%B8%8B%E6%B7%B1%E9%83%A8%E3%81%A7%E5%BD%A2%E6%88%90%E3%81%95%E3%82%8C%E3%81%9F%E6%B7%B1%E6%88%90%E5%B2%A9%E3%81%AE%E4%B8%AD%E3%81%A7%E3%80%81%E4%B8%8B%E8%A8%982%E6%9D%A1%E4%BB%B6%E3%82%92%E6%BA%80%E3%81%9F%E3%81%99%E5%B2%A9%E7%9F%B3%E3%82%92%E6%8C%87%E3%81%97%E3%81%A6%E3%80%81%E8%8A%B1%E5%B4%97%E5%B2%A9%E3%81%A8%E5%91%BC%E3%81%B6%E3%80%82"
    }
  },
  {
    "id": "sci-index-fossil",
    "category": "科学",
    "prompt": "アンモナイトや三葉虫のように、地層ができた\n地質時代を特定する手がかりとなる化石は？",
    "choices": [
      "微化石",
      "示相化石",
      "示準化石",
      "生痕化石"
    ],
    "answer": 2,
    "explanation": "限られた時代に広い範囲で繁栄した生物の化石は、地層の年代を判定する基準となるため示準化石と呼ばれます。なお、当時の環境を示すものは示相化石といいます。",
    "hint": "地層の時代を知るための「基準」を示すことから名付けられた四字熟語です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「示準化石」",
      "url": "https://ja.wikipedia.org/wiki/%E7%A4%BA%E6%BA%96%E5%8C%96%E7%9F%B3#:~:text=%E9%9B%A2%E3%82%8C%E3%81%9F%E5%9C%B0%E5%9F%9F%E3%81%AE%E9%96%93%E3%81%A7%E5%9C%B0%E5%B1%A4%E3%82%92%E5%AF%BE%E6%AF%94%E3%81%99%E3%82%8B%E6%89%8B%E3%81%8C%E3%81%8B%E3%82%8A%E3%81%AF%E5%8C%96%E7%9F%B3%E4%BB%A5%E5%A4%96%E3%81%AB%E3%81%AF%E7%84%A1%E3%81%8F"
    }
  },
  {
    "id": "sci-mohs-hardness",
    "category": "科学",
    "prompt": "鉱物の引っかき硬さを1（滑石）から\n10（ダイヤモンド）の10段階で表す尺度は？",
    "choices": [
      "モース硬度",
      "ブリネル硬さ",
      "リヒター尺度",
      "ケルビン度"
    ],
    "answer": 0,
    "explanation": "モース硬度は1812年にドイツの鉱物学者フリードリッヒ・モースが考案した相対的な硬さの基準で、2つの鉱物をこすり合わせて傷がつくかどうかで判定します。",
    "hint": "考案したドイツの鉱物学者の名が付き、最高ランクの10はダイヤモンドです。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「モース硬度」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%BC%E3%82%B9%E7%A1%AC%E5%BA%A6#:~:text=%E3%81%93%E3%81%AE%E5%B0%BA%E5%BA%A6%E3%82%92%E8%80%83%E6%A1%88%E3%81%97%E3%81%9F%E3%83%89%E3%82%A4%E3%83%84%E3%81%AE%E9%89%B1%E7%89%A9%E5%AD%A6%E8%80%85%E3%83%95%E3%83%AA%E3%83%BC%E3%83%89%E3%83%AA%E3%83%83%E3%83%92%E3%83%BB%E3%83%A2%E3%83%BC%E3%82%B9%E3%81%AB%E7%94%B1%E6%9D%A5%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-earth-magnetic-field",
    "category": "科学",
    "prompt": "方位磁針のN極が北を指すことからわかる、\n地球の北極付近にある地磁気の磁極はどちら？",
    "choices": [
      "N極",
      "S極",
      "季節ごとにN極とS極が入れ替わる",
      "磁極はない"
    ],
    "answer": 1,
    "explanation": "磁石は異なる極同士が引き合うため、方位磁針のN極が北へ向くということは、地球という巨大な磁石の北極側にS極（南極側にN極）があることになります。",
    "hint": "磁石は同じ極同士で反発し、反対の極同士で引き合う性質から考えてみましょう。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「地磁気」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9C%B0%E7%A3%81%E6%B0%97#%E6%A6%82%E8%A6%81:~:text=%E5%8C%97%E7%A3%81%E6%A5%B5%E3%81%AF%E6%96%B9%E4%BD%8D%E7%A3%81%E9%87%9D%E3%81%AEN%E6%A5%B5%E3%81%8C%E7%9C%9F%E4%B8%8B%E3%82%92%E5%90%91%E3%81%8F%E3%81%A8%E3%81%93%E3%82%8D%E3%81%A7"
    }
  },
  {
    "id": "sci-newton-gravity",
    "category": "科学",
    "prompt": "万有引力の法則や運動の三法則を\n『プリンキピア』で体系化したイギリスの科学者は？",
    "choices": [
      "アイザック・ニュートン",
      "ガリレオ・ガリレイ",
      "ヨハネス・ケプラー",
      "ロバート・ボイル"
    ],
    "answer": 0,
    "explanation": "アイザック・ニュートンは1687年刊行の『自然哲学の数学的諸原理（プリンキピア）』で力学の体系と万有引力を確立し、近代物理学の礎を築きました。",
    "hint": "木から落ちるリンゴを見て重力のヒントを得たという有名な逸話で知られます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「アイザック・ニュートン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%A4%E3%82%B6%E3%83%83%E3%82%AF%E3%83%BB%E3%83%8B%E3%83%A5%E3%83%BC%E3%83%88%E3%83%B3#%E3%83%AB%E3%83%BC%E3%82%AB%E3%82%B9%E6%95%99%E6%8E%88%E8%81%B7%E3%81%A8%E8%91%97%E6%9B%B8%E5%88%8A%E8%A1%8C:~:text=%E3%83%AB%E3%83%BC%E3%82%AB%E3%82%B9%E6%95%99%E6%8E%88%E6%99%82%E4%BB%A3%E3%81%AB%E3%83%8B%E3%83%A5%E3%83%BC%E3%83%88%E3%83%B3,%E6%95%B0%E5%AD%A6%E7%9A%84%E8%AB%B8%E5%8E%9F%E7%90%86%E3%80%8F%EF%BC%881687%E5%B9%B4%E5%88%8A%EF%BC%89"
    }
  },
  {
    "id": "sci-einstein-nobel",
    "category": "科学",
    "prompt": "アインシュタインが1921年の\nノーベル物理学賞を受賞した主な業績はどれ？",
    "choices": [
      "光電効果の法則の発見",
      "一般相対性理論の構築",
      "ビッグバン理論の提唱",
      "原子核分裂の発見"
    ],
    "answer": 0,
    "explanation": "アインシュタインといえば相対性理論が有名ですが、ノーベル物理学賞の主な授賞理由は、光の粒子性を示した「光電効果の法則の発見」と理論物理学への貢献でした。",
    "hint": "最も有名な「相対性理論」ではなく、金属に光を当てると電子が飛び出す現象の解明です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「アルベルト・アインシュタイン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%AB%E3%83%99%E3%83%AB%E3%83%88%E3%83%BB%E3%82%A2%E3%82%A4%E3%83%B3%E3%82%B7%E3%83%A5%E3%82%BF%E3%82%A4%E3%83%B3#%E4%B8%96%E7%95%8C%E5%90%84%E5%9C%B0%E3%81%B8%E3%81%AE%E8%A8%AA%E5%95%8F:~:text=%E3%83%A8%E3%83%8F%E3%83%8D%E3%82%B9%E3%83%BB%E3%82%B7%E3%83%A5%E3%82%BF%E3%83%AB%E3%82%AF%E3%81%AA%E3%81%A9%E3%83%8E%E3%83%BC%E3%83%99%E3%83%AB%E7%89%A9%E7%90%86%E5%AD%A6%E8%B3%9E%E5%8F%97%E8%B3%9E%E8%80%85%E3%82%89%E3%81%AE%E6%89%B9%E5%88%A4%E3%81%8C%E3%81%82%E3%81%A3%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "sci-curie-double-nobel",
    "category": "科学",
    "prompt": "物理学賞と化学賞という異なる2分野で、\n史上初めてノーベル賞を受賞した科学者は？",
    "choices": [
      "マリ・キュリー",
      "ライナス・ポーリング",
      "リーゼ・マイトナー",
      "ロザリンド・フランクリン"
    ],
    "answer": 0,
    "explanation": "マリ・キュリーは1903年に放射能研究でノーベル物理学賞を、1911年にラジウムとポロニウムの発見でノーベル化学賞を受賞した史上初の2度受賞者です。",
    "hint": "ポーランド出身で、故郷にちなんだ元素「ポロニウム」や「ラジウム」を発見しました。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「マリ・キュリー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%AA%E3%83%BB%E3%82%AD%E3%83%A5%E3%83%AA%E3%83%BC#:~:text=%E6%94%BE%E5%B0%84%E7%B7%9A%E3%81%AE%E7%A0%94%E7%A9%B6%E3%81%A7%E3%80%811903%E5%B9%B4%E3%81%AE%E3%83%8E%E3%83%BC%E3%83%99%E3%83%AB%E7%89%A9%E7%90%86%E5%AD%A6%E8%B3%9E%E3%80%811911%E5%B9%B4%E3%81%AE%E3%83%8E%E3%83%BC%E3%83%99%E3%83%AB%E5%8C%96%E5%AD%A6%E8%B3%9E%E3%82%92%E5%8F%97%E8%B3%9E%E3%81%97"
    }
  },
  {
    "id": "sci-faraday-induction",
    "category": "科学",
    "prompt": "磁界の変化から電流が生まれる「電磁誘導」を\n発見し、発電機の基礎を築いた科学者は？",
    "choices": [
      "アレッサンドロ・ボルタ",
      "マイケル・ファラデー",
      "ゲオルク・オーム",
      "ニコラ・テスラ"
    ],
    "answer": 1,
    "explanation": "イギリスの科学者マイケル・ファラデーは1831年に電磁誘導の法則を発見し、現代社会を支える発電機や変圧器、モーターの原理を生み出しました。",
    "hint": "電気容量の単位「ファラド（F）」や名著『ロウソクの科学』でも知られる人物です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「マイケル・ファラデー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%82%A4%E3%82%B1%E3%83%AB%E3%83%BB%E3%83%95%E3%82%A1%E3%83%A9%E3%83%87%E3%83%BC#:~:text=%E3%83%95%E3%82%A1%E3%83%A9%E3%83%87%E3%83%BC%E3%81%AE%E9%9B%BB%E7%A3%81%E8%AA%98%E5%B0%8E%E3%81%AE%E6%B3%95%E5%89%87%E3%81%AF"
    }
  },
  {
    "id": "sci-mendel-peas",
    "category": "科学",
    "prompt": "エンドウの交配実験から遺伝の規則性を\n見出し、「遺伝学の父」と呼ばれる人物は？",
    "choices": [
      "ロベルト・コッホ",
      "ルイ・パスツール",
      "グレゴール・メンデル",
      "カール・フォン・リンネ"
    ],
    "answer": 2,
    "explanation": "修道士であり植物学者でもあったメンデルは、約2万8千株ものエンドウを栽培・交配し、形質が規則的に子孫へ伝わる遺伝の法則を1865年に発表しました。",
    "hint": "丸い種子としわのある種子のエンドウを掛け合わせた実験が教科書でおなじみです。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「グレゴール・ヨハン・メンデル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%83%AC%E3%82%B4%E3%83%BC%E3%83%AB%E3%83%BB%E3%83%A8%E3%83%8F%E3%83%B3%E3%83%BB%E3%83%A1%E3%83%B3%E3%83%87%E3%83%AB#%E9%81%BA%E4%BC%9D%E3%81%AE%E7%A0%94%E7%A9%B6:~:text=%E6%AC%A1%E3%81%AB%E4%BA%A4%E9%85%8D%E5%AE%9F%E9%A8%93%E3%81%AB%E5%85%88%E7%AB%8B%E3%81%A3%E3%81%A6"
    }
  },
  {
    "id": "sci-darwin-evolution",
    "category": "科学",
    "prompt": "ビーグル号での航海観察をもとに『種の起源』を\n著し、自然選択による進化論を唱えたのは？",
    "choices": [
      "ジャン＝バティスト・ラマルク",
      "アルフレッド・ウォレス",
      "トマス・ハクスリー",
      "チャールズ・ダーウィン"
    ],
    "answer": 3,
    "explanation": "イギリスの博物学者ダーウィンはガラパゴス諸島などの調査を経て1859年に『種の起源』を出版し、生物が自然選択を通じて進化するという理論を広めました。",
    "hint": "ガラパゴス諸島のフィンチやゾウガメの観察から進化の着想を得た博物学者です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「チャールズ・ダーウィン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%83%A3%E3%83%BC%E3%83%AB%E3%82%BA%E3%83%BB%E3%83%80%E3%83%BC%E3%82%A6%E3%82%A3%E3%83%B3#%E6%A6%82%E8%A6%81:~:text=5%E5%B9%B4%E3%81%AB%E3%82%8F%E3%81%9F%E3%82%8B%E3%83%93%E3%83%BC%E3%82%B0%E3%83%AB%E5%8F%B7%E3%81%A7%E3%81%AE%E8%88%AA%E6%B5%B7%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6"
    }
  },
  {
    "id": "sci-edison-phonograph",
    "category": "科学",
    "prompt": "蓄音機や白熱電球の実用化など1,000件以上の\n特許を取得し「発明王」と呼ばれた人物は？",
    "choices": [
      "ライト兄弟",
      "サミュエル・モールス",
      "トーマス・エジソン",
      "アレクサンダー・グラハム・ベル"
    ],
    "answer": 2,
    "explanation": "アメリカの発明家・起業家トーマス・エジソンは、蓄音機・映画撮影機・白熱電球システムなど暮らしを一変させる数多くの発明を実用化し、米国で1,093件の特許を得ました。",
    "hint": "「天才とは1%のひらめきと99%の努力である」という言葉でもよく知られます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「トーマス・エジソン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%88%E3%83%BC%E3%83%9E%E3%82%B9%E3%83%BB%E3%82%A8%E3%82%B8%E3%82%BD%E3%83%B3#%E7%99%BD%E7%86%B1%E9%9B%BB%E7%90%83:~:text=%E7%99%BD%E7%86%B1%E9%9B%BB%E7%90%83%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%82%82%E3%80%81%E5%A4%9A%E3%81%8F%E3%81%AE%E7%A7%91%E5%AD%A6%E8%80%85%E3%82%84%E7%99%BA%E6%98%8E%E5%AE%B6%E3%81%8C%E9%96%8B%E7%99%BA%E3%82%92%E7%AB%B6%E3%81%A3%E3%81%A6%E3%81%8A%E3%82%8A%E3%80%81%E3%81%9D%E3%81%AE%E5%8A%9F%E7%B8%BE%E3%81%AF%E5%88%86%E6%95%A3%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-nobel-dynamite",
    "category": "科学",
    "prompt": "ノーベル賞の創設者アルフレッド・ノーベルが\n発明し、世界中で普及した爆薬は？",
    "choices": [
      "トリニトロトルエン",
      "綿火薬",
      "黒色火薬",
      "ダイナマイト"
    ],
    "answer": 3,
    "explanation": "ノーベルは衝撃に弱く危険だったニトログリセリンを珪藻土にしみこませて安全に扱えるダイナマイトを発明し、その莫大な遺産がノーベル賞の基金となりました。",
    "hint": "トンネル工事や鉱山開発の効率を飛躍的に高めた棒状の爆薬です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「アルフレッド・ノーベル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%AB%E3%83%95%E3%83%AC%E3%83%83%E3%83%89%E3%83%BB%E3%83%8E%E3%83%BC%E3%83%99%E3%83%AB#%E7%94%9F%E6%B6%AF:~:text=1866%E5%B9%B4%E3%80%81%E4%B8%8D%E5%AE%89%E5%AE%9A%E3%81%AA%E3%83%8B%E3%83%88%E3%83%AD%E3%82%B0%E3%83%AA%E3%82%BB%E3%83%AA%E3%83%B3%E3%82%92%E3%82%88%E3%82%8A%E5%AE%89%E5%85%A8%E3%81%AB%E6%89%B1%E3%81%84%E3%82%84%E3%81%99%E3%81%8F%E3%81%97%E3%81%9F%E3%83%80%E3%82%A4%E3%83%8A%E3%83%9E%E3%82%A4%E3%83%88%E3%82%92%E7%99%BA%E6%98%8E%E3%80%82"
    }
  },
  {
    "id": "sci-roentgen-xrays",
    "category": "科学",
    "prompt": "1895年に物質を透過する未知の放射線「X線」を\n発見し、第1回ノーベル物理学賞を受けたのは？",
    "choices": [
      "マックス・プランク",
      "アーネスト・ラザフォード",
      "アンリ・ベクレル",
      "ヴィルヘルム・レントゲン"
    ],
    "answer": 3,
    "explanation": "ドイツの物理学者レントゲンは真空放電管の実験中にX線を発見し、妻の手の骨の透過写真を撮影しました。医療診断に革命をもたらし1901年に第1回ノーベル物理学賞を受賞しました。",
    "hint": "病院で受ける胸や骨のX線撮影検査の通称にも名前がそのまま残っています。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「ヴィルヘルム・レントゲン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%B4%E3%82%A3%E3%83%AB%E3%83%98%E3%83%AB%E3%83%A0%E3%83%BB%E3%83%AC%E3%83%B3%E3%83%88%E3%82%B2%E3%83%B3#:~:text=%E3%81%93%E3%81%AE%E5%8A%9F%E7%B8%BE%E3%81%AB%E3%82%88%E3%82%8A%E3%80%811901%E5%B9%B4%E3%80%81%E7%AC%AC1%E5%9B%9E%E3%83%8E%E3%83%BC%E3%83%99%E3%83%AB%E7%89%A9%E7%90%86%E5%AD%A6%E8%B3%9E%E3%82%92%E5%8F%97%E8%B3%9E%E3%81%97%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "sci-yukawa-meson",
    "category": "科学",
    "prompt": "日本人として初めてノーベル賞（物理学賞）を\n受賞した湯川秀樹が、存在を予言した素粒子は？",
    "choices": [
      "ニュートリノ",
      "クォーク",
      "中間子",
      "ヒッグス粒子"
    ],
    "answer": 2,
    "explanation": "湯川秀樹は原子核の中で陽子と中性子を強く結びつける核力を媒介する粒子として「中間子（パイ中間子）」の存在を予言し、1949年に日本人初のノーベル賞を受賞しました。",
    "hint": "質量が電子と陽子のちょうど真ん中くらいと予測されたことから名付けられた粒子です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「湯川秀樹」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B9%AF%E5%B7%9D%E7%A7%80%E6%A8%B9#:~:text=%E6%97%A5%E6%9C%AC%E4%BA%BA%E3%81%A8%E3%81%97%E3%81%A6%E5%88%9D%E3%82%81%E3%81%A6%E3%83%8E%E3%83%BC%E3%83%99%E3%83%AB%E8%B3%9E%E3%82%92%E5%8F%97%E8%B3%9E%E3%81%97%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "sci-fleming-penicillin",
    "category": "科学",
    "prompt": "1928年にアオカビから世界初の抗生物質\n「ペニシリン」を発見した細菌学者は？",
    "choices": [
      "北里柴三郎",
      "ルイ・パスツール",
      "エドワード・ジェンナー",
      "アレクサンダー・フレミング"
    ],
    "answer": 3,
    "explanation": "イギリスの細菌学者アレクサンダー・フレミングは、培養皿に混入したアオカビの周囲だけ細菌が死滅していることに気づき、多くの命を救うペニシリンを発見しました。",
    "hint": "培養皿の片付けを忘れた偶然の観察から画期的な薬を見出し、1945年にノーベル賞を受けました。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「アレクサンダー・フレミング」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%AC%E3%82%AF%E3%82%B5%E3%83%B3%E3%83%80%E3%83%BC%E3%83%BB%E3%83%95%E3%83%AC%E3%83%9F%E3%83%B3%E3%82%B0#:~:text=%E3%81%8B%E3%82%89%E8%A6%8B%E5%87%BA%E3%81%97%E3%81%9F%E4%B8%96%E7%95%8C%E5%88%9D%E3%81%AE%E6%8A%97%E7%94%9F%E7%89%A9%E8%B3%AA%E3%80%81%E3%83%9A%E3%83%8B%E3%82%B7%E3%83%AA%E3%83%B3%E3%81%AE%E7%99%BA%E8%A6%8B%E8%80%85%E3%81%A8%E3%81%97%E3%81%A6%E7%9F%A5%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-lavoisier-mass",
    "category": "科学",
    "prompt": "化学反応の前後で物質の総質量は変わらない\n「質量保存の法則」を確立した化学者は？",
    "choices": [
      "ジョゼフ・プリーストリー",
      "ロバート・ボイル",
      "ジョン・ドルトン",
      "アントワーヌ・ラヴォアジエ"
    ],
    "answer": 3,
    "explanation": "フランスの化学者ラヴォアジエは精密な計量実験によって質量保存の法則を確立し、燃焼が酸素との結合であることも突き止めたことから「近代化学の父」と呼ばれます。",
    "hint": "酸素（オキシジェン）の命名者でもあり、「近代化学の父」と呼ばれるフランス人です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「アントワーヌ・ラヴォアジエ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%B3%E3%83%88%E3%83%AF%E3%83%BC%E3%83%8C%E3%83%BB%E3%83%A9%E3%83%B4%E3%82%A9%E3%82%A2%E3%82%B8%E3%82%A8#:~:text=%E8%B3%AA%E9%87%8F%E4%BF%9D%E5%AD%98%E3%81%AE%E6%B3%95%E5%89%87%E3%81%AE%E7%99%BA%E8%A6%8B%E3%80%81%E9%85%B8%E7%B4%A0%E3%81%AE%E5%91%BD%E5%90%8D"
    }
  },
  {
    "id": "sci-led-blue-nobel",
    "category": "科学",
    "prompt": "赤・緑に続いて高輝度な実用化に成功し、\n2014年に日本人3氏がノーベル賞を受けたLEDの色は？",
    "choices": [
      "橙色",
      "紫色",
      "黄色",
      "青色"
    ],
    "answer": 3,
    "explanation": "赤色・緑色LEDに続いて長年の難題だった高輝度の青色LEDが実現したことで光の三原色がそろい、省エネな白色LED照明が可能になりました。赤﨑勇・天野浩・中村修二の3氏が受賞しました。",
    "hint": "赤・緑と組み合わせることで「白色」の光を作れるようになる、光の三原色の最後の1色です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「発光ダイオード」",
      "url": "https://ja.wikipedia.org/wiki/%E7%99%BA%E5%85%89%E3%83%80%E3%82%A4%E3%82%AA%E3%83%BC%E3%83%89#:~:text=%EF%BD%A11993%E5%B9%B4%E3%81%AB%E3%81%AF%EF%BD%A4NTT,%E4%B8%AD%E6%9D%91%E4%BF%AE%E4%BA%8C%E3%81%8C2014%E5%B9%B4%E3%81%AB%E8%B5%A4%EF%A8%91%E5%8B%87"
    }
  },
  {
    "id": "sci-si-unit-current",
    "category": "科学",
    "prompt": "国際単位系（SI）において、\n「電流」の大きさを表す基本単位はどれ？",
    "choices": [
      "オーム",
      "アンペア",
      "ボルト",
      "クーロン"
    ],
    "answer": 1,
    "explanation": "電流のSI基本単位はアンペア（記号：A）で、電磁気学の開拓者アンドレ＝マリ・アンペールに由来します。家庭のブレーカーの契約容量の表示でもおなじみです。",
    "hint": "家庭の電力契約で「30A」「40A」のように記号「A」で示される単位です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「アンペア」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%B3%E3%83%9A%E3%82%A2#:~:text=%E5%9B%BD%E9%9A%9B%E5%8D%98%E4%BD%8D%E7%B3%BB(SI)%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B7%E3%81%A4%E3%81%AESI%E5%9F%BA%E6%9C%AC%E5%8D%98%E4%BD%8D%E3%81%AE%E4%B8%80%E3%81%A4%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-unit-frequency-hz",
    "category": "科学",
    "prompt": "1秒間に波が振動する回数（周波数）を表す\n国際単位「Hz」は何と読む？",
    "choices": [
      "ヘルツ",
      "ホースパワー",
      "ヘクト",
      "ヘンリー"
    ],
    "answer": 0,
    "explanation": "周波数の単位「Hz」はドイツの物理学者ハインリヒ・ヘルツにちなみ「ヘルツ」と読みます。1秒間に1回振動する波が1Hzで、音の高さや電波の表記に使われます。",
    "hint": "ラジオ局の周波数や東日本50・西日本60の電源周波数でよく目にする単位です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「ヘルツ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%98%E3%83%AB%E3%83%84#%E7%94%A8%E8%AA%9E%EF%BC%88%E5%91%A8%E6%B3%A2%E6%95%B0%E3%81%A8%E6%8C%AF%E5%8B%95%E6%95%B0%EF%BC%89:~:text=%E5%9B%BD%E9%9A%9B%E5%8D%98%E4%BD%8D%E7%B3%BB%E5%9B%BD%E9%9A%9B%E6%96%87%E6%9B%B8%E3%81%AESI,%E4%BB%8F%E8%AA%9E%E7%89%88%E3%81%AEfr%C3%A9quence"
    }
  },
  {
    "id": "sci-unit-power-watt",
    "category": "科学",
    "prompt": "消費電力や仕事率を表す単位「W」の\n名前の由来となった蒸気機関の改良者は？",
    "choices": [
      "ゲオルク・オーム",
      "アレッサンドロ・ボルタ",
      "アンドレ＝マリ・アンペール",
      "ジェームズ・ワット"
    ],
    "answer": 3,
    "explanation": "電力や仕事率の単位ワット（W）は、実用的な蒸気機関を改良して産業革命を大きく前進させたスコットランドの技術者ジェームズ・ワットにちなんで名付けられました。",
    "hint": "電子レンジの「500W」や電球の明るさ目安でもおなじみの単位記号「W」が頭文字です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「ワット」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AF%E3%83%83%E3%83%88#%E6%A6%82%E8%A6%81:~:text=%E8%92%B8%E6%B0%97%E6%A9%9F%E9%96%A2%E3%81%AE%E7%99%BA%E5%B1%95%E3%81%AB%E5%A4%A7%E3%81%84%E3%81%AB%E8%B2%A2%E7%8C%AE,%E3%81%AB%E3%81%A1%E3%81%AA%E3%82%93%E3%81%A7%E5%90%8D%E3%81%A5%E3%81%91%E3%82%89%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "sci-unit-energy-joule",
    "category": "科学",
    "prompt": "国際単位系（SI）において、仕事や熱量・\nエネルギーを表す単位はどれ？",
    "choices": [
      "パスカル",
      "ニュートン",
      "ジュール",
      "テスラ"
    ],
    "answer": 2,
    "explanation": "エネルギー・仕事・熱量のSI組立単位はジュール（記号：J）です。1ニュートンの力で物体を1メートル動かしたときの仕事が1ジュールにあたります。",
    "hint": "記号は「J」で、1カロリーは約4.2のこの単位に換算されます。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「ジュール」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A5%E3%83%BC%E3%83%AB#%E6%AD%B4%E5%8F%B2:~:text=%E3%82%B8%E3%83%A7%E3%83%AB%E3%82%B8%E5%8D%98%E4%BD%8D%E7%B3%BB%E3%81%AF1946%E5%B9%B4%E3%81%AB%E5%9B%BD%E9%9A%9B%E5%BA%A6%E9%87%8F%E8%A1%A1%E5%A7%94%E5%93%A1%E4%BC%9A%E3%81%A7%E6%89%BF%E8%AA%8D%E3%81%95%E3%82%8C"
    }
  },
  {
    "id": "sci-magnet-break",
    "category": "科学",
    "prompt": "1本の棒磁石を真ん中から2つに割ると、\n割れたそれぞれの磁石の極はどうなる？",
    "choices": [
      "N極だけの磁石とS極だけの磁石に分かれる",
      "磁力が完全に消える",
      "どちらもN極とS極の両方を持つ",
      "割れた面同士が反発してくっつかない"
    ],
    "answer": 2,
    "explanation": "磁石は内部の無数の微小な磁石（原子レベルの磁気モーメント）が同じ向きにそろってできているため、いくつに割ってもそれぞれの破片に必ずN極とS極の両方が現れます。",
    "hint": "磁石の内部は小さな磁石の粒がぎっしり同じ向きに並んでいると考えるとわかります。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「磁石」",
      "url": "https://ja.wikipedia.org/wiki/%E7%A3%81%E7%9F%B3#%E7%A3%81%E6%80%A7:~:text=%E9%89%84%E5%8E%9F%E5%AD%90%E3%81%AE%E4%B8%AD%E3%81%AF%E5%B0%8F%E3%81%95%E3%81%84%E7%A3%81%E7%9F%B3%EF%BC%88%E7%A3%81%E5%8C%BA%EF%BC%89%E3%81%8C%E5%A4%9A%E6%95%B0%E5%AD%98%E5%9C%A8%E3%81%99%E3%82%8B%E6%A7%8B%E9%80%A0%E3%81%AB%E3%81%AA%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "sci-microwave-water",
    "category": "科学",
    "prompt": "電子レンジが食品を温める主な仕組みは、\nマイクロ波で食品中の何の分子を振動させるから？",
    "choices": [
      "酸素分子",
      "水分子",
      "窒素分子",
      "二酸化炭素分子"
    ],
    "answer": 1,
    "explanation": "電子レンジは約2.45GHzのマイクロ波を当て、電気的な偏りを持つ食品中の水分子を1秒間に数十億回も振動・回転させることで摩擦熱を生じさせて温めます。",
    "hint": "完全に乾き切った陶器や乾麺よりも、水分を多く含む食品のほうが素早く温まります。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「電子レンジ」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9B%BB%E5%AD%90%E3%83%AC%E3%83%B3%E3%82%B8#%E6%A6%82%E8%A6%81:~:text=%E5%88%86%E5%AD%90%E3%82%92%E6%8C%AF%E5%8B%95%E3%83%BB%E5%9B%9E%E8%BB%A2%E3%81%95%E3%81%9B%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7%E6%B8%A9%E5%BA%A6%E3%82%92%E4%B8%8A%E3%81%92%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "sci-gps-relativity",
    "category": "科学",
    "prompt": "スマートフォンのGPSで正確な位置を測るため、\n衛星の時計の補正に不可欠な物理学の理論は？",
    "choices": [
      "相対性理論",
      "波動光学",
      "流体力学",
      "熱力学"
    ],
    "answer": 0,
    "explanation": "GPS衛星は高速で移動し地上より重力が弱い軌道にあるため、特殊・一般相対性理論の効果で地上の時計と1日約38マイクロ秒ずれます。補正しないと位置が1日約10km以上も狂います。",
    "hint": "アルベルト・アインシュタインが構築した、時間と空間と重力の関係を扱う理論です。",
    "art": "flask",
    "reference": {
      "title": "Wikipedia「相対性理論」",
      "url": "https://ja.wikipedia.org/wiki/%E7%9B%B8%E5%AF%BE%E6%80%A7%E7%90%86%E8%AB%96#%E6%A6%82%E8%A6%81:~:text=%E5%85%89%E9%80%9F%E3%81%AB%E6%BA%96%E3%81%98%E3%81%9F%E9%AB%98%E9%80%9F%E7%A7%BB%E5%8B%95%E3%82%92%E3%81%99%E3%82%8B%E8%A6%B3%E6%B8%AC%E8%80%85%E9%96%93%E3%81%AE%E6%99%82%E9%96%93%E3%81%A8%E7%A9%BA%E9%96%93%E3%81%AE%E9%96%A2%E4%BF%82%E3%81%AB%E5%AF%BE%E3%81%97%E3%81%A6"
    }
  },
  {
    "id": "fod-umami-ikeda",
    "category": "食と生活",
    "prompt": "昆布だしからうま味成分「グルタミン酸」を\n発見した日本の化学者は誰？",
    "choices": [
      "鈴木梅太郎",
      "池田菊苗",
      "北里柴三郎",
      "高峰譲吉"
    ],
    "answer": 1,
    "explanation": "1908年に東京帝国大学の池田菊苗が湯豆腐の昆布だしからグルタミン酸を単離し、基本味の一つ「うま味」と名付けました。",
    "hint": "1908年にうま味を発見し、後に調味料の工業化にも関わった化学者です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「池田菊苗」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B1%A0%E7%94%B0%E8%8F%8A%E8%8B%97#:~:text=%E3%81%86%E3%81%BE%E5%91%B3%E3%81%AE%E7%B4%A0%E3%81%A7%E3%81%82%E3%82%8BL%2D%E3%82%B0%E3%83%AB%E3%82%BF%E3%83%9F%E3%83%B3%E9%85%B8%E3%83%8A%E3%83%88%E3%83%AA%E3%82%A6%E3%83%A0%E7%B4%8430%20g%E3%82%92%E5%BE%97%E3%82%8B%E3%81%93%E3%81%A8%E3%81%AB%E6%88%90%E5%8A%9F%E3%80%82"
    }
  },
  {
    "id": "fod-kombu-umami",
    "category": "食と生活",
    "prompt": "昆布だしに多く含まれる、\n代表的なうま味成分であるアミノ酸は？",
    "choices": [
      "グルタミン酸",
      "グアニル酸",
      "クエン酸",
      "イノシン酸"
    ],
    "answer": 0,
    "explanation": "昆布のうま味の主成分はアミノ酸の一種であるグルタミン酸です。トマトやチーズなどにも多く含まれています。",
    "hint": "チーズや熟したトマトにも豊富に含まれるアミノ酸系のうま味成分です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「グルタミン酸」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%83%AB%E3%82%BF%E3%83%9F%E3%83%B3%E9%85%B8#%E5%AD%98%E5%9C%A8:~:text=%E3%82%B0%E3%83%AB%E3%82%BF%E3%83%9F%E3%83%B3%E9%85%B8%E3%81%AF%E3%82%B3%E3%83%B3%E3%83%96%E3%80%81%E3%83%81%E3%83%BC%E3%82%BA%E3%80%81%E7%B7%91%E8%8C%B6%E3%81%AA%E3%81%A9%E3%81%AB%E5%A4%A7%E9%87%8F%E3%81%AB%E5%90%AB%E3%81%BE%E3%82%8C%E3%82%8B%E3%81%BB%E3%81%8B"
    }
  },
  {
    "id": "fod-katsuobushi-umami",
    "category": "食と生活",
    "prompt": "かつお節や煮干しなどの魚介類に\n多く含まれる主なうま味成分は？",
    "choices": [
      "コハク酸",
      "グアニル酸",
      "グルタミン酸",
      "イノシン酸"
    ],
    "answer": 3,
    "explanation": "かつお節や肉類に多いうま味成分は核酸系のイノシン酸です。昆布のグルタミン酸と合わせるとうま味が相乗効果で強く感じられます。",
    "hint": "昆布の成分と合わせると「うま味の相乗効果」を生む、魚や肉に多い核酸系成分です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「イノシン酸」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%83%8E%E3%82%B7%E3%83%B3%E9%85%B8#%E5%88%A9%E7%94%A8:~:text=%E3%81%8B%E3%81%A4%E3%81%8A%E7%AF%80%E3%81%AE%E6%97%A8%E5%91%B3%E3%81%AE%E4%B8%BB%E6%88%90%E5%88%86%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "fod-shiitake-umami",
    "category": "食と生活",
    "prompt": "干しシイタケを水で戻したときに\n豊富に得られるキノコ由来のうま味成分は？",
    "choices": [
      "グアニル酸",
      "グルタミン酸",
      "イノシン酸",
      "コハク酸"
    ],
    "answer": 0,
    "explanation": "干しシイタケに多いうま味成分はグアニル酸です。乾燥と水戻しの過程で酵素が働き、生シイタケより格段に増えます。",
    "hint": "三大うま味成分の一つで、乾燥キノコに特に多く含まれる核酸系の成分です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「グアニル酸」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%82%A2%E3%83%8B%E3%83%AB%E9%85%B8#%E5%88%A9%E7%94%A8:~:text=5'%2DGMP%E3%81%AF%E3%82%B7%E3%82%A4%E3%82%BF%E3%82%B1%E3%82%84%E3%82%A8%E3%83%8E%E3%82%AD%E3%82%BF%E3%82%B1%E3%81%AA%E3%81%A9%E3%81%AE%E3%82%AD%E3%83%8E%E3%82%B3%E9%A1%9E%E3%81%AE%E3%81%86%E3%81%BE%E5%91%B3%E6%88%90%E5%88%86%E3%81%A7%E3%81%82%E3%82%8A%E5%B7%A5%E6%A5%AD%E7%9A%84%E3%81%AB%E7%94%9F%E7%94%A3%E3%81%95%E3%82%8C%E3%81%A6"
    }
  },
  {
    "id": "fod-katsuobushi-honkarebushi",
    "category": "食と生活",
    "prompt": "かつお節のうち、カビ付けと天日干しを\n繰り返して熟成させたものは何と呼ばれる？",
    "choices": [
      "本枯節",
      "なまり節",
      "荒節",
      "亀節"
    ],
    "answer": 0,
    "explanation": "燻製・乾燥させた「荒節」の表面を削り、優良なカビ付けと日干しを繰り返して水分を抜き熟成させたものが「本枯節」です。",
    "hint": "十分に乾燥させて「枯らす」工程を経た、上品なだしが取れる最高級品です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「鰹節」",
      "url": "https://ja.wikipedia.org/wiki/%E9%B0%B9%E7%AF%80#%E8%A3%BD%E9%80%A0%E5%B7%A5%E7%A8%8B:~:text=%E8%8D%92%E7%AF%80%E3%81%AB%E3%82%AB%E3%83%93%E3%82%92%E4%BB%98%E3%81%91%E3%82%8B%E3%81%93%E3%81%A8%E3%81%AB%E3%82%88%E3%82%8A,%E3%81%92%E7%AF%80%E3%81%AA%E3%81%A9%E5%91%BC%E3%81%B3%E5%90%8D%E3%81%8C%E7%95%B0%E3%81%AA%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-tofu-nigari",
    "category": "食と生活",
    "prompt": "豆乳を固めて豆腐を作るときに使う\n伝統的な凝固剤「にがり」の主成分は？",
    "choices": [
      "炭酸カルシウム",
      "塩化ナトリウム",
      "塩化マグネシウム",
      "水酸化ナトリウム"
    ],
    "answer": 2,
    "explanation": "海水から食塩を結晶させて取り除いた後に残る液体が「にがり」で、主成分の塩化マグネシウムが豆乳のたんぱく質を凝固させます。",
    "hint": "海水由来のミネラルの一種で、名前の通り独特の苦味を持つ化合物です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「にがり」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%AB%E3%81%8C%E3%82%8A#%E9%A3%9F%E5%93%81:~:text=%E7%B2%97%E8%A3%BD%E6%B5%B7%E6%B0%B4%E3%83%9E%E3%82%B0%E3%83%8D%E3%82%B7%E3%82%A6%E3%83%A0%E3%81%AF%E8%B1%86%E8%85%90%E3%81%AE%E5%87%9D%E5%9B%BA%E5%89%A4%E3%81%A8%E3%81%97%E3%81%A6%E4%BD%BF%E7%94%A8%E3%81%97%E3%81%9F%E5%A0%B4%E5%90%88%E3%81%A8"
    }
  },
  {
    "id": "fod-natto-straw",
    "category": "食と生活",
    "prompt": "納豆菌が自然界で多く生息しており、\n昔ながらの納豆作りに包材として使われたものは？",
    "choices": [
      "竹の皮",
      "クズの葉",
      "稲わら",
      "スギの樹皮"
    ],
    "answer": 2,
    "explanation": "納豆菌は枯れ草や稲わらに広く生息しています。熱に強い芽胞を作るため、煮沸した稲わらに蒸した大豆を包むと納豆菌だけが生き残って発酵します。",
    "hint": "米の収穫後に残る茎を乾燥させたもので、「つと納豆」の包みにも使われます。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「納豆」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B4%8D%E8%B1%86#%E8%A1%9B%E7%94%9F%E9%9D%A2:~:text=%E3%81%93%E3%81%AE%E8%A3%BD%E6%B3%95%E3%81%A7%E3%81%AE%E7%B4%8D%E8%B1%86%E8%8F%8C%E3%81%AF%E8%80%90%E7%86%B1%E6%80%A7%E3%81%AE%E9%AB%98%E3%81%84%E8%8A%BD%E8%83%9E%E3%81%A8%E3%81%AA%E3%81%A3%E3%81%A6%E8%97%81%E3%81%AB%E4%BB%98%E7%9D%80%E3%81%97%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "fod-miso-mame",
    "category": "食と生活",
    "prompt": "米麹を使う米味噌、麦麹を使う麦味噌に対し、\n大豆そのものに麹菌をつけて作る味噌は？",
    "choices": [
      "豆味噌",
      "白味噌",
      "合わせ味噌",
      "甘味噌"
    ],
    "answer": 0,
    "explanation": "八丁味噌などで知られる豆味噌は、蒸した大豆にそのまま麹菌をつけて豆麹を作り、長期熟成させるため濃厚なうま味と濃い色になります。",
    "hint": "愛知県の八丁味噌などが代表例で、原料の名前がそのまま付いています。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「味噌」",
      "url": "https://ja.wikipedia.org/wiki/%E5%91%B3%E5%99%8C#%E7%B1%B3%E5%91%B3%E5%99%8C%E5%8F%8A%E3%81%B3%E9%BA%A6%E5%91%B3%E5%99%8C:~:text=%E7%B1%B3%E5%91%B3%E5%99%8C%E3%81%AB%E4%BD%BF%E7%94%A8%E3%81%99%E3%82%8B%E7%B1%B3%E9%BA%B9%E3%80%81%E9%BA%A6%E5%91%B3%E5%99%8C%E3%81%AB%E4%BD%BF%E7%94%A8%E3%81%99%E3%82%8B%E9%BA%A6%E9%BA%B9%E3%81%AF"
    }
  },
  {
    "id": "fod-shoyu-wheat",
    "category": "食と生活",
    "prompt": "一般的な濃口醤油の主な原料は、\n大豆・食塩・水と、もう1つは何？",
    "choices": [
      "そば",
      "大麦",
      "小麦",
      "米"
    ],
    "answer": 2,
    "explanation": "濃口醤油はおよそ同量の大豆と炒って砕いた小麦に麹菌を繁殖させ、食塩水を加えて発酵・熟成させます。小麦が豊かな香りと甘みを生みます。",
    "hint": "パンやうどんの原料としてもおなじみの穀物を炒って使います。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「醤油」",
      "url": "https://ja.wikipedia.org/wiki/%E9%86%A4%E6%B2%B9#%E6%A6%82%E8%A6%81:~:text=%E5%A4%A7%E8%B1%86%E3%83%BB%E5%B0%8F%E9%BA%A6%E3%83%BB%E5%A1%A9%E3%82%92%E5%8E%9F%E6%96%99%E3%81%A8%E3%81%97"
    }
  },
  {
    "id": "fod-sake-heiko",
    "category": "食と生活",
    "prompt": "日本酒の醸造で、麹による糖化と酵母による\nアルコール発酵が同じ容器で同時に進む仕組みは？",
    "choices": [
      "連続蒸留",
      "単行複発酵",
      "並行複発酵",
      "単発酵"
    ],
    "answer": 2,
    "explanation": "日本酒は一つのもろみの中で麹がデンプンを糖に変えながら、同時に酵母が糖をアルコールへ変える「並行複発酵」という高度な製法で造られます。",
    "hint": "2つの発酵工程が「並んで同時に」進むことを表す名称です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「並行複発酵」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%A6%E8%A1%8C%E8%A4%87%E7%99%BA%E9%85%B5#:~:text=%E9%BA%B9%E3%81%AE%E9%85%B5%E7%B4%A0%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E3%83%87%E3%83%B3%E3%83%97%E3%83%B3%E3%81%8C%E3%83%96%E3%83%89%E3%82%A6%E7%B3%96%E3%81%AB%E5%A4%89%E5%8C%96%E3%81%99%E3%82%8B%E7%B3%96%E5%8C%96%E3%81%A8"
    }
  },
  {
    "id": "fod-sake-seimai",
    "category": "食と生活",
    "prompt": "日本酒のラベルに「精米歩合60%」とあるとき、\n玄米の表層は何%削り落とされている？",
    "choices": [
      "20%",
      "40%",
      "60%",
      "80%"
    ],
    "answer": 1,
    "explanation": "精米歩合は玄米を削った後に「残った白米の割合」を表します。したがって精米歩合60%とは、外側の40%を削り落とした状態です。",
    "hint": "表示されている数字は削った量ではなく、中心部として「残った割合」です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「精米歩合」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B2%BE%E7%B1%B3%E6%AD%A9%E5%90%88#:~:text=%E7%99%BD%E7%B1%B3(%E7%8E%84%E7%B1%B3%E3%81%8B%E3%82%89%E3%81%AC%E3%81%8B%E3%80%81%E8%83%9A%E8%8A%BD%E7%AD%89%E3%81%AE%E8%A1%A8%E5%B1%A4%E9%83%A8%E3%82%92%E5%8F%96%E3%82%8A%E5%8E%BB%E3%81%A3%E3%81%9F%E7%8A%B6%E6%85%8B%E3%81%AE%E7%B1%B3%E3%82%92%E3%81%84%E3%81%84"
    }
  },
  {
    "id": "fod-mirin-alcohol",
    "category": "食と生活",
    "prompt": "「本みりん」と「みりん風調味料」の大きな違いは、\n本みりんに約14%含まれている何の有無？",
    "choices": [
      "食塩",
      "クエン酸",
      "アルコール",
      "酢酸"
    ],
    "answer": 2,
    "explanation": "本みりんはもち米・米麹・焼酎などで造られる酒類で、約14%のアルコールを含みます。みりん風調味料は1%未満のため酒税がかかりません。",
    "hint": "魚の臭みを消したり煮崩れを防いだりする働きがあり、酒税法の対象になる成分です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「みりん」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%BF%E3%82%8A%E3%82%93#:~:text=%E3%81%BF%E3%82%8A%E3%82%93%E9%A2%A8%E8%AA%BF%E5%91%B3%E6%96%99%EF%BC%88%E3%82%A2%E3%83%AB%E3%82%B3%E3%83%BC%E3%83%AB%E5%BA%A6%E6%95%B01%25%E6%9C%AA%E6%BA%80%EF%BC%89"
    }
  },
  {
    "id": "fod-tea-same-plant",
    "category": "食と生活",
    "prompt": "緑茶・ウーロン茶・紅茶は同じ植物の葉から作られる。\nこれらを分ける最大の工程の違いは何？",
    "choices": [
      "摘み取る季節",
      "発酵（酸化）の度合い",
      "栽培する標高",
      "葉の大きさ"
    ],
    "answer": 1,
    "explanation": "いずれもチャノキの葉が原料で、酸化酵素の働きをすぐ止めた不発酵茶が緑茶、途中で止めた半発酵茶がウーロン茶、完全発酵茶が紅茶です。",
    "hint": "茶葉に含まれる酵素の働きをどの段階で止めるかが鍵になります。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「チャノキ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%83%A3%E3%83%8E%E3%82%AD#%E9%A3%B2%E6%96%99:~:text=%E8%8C%B6%E8%91%89%E3%82%92%E8%BB%BD%E3%81%8F%E7%99%BA%E9%85%B5%E3%81%95%E3%81%9B%E3%81%9F%E3%81%AE%E3%81%8C%E3%82%A6%E3%83%BC%E3%83%AD%E3%83%B3%E8%8C%B6%E3%81%A7%E3%80%81%E5%AE%8C%E5%85%A8%E3%81%AB%E7%99%BA%E9%85%B5%E3%81%95%E3%81%9B%E3%81%9F%E3%81%AE%E3%81%8C%E7%B4%85%E8%8C%B6%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "fod-matcha-theanine",
    "category": "食と生活",
    "prompt": "抹茶や玉露の茶葉は収穫前に日光を遮って育てる。\n遮光によって葉に多く残るうま味成分は？",
    "choices": [
      "テアニン",
      "カフェイン",
      "タンニン",
      "カテキン"
    ],
    "answer": 0,
    "explanation": "茶葉のうま味成分テアニンは日光を浴びると渋み成分のカテキンへ変化します。日光を遮ることでテアニンが保たれ、まろやかな甘みが増します。",
    "hint": "日光を浴びると渋み成分のカテキンに変わってしまう、お茶特有のアミノ酸です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「テアニン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%86%E3%82%A2%E3%83%8B%E3%83%B3#%E6%89%80%E5%9C%A8:~:text=%E8%8C%B6%E3%81%AE%E6%97%A8%E5%91%B3%E6%88%90%E5%88%86%E3%81%AE1%E3%81%A4%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-sencha-steaming",
    "category": "食と生活",
    "prompt": "日本の煎茶づくりで、摘んだ茶葉の酸化を止めるため\n最初に行われる一般的な加熱処理は？",
    "choices": [
      "蒸す",
      "油で揚げる",
      "天日で干す",
      "炭火で燻す"
    ],
    "answer": 0,
    "explanation": "中国の緑茶の多くが釜で炒るのに対し、日本の煎茶は摘んだ直後の生葉を蒸気で蒸す「蒸し製」が主流で、鮮やかな緑色と爽やかな香りが保たれます。",
    "hint": "釜で炒る中国緑茶とは違い、水蒸気を使って短時間で熱を通します。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「煎茶」",
      "url": "https://ja.wikipedia.org/wiki/%E7%85%8E%E8%8C%B6#:~:text=%E6%97%A5%E6%9C%AC%E3%81%AE%E7%85%8E%E8%8C%B6%E3%81%A8%E4%B8%AD%E5%9B%BD%E7%B7%91%E8%8C%B6%E3%81%AF%E8%8C%B6%E8%91%89%E3%81%AE%E7%99%BA%E9%85%B5%E3%82%92%E6%AD%A2%E3%82%81%E3%82%8B%EF%BC%88%E6%AE%BA%E9%9D%92%EF%BC%89%E6%96%B9%E6%B3%95%E3%81%8C%E7%95%B0%E3%81%AA%E3%82%8A"
    }
  },
  {
    "id": "fod-wasabi-pungency",
    "category": "食と生活",
    "prompt": "本わさびをすりおろしたときに初めて強い辛みが出るのは、\n酵素反応で何という成分が生じるため？",
    "choices": [
      "カプサイシン",
      "ピペリン",
      "メントール",
      "アリルイソチオシアネート"
    ],
    "answer": 3,
    "explanation": "わさびはそのままかじっても辛くありませんが、すりおろして細胞を壊すと前駆体と酵素が反応し、鼻に抜ける辛み成分アリルイソチオシアネートが発生します。",
    "hint": "からしや大根おろしの辛みにも関係する、揮発性の高い硫黄化合物です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「ワサビ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AF%E3%82%B5%E3%83%93#%E6%9C%89%E5%8A%B9%E6%88%90%E5%88%86:~:text=%E3%83%AF%E3%82%B5%E3%83%93%E3%82%92%E3%81%99%E3%82%8A%E4%B8%8B%E3%82%8D%E3%81%99%E9%81%8E%E7%A8%8B%E3%81%A7%E7%B4%B0%E8%83%9E%E3%81%AB%E3%81%82%E3%82%8B%E9%85%B5%E7%B4%A0%E3%81%A8%E5%8F%8D%E5%BF%9C%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%81%AB%E3%82%88%E3%82%8A"
    }
  },
  {
    "id": "fod-konjac-coagulant",
    "category": "食と生活",
    "prompt": "こんにゃく芋からこんにゃくを作るとき、\n弾力ある形に固めるため加えるアルカリ性の凝固剤は？",
    "choices": [
      "酢酸",
      "塩化マグネシウム",
      "クエン酸",
      "水酸化カルシウム"
    ],
    "answer": 3,
    "explanation": "こんにゃくの食物繊維グルコマンナンは水に溶けただけでは固まりませんが、水酸化カルシウム（石灰水）を加えて加熱することで独特の弾力が生まれます。",
    "hint": "「こんにゃく用凝固剤」として売られる、石灰水の正体となる物質です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「コンニャク」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%B3%E3%83%8B%E3%83%A3%E3%82%AF#%E6%97%A5%E6%9C%AC:~:text=%E7%82%AD%E9%85%B8%E3%82%BD%E3%83%BC%E3%83%80%EF%BC%88%E7%82%AD%E9%85%B8%E3%83%8A%E3%83%88%E3%83%AA%E3%82%A6%E3%83%A0%EF%BC%89%E6%B0%B4%E6%BA%B6%E6%B6%B2"
    }
  },
  {
    "id": "fod-soba-nihachi",
    "category": "食と生活",
    "prompt": "そば粉8割に対し、つなぎの小麦粉を2割混ぜて\n打ちやすくした定番のそばを何という？",
    "choices": [
      "田舎そば",
      "更科そば",
      "十割そば",
      "二八そば"
    ],
    "answer": 3,
    "explanation": "そば粉にはグルテンがないため切れやすい性質があります。小麦粉を2割、そば粉を8割で配合する二八そばは、香りと喉ごしの調和が取れた定番です。",
    "hint": "小麦粉「2」とそば粉「8」の配合比率がそのまま名前になっています。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「蕎麦」",
      "url": "https://ja.wikipedia.org/wiki/%E8%95%8E%E9%BA%A6#%E7%94%9F%E8%95%8E%E9%BA%A6%EF%BC%88%E3%81%8D%E3%81%9D%E3%81%B0%EF%BC%89:~:text=%E5%85%83%E6%9D%A5%E3%81%AF%E3%80%8C%E3%81%9D%E3%81%B0%E7%B2%89%E3%81%A0%E3%81%91%E3%81%A7%E6%89%93%E3%81%A3%E3%81%9F%E3%81%9D%E3%81%B0,%E3%81%AA%E3%81%84%E3%81%9D%E3%81%B0%E3%80%8D%E3%82%92%E6%84%8F%E5%91%B3%E3%81%99%E3%82%8B%E3%82%82%E3%81%AE%E3%81%A0%E3%81%A3%E3%81%9F"
    }
  },
  {
    "id": "fod-rice-amylopectin",
    "category": "食と生活",
    "prompt": "もち米がうるち米より強い粘り気を持つのは、\nデンプンのほぼ100%が何という成分でできているため？",
    "choices": [
      "アミロペクチン",
      "アミロース",
      "セルロース",
      "グルテン"
    ],
    "answer": 0,
    "explanation": "米のデンプンはアミロースとアミロペクチンからなります。もち米は枝分かれ構造を持つアミロペクチンがほぼ100%を占めるため、強い粘りが出ます。",
    "hint": "うるち米には2割ほど含まれるアミロースに対し、もち米のほぼすべてを占める成分です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「もち米」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%82%E3%81%A1%E7%B1%B3#%E6%A6%82%E8%A6%81:~:text=%E7%B2%98%E3%82%8A%E3%81%AE%E5%85%83%E3%81%AB%E3%81%AA%E3%82%8B%E3%82%A2%E3%83%9F%E3%83%AD%E3%83%9A%E3%82%AF%E3%83%81%E3%83%B3%E3%81%A8"
    }
  },
  {
    "id": "fod-sushi-gari",
    "category": "食と生活",
    "prompt": "寿司に添えられる甘酢漬けのショウガ「ガリ」の\n名前の由来として広く知られるものは？",
    "choices": [
      "ショウガの古語",
      "考案した職人の名",
      "発祥地の地名",
      "ガリガリという音"
    ],
    "answer": 3,
    "explanation": "「ガリ」という名称は、ショウガを薄く削る際の音や、口に入れて噛んだときの歯切れのよい「ガリガリ」という音に由来するとされています。",
    "hint": "食べるときの食感や、包丁で薄く削る際の様子を擬音語で表したものです。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「ガリ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AC%E3%83%AA#%E8%AA%9E%E6%BA%90:~:text=%E3%81%82%E3%82%8B%E3%81%84%E3%81%AF%E3%82%B7%E3%83%A7%E3%82%A6%E3%82%AC%E3%82%92%E5%88%83%E7%89%A9%E3%81%A7%E8%96%84%E3%81%8F%E5%89%8A%E3%82%8B%E3%81%A8%E3%81%8D%E3%81%AB%E3%82%AC%E3%83%AA%E3%82%AC%E3%83%AA%E3%81%A8%E9%9F%B3%E3%81%8C%E3%81%99%E3%82%8B%E3%81%A8%E3%81%93%E3%82%8D%E3%81%8B%E3%82%89%E3%81%93%E3%81%AE%E5%90%8D%E3%81%8C%E3%81%A4%E3%81%84%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "fod-sushi-narezushi",
    "category": "食と生活",
    "prompt": "現代の握り寿司の原型とされ、魚を塩と飯で\n長期間乳酸発酵させて保存する伝統的な寿司は？",
    "choices": [
      "押し寿司",
      "なれずし",
      "手まり寿司",
      "散らし寿司"
    ],
    "answer": 1,
    "explanation": "滋賀県の鮒寿司に代表される「なれずし」は、酢を使わず飯の乳酸発酵によって魚を長期保存する古い製法で、日本の寿司のルーツとされます。",
    "hint": "滋賀県の「鮒寿司（ふなずし）」がその代表例として知られています。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「なれずし」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%AA%E3%82%8C%E3%81%9A%E3%81%97#:~:text=%E4%B8%BB%E3%81%AB%E9%AD%9A%E3%82%92%E5%A1%A9%E3%81%A8%E3%83%87%E3%83%B3%E3%83%97%E3%83%B3%EF%BC%88%E4%BB%A3%E8%A1%A8%E7%9A%84%E3%81%AB%E3%81%AF%E7%B1%B3%E9%A3%AF%EF%BC%89%E3%81%A7%E4%B9%B3%E9%85%B8%E7%99%BA%E9%85%B5%E3%81%95%E3%81%9B%E3%81%9F%E9%A3%9F%E5%93%81"
    }
  },
  {
    "id": "fod-udon-salt",
    "category": "食と生活",
    "prompt": "うどん作りで小麦粉に水と一緒に加えることで、\nグルテンを引き締めて強いコシを生む材料は？",
    "choices": [
      "重曹",
      "みりん",
      "砂糖",
      "食塩"
    ],
    "answer": 3,
    "explanation": "うどん生地に食塩水を使うと、小麦のたんぱく質からできるグルテンの網目構造が引き締まり、切れにくく強いコシと滑らかな食感が生まれます。",
    "hint": "ゆでる際に大半が湯に溶け出すため、生地に混ぜてもしょっぱくなりすぎません。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「うどん」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%86%E3%81%A9%E3%82%93#%E8%A6%8F%E6%A0%BC:~:text=%E5%B0%8F%E9%BA%A6%E7%B2%89%E3%81%AB%E9%A3%9F%E5%A1%A9%E3%81%A8%E6%B0%B4%E3%82%92%E6%B7%B7%E3%81%9C%E3%81%A6%E3%82%88%E3%81%8F%E7%B7%B4%E3%81%A3%E3%81%9F%E7%94%9F%E5%9C%B0%E3%81%AB%E3%81%A7%E3%82%93%E7%B2%89"
    }
  },
  {
    "id": "fod-nukazuke-lactic",
    "category": "食と生活",
    "prompt": "米ぬかに野菜を漬ける「ぬか漬け」で、\n独特の爽やかな酸味を生み出す主な微生物は？",
    "choices": [
      "酢酸菌",
      "納豆菌",
      "乳酸菌",
      "青カビ"
    ],
    "answer": 2,
    "explanation": "ぬか床の中では主に乳酸菌と酵母が共生して発酵を行います。乳酸菌が作り出す乳酸が、ぬか漬けの酸味と雑菌を抑える保存性を生みます。",
    "hint": "ヨーグルトやチーズの発酵でも中心的な働きをする細菌の仲間です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「糠漬け」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B3%A0%E6%BC%AC%E3%81%91#%E7%99%BA%E9%85%B5:~:text=%E4%B9%B3%E9%85%B8%E8%8F%8C%E3%81%A8%E9%85%B5%E6%AF%8D%E3%81%AE%E5%83%8D%E3%81%8D%E3%81%A7%E3%81%AC%E3%81%8B%E6%BC%AC%E3%81%91%E3%81%AE%E7%8B%AC%E7%89%B9%E3%81%AE%E9%A6%99%E5%91%B3%E3%81%8C%E4%BD%9C%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%81%A8%E8%80%83%E3%81%88%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "fod-yuba-film",
    "category": "食と生活",
    "prompt": "豆乳をじっくり加熱したとき、表面に張る\nたんぱく質と脂質の薄い膜をすくい上げた食材は？",
    "choices": [
      "おから",
      "生麩",
      "湯葉",
      "寒天"
    ],
    "answer": 2,
    "explanation": "豆乳を温めると表面の水分が蒸発し、たんぱく質と脂質が凝集して薄い膜ができます。これを竹串などで引き上げたものが京都や日光の名産「湯葉」です。",
    "hint": "京都や日光の名産品として知られ、精進料理にも欠かせない食材です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「ゆば」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%86%E3%81%B0#%E6%97%A5%E6%9C%AC%E3%81%AE%E3%82%86%E3%81%B0%EF%BC%88%E6%B9%AF%E8%91%89%E3%81%A8%E6%B9%AF%E6%B3%A2%EF%BC%89:~:text=%E4%BA%AC%E9%83%BD%E3%81%AE%E6%B9%AF%E8%91%89%E3%81%AF%E8%86%9C%E3%81%AE%E7%AB%AF%E3%81%AB%E4%B8%B2%E3%82%92%E5%85%A5%E3%82%8C%E3%81%A6%E5%BC%95%E3%81%8D%E4%B8%8A%E3%81%92%E3%82%8B%E3%81%9F%E3%82%81%E4%B8%80%E6%9E%9A%E3%81%AA%E3%81%AE%E3%81%AB%E5%AF%BE%E3%81%97"
    }
  },
  {
    "id": "fod-koyadofu-freeze",
    "category": "食と生活",
    "prompt": "豆腐を凍結・熟成・乾燥させて作る保存食\n「高野豆腐」の、製法にちなんだ別名は？",
    "choices": [
      "焼き豆腐",
      "押し豆腐",
      "揚げ豆腐",
      "凍り豆腐"
    ],
    "answer": 3,
    "explanation": "高野豆腐は冬の厳しい寒さで豆腐を凍らせてから乾燥させる伝統製法から「凍り豆腐」や「凍み豆腐」とも呼ばれ、スポンジ状の構造がだしをよく吸います。",
    "hint": "冬の寒さを利用して豆腐の水分を氷の結晶にする工程がそのまま名前に表れています。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「高野豆腐」",
      "url": "https://ja.wikipedia.org/wiki/%E9%AB%98%E9%87%8E%E8%B1%86%E8%85%90#%E6%AD%B4%E5%8F%B2%E3%83%BB%E5%90%8D%E7%A7%B0%E8%B5%B7%E6%BA%90:~:text=%E7%94%B2%E4%BF%A1%E8%B6%8A%E3%83%BB%E6%9D%B1%E5%8C%97%E3%83%BB%E5%8C%97%E6%B5%B7%E9%81%93%E3%81%A7%E4%BD%9C%E3%82%89%E3%82%8C%E3%82%8B%E4%BC%9D%E7%B5%B1%E7%9A%84%E3%81%AA%E8%A3%BD%E6%B3%95%E3%81%AE%E5%87%8D%E3%82%8A%E8%B1%86%E8%85%90%E3%81%AF"
    }
  },
  {
    "id": "fod-pizza-margherita",
    "category": "食と生活",
    "prompt": "ナポリの定番ピザ「マルゲリータ」の\n赤・白・緑の食材は、何を表すとされる？",
    "choices": [
      "地中海の四季",
      "イタリア国旗の色",
      "ナポリの街並み",
      "王家の紋章の色"
    ],
    "answer": 1,
    "explanation": "トマトソースの赤、モッツァレラチーズの白、バジルの緑の3色がイタリア国旗になぞらえられ、王妃マルゲリータに献上された逸話で広く知られます。",
    "hint": "緑・白・赤の縦三色旗としておなじみの、発祥国のシンボルです。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「マルゲリータ (ピッツァ)」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%AB%E3%82%B2%E3%83%AA%E3%83%BC%E3%82%BF_(%E3%83%94%E3%83%83%E3%83%84%E3%82%A1)#%E9%80%B8%E8%A9%B1:~:text=%E3%83%90%E3%82%B8%E3%83%AB%E3%81%AE%E7%B7%91%E3%81%A8%E3%82%A4%E3%82%BF%E3%83%AA%E3%82%A2%E3%81%AE%E5%9B%BD%E6%97%97%E3%81%AE%E8%89%B2%E5%90%88%E3%81%84%E3%82%92%E7%8E%8B%E5%A6%83%E3%81%8C%E5%A4%A7%E5%A4%89%E3%81%AB%E6%B0%97%E3%81%AB%E5%85%A5%E3%81%A3%E3%81%9F%E3%81%93%E3%81%A8%E3%81%8B%E3%82%89"
    }
  },
  {
    "id": "fod-pasta-durum",
    "category": "食と生活",
    "prompt": "本格的な乾燥パスタの原料に主に使われる、\n硬質で黄色みを帯びた小麦の種類は？",
    "choices": [
      "薄力小麦",
      "デュラム小麦",
      "スペルト小麦",
      "ライ麦"
    ],
    "answer": 1,
    "explanation": "デュラム小麦はたんぱく質を豊富に含む非常に硬い小麦で、粗挽きにした「セモリナ粉」を使うことで、ゆでても煮崩れしにくい弾力あるパスタになります。",
    "hint": "粗挽きにしたものは「セモリナ粉」と呼ばれ、パスタの袋にもよく書かれています。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「デュラムコムギ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%83%A5%E3%83%A9%E3%83%A0%E3%82%B3%E3%83%A0%E3%82%AE#:~:text=%E3%82%BB%E3%83%A2%E3%83%AA%E3%83%8A%E3%81%A8%E3%81%84%E3%81%86%E9%BB%84%E8%89%B2%E3%81%84%E8%83%9A%E4%B9%B3%E3%81%AE%E7%B2%97%E7%B2%92%E3%81%A8%E3%81%97%E3%81%A6%E5%8F%96%E3%82%8A%E5%87%BA%E3%81%97"
    }
  },
  {
    "id": "fod-pasta-aldente",
    "category": "食と生活",
    "prompt": "パスタの理想的なゆで加減「アルデンテ」は、\nイタリア語で直訳するとどのような意味？",
    "choices": [
      "芯がない",
      "歯に当たる",
      "よく絡む",
      "熱いまま"
    ],
    "answer": 1,
    "explanation": "イタリア語の「al dente」は直訳すると「歯に（当たる）」という意味で、噛んだときにわずかに芯の弾力を感じる絶妙なゆで加減を指します。",
    "hint": "「デンタル（歯科の）」と同じ語源の言葉が含まれています。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「アルデンテ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%AB%E3%83%87%E3%83%B3%E3%83%86#%E6%A6%82%E8%A6%81:~:text=%22al%20dente%22%20%E3%82%92%E7%9B%B4%E8%A8%B3%E3%81%99%E3%82%8B%E3%81%A8%E3%80%8C%E6%AD%AF%E3%81%BE%E3%81%A7%E3%80%8D"
    }
  },
  {
    "id": "fod-croissant-origin",
    "category": "食と生活",
    "prompt": "フランスパンと並び親しまれる「クロワッサン」の\n原型となった三日月形パンの発祥地とされる国は？",
    "choices": [
      "オーストリア",
      "イタリア",
      "スペイン",
      "ベルギー"
    ],
    "answer": 0,
    "explanation": "クロワッサンの原型はオーストリア・ウィーンの三日月形のパン「キプフェル」とされ、後にフランスへ伝わってバターを折り込む製法へと発展しました。",
    "hint": "音楽の都ウィーンを首都に持つヨーロッパの国です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「クロワッサン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AF%E3%83%AD%E3%83%AF%E3%83%83%E3%82%B5%E3%83%B3#%E6%AD%B4%E5%8F%B2:~:text=%E3%81%9D%E3%81%AE%E8%A3%BD%E6%B3%95%E3%81%8C%E3%83%95%E3%83%A9%E3%83%B3%E3%82%B9%E3%81%AB%E4%BC%9D%E3%81%88%E3%82%89%E3%82%8C%E3%81%9F%E3%81%A8%E3%81%84%E3%81%86,%E4%BF%AE%E9%81%93%E4%BC%9A%E3%81%AE%E5%88%B6%E6%9C%8D%E3%81%AE%E8%89%B2%E3%81%AB%E5%9F%BA%E3%81%A5%E3%81%8F%EF%BC%89%E3%80%82"
    }
  },
  {
    "id": "fod-curry-turmeric",
    "category": "食と生活",
    "prompt": "カレー粉の鮮やかな黄色のもとになっている、\nウコンの根茎を乾燥させたスパイスは？",
    "choices": [
      "クミン",
      "ターメリック",
      "カルダモン",
      "コリアンダー"
    ],
    "answer": 1,
    "explanation": "ターメリックはショウガ科ウコン属の根茎を乾燥・粉末化したスパイスで、黄色い色素成分クルクミンがカレーの代表的な色合いを生み出します。",
    "hint": "黄色い天然色素クルクミンを含み、たくあんの着色などにも使われます。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「ウコン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%82%B3%E3%83%B3#%E5%88%A9%E7%94%A8:~:text=%E3%82%AB%E3%83%AC%E3%83%BC%E3%81%AE%E3%82%B9%E3%83%91%E3%82%A4%E3%82%B9%E3%81%AE%E4%B8%80%E3%81%A4%E3%80%81%E3%80%8C%E3%82%BF%E3%83%BC%E3%83%A1%E3%83%AA%E3%83%83%E3%82%AF%E3%80%8D%E3%81%AB%E3%81%AA%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7%E3%82%82%E3%82%88%E3%81%8F%E7%9F%A5%E3%82%89%E3%82%8C%E3%82%8B"
    }
  },
  {
    "id": "fod-chili-capsaicin",
    "category": "食と生活",
    "prompt": "唐辛子に含まれ、口の中で強い辛みや\n熱さを感じさせる主成分は？",
    "choices": [
      "カプサイシン",
      "ピペリン",
      "ジンゲロール",
      "サンショオール"
    ],
    "answer": 0,
    "explanation": "唐辛子の辛み成分カプサイシンは、舌や口腔の痛覚・温度受容体を刺激するため、味覚ではなく熱い・痛いといった感覚として脳に伝わります。",
    "hint": "油やアルコールには溶けやすいが水には溶けにくい、唐辛子特有の辛み物質です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「カプサイシン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%97%E3%82%B5%E3%82%A4%E3%82%B7%E3%83%B3#:~:text=%E5%94%90%E8%BE%9B%E5%AD%90%E3%81%AE%E8%BE%9B%E5%91%B3%E3%82%92%E3%82%82%E3%81%9F%E3%82%89%E3%81%99%E4%B8%BB%E6%88%90%E5%88%86%E3%81%A7%E3%80%81%E8%BE%9B%E5%91%B3%E3%81%AE%E6%8C%87%E6%A8%99%E3%81%A7%E3%81%82%E3%82%8B%E3%82%B9%E3%82%B3%E3%83%B4%E3%82%A3%E3%83%AB%E5%80%A4%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E5%9F%BA%E6%BA%96%E7%89%A9%E8%B3%AA%E3%80%82"
    }
  },
  {
    "id": "fod-pepper-white",
    "category": "食と生活",
    "prompt": "黒コショウと白コショウは同じ植物の実から作る。\n白コショウは完熟した実の何を取り除いたもの？",
    "choices": [
      "中心の胚芽",
      "外皮（果皮）",
      "辛み成分",
      "実の先端"
    ],
    "answer": 1,
    "explanation": "未熟な緑の実を皮ごと乾燥させたのが黒コショウ、完熟した赤い実を水に浸して外皮を取り除き乾燥させたのがマイルドな香りの白コショウです。",
    "hint": "皮ごと干した黒コショウに比べ、中の白い種子の部分だけを使うため色が白くなります。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「コショウ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%82%B7%E3%83%A7%E3%82%A6#%E7%A8%AE%E9%A1%9E:~:text=%E5%A4%96%E7%9A%AE%EF%BC%88%E5%A4%96%E6%9E%9C%E7%9A%AE%E3%83%BB%E4%B8%AD%E6%9E%9C%E7%9A%AE%EF%BC%89%E3%81%AE%E9%99%A4%E5%8E%BB%E3%81%AA%E3%81%A9%E3%81%AE%E9%81%95%E3%81%84%E3%81%AB%E3%82%88%E3%82%8A"
    }
  },
  {
    "id": "fod-saffron-stigma",
    "category": "食と生活",
    "prompt": "パエリアやブイヤベースの色づけに使われる\n高級スパイス「サフラン」は、花のどの部分？",
    "choices": [
      "花びら",
      "がく",
      "おしべ",
      "めしべ（柱頭）"
    ],
    "answer": 3,
    "explanation": "サフランはアヤメ科のサフランの花から1輪につき3本しかない赤いめしべの柱頭を手作業で摘み取って乾燥させるため、世界で最も高価なスパイスの一つです。",
    "hint": "1つの紫色の花からたった3本しか採れない、鮮やかな赤い糸状の部分です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「サフラン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%83%95%E3%83%A9%E3%83%B3#:~:text=%E3%81%AF%E3%82%A2%E3%83%A4%E3%83%A1%E7%A7%91%E3%81%AE%E5%A4%9A%E5%B9%B4%E8%8D%89%E3%81%8A%E3%82%88%E3%81%B3%E3%81%9D%E3%81%AE%E3%82%81%E3%81%97%E3%81%B9%E3%82%92%E4%B9%BE%E7%87%A5%E3%81%95%E3%81%9B%E3%81%9F%E9%A6%99%E8%BE%9B%E6%96%99%E3%82%92%E3%81%95%E3%81%99%E3%80%82"
    }
  },
  {
    "id": "fod-cinnamon-bark",
    "category": "食と生活",
    "prompt": "アップルパイやチャイの香りづけに使われる\nスパイス「シナモン」は、木のどの部分？",
    "choices": [
      "樹皮",
      "花芽",
      "果実",
      "根"
    ],
    "answer": 0,
    "explanation": "シナモンはクスノキ科の常緑樹の樹皮をはぎ取って乾燥させたスパイスです。乾燥すると自然にくるりと丸まり、おなじみのスティック状になります。",
    "hint": "くるりと筒状に丸まったスティックの姿は、木の幹を覆う部分を乾燥させたものです。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「シナモン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%8A%E3%83%A2%E3%83%B3#%E9%A6%99%E8%BE%9B%E6%96%99:~:text=%E9%A6%99%E8%BE%9B%E6%96%99%E3%81%A8%E3%81%97%E3%81%A6%E3%81%AE%E3%82%B7%E3%83%8A%E3%83%A2%E3%83%B3%EF%BC%88%E3%82%B7%E3%83%B3%E3%83%8A%E3%83%A2%E3%83%B3%E3%81%A8%E3%82%82%EF%BC%89%E3%81%AF%E4%B8%8A%E8%A8%98%E3%81%AE%E3%82%B7%E3%83%8A%E3%83%A2%E3%83%B3%E3%81%AE%E6%A8%B9%E7%9A%AE%E3%82%92%E3%81%AF%E3%81%8C%E3%81%97"
    }
  },
  {
    "id": "fod-cheese-rennet",
    "category": "食と生活",
    "prompt": "多くのナチュラルチーズづくりで、乳のたんぱく質を\n固めてカードを作るために加える酵素は？",
    "choices": [
      "リパーゼ",
      "ペプシン",
      "レンネット",
      "アミラーゼ"
    ],
    "answer": 2,
    "explanation": "レンネット（凝乳酵素）に含まれるキモシンが牛乳のカゼインに作用し、固形分のカードと液体のホエイ（乳清）に分離させることでチーズの元ができます。",
    "hint": "伝統的には子牛の第四胃から抽出されてきた「凝乳酵素」の呼び名です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「レンネット」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AC%E3%83%B3%E3%83%8D%E3%83%83%E3%83%88#%E6%A6%82%E8%A6%81:~:text=%E5%87%9D%E4%B9%B3%E9%85%B5%E7%B4%A0%E6%A8%99%E5%93%81%E3%81%A8%E3%81%97%E3%81%A6%E4%BD%BF%E7%94%A8%E3%81%95%E3%82%8C%E3%82%8B%E3%81%AE%E3%81%AF%E7%94%9F%E5%BE%8C%E7%B4%845%E9%80%B1%E9%BD%A2%E3%81%BE%E3%81%A7%E3%81%AE%E4%BB%94%E7%89%9B%E3%81%AE%E7%AC%AC%E5%9B%9B%E8%83%83%E3%81%8B%E3%82%89%E3%81%AE%E6%8A%BD%E5%87%BA%E7%89%A9%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "fod-blue-cheese-three",
    "category": "食と生活",
    "prompt": "世界三大ブルーチーズに数えられるチーズは、\nロックフォール、ゴルゴンゾーラとあと1つは？",
    "choices": [
      "チェダー",
      "エメンタール",
      "カマンベール",
      "スティルトン"
    ],
    "answer": 3,
    "explanation": "フランスのロックフォール、イタリアのゴルゴンゾーラ、イギリスのスティルトンの3種が「世界三大ブルーチーズ」として広く知られています。",
    "hint": "イギリスを代表する青カビチーズで、ポートワインとの相性の良さでも知られます。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「ブルーチーズ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%96%E3%83%AB%E3%83%BC%E3%83%81%E3%83%BC%E3%82%BA#%E4%BB%A3%E8%A1%A8%E7%9A%84%E3%83%96%E3%83%AB%E3%83%BC%E3%83%81%E3%83%BC%E3%82%BA:~:text=%E3%81%93%E3%82%8C%E3%82%89%E3%82%92%E6%97%A5%E6%9C%AC%E3%81%A7%E3%81%AF%E4%BF%97%E3%81%AB%E3%80%8C%E4%B8%96%E7%95%8C%E4%B8%89%E5%A4%A7%E3%83%96%E3%83%AB%E3%83%BC%E3%83%81%E3%83%BC%E3%82%BA%E3%80%8D%E3%81%A8%E5%91%BC%E3%81%B6%E3%81%93%E3%81%A8%E3%82%82%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-butter-churning",
    "category": "食と生活",
    "prompt": "バターは牛乳から分離したクリーム（乳脂肪）に\nどのような加工を施して固める？",
    "choices": [
      "高温で煮詰める",
      "天日で乾燥させる",
      "激しくかくはんする",
      "にがりを加える"
    ],
    "answer": 2,
    "explanation": "クリームを激しく振り混ぜる（チャーニングする）と、脂肪球を包んでいた膜が破れて脂肪同士が結合し、バター粒とバターミルクに分かれます。",
    "hint": "瓶に生クリームを入れてひたすら振り続ける実験でも手作りできます。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「バター」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%82%BF%E3%83%BC#%E8%A3%BD%E9%80%A0:~:text=%E3%83%90%E3%82%BF%E3%83%BC%E3%83%81%E3%83%A3%E3%83%BC%E3%83%B3%E3%81%A8%E5%91%BC%E3%81%B0%E3%82%8C%E3%82%8B%E6%A9%9F%E6%A2%B0%E3%81%A7%E6%BF%80%E3%81%97%E3%81%8F%E6%94%AA%E6%8B%8C%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7%E8%84%82%E8%82%AA%E7%90%83%E3%81%AE%E8%86%9C%E3%81%8C%E7%A0%B4%E3%82%8C%E3%81%A6"
    }
  },
  {
    "id": "fod-yogurt-coagulation",
    "category": "食と生活",
    "prompt": "牛乳に乳酸菌を加えて発酵させると\nヨーグルトがとろりと固まる主な理由は？",
    "choices": [
      "糖分が結晶化するため",
      "水分が蒸発するため",
      "脂肪分が凍るため",
      "乳酸で酸性になりたんぱく質が固まるため"
    ],
    "answer": 3,
    "explanation": "乳酸菌が牛乳中の乳糖を分解して乳酸を作ると、pHが下がって酸性になり、牛乳のたんぱく質であるカゼインが網目状に凝固してヨーグルトになります。",
    "hint": "牛乳にレモン汁などのすっぱい液体を混ぜたときと同じ仕組みで固まります。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「ヨーグルト」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A8%E3%83%BC%E3%82%B0%E3%83%AB%E3%83%88#%E5%9F%BA%E6%9C%AC%E7%9A%84%E3%81%AA%E4%BD%9C%E3%82%8A%E6%96%B9:~:text=%E4%B9%B3%E5%86%85%E3%81%AE%E7%B3%96%E3%82%92%E4%B9%B3%E9%85%B8%E8%8F%8C%E3%81%8C%E5%88%86%E8%A7%A3%E3%81%97%E4%BD%9C%E3%82%8A%E5%87%BA%E3%81%97%E3%81%9F%E4%B9%B3%E9%85%B8%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6"
    }
  },
  {
    "id": "fod-white-chocolate",
    "category": "食と生活",
    "prompt": "ホワイトチョコレートが茶色ではなく白いのは、\nカカオ豆の成分のうち何だけを使うため？",
    "choices": [
      "カカオマス",
      "カカオハスク",
      "ココアバター",
      "ココアパウダー"
    ],
    "answer": 2,
    "explanation": "ホワイトチョコレートは茶色いカカオマスを使わず、カカオ豆から搾った淡いクリーム色の油脂「ココアバター」に砂糖や乳製品を混ぜて作られます。",
    "hint": "カカオ豆に含まれる、人の体温付近でなめらかに溶ける植物性の油脂成分です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「ホワイトチョコレート」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9B%E3%83%AF%E3%82%A4%E3%83%88%E3%83%81%E3%83%A7%E3%82%B3%E3%83%AC%E3%83%BC%E3%83%88#%E7%89%B9%E5%BE%B4:~:text=%E3%82%AB%E3%82%AB%E3%82%AA%E3%83%9E%E3%82%B9%E3%81%AB%E5%90%AB%E3%81%BE%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E5%8F%A3%E6%BA%B6%E3%81%91%E3%81%AE%E3%82%88%E3%81%84%E6%B2%B9%E5%88%86%E3%82%92%E4%B8%BB%E4%BD%93%E3%81%A8%E3%81%97"
    }
  },
  {
    "id": "fod-coffee-robusta",
    "category": "食と生活",
    "prompt": "世界で広く栽培されるコーヒー豆の二大品種は、\n「アラビカ種」と、強い苦味を持つ何種？",
    "choices": [
      "ティピカ種",
      "リベリカ種",
      "ブルボン種",
      "カネフォラ種（ロブスタ種）"
    ],
    "answer": 3,
    "explanation": "世界のコーヒー生産の大半は風味豊かなアラビカ種と、病害に強く苦味やカフェインが多いカネフォラ種（流通名ロブスタ種）の2種が占めます。",
    "hint": "インスタントコーヒーやエスプレッソのブレンドによく使われる病気に強い品種です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「コーヒーノキ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%BC%E3%83%92%E3%83%BC%E3%83%8E%E3%82%AD#:~:text=%E4%B8%BB%E3%81%AB%E6%A0%BD%E5%9F%B9%E7%A8%AE%EF%BC%88%E3%82%A2%E3%83%A9%E3%83%93%E3%82%AB%E3%82%B3%E3%83%BC%E3%83%92%E3%83%BC%E3%83%8E%E3%82%AD%E3%81%A8%E3%83%AD%E3%83%96%E3%82%B9%E3%82%BF%E3%82%B3%E3%83%BC%E3%83%92%E3%83%BC%E3%83%8E%E3%82%AD%E3%81%AA%E3%81%A9%EF%BC%89%E3%82%92%E6%8C%87%E3%81%99%E3%80%82"
    }
  },
  {
    "id": "fod-espresso-pressure",
    "category": "食と生活",
    "prompt": "イタリア発祥の濃厚なコーヒー「エスプレッソ」は、\n深煎り細挽きの粉に何を通して短時間で抽出する？",
    "choices": [
      "氷で冷やした水",
      "水蒸気のみ",
      "高い圧力をかけたお湯",
      "沸騰した牛乳"
    ],
    "answer": 2,
    "explanation": "エスプレッソは専用マシンで約9気圧の高い圧力をかけたお湯を極細挽きのコーヒー粉に通し、20〜30秒ほどで濃厚なエキスと泡（クレマ）を抽出します。",
    "hint": "重力だけで落とすドリップと違い、マシンで強い力を加えて一気に抽出します。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「エスプレッソ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%82%B9%E3%83%97%E3%83%AC%E3%83%83%E3%82%BD#%E6%AD%B4%E5%8F%B2:~:text=%E3%83%89%E3%83%AA%E3%83%83%E3%83%97%E3%82%B3%E3%83%BC%E3%83%92%E3%83%BC%E3%82%84%E3%82%B5%E3%82%A4%E3%83%95%E3%82%A9%E3%83%B3%E5%BC%8F%E3%81%AE%E3%82%B3%E3%83%BC%E3%83%92%E3%83%BC%E3%81%AE%E3%82%88%E3%81%86%E3%81%AB%E5%9C%A7%E5%8A%9B%E3%82%92%E4%B8%80%E5%88%87%E3%81%8B%E3%81%91%E3%81%9A%E3%81%AB%E6%8A%BD%E5%87%BA%E3%81%99%E3%82%8B%E3%81%AE%E3%81%A8%E9%81%95%E3%81%84"
    }
  },
  {
    "id": "fod-olive-oil-acidity",
    "category": "食と生活",
    "prompt": "国際オリーブ協会の基準で「エキストラバージン\nオリーブオイル」と認められる酸度の上限は？",
    "choices": [
      "0.2%以下",
      "0.8%以下",
      "2.0%以下",
      "5.0%以下"
    ],
    "answer": 1,
    "explanation": "国際オリーブ協会（IOC）の規格では、化学的処理を行わずに搾った油のうち、風味に欠陥がなく遊離脂肪酸の割合（酸度）が0.8%以下のものが最高等級とされます。",
    "hint": "1%を下回る厳しい基準で、新鮮な果実を傷めずに素早く搾ることで達成されます。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「オリーブ・オイル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%AA%E3%83%BC%E3%83%96%E3%83%BB%E3%82%AA%E3%82%A4%E3%83%AB#%E5%93%81%E8%B3%AA%E7%AD%89%E7%B4%9A:~:text=%E6%9E%9C%E6%B1%81%E3%81%8B%E3%82%89%E9%81%A0%E5%BF%83%E5%88%86%E9%9B%A2%E3%81%AA%E3%81%A9%E3%81%AE%E6%A9%9F%E6%A2%B0%E7%9A%84%E5%87%A6%E7%90%86%E3%81%AE%E3%81%BF%E3%81%A7%E5%BE%97%E3%82%89%E3%82%8C%E3%81%9F%E6%B2%B9%E3%82%92%E3%83%B4%E3%82%A1%E3%83%BC%E3%82%B8%E3%83%B3%E3%83%BB%E3%82%AA%E3%83%AA%E3%83%BC%E3%83%96%E3%83%BB%E3%82%AA%E3%82%A4%E3%83%AB%E3%81%A8%E5%91%BC%E3%81%B3"
    }
  },
  {
    "id": "fod-bread-yeast-gas",
    "category": "食と生活",
    "prompt": "パン生地を発酵させるとふっくら膨らむのは、\n酵母（イースト）が糖を分解して何という気体を出すため？",
    "choices": [
      "二酸化炭素",
      "酸素",
      "水素",
      "窒素"
    ],
    "answer": 0,
    "explanation": "パン酵母が生地中の糖を分解してアルコールと二酸化炭素を発生させ、その二酸化炭素の泡をグルテンの膜が閉じ込めることで生地が大きく膨らみます。",
    "hint": "炭酸飲料のシュワシュワの正体と同じ気体です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「パン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%83%B3#%E8%A3%BD%E9%80%A0%E5%B7%A5%E7%A8%8B%E3%83%BB%E5%88%86%E9%A1%9E:~:text=%E9%85%B5%E6%AF%8D%E3%81%8B%E3%83%91%E3%83%B3%E7%A8%AE%E3%82%92%E3%83%91%E3%83%B3%E7%94%9F%E5%9C%B0%E3%81%AB,%E3%83%91%E3%83%B3%E7%94%9F%E5%9C%B0%E3%82%92%E8%86%A8%E3%82%89%E3%81%BE%E3%81%9B"
    }
  },
  {
    "id": "fod-champagne-aoc",
    "category": "食と生活",
    "prompt": "フランスの法律（AOC）により「シャンパン」と\n名乗ることが許される発泡ワインの条件は？",
    "choices": [
      "瓶内熟成が5年以上であること",
      "アルコール度数が15%以上であること",
      "シャンパーニュ地方で規定製法により造られたこと",
      "赤ブドウだけで造られたこと"
    ],
    "answer": 2,
    "explanation": "シャンパンはフランスのシャンパーニュ地方で収穫された指定品種を使い、瓶内二次発酵など厳格な規定製法を満たしたスパークリングワインだけが名乗れます。",
    "hint": "産地と製法を厳しく保護する原産地呼称制度によって、特定の地方産に限られています。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「シャンパン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%A3%E3%83%B3%E3%83%91%E3%83%B3#:~:text=%E3%83%95%E3%83%A9%E3%83%B3%E3%82%B9%E3%81%AE%E5%8E%9F%E7%94%A3%E5%9C%B0%E5%91%BC%E7%A7%B0%E4%BF%9D%E8%AD%B7%E5%88%B6%E5%BA%A6%E3%81%A7%E3%81%82%E3%82%8BAOC%E3%81%AB%E3%82%88%E3%82%8A%E5%8E%B3%E6%A0%BC%E3%81%AB%E8%A6%8F%E5%AE%9A%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-beer-hops",
    "category": "食と生活",
    "prompt": "ビールづくりで独特の苦味や華やかな香りを与え、\n雑菌の繁殖を抑える役割も担う植物は？",
    "choices": [
      "モルト",
      "ライ麦",
      "ホップ",
      "アニス"
    ],
    "answer": 2,
    "explanation": "ビールの原料であるホップ（アサ科のつる性植物）の毬花には苦味成分のルプリンが含まれ、泡持ちを良くし腐敗を防ぐ重要な役割を果たします。",
    "hint": "松ぼっくりのような形をした「毬花（まりばな）」を使うつる性の植物です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「ホップ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9B%E3%83%83%E3%83%97#%E3%83%93%E3%83%BC%E3%83%AB%E9%86%B8%E9%80%A0:~:text=%E3%83%93%E3%83%BC%E3%83%AB%E3%81%AB%E9%A6%99%E3%82%8A%E3%82%92%E4%BB%98%E4%B8%8E%E3%81%99%E3%82%8B%E7%89%A9%E8%B3%AA%E3%82%84%E8%8B%A6%E5%91%B3%E3%82%92%E4%BB%98%E4%B8%8E%E3%81%99%E3%82%8B%E7%89%A9%E8%B3%AA%E3%81%AF%E3%81%93%E3%81%AE%E4%B8%AD%E3%81%AB%E5%90%AB%E3%81%BE%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-balsamic-grape",
    "category": "食と生活",
    "prompt": "イタリア・モデナ地方などの名産品として知られる\n芳醇な「バルサミコ酢」の主な原料は何？",
    "choices": [
      "ブドウ",
      "米",
      "サトウキビ",
      "リンゴ"
    ],
    "answer": 0,
    "explanation": "バルサミコ酢はブドウの搾り汁を煮詰めて木樽で長期間発酵・熟成させた果実酢で、濃厚な甘みと香り、深いこげ茶色が特徴です。",
    "hint": "ワインと同じ果実の搾り汁を煮詰めて木樽で熟成させます。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「バルサミコ酢」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%83%AB%E3%82%B5%E3%83%9F%E3%82%B3%E9%85%A2#:~:text=%E5%8E%9F%E6%96%99%E3%81%8C%E3%83%96%E3%83%89%E3%82%A6%E3%81%AE%E6%BF%83%E7%B8%AE%E6%9E%9C%E6%B1%81%E3%81%A7%E3%81%82%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A8%E3%80%81%E9%95%B7%E6%9C%9F%E3%81%AB%E3%82%8F%E3%81%9F%E3%82%8B%E6%A8%BD%E7%86%9F%E6%88%90%E3%81%8C%E7%89%B9%E5%BE%B4%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-vanilla-orchid",
    "category": "食と生活",
    "prompt": "アイスクリームの香りづけに使われる「バニラ」の\n原料となる植物は、次のどの科に属する？",
    "choices": [
      "バラ科",
      "マメ科",
      "シソ科",
      "ラン科"
    ],
    "answer": 3,
    "explanation": "バニラはメキシコ原産のラン科のつる性植物です。細長いさや状の果実（バニラビーンズ）を収穫後に発酵・乾燥させて甘い香りを引き出します。",
    "hint": "胡蝶蘭やカトレアなど、華やかな観賞用の花が多い植物の仲間です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「バニラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%90%E3%83%8B%E3%83%A9#:~:text=%E3%83%A9%E3%83%B3%E7%A7%91%E3%83%90%E3%83%8B%E3%83%A9%E5%B1%9E%E3%81%AE%E5%B8%B8%E7%B7%91%E3%81%AE%E8%94%93%E6%80%A7%E6%A4%8D%E7%89%A9%E3%80%82"
    }
  },
  {
    "id": "fod-maple-syrup",
    "category": "食と生活",
    "prompt": "カナダの名産品「メープルシロップ」は、\nサトウカエデのどの部分を煮詰めて作られる？",
    "choices": [
      "樹皮",
      "花の蜜",
      "種子",
      "樹液"
    ],
    "answer": 3,
    "explanation": "メープルシロップは早春の雪解け期にサトウカエデの幹から採取したサラサラの樹液を、約40分の1の量になるまで煮詰めて作られます。",
    "hint": "早春に木の幹に小さな穴を開けて採取する透明な液体を約40分の1まで濃縮します。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「メープルシロップ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A1%E3%83%BC%E3%83%97%E3%83%AB%E3%82%B7%E3%83%AD%E3%83%83%E3%83%97#:~:text=%E3%82%B5%E3%83%88%E3%82%A6%E3%82%AB%E3%82%A8%E3%83%87%E3%81%AA%E3%81%A9%E3%81%AE%E6%A8%B9%E6%B6%B2%E3%82%92%E6%BF%83%E7%B8%AE%E3%81%97%E3%81%9F%E7%94%98%E5%91%B3%E6%96%99%E3%80%82"
    }
  },
  {
    "id": "fod-honey-botulism",
    "category": "食と生活",
    "prompt": "満1歳未満の乳児にハチミツを与えてはいけない\n主な理由は、何という菌が含まれるおそれがあるため？",
    "choices": [
      "ボツリヌス菌",
      "黄色ブドウ球菌",
      "大腸菌",
      "サルモネラ菌"
    ],
    "answer": 0,
    "explanation": "ハチミツには自然界に存在するボツリヌス菌の芽胞が混入していることがあり、腸内環境が未熟な1歳未満の乳児では乳児ボツリヌス症を引き起こす危険があります。",
    "hint": "加熱に強い芽胞を作り、腸内細菌が未発達な赤ちゃんの体内で増殖するおそれがある菌です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「蜂蜜」",
      "url": "https://ja.wikipedia.org/wiki/%E8%9C%82%E8%9C%9C#%E4%B9%B3%E5%85%90%E3%83%9C%E3%83%84%E3%83%AA%E3%83%8C%E3%82%B9%E7%97%87:~:text=%E8%9C%82%E8%9C%9C%E3%81%AE%E4%B8%AD%E3%81%AB%E3%81%AF%E8%8A%BD%E8%83%9E%E3%82%92%E5%BD%A2%E6%88%90%E3%81%97%E6%B4%BB%E5%8B%95%E3%82%92%E4%BC%91%E6%AD%A2%E3%81%97%E3%81%9F%E3%83%9C%E3%83%84%E3%83%AA%E3%83%8C%E3%82%B9%E8%8F%8C%E3%81%8C%E5%90%AB%E3%81%BE%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E5%A0%B4%E5%90%88%E3%81%8C%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-bagel-boil",
    "category": "食と生活",
    "prompt": "もっちりとした食感が特徴の輪状のパン「ベーグル」は、\nオーブンで焼く直前にどのような工程を行う？",
    "choices": [
      "油で揚げる",
      "お湯でゆでる",
      "塩をまぶす",
      "冷蔵庫で凍らせる"
    ],
    "answer": 1,
    "explanation": "ベーグルは発酵させた生地を焼く前に熱湯でさっとゆでる（ケトリング）ことで表面のデンプンが糊化し、艶のある皮ともっちり詰まった食感が生まれます。",
    "hint": "「ケトリング」と呼ばれ、このひと手間で外は艶やか、中はむっちりとした食感になります。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「ベーグル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%99%E3%83%BC%E3%82%B0%E3%83%AB#%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E5%A4%A7%E9%99%B8:~:text=%E3%83%A2%E3%83%B3%E3%83%88%E3%83%AA%E3%82%AA%E3%83%BC%E3%83%AB%E3%81%AE%E3%83%99%E3%83%BC%E3%82%B0%E3%83%AB%E3%81%8C%E3%82%82%E3%81%A3%E3%81%A1%E3%82%8A%E3%81%A8%E3%81%97%E3%81%A6%E5%85%A8%E4%BD%93%E3%81%AB%E8%A9%B0%E3%81%BE%E3%81%A3%E3%81%9F%E9%A3%9F%E6%84%9F%E3%81%AB%E3%81%AA%E3%82%8B%E3%81%AE%E3%81%AB%E5%AF%BE%E3%81%97"
    }
  },
  {
    "id": "fod-maillard-reaction",
    "category": "食と生活",
    "prompt": "ステーキの焼き色やトーストの香ばしさを生む、\nアミノ酸と糖が加熱で結びつく化学反応を何という？",
    "choices": [
      "中和反応",
      "光合成",
      "メイラード反応",
      "ケン化反応"
    ],
    "answer": 2,
    "explanation": "食品中の糖とアミノ酸（たんぱく質）が加熱などによって反応し、褐色の物質メラノイジンと複雑な香気成分を生み出す現象をメイラード反応と呼びます。",
    "hint": "1912年にこの反応を報告したフランスの科学者の名にちなみます。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「メイラード反応」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A1%E3%82%A4%E3%83%A9%E3%83%BC%E3%83%89%E5%8F%8D%E5%BF%9C#:~:text=%E8%A4%90%E8%89%B2%E7%89%A9%E8%B3%AA%EF%BC%88%E3%83%A1%E3%83%A9%E3%83%8E%E3%82%A4%E3%82%B8%E3%83%B3%EF%BC%89%E3%82%92%E7%94%9F%E3%81%BF%E5%87%BA%E3%81%99%E5%8F%8D%E5%BF%9C%E3%81%AE%E3%81%93%E3%81%A8%E3%80%82"
    }
  },
  {
    "id": "fod-caramelization",
    "category": "食と生活",
    "prompt": "プリンのソースのように、砂糖だけを加熱したときに\n茶色く色づきほろ苦い香りが出る現象を何という？",
    "choices": [
      "乳化",
      "糊化",
      "カラメル化",
      "糖化"
    ],
    "answer": 2,
    "explanation": "アミノ酸を必要とするメイラード反応とは異なり、糖類のみを高温で加熱して熱分解・重合させ、褐色と独特の香ばしさを生む反応がカラメル化（キャラメル化）です。",
    "hint": "プリンの底に敷くほろ苦い茶色いソースの名前そのままの化学現象です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「キャラメル化」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AD%E3%83%A3%E3%83%A9%E3%83%A1%E3%83%AB%E5%8C%96#%E6%A9%9F%E6%A7%8B:~:text=%E3%82%AD%E3%83%A3%E3%83%A9%E3%83%A1%E3%83%AB%E5%8C%96%E3%81%AF%E9%82%84%E5%85%83%E7%B3%96%E3%81%A8%E3%82%A2%E3%83%9F%E3%83%8E%E9%85%B8%E3%81%A8%E3%81%AE%E9%96%93%E3%81%AB%E7%94%9F%E3%81%98%E3%82%8B%E3%83%A1%E3%82%A4%E3%83%A9%E3%83%BC%E3%83%89%E5%8F%8D%E5%BF%9C%E3%81%A8%E3%81%97%E3%81%B0%E3%81%97%E3%81%B0%E5%8F%96%E3%82%8A%E9%81%95%E3%81%88%E3%82%89%E3%82%8C%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "fod-baking-soda-chem",
    "category": "食と生活",
    "prompt": "焼き菓子を膨らませたり掃除にも使われたりする\n「重曹」の正式な化学名は？",
    "choices": [
      "水酸化ナトリウム",
      "炭酸カルシウム",
      "塩化ナトリウム",
      "炭酸水素ナトリウム"
    ],
    "answer": 3,
    "explanation": "重曹は「重炭酸ソーダ」の略称で、化学名は炭酸水素ナトリウムです。加熱すると分解して二酸化炭素を発生させるため、どら焼きやカルメ焼きの膨張剤になります。",
    "hint": "化学式はNaHCO3で表され、熱すると二酸化炭素を出す弱アルカリ性の白い粉です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「炭酸水素ナトリウム」",
      "url": "https://ja.wikipedia.org/wiki/%E7%82%AD%E9%85%B8%E6%B0%B4%E7%B4%A0%E3%83%8A%E3%83%88%E3%83%AA%E3%82%A6%E3%83%A0#%E8%AA%BF%E7%90%86:~:text=%E3%83%99%E3%83%BC%E3%82%AD%E3%83%B3%E3%82%B0%E3%83%91%E3%82%A6%E3%83%80%E3%83%BC%E3%81%AE%E4%BB%A3%E6%9B%BF%E5%93%81,%E3%82%BD%E3%83%BC%E3%83%80%E3%83%96%E3%83%AC%E3%83%83%E3%83%89%E3%81%A8%E5%91%BC%E3%81%B0%E3%82%8C%E3%82%8B%EF%BC%89%E3%82%84%E3%82%AF%E3%83%83%E3%82%AD%E3%83%BC"
    }
  },
  {
    "id": "fod-gelatin-collagen",
    "category": "食と生活",
    "prompt": "口どけのよいゼリーやグミを固める材料\n「ゼラチン」の主な原料となる成分は？",
    "choices": [
      "トウモロコシのデンプン",
      "動物のコラーゲン",
      "海藻の食物繊維",
      "果物のペクチン"
    ],
    "answer": 1,
    "explanation": "ゼラチンは牛や豚の皮・骨などに含まれるたんぱく質「コラーゲン」を加熱抽出して精製したもので、人の体温付近で溶ける滑らかな口どけが特徴です。",
    "hint": "牛や豚の皮や骨に豊富に含まれ、美容成分としてもよく知られるたんぱく質です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「ゼラチン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BC%E3%83%A9%E3%83%81%E3%83%B3#%E6%A6%82%E8%A6%81:~:text=%E3%82%A6%E3%82%B7%E3%82%84%E3%82%A6%E3%83%9E%E3%81%AA%E3%81%A9%E3%81%AE%E5%8B%95%E7%89%A9%E3%81%AE%E7%9A%AE%E3%82%84%E8%85%B1%E3%81%AA%E3%81%A9%E3%82%92%E7%85%AE%E8%A9%B0%E3%82%81%E3%81%A6%E6%8A%BD%E5%87%BA%E3%81%97%E3%81%9F%E3%82%BF%E3%83%B3%E3%83%91%E3%82%AF%E8%B3%AA%E6%88%90%E5%88%86%E3%82%92%E8%86%A0%EF%BC%88%E3%81%AB%E3%81%8B%E3%82%8F%EF%BC%89%E3%81%A8%E3%81%84%E3%81%86%E3%81%8C"
    }
  },
  {
    "id": "fod-agar-seaweed",
    "category": "食と生活",
    "prompt": "羊羹やあんみつを固める植物性の凝固剤\n「寒天」の主な原料となる海藻は？",
    "choices": [
      "アオサ",
      "テングサ",
      "コンブ",
      "ワカメ"
    ],
    "answer": 1,
    "explanation": "寒天はテングサやオゴノリといった紅藻類を煮出してところてんを作り、凍結・乾燥させた食材です。ゼラチンと違い常温でも溶けにくい性質があります。",
    "hint": "ところてんの原料としてもおなじみの、赤っぽい色をした海藻（紅藻類）です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「寒天」",
      "url": "https://ja.wikipedia.org/wiki/%E5%AF%92%E5%A4%A9#:~:text=%E3%82%AA%E3%82%B4%E3%83%8E%E3%83%AA%E3%81%AA%E3%81%A9%E3%81%AE%E7%B4%85%E8%97%BB%E9%A1%9E%E3%81%AE%E7%B2%98%E6%B6%B2%E8%B3%AA%E3%82%92%E5%9B%BA%E3%82%81%E3%81%9F%E3%82%82%E3%81%AE%EF%BC%88%E3%83%88%E3%82%B3%E3%83%AD%E3%83%86%E3%83%B3%EF%BC%89%E3%82%92%E5%87%8D%E7%B5%90%E3%83%BB%E4%B9%BE%E7%87%A5%E3%81%95%E3%81%9B%E3%81%9F%E3%82%82%E3%81%AE%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-pectin-jam",
    "category": "食と生活",
    "prompt": "果物を砂糖と煮詰めてジャムを作るとき、\nとろみをつけてゲル状に固める植物由来の成分は？",
    "choices": [
      "セルロース",
      "ペクチン",
      "カゼイン",
      "グルテン"
    ],
    "answer": 1,
    "explanation": "リンゴや柑橘類の皮・果肉に多く含まれる食物繊維ペクチンは、適度な酸と高濃度の砂糖を加えて加熱すると網目構造を作り、ジャム特有のプルプルしたとろみを生みます。",
    "hint": "リンゴや柑橘類に特に多く含まれる水溶性の食物繊維で、酸と砂糖と出会うと固まります。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「ペクチン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9A%E3%82%AF%E3%83%81%E3%83%B3#%E4%BA%BA%E4%BD%93%E3%81%B8%E3%81%AE%E4%BD%9C%E7%94%A8:~:text=%E3%82%92%E5%8A%A0%E3%81%88%E3%81%9F%E9%A3%B2%E6%96%99%E3%81%8C%E6%8E%A8%E5%A5%A8%E3%81%95%E3%82%8C%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "fod-mayonnaise-emulsion",
    "category": "食と生活",
    "prompt": "本来混ざらない油と酢がマヨネーズで均一に混ざる。\nつなぎ（乳化剤）の役割を果たしている材料は？",
    "choices": [
      "砂糖",
      "からし",
      "食塩",
      "卵黄"
    ],
    "answer": 3,
    "explanation": "卵黄に含まれる「レシチン」は水になじむ部分と油になじむ部分の両方を持っており、油の小さな粒を酢の中に均一に分散させる乳化剤として働きます。",
    "hint": "「レシチン」という乳化作用の高い成分を含む、鶏卵の黄色い部分です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「マヨネーズ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%83%A8%E3%83%8D%E3%83%BC%E3%82%BA#%E6%AD%B4%E5%8F%B2:~:text=%E8%A3%BD%E9%80%A0%E9%81%8E%E7%A8%8B%E3%81%A7%E5%8D%B5%E9%BB%84%E3%83%BB%E9%85%A2%E3%83%BB%E6%B2%B9%E3%82%92%E5%AE%8C%E5%85%A8%E3%81%AB%E6%B7%B7%E3%81%9C%E5%90%88%E3%82%8F%E3%81%9B%E3%81%A6%E4%B9%B3%E5%8C%96%E3%81%95%E3%81%9B%E3%82%8B%E3%81%AE%E3%81%AB%E6%89%8B%E9%96%93%E3%81%8C%E3%81%8B%E3%81%8B%E3%82%8B%E3%81%9F%E3%82%81"
    }
  },
  {
    "id": "fod-apple-oxidation",
    "category": "食と生活",
    "prompt": "皮をむいて切ったリンゴの断面が空気に触れると\n茶色く変色するのは、ポリフェノールが何をするため？",
    "choices": [
      "昇華",
      "酸化",
      "発酵",
      "還元"
    ],
    "answer": 1,
    "explanation": "リンゴの細胞が切られると、ポリフェノールと酸化酵素が空気に触れて反応し褐色の物質に変わります。塩水やレモン汁につけるとこの酸化反応を抑えられます。",
    "hint": "鉄がさびるのと同じく、空気中の酸素と結びつく化学変化です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「リンゴ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AA%E3%83%B3%E3%82%B4#%E9%A3%B2%E7%94%A8:~:text=%E3%81%BE%E3%81%9F%E3%83%9D%E3%83%AA%E3%83%95%E3%82%A7%E3%83%8E%E3%83%BC%E3%83%AB%E9%85%B8%E5%8C%96%E9%85%B5%E7%B4%A0%E3%82%82%E5%90%AB%E3%81%BE%E3%82%8C%E3%82%8B%E3%81%9F%E3%82%81"
    }
  },
  {
    "id": "fod-pineapple-protease",
    "category": "食と生活",
    "prompt": "生のパイナップルやキウイをゼラチンゼリーに入れると\n固まりにくくなるのは、どんな酵素が含まれるため？",
    "choices": [
      "脂質分解酵素",
      "セルロース分解酵素",
      "たんぱく質分解酵素",
      "デンプン分解酵素"
    ],
    "answer": 2,
    "explanation": "生のパイナップルのブロメラインやキウイのアクチニジンはたんぱく質分解酵素（プロテアーゼ）であり、たんぱく質であるゼラチンを分解して固まらなくします。",
    "hint": "ゼラチンの正体はコラーゲン由来のたんぱく質です。缶詰では熱で働きが失われます。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「プロテアーゼ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%97%E3%83%AD%E3%83%86%E3%82%A2%E3%83%BC%E3%82%BC#%E3%83%9A%E3%83%97%E3%83%81%E3%83%89%E3%83%AA%E3%82%A2%E3%83%BC%E3%82%BC:~:text=%E7%AC%AC7%E3%81%AE%E8%A7%A6%E5%AA%92%E5%9E%8B%E3%81%AE%E3%82%BF%E3%83%B3%E3%83%91%E3%82%AF%E8%B3%AA%E5%88%86%E8%A7%A3%E9%85%B5%E7%B4%A0%E3%81%A7%E3%81%82%E3%82%8B%E3%82%A2%E3%82%B9%E3%83%91%E3%83%A9%E3%82%AE%E3%83%B3%E3%83%9A%E3%83%97%E3%83%81%E3%83%89%E3%83%AA%E3%82%A2%E3%83%BC%E3%82%BC%E3%81%8C%E5%A0%B1%E5%91%8A%E3%81%95%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "fod-meringue-fat",
    "category": "食と生活",
    "prompt": "卵白を泡立ててメレンゲを作るとき、\n泡立ちを大きく妨げるため混入を避けるべきものは？",
    "choices": [
      "わずかな塩",
      "油分",
      "レモン汁",
      "砂糖"
    ],
    "answer": 1,
    "explanation": "卵白の泡はたんぱく質が空気を包む膜を作ることで安定しますが、ボウルの油汚れや卵黄の脂質が少しでも混ざると膜が壊れやすくなり、うまく泡立ちません。",
    "hint": "卵黄や洗いきれていないボウルに付いていると、泡の膜を壊してしまう成分です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「メレンゲ (菓子)」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A1%E3%83%AC%E3%83%B3%E3%82%B2_(%E8%8F%93%E5%AD%90)#%E6%A6%82%E8%A6%81:~:text=%E6%B3%A1%E3%81%A0%E3%81%A6%E5%99%A8%E3%82%84%E3%83%9C%E3%82%A6%E3%83%AB%E3%81%AB%E6%B2%B9%E5%88%86%E3%81%8C%E6%AE%8B%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B%E3%81%A8%E6%B3%A1%E7%AB%8B%E3%81%9F%E3%81%AA%E3%81%84%E3%80%82"
    }
  },
  {
    "id": "fod-onsen-tamago-temp",
    "category": "食と生活",
    "prompt": "黄身は半熟、白身はとろりと仕上がる「温泉卵」を作る\nお湯の温度帯は、およそ何度が適している？",
    "choices": [
      "約45〜50℃",
      "約65〜70℃",
      "約85〜90℃",
      "約100℃"
    ],
    "answer": 1,
    "explanation": "卵黄は65℃前後から固まり始めますが、卵白が完全に固まるのは75〜80℃付近です。この温度差を利用し、65〜70℃のお湯に浸すと独特の食感に仕上がります。",
    "hint": "卵黄が固まり始める温度より少し高く、卵白が完全に固まる80℃より低い温度帯です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「温泉卵」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B8%A9%E6%B3%89%E5%8D%B5#%E5%8A%A0%E7%86%B1%E6%9D%A1%E4%BB%B6%E4%BE%8B:~:text=65%20%2D%2068%E2%84%83%E7%A8%8B%E5%BA%A6%E3%81%AE%E6%B9%AF%E3%81%AB30%E5%88%86%E7%A8%8B%E5%BA%A6"
    }
  },
  {
    "id": "fod-salt-preservation",
    "category": "食と生活",
    "prompt": "塩漬けや砂糖漬けの食品が腐りにくくなる主な理由は、\n浸透圧の働きで食品や微生物から何を奪うため？",
    "choices": [
      "ミネラル",
      "水分",
      "たんぱく質",
      "酸素"
    ],
    "answer": 1,
    "explanation": "濃い塩分や糖分を加えると浸透圧によって食品中の自由水が減少し、腐敗の原因となる細菌の細胞からも水分が引き抜かれて増殖できなくなります。",
    "hint": "微生物が繁殖するために欠かせない、生命の源となる液体成分です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「塩漬け」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A1%A9%E6%BC%AC%E3%81%91#%E9%A3%9F%E5%93%81:~:text=%E6%B5%B8%E9%80%8F%E5%9C%A7%EF%BC%88%E3%81%99%E3%81%AA%E3%82%8F%E3%81%A1%E5%BE%AE%E7%94%9F%E7%89%A9%E3%81%AE%E7%B4%B0%E8%83%9E%E3%81%8B%E3%82%89%E6%B0%B4%E5%88%86%E3%81%8C%E5%A4%B1%E3%82%8F%E3%82%8C%E3%82%8B%EF%BC%89%E3%81%AB%E3%82%88%E3%82%8B%E6%AE%BA%E8%8F%8C%E3%83%BB%E9%9D%99%E8%8F%8C%E3%81%AB%E3%82%88%E3%82%8B%E3%82%82%E3%81%AE%E3%81%A8"
    }
  },
  {
    "id": "fod-pressure-cooker",
    "category": "食と生活",
    "prompt": "圧力鍋を使うと肉や豆が短時間でやわらかくなるのは、\n鍋内部の気圧が上がって水の何が高くなるため？",
    "choices": [
      "沸点",
      "密度",
      "表面張力",
      "融点"
    ],
    "answer": 0,
    "explanation": "圧力鍋は蓋を密閉して内部の圧力を高めることで、通常100℃の水の沸点を115〜125℃程度まで引き上げ、高温の蒸気で食材に素早く火を通します。",
    "hint": "富士山の上では低く、圧力が高い環境では100℃以上に上がる温度のことです。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「圧力鍋」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9C%A7%E5%8A%9B%E9%8D%8B#:~:text=%E5%86%85%E5%AE%B9%E7%89%A9%E3%81%AB%E5%90%AB%E3%81%BE%E3%82%8C%E3%82%8B%E6%B0%B4%E3%81%AE%E6%B2%B8%E7%82%B9%E3%82%92%E9%AB%98%E3%82%81%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7"
    }
  },
  {
    "id": "fod-microwave-water",
    "category": "食と生活",
    "prompt": "電子レンジが食品を内部から素早く温められるのは、\nマイクロ波で食品中の何の分子を激しく振動させるため？",
    "choices": [
      "酸素",
      "鉄",
      "窒素",
      "水"
    ],
    "answer": 3,
    "explanation": "電子レンジのマイクロ波（約2.45GHz）は、電気的な偏りを持つ食品中の水分子を1秒間に何十億回も回転・振動させ、その摩擦熱で食品を温めます。",
    "hint": "食品に多く含まれ、極性を持つため電磁波に反応して熱を生む分子です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「電子レンジ」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9B%BB%E5%AD%90%E3%83%AC%E3%83%B3%E3%82%B8#%E6%A6%82%E8%A6%81:~:text=%E5%88%86%E5%AD%90%E3%82%92%E6%8C%AF%E5%8B%95%E3%83%BB%E5%9B%9E%E8%BB%A2%E3%81%95%E3%81%9B%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7%E6%B8%A9%E5%BA%A6%E3%82%92%E4%B8%8A%E3%81%92%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-ih-induction",
    "category": "食と生活",
    "prompt": "IHクッキングヒーターが火を使わずに\n金属製の鍋自体を発熱させる物理現象は？",
    "choices": [
      "熱伝導",
      "電磁誘導",
      "静電誘導",
      "光電効果"
    ],
    "answer": 1,
    "explanation": "IHは「Induction Heating（誘導加熱）」の略で、内部コイルが作る磁力線の変化によって鍋底に渦電流を発生させる電磁誘導の仕組みで発熱します。",
    "hint": "コイルと磁力線によって金属の中に電流（渦電流）を生み出す現象です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「電磁調理器」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9B%BB%E7%A3%81%E8%AA%BF%E7%90%86%E5%99%A8#%E5%8A%A0%E7%86%B1%E5%8E%9F%E7%90%86:~:text=%E9%9B%BB%E7%A3%81%E8%AA%98%E5%B0%8E%E3%81%AE%E5%8E%9F%E7%90%86%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E8%AA%98%E8%B5%B7%E3%81%95%E3%82%8C%E3%81%9F%E6%B8%A6%E9%9B%BB%E6%B5%81%E3%81%8C%E9%87%91%E5%B1%9E%E3%81%AE%E9%9B%BB%E6%B0%97%E6%8A%B5%E6%8A%97%E3%81%AB%E3%82%88%E3%82%8A%E7%86%B1%E3%81%AB%E5%A4%89%E6%8F%9B%E3%81%95%E3%82%8C%E3%81%9F%E3%82%B8%E3%83%A5%E3%83%BC%E3%83%AB%E7%86%B1%E3%82%84"
    }
  },
  {
    "id": "fod-wheat-gluten",
    "category": "食と生活",
    "prompt": "小麦粉に水を加えてこねると強い粘りと弾力が出るのは、\n2種類のたんぱく質が結びついて何ができるため？",
    "choices": [
      "アルブミン",
      "カゼイン",
      "グルテン",
      "ゼラチン"
    ],
    "answer": 2,
    "explanation": "小麦粉に含まれるグリアジンとグルテニンという2つのたんぱく質が水と混ざってこねられると、網目構造の「グルテン」が形成され、パンや麺のコシを生みます。",
    "hint": "「強力粉」ほど多く形成され、パンの膨らみやうどんのコシに欠かせない成分です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「グルテン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%83%AB%E3%83%86%E3%83%B3#:~:text=%E6%96%99%E7%90%86%E3%81%A7%E3%81%AF%E5%B0%8F%E9%BA%A6%E7%B2%89%E3%81%AB%E6%B0%B4%E3%82%92%E5%8A%A0%E3%81%88%E3%81%A6%E3%81%93%E3%81%AD%E3%82%8B,%E3%82%81%E3%81%82%E3%82%8F%E3%81%95%E3%82%8C%E3%81%A6%E3%82%B0%E3%83%AB%E3%83%86%E3%83%B3%E3%81%8C%E4%BD%9C%E3%82%89%E3%82%8C%E3%82%8B"
    }
  },
  {
    "id": "fod-starch-gelatinization",
    "category": "食と生活",
    "prompt": "生米に水を加えて炊くと、デンプンが水を吸って\nふっくら消化しやすい状態になる現象を何という？",
    "choices": [
      "老化（ベータ化）",
      "乳化",
      "糊化（アルファ化）",
      "昇華"
    ],
    "answer": 2,
    "explanation": "生のデンプンに水と熱を加えると水を抱え込んだやわらかい状態（糊化・アルファ化）になり、その状態で急速乾燥させた非常食がアルファ化米です。",
    "hint": "生のデンプンに水と熱を加えると、のり状になって消化しやすくなる変化です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「アルファ化米」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%AB%E3%83%95%E3%82%A1%E5%8C%96%E7%B1%B3#:~:text=%E3%81%AA%E3%81%A9%E3%81%AE%E5%8A%A0%E6%B0%B4%E5%8A%A0%E7%86%B1%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E7%B1%B3%E3%81%AE%E6%BE%B1%E7%B2%89%E3%82%92%E3%82%A2%E3%83%AB%E3%83%95%E3%82%A1%E5%8C%96%EF%BC%88%E7%B3%8A%E5%8C%96%EF%BC%89%E3%81%95%E3%81%9B%E3%81%9F%E3%81%AE%E3%81%A1"
    }
  },
  {
    "id": "fod-starch-retrogradation",
    "category": "食と生活",
    "prompt": "炊きたてのご飯や焼いたパンを冷蔵庫で冷やすと\n硬くパサつくのは、デンプンがどうなるため？",
    "choices": [
      "蒸留",
      "糖化",
      "酸化",
      "老化（ベータ化）"
    ],
    "answer": 3,
    "explanation": "糊化したデンプンは0〜5℃付近で放置すると水分を放出して再び硬い結晶構造へ戻ります。これをデンプンの老化（ベータ化）と呼び、冷凍すれば抑えられます。",
    "hint": "「アルファ化」とは逆に、元の硬い構造へ戻ってしまう現象で、冷蔵庫の温度帯で最も進みます。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「デンプン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%83%B3%E3%83%97%E3%83%B3#%E8%80%81%E5%8C%96:~:text=%E8%A6%8F%E5%89%87%E7%9A%84%E7%B5%90%E6%99%B6%E6%A7%8B%E9%80%A0%E3%82%92%E3%81%A8%E3%82%8A%E3%81%AB%E3%81%8F%E3%81%8F%E3%81%97%E3%81%A6"
    }
  },
  {
    "id": "fod-vinegar-antibacterial",
    "category": "食と生活",
    "prompt": "寿司の酢飯に食酢を混ぜることは、\n爽やかな味つけのほかにどんな衛生上の利点がある？",
    "choices": [
      "ビタミンCを増やす",
      "ご飯の温度を上げる",
      "魚を柔らかく溶かす",
      "菌の繁殖を抑える"
    ],
    "answer": 3,
    "explanation": "食酢の主成分である酢酸はご飯を酸性に保ち、食中毒菌などの増殖を抑える静菌作用があるため、冷蔵技術がなかった時代から生魚と合わせる知恵として定着しました。",
    "hint": "酢酸の酸性環境は、食中毒の原因となる微生物が増えにくくなる働きがあります。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「酢」",
      "url": "https://ja.wikipedia.org/wiki/%E9%85%A2#%E9%A3%9F%E9%85%A2%E3%81%AE%E5%88%86%E9%A1%9E%E3%81%A8%E5%90%8D%E7%A7%B0:~:text=%E3%81%8B%E3%81%A4%E3%81%A6%E3%81%AF%E6%8F%A1%E3%82%8A%E5%AF%BF%E5%8F%B8%E3%81%AE%E9%85%A2%E9%A3%AF%E3%81%AE%E6%9D%90%E6%96%99%E3%81%A8%E3%81%97%E3%81%A6%E4%B8%80%E8%88%AC%E7%9A%84%E3%81%A0%E3%81%A3%E3%81%9F%E3%81%8C"
    }
  },
  {
    "id": "fod-milk-homogenize",
    "category": "食と生活",
    "prompt": "市販の牛乳の多くが時間がたってもクリーム層が\n浮きにくいのは、脂肪球を細かく砕く何という処理のため？",
    "choices": [
      "キャラメリゼ",
      "パスチャライズ",
      "ホモジナイズ",
      "フリーズドライ"
    ],
    "answer": 2,
    "explanation": "生乳に高い圧力をかけて脂肪球を細かく均一に砕く「ホモジナイズ（均質化）」を行うことで、脂肪が浮いて分離するのを防ぎ、消化もしやすくなります。",
    "hint": "英語で「均質化する」を意味する言葉で、逆にこの処理をしない牛乳は「ノンホモ」と呼ばれます。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「牛乳」",
      "url": "https://ja.wikipedia.org/wiki/%E7%89%9B%E4%B9%B3#%E3%83%9B%E3%83%A2%E3%82%B8%E3%83%8A%E3%82%A4%E3%82%BA:~:text=%E7%93%B6%E8%A9%B0%E3%82%81%E3%81%8B%E3%82%89%E6%95%B0%E6%97%A5%E7%B5%8C%E3%81%A4%E3%81%A8%E7%B2%92%E5%AD%90%E3%81%AE%E5%A4%A7%E3%81%8D%E3%81%AA%E8%84%82%E8%82%AA%E7%90%83%E3%81%8C%E5%88%86%E9%9B%A2%E3%81%97%E3%81%A6%E6%B5%AE%E3%81%8F%E3%80%82"
    }
  },
  {
    "id": "fod-ice-salt-freezing",
    "category": "食と生活",
    "prompt": "氷に食塩を混ぜると0℃よりさらに温度が下がり、\n手作りアイスを凍らせられる。この物理現象は？",
    "choices": [
      "毛細管現象",
      "沸点上昇",
      "断熱圧縮",
      "凝固点降下"
    ],
    "answer": 3,
    "explanation": "水に食塩などの物質が溶けると凍る温度（凝固点）が0℃より下がります。この凝固点降下と氷が溶ける際の吸熱により、マイナス20℃近くまで冷却できます。",
    "hint": "水に何かが溶けることで、液体が凍り始める温度が0℃より低くなる現象です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「凝固点降下」",
      "url": "https://ja.wikipedia.org/wiki/%E5%87%9D%E5%9B%BA%E7%82%B9%E9%99%8D%E4%B8%8B#%E5%BF%9C%E7%94%A8:~:text=%E6%B0%B7%E7%82%B9%E4%B8%8B%E3%81%A7%E3%82%82%E5%87%9D%E5%9B%BA%E7%82%B9%E9%99%8D%E4%B8%8B%E3%81%AB%E3%82%88%E3%82%8A%E6%B0%B7%E3%81%8C%E6%BA%B6%E3%81%91%E3%81%A6%E6%B5%81%E3%82%8C%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AB"
    }
  },
  {
    "id": "fod-soda-temperature",
    "category": "食と生活",
    "prompt": "炭酸飲料に溶けている二酸化炭素が抜けにくく、\n強いシュワシュワ感を保ちやすいのはどんな状態？",
    "choices": [
      "広い皿に注いだとき",
      "激しく振ったとき",
      "ぬるく温めたとき",
      "よく冷やしたとき"
    ],
    "answer": 3,
    "explanation": "気体は一般に液体の温度が低いほど多く溶け込む性質があります。そのため炭酸飲料はよく冷やして注ぐと二酸化炭素が逃げにくく、爽快な刺激を保てます。",
    "hint": "砂糖や塩とは逆に、気体は水温が低いほど水に多く溶け込む性質があります。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「炭酸飲料」",
      "url": "https://ja.wikipedia.org/wiki/%E7%82%AD%E9%85%B8%E9%A3%B2%E6%96%99#%E6%B3%95%E8%A6%8F:~:text=%E9%A3%B2%E7%94%A8%E3%81%AB%E9%81%A9%E3%81%97%E3%81%9F%E6%B0%B4%E3%81%AB%E4%BA%8C%E9%85%B8%E5%8C%96%E7%82%AD%E7%B4%A0%E3%82%92%E5%9C%A7%E5%85%A5%E3%81%97%E3%81%9F%E3%82%82%E3%81%AE"
    }
  },
  {
    "id": "fod-vitamin-water-soluble",
    "category": "食と生活",
    "prompt": "次のビタミンのうち、水に溶けやすい\n「水溶性ビタミン」に分類されるものはどれ？",
    "choices": [
      "ビタミンC",
      "ビタミンE",
      "ビタミンD",
      "ビタミンA"
    ],
    "answer": 0,
    "explanation": "ビタミンCとビタミンB群は水に溶けやすい水溶性ビタミンで、体内に溜めにくく余剰分は尿として排出されます。一方、ビタミンA・D・E・Kは脂溶性ビタミンです。",
    "hint": "脂溶性の「D・A・K・E（だけ）」に含まれず、野菜を水にさらすと流れ出やすいビタミンです。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「水溶性ビタミン」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B0%B4%E6%BA%B6%E6%80%A7%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3#%E6%91%82%E5%8F%96:~:text=%E6%B0%B4%E6%BA%B6%E6%80%A7%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3%EF%BC%88%E7%89%B9%E3%81%AB%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3C%EF%BC%89%E3%81%AF%E6%B0%B4%E6%B4%97%E3%81%84%E3%82%84%E5%8A%A0%E7%86%B1%E8%AA%BF%E7%90%86%E3%81%AB%E3%82%88%E3%82%8B%E6%90%8D%E5%A4%B1%E3%81%8C%E5%A4%A7%E3%81%8D%E3%81%8F"
    }
  },
  {
    "id": "fod-sashisuseso-sugar",
    "category": "食と生活",
    "prompt": "和食の調味料を入れる基本順序「さしすせそ」で、\n最初に加える「さ」は何を指す？",
    "choices": [
      "山椒",
      "酒",
      "塩",
      "砂糖"
    ],
    "answer": 3,
    "explanation": "料理のさしすせそは「砂糖・塩・酢・醤油・味噌」の順です。砂糖は塩より分子が大きく食材に染み込むのに時間がかかるため、塩より先に入れます。",
    "hint": "塩より分子が大きく味が染み込みにくいため、煮物では真っ先に入れる甘みの調味料です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「さしすせそ (調味料)」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%95%E3%81%97%E3%81%99%E3%81%9B%E3%81%9D_(%E8%AA%BF%E5%91%B3%E6%96%99)#%E5%AE%9F%E9%9A%9B%E3%81%AE%E8%AA%BF%E7%90%86%E6%B3%95:~:text=%E8%AA%BF%E7%90%86%E9%85%92%E3%83%BB%E6%9C%AC%E3%81%BF%E3%82%8A%E3%82%93%E3%81%AA%E3%81%A9%E3%81%AE%E9%85%92%E9%A1%9E%E3%82%92%E5%85%A5%E3%82%8C%E3%82%8B%E5%A0%B4%E5%90%88%E3%81%AF%E7%A0%82%E7%B3%96%E3%82%88%E3%82%8A%E3%82%82%E6%97%A9%E3%81%8F%E6%9C%80%E5%88%9D%E3%81%AB%E5%85%A5%E3%82%8C"
    }
  },
  {
    "id": "fod-potato-solanine",
    "category": "食と生活",
    "prompt": "ジャガイモの芽や光に当たって緑化した皮に多く含まれ、\n食中毒の原因となる天然毒素は？",
    "choices": [
      "ソラニン",
      "テトロドトキシン",
      "アミグダリン",
      "ヒスタミン"
    ],
    "answer": 0,
    "explanation": "ジャガイモの芽や緑色の皮にはソラニンやチャコニンなどの天然毒素が多く含まれ、食べると吐き気や腹痛を起こすため、調理前にしっかり取り除く必要があります。",
    "hint": "ナス科の植物（学名Solanum属）に由来する名前を持つ天然の毒成分です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「ソラニン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BD%E3%83%A9%E3%83%8B%E3%83%B3#%E4%B8%AD%E6%AF%92%E3%81%AE%E9%98%B2%E6%AD%A2%E6%B3%95:~:text=%E5%BF%85%E8%A6%81%E3%81%AA%E5%AF%BE%E7%AD%96%EF%BC%88%E8%8A%BD%E3%82%92%E3%81%88%E3%81%90%E3%82%8B%E3%80%81%E5%90%AB%E6%9C%89%E9%87%8F%E3%81%AE%E5%A4%9A%E3%81%84%E5%B0%8F%E3%81%84%E3%82%82%E3%82%92%E9%81%BF%E3%81%91%E3%82%8B"
    }
  },
  {
    "id": "fod-paper-a4-ratio",
    "category": "食と生活",
    "prompt": "A4やB5などの紙は半分に折っても同じ形を保つ。\nその短辺と長辺の比率（白銀比）は「1対いくつ」？",
    "choices": [
      "√2（約1.414）",
      "1.5",
      "黄金比（約1.618）",
      "√3（約1.732）"
    ],
    "answer": 0,
    "explanation": "国際規格のA判や日本のB判は、縦横比が1対√2（約1対1.414）に設計されているため、長辺を半分に切っても常に同じ縦横比の相似形になります。",
    "hint": "正方形の1辺と対角線の長さの比と同じで、コピーの拡大縮小にも便利です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「紙の寸法」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B4%99%E3%81%AE%E5%AF%B8%E6%B3%95#%E5%9B%BD%E9%9A%9B%E7%9A%84%E3%81%AA%E7%B4%99%E3%81%AE%E5%AF%B8%E6%B3%95%E3%81%AE%E8%A6%8F%E6%A0%BC:~:text=%E3%82%B5%E3%82%A4%E3%82%BA%E3%82%92%E4%B8%8B%E3%81%92%E3%81%A6%E3%81%84%E3%81%8F%E9%9A%9B%E3%81%AB%E9%95%B7%E8%BE%BA,%E3%81%AB%E3%81%AA%E3%82%8B%E3%82%88%E3%81%86%E3%81%AB%E8%A8%AD%E8%A8%88%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-pencil-hb",
    "category": "食と生活",
    "prompt": "鉛筆の芯の硬さと濃さを表す記号「HB」の\n「H」と「B」は、それぞれ何の英単語の頭文字？",
    "choices": [
      "HighとBright",
      "HeavyとBold",
      "HardとBlack",
      "HardとBrown"
    ],
    "answer": 2,
    "explanation": "鉛筆のHは「Hard（硬い）」、Bは「Black（黒い）」の頭文字です。2Hや4HとHの数字が大きいほど硬く薄く、2Bや4BとBが大きいほど柔らかく濃くなります。",
    "hint": "「硬い」と「黒い」を意味する基本的な英単語の頭文字です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「鉛筆」",
      "url": "https://ja.wikipedia.org/wiki/%E9%89%9B%E7%AD%86#%E6%97%A5%E6%9C%AC%E3%81%A7%E3%81%AE%E8%A1%A8%E8%A8%98:~:text=JIS%20S%206006%E3%81%A7%E3%81%AF%E8%8A%AF%E3%81%AE%E7%A1%AC%E3%81%95%E3%81%AE%E7%A8%AE%E9%A1%9E%E3%82%92%E8%A1%A8%E3%81%99%E8%A8%98%E5%8F%B7%E3%82%92%E5%AE%9A%E3%82%81%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "fod-eraser-pvc",
    "category": "食と生活",
    "prompt": "現在広く使われているプラスチック消しゴムの\n主原料となる合成樹脂は？",
    "choices": [
      "アクリル樹脂",
      "ポリエチレン",
      "ポリスチレン",
      "ポリ塩化ビニル"
    ],
    "answer": 3,
    "explanation": "一般的なプラスチック消しゴムはポリ塩化ビニル（PVC）に可塑剤を加えて柔らかくしたもので、黒鉛の粒を消しゴムのくずに吸着させて紙面から取り除きます。",
    "hint": "略称PVCと呼ばれ、水道管やビニールシートなどにも使われる合成樹脂です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「消しゴム」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B6%88%E3%81%97%E3%82%B4%E3%83%A0#%E5%8E%9F%E7%90%86:~:text=%E3%83%9D%E3%83%AA%E5%A1%A9%E5%8C%96%E3%83%93%E3%83%8B%E3%83%AB%E3%81%AB%E3%83%95%E3%82%BF%E3%83%AB%E9%85%B8%E7%B3%BB%E5%8F%AF%E5%A1%91%E5%89%A4%E3%82%84%E7%82%AD%E9%85%B8%E3%82%AB%E3%83%AB%E3%82%B7%E3%82%A6%E3%83%A0"
    }
  },
  {
    "id": "fod-leap-year-rule",
    "category": "食と生活",
    "prompt": "現在のグレゴリオ暦で、西暦が「100で割り切れて\n400で割り切れない年（例：2100年）」はどう扱われる？",
    "choices": [
      "うるう年にする",
      "12月を32日にする",
      "平年（うるう年にしない）",
      "2月を30日にする"
    ],
    "answer": 2,
    "explanation": "地球の公転周期は約365.2422日であり、4年に1回うるう年を入れるとわずかに増えすぎるため、100の倍数のうち400の倍数でない年は平年として調整します。",
    "hint": "2000年は400で割り切れるため特別にうるう年でしたが、1900年や2100年は例外になります。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「閏年」",
      "url": "https://ja.wikipedia.org/wiki/%E9%96%8F%E5%B9%B4#%E3%82%B0%E3%83%AC%E3%82%B4%E3%83%AA%E3%82%AA%E6%9A%A6%E3%81%AE%E9%96%8F%E5%B9%B4%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B%E3%83%88%E3%83%94%E3%83%83%E3%82%AF%E3%82%B9:~:text=%E9%96%8F%E5%B9%B4%E3%81%A7%E3%81%AF%E3%81%AA%E3%81%8F%E5%B9%B3%E5%B9%B4%E3%81%A7%E3%81%82%E3%81%A3%E3%81%9F%EF%BC%88100%E3%81%A7%E5%89%B2%E3%82%8A%E5%88%87%E3%82%8C%E3%82%8B%E3%81%8C400%E3%81%A7%E5%89%B2%E3%82%8A%E5%88%87%E3%82%8C%E3%81%AA%E3%81%84%EF%BC%89%E3%81%AE%E3%81%A7"
    }
  },
  {
    "id": "fod-calendar-gregorian",
    "category": "食と生活",
    "prompt": "現在世界中で標準的に使われている太陽暦\n「グレゴリオ暦」を1582年に制定した人物は？",
    "choices": [
      "カール大帝",
      "グレゴリウス13世",
      "ユリウス・カエサル",
      "アウグストゥス"
    ],
    "answer": 1,
    "explanation": "ユリウス暦で生じていた季節とのずれを修正するため、1582年にローマ教皇グレゴリウス13世が新たなうるう年の規則を定めた暦法がグレゴリオ暦です。",
    "hint": "暦の名前にその名が冠された16世紀のローマ教皇です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「グレゴリオ暦」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%83%AC%E3%82%B4%E3%83%AA%E3%82%AA%E6%9A%A6#:~:text=%E3%83%AD%E3%83%BC%E3%83%9E%E6%95%99%E7%9A%87%E3%82%B0%E3%83%AC%E3%82%B4%E3%83%AA%E3%82%A6%E3%82%B913%E4%B8%96%E3%81%8C%E3%83%A6%E3%83%AA%E3%82%A6%E3%82%B9%E6%9A%A6%E3%81%AE%E6%94%B9%E8%89%AF%E3%82%92%E5%91%BD%E3%81%98"
    }
  },
  {
    "id": "fod-february-short",
    "category": "食と生活",
    "prompt": "1年の12か月のうち、2月だけが28日と\n特に短い主な歴史的理由はどれ？",
    "choices": [
      "古代ローマ暦で1年の最後の月だったため",
      "日照時間が最も短いため",
      "満月が1回しか起きない時期のため",
      "地球の公転速度が最も遅いため"
    ],
    "answer": 0,
    "explanation": "古代ローマ暦は3月が1年の始まりで、2月は年末にあたる最後の月でした。そのため日数の帳尻合わせが2月で行われた名残が現在まで続いています。",
    "hint": "昔は3月が年の始まりで、1年の日数の調整役になっていた月でした。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「2月」",
      "url": "https://ja.wikipedia.org/wiki/2%E6%9C%88#:~:text=%E5%8F%A4%E4%BB%A3%E3%83%AD%E3%83%BC%E3%83%9E%E3%81%AE%E6%9A%A6%E3%81%A7%E3%81%82%E3%82%8B%E3%80%8C%E3%83%8C%E3%83%9E%E6%9A%A6%E3%80%8D%E3%81%A7%E3%81%AF1%E5%B9%B4%E3%81%AE%E6%9C%80%E5%BE%8C%E3%81%AE%E6%9C%88%EF%BC%88%E9%96%8F%E6%9C%88%E3%81%AE%E3%81%82%E3%82%8B%E5%B9%B4%E3%82%92%E9%99%A4%E3%81%8F%EF%BC%89%E3%81%A7%E3%81%82%E3%82%8A%E5%B9%B3%E5%B9%B4%E3%81%AF28%E6%97%A5"
    }
  },
  {
    "id": "fod-cotton-seed-hair",
    "category": "食と生活",
    "prompt": "Tシャツやタオルでおなじみの天然繊維「綿（コットン）」は、\nワタの植物のどの部分から採れる？",
    "choices": [
      "種子を包む毛",
      "茎の皮",
      "根の繊維",
      "葉の葉脈"
    ],
    "answer": 0,
    "explanation": "綿はアオイ科のワタ属の植物が実をつけた際、種子を風などで運ぶために周囲を覆う白い綿毛（種子毛）を収穫して糸に紡いだ天然繊維です。",
    "hint": "花が咲いた後の実がはじけると、中から白いふわふわの塊が現れます。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「綿」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B6%BF#%E6%A4%8D%E7%89%A9:~:text=%2D%20%E3%82%AD%E3%83%AF%E3%82%BF%EF%BC%88%E3%82%A2%E3%82%AA%E3%82%A4%E7%A7%91%E3%82%AD%E3%83%AF%E3%82%BF%E5%B1%9E%EF%BC%89%E3%81%AE%E7%A8%AE%E5%AD%90%E3%81%8B%E3%82%89%E5%8F%96%E3%82%8B%E3%80%8C%E3%82%8F%E3%81%9F%E3%80%8D%E3%80%82"
    }
  },
  {
    "id": "fod-silk-silkworm",
    "category": "食と生活",
    "prompt": "美しい光沢と滑らかな肌触りを持つ天然繊維\n「絹（シルク）」は、どの昆虫の繭から作られる？",
    "choices": [
      "ミツバチ",
      "クワガタ",
      "カイコ",
      "アゲハチョウ"
    ],
    "answer": 2,
    "explanation": "絹はカイコガの幼虫（カイコ）がさなぎになるときに吐き出す糸で作った繭をほぐして紡いだ動物性繊維で、桑の葉を食べて育つ養蚕は古くから行われてきました。",
    "hint": "クワの葉を食べて育ち、白い繭を作るガの仲間の幼虫です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「絹」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B5%B9#:~:text=%E5%A4%A9%E7%84%B6%E7%B9%8A%E7%B6%AD%E3%81%AE%E4%B8%AD%E3%81%A7%E3%81%AF%E5%94%AF%E4%B8%80%E3%81%AE%E9%95%B7%E7%B9%8A%E7%B6%AD%EF%BC%88%E3%83%95%E3%82%A3%E3%83%A9%E3%83%A1%E3%83%B3%E3%83%88%E7%B3%B8%EF%BC%89%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-linen-flax",
    "category": "食と生活",
    "prompt": "通気性と吸水性に優れ夏服やシーツに使われる\n天然繊維「リネン」の原料となる植物は？",
    "choices": [
      "アマ（亜麻）",
      "ヤシ",
      "ワタ",
      "イグサ"
    ],
    "answer": 0,
    "explanation": "リネンはアマ科の一年草であるアマ（亜麻）の茎の靭皮繊維から作られます。丈夫で速乾性が高く、使い込むほどに柔らかく風合いが増すのが特徴です。",
    "hint": "ヨーロッパで古くから栽培され、青い花を咲かせ茎から丈夫な繊維が採れる一年草です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「リネン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AA%E3%83%8D%E3%83%B3#:~:text=%E3%81%A8%E3%81%AF%E3%80%81%E4%BA%9C%E9%BA%BB%E3%81%AE%E7%B9%8A%E7%B6%AD%E3%82%92%E5%8E%9F%E6%96%99%E3%81%A8%E3%81%97%E3%81%9F%E7%B9%94%E7%89%A9%E3%81%AE%E7%B7%8F%E7%A7%B0%E3%80%82"
    }
  },
  {
    "id": "fod-jeans-rivets",
    "category": "食と生活",
    "prompt": "ジーンズのポケットの端についている小さな金属の鋲\n（リベット）の本来の目的は何？",
    "choices": [
      "破れを防ぐ補強のため",
      "装飾のため",
      "静電気を逃がすため",
      "サイズを見分けるため"
    ],
    "answer": 0,
    "explanation": "19世紀アメリカの鉱山労働者たちは重い工具や鉱石をポケットに入れて破れやすかったため、最も負荷がかかるポケットの角を銅製リベットで補強したのが始まりです。",
    "hint": "もともとは過酷な現場で働く鉱山労働者の作業着を長持ちさせる工夫でした。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「ジーンズ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%BC%E3%83%B3%E3%82%BA#%E7%94%A8%E8%AA%9E:~:text=%E3%83%AA%E3%83%BC%E3%83%90%E3%82%A4%E3%82%B9%E3%82%B8%E3%83%BC%E3%83%B3%E3%82%BA%E3%81%AF%E5%8E%9F%E5%9E%8B%E3%81%A7%E3%81%AF%E8%82%A1%E3%81%AE%E9%83%A8%E5%88%86%E3%82%84%E3%83%92%E3%83%83%E3%83%97%E3%83%9D%E3%82%B1%E3%83%83%E3%83%88%E3%81%8C%E3%83%AA%E3%83%99%E3%83%83%E3%83%88%E8%A3%9C%E5%BC%B7%E3%81%95%E3%82%8C%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "fod-coin-1yen-weight",
    "category": "食と生活",
    "prompt": "アルミニウムでできている日本の1円硬貨の重さは、\nちょうど何グラムに定められている？",
    "choices": [
      "1グラム",
      "2グラム",
      "3グラム",
      "5グラム"
    ],
    "answer": 0,
    "explanation": "現行の1円アルミニウム貨は、重さがぴったり1グラム、直径が20ミリ（2センチ）に定められているため、身近な重さや長さの目安としても使われます。",
    "hint": "額面の数字とまったく同じ重さになるように設計されています。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「一円硬貨」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%80%E5%86%86%E7%A1%AC%E8%B2%A8#%E4%B8%80%E8%A6%A7:~:text=%E4%B8%80%E5%86%86%E3%82%A2%E3%83%AB%E3%83%9F%E3%83%8B%E3%82%A6%E3%83%A0%E8%B2%A8%E3%81%AE%E3%81%BF%E3%81%8C,%E3%81%A8%E3%81%99%E3%82%8B%E5%BC%B7%E5%88%B6%E9%80%9A%E7%94%A8%E5%8A%9B%E3%82%92%E6%9C%89%E3%81%99%E3%82%8B"
    }
  },
  {
    "id": "fod-coin-50yen-hole",
    "category": "食と生活",
    "prompt": "日本で現在発行されている通常硬貨のうち、\n中央に穴が開いているのは5円玉と何円玉？",
    "choices": [
      "10円玉",
      "50円玉",
      "100円玉",
      "500円玉"
    ],
    "answer": 1,
    "explanation": "現行硬貨で穴が開いているのは5円玉と50円玉の2種類です。視覚障害がある人でも手触りで他の硬貨と識別しやすくし、偽造防止にも役立っています。",
    "hint": "5円玉と同じく「5」の数字が付く、銀色（白銅製）の硬貨です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「五十円硬貨」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BA%94%E5%8D%81%E5%86%86%E7%A1%AC%E8%B2%A8#%E4%BA%94%E5%8D%81%E5%86%86%E3%83%8B%E3%83%83%E3%82%B1%E3%83%AB%E8%B2%A8%EF%BC%88%E7%84%A1%E5%AD%94%EF%BC%89:~:text=%E8%A3%8F%E9%9D%A2%E3%81%AB%E3%81%AF%E5%88%86%E9%8A%85%E5%9E%8B%E3%81%AE%E4%B8%AD%E5%A4%AE%E3%81%AB%E3%82%A2%E3%83%A9%E3%83%93%E3%82%A2%E6%95%B0%E5%AD%97%E3%81%AE%E3%80%8C50%E3%80%8D%E3%81%A8"
    }
  },
  {
    "id": "fod-coin-500yen-bicolor",
    "category": "食と生活",
    "prompt": "2021年に発行が始まった日本の新500円硬貨に採用された、\n3種類の金属を2色3層構造にする偽造防止技術は？",
    "choices": [
      "ウォーターマーク",
      "ホログラム箔押し",
      "マイクロ点字",
      "バイカラー・クラッド"
    ],
    "answer": 3,
    "explanation": "新500円硬貨は白銅で銅を挟んだクラッド材を中央に配し、外周のニッケル黄銅と組み合わせた「バイカラー・クラッド」構造により高度な偽造防止を実現しています。",
    "hint": "「2色構造」と「異なる金属の張り合わせ」を意味する英語を組み合わせた名称です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「五百円硬貨」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BA%94%E7%99%BE%E5%86%86%E7%A1%AC%E8%B2%A8#%E9%AB%98%E4%BE%A1%E5%80%A4%E8%B2%A8%E5%B9%A3%E3%83%BB%E6%9B%B4%E6%96%B0:~:text=3%E4%BB%A3%E7%9B%AE%E3%81%AE%E3%83%90%E3%82%A4%E3%82%AB%E3%83%A9%E3%83%BC%E3%83%BB%E3%82%AF%E3%83%A9%E3%83%83%E3%83%89%E8%B2%A8%E3%81%AFF%E5%8F%B7%E5%88%B8%E3%81%AB%E3%81%9D%E3%82%8C%E3%81%9E%E3%82%8C%E6%95%B0%E5%B9%B4%E5%85%88%E3%82%93%E3%81%98%E3%81%A6%E7%99%BA%E8%A1%8C%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-banknote-mitsumata",
    "category": "食と生活",
    "prompt": "日本の紙幣の原料として古くから使われ、\n破れにくい独特の強度と手触りを生む植物は？",
    "choices": [
      "サクラ",
      "ミツマタ",
      "スギ",
      "ヒノキ"
    ],
    "answer": 1,
    "explanation": "日本銀行券の用紙には和紙の原料でもあるミツマタやマニラ麻の繊維が使われています。繊維が細かく絡み合うため、水に強く折り曲げにも耐える丈夫さが生まれます。",
    "hint": "枝がいつも3つに分かれることから名付けられた、和紙の原料として有名な低木です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「日本銀行券」",
      "url": "https://ja.wikipedia.org/wiki/%E6%97%A5%E6%9C%AC%E9%8A%80%E8%A1%8C%E5%88%B8#%E7%94%A8%E7%B4%99:~:text=%E6%97%A5%E6%9C%AC%E9%8A%80%E8%A1%8C%E5%88%B8%E3%81%A7%E4%BD%BF%E7%94%A8%E3%81%95%E3%82%8C%E3%82%8B%E7%B4%99%E5%B9%A3%E7%94%A8%E7%B4%99%E3%81%AE%E5%8E%9F%E6%9D%90%E6%96%99%E3%81%AB%E3%81%AF"
    }
  },
  {
    "id": "fod-postal-mark-teishin",
    "category": "食と生活",
    "prompt": "日本の郵便マーク「〒」は、明治時代に郵便事業を\n管轄していた役所の頭文字から考案された。その役所は？",
    "choices": [
      "大蔵省",
      "鉄道省",
      "内務省",
      "逓信省"
    ],
    "answer": 3,
    "explanation": "1887年（明治20年）に郵便や電信を管轄していた「逓信省（ていしんしょう）」の頭文字であるカタカナの「テ」を図案化して、現在の郵便記号「〒」が定められました。",
    "hint": "カタカナの「テ」で始まる、明治から戦前にかけて通信・郵便を担った省庁です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「郵便記号」",
      "url": "https://ja.wikipedia.org/wiki/%E9%83%B5%E4%BE%BF%E8%A8%98%E5%8F%B7#:~:text=%E6%98%8E%E6%B2%BB20%E5%B9%B4%EF%BC%881887%E5%B9%B4%EF%BC%89%E3%81%AB%E9%80%93%E4%BF%A1%E7%9C%81%E3%81%8C%E5%BE%BD%E7%AB%A0%E3%81%A8%E3%81%97%E3%81%A6%E8%80%83%E6%A1%88%E3%83%BB%E7%99%BA%E8%A1%A8%E3%81%97"
    }
  },
  {
    "id": "fod-barcode-jan-japan",
    "category": "食と生活",
    "prompt": "スーパーなどの商品につく13桁のバーコード（JANコード）で、\n日本の国コードを示す最初の2桁の数字は？",
    "choices": [
      "10または11",
      "45または49",
      "81または82",
      "90または99"
    ],
    "answer": 1,
    "explanation": "国際規格のバーコードでは国ごとに先頭番号が割り当てられており、日本は「49」と後から追加された「45」が日本の事業者登録を示す番号になっています。",
    "hint": "国際電話の81ではなく、「4」から始まる2つの番号が割り当てられています。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「EANコード」",
      "url": "https://ja.wikipedia.org/wiki/EAN%E3%82%B3%E3%83%BC%E3%83%89#EAN%E3%82%B3%E3%83%BC%E3%83%89%E4%BD%93%E7%B3%BB:~:text=%2249%E2%80%9D%E3%81%BE%E3%81%9F%E3%81%AF%E2%80%9C45%E2%80%9D%E3%81%8B%E3%82%89%E5%A7%8B%E3%81%BE%E3%82%8B%E3%81%AE13%E6%A1%81%E6%A8%99%E6%BA%96%E3%82%BF%E3%82%A4%E3%83%97%E3%81%BE%E3%81%9F%E3%81%AF8%E6%A1%81%E7%9F%AD%E7%B8%AE%E3%82%BF%E3%82%A4%E3%83%97%E3%82%92%E4%BD%BF%E7%94%A8%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-traffic-stop-shape",
    "category": "食と生活",
    "prompt": "日本の道路標識のうち、赤い地色に白文字で書かれる\n「一時停止」の標識はどのような形をしている？",
    "choices": [
      "正三角形",
      "逆三角形",
      "ひし形",
      "八角形"
    ],
    "answer": 1,
    "explanation": "欧米では八角形が一般的ですが、日本の「一時停止」標識は雪や泥が付いて文字が隠れても遠くから一目で判別できるよう、他の標識と重複しにくい逆三角形が採用されています。",
    "hint": "頂点が下を向いた独特の形で、文字が見えなくても瞬時に判別できます。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「道路標識」",
      "url": "https://ja.wikipedia.org/wiki/%E9%81%93%E8%B7%AF%E6%A8%99%E8%AD%98#%E3%83%A8%E3%83%BC%E3%83%AD%E3%83%83%E3%83%91%E3%81%AE%E9%81%93%E8%B7%AF%E6%A8%99%E8%AD%98:~:text=%E3%81%9F%E3%81%A0%E3%81%97%E3%82%A6%E3%82%A3%E3%83%BC%E3%83%B3%E6%A8%99%E8%AD%98%E6%9D%A1%E7%B4%84%E3%81%A7%E3%81%AF%E9%AB%98%E9%80%9F%E9%81%93%E8%B7%AF%E6%A8%99%E8%AD%98%E3%81%AF%E7%B7%91%E5%9C%B0%E3%81%AB%E7%99%BD%E6%96%87%E5%AD%97%E3%81%BE%E3%81%9F%E3%81%AF%E9%9D%92%E5%9C%B0%E3%81%AB%E7%99%BD%E6%96%87%E5%AD%97%E3%81%A8%E6%B1%BA%E3%82%81%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-traffic-signal-red",
    "category": "食と生活",
    "prompt": "日本の横型交通信号機で、道路に向かって\n一番右側に配置されているのは何色の灯火？",
    "choices": [
      "黄色",
      "設置場所により異なる",
      "赤色",
      "青色（緑色）"
    ],
    "answer": 2,
    "explanation": "日本の横型信号機は法令で左から青・黄・赤の順と決まっています。左側通行の日本では道路の中央寄りにあたる右側の方が街路樹に隠れにくく、重要な停止信号が見やすいためです。",
    "hint": "左側通行の日本で街路樹に隠れにくい中央寄りに、最も重要な「止まれ」の色を置いています。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「交通信号機」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BA%A4%E9%80%9A%E4%BF%A1%E5%8F%B7%E6%A9%9F#%E5%9B%BD%E9%9A%9B%E3%83%AB%E3%83%BC%E3%83%AB:~:text=%E9%81%93%E8%B7%AF%E6%A8%99%E8%AD%98%E5%8F%8A%E3%81%B3%E4%BF%A1%E5%8F%B7%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B,%E5%9B%BD%E9%9A%9B%E7%9A%84%E5%9F%BA%E6%BA%96%E3%81%8C%E7%A4%BA%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-clock-clockwise",
    "category": "食と生活",
    "prompt": "アナログ時計の針が「右回り（時計回り）」に動く\n主な由来とされている自然現象は？",
    "choices": [
      "北半球の日時計の影の動き",
      "北半球の台風の渦",
      "太陽の黒点の移動",
      "地球の自転の向き"
    ],
    "answer": 0,
    "explanation": "機械式時計が発展したヨーロッパなどの北半球では、太陽が東から南を通って西へ動くため、日時計の影が左から上を通って右へ（右回りに）動きます。これが時計回りの由来です。",
    "hint": "時計が発明された地域で、太陽が南の空を通るときに日時計の棒が落とす影の向きです。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「時計回り・反時計回り」",
      "url": "https://ja.wikipedia.org/wiki/%E6%99%82%E8%A8%88%E5%9B%9E%E3%82%8A%E3%83%BB%E5%8F%8D%E6%99%82%E8%A8%88%E5%9B%9E%E3%82%8A#%E6%A6%82%E8%A6%81:~:text=%E3%82%82%E3%81%97%E3%81%8F%E3%81%AF%E5%8C%97%E2%86%92%E6%9D%B1%E2%86%92%E5%8D%97%E2%86%92%E8%A5%BF%E3%81%AE%E9%A0%86%E3%81%AB%E5%9B%9E%E8%BB%A2%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-doyo-no-ushi",
    "category": "食と生活",
    "prompt": "夏の「土用の丑の日」にウナギを食べる習慣を\n広めた逸話で最もよく知られる江戸時代の人物は？",
    "choices": [
      "平賀源内",
      "葛飾北斎",
      "伊能忠敬",
      "杉田玄白"
    ],
    "answer": 0,
    "explanation": "夏場にウナギが売れず困っていたウナギ屋から相談を受けた平賀源内が、「本日土用丑の日」と貼り紙を出させたところ大繁盛したという逸話が広く伝えられています。",
    "hint": "エレキテルの復元でも有名な、江戸時代の博学者・発明家です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「土用の丑の日」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9C%9F%E7%94%A8%E3%81%AE%E4%B8%91%E3%81%AE%E6%97%A5#%E9%80%9A%E8%AA%AC%EF%BC%88%E5%B9%B3%E8%B3%80%E6%BA%90%E5%86%85%E8%AA%AC%EF%BC%89:~:text=%E3%80%8C%E8%AE%83%E5%B2%90%E5%9B%BD%E5%87%BA%E8%BA%AB%E3%81%AE%E5%B9%B3%E8%B3%80%E6%BA%90%E5%86%85%E3%81%8C%E7%99%BA%E6%A1%88%E3%81%97%E3%81%9F%E3%80%8D%E3%81%A8%E3%81%84%E3%81%86%E8%AA%AC%E3%81%8C%E6%9C%80%E3%82%82%E3%82%88%E3%81%8F%E7%9F%A5%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "fod-setsubun-risshun",
    "category": "食と生活",
    "prompt": "現在2月3日ごろに豆まきなどを行う「節分」とは、\n本来二十四節気の何の前日を指す？",
    "choices": [
      "春分",
      "立春",
      "大寒",
      "雨水"
    ],
    "answer": 1,
    "explanation": "節分は本来「季節を分ける」日として立春・立夏・立秋・立冬それぞれの前日を指しましたが、旧暦の新年に近い立春の前日が重視され、現在はこの日のみを節分と呼びます。",
    "hint": "暦の上で「春が始まる日」の前日にあたります。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「節分」",
      "url": "https://ja.wikipedia.org/wiki/%E7%AF%80%E5%88%86#:~:text=%E5%90%84%E5%AD%A3%E7%AF%80%E3%81%AE%E5%A7%8B%E3%81%BE%E3%82%8A%E3%81%AE%E6%97%A5%EF%BC%88%E7%AB%8B%E6%98%A5%E3%83%BB%E7%AB%8B%E5%A4%8F%E3%83%BB%E7%AB%8B%E7%A7%8B%E3%83%BB%E7%AB%8B%E5%86%AC%EF%BC%89%E3%81%AE%E5%89%8D%E6%97%A5%E3%81%AE%E3%81%93%E3%81%A8"
    }
  },
  {
    "id": "fod-toji-yuzu",
    "category": "食と生活",
    "prompt": "北半球で1年のうち最も昼が短い「冬至」の日に、\n無病息災を願って入るとされる伝統的なお風呂は？",
    "choices": [
      "みかん湯",
      "よもぎ湯",
      "しょうぶ湯",
      "ゆず湯"
    ],
    "answer": 3,
    "explanation": "冬至と湯治、ゆずと融通を掛けた語呂合わせや、強い香りで邪気を払う意味合いから、冬至にはゆずを湯船に浮かべる「ゆず湯」に入る風習が江戸時代から親しまれています。",
    "hint": "香りが強く冬に旬を迎える黄色い柑橘類を湯船に浮かべます。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「冬至」",
      "url": "https://ja.wikipedia.org/wiki/%E5%86%AC%E8%87%B3#%E6%97%A5%E6%9C%AC:~:text=%E5%90%84%E8%87%AA%E3%81%AE%E7%94%9F%E3%81%BE%E3%82%8C%E5%B9%B4%E3%81%AE%E5%8D%81%E4%BA%8C%E6%94%AF%E3%81%AB%E8%A9%B2%E5%BD%93%E3%81%99%E3%82%8B%E5%BD%93%E5%B9%B4%E6%98%9F%E3%82%92%E7%A5%80%E3%81%A3%E3%81%A6%E3%80%81%E7%84%A1%E7%97%85%E6%81%AF%E7%81%BD%E3%82%92%E7%A5%88%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "fod-nanakusa-date",
    "category": "食と生活",
    "prompt": "春の七草を入れた「七草がゆ」を食べて\n無病息災を願う日本の年中行事は毎年いつ？",
    "choices": [
      "1月3日",
      "1月5日",
      "1月7日",
      "1月15日"
    ],
    "answer": 2,
    "explanation": "1月7日は五節句の一つ「人日の節句」にあたり、セリやナズナなど春の七草を入れたお粥を食べて、正月の祝膳で疲れた胃を休め一年の健康を祈ります。",
    "hint": "「七草」の数字とまったく同じ日付の、正月明けの朝に食べます。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「七草」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%83%E8%8D%89#%E6%AD%B4%E5%8F%B2:~:text=%E6%9C%9D%E6%97%A5%E6%96%B0%E8%81%9E%E3%81%AE%E3%82%B3%E3%83%A9%E3%83%A0%E3%80%8C%E5%A4%A9%E5%A3%B0%E4%BA%BA%E8%AA%9E%E3%80%8D2023%E5%B9%B41%E6%9C%887%E6%97%A5%E6%8E%B2%E8%BC%89%E5%88%86%E3%80%8C%E4%B8%83%E8%8D%89%E3%81%84%E3%81%BE%E3%82%80%E3%81%8B%E3%81%97%E3%80%8D%E3%81%AB%E3%82%88%E3%82%8B%E3%81%A8"
    }
  },
  {
    "id": "fod-toshikoshi-soba",
    "category": "食と生活",
    "prompt": "大晦日に食べる「年越しそば」に込められた代表的な\n縁起の意味のうち、細長い形になぞらえたものは？",
    "choices": [
      "家内安全",
      "五穀豊穣",
      "長寿・延命",
      "商売繁盛"
    ],
    "answer": 2,
    "explanation": "年越しそばには、細く長い麺の形から「細く長く生きられるように」という長寿・延命の願いのほか、切れやすいことから「一年の厄災を断ち切る」意味も込められています。",
    "hint": "「細く長く」という言葉が、人生や家運を願う縁起につながっています。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「年越し蕎麦」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B9%B4%E8%B6%8A%E3%81%97%E8%95%8E%E9%BA%A6#%E6%A6%82%E8%A6%81:~:text=%E3%82%BD%E3%83%90%E3%81%AF%E4%BB%96%E3%81%AE%E9%BA%BA%E9%A1%9E%E3%82%88%E3%82%8A%E3%82%82%E5%88%87%E3%82%8C%E3%82%84%E3%81%99%E3%81%84%E3%81%93%E3%81%A8%E3%81%8B%E3%82%89%E3%80%8C%E4%BB%8A%E5%B9%B4%E4%B8%80%E5%B9%B4%E3%81%AE%E7%81%BD%E5%8E%84%E3%82%92%E6%96%AD%E3%81%A1%E5%88%87%E3%82%8B%E3%80%8D%E3%81%A8%E3%81%84%E3%81%86%E6%84%8F%E5%91%B3%E3%81%A7"
    }
  },
  {
    "id": "fod-soap-surfactant",
    "category": "食と生活",
    "prompt": "石けんや台所用洗剤が油汚れを水で落とせるのは、\n水と油の両方になじむ何という成分の働きによる？",
    "choices": [
      "界面活性剤",
      "漂白剤",
      "酸化防止剤",
      "増粘剤"
    ],
    "answer": 0,
    "explanation": "界面活性剤は水になじみやすい親水基と油になじみやすい親油基を併せ持ち、油汚れを取り囲んで水中に引き離すことで、水だけでは落ちない汚れを洗い流します。",
    "hint": "水と油の境界に働いて両者をなじませる成分の総称です。",
    "art": "teapot",
    "reference": {
      "title": "Wikipedia「界面活性剤」",
      "url": "https://ja.wikipedia.org/wiki/%E7%95%8C%E9%9D%A2%E6%B4%BB%E6%80%A7%E5%89%A4#:~:text=%E5%88%86%E5%AD%90%E5%86%85%E3%81%AB%E6%B0%B4%E3%81%AB%E3%81%AA%E3%81%98%E3%81%BF%E3%82%84%E3%81%99%E3%81%84%E9%83%A8%E5%88%86%EF%BC%88%E8%A6%AA%E6%B0%B4%E5%9F%BA%EF%BC%89%E3%81%A8"
    }
  },
  {
    "id": "cul-pan-portuguese",
    "category": "言葉と文化",
    "prompt": "日本語の「パン」という言葉の\n語源となった言語はどれ？",
    "choices": [
      "フランス語",
      "オランダ語",
      "ポルトガル語",
      "スペイン語"
    ],
    "answer": 2,
    "explanation": "「パン」は16世紀の南蛮貿易で伝来したポルトガル語の「pão（パオン）」に由来します。フランス語の「pain」も語源は同じラテン語です。",
    "hint": "16世紀に鉄砲やカステラとともに日本へ文化を伝えた南ヨーロッパの国の言葉です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「パン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%83%B3#%E5%90%8D%E7%A7%B0:~:text=%E3%80%8C%E9%BA%BA%E9%BA%AD%E3%80%8D%E3%81%A8%E3%82%82%E8%A1%A8%E8%A8%98%E3%81%97%E3%81%9F%E3%81%8C%E3%80%81%E7%8F%BE%E4%BB%A3%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%81%A7%E3%81%AF%E3%83%9D%E3%83%AB%E3%83%88%E3%82%AC%E3%83%AB%E8%AA%9E%E3%81%AE%E3%83%91%E3%83%B3"
    }
  },
  {
    "id": "cul-randoseru-dutch",
    "category": "言葉と文化",
    "prompt": "日本の小学生が背負う「ランドセル」の\n語源となった言語はどれ？",
    "choices": [
      "オランダ語",
      "ドイツ語",
      "英語",
      "フランス語"
    ],
    "answer": 0,
    "explanation": "幕末に軍用の背嚢を指すオランダ語「ransel（ランセル）」が伝わり、なまって「ランドセル」と呼ばれるようになりました。",
    "hint": "江戸時代の鎖国中、長崎の出島を通じて日本と交易を続けたヨーロッパの国の言葉です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「ランドセル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A9%E3%83%B3%E3%83%89%E3%82%BB%E3%83%AB#%E6%AD%B4%E5%8F%B2:~:text=%E3%82%AA%E3%83%A9%E3%83%B3%E3%83%80%E3%81%8B%E3%82%89%E3%82%82%E3%81%9F%E3%82%89%E3%81%95%E3%82%8C%E3%81%9F%E8%83%8C%E5%9A%A2"
    }
  },
  {
    "id": "cul-arubaito-german",
    "category": "言葉と文化",
    "prompt": "「アルバイト」の語源になった\nドイツ語「Arbeit」の本来の意味は？",
    "choices": [
      "休暇",
      "勉強",
      "節約",
      "労働"
    ],
    "answer": 3,
    "explanation": "ドイツ語の「Arbeit」は本来「労働」や「仕事」全般を指します。日本では明治以降の学生たちが学業の合間の副業をこう呼んだことで定着しました。",
    "hint": "正社員かパートかを問わず、人が働いて対価を得る行為全般を表す言葉です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「アルバイト」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%AB%E3%83%90%E3%82%A4%E3%83%88#%E8%AA%9E%E6%BA%90%E3%83%BB%E6%97%A5%E6%9C%AC%E8%AA%9E%E4%BB%A5%E5%A4%96%E3%81%AE%E8%A1%A8%E7%8F%BE:~:text=%E3%83%89%E3%82%A4%E3%83%84%E8%AA%9E%E3%81%A7%E3%80%8C%E4%BB%95%E4%BA%8B%E3%80%8D%E3%82%92%E6%84%8F%E5%91%B3,%E3%81%AA%E3%81%A9%E6%84%8F%E5%91%B3%E3%81%AF%E5%A4%9A%E5%B2%90%E3%81%AB%E3%82%8F%E3%81%9F%E3%82%8B%EF%BC%89%E3%80%82"
    }
  },
  {
    "id": "cul-enquete-french",
    "category": "言葉と文化",
    "prompt": "意見や実態を調べる「アンケート」の\n語源となった言語はどれ？",
    "choices": [
      "英語",
      "フランス語",
      "イタリア語",
      "ドイツ語"
    ],
    "answer": 1,
    "explanation": "「アンケート」は調査や尋問を意味するフランス語の「enquête（アンケート）」に由来します。英語では通常「questionnaire」などが使われます。",
    "hint": "「デッサン」や「アトリエ」と同じ西ヨーロッパの言語がもとになっています。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「アンケート」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%B3%E3%82%B1%E3%83%BC%E3%83%88#%E6%A6%82%E8%A6%81:~:text=%E5%B0%82%E9%96%80%E9%9B%86%E5%9B%A3%E3%81%AE%E6%84%8F%E8%A6%8B%E3%82%92%E6%95%B4%E7%90%86%E3%81%99%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AB%E4%BD%BF%E3%81%86%E3%81%A8%E3%81%84%E3%81%86%E5%BD%A2%E3%82%82%E8%AA%BF%E6%9F%BB%E3%81%A7%E3%81%AF%E3%82%88%E3%81%8F%E8%A6%8B%E3%82%89%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "cul-ikura-russian",
    "category": "言葉と文化",
    "prompt": "サケの卵を指す「イクラ」は、\n語源のロシア語では本来何を意味する？",
    "choices": [
      "赤い宝石",
      "魚の卵全般",
      "塩漬けの魚",
      "川の恵み"
    ],
    "answer": 1,
    "explanation": "ロシア語の「икра（イクラ）」は本来、キャビアやタラコなども含めた魚の卵全般を意味します。日本ではサケやマスのほぐした卵を指す言葉として定着しました。",
    "hint": "サケに限らず、キャビアや数の子なども含まれる広い意味の言葉です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「イクラ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%82%AF%E3%83%A9#%E6%A6%82%E8%A6%81:~:text=%E6%97%A5%E6%9C%AC%E3%81%A7%E3%81%AF%E3%82%B5%E3%82%B1%E7%A7%91%E3%81%AE%E5%8D%B5%E3%82%92%E3%81%B0%E3%82%89%E3%81%97%E3%81%9F%E7%89%A9%E3%81%AE%E3%81%BF%E3%82%92%E6%8C%87%E3%81%99%E3%81%8C"
    }
  },
  {
    "id": "cul-robot-czech",
    "category": "言葉と文化",
    "prompt": "「ロボット」の語源となった\nチェコ語「robota」の本来の意味は？",
    "choices": [
      "鉄の人形",
      "自動機械",
      "未来の人間",
      "強制労働"
    ],
    "answer": 3,
    "explanation": "「ロボット」はチェコの作家カレル・チャペックの戯曲『R.U.R.』で広まった言葉で、チェコ語で「強制労働」や「賦役」を意味する「robota」が由来です。",
    "hint": "農奴などが領主から命じられて行わなければならなかったつらい働き方を指します。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「ロボット」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AD%E3%83%9C%E3%83%83%E3%83%88#%E8%AA%9E%E6%BA%90:~:text=%E3%83%81%E3%82%A7%E3%82%B3%E8%AA%9E%E3%81%A7%E5%BC%B7%E5%88%B6%E5%8A%B4%E5%83%8D,robota%EF%BC%88%E3%83%AD%E3%83%9C%E3%83%83%E3%82%BF%EF%BC%89%E3%81%A8"
    }
  },
  {
    "id": "cul-kokuji-hataraku",
    "category": "言葉と文化",
    "prompt": "中国から伝来した漢字ではなく、\n日本で独自に作られた「国字」はどれ？",
    "choices": [
      "働",
      "休",
      "明",
      "森"
    ],
    "answer": 0,
    "explanation": "「働」は「人」と「動」を組み合わせて日本で考案された国字（和製漢字）で、のちに中国へも逆輸入されました。「休」「明」「森」は古代中国生まれの会意文字です。",
    "hint": "「人が動く」という組み合わせから生まれた、仕事に関係する漢字です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「国字」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9B%BD%E5%AD%97#:~:text=%E5%9B%BD%E5%AD%97%EF%BC%88%E3%81%93%E3%81%8F%E3%81%98%EF%BC%89%E3%81%AF%E3%80%81%E4%B8%AD%E5%9B%BD%E4%BB%A5%E5%A4%96%E3%81%AE%E5%9B%BD%E3%81%A7%E4%BD%9C%E3%82%89%E3%82%8C%E3%81%9F%E3%80%81%E3%81%9D%E3%81%AE%E5%9B%BD%E7%8B%AC%E8%87%AA%E3%81%AE%E6%BC%A2%E5%AD%97%E4%BD%93%E3%81%AE%E6%96%87%E5%AD%97%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "cul-shokei-moji",
    "category": "言葉と文化",
    "prompt": "「山」や「川」のように、物の形を\nそのまま描いて作られた漢字を何という？",
    "choices": [
      "形声文字",
      "会意文字",
      "象形文字",
      "指事文字"
    ],
    "answer": 2,
    "explanation": "具体的な物の姿をかたどって作られた漢字を「象形文字」と呼びます。漢字の成り立ちを6つに分けた「六書（りくしょ）」の基本となる分類の一つです。",
    "hint": "「形をかたどる」という意味の漢字2文字が頭につきます。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「象形文字」",
      "url": "https://ja.wikipedia.org/wiki/%E8%B1%A1%E5%BD%A2%E6%96%87%E5%AD%97#:~:text=%E3%82%82%E3%81%AE%E3%81%AE%E5%BD%A2%E3%82%92%E3%81%8B%E3%81%9F%E3%81%A9%E3%81%A3%E3%81%A6%E6%8F%8F%E3%81%8B%E3%82%8C%E3%81%9F%E6%96%87%E5%AD%97%E3%81%8B%E3%82%89%E3%81%AA%E3%82%8B%E6%96%87%E5%AD%97%E4%BD%93%E7%B3%BB%E3%81%A7"
    }
  },
  {
    "id": "cul-hiragana-origin-a",
    "category": "言葉と文化",
    "prompt": "平仮名の「あ」のもとになった\n漢字（字源）は、次のうちどれ？",
    "choices": [
      "安",
      "阿",
      "亜",
      "愛"
    ],
    "answer": 0,
    "explanation": "平仮名の「あ」は漢字の「安」の草書体から生まれました。一方、片仮名の「ア」は漢字の「阿」の左側の偏（こざとへん）をもとにして作られています。",
    "hint": "うかんむりの下に「女」と書く、穏やかさや低価格などを表す漢字です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「平仮名」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B9%B3%E4%BB%AE%E5%90%8D#%E5%B9%B3%E5%AE%89%E6%99%82%E4%BB%A3_-_%E6%98%8E%E6%B2%BB%E6%99%82%E4%BB%A3:~:text=%E5%AD%97%E5%BD%A2%E3%82%84%E7%AD%86%E9%A0%86%E3%81%AE%E4%B8%8A%E3%81%A7%E5%B9%B3%E5%AE%89%E6%99%82%E4%BB%A3%E3%81%AE%E5%B9%B3%E4%BB%AE%E5%90%8D%E3%81%A8%E9%80%9A%E3%81%98%E3%82%8B%E8%8D%89%E4%BB%AE%E5%90%8D%E3%81%8C%E8%A8%98%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "cul-katakana-origin",
    "category": "言葉と文化",
    "prompt": "平安時代に漢文の訓読の補助として\n漢字の一部を取って発達した文字は？",
    "choices": [
      "平仮名",
      "万葉仮名",
      "片仮名",
      "変体仮名"
    ],
    "answer": 2,
    "explanation": "僧侶や学者が漢文の余白に読み方を素早く書き込むため、漢字の偏や旁などの一部を省略して使ったのが片仮名の始まりです。",
    "hint": "「イ」は「伊」から、「ロ」は「呂」から作られた、角ばった字形の仮名です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「片仮名」",
      "url": "https://ja.wikipedia.org/wiki/%E7%89%87%E4%BB%AE%E5%90%8D#%E5%B9%B3%E5%AE%89%E6%99%82%E4%BB%A3_-_%E6%98%8E%E6%B2%BB%E6%99%82%E4%BB%A3:~:text=%E7%89%87%E4%BB%AE%E5%90%8D%E3%81%AE%E8%B5%B7%E6%BA%90%E3%81%AF9%E4%B8%96%E7%B4%80%E5%88%9D%E3%82%81%E3%81%AE%E5%A5%88%E8%89%AF%E3%81%AE%E5%8F%A4%E5%AE%97%E6%B4%BE%E3%81%AE%E5%AD%A6%E5%83%A7%E3%81%9F%E3%81%A1%E3%81%AE%E9%96%93%E3%81%A7%E6%BC%A2%E6%96%87%E3%82%92%E5%92%8C%E8%AA%AD%E3%81%99%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AB"
    }
  },
  {
    "id": "cul-manyogana",
    "category": "言葉と文化",
    "prompt": "漢字の意味を離れ、音や訓だけを借りて\n日本語を表記した古代の文字を何という？",
    "choices": [
      "神代文字",
      "万葉仮名",
      "仮名文字",
      "草仮名"
    ],
    "answer": 1,
    "explanation": "漢字を日本語の表音文字として用いた表記法は、代表的な用例が多い『万葉集』にちなんで「万葉仮名」と呼ばれます。ここから平仮名や片仮名が生まれました。",
    "hint": "奈良時代に編纂された日本最古の和歌集の名前がついています。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「万葉仮名」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%87%E8%91%89%E4%BB%AE%E5%90%8D#:~:text=%E7%89%87%E4%BB%AE%E5%90%8D%E3%82%84%E5%B9%B3%E4%BB%AE%E5%90%8D%E3%81%AE%E8%AA%95%E7%94%9F%E5%89%8D%E3%81%AE%E6%97%A5%E6%9C%AC%E3%81%AB%E3%81%8A%E3%81%84%E3%81%A6%E3%80%81%E6%BC%A2%E5%AD%97%E3%81%AE%E3%81%BF%E3%81%A7%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%82%92%E8%A8%98%E8%BF%B0%E3%81%99%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AB%E7%94%A8%E3%81%84%E3%82%89%E3%82%8C"
    }
  },
  {
    "id": "cul-jukujikun",
    "category": "言葉と文化",
    "prompt": "「今日（きょう）」「大人（おとな）」のように\n熟語全体に訓読みを当てた読み方を何という？",
    "choices": [
      "湯桶読み",
      "重箱読み",
      "音読み",
      "熟字訓"
    ],
    "answer": 3,
    "explanation": "漢字1字ずつの読みではなく、熟語全体の意味に対応する日本語の訓読みを当てたものを「熟字訓」といいます。「五月雨（さみだれ）」や「紅葉（もみじ）」も代表例です。",
    "hint": "漢字の組み合わせ全体に対して、1つのまとまった日本語の読みを当てる呼び方です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「熟字訓」",
      "url": "https://ja.wikipedia.org/wiki/%E7%86%9F%E5%AD%97%E8%A8%93#:~:text=%E5%8D%98%E5%AD%97%E5%8D%98%E4%BD%8D%E3%81%A7%E3%81%AF%E3%81%AA%E3%81%8F%E7%86%9F%E5%AD%97%E5%8D%98%E4%BD%8D%E3%81%A7%E8%A8%93%E8%AA%AD%E3%81%BF%EF%BC%88%E8%A8%93%EF%BC%89%E3%82%92%E5%BD%93%E3%81%A6%E3%81%9F%E3%82%82%E3%81%AE%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "cul-daiji-kanji",
    "category": "言葉と文化",
    "prompt": "契約書や領収書で改ざんを防ぐために使う\n「壱・弐・参」などの漢数字を何という？",
    "choices": [
      "略字",
      "古字",
      "俗字",
      "大字"
    ],
    "answer": 3,
    "explanation": "「一・二・三」は線を書き足して改ざんしやすいため、法的な文書などでは画数の多い「壱・弐・参・拾」などの「大字（だいじ）」が用いられます。",
    "hint": "画数が多く仰々しい見た目から、「大きい文字」という意味の2文字で呼ばれます。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「漢数字」",
      "url": "https://ja.wikipedia.org/wiki/%E6%BC%A2%E6%95%B0%E5%AD%97#%E5%B0%8F%E5%AD%97%E3%81%A8%E5%A4%A7%E5%AD%97:~:text=%E6%BC%A2%E6%95%B0%E5%AD%97%E3%81%AB%E3%81%AF%E3%80%8C%E4%B8%80%E3%80%8D%E3%80%8C%E4%BA%8C%E3%80%8D%E3%80%8C%E4%B8%89%E3%80%8D%E3%81%A8%E7%B6%9A%E3%81%8F%E5%B0%8F%E5%AD%97%E3%81%A8%E3%80%81%E3%80%8C%E5%A3%B1%E3%80%8D%E3%80%8C%E5%BC%90%E3%80%8D%E3%80%8C%E5%8F%82%E3%80%8D%E3%81%A8%E7%B6%9A%E3%81%8F%E5%A4%A7%E5%AD%97%E3%81%8C%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "cul-iroha-missing-n",
    "category": "言葉と文化",
    "prompt": "仮名を重複なく1回ずつ使った\n「いろは歌」に含まれていない文字は？",
    "choices": [
      "ゐ",
      "ん",
      "ゑ",
      "を"
    ],
    "answer": 1,
    "explanation": "平安時代に成立した「いろは歌」は「ゐ・ゑ・を」を含む全47文字で構成されています。撥音を表す「ん」は当時まだ独立した仮名として定着していませんでした。",
    "hint": "現代の五十音図の最後に置かれ、言葉の先頭には原則として来ない文字です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「いろは歌」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%84%E3%82%8D%E3%81%AF%E6%AD%8C#%E6%AD%B4%E5%8F%B2:~:text=%E5%90%8C%E3%81%98%E3%81%8F%E4%BB%AE%E5%90%8D%E3%82%92%E9%87%8D%E8%A4%87%E3%81%95%E3%81%9B%E3%81%AA%E3%81%84%E8%AA%A6%E6%96%87%E3%81%82%E3%82%81%E3%81%A4%E3%81%A1%E3%81%AE%E8%A9%9E%E3%81%A8%E5%A4%A7%E7%82%BA%E7%88%BE%E3%81%AE%E6%AD%8C%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%81%AF%E8%A8%98%E3%81%99%E3%81%8C"
    }
  },
  {
    "id": "cul-kaibun-wordplay",
    "category": "言葉と文化",
    "prompt": "「たけやぶやけた」のように、上から読んでも\n下から読んでも同じになる文を何という？",
    "choices": [
      "折句",
      "掛詞",
      "回文",
      "枕詞"
    ],
    "answer": 2,
    "explanation": "最初から読んでも逆から読んでも同じ音の並びになる言葉遊びを「回文」と呼びます。英語では「パリンドローム」といい、古くから世界中で親しまれています。",
    "hint": "文字の並びが折り返して「回る」という意味の漢字が使われています。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「回文」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9B%9E%E6%96%87#:~:text=%E5%A7%8B%E3%82%81%E3%81%8B%E3%82%89%EF%BC%88%E9%80%9A%E5%B8%B8%E9%80%9A%E3%82%8A%EF%BC%89%E8%AA%AD%E3%82%93%E3%81%A0,%E3%81%AE%E5%87%BA%E7%8F%BE%E3%81%99%E3%82%8B%E9%A0%86%E7%95%AA%E3%81%8C%E5%A4%89%E3%82%8F%E3%82%89%E3%81%9A"
    }
  },
  {
    "id": "cul-haiku-kigo",
    "category": "言葉と文化",
    "prompt": "俳句において、季節感を表現するために\n原則として1句に1つ入れる言葉を何という？",
    "choices": [
      "季語",
      "切れ字",
      "枕詞",
      "序詞"
    ],
    "answer": 0,
    "explanation": "俳句では春・夏・秋・冬および新年の季節を表す「季語」を原則1つ詠み込みます。季語をまとめた書物は「歳時記」と呼ばれ、句作に欠かせません。",
    "hint": "「桜」なら春、「蛍」なら夏、「雪」なら冬を表す言葉の総称です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「季語」",
      "url": "https://ja.wikipedia.org/wiki/%E5%AD%A3%E8%AA%9E#:~:text=%E5%AD%A3%E8%AA%9E%EF%BC%88%E3%81%8D%E3%81%94%EF%BC%89%E3%81%A8%E3%81%AF%E3%80%81%E9%80%A3%E6%AD%8C%E3%80%81%E4%BF%B3%E8%AB%A7%E3%80%81%E4%BF%B3%E5%8F%A5%E3%81%AB%E3%81%8A%E3%81%84%E3%81%A6%E7%94%A8%E3%81%84%E3%82%89%E3%82%8C%E3%82%8B%E7%89%B9%E5%AE%9A%E3%81%AE%E5%AD%A3%E7%AF%80%E3%82%92%E8%A1%A8%E3%81%99%E8%A8%80%E8%91%89%E3%82%92%E8%A8%80%E3%81%86%E3%80%82"
    }
  },
  {
    "id": "cul-tanka-mora",
    "category": "言葉と文化",
    "prompt": "『万葉集』や『小倉百人一首』にも収められる\n「短歌」の基本的な音数律はどれ？",
    "choices": [
      "五・七・五",
      "五・七・五・七・七",
      "五・七・七",
      "七・七・七・五"
    ],
    "answer": 1,
    "explanation": "短歌は「五・七・五・七・七」の計31音からなる定型詩で、前半を「上の句」、後半を「下の句」と呼びます。和歌の中で最も代表的な形式です。",
    "hint": "俳句の「五・七・五」の後ろに、さらに七音が2回続く合計31音の形です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「短歌」",
      "url": "https://ja.wikipedia.org/wiki/%E7%9F%AD%E6%AD%8C#:~:text=%E7%9F%AD%E6%AD%8C%EF%BC%88%E3%81%9F%E3%82%93%E3%81%8B%EF%BC%89%E3%81%A8%E3%81%AF%E3%80%81%E5%92%8C%E6%AD%8C%E3%81%AE%E4%B8%80%E5%BD%A2%E5%BC%8F%E3%81%A7%E4%BA%94%E3%83%BB%E4%B8%83%E3%83%BB%E4%BA%94%E3%83%BB%E4%B8%83%E3%83%BB%E4%B8%83%E3%81%AE%E4%BA%94%E5%8F%A5%E4%BD%93%E3%81%AE%E6%AD%8C%E4%BD%93%E3%81%AE%E3%81%93%E3%81%A8%E3%80%82"
    }
  },
  {
    "id": "cul-senryu-poem",
    "category": "言葉と文化",
    "prompt": "俳句と同じ五・七・五の音数だが、\n季語や切れ字を必要としない短詩型文芸は？",
    "choices": [
      "川柳",
      "狂歌",
      "連歌",
      "都々逸"
    ],
    "answer": 0,
    "explanation": "江戸時代に柄井川柳が選者を務めた前句付けから広まった「川柳」は、五・七・五のリズムで人情や世相を風刺・滑稽に詠み、季語や切れ字の制約がありません。",
    "hint": "現代でも「サラリーマン〇〇」などの公募企画で広く親しまれています。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「川柳」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B7%9D%E6%9F%B3#%E7%89%B9%E5%BE%B4:~:text=%E4%BF%B3%E5%8F%A5%E3%81%A8%E5%90%8C%E3%81%98%E4%BA%94%E4%B8%83%E4%BA%94%E3%81%AE%E9%9F%B3%E6%95%B0%E5%BE%8B%E3%82%92%E6%8C%81%E3%81%A4%E3%81%8C"
    }
  },
  {
    "id": "cul-nasake-proverb",
    "category": "言葉と文化",
    "prompt": "ことわざ「情けは人の為ならず」の\n本来の意味として正しいものはどれ？",
    "choices": [
      "親切は相手を甘やかすのでよくない",
      "見知らぬ人に同情してはいけない",
      "人のためを思って厳しく接するべきだ",
      "人への親切は巡って自分のためになる"
    ],
    "answer": 3,
    "explanation": "「人のためだけではない」という意味で、他人にかけた情けや親切はいずれ巡り巡って自分に返ってくるという教えです。「相手のためにならない」という解釈は誤用とされます。",
    "hint": "「人の為ならず」は「人のためだけに終わらない」と肯定的に解釈するのが本来の意味です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「情けは人の為ならず」",
      "url": "https://ja.wikipedia.org/wiki/%E6%83%85%E3%81%91%E3%81%AF%E4%BA%BA%E3%81%AE%E7%82%BA%E3%81%AA%E3%82%89%E3%81%9A#%E5%8E%9F%E7%BE%A9:~:text=%E3%80%8C%E6%83%85%E3%81%91%E3%81%AF%E4%BB%96%E4%BA%BA%E3%81%AE%E7%82%BA%E3%81%A0%E3%81%91%E3%81%A7%E3%81%AF%E3%81%AA%E3%81%84"
    }
  },
  {
    "id": "cul-mujun-origin",
    "category": "言葉と文化",
    "prompt": "どんな盾も突く矛と何でも防ぐ盾の逸話\n「矛盾」が収められた中国の古典はどれ？",
    "choices": [
      "論語",
      "孫子",
      "韓非子",
      "荘子"
    ],
    "answer": 2,
    "explanation": "「矛盾」の故事は、中国・戦国時代の法家思想をまとめた『韓非子』に記されています。「その矛でその盾を突いたらどうなるか」と問われ、商人が答えに窮した話が由来です。",
    "hint": "秦の始皇帝にも強い影響を与えた法家の思想家・韓非の著作です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「韓非子」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9F%93%E9%9D%9E%E5%AD%90#:~:text=%E3%80%8E%E9%9F%93%E9%9D%9E%E5%AD%90%E3%80%8F%EF%BC%88%E3%81%8B%E3%82%93%E3%81%B4%E3%81%97%EF%BC%89%E3%81%AF%E3%80%81%E4%B8%AD%E5%9B%BD%E6%88%A6%E5%9B%BD%E6%99%82%E4%BB%A3%E3%81%AE%E6%B3%95%E5%AE%B6%E3%81%A7%E3%81%82%E3%82%8B%E9%9F%93%E9%9D%9E%E3%81%AE%E8%91%97%E6%9B%B8%E3%80%82"
    }
  },
  {
    "id": "cul-suiko-origin",
    "category": "言葉と文化",
    "prompt": "文章を練り直す「推敲」の故事で、\n詩句に悩んだ唐の詩人・賈島が乗っていた動物は？",
    "choices": [
      "馬",
      "ラクダ",
      "ロバ",
      "牛"
    ],
    "answer": 2,
    "explanation": "賈島は「推す」と「敲く」のどちらがよいか考え込みながらロバに乗っていたため、高官の韓愈の行列に突き当たりました。韓愈が「敲く」を勧めたことが故事の由来です。",
    "hint": "馬よりも小柄で長い耳を持ち、古代中国で詩人や旅人の乗り物として親しまれた動物です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「推敲」",
      "url": "https://ja.wikipedia.org/wiki/%E6%8E%A8%E6%95%B2#:~:text=%E4%B9%97%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B%E3%83%AD%E3%83%90%E3%81%AE%E4%B8%8A%E3%81%A7%E8%A9%A9%E3%82%92%E4%BD%9C%E3%81%A3%E3%81%A6%E3%81%84%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "cul-garyo-tensei",
    "category": "言葉と文化",
    "prompt": "「画竜点睛」の故事で、画家が最後に\n描き加えると竜が天へ昇ったとされる部位は？",
    "choices": [
      "ひげ",
      "角",
      "爪",
      "瞳"
    ],
    "answer": 3,
    "explanation": "南朝梁の画家・張僧繇が寺の壁に描いた竜に最後の仕上げとして瞳（睛）を描き入れたところ、竜が雷鳴とともに天へ昇ったという故事から、肝心な仕上げを意味します。",
    "hint": "「点睛」の「睛」という漢字は、目へんに「青」と書き、目の中の黒い部分を指します。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「張僧繇」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BC%B5%E5%83%A7%E7%B9%87#%E7%94%BB%E7%AB%9C%E7%82%B9%E7%9D%9B:~:text=%E5%BC%B5%E5%83%A7%E7%B9%87%E3%81%AF%E3%80%81%E4%BB%A5%E4%B8%8B%E3%81%AB%E8%BF%B0%E3%81%B9%E3%82%8B%E3%80%8C%E7%94%BB%E7%AB%9C%E7%82%B9%E7%9D%9B%E3%80%8D%E3%81%A8%E3%81%84%E3%81%86%E6%95%85%E4%BA%8B%E3%81%A7%E7%9F%A5%E3%82%89%E3%82%8C%E3%82%8B%E7%94%BB%E5%AE%B6%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "cul-shimen-soka",
    "category": "言葉と文化",
    "prompt": "「四面楚歌」の故事で、四方から敵の陣の\n故郷の歌を聞いて敗北を悟った武将は誰？",
    "choices": [
      "項羽",
      "劉邦",
      "曹操",
      "諸葛亮"
    ],
    "answer": 0,
    "explanation": "楚漢戦争の垓下の戦いで漢軍に包囲された西楚の覇王・項羽は、周囲から故郷・楚の歌が聞こえたことで、すでに多くの楚人が漢に降ったと悟りました。",
    "hint": "劉邦と天下を争い、最後には愛馬や虞美人と別れて自害した西楚の覇王です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「垓下の戦い」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9E%93%E4%B8%8B%E3%81%AE%E6%88%A6%E3%81%84#%E5%9B%9B%E9%9D%A2%E6%A5%9A%E6%AD%8C:~:text=%E9%A0%85%E7%BE%BD%E3%81%AF%E5%9B%9B%E6%96%B9%E3%81%AE%E6%BC%A2%E3%81%AE%E9%99%A3%E3%81%8B%E3%82%89%E6%95%85%E9%83%B7%E3%81%AE%E6%A5%9A%E3%81%AE%E6%AD%8C%E3%81%8C%E8%81%9E%E3%81%93%E3%81%88%E3%81%A6%E3%81%8F%E3%82%8B%E3%81%AE%E3%82%92%E8%81%9E%E3%81%84%E3%81%A6"
    }
  },
  {
    "id": "cul-haisui-no-jin",
    "category": "言葉と文化",
    "prompt": "川を背に布陣する「背水の陣」を用いて\n大軍を打ち破った中国・前漢の名将は誰？",
    "choices": [
      "張良",
      "韓信",
      "蕭何",
      "関羽"
    ],
    "answer": 1,
    "explanation": "井陘の戦いで前漢の武将・韓信は、あえて川を背にして兵士の退路を断つことで決死の戦意を引き出し、数で勝る趙の大軍を打ち破りました。",
    "hint": "「国士無双」や「股くぐり」の逸話でも知られる劉邦配下の天才軍人です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「井陘の戦い」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BA%95%E9%99%98%E3%81%AE%E6%88%A6%E3%81%84#:~:text=%E9%9F%93%E4%BF%A1%E3%81%A8%E5%B8%B8%E5%B1%B1%E7%8E%8B%E5%BC%B5%E8%80%B3%E3%82%89%E7%8E%87%E3%81%84%E3%82%8B%E6%BC%A2%E8%BB%8D%E3%81%8C%E8%83%8C%E6%B0%B4%E3%81%AE%E9%99%A3%E3%81%A8%E3%81%84%E3%81%86%E7%8B%AC%E5%89%B5%E7%9A%84%E3%81%AA%E6%88%A6%E8%A1%93%E3%82%92%E4%BD%BF%E3%81%A3%E3%81%A6%E8%B6%99%E8%BB%8D%E3%82%92%E6%89%93%E3%81%A1%E7%A0%B4%E3%81%A3%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "cul-chosan-boshi",
    "category": "言葉と文化",
    "prompt": "目先の違いにとらわれる「朝三暮四」の\n故事で、木の実の配分に納得した動物は？",
    "choices": [
      "猿",
      "リス",
      "犬",
      "イノシシ"
    ],
    "answer": 0,
    "explanation": "『荘子』の故事で、飼い主がトチの実を「朝に3つ、夕方に4つ」と言ったら怒った猿たちが、「朝に4つ、夕方に3つ」に変えると合計は同じなのに喜んだ逸話に由来します。",
    "hint": "人間に近い知恵を持ちながら、目先の数にだまされてしまった霊長類です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「荘子」",
      "url": "https://ja.wikipedia.org/wiki/%E8%8D%98%E5%AD%90#%E8%91%97%E5%90%8D%E3%81%AA%E8%AA%9E%E5%8F%A5:~:text=%E6%9C%9D%E4%B8%89%E6%9A%AE%E5%9B%9B%EF%BC%88%E3%80%8E%E5%88%97%E5%AD%90%E3%80%8F%E3%81%AB%E3%82%82%E3%81%82%E3%82%8A%EF%BC%89"
    }
  },
  {
    "id": "cul-kiyu-origin",
    "category": "言葉と文化",
    "prompt": "無用の心配を指す「杞憂」の故事で、\n古代中国の「杞」の国の人が恐れたことは？",
    "choices": [
      "海が干上がること",
      "天が落ちてくること",
      "太陽が2つになること",
      "山が歩き出すこと"
    ],
    "answer": 1,
    "explanation": "『列子』にある逸話で、杞の国の人が「天が崩れ落ちてきたら逃げ場がない」と夜も眠れないほど心配したことから、取り越し苦労を「杞憂」と呼ぶようになりました。",
    "hint": "頭上の空そのものが崩れてくるのではないか、というあり得ない不安です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「杞」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9D%9E#%E6%9D%9E%E6%86%82:~:text=%E5%8F%96%E3%82%8A%E8%B6%8A%E3%81%97%E8%8B%A6%E5%8A%B4%E3%82%92%E3%81%99%E3%82%8B%E3%81%93%E3%81%A8%E3%82%92%E6%9D%9E%E6%86%82%E3%81%A8%E8%A8%80%E3%81%86%E3%81%8C"
    }
  },
  {
    "id": "cul-gashin-shotan",
    "category": "言葉と文化",
    "prompt": "復讐や目的のため苦労を重ねる「臥薪嘗胆」の\n故事の舞台となった春秋時代の2つの国は？",
    "choices": [
      "秦と漢",
      "魏と蜀",
      "呉と越",
      "斉と魯"
    ],
    "answer": 2,
    "explanation": "春秋時代に激しく争った呉の王・夫差が薪の上で寝て（臥薪）、越の王・勾践が苦い胆をなめて（嘗胆）雪辱を誓った故事に由来します。「呉越同舟」も同じ2国が舞台です。",
    "hint": "仲の悪い者同士が同じ場所に居合わせる四字熟語にも名前が残る2つの国です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「臥薪嘗胆」",
      "url": "https://ja.wikipedia.org/wiki/%E8%87%A5%E8%96%AA%E5%98%97%E8%83%86#:~:text=%E7%B4%80%E5%85%83%E5%89%8D5%E4%B8%96%E7%B4%80%E3%81%AE%E5%91%89%E3%81%A8%E8%B6%8A%E3%81%AE%E5%9B%BD%E5%AE%B6%E9%96%93%E3%81%AE%E6%88%A6%E4%BA%89%E3%81%AB%E7%94%B1%E6%9D%A5%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "cul-saio-ga-uma",
    "category": "言葉と文化",
    "prompt": "中国の古典『淮南子』に由来することわざ\n「人間万事塞翁が馬」が表す教訓はどれ？",
    "choices": [
      "努力すれば必ず報われる",
      "油断すると大きな失敗をする",
      "人の噂はすぐに消える",
      "幸と不幸は予測できない"
    ],
    "answer": 3,
    "explanation": "国境の砦に住む老人の馬が逃げた後に名馬を連れて戻り、息子の骨折が徴兵を免れる幸運につながった話から、人生の幸不幸は転じやすく予測できないという教えを表します。",
    "hint": "一見すると不運な出来事が、あとになって幸運に転じることもあるという考え方です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「淮南子」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B7%AE%E5%8D%97%E5%AD%90#%E8%A8%B3%E6%B3%A8%E6%9B%B8:~:text=%E3%80%8C%E4%BA%BA%E9%96%93%E4%B8%87%E4%BA%8B%20%E5%A1%9E%E7%BF%81%E3%81%8C%E9%A6%AC%E3%80%8D%E3%82%92%E5%8F%8E%E9%8C%B2"
    }
  },
  {
    "id": "cul-gojippo-hyappo",
    "category": "言葉と文化",
    "prompt": "大差がないことをたとえる「五十歩百歩」の\n故事を残した中国・戦国時代の思想家は？",
    "choices": [
      "孔子",
      "老子",
      "墨子",
      "孟子"
    ],
    "answer": 3,
    "explanation": "戦場から50歩逃げた兵が100歩逃げた兵を笑ったが、逃げた本質は同じだというたとえは、性善説でも知られる戦国時代の儒家・孟子が梁の恵王に説いた言葉に由来します。",
    "hint": "孔子の教えを受け継ぎ、「性善説」を唱えた儒家の代表的な思想家です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「孟子」",
      "url": "https://ja.wikipedia.org/wiki/%E5%AD%9F%E5%AD%90#:~:text=%E4%B8%AD%E5%9B%BD%E6%88%A6%E5%9B%BD%E6%99%82%E4%BB%A3%E3%81%AE%E5%84%92%E5%AD%A6%E6%80%9D%E6%83%B3%E5%AE%B6%E3%80%82"
    }
  },
  {
    "id": "cul-kannazuki-month",
    "category": "言葉と文化",
    "prompt": "日本の和風月名で「神無月（かんなづき）」は\n旧暦の何月を指す言葉？",
    "choices": [
      "8月",
      "9月",
      "10月",
      "11月"
    ],
    "answer": 2,
    "explanation": "「神無月」は旧暦の10月を指します。全国の神々が出雲大社に集まるため他の土地に神がいなくなるという俗説が広まり、出雲地方では「神在月」とも呼ばれます。",
    "hint": "秋が深まり、9月の「長月」の次に巡ってくる月です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「神無月」",
      "url": "https://ja.wikipedia.org/wiki/%E7%A5%9E%E7%84%A1%E6%9C%88#:~:text=%E3%81%AF%E6%97%A5%E6%9C%AC%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E6%97%A7%E6%9A%A610%E6%9C%88%E3%81%AE%E7%95%B0%E7%A7%B0%E3%80%82"
    }
  },
  {
    "id": "cul-genji-54",
    "category": "言葉と文化",
    "prompt": "平安時代に紫式部が著した長編物語\n『源氏物語』は、全部で何帖から成る？",
    "choices": [
      "36帖",
      "54帖",
      "48帖",
      "60帖"
    ],
    "answer": 1,
    "explanation": "『源氏物語』は第1帖「桐壺」から最終帖「夢浮橋」までの全54帖で構成されています。光源氏の生涯と、その後の宇治を舞台とした子孫たちの物語が描かれます。",
    "hint": "50帖より少し多く、60帖よりは少ない、2の倍数であり9の倍数でもある数です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「源氏物語」",
      "url": "https://ja.wikipedia.org/wiki/%E6%BA%90%E6%B0%8F%E7%89%A9%E8%AA%9E#%E6%A7%8B%E6%88%90:~:text=%E3%80%8E%E3%81%86%E3%81%A4%E3%81%BB%E7%89%A9%E8%AA%9E%E3%80%8F%E3%81%AE%E5%85%A820%E5%B7%BB%E3%81%AB%E5%AF%BE%E3%81%97%E3%81%A6%E5%85%A854%E5%B8%96"
    }
  },
  {
    "id": "cul-makura-seishonagon",
    "category": "言葉と文化",
    "prompt": "「春はあけぼの」の書き出しで有名な\n平安時代の随筆『枕草子』の作者は？",
    "choices": [
      "清少納言",
      "和泉式部",
      "小野小町",
      "赤染衛門"
    ],
    "answer": 0,
    "explanation": "『枕草子』は一条天皇の中宮定子に仕えた女房・清少納言による随筆で、『方丈記』『徒然草』とともに日本三大随筆に数えられています。",
    "hint": "同時代の中宮彰子に仕えた紫式部と並び称される才女です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「枕草子」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9E%95%E8%8D%89%E5%AD%90#:~:text=%E5%B9%B3%E5%AE%89%E6%99%82%E4%BB%A3%E4%B8%AD%E6%9C%9F%E3%81%AB%E4%B8%AD%E5%AE%AE%E5%AE%9A%E5%AD%90%E3%81%AB%E4%BB%95%E3%81%88%E3%81%9F%E5%A5%B3%E6%88%BF"
    }
  },
  {
    "id": "cul-taketori-oldest",
    "category": "言葉と文化",
    "prompt": "『源氏物語』で「物語の出で来はじめの祖」と\n評された、現存する日本最古の物語は？",
    "choices": [
      "伊勢物語",
      "竹取物語",
      "落窪物語",
      "宇津保物語"
    ],
    "answer": 1,
    "explanation": "平安時代前期に成立した『竹取物語』は、かぐや姫が5人の貴公子に難題を出し最後に月へ帰る物語で、現存する日本最古の仮名物語として知られます。",
    "hint": "光る竹の中から生まれた美しい姫が登場する有名な物語です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「竹取物語」",
      "url": "https://ja.wikipedia.org/wiki/%E7%AB%B9%E5%8F%96%E7%89%A9%E8%AA%9E#%E6%A6%82%E8%A6%81:~:text=%E3%80%8E%E6%BA%90%E6%B0%8F%E7%89%A9%E8%AA%9E%E3%80%8F%E3%81%AB%E3%80%8C%E7%89%A9%E8%AA%9E%E3%81%AE%E5%87%BA%E3%81%A7%E6%9D%A5%E3%81%AF%E3%81%98%E3%82%81%E3%81%AE%E7%A5%96%EF%BC%88%E3%81%8A%E3%82%84%EF%BC%89%E3%81%AA%E3%82%8B%E7%AB%B9%E5%8F%96%E3%81%AE%E7%BF%81%E3%80%8D"
    }
  },
  {
    "id": "cul-kojiki-compiler",
    "category": "言葉と文化",
    "prompt": "712年に完成した日本最古の歴史書『古事記』を\n稗田阿礼の暗誦をもとに筆録・編纂した人物は？",
    "choices": [
      "舎人親王",
      "柿本人麻呂",
      "太安万侶",
      "大伴家持"
    ],
    "answer": 2,
    "explanation": "天武天皇の命で稗田阿礼が記憶した帝紀や旧辞を、元明天皇の命を受けた太安万侶が文章としてまとめ上げ、和銅5年（712年）に献上したのが『古事記』です。",
    "hint": "奈良市で発見された墓誌によって実在が裏付けられた奈良時代の文官です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「古事記」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8F%A4%E4%BA%8B%E8%A8%98#%E7%B7%A8%E7%BA%82%E3%81%AE%E7%B5%8C%E7%B7%AF:~:text=%E5%A4%AA%E5%AE%89%E4%B8%87%E4%BE%B6%E3%81%8C%E9%98%BF%E7%A4%BC%E3%81%AE%E3%80%8C%E8%AA%A6%E7%BF%92%E3%80%8D,%E3%80%8E%E5%8F%A4%E4%BA%8B%E8%A8%98%E3%80%8F%E3%82%92%E5%AE%8C%E6%88%90%E3%81%95%E3%81%9B%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "cul-manyoshu-count",
    "category": "言葉と文化",
    "prompt": "現存する日本最古の和歌集『万葉集』に\n収められている歌の総数は、およそ何首？",
    "choices": [
      "約4500首",
      "約1000首",
      "約2500首",
      "約8000首"
    ],
    "answer": 0,
    "explanation": "『万葉集』は全20巻からなり、天皇や貴族から防人・農民まで幅広い身分の人々が詠んだ約4500首（約4516首）の和歌が収められています。",
    "hint": "4000首を超えており、5000首よりは少し少ない規模です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「万葉集」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%87%E8%91%89%E9%9B%86#%E6%A6%82%E8%A6%81:~:text=%E3%81%95%E3%81%BE%E3%81%96%E3%81%BE%E3%81%AA%E8%BA%AB%E5%88%86%E3%81%AE%E4%BA%BA%E3%80%85%E3%81%8C%E8%A9%A0%E3%82%93%E3%81%A0%E6%AD%8C%E3%81%8C%E5%8F%8E%E3%82%81%E3%82%89%E3%82%8C%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "cul-kokinwakashu-tsurayuki",
    "category": "言葉と文化",
    "prompt": "最初の勅撰和歌集『古今和歌集』の選者の\n中心となり、「仮名序」を執筆した歌人は？",
    "choices": [
      "在原業平",
      "小野小町",
      "凡河内躬恒",
      "紀貫之"
    ],
    "answer": 3,
    "explanation": "醍醐天皇の命で編纂された『古今和歌集』の代表的選者である紀貫之は、平仮名による序文「仮名序」を書き、のちに『土佐日記』も著しました。",
    "hint": "「男もすなる日記といふものを」で始まる『土佐日記』の作者でもあります。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「古今和歌集」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8F%A4%E4%BB%8A%E5%92%8C%E6%AD%8C%E9%9B%86#%E6%88%90%E7%AB%8B:~:text=%E5%90%8D%E3%81%A5%E3%81%91%E3%81%A6%E5%8F%A4%E4%BB%8A%E5%92%8C%E6%AD%8C%E9%9B%86%E3%81%A8%E3%81%84%E3%81%B5%2D%2D%E4%BB%AE%E5%90%8D%E5%BA%8F"
    }
  },
  {
    "id": "cul-hyakunin-isshu-teika",
    "category": "言葉と文化",
    "prompt": "天智天皇から順徳院までの100人の歌を集めた\n『小倉百人一首』を選んだとされる歌人は？",
    "choices": [
      "藤原定家",
      "西行",
      "藤原俊成",
      "源実朝"
    ],
    "answer": 0,
    "explanation": "鎌倉時代初期の歌人・藤原定家が、京都・小倉山の山荘の障子に貼る色紙のために選んだ和歌が『小倉百人一首』の原型になったと伝えられています。",
    "hint": "『新古今和歌集』の選者の一人でもあり、京都・小倉山に山荘を持っていた人物です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「百人一首」",
      "url": "https://ja.wikipedia.org/wiki/%E7%99%BE%E4%BA%BA%E4%B8%80%E9%A6%96#:~:text=%E8%97%A4%E5%8E%9F%E5%AE%9A%E5%AE%B6%E3%81%8C%E4%BA%AC%E9%83%BD%E5%B0%8F%E5%80%89%E5%B1%B1%E3%81%AE%E5%B1%B1%E8%8D%98,%E3%81%8C%E3%82%8B%E3%81%9F%E3%80%8D%E3%81%A8%E3%81%97%E3%81%A6%E5%BA%83%E3%81%8F%E7%94%A8%E3%81%84%E3%82%89%E3%82%8C"
    }
  },
  {
    "id": "cul-tsurezuregusa-kenko",
    "category": "言葉と文化",
    "prompt": "「つれづれなるままに」で始まる\n日本三大随筆の一つ『徒然草』の作者は？",
    "choices": [
      "鴨長明",
      "西行",
      "松尾芭蕉",
      "吉田兼好"
    ],
    "answer": 3,
    "explanation": "鎌倉時代末期に書かれた『徒然草』は、出家した歌人・吉田兼好（兼好法師）による随筆で、序段と243の段から成り、人間の心理や無常観を鋭く描いています。",
    "hint": "もとは京都の吉田神社の神官の家系に生まれたことからその姓でも呼ばれます。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「徒然草」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BE%92%E7%84%B6%E8%8D%89#:~:text=%E5%8D%9C%E9%83%A8%E5%85%BC%E5%A5%BD%EF%BC%88%E5%85%BC%E5%A5%BD%E6%B3%95%E5%B8%AB%E3%80%81%E5%85%BC%E5%A5%BD%E3%80%81%E5%90%89%E7%94%B0%E5%85%BC%E5%A5%BD%EF%BC%89%E3%81%8C%E6%9B%B8%E3%81%84%E3%81%9F%E3%81%A8%E3%81%95%E3%82%8C%E3%82%8B%E9%9A%8F%E7%AD%86%E3%80%82"
    }
  },
  {
    "id": "cul-hojoki-chomei",
    "category": "言葉と文化",
    "prompt": "「ゆく河の流れは絶えずして」の冒頭で有名な\n鎌倉時代初期の随筆『方丈記』の作者は？",
    "choices": [
      "吉田兼好",
      "平清盛",
      "鴨長明",
      "慈円"
    ],
    "answer": 2,
    "explanation": "京都の下鴨神社の社家に生まれた鴨長明は、大火・地震・飢饉などの災厄や無常観を『方丈記』に記し、晩年は一丈四方（方丈）の庵で隠遁生活を送りました。",
    "hint": "京都の下鴨神社の神職の家に生まれ、小さな庵に住んだ文人です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「方丈記」",
      "url": "https://ja.wikipedia.org/wiki/%E6%96%B9%E4%B8%88%E8%A8%98#:~:text=%E8%B3%80%E8%8C%82%E7%9C%8C%E4%B8%BB%E6%B0%8F%E5%87%BA%E8%BA%AB%E3%81%AE%E9%B4%A8%E9%95%B7%E6%98%8E%E3%81%AB%E3%82%88%E3%82%8B%E9%8E%8C%E5%80%89%E6%99%82%E4%BB%A3%E3%81%AE%E9%9A%8F%E7%AD%86"
    }
  },
  {
    "id": "cul-heike-biwa",
    "category": "言葉と文化",
    "prompt": "「祇園精舎の鐘の声」で始まる『平家物語』を\n楽器の伴奏で語り歩いた盲目の芸能者は？",
    "choices": [
      "白拍子",
      "琵琶法師",
      "猿楽師",
      "田楽師"
    ],
    "answer": 1,
    "explanation": "『平家物語』は読み物としてだけでなく、盲目の僧形の芸能者である「琵琶法師」が琵琶を弾きながら語る「平曲」として全国に広まりました。",
    "hint": "中国から伝わった弦楽器を弾きながら平家の盛衰を語りました。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「平家物語」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B9%B3%E5%AE%B6%E7%89%A9%E8%AA%9E#%E8%AA%AD%E3%81%BF%E6%9C%AC%E7%B3%BB:~:text=%E5%BB%B6%E6%85%B6%E6%9C%AC%E3%81%A8%E5%85%B1%E3%81%AB%E7%90%B5%E7%90%B6%E6%B3%95%E5%B8%AB%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6,%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%81%A3%E3%81%9F%E3%81%A8%E8%A7%A3%E9%87%88%E3%81%95%E3%82%8C%E3%81%A6%E3%81%8D%E3%81%9F%E3%81%8C"
    }
  },
  {
    "id": "cul-basho-hosomichi",
    "category": "言葉と文化",
    "prompt": "松尾芭蕉が弟子・河合曾良と東北や北陸を\n巡った旅をもとに著した有名な紀行文は？",
    "choices": [
      "野ざらし紀行",
      "笈の小文",
      "おくのほそ道",
      "更級日記"
    ],
    "answer": 2,
    "explanation": "元禄2年（1689年）に江戸・深川を出発し、平泉や立石寺、象潟などを巡って大垣に至る約2400キロの旅を綴った『おくのほそ道』は、蕉風俳諧の到達点とされます。",
    "hint": "「月日は百代の過客にして」の冒頭で知られ、東北方面への細い道が題名になっています。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「松尾芭蕉」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9D%BE%E5%B0%BE%E8%8A%AD%E8%95%89#:~:text=%E6%9D%B1%E5%8C%97%E3%81%8B%E3%82%89%E5%8C%97%E9%99%B8%E3%82%92%E7%B5%8C%E3%81%A6%E7%BE%8E%E6%BF%83%E5%9B%BD,%E3%81%8A%E3%81%8F%E3%81%AE%E3%81%BB%E3%81%9D%E9%81%93%E3%80%8F%E3%81%8C%E7%89%B9%E3%81%AB%E6%9C%89%E5%90%8D%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "cul-soseki-hototogisu",
    "category": "言葉と文化",
    "prompt": "夏目漱石が『吾輩は猫である』を初めて\n発表した、正岡子規ゆかりの俳句雑誌は？",
    "choices": [
      "明星",
      "ホトトギス",
      "白樺",
      "スバル"
    ],
    "answer": 1,
    "explanation": "高浜虚子の勧めで執筆された『吾輩は猫である』は1905年に俳句雑誌『ホトトギス』へ掲載され、大評判を呼んだことから連載化されて漱石の文壇デビュー作となりました。",
    "hint": "正岡子規の俳号「子規」と同じ鳥の名前がそのまま誌名になっています。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「吾輩は猫である」",
      "url": "https://ja.wikipedia.org/wiki/%E5%90%BE%E8%BC%A9%E3%81%AF%E7%8C%AB%E3%81%A7%E3%81%82%E3%82%8B#%E6%A6%82%E8%A6%81:~:text=%E6%BC%B1%E7%9F%B3%E3%81%8C%E6%89%80%E5%B1%9E%E3%81%97%E3%81%A6%E3%81%84%E3%81%9F%E4%BF%B3%E5%8F%A5%E9%9B%91%E8%AA%8C%E3%80%8E%E3%83%9B%E3%83%88%E3%83%88%E3%82%AE%E3%82%B9%E3%80%8F%E3%81%A7%E3%81%AF"
    }
  },
  {
    "id": "cul-akutagawa-konjaku",
    "category": "言葉と文化",
    "prompt": "芥川龍之介の短編小説『羅生門』や『鼻』の\n題材となった平安時代末期の説話集は？",
    "choices": [
      "宇治拾遺物語",
      "日本霊異記",
      "古今著聞集",
      "今昔物語集"
    ],
    "answer": 3,
    "explanation": "芥川龍之介は平安末期の説話集『今昔物語集』の説話に着想を得て、『羅生門』『鼻』『芋粥』『藪の中』といった近代的な心理描写の名作を生み出しました。",
    "hint": "「今は昔」という決まり文句で各話が始まる、全31巻の大規模な説話集です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「芥川龍之介」",
      "url": "https://ja.wikipedia.org/wiki/%E8%8A%A5%E5%B7%9D%E9%BE%8D%E4%B9%8B%E4%BB%8B#%E4%BD%9C%E5%93%81%E3%81%AE%E7%89%B9%E5%BE%B4:~:text=%E3%80%8E%E7%BE%85%E7%94%9F%E9%96%80%E3%80%8F%E3%82%84%E3%80%8E%E9%BC%BB%E3%80%8F%E3%80%8E%E8%8A%8B%E7%B2%A5%E3%80%8F%E3%81%AA%E3%81%A9%E3%81%AF%E3%80%8E%E4%BB%8A%E6%98%94%E7%89%A9%E8%AA%9E%E9%9B%86%E3%80%8F%E3%82%92"
    }
  },
  {
    "id": "cul-dazai-merosu",
    "category": "言葉と文化",
    "prompt": "太宰治の小説『走れメロス』で、メロスが\n自らの身代わりとして王に預けた親友の名は？",
    "choices": [
      "セリヌンティウス",
      "ディオニス",
      "フィロストラトス",
      "ダモン"
    ],
    "answer": 0,
    "explanation": "妹の結婚式に出席するため3日間の猶予を願ったメロスは、竹馬の友である石工セリヌンティウスを人質に残し、幾多の困難を越えて約束の日没までに駆け戻ります。",
    "hint": "シラクスの市で石工として暮らしていた、メロスの竹馬の友です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「走れメロス」",
      "url": "https://ja.wikipedia.org/wiki/%E8%B5%B0%E3%82%8C%E3%83%A1%E3%83%AD%E3%82%B9#%E3%83%91%E3%83%AD%E3%83%87%E3%82%A3%E4%BB%96:~:text=%E3%82%BB%E3%83%AA%E3%83%8C%E3%83%B3%E3%83%86%E3%82%A3%E3%82%A6%E3%82%B9%E3%82%92%E5%8B%9D%E6%89%8B%E3%81%AB%E8%BA%AB%E4%BB%A3%E3%82%8F%E3%82%8A%E3%81%AB%E7%AB%8B%E3%81%A6%E3%81%A6%E8%84%B1%E8%B5%B0%E3%82%92%E3%81%AF%E3%81%8B%E3%82%8D%E3%81%86%E3%81%A8%E3%81%99%E3%82%8B%E6%A5%B5%E6%82%AA%E4%BA%BA%E3%81%A7"
    }
  },
  {
    "id": "cul-miyazawa-campanella",
    "category": "言葉と文化",
    "prompt": "宮沢賢治の童話『銀河鉄道の夜』で、\n主人公ジョバンニとともに汽車に乗る親友は？",
    "choices": [
      "ザネリ",
      "ブルカニロ",
      "サウザンクロス",
      "カムパネルラ"
    ],
    "answer": 3,
    "explanation": "『銀河鉄道の夜』では、孤独な少年ジョバンニが親友カムパネルラとともに幻想的な銀河鉄道の旅を続け、やがて友が川で溺れた子を救って命を落とした事実を知ります。",
    "hint": "16〜17世紀イタリアの哲学者に由来するとされる、カ行で始まる名前です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「銀河鉄道の夜」",
      "url": "https://ja.wikipedia.org/wiki/%E9%8A%80%E6%B2%B3%E9%89%84%E9%81%93%E3%81%AE%E5%A4%9C#:~:text=%E5%8F%8B%E4%BA%BA%E3%82%AB%E3%83%A0%E3%83%91%E3%83%8D%E3%83%AB%E3%83%A9%E3%81%A8%E9%8A%80%E6%B2%B3%E9%89%84%E9%81%93%E3%81%AE%E6%97%85%E3%82%92%E3%81%99%E3%82%8B%E7%89%A9%E8%AA%9E%E3%81%A7"
    }
  },
  {
    "id": "cul-kawabata-nobel",
    "category": "言葉と文化",
    "prompt": "1968年に『雪国』『千羽鶴』『古都』などの\n業績で日本人初のノーベル文学賞を受賞した作家は？",
    "choices": [
      "川端康成",
      "三島由紀夫",
      "谷崎潤一郎",
      "大江健三郎"
    ],
    "answer": 0,
    "explanation": "川端康成は1968年に日本人初のノーベル文学賞を受賞し、ストックホルムで行った記念講演「美しい日本の私」でも世界的な注目を集めました。",
    "hint": "『伊豆の踊子』の作者であり、授賞式で「美しい日本の私」と題して講演しました。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「川端康成」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B7%9D%E7%AB%AF%E5%BA%B7%E6%88%90#%E7%89%B9%E8%B3%AA%E6%80%A7%E3%83%BB%E8%8A%B8%E8%A1%93%E8%A6%B3:~:text=%E6%97%A5%E6%9C%AC%E4%BA%BA%E3%81%A7%E5%88%9D%E3%81%AE%E3%83%8E%E3%83%BC%E3%83%99%E3%83%AB%E6%96%87%E5%AD%A6%E8%B3%9E%E5%8F%97%E8%B3%9E%E3%81%A8%E3%81%84%E3%81%86%E5%B7%9D%E7%AB%AF%E5%BA%B7%E6%88%90%E3%81%AE%E8%BB%8C%E8%B7%A1%E3%81%AF"
    }
  },
  {
    "id": "cul-kikuchi-kan-prizes",
    "category": "言葉と文化",
    "prompt": "1935年に「芥川賞」と「直木賞」の\n2つの文学賞を創設した作家・出版人は誰？",
    "choices": [
      "岩波茂雄",
      "菊池寛",
      "野間清治",
      "久米正雄"
    ],
    "answer": 1,
    "explanation": "文藝春秋を創刊した作家・菊池寛は、亡き親友である芥川龍之介と直木三十五の業績を称え、新進作家の育成を目的として1935年に両賞を創設しました。",
    "hint": "雑誌『文藝春秋』を創刊し、小説『恩讐の彼方に』でも知られる人物です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「菊池寛」",
      "url": "https://ja.wikipedia.org/wiki/%E8%8F%8A%E6%B1%A0%E5%AF%9B#%E3%80%8E%E6%96%87%E8%97%9D%E6%98%A5%E7%A7%8B%E3%80%8F%E5%89%B5%E5%88%8A:~:text=%E6%96%B0%E4%BA%BA%E4%BD%9C%E5%AE%B6%E3%82%92%E9%A1%95%E5%BD%B0%E3%81%99%E3%82%8B,%E3%81%AE%E9%81%B8%E8%80%83%E5%A7%94%E5%93%A1%E3%81%AE1%E4%BA%BA%E3%81%A8%E3%81%AA%E3%81%A3%E3%81%9F"
    }
  },
  {
    "id": "cul-shakespeare-tragedies",
    "category": "言葉と文化",
    "prompt": "シェイクスピアの「四大悲劇」に\n含まれていない作品は、次のうちどれ？",
    "choices": [
      "ハムレット",
      "オセロ",
      "ロミオとジュリエット",
      "マクベス"
    ],
    "answer": 2,
    "explanation": "シェイクスピアの「四大悲劇」は『ハムレット』『オセロ』『リア王』『マクベス』の4作です。『ロミオとジュリエット』は初期の有名な悲劇ですが四大悲劇には含まれません。",
    "hint": "『リア王』を含めた4作が円熟期の代表悲劇とされ、若い恋人の物語は初期の作品です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「ウィリアム・シェイクスピア」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A6%E3%82%A3%E3%83%AA%E3%82%A2%E3%83%A0%E3%83%BB%E3%82%B7%E3%82%A7%E3%82%A4%E3%82%AF%E3%82%B9%E3%83%94%E3%82%A2#:~:text=%E5%9B%9B%E5%A4%A7%E6%82%B2%E5%8A%87%E3%80%8E%E3%83%8F%E3%83%A0%E3%83%AC%E3%83%83%E3%83%88%E3%80%8F%E3%80%8E%E3%83%9E%E3%82%AF%E3%83%99%E3%82%B9%E3%80%8F%E3%80%8E%E3%82%AA%E3%82%BB%E3%83%AD%E3%80%8F%E3%80%8E%E3%83%AA%E3%82%A2%E7%8E%8B%E3%80%8F%E3%82%92%E3%81%AF%E3%81%98%E3%82%81"
    }
  },
  {
    "id": "cul-andersen-denmark",
    "category": "言葉と文化",
    "prompt": "『人魚姫』や『みにくいアヒルの子』で知られる\n童話作家アンデルセンの出身国は？",
    "choices": [
      "デンマーク",
      "スウェーデン",
      "ノルウェー",
      "フィンランド"
    ],
    "answer": 0,
    "explanation": "ハンス・クリスチャン・アンデルセンは19世紀デンマークの作家で、『マッチ売りの少女』や『親指姫』など多くの名作童話を残し、コペンハーゲンには人魚姫の像があります。",
    "hint": "首都コペンハーゲンの港に「人魚姫の像」が建てられている北欧の国です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「ハンス・クリスチャン・アンデルセン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%B3%E3%82%B9%E3%83%BB%E3%82%AF%E3%83%AA%E3%82%B9%E3%83%81%E3%83%A3%E3%83%B3%E3%83%BB%E3%82%A2%E3%83%B3%E3%83%87%E3%83%AB%E3%82%BB%E3%83%B3#%E5%83%8F:~:text=%E9%96%8B%E3%81%84%E3%81%9F%E3%80%8E%E3%81%BF%E3%81%AB%E3%81%8F%E3%81%84%E3%82%A2%E3%83%92%E3%83%AB%E3%81%AE%E5%AD%90%E3%80%8F%E3%81%AE%E6%9C%AC%E3%82%92%E3%82%A2%E3%83%92%E3%83%AB%E3%81%AE%E5%AD%90%E3%81%8C%E8%A6%8B%E3%81%A4%E3%82%81%E3%81%A6%E3%81%84%E3%82%8B%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "cul-grimm-germany",
    "category": "言葉と文化",
    "prompt": "『白雪姫』や『赤ずきん』を収めた童話集を\n編纂したグリム兄弟の出身国は？",
    "choices": [
      "オーストリア",
      "ドイツ",
      "フランス",
      "スイス"
    ],
    "answer": 1,
    "explanation": "兄ヤーコプと弟ヴィルヘルムのグリム兄弟は19世紀ドイツの言語学者・文献学者で、各地の民話を収集・編纂した『グリム童話集』は世界中で読み継がれています。",
    "hint": "「ブレーメンの音楽隊」の舞台となった都市もこの国の北部にあります。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「グリム兄弟」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%83%AA%E3%83%A0%E5%85%84%E5%BC%9F#:~:text=19%E4%B8%96%E7%B4%80%E3%81%AB%E3%83%89%E3%82%A4%E3%83%84%E3%81%A7%E6%B4%BB%E8%BA%8D%E3%81%97%E3%81%9F%E8%A8%80%E8%AA%9E%E5%AD%A6%E8%80%85%E3%83%BB%E6%96%87%E7%8C%AE%E5%AD%A6%E8%80%85%E3%83%BB%E6%B0%91%E8%A9%B1%E5%8F%8E%E9%9B%86%E5%AE%B6%E3%83%BB%E6%96%87%E5%AD%A6%E8%80%85%E3%81%AE%E5%85%84%E5%BC%9F%E3%80%82"
    }
  },
  {
    "id": "cul-aesop-greece",
    "category": "言葉と文化",
    "prompt": "『ウサギとカメ』や『アリとキリギリス』の\n『イソップ寓話』の作者イソップはどの地域の人物？",
    "choices": [
      "古代エジプト",
      "古代ローマ",
      "古代ペルシャ",
      "古代ギリシャ"
    ],
    "answer": 3,
    "explanation": "イソップ（アイソーポス）は紀元前6世紀ごろの古代ギリシャに生きたとされる奴隷出身の語り部で、動物を擬人化して教訓を説く寓話の数々が語り継がれました。",
    "hint": "アテネやスパルタなどのポリスが栄えた地中海東部の古代文明圏です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「イソップ寓話」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%82%BD%E3%83%83%E3%83%97%E5%AF%93%E8%A9%B1#%E6%88%90%E7%AB%8B:~:text=%E7%B4%80%E5%85%83%E5%89%8D6%E4%B8%96%E7%B4%80%E3%81%AB%E3%82%A2%E3%82%A4%E3%82%BD%E3%83%BC%E3%83%9D%E3%82%B9%EF%BC%88%E3%82%A4%E3%82%BD%E3%83%83%E3%83%97%EF%BC%89%E3%81%A8%E3%81%84%E3%81%86%E5%A5%B4%E9%9A%B7%E3%81%8C%E3%81%84%E3%81%A6%E8%A9%B1%E3%82%92%E4%BD%9C%E3%81%A3%E3%81%9F%E3%81%A8%E3%81%95%E3%82%8C%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "cul-verne-fogg",
    "category": "言葉と文化",
    "prompt": "ジュール・ヴェルヌの『八十日間世界一周』で\n世界一周の賭けに挑むイギリス人紳士は？",
    "choices": [
      "ネモ船長",
      "ロビンソン・クルーソー",
      "フィリアス・フォッグ",
      "レミュエル・ガリバー"
    ],
    "answer": 2,
    "explanation": "几帳面なイギリス人紳士フィリアス・フォッグが、従者パスパルトゥーとともに鉄道や蒸気船を乗り継いで80日間で地球を一周する冒険物語で、日付変更線の仕掛けが鮮やかです。",
    "hint": "ロンドンの「霧（フォグ）」と同じ響きの姓を持つ几帳面な紳士です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「ジュール・ヴェルヌ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B8%E3%83%A5%E3%83%BC%E3%83%AB%E3%83%BB%E3%83%B4%E3%82%A7%E3%83%AB%E3%83%8C#%E6%97%A5%E6%9C%AC%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E3%83%B4%E3%82%A7%E3%83%AB%E3%83%8C:~:text=%E5%B7%9D%E5%B3%B6%E5%BF%A0%E4%B9%8B%E5%8A%A9%E3%81%8C%E3%80%8E%E5%85%AB%E5%8D%81%E6%97%A5%E9%96%93%E4%B8%96%E7%95%8C%E4%B8%80%E5%91%A8%E3%80%8F%E3%81%AE%E5%89%8D%E7%B7%A8%E3%82%92%E7%BF%BB%E8%A8%B3%E5%88%8A%E8%A1%8C%E3%81%97%E3%81%9F%E3%81%AE%E3%81%8C%E6%9C%80%E5%88%9D%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "cul-holmes-baker-street",
    "category": "言葉と文化",
    "prompt": "コナン・ドイルの推理小説に登場する\n名探偵シャーロック・ホームズの住まいは何通り？",
    "choices": [
      "オックスフォード通り",
      "リージェント通り",
      "ベーカー街",
      "ピカデリー通り"
    ],
    "answer": 2,
    "explanation": "シャーロック・ホームズと相棒ワトスンは、ロンドンの「ベーカー街221B」にあるハドスン夫人の下宿に住んでいた設定で、現在その付近には記念博物館も設けられています。",
    "hint": "英語で「パン屋」を意味する単語と同じ名前の、番地「221B」で有名な通りです。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「シャーロック・ホームズ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%A3%E3%83%BC%E3%83%AD%E3%83%83%E3%82%AF%E3%83%BB%E3%83%9B%E3%83%BC%E3%83%A0%E3%82%BA#%E7%B5%8C%E6%AD%B4:~:text=%E3%83%99%E3%83%BC%E3%82%AB%E3%83%BC%E8%A1%97221B%E3%82%92%E5%8E%BB%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "cul-quixote-windmill",
    "category": "言葉と文化",
    "prompt": "セルバンテスの代表作『ドン・キホーテ』で\n主人公が巨人と勘違いして突撃したものは？",
    "choices": [
      "灯台",
      "教会の鐘楼",
      "巨大な岩山",
      "風車"
    ],
    "answer": 3,
    "explanation": "騎士道物語に心酔した老郷士ドン・キホーテは、ラ・マンチャ地方の草原に並ぶ風車を腕の長い巨人と誤認し、愛馬ロシナンテにまたがって槍で突撃して跳ね飛ばされます。",
    "hint": "スペインのラ・マンチャ地方の丘に立ち並び、風の力で羽根を回す建物です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「ドン・キホーテ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%89%E3%83%B3%E3%83%BB%E3%82%AD%E3%83%9B%E3%83%BC%E3%83%86#%E5%89%8D%E7%B7%A8:~:text=%E5%B7%A8%E4%BA%BA%E9%80%80%E6%B2%BB%E3%81%AE%E6%89%8B%E6%9F%84%E3%82%92%E5%A5%AA%E3%81%86%E3%81%9F%E3%82%81%E5%B7%A8%E4%BA%BA%E3%82%92%E9%A2%A8%E8%BB%8A%E3%81%AB%E5%A4%89%E3%81%88%E3%81%A6%E3%81%97%E3%81%BE%E3%81%A3%E3%81%9F%E3%81%AE%E3%81%A0%E3%81%A8%E8%A8%80%E3%81%84%E5%BC%B5%E3%82%8A"
    }
  },
  {
    "id": "cul-hugo-valjean",
    "category": "言葉と文化",
    "prompt": "ヴィクトル・ユーゴーの『レ・ミゼラブル』で\nパンを盗んだ罪で投獄された主人公は誰？",
    "choices": [
      "エドモン・ダンテス",
      "ジャン・ヴァルジャン",
      "ジャヴェール",
      "マリウス"
    ],
    "answer": 1,
    "explanation": "飢えた家族のため1本のパンを盗んで19年間も服役したジャン・ヴァルジャンが、司教の慈愛に触れて改心し、孤児コゼットを守り抜く姿を描いた19世紀フランス文学の傑作です。",
    "hint": "銀の燭台を贈ったミリエル司教との出会いをきっかけに人生を変えた人物です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「レ・ミゼラブル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AC%E3%83%BB%E3%83%9F%E3%82%BC%E3%83%A9%E3%83%96%E3%83%AB#%E6%A6%82%E8%A6%81:~:text=%E7%AA%83%E7%9B%97%E3%81%A8%E8%84%B1%E7%8D%84%E6%9C%AA%E9%81%82%E3%81%AE%E7%BD%AA%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6,%E3%82%8B%E3%81%93%E3%81%A8%E3%81%AB%E3%81%AA%E3%81%A3%E3%81%9F%E3%82%B8%E3%83%A3%E3%83%B3%E3%83%BB%E3%83%B4%E3%82%A1%E3%83%AB%E3%82%B8%E3%83%A3%E3%83%B3%E3%81%8C"
    }
  },
  {
    "id": "cul-exupery-rose",
    "category": "言葉と文化",
    "prompt": "サン＝テグジュペリの名作『星の王子さま』で\n王子さまが自分の星で大切に育てていた花は？",
    "choices": [
      "バラ",
      "ユリ",
      "ヒマワリ",
      "スミレ"
    ],
    "answer": 0,
    "explanation": "王子さまは小惑星B612で咲いた一輪のわがままなバラを世話しており、地球で何千本もの同種の花を目にした後、キツネの助言で自分だけの花の大切さに気づきます。",
    "hint": "とげがあり、愛や美の象徴としてもよく贈られる赤い花です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「星の王子さま」",
      "url": "https://ja.wikipedia.org/wiki/%E6%98%9F%E3%81%AE%E7%8E%8B%E5%AD%90%E3%81%95%E3%81%BE#%E4%BB%B2%E8%89%AF%E3%81%8F%E3%81%AA%E3%82%8B%E3%81%A8%E3%81%AF%E3%80%8C%E7%89%B9%E5%88%A5%E3%81%AA%E3%82%82%E3%81%AE%E3%81%A0%E3%81%A8%E3%81%84%E3%81%86%E3%81%93%E3%81%A8%E3%80%8D:~:text=%E8%87%AA%E5%88%86%E3%81%AE%E5%B0%8F%E6%83%91%E6%98%9F%E3%81%AE%E7%81%AB%E5%B1%B1%E3%81%A8%E3%83%90%E3%83%A9%E3%81%AE%E8%8A%B1%E3%82%92%E6%84%9B%E3%81%8A%E3%81%97%E3%81%8F"
    }
  },
  {
    "id": "cul-carroll-rabbit",
    "category": "言葉と文化",
    "prompt": "ルイス・キャロルの『不思議の国のアリス』で\nアリスが追いかけて穴に落ちてしまった動物は？",
    "choices": [
      "チェシャ猫",
      "白ウサギ",
      "ヤマネ",
      "ドードー"
    ],
    "answer": 1,
    "explanation": "チョッキを着て懐中時計を取り出しながら「遅れる！」とつぶやく白ウサギを不思議に思って追いかけたアリスは、そのまま深い穴へ落ちて不思議な世界へ迷い込みます。",
    "hint": "懐中時計を見て時間を気にしていた、長い耳の白い動物です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「不思議の国のアリス」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%8D%E6%80%9D%E8%AD%B0%E3%81%AE%E5%9B%BD%E3%81%AE%E3%82%A2%E3%83%AA%E3%82%B9#:~:text=%E5%B9%BC%E3%81%84%E5%B0%91%E5%A5%B3%E3%82%A2%E3%83%AA%E3%82%B9%E3%81%8C%E7%99%BD%E3%82%A6%E3%82%B5%E3%82%AE%E3%82%92%E8%BF%BD%E3%81%84%E3%81%8B%E3%81%91%E3%81%A6%E4%B8%8D%E6%80%9D%E8%AD%B0%E3%81%AE%E5%9B%BD"
    }
  },
  {
    "id": "cul-homer-iliad",
    "category": "言葉と文化",
    "prompt": "トロイア戦争を描く古代ギリシャの叙事詩\n『イリアス』と『オデュッセイア』の作者は？",
    "choices": [
      "ホメロス",
      "ソフォクレス",
      "ウェルギリウス",
      "ヘシオドス"
    ],
    "answer": 0,
    "explanation": "紀元前8世紀ごろに活躍したとされる盲目の吟遊詩人ホメロス（ホメーロス）は、西洋文学の源流となる二大叙事詩『イリアス』と『オデュッセイア』の作者と伝えられます。",
    "hint": "古代ギリシャの盲目の吟遊詩人として知られる伝説的な人物です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「ホメーロス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9B%E3%83%A1%E3%83%BC%E3%83%AD%E3%82%B9#%E4%BD%9C%E5%93%81%E8%A7%A3%E9%87%88:~:text=%E5%AE%89%E9%81%94%E6%AD%A3%20%E3%80%8E%E3%83%9B%E3%83%A1%E3%83%AD%E3%82%B9%E8%8B%B1%E9%9B%84%E5%8F%99%E4%BA%8B%E8%A9%A9,%E3%82%AA%E3%83%87%E3%83%A5%E3%83%83%E3%82%BB%E3%82%A4%E3%82%A2%E3%80%8F%E3%82%92%E8%AA%AD%E3%82%80%E3%80%8F%20%E5%BD%A9%E6%B5%81%E7%A4%BE"
    }
  },
  {
    "id": "cul-greek-zeus",
    "category": "言葉と文化",
    "prompt": "ギリシャ神話のオリュンポス十二神の最高神で\n雷を武器として操る天空の神は誰？",
    "choices": [
      "ポセイドン",
      "アポロン",
      "ゼウス",
      "ハデス"
    ],
    "answer": 2,
    "explanation": "ゼウスは父クロノスを倒して神々の王となった最高神で、ローマ神話ではユピテル（ジュピター）と同一視されます。雷霆（らいてい）と鷲が象徴です。",
    "hint": "ローマ神話では木星の名前の由来でもある「ユピテル」に対応する神です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「ゼウス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%BC%E3%82%A6%E3%82%B9#:~:text=%E5%AE%87%E5%AE%99%E3%82%92%E7%A0%B4%E5%A3%8A%E3%81%A7%E3%81%8D%E3%82%8B%E3%81%BB%E3%81%A9%E5%BC%B7%E5%8A%9B%E3%81%AA%E9%9B%B7%E9%9C%86%20(%E7%A5%9E%E8%A9%B1%E5%AD%A6)"
    }
  },
  {
    "id": "cul-greek-achilles",
    "category": "言葉と文化",
    "prompt": "ギリシャ神話で、不死身の体になりながら\nかかとだけが弱点だったトロイア戦争の英雄は？",
    "choices": [
      "ヘラクレス",
      "オデュッセウス",
      "ペルセウス",
      "アキレウス"
    ],
    "answer": 3,
    "explanation": "母テティスが幼いアキレウスを冥界の川に浸して不死身にした際、手で掴んでいたかかとだけが水に濡れず弱点となりました。足首の後ろの「アキレス腱」の名前の由来です。",
    "hint": "足首の後ろにある太い腱の名前の由来になったギリシャの英雄です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「アキレウス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%AD%E3%83%AC%E3%82%A6%E3%82%B9#%E3%80%8E%E3%82%A4%E3%83%BC%E3%83%AA%E3%82%A2%E3%82%B9%E3%80%8F%E4%BB%A5%E5%89%8D:~:text=%E3%82%A2%E3%82%AD%E3%83%AC%E3%82%A6%E3%82%B9%E3%81%A0%E3%81%91%E3%81%8C%E6%AD%A6%E5%99%A8%E3%81%AB%E6%89%8B%E3%82%92%E5%87%BA%E3%81%97%E3%81%9F%E3%81%9F%E3%82%81"
    }
  },
  {
    "id": "cul-greek-pandora",
    "category": "言葉と文化",
    "prompt": "ギリシャ神話でパンドラが箱（甕）を開け、\nあらゆる災いが飛び出た後に最後に残ったものは？",
    "choices": [
      "知恵",
      "勇気",
      "愛",
      "希望"
    ],
    "answer": 3,
    "explanation": "好奇心から開けてはいけない甕のふたを取ったパンドラは、病気や悲しみなど無数の災いが飛び出したあと慌ててふたを閉め、底には「希望（エルピス）」だけが残りました。",
    "hint": "どれほど苦しい災いに襲われても、人間が前を向いて生きる支えになる気持ちです。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「パンドーラー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%83%B3%E3%83%89%E3%83%BC%E3%83%A9%E3%83%BC#%E7%A5%9E%E8%A9%B1:~:text=%E3%81%9F%E3%81%A0%E3%82%A8%E3%83%AB%E3%83%94%E3%82%B9%EF%BC%88%E5%B8%8C%E6%9C%9B%EF%BC%89%E3%81%A0%E3%81%91%E3%81%AF%E6%AE%8B%E3%81%A3%E3%81%A6%E3%80%8C%E9%80%83%E3%81%92%E3%81%A6%E3%81%97%E3%81%BE%E3%81%A3%E3%81%9F%E8%89%AF%E3%81%8D%E3%82%82%E3%81%AE%E3%82%92%E6%88%91%E3%80%85%E3%81%AB%E7%B4%84%E6%9D%9F%E3%81%97%E3%81%9F%E3%80%8D%E3%81%A8%E3%81%84%E3%81%86%E3%80%82"
    }
  },
  {
    "id": "cul-greek-medusa",
    "category": "言葉と文化",
    "prompt": "ギリシャ神話に登場する、髪の毛が無数の蛇で\n目を合わせた者を石に変える怪物は？",
    "choices": [
      "キマイラ",
      "スフィンクス",
      "メドゥーサ",
      "セイレーン"
    ],
    "answer": 2,
    "explanation": "ゴルゴーン三姉妹の三女メドゥーサは、直視した者を石に変える力を持っていましたが、英雄ペルセウスが鏡のように磨いた盾に姿を映して首を討ち取りました。",
    "hint": "英雄ペルセウスが鏡のような盾を使って直接見ずに退治した怪物です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「メドゥーサ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A1%E3%83%89%E3%82%A5%E3%83%BC%E3%82%B5#%E3%82%A2%E3%83%B3%E3%83%89%E3%83%AD%E3%83%A1%E3%83%80%E3%83%BC%E3%81%A8%E6%80%AA%E7%89%A9:~:text=%E3%81%9D%E3%81%93%E3%81%A7%E3%83%9A%E3%83%AB%E3%82%BB%E3%82%A6%E3%82%B9%E3%81%AF%E3%83%A1%E3%83%89%E3%82%A5%E3%83%BC%E3%82%B5%E3%81%AE%E9%A6%96%E3%82%92%E5%8F%96%E3%82%8A%E5%87%BA%E3%81%97"
    }
  },
  {
    "id": "cul-norse-mjolnir",
    "category": "言葉と文化",
    "prompt": "北欧神話の雷神トールが持つ、投げると\n必ず手元に戻る伝説の槌（ハンマー）の名前は？",
    "choices": [
      "ミョルニル",
      "グングニル",
      "エクスカリバー",
      "トライデント"
    ],
    "answer": 0,
    "explanation": "ドワーフの兄弟によって鍛えられた戦槌ミョルニルは、巨人族を打ち倒すトールの象徴的武器で、どんな標的にも命中して必ず持ち主の手に戻ると伝えられます。",
    "hint": "「粉砕するもの」という意味を持つとされる、マ行で始まる武器名です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「トール」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%88%E3%83%BC%E3%83%AB#%E6%A6%82%E8%A6%81:~:text=%E6%AD%A6%E5%99%A8%E3%81%AF%E7%A8%B2%E5%A6%BB%E3%82%92%E8%B1%A1%E5%BE%B4%E3%81%99%E3%82%8B%E3%83%9F%E3%83%A7%E3%83%AB%E3%83%8B%E3%83%AB%E3%81%A8%E3%81%84%E3%82%8F%E3%82%8C%E3%82%8B%E6%9F%84%E3%81%AE%E7%9F%AD%E3%81%84%E6%A7%8C"
    }
  },
  {
    "id": "cul-hokusai-fugaku",
    "category": "言葉と文化",
    "prompt": "葛飾北斎の代表作で、『神奈川沖浪裏』や\n『凱風快晴』などが含まれる浮世絵の連作は？",
    "choices": [
      "名所江戸百景",
      "富嶽三十六景",
      "東海道五十三次",
      "木曽海道六十九次"
    ],
    "answer": 1,
    "explanation": "『富嶽三十六景』は関東各地から望む富士山の多彩な姿を描いた風景浮世絵で、当初の36図が評判を呼んだため10図が追加され、計46図が刊行されました。",
    "hint": "日本一の霊峰の別名と「36」という数字が題名に入っています。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「富嶽三十六景」",
      "url": "https://ja.wikipedia.org/wiki/%E5%AF%8C%E5%B6%BD%E4%B8%89%E5%8D%81%E5%85%AD%E6%99%AF#%E5%87%BA%E7%89%88%E9%A0%86:~:text=%E5%85%A810%E5%9B%B3%EF%BC%9A%E3%80%8C%E7%A5%9E%E5%A5%88%E5%B7%9D%E6%B2%96%E6%B5%AA%E8%A3%8F,%E6%9D%B1%E9%83%BD%E9%A7%BF%E5%8F%B0%E3%80%8D%E3%83%BB%E3%80%8C%E6%AD%A6%E5%B7%9E%E7%8E%89%E5%B7%9D%E3%80%8D"
    }
  },
  {
    "id": "cul-hiroshige-tokaido",
    "category": "言葉と文化",
    "prompt": "歌川広重が江戸・日本橋から京都・三条大橋の\n宿場町を描いた浮世絵の代表連作は？",
    "choices": [
      "東海道五十三次",
      "富嶽三十六景",
      "近江八景",
      "木曽海道六十九次"
    ],
    "answer": 0,
    "explanation": "天保年間に保永堂から刊行された『東海道五十三次』は、日本橋と京都および間の53の宿場の四季や人々の暮らしを叙情豊かに描き、広重を一躍人気絵師にしました。",
    "hint": "江戸と京都を結ぶ主要街道の名前と、間にある宿場の数がタイトルになっています。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「東海道五十三次」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9D%B1%E6%B5%B7%E9%81%93%E4%BA%94%E5%8D%81%E4%B8%89%E6%AC%A1#%E6%9D%B1%E6%B5%B7%E9%81%93%E4%BA%94%E5%8D%81%E4%B8%83%E6%AC%A1:~:text=%E6%9D%B1%E6%B5%B7%E9%81%93%E3%81%AE%E7%B5%82%E7%82%B9%EF%BC%88%E8%A5%BF%E3%81%AE%E8%B5%B7%E7%82%B9%EF%BC%89,%E6%9D%B1%E6%B5%B7%E9%81%93%E4%BA%94%E5%8D%81%E4%B8%89%E6%AC%A1%E3%80%8D%E3%81%A8%E3%81%AA%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "cul-sharaku-yakusha",
    "category": "言葉と文化",
    "prompt": "わずか約10か月間の短い活動期間で、大胆な\n表情の役者絵を多数残した謎多き浮世絵師は？",
    "choices": [
      "喜多川歌麿",
      "鈴木春信",
      "菱川師宣",
      "東洲斎写楽"
    ],
    "answer": 3,
    "explanation": "寛政6年（1794年）から翌年にかけて版元・蔦屋重三郎から約140点余りの作品を世に送り出し忽然と姿を消した東洲斎写楽は、誇張された大首絵で世界的に評価されています。",
    "hint": "『三代目大谷鬼次の奴江戸兵衛』を描き、正体を巡って多くの説がある絵師です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「東洲斎写楽」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9D%B1%E6%B4%B2%E6%96%8E%E5%86%99%E6%A5%BD#:~:text=%E5%AF%9B%E6%94%BF6%E5%B9%B4%EF%BC%881794%E5%B9%B4%EF%BC%89%E3%81%8B%E3%82%89%E5%AF%9B%E6%94%BF7%E5%B9%B4%EF%BC%881795%E5%B9%B4%EF%BC%89%E3%81%AB%E3%81%8B%E3%81%91%E3%81%A6"
    }
  },
  {
    "id": "cul-sotatsu-fujin",
    "category": "言葉と文化",
    "prompt": "江戸時代初期の画家・俵屋宗達が金箔地に\n2体の神を対にして描いた国宝の屏風絵は？",
    "choices": [
      "燕子花図屏風",
      "風神雷神図屏風",
      "松林図屏風",
      "紅白梅図屏風"
    ],
    "answer": 1,
    "explanation": "京都・建仁寺所蔵の俵屋宗達筆『風神雷神図屏風』は琳派の原点となる国宝で、のちに尾形光琳や酒井抱一もこの構図を受け継いで名作を描きました。",
    "hint": "右に風袋を抱えた神、左に太鼓を背負った神が向かい合う迫力満点の作品です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「風神雷神図」",
      "url": "https://ja.wikipedia.org/wiki/%E9%A2%A8%E7%A5%9E%E9%9B%B7%E7%A5%9E%E5%9B%B3#%E6%B1%9F%E6%88%B8%E6%99%82%E4%BB%A3:~:text=%E5%9B%BD%E5%AE%9D%E3%81%AE%E4%BF%B5%E5%B1%8B%E5%AE%97%E9%81%94%E7%AD%86%E3%81%AE%E5%B1%8F%E9%A2%A8%E3%81%A8%E3%81%AF%E5%88%A5%E3%81%AB"
    }
  },
  {
    "id": "cul-davinci-louvre",
    "category": "言葉と文化",
    "prompt": "レオナルド・ダ・ヴィンチの名画『モナ・リザ』を\n所蔵・展示している美術館はどこ？",
    "choices": [
      "ウフィッツィ美術館",
      "大英博物館",
      "ルーヴル美術館",
      "プラド美術館"
    ],
    "answer": 2,
    "explanation": "『モナ・リザ』は晩年のダ・ヴィンチがフランス王フランソワ1世に招かれた際に携えて移り、のちに王室コレクションからパリ中心部のルーヴル美術館の所蔵となりました。",
    "hint": "フランスのパリにあり、中庭のガラスのピラミッドでも知られる世界屈指の美術館です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「モナ・リザ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A2%E3%83%8A%E3%83%BB%E3%83%AA%E3%82%B6#:~:text=%E3%83%91%E3%83%AA%E3%81%AE%E3%83%AB%E3%83%BC%E3%83%B4%E3%83%AB%E7%BE%8E%E8%A1%93%E9%A4%A8%E3%81%8C%E5%B8%B8%E8%A8%AD%E5%B1%95%E7%A4%BA%E3%82%92%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "cul-davinci-milan",
    "category": "言葉と文化",
    "prompt": "レオナルド・ダ・ヴィンチが描いた壁画\n『最後の晩餐』が残るイタリアの都市はどこ？",
    "choices": [
      "ローマ",
      "フィレンツェ",
      "ミラノ",
      "ヴェネツィア"
    ],
    "answer": 2,
    "explanation": "『最後の晩餐』はイタリア北部ミラノのサンタ・マリア・デッレ・グラツィエ教会の食堂の壁に描かれた傑作で、教会とともにユネスコの世界遺産に登録されています。",
    "hint": "イタリア北部のロンバルディア州の州都で、ファッションの都としても有名です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「レオナルド・ダ・ヴィンチ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AC%E3%82%AA%E3%83%8A%E3%83%AB%E3%83%89%E3%83%BB%E3%83%80%E3%83%BB%E3%83%B4%E3%82%A3%E3%83%B3%E3%83%81#%E3%83%9F%E3%83%A9%E3%83%8E%E3%81%A7%E6%B4%BB%E5%8B%95_(1482%E5%B9%B4%EF%BD%9E):~:text=%E3%82%B5%E3%83%B3%E3%82%BF%E3%83%BB%E3%83%9E%E3%83%AA%E3%82%A2%E3%83%BB%E3%83%87%E3%83%83%E3%83%AC%E3%83%BB%E3%82%B0%E3%83%A9%E3%83%84%E3%82%A3%E3%82%A8,1495%E5%B9%B4%20%2D%201498%E5%B9%B4%EF%BC%89%E3%82%82"
    }
  },
  {
    "id": "cul-gogh-netherlands",
    "category": "言葉と文化",
    "prompt": "『ひまわり』や『星月夜』で知られる19世紀の\n画家フィンセント・ファン・ゴッホの出身国は？",
    "choices": [
      "オランダ",
      "フランス",
      "ベルギー",
      "ドイツ"
    ],
    "answer": 0,
    "explanation": "ゴッホは主に南フランスのアルルなどで多くの傑作を描きましたが、生まれはオランダ南部のズンデルトです。アムステルダムには世界最大のゴッホ美術館があります。",
    "hint": "首都アムステルダムに本人の名を冠した大規模な美術館があるヨーロッパの国です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「フィンセント・ファン・ゴッホ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%95%E3%82%A3%E3%83%B3%E3%82%BB%E3%83%B3%E3%83%88%E3%83%BB%E3%83%95%E3%82%A1%E3%83%B3%E3%83%BB%E3%82%B4%E3%83%83%E3%83%9B#%E3%83%8B%E3%83%A5%E3%83%BC%E3%83%8D%E3%83%B3%EF%BC%881883%E5%B9%B4%E6%9C%AB-1885%E5%B9%B4%EF%BC%89:~:text=%E3%83%AD%E3%82%A4%E3%82%B9%E3%83%80%E3%83%BC%E3%83%AB%E3%81%AA%E3%81%A9%E3%81%AE17%E4%B8%96%E7%B4%80%E3%82%AA%E3%83%A9%E3%83%B3%E3%83%80%EF%BC%88%E3%81%84%E3%82%8F%E3%82%86%E3%82%8B%E9%BB%84%E9%87%91%E6%99%82%E4%BB%A3%EF%BC%89%E3%81%AE%E5%A4%A7%E7%94%BB%E5%AE%B6%E3%81%AE%E7%B5%B5%E3%82%92%E8%A6%8B%E7%9B%B4%E3%81%97"
    }
  },
  {
    "id": "cul-monet-sunrise",
    "category": "言葉と文化",
    "prompt": "「印象派」という美術運動の名前の由来と\nなった、クロード・モネの油彩画はどれ？",
    "choices": [
      "睡蓮",
      "散歩、日傘をさす女性",
      "積みわら",
      "印象・日の出"
    ],
    "answer": 3,
    "explanation": "1874年の展覧会に出品されたモネの『印象・日の出』に対し、批評家が皮肉を込めて「印象派」と呼んだことがきっかけとなり、近代絵画を代表する流派名として定着しました。",
    "hint": "フランスのル・アーヴルの港の朝焼けを描き、流派名と同じ2文字が題名に含まれます。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「印象・日の出」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8D%B0%E8%B1%A1%E3%83%BB%E6%97%A5%E3%81%AE%E5%87%BA#%E6%9D%A5%E6%AD%B4:~:text=%E3%80%8E%E5%8D%B0%E8%B1%A1%E3%80%8F%E3%81%AF1874%E5%B9%B4%E3%81%AB%E9%96%8B%E3%81%8B%E3%82%8C%E3%81%9F%E6%9C%80%E5%88%9D%E3%81%AE%E5%8D%B0%E8%B1%A1%E6%B4%BE%E5%B1%95"
    }
  },
  {
    "id": "cul-picasso-guernica",
    "category": "言葉と文化",
    "prompt": "スペイン内戦の無差別爆撃への抗議として\nパブロ・ピカソが描いた反戦絵画の傑作は？",
    "choices": [
      "アヴィニョンの娘たち",
      "ゲルニカ",
      "泣く女",
      "青の時代"
    ],
    "answer": 1,
    "explanation": "1937年にスペイン北部バスク地方の町ゲルニカが爆撃された惨劇に衝撃を受けたピカソは、白・黒・灰色のモノトーンで戦争の悲惨さを訴える縦3.5m、横7.8mの大作を描きました。",
    "hint": "爆撃を受けたスペイン北部バスク地方の町の名前がそのまま題名になっています。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「パブロ・ピカソ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%83%96%E3%83%AD%E3%83%BB%E3%83%94%E3%82%AB%E3%82%BD#%E4%BA%BA%E7%89%A9%E3%81%A8%E6%80%9D%E6%83%B3:~:text=%E3%82%B9%E3%83%9A%E3%82%A4%E3%83%B3%E5%86%85%E6%88%A6%E4%B8%AD%E3%81%AE1937%E5%B9%B4"
    }
  },
  {
    "id": "cul-michelangelo-david",
    "category": "言葉と文化",
    "prompt": "フィレンツェのシンボルともいわれる大理石の\n彫刻『ダビデ像』を制作したルネサンスの巨匠は？",
    "choices": [
      "ドナテッロ",
      "ミケランジェロ",
      "ベルニーニ",
      "ラファエロ"
    ],
    "answer": 1,
    "explanation": "ミケランジェロ・ブオナローティが20代後半の1501〜1504年に彫り上げた『ダビデ像』は高さ5mを超える大理石彫刻で、システィーナ礼拝堂天井画と並ぶ代表作です。",
    "hint": "ダ・ヴィンチ、ラファエロとともにルネサンス三大巨匠に数えられる彫刻家・画家です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「ミケランジェロ・ブオナローティ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9F%E3%82%B1%E3%83%A9%E3%83%B3%E3%82%B8%E3%82%A7%E3%83%AD%E3%83%BB%E3%83%96%E3%82%AA%E3%83%8A%E3%83%AD%E3%83%BC%E3%83%86%E3%82%A3#%E3%82%B7%E3%82%B9%E3%83%86%E3%82%A3%E3%83%BC%E3%83%8A%E7%A4%BC%E6%8B%9D%E5%A0%82%E5%A4%A9%E4%BA%95%E7%94%BB:~:text=%E3%82%B7%E3%82%B9%E3%83%86%E3%82%A3%E3%83%BC%E3%83%8A%E7%A4%BC%E6%8B%9D%E5%A0%82%E5%A4%A9%E4%BA%95%E7%94%BB%E5%88%B6%E4%BD%9C%E3%81%AF%E5%A5%BD%E3%81%BE%E3%81%97%E3%81%84%E4%BB%95%E4%BA%8B%E3%81%A7%E3%81%AF%E3%81%AA%E3%81%8F"
    }
  },
  {
    "id": "cul-rodin-gates",
    "category": "言葉と文化",
    "prompt": "オーギュスト・ロダンの彫刻『考える人』は\nもともとどの大作の一部として構想された？",
    "choices": [
      "カレーの市民",
      "接吻",
      "地獄の門",
      "バルザック像"
    ],
    "answer": 2,
    "explanation": "『考える人』はダンテの『神曲』に着想を得た巨大な門扉彫刻『地獄の門』の中央上部に据える像として制作され、のちに単独のブロンズ像としても世界各地に鋳造されました。",
    "hint": "ダンテの『神曲』を題材にした巨大な門の彫刻で、東京・上野の国立西洋美術館前にもあります。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「オーギュスト・ロダン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%BC%E3%82%AE%E3%83%A5%E3%82%B9%E3%83%88%E3%83%BB%E3%83%AD%E3%83%80%E3%83%B3#:~:text=%E4%BB%A3%E8%A1%A8%E4%BD%9C%E3%81%AB%E3%80%8E%E5%9C%B0%E7%8D%84%E3%81%AE%E9%96%80%E3%80%8F%E3%80%81%E3%81%9D%E3%81%AE%E4%B8%80%E9%83%A8%E3%82%92%E6%8A%9C%E3%81%8D%E5%87%BA%E3%81%97%E3%81%9F%E3%80%8E%E8%80%83%E3%81%88%E3%82%8B%E4%BA%BA%E3%80%8F%E3%81%AA%E3%81%A9%E3%80%82"
    }
  },
  {
    "id": "cul-munch-scream",
    "category": "言葉と文化",
    "prompt": "橋の上で耳をふさいで叫ぶ人物を描いた\n表現主義の先駆的名画『叫び』の作者は誰？",
    "choices": [
      "エドヴァルド・ムンク",
      "グスタフ・クリムト",
      "ポール・ゴーギャン",
      "アンリ・マティス"
    ],
    "answer": 0,
    "explanation": "ノルウェーの画家エドヴァルド・ムンクが1893年ごろから複数バージョンを制作した『叫び』は、血のように赤い夕空の下で自然を貫く叫びを感じた体験をもとに描かれました。",
    "hint": "北欧ノルウェー出身で、不安や孤独など人間の内面を鮮烈に描いた画家です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「エドヴァルド・ムンク」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%83%89%E3%83%B4%E3%82%A1%E3%83%AB%E3%83%89%E3%83%BB%E3%83%A0%E3%83%B3%E3%82%AF#%E3%83%8E%E3%83%AB%E3%82%A6%E3%82%A7%E3%83%BC%E3%81%B8%E3%81%AE%E5%B8%B0%E9%82%84%E3%80%81%E8%AC%9B%E5%A0%82%E5%A3%81%E7%94%BB%EF%BC%881909%E5%B9%B45%E6%9C%88-1916%E5%B9%B4%EF%BC%89:~:text=%E3%82%AA%E3%83%83%E3%83%88%E3%83%BC%E3%83%BB%E3%83%9F%E3%83%A5%E3%83%A9%E3%83%BC%E3%81%A8%E3%81%84%E3%81%A3%E3%81%9F%E3%83%89%E3%82%A4%E3%83%84%E8%A1%A8%E7%8F%BE%E4%B8%BB%E7%BE%A9%E3%81%AE%E7%94%BB%E5%AE%B6%E3%81%9F%E3%81%A1%E3%81%AB%E5%A4%A7%E3%81%8D%E3%81%AA%E5%BD%B1%E9%9F%BF%E3%82%92%E5%8F%8A%E3%81%BC%E3%81%97%E3%81%A6%E3%81%84%E3%81%9F%E3%81%8C"
    }
  },
  {
    "id": "cul-vermeer-pearl",
    "category": "言葉と文化",
    "prompt": "『真珠の耳飾りの少女』や『牛乳を注ぐ女』で\n知られる17世紀オランダの画家は誰？",
    "choices": [
      "レンブラント",
      "ルーベンス",
      "ピーテル・ブリューゲル",
      "ヨハネス・フェルメール"
    ],
    "answer": 3,
    "explanation": "オランダのデルフトで活動したヨハネス・フェルメールは、窓から差し込む柔らかな光と高価なラピスラズリの青（フェルメール・ブルー）を巧みに用いた室内画で知られます。",
    "hint": "現存する作品が30数点ほどと少なく、鮮やかな青色が自らの名で呼ばれる画家です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「ヨハネス・フェルメール」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A8%E3%83%8F%E3%83%8D%E3%82%B9%E3%83%BB%E3%83%95%E3%82%A7%E3%83%AB%E3%83%A1%E3%83%BC%E3%83%AB#%E6%8A%80%E6%B3%95:~:text=%E5%B0%91%E5%A5%B3%E3%81%AE%E9%AB%AA%E3%82%84%E8%80%B3%E9%A3%BE%E3%82%8A%E3%81%8C%E7%AA%93%E3%81%8B%E3%82%89%E5%B7%AE%E3%81%97%E8%BE%BC%E3%82%80%E5%85%89%E3%82%92%E5%8F%8D%E5%B0%84%E3%81%97%E3%81%A6%E8%BC%9D%E3%81%8F%E3%81%A8%E3%81%93%E3%82%8D%E3%82%92%E6%98%8E%E3%82%8B%E3%81%84%E7%B5%B5%E5%85%B7%E3%81%AE%E7%82%B9%E3%81%A7%E8%A1%A8%E7%8F%BE%E3%81%97%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "cul-botticelli-venus",
    "category": "言葉と文化",
    "prompt": "大きな貝殻の上に立つ美の女神を描いた\nルネサンスの名画『ヴィーナスの誕生』の作者は？",
    "choices": [
      "ラファエロ",
      "ティツィアーノ",
      "ジョット",
      "サンドロ・ボッティチェッリ"
    ],
    "answer": 3,
    "explanation": "フィレンツェのメディチ家の庇護を受けたサンドロ・ボッティチェッリが1480年代に描いた『ヴィーナスの誕生』は、同じく代表作の『春（プリマヴェーラ）』とともにウフィッツィ美術館に所蔵されています。",
    "hint": "『春（プリマヴェーラ）』も手がけ、フィレンツェで活躍した初期ルネサンスの画家です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「ヴィーナスの誕生」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%B4%E3%82%A3%E3%83%BC%E3%83%8A%E3%82%B9%E3%81%AE%E8%AA%95%E7%94%9F#:~:text=%E3%83%AB%E3%83%8D%E3%83%83%E3%82%B5%E3%83%B3%E3%82%B9%E6%9C%9F%E3%81%AE%E3%82%A4%E3%82%BF%E3%83%AA%E3%82%A2%E3%81%AE%E7%94%BB%E5%AE%B6%E3%82%B5%E3%83%B3%E3%83%89%E3%83%AD%E3%83%BB%E3%83%9C%E3%83%83%E3%83%86%E3%82%A3%E3%83%81%E3%82%A7%E3%83%83%E3%83%AA%E3%81%AE%E4%BD%9C%E5%93%81%E3%81%A7"
    }
  },
  {
    "id": "cul-gaudi-sagrada",
    "category": "言葉と文化",
    "prompt": "スペイン・バルセロナの巨大聖堂\n「サグラダ・ファミリア」の設計で知られる建築家は？",
    "choices": [
      "ル・コルビュジエ",
      "アントニ・ガウディ",
      "フランク・ロイド・ライト",
      "丹下健三"
    ],
    "answer": 1,
    "explanation": "カタルーニャの建築家アントニ・ガウディは1883年に2代目建築家に就任して以降、生涯をサグラダ・ファミリアの設計・建築に捧げました。自然の曲線を生かした造形が特徴です。",
    "hint": "グエル公園やカサ・ミラなど、バルセロナに多数の世界遺産建築を残したスペイン人です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「サグラダ・ファミリア」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B5%E3%82%B0%E3%83%A9%E3%83%80%E3%83%BB%E3%83%95%E3%82%A1%E3%83%9F%E3%83%AA%E3%82%A2#%E6%AD%B4%E5%8F%B2%E3%81%A8%E5%B1%95%E6%9C%9B:~:text=%E3%81%9D%E3%81%AE%E5%BE%8C%E3%82%92%E5%BC%95%E3%81%8D%E7%B6%99%E3%81%84%E3%81%A72%E4%BB%A3%E7%9B%AE%E5%BB%BA%E7%AF%89%E5%AE%B6%E3%81%AB%E5%B0%B1%E4%BB%BB%E3%81%97%E3%81%9F%E3%81%AE%E3%81%8C"
    }
  },
  {
    "id": "cul-horyuji-wooden",
    "category": "言葉と文化",
    "prompt": "奈良県斑鳩町にあり、現存する世界最古の\n木造建築群として世界遺産に登録された寺院は？",
    "choices": [
      "東大寺",
      "唐招提寺",
      "法隆寺",
      "薬師寺"
    ],
    "answer": 2,
    "explanation": "聖徳太子ゆかりの法隆寺の西院伽藍（金堂や五重塔など）は飛鳥時代の建築様式を伝える世界最古級の木造建築群で、1993年に姫路城とともに日本初の世界文化遺産となりました。",
    "hint": "聖徳太子によって創建され、エンタシスと呼ばれる膨らみのある柱でも知られます。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「法隆寺」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B3%95%E9%9A%86%E5%AF%BA#:~:text=%E8%A5%BF%E9%99%A2%E4%BC%BD%E8%97%8D%E3%81%AF%E3%80%81%E7%8F%BE%E5%AD%98%E3%81%99%E3%82%8B%E4%B8%96%E7%95%8C%E6%9C%80%E5%8F%A4%E3%81%AE%E6%9C%A8%E9%80%A0%E5%BB%BA%E7%AF%89%E7%89%A9%E7%BE%A4%E3%81%A7%E3%81%82%E3%82%8B"
    }
  },
  {
    "id": "cul-kinkakuji-rokuonji",
    "category": "言葉と文化",
    "prompt": "室町幕府3代将軍・足利義満が建てた\n京都の「金閣寺」の正式な寺院名はどれ？",
    "choices": [
      "鹿苑寺",
      "慈照寺",
      "龍安寺",
      "天龍寺"
    ],
    "answer": 0,
    "explanation": "金閣寺の正式名称は「鹿苑寺（ろくおんじ）」で、義満の法名「鹿苑院」に由来します。金箔を貼った舎利殿「金閣」が特に有名なため通称で呼ばれています。",
    "hint": "足利義満の法名にちなみ、奈良公園でもおなじみの動物を表す漢字が頭につきます。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「鹿苑寺」",
      "url": "https://ja.wikipedia.org/wiki/%E9%B9%BF%E8%8B%91%E5%AF%BA#:~:text=%E5%AF%BA%E5%90%8D%E3%81%AF%E9%96%8B%E5%9F%BA%E3%81%AE%E5%AE%A4%E7%94%BA%E5%B9%95%E5%BA%9C%E7%AC%AC3%E4%BB%A3%E5%B0%86%E8%BB%8D%E8%B6%B3%E5%88%A9%E7%BE%A9%E6%BA%80%E3%81%AE%E6%B3%95%E5%8F%B7%E3%80%8C%E9%B9%BF%E8%8B%91%E9%99%A2%E6%AE%BF%E3%80%8D%E3%81%AB%E3%81%A1%E3%81%AA%E3%82%93%E3%81%A7%E3%81%A4%E3%81%91%E3%82%89%E3%82%8C%E3%81%9F"
    }
  },
  {
    "id": "cul-parthenon-athens",
    "category": "言葉と文化",
    "prompt": "アテネのアクロポリスの丘に建ち、守護女神\nアテナを祀る古代ギリシャ建築の傑作は？",
    "choices": [
      "パンテオン",
      "コロッセオ",
      "パルテノン神殿",
      "カルナック神殿"
    ],
    "answer": 2,
    "explanation": "紀元前5世紀にペリクレスの指導のもと建設されたパルテノン神殿は、ドリス式列柱の調和美を極めた古代ギリシャ建築の象徴で、ユネスコのロゴのモチーフにもなっています。",
    "hint": "ユネスコのロゴマークのモチーフにもなっているギリシャの有名な神殿です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「パルテノン神殿」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%83%AB%E3%83%86%E3%83%8E%E3%83%B3%E7%A5%9E%E6%AE%BF#:~:text=%E5%8F%A4%E4%BB%A3%E3%82%AE%E3%83%AA%E3%82%B7%E3%82%A2%E6%99%82%E4%BB%A3%E3%81%AB%E3%82%A2%E3%83%86%E3%83%8A%E3%82%A4%E3%81%AE%E3%82%A2%E3%82%AF%E3%83%AD%E3%83%9D%E3%83%AA%E3%82%B9%E3%81%AE%E4%B8%8A%E3%81%AB%E5%BB%BA%E8%A8%AD%E3%81%95%E3%82%8C%E3%81%9F"
    }
  },
  {
    "id": "cul-kabuki-okuni",
    "category": "言葉と文化",
    "prompt": "江戸時代初期に京都で「かぶき踊り」を始め、\n歌舞伎の創始者とされる女性芸能者は誰？",
    "choices": [
      "静御前",
      "出雲阿国",
      "小野お通",
      "春日局"
    ],
    "answer": 1,
    "explanation": "慶長8年（1603年）ごろに京都の四条河原などで斬新な男装の「かぶき踊り」を披露して大評判を呼んだ出雲阿国は、日本の伝統芸能・歌舞伎の祖とされています。",
    "hint": "現在の島根県東部の旧国名がついた名前で知られる安土桃山〜江戸初期の女性です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「出雲阿国」",
      "url": "https://ja.wikipedia.org/wiki/%E5%87%BA%E9%9B%B2%E9%98%BF%E5%9B%BD#:~:text=%E6%B1%9F%E6%88%B8%E6%99%82%E4%BB%A3%E5%89%8D%E6%9C%9F%E3%81%AE%E5%A5%B3%E6%80%A7%E8%8A%B8%E8%83%BD%E8%80%85%E3%80%82"
    }
  },
  {
    "id": "cul-kabuki-kumadori",
    "category": "言葉と文化",
    "prompt": "歌舞伎の荒事などで、顔の血管や筋肉を誇張し\n役柄の性格を表す独特の化粧法を何という？",
    "choices": [
      "隈取",
      "見得",
      "六方",
      "白塗り"
    ],
    "answer": 0,
    "explanation": "初代市川團十郎が始めたとされる「隈取」では、赤は正義や若さ・勇気、藍（青）は悪人や怨霊、茶は鬼や妖怪というように、色で登場人物の性格を視覚的に表します。",
    "hint": "顔に赤や藍色の太い筋を描き、その模様を布に写し取る「押し〇〇」も人気です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「隈取」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9A%88%E5%8F%96#%E9%9A%88%E5%8F%96%E3%81%AE%E6%84%8F%E5%91%B3:~:text=%E9%A1%94%E3%81%AE%E8%A1%80%E7%AE%A1%E3%82%84%E7%AD%8B%E8%82%89%E3%82%92%E8%AA%87%E5%BC%B5%E3%81%99%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AB%E6%8F%8F%E3%81%8B%E3%82%8C%E3%81%9F%E3%82%82%E3%81%AE%E3%81%A7"
    }
  },
  {
    "id": "cul-noh-zeami",
    "category": "言葉と文化",
    "prompt": "父・観阿弥とともに能を大成し、芸術論書\n『風姿花伝』を著した室町時代の能楽師は？",
    "choices": [
      "近松門左衛門",
      "竹本義太夫",
      "一休宗純",
      "世阿弥"
    ],
    "answer": 3,
    "explanation": "将軍・足利義満の庇護を受けた世阿弥は、幽玄の美を重視して能（猿楽）を高度な舞台芸術へ高め、『風姿花伝』などの能楽論を書き残しました。",
    "hint": "父の名「観阿弥」と同じく末尾に「阿弥」がつき、「秘すれば花」の言葉でも有名です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「世阿弥」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%96%E9%98%BF%E5%BC%A5#%E7%94%9F%E6%B6%AF:~:text=%E5%AE%A4%E7%94%BA%E5%B0%86%E8%BB%8D%E8%B6%B3%E5%88%A9%E7%BE%A9%E6%BA%80%E3%81%AE%E7%9B%AE%E3%81%AB%E3%81%A8%E3%81%BE%E3%81%A3%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "cul-bunraku-three",
    "category": "言葉と文化",
    "prompt": "日本の伝統芸能「人形浄瑠璃（文楽）」で、\n1体の人形を操る人形遣いの人数は原則何人？",
    "choices": [
      "3人",
      "1人",
      "2人",
      "4人"
    ],
    "answer": 0,
    "explanation": "文楽の「三人遣い」では、主遣いが頭と右手、左遣いが左手、足遣いが両足をそれぞれ担当し、息を合わせて人間さながらの繊細な感情表現を生み出します。",
    "hint": "頭と右手を担当する「主遣い」に加えて、左手担当と足担当が息を合わせます。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「文楽」",
      "url": "https://ja.wikipedia.org/wiki/%E6%96%87%E6%A5%BD#%E4%BA%BA%E5%BD%A2:~:text=%E5%8F%A4%E3%81%8F%E3%81%AF1%E3%81%A4%E3%81%AE%E4%BA%BA%E5%BD%A2%E3%82%921%E4%BA%BA%E3%81%AE%E4%BA%BA%E5%BD%A2%E9%81%A3%E3%81%84%E3%81%8C%E6%93%8D%E3%81%A3%E3%81%A6%E3%81%84%E3%81%9F%E3%81%8C"
    }
  },
  {
    "id": "cul-rakugo-tenugui",
    "category": "言葉と文化",
    "prompt": "落語家が高座で話芸の演出に用いる\n基本的な2つの小道具は、扇子ともう1つは何？",
    "choices": [
      "張り扇",
      "小鼓",
      "手ぬぐい",
      "風呂敷"
    ],
    "answer": 2,
    "explanation": "落語では扇子を箸やキセル・刀に見立て、もう1つの基本小道具である「手ぬぐい」を折りたたんで本や手紙、財布、焼き芋など多彩な物に見立てて演じます。",
    "hint": "長方形の綿の布で、たたんで手紙や財布、本などの見立てに使われます。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「落語」",
      "url": "https://ja.wikipedia.org/wiki/%E8%90%BD%E8%AA%9E#%E9%81%93%E5%85%B7:~:text=%E6%89%87%E5%AD%90%E3%81%A8%E6%89%8B%E3%81%AC%E3%81%90%E3%81%84%E3%81%AF%E3%80%81%E8%90%BD%E8%AA%9E%E3%81%AE%E8%A1%A8%E7%8F%BE%E4%B8%8A%E6%8A%BD%E8%B1%A1%E6%80%A7%E3%81%8C%E3%81%82%E3%82%89%E3%81%8B%E3%81%98%E3%82%81%E4%B8%8E%E3%81%88%E3%82%89%E3%82%8C%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "cul-chado-rikyu",
    "category": "言葉と文化",
    "prompt": "安土桃山時代に簡素な美「わび茶」を大成し、\n織田信長や豊臣秀吉にも仕えた茶人は？",
    "choices": [
      "古田織部",
      "小堀遠州",
      "村田珠光",
      "千利休"
    ],
    "answer": 3,
    "explanation": "堺の豪商出身の千利休は、質素な草庵の茶室や楽焼の茶碗を取り入れて「わび茶」を完成させ、表千家・裏千家・武者小路千家の三千家の祖となりました。",
    "hint": "表千家や裏千家など「三千家」の祖として知られる茶聖です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「千利休」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8D%83%E5%88%A9%E4%BC%91#:~:text=%E8%B1%8A%E8%87%A3%E7%A7%80%E5%90%89%E3%81%8C%E6%97%A7%E4%B8%BB%E3%83%BB%E7%B9%94%E7%94%B0%E4%BF%A1%E9%95%B7%E3%81%8B%E3%82%89%E7%B6%99%E6%89%BF%E3%81%97%E3%81%9F%E3%80%8C%E5%BE%A1%E8%8C%B6%E6%B9%AF%E5%BE%A1%E6%94%BF%E9%81%93%E3%80%8D%E3%81%AE%E4%B8%AD%E3%81%A7"
    }
  },
  {
    "id": "cul-ikebana-ikenobo",
    "category": "言葉と文化",
    "prompt": "日本最古の華道（いけばな）の流派とされ、\n京都の六角堂を拠点とする流派はどれ？",
    "choices": [
      "草月流",
      "池坊",
      "小原流",
      "未生流"
    ],
    "answer": 1,
    "explanation": "京都・六角堂（頂法寺）の境内の池のほとりに住坊があったことに由来する「池坊」は、室町時代にいけばなの様式を確立した華道の家元として現在まで受け継がれています。",
    "hint": "六角堂の境内にある水辺のそばの僧坊に由来する漢字2文字の流派名です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「池坊」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B1%A0%E5%9D%8A#:~:text=%E7%B4%AB%E9%9B%B2%E5%B1%B1%E9%A0%82%E6%B3%95%E5%AF%BA%EF%BC%88%E4%BA%AC%E9%83%BD%E5%B8%82%E4%B8%AD%E4%BA%AC%E5%8C%BA%E3%80%81%E9%80%9A%E7%A7%B0%E5%85%AD%E8%A7%92%E5%A0%82%EF%BC%89%E3%81%AE%E4%BD%8F%E8%81%B7%E3%81%8C%E5%AE%B6%E5%85%83%E3%82%92%E5%85%BC%E3%81%AD%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "cul-bunbo-shiho",
    "category": "言葉と文化",
    "prompt": "書道で欠かせない4つの道具「文房四宝」とは\n筆・墨・硯（すずり）とあと1つは何？",
    "choices": [
      "文鎮",
      "下敷き",
      "印鑑",
      "紙"
    ],
    "answer": 3,
    "explanation": "中国の文人たちが書斎で愛用した筆・墨・硯・紙の4つを「文房四宝」と呼びます。中でも優れた産地の品は工芸品としても高く評価されてきました。",
    "hint": "墨を含ませた筆で文字を書く対象そのものです。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「文房四宝」",
      "url": "https://ja.wikipedia.org/wiki/%E6%96%87%E6%88%BF%E5%9B%9B%E5%AE%9D#:~:text=%E4%B8%AD%E5%9B%BD%E6%96%87%E4%BA%BA%E3%81%AE%E6%96%87%E6%88%BF%E8%B6%A3%E5%91%B3%E3%81%AE%E3%81%B2%E3%81%A8%E3%81%A4%E3%81%A7,%E7%B4%99%EF%BC%88%E3%81%8B%E3%81%BF%EF%BC%89%E3%81%AE%E5%9B%9B%E3%81%A4%E3%82%92%E3%81%95%E3%81%99%E3%80%82"
    }
  },
  {
    "id": "cul-kimono-migimae",
    "category": "言葉と文化",
    "prompt": "日本の着物を着る際、生きている人が\n正しく合わせる襟の向きを何という？",
    "choices": [
      "右前",
      "左前",
      "上合わせ",
      "逆合わせ"
    ],
    "answer": 0,
    "explanation": "自分から見て右側の襟を先に体の内側へ入れ、左側の襟を上に重ねる着方を「右前」と呼びます。この場合の「前」は「先（手前）」の意味で、逆の「左前」は死装束の合わせ方です。",
    "hint": "自分から見て左側の襟が上に来ますが、体の近くに「先」に入れる側の方向で呼ばれます。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「和服」",
      "url": "https://ja.wikipedia.org/wiki/%E5%92%8C%E6%9C%8D#%E5%A5%88%E8%89%AF%E6%99%82%E4%BB%A3:~:text=%E3%81%93%E3%82%8C%E3%81%AF%E3%81%9D%E3%81%AE%E5%BD%93%E6%99%82%E6%89%8B%E6%9C%AC%E3%81%A8%E3%81%97%E3%81%A6%E3%81%84%E3%81%9F,%E3%81%A3%E3%81%9F%E3%82%82%E3%81%AE%E3%81%A8%E8%A8%80%E3%82%8F%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "cul-sumo-dohyo-size",
    "category": "言葉と文化",
    "prompt": "大相撲の土俵の勝負圏（円の内側）の直径は\n何尺（約4.55メートル）と定められている？",
    "choices": [
      "12尺",
      "15尺",
      "18尺",
      "20尺"
    ],
    "answer": 1,
    "explanation": "大相撲の土俵の直径は昭和6年（1931年）にそれまでの13尺から拡大され、現在の15尺（約4.55メートル）となりました。1尺は約30.3センチメートルです。",
    "hint": "1尺は約30.3センチなので、4.55メートルを30.3センチで割ると求められます。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「土俵」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9C%9F%E4%BF%B5#%E8%BF%91%E7%8F%BE%E4%BB%A3%E3%81%AE%E5%A4%89%E9%81%B7:~:text=%E4%BA%8C%E9%87%8D%E5%9C%9F%E4%BF%B5%E3%81%AE%E5%86%85%E5%86%86%E3%82%92%E3%81%AA%E3%81%8F%E3%81%97%E5%BE%844.55%E3%83%A1%E3%83%BC%E3%83%88%E3%83%AB%EF%BC%8815%E5%B0%BA%EF%BC%89%E3%81%AE%E4%B8%80%E9%87%8D%E5%9C%9F%E4%BF%B5%E3%81%AB%E5%A4%89%E6%9B%B4%E3%81%95%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "cul-sumo-ozeki",
    "category": "言葉と文化",
    "prompt": "大相撲の番付において、最高位である\n「横綱」のすぐ下に位置する階級はどれ？",
    "choices": [
      "関脇",
      "小結",
      "大関",
      "前頭"
    ],
    "answer": 2,
    "explanation": "大相撲の幕内の番付は上から横綱・大関・関脇・小結・前頭の順です。江戸時代には大関が事実上の最高位で、横綱は特別な免許を受けた大関の称号でした。",
    "hint": "かつては番付の最高位だった歴史を持ち、2場所連続で負け越すと陥落する「カド番」制度があります。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「大相撲」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%A7%E7%9B%B8%E6%92%B2#%E7%95%AA%E4%BB%98%E3%83%BB%E5%8B%9D%E6%95%97%E8%A8%98%E9%8C%B2%E7%AD%89%E3%81%AE%E7%8F%BE%E5%AD%98%E7%8A%B6%E6%B3%81%E3%83%BB%E3%83%87%E3%83%BC%E3%82%BF%E3%83%99%E3%83%BC%E3%82%B9%E7%99%BB%E9%8C%B2%E6%83%85%E5%A0%B1%E3%81%AA%E3%81%A9:~:text=%E6%B1%9F%E6%88%B8%E7%9B%B8%E6%92%B2%E3%81%AE%E7%95%AA%E4%BB%98%E3%81%AF%E3%80%811757%E5%B9%B4%EF%BC%88%E5%AE%9D%E6%9A%A67%E5%B9%B4%EF%BC%8910%E6%9C%88%E5%A0%B4%E6%89%80%E3%81%AE%E7%B8%A6%E4%B8%80%E6%9E%9A%E7%95%AA%E4%BB%98%E3%81%8B%E3%82%89%E7%8F%BE%E5%AD%98%E3%81%97%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "cul-shogi-40",
    "category": "言葉と文化",
    "prompt": "本将棋で対局開始時に盤上に並べられる駒の\n総数は、先手と後手を合わせて何枚？",
    "choices": [
      "32枚",
      "40枚",
      "36枚",
      "44枚"
    ],
    "answer": 1,
    "explanation": "本将棋では先手・後手がそれぞれ玉将1・飛車1・角行1・金将2・銀将2・桂馬2・香車2・歩兵9の計20枚を持ち、合わせて40枚の駒を9×9の盤に並べます。",
    "hint": "1人あたり歩が9枚、その他の駒が11枚の計20枚なので、2人分を合計します。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「将棋」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B0%86%E6%A3%8B#%E9%A7%92%E3%81%AE%E9%85%8D%E7%BD%AE%EF%BC%88%E9%A7%92%E4%B8%A6%E3%81%B9%EF%BC%89:~:text=%E5%B0%86%E6%A3%8B%E3%81%AE%E5%AF%BE%E5%B1%80%E3%81%AB%E3%81%8A%E3%81%84%E3%81%A6%E9%A7%92%E3%81%AF%E5%AF%BE%E5%B1%80%E8%80%85%E5%90%8420%E6%9E%9A%E3%81%9A%E3%81%A4%E3%81%AE%E8%A8%8840%E6%9E%9A%E3%82%92%E7%94%A8%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "cul-igo-black-first",
    "category": "言葉と文化",
    "prompt": "囲碁の互先（ハンデなし）の対局で、\n最初に石を打つ（先手）のはどちらの色？",
    "choices": [
      "白",
      "赤",
      "交互に決める",
      "黒"
    ],
    "answer": 3,
    "explanation": "囲碁ではチェスと異なり黒番が先手、白番が後手となります。先手が有利とされるため、現代の互先対局では白番にあらかじめ「コミ」と呼ばれる点数が加算されます。",
    "hint": "チェスとは反対の色が先手となり、後手には有利さを調整する「コミ」という点数が加算されます。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「囲碁」",
      "url": "https://ja.wikipedia.org/wiki/%E5%9B%B2%E7%A2%81#%E5%9B%B2%E7%A2%81%E3%81%AB%E7%94%B1%E6%9D%A5%E3%81%99%E3%82%8B%E6%85%A3%E7%94%A8%E8%A1%A8%E7%8F%BE:~:text=%E3%83%8F%E3%83%B3%E3%83%87%E4%BB%98%E3%81%A7%E5%AF%BE%E5%B1%80%E3%81%99%E3%82%8B%E3%80%8C%E7%BD%AE%E3%81%8D%E7%A2%81%E3%80%8D%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%81%AF"
    }
  },
  {
    "id": "cul-kyoto-gion",
    "category": "言葉と文化",
    "prompt": "京都の八坂神社の祭礼として毎年7月に行われ、\n豪華な山鉾巡行で知られる日本三大祭りの一つは？",
    "choices": [
      "葵祭",
      "時代祭",
      "祇園祭",
      "天神祭"
    ],
    "answer": 2,
    "explanation": "平安時代の869年に疫病退散を祈った御霊会を起源とする祇園祭は、1か月間にわたって行われ、豪華な装飾から「動く美術館」と呼ばれる山鉾巡行で広く知られます。",
    "hint": "京都の花街や八坂神社周辺を指す地名と同じ名前がついた夏の祭りです。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「祇園祭」",
      "url": "https://ja.wikipedia.org/wiki/%E7%A5%87%E5%9C%92%E7%A5%AD#%E9%B7%BA%E8%88%9E:~:text=%E5%AE%B5%E5%B1%B1%E3%81%AE7%E6%9C%8816%E6%97%A5%E3%81%A8%E5%B1%B1%E9%89%BE%E5%B7%A1%E8%A1%8C%E3%83%BB%E7%A5%9E%E5%B9%B8%E7%A5%AD%E3%81%AE7%E6%9C%8817%E6%97%A5"
    }
  },
  {
    "id": "cul-aomori-nebuta",
    "category": "言葉と文化",
    "prompt": "東北地方で毎年8月に開催され、巨大な武者人形の\n灯籠と「ラッセラー」の掛け声で知られる祭りは？",
    "choices": [
      "青森ねぶた祭",
      "秋田竿燈まつり",
      "仙台七夕まつり",
      "山形花笠まつり"
    ],
    "answer": 0,
    "explanation": "青森ねぶた祭は国の重要無形民俗文化財に指定されている夏祭りで、和紙と針金で作られた立体的な武者人形の灯籠の周囲を「ハネト」と呼ばれる踊り手が跳ねながら練り歩きます。",
    "hint": "本州最北端の県庁所在地で開かれ、「ハネト」と呼ばれる踊り手が参加します。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「ねぶた」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%AD%E3%81%B6%E3%81%9F#%E9%96%A2%E6%9D%B1%E5%9C%B0%E6%96%B9:~:text=%E6%9C%AC%E7%A8%BF%E3%81%A7%E3%81%AF%E6%AF%8E%E5%B9%B4%E9%96%8B%E5%82%AC%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%82%82%E3%81%AE%E3%81%AE%E3%81%BF%E3%82%92%E8%A8%98%E8%BC%89%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "cul-setsubun-origin",
    "category": "言葉と文化",
    "prompt": "現在は主に2月3日ごろに行われる「節分」とは、\nもともとどのような日を指す言葉？",
    "choices": [
      "1年で最も寒い日",
      "冬から春への立春当日",
      "季節を分ける日（立春などの前日）",
      "旧暦の大晦日"
    ],
    "answer": 2,
    "explanation": "「節分」は本来「季節を分ける」という意味で、立春・立夏・立秋・立冬の各前日の年4回ありました。のちに1年の始まりと重視された立春の前日だけを指すようになりました。",
    "hint": "漢字の「節」は季節、「分」は分けることを表し、もともとは年に4回ありました。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「節分」",
      "url": "https://ja.wikipedia.org/wiki/%E7%AF%80%E5%88%86#:~:text=%E5%90%84%E5%AD%A3%E7%AF%80%E3%81%AE%E5%A7%8B%E3%81%BE%E3%82%8A%E3%81%AE%E6%97%A5%EF%BC%88%E7%AB%8B%E6%98%A5%E3%83%BB%E7%AB%8B%E5%A4%8F%E3%83%BB%E7%AB%8B%E7%A7%8B%E3%83%BB%E7%AB%8B%E5%86%AC%EF%BC%89%E3%81%AE%E5%89%8D%E6%97%A5%E3%81%AE%E3%81%93%E3%81%A8"
    }
  },
  {
    "id": "cul-olympic-five-rings",
    "category": "言葉と文化",
    "prompt": "オリンピックのシンボルマーク「五輪」の\n結び合う5つの輪が象徴しているものは？",
    "choices": [
      "世界の五大陸",
      "5つの基本競技",
      "5つの平和原則",
      "古代ギリシャの5都市"
    ],
    "answer": 0,
    "explanation": "近代オリンピックの父クーベルタン男爵が考案した5つの輪は、アジア・ヨーロッパ・アフリカ・アメリカ・オセアニアの世界の五大陸の団結を象徴しています。",
    "hint": "アジアやヨーロッパ、アフリカなど地球上の大きな陸地のまとまりの数と一致します。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「オリンピックシンボル」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AA%E3%83%AA%E3%83%B3%E3%83%94%E3%83%83%E3%82%AF%E3%82%B7%E3%83%B3%E3%83%9C%E3%83%AB#%E3%82%AA%E3%83%AA%E3%83%B3%E3%83%94%E3%83%83%E3%82%AF%E3%83%BB%E3%83%AA%E3%83%B3%E3%82%B0:~:text=%E3%83%94%E3%82%A8%E3%83%BC%E3%83%AB%E3%83%BB%E3%83%89%E3%83%BB%E3%82%AF%E3%83%BC%E3%83%99%E3%83%AB%E3%82%BF%E3%83%B3,%E3%81%AE%E7%B4%8B%E7%AB%A0%E3%81%AB%E7%9D%80%E6%83%B3%E3%82%92%E5%BE%97%E3%81%A6%E8%A3%BD%E4%BD%9C%E3%81%97"
    }
  },
  {
    "id": "cul-calendar-july",
    "category": "言葉と文化",
    "prompt": "英語で7月を意味する「July」の\n名前の由来となった古代ローマの政治家・軍人は？",
    "choices": [
      "アウグストゥス",
      "ユリウス・カエサル",
      "マルクス・アントニウス",
      "スキピオ"
    ],
    "answer": 1,
    "explanation": "「July」は、太陽暦の一種である「ユリウス暦」を制定した古代ローマの政治家ユリウス・カエサル（英語名ジュリアス・シーザー）の誕生月にちなんで名付けられました。",
    "hint": "「賽は投げられた」の言葉や、太陽暦の改暦でも知られる古代ローマの英雄です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「7月」",
      "url": "https://ja.wikipedia.org/wiki/7%E6%9C%88#:~:text=%E3%83%A6%E3%83%AA%E3%82%A6%E3%82%B9%E6%9A%A6%E3%82%92%E5%89%B5%E3%81%A3%E3%81%9F%E5%85%B1%E5%92%8C%E6%94%BF%E3%83%AD%E3%83%BC%E3%83%9E%E6%9C%AB%E6%9C%9F%E3%81%AE%E6%94%BF%E6%B2%BB%E5%AE%B6%E3%80%81%E3%83%A6%E3%83%AA%E3%82%A6%E3%82%B9%E3%83%BB%E3%82%AB%E3%82%A8%E3%82%B5%E3%83%AB"
    }
  },
  {
    "id": "cul-calendar-august",
    "category": "言葉と文化",
    "prompt": "英語で8月を意味する「August」の\n名前の由来となった初代ローマ皇帝は誰？",
    "choices": [
      "ネロ",
      "トラヤヌス",
      "コンスタンティヌス",
      "アウグストゥス"
    ],
    "answer": 3,
    "explanation": "「August」は、ローマ帝国の初代皇帝となったアウグストゥス（オクタウィアヌス）の功績を称え、紀元前8年にそれまでの「セクスティリス（第6の月）」から改称されたものです。",
    "hint": "カエサルの養子オクタウィアヌスが元老院から贈られた「尊厳なる者」という称号です。",
    "art": "book",
    "reference": {
      "title": "Wikipedia「8月」",
      "url": "https://ja.wikipedia.org/wiki/8%E6%9C%88#:~:text=%E3%83%AD%E3%83%BC%E3%83%9E%E7%9A%87%E5%B8%9D%E3%82%A2%E3%82%A6%E3%82%B0%E3%82%B9%E3%83%88%E3%82%A5%E3%82%B9%E3%81%AB%E7%94%B1%E6%9D%A5%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-adult-bones",
    "category": "からだ",
    "prompt": "成人の骨格を構成する骨の数は、\nおおよそいくつある？",
    "choices": [
      "約106個",
      "約206個",
      "約306個",
      "約406個"
    ],
    "answer": 1,
    "explanation": "成人の骨は通常約206個です。乳児期には約300個もの骨がありますが、成長にともないいくつかが癒合して数が減ります。",
    "hint": "生まれたばかりの赤ちゃんは約300個ですが、成長すると100個近く減ります。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「骨」",
      "url": "https://ja.wikipedia.org/wiki/%E9%AA%A8#%E6%A6%82%E8%A6%81:~:text=%E5%80%8B%E4%BD%93%E3%81%AE%E6%88%90%E9%95%B7%E3%81%AB%E4%BC%B4%E3%81%A3%E3%81%A6%E5%90%88%E4%BD%93%E3%81%99%E3%82%8B%E9%AA%A8%E3%82%82%E8%A6%8B%E3%82%89%E3%82%8C"
    }
  },
  {
    "id": "bdy-femur-longest",
    "category": "からだ",
    "prompt": "人体の中で最も長く、\n体重を支える太い骨はどれ？",
    "choices": [
      "上腕骨",
      "脛骨",
      "大腿骨",
      "鎖骨"
    ],
    "answer": 2,
    "explanation": "太ももにある大腿骨は人体で最も長く強固な骨で、長さは身長のおおよそ4分の1ほどにもなります。",
    "hint": "下半身の付け根から膝までをまっすぐ支えている骨です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「大腿骨」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%A7%E8%85%BF%E9%AA%A8#%E3%83%92%E3%83%88%E3%81%AE%E5%A4%A7%E8%85%BF%E9%AA%A8:~:text=%E5%A4%A7%E8%85%BF%E9%AA%A8%E3%81%AF%E4%BA%BA%E4%BD%93%E3%81%AB%E3%81%8A%E3%81%84%E3%81%A6%E3%82%82%E6%9C%80%E9%95%B7%E3%81%AE%E9%AA%A8%E3%81%A8%E3%81%84%E3%82%8F%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "bdy-stapes-smallest",
    "category": "からだ",
    "prompt": "人体の中で最も小さい骨で、\n耳の奥の中耳にあるのはどれ？",
    "choices": [
      "アブミ骨",
      "ツチ骨",
      "キヌタ骨",
      "尾骨"
    ],
    "answer": 0,
    "explanation": "中耳にある3つの耳小骨のうち、アブミ骨は長さ約3ミリメートルほどの人体最小の骨で、音の振動を内耳へ伝えます。",
    "hint": "馬に乗るときに足をかける馬具の形に似ていることが名前の由来です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「鐙骨」",
      "url": "https://ja.wikipedia.org/wiki/%E9%90%99%E9%AA%A8#%E8%87%A8%E5%BA%8A%E7%9A%84%E9%96%A2%E9%80%A3:~:text=2%E3%81%A4%E3%81%AE%E4%B8%80%E8%88%AC%E7%9A%84%E3%81%AA%E6%B2%BB%E7%99%82%E6%B3%95%E3%81%AF%E3%80%81%E3%82%A2%E3%83%96%E3%83%9F%E9%AA%A8%E5%88%87%E9%99%A4%E8%A1%93"
    }
  },
  {
    "id": "bdy-tooth-enamel",
    "category": "からだ",
    "prompt": "人体の中で最も硬いとされる組織は、\n次のうちどれ？",
    "choices": [
      "頭蓋骨の骨質",
      "歯の象牙質",
      "爪のケラチン",
      "歯のエナメル質"
    ],
    "answer": 3,
    "explanation": "歯の表面を覆うエナメル質は約96%が無機質でできており、骨よりも硬く人体で最も硬い組織として知られます。",
    "hint": "歯の一番外側をコーティングして噛む力から守っている層です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「エナメル質」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%83%8A%E3%83%A1%E3%83%AB%E8%B3%AA#%E7%A0%B4%E5%A3%8A:~:text=%E3%82%A8%E3%83%8A%E3%83%A1%E3%83%AB%E8%B3%AA%E3%81%AF%E7%84%A1%E6%A9%9F%E8%B3%AA%E3%81%8C%E5%A4%9A%E3%81%8F%E3%80%81%E4%BA%BA%E4%BD%93%E3%81%A7%E6%9C%80%E3%82%82%E7%A1%AC%E3%81%84%E7%B5%84%E7%B9%94%E3%81%A7%E3%81%82%E3%82%8B%E3%81%8C%E3%80%81%E3%81%84%E3%81%8F%E3%81%A4%E3%81%8B%E3%81%AE%E7%90%86%E7%94%B1%E3%81%A7%E5%A4%B1%E3%82%8F%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-tendon-muscle-bone",
    "category": "からだ",
    "prompt": "筋肉と骨をつなぎ、\n筋力を骨へ伝える丈夫な結合組織はどれ？",
    "choices": [
      "靭帯",
      "腱",
      "軟骨",
      "滑膜"
    ],
    "answer": 1,
    "explanation": "腱はコラーゲン線維が密に束ねられた結合組織で、骨格筋の端と骨を強固に結びつけて関節の動きを生み出します。",
    "hint": "かかとの上にある「アキレス◯」という名称にも使われている漢字1文字です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「腱」",
      "url": "https://ja.wikipedia.org/wiki/%E8%85%B1#:~:text=%E8%A7%A3%E5%89%96%E5%AD%A6%E3%81%AB%E3%81%8A%E3%81%84%E3%81%A6%E9%AA%A8%E6%A0%BC%E7%AD%8B%E3%81%8C%E9%AA%A8%E3%81%AB%E4%BB%98%E7%9D%80%E3%81%99%E3%82%8B%E9%83%A8%E5%88%86%E3%81%AE%E7%AD%8B%E8%82%89%E4%B8%BB%E4%BD%93%E9%83%A8%E5%AF%84%E3%82%8A%E3%81%AB%E3%81%82%E3%82%8B%E7%B5%90%E5%90%88%E7%B5%84%E7%B9%94%E3%81%AE%E3%81%B2%E3%81%A8%E3%81%A4%E3%80%82"
    }
  },
  {
    "id": "bdy-ligament-bone-bone",
    "category": "からだ",
    "prompt": "骨と骨とをつなぎ、\n関節を安定させる結合組織はどれ？",
    "choices": [
      "靭帯",
      "腱",
      "筋膜",
      "骨膜"
    ],
    "answer": 0,
    "explanation": "靭帯は骨同士を結びつける強い線維の束で、関節が本来の可動域を超えてずれたり外れたりするのを防いでいます。",
    "hint": "膝や足首を強くひねったときに「損傷」や「断裂」が起きやすい組織です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「靭帯」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9D%AD%E5%B8%AF#:~:text=%E9%AA%A8%E5%90%8C%E5%A3%AB%E3%82%92%E7%B9%8B%E3%81%90%E5%BC%B7%E9%9D%AD%E3%81%AA%E7%B5%90%E5%90%88%E7%B5%84%E7%B9%94%E3%81%AE%E7%9F%AD%E3%81%84%E6%9D%9F%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-achilles-tendon",
    "category": "からだ",
    "prompt": "ふくらはぎの筋肉とかかとの骨をつなぐ、\n人体で最も太く強い腱はどれ？",
    "choices": [
      "膝蓋腱",
      "上腕二頭筋腱",
      "アキレス腱",
      "大腿四頭筋腱"
    ],
    "answer": 2,
    "explanation": "アキレス腱は下腿三頭筋とかかとの骨をつなぐ人体最大の腱で、歩行や跳躍時の大きな負荷を支えています。",
    "hint": "ギリシャ神話の英雄の唯一の弱点に由来する名前がついています。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「アキレス腱」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%AD%E3%83%AC%E3%82%B9%E8%85%B1#%E6%A6%82%E8%A6%81:~:text=%E3%83%92%E3%83%88%E3%81%AE%E3%82%A2%E3%82%AD%E3%83%AC%E3%82%B9%E8%85%B1%E3%81%AF%E4%B8%8B%E8%85%BF%E4%B8%89%E9%A0%AD%E7%AD%8B%E3%81%8C%E8%B8%B5%E9%AA%A8%E3%81%AB%E4%BB%98%E7%9D%80%E3%81%97%E3%81%9F%E9%83%A8%E5%88%86%E3%81%A7"
    }
  },
  {
    "id": "bdy-cervical-vertebrae",
    "category": "からだ",
    "prompt": "ヒトの首の骨（頸椎）は、\n通常いくつ並んでいる？",
    "choices": [
      "5個",
      "7個",
      "10個",
      "12個"
    ],
    "answer": 1,
    "explanation": "ヒトの頸椎は7個です。実は首の長いキリンを含むほとんどの哺乳類も、ヒトと同じ7個の頸椎をもっています。",
    "hint": "首が極端に長いキリンと同じ数であり、1週間と同じ数字です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「頸椎」",
      "url": "https://ja.wikipedia.org/wiki/%E9%A0%B8%E6%A4%8E#%E6%9C%89%E7%BE%8A%E8%86%9C%E9%A1%9E%E3%81%AE%E9%A0%B8%E6%A4%8E:~:text=%E5%A4%A7%E5%A4%9A%E6%95%B0%E3%81%AE%E5%93%BA%E4%B9%B3%E9%A1%9E%E3%81%AE%E9%A0%B8%E6%A4%8E%E3%81%AF7%E3%81%A4%E3%81%AE%E9%AA%A8%E3%81%A7%E6%A7%8B%E6%88%90%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "bdy-rib-pairs",
    "category": "からだ",
    "prompt": "心臓や肺を守るヒトの肋骨は、\n左右合わせて通常何本ある？",
    "choices": [
      "12本",
      "18本",
      "24本",
      "30本"
    ],
    "answer": 2,
    "explanation": "ヒトの肋骨は左右12対、合計24本あります。胸骨や胸椎とともに胸郭を作り、内臓を外部の衝撃から保護しています。",
    "hint": "片側だけで1年の月数と同じ本数があり、左右両方でその2倍になります。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「肋骨」",
      "url": "https://ja.wikipedia.org/wiki/%E8%82%8B%E9%AA%A8#:~:text=%E8%82%8B%E9%AA%A8%EF%BC%88%E3%82%8D%E3%81%A3%E3%81%93%E3%81%A4%EF%BC%89%E3%81%AF%E3%80%81%E8%83%B8%E9%83%A8%E5%86%85%E8%87%93%E3%82%92%E8%A6%86%E3%81%86%E9%AA%A8%E3%81%A7%E3%81%82%E3%82%8A%E3%80%81%E8%84%8A%E6%A4%8E%E3%83%BB%E8%83%B8%E9%AA%A8%E3%81%A8%E3%81%A8%E3%82%82%E3%81%AB%E8%83%B8%E9%83%AD%E3%82%92%E5%BD%A2%E6%88%90%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "bdy-bone-marrow",
    "category": "からだ",
    "prompt": "成人において赤血球や白血球などの\n血液細胞が主に作られる場所はどこ？",
    "choices": [
      "脾臓",
      "肝臓",
      "リンパ節",
      "骨髄"
    ],
    "answer": 3,
    "explanation": "成人の造血は主に骨の中心部にある赤色骨髄で行われ、造血幹細胞から赤血球・白血球・血小板が日々生み出されます。",
    "hint": "骨の内部の空洞を満たしているスポンジ状の組織です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「骨髄」",
      "url": "https://ja.wikipedia.org/wiki/%E9%AA%A8%E9%AB%84#%E9%80%A0%E8%A1%80%E5%99%A8%E5%AE%98%E3%81%A8%E3%81%97%E3%81%A6:~:text=%E3%81%AB%E5%88%86%E5%8C%96%E3%81%A7%E3%81%8D%E3%82%8B%E9%80%A0%E8%A1%80%E5%B9%B9%E7%B4%B0%E8%83%9E%E3%81%8C%E5%AD%98%E5%9C%A8%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-cardiac-muscle",
    "category": "からだ",
    "prompt": "意思で動かせない不随意筋でありながら、\n横縞（横紋）をもつ筋肉はどれ？",
    "choices": [
      "心筋",
      "骨格筋",
      "平滑筋",
      "表情筋"
    ],
    "answer": 0,
    "explanation": "心臓の壁を作る心筋は、骨格筋と同じ横紋構造をもちながら自律神経などで制御され、生涯休まず拍動し続けます。",
    "hint": "全身に血液を送り出す臓器だけを構成している特別な筋肉です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「心筋」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BF%83%E7%AD%8B#:~:text=%E9%AA%A8%E6%A0%BC%E7%AD%8B%E3%81%A8%E5%90%8C%E3%81%98%E6%A8%AA%E7%B4%8B%E7%AD%8B%E3%81%A7%E3%81%82%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "bdy-smooth-muscle",
    "category": "からだ",
    "prompt": "胃や腸、血管の壁などを構成し、\n横紋をもたない不随意筋はどれ？",
    "choices": [
      "骨格筋",
      "心筋",
      "横紋筋",
      "平滑筋"
    ],
    "answer": 3,
    "explanation": "平滑筋は横紋が見られない滑らかな構造の不随意筋で、消化管のぜん動運動や血管の収縮・拡張などを担っています。",
    "hint": "顕微鏡で見たときに縞模様がなく、なめらかに見えることから名付けられました。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「平滑筋」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B9%B3%E6%BB%91%E7%AD%8B#:~:text=%E4%B8%8D%E9%9A%8F%E6%84%8F%E7%AD%8B%E3%81%A7%E3%80%813%E6%AC%A1%E5%85%83%E7%9A%84%E5%8F%8E%E7%B8%AE%E3%82%92%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-diaphragm-breathing",
    "category": "からだ",
    "prompt": "胸部と腹部を隔てており、\n呼吸運動に大きく関わるドーム状の筋肉はどれ？",
    "choices": [
      "大胸筋",
      "横隔膜",
      "腹直筋",
      "僧帽筋"
    ],
    "answer": 1,
    "explanation": "横隔膜が収縮して下に下がると胸腔が広がり肺に空気が入ります。この筋肉がけいれんするとしゃっくりが起こります。",
    "hint": "「膜」と名がつきますが筋肉でできており、しゃっくりの原因にもなります。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「横隔膜」",
      "url": "https://ja.wikipedia.org/wiki/%E6%A8%AA%E9%9A%94%E8%86%9C#:~:text=%E8%82%BA%E5%91%BC%E5%90%B8%E3%81%AB%E9%96%A2%E3%82%8F%E3%82%8B%E7%AD%8B%E8%82%89%E3%81%AE1%E3%81%A4%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-permanent-teeth",
    "category": "からだ",
    "prompt": "親知らず4本を含めた場合、\nヒトの永久歯は通常合計で何本ある？",
    "choices": [
      "20本",
      "24本",
      "28本",
      "32本"
    ],
    "answer": 3,
    "explanation": "ヒトの永久歯は上下左右に7本ずつ計28本あり、さらに奥の親知らず（第三大臼歯）4本を含めると合計32本になります。",
    "hint": "乳歯は20本、親知らずを除いた永久歯は28本です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「歯」",
      "url": "https://ja.wikipedia.org/wiki/%E6%AD%AF#:~:text=%E9%80%9A%E5%B8%B8%E3%80%81%E4%B9%B3%E6%AD%AF%E3%81%AF20%E6%9C%AC%E3%80%81%E6%B0%B8%E4%B9%85%E6%AD%AF%E3%81%AF%E8%A6%AA%E7%9F%A5%E3%82%89%E3%81%9A%E3%82%92%E5%90%AB%E3%82%81%E3%81%A6%E6%9C%80%E5%A4%A732%E6%9C%AC%E5%AD%98%E5%9C%A8%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-heart-chambers",
    "category": "からだ",
    "prompt": "ヒトの心臓の内部は、\nいくつの部屋に分かれている？",
    "choices": [
      "4つ",
      "2つ",
      "3つ",
      "6つ"
    ],
    "answer": 0,
    "explanation": "ヒトを含む哺乳類の心臓は右心房・右心室・左心房・左心室の4つの部屋に分かれ、動脈血と静脈血が混ざらない仕組みです。",
    "hint": "左右それぞれに「心房」と「心室」が1つずつあります。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「心臓」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BF%83%E8%87%93#%E6%A6%82%E8%A6%81:~:text=%E5%93%BA%E4%B9%B3%E9%A1%9E%E3%80%81%E9%B3%A5%E9%A1%9E%E3%81%A7%E3%81%AF%E3%80%81%E5%BF%83%E8%87%93%E3%81%AF4%E3%81%A4%E3%81%AE%E9%83%A8%E5%B1%8B%EF%BC%88%E5%BF%83%E8%85%94%EF%BC%89%E3%81%AB%E5%88%86%E3%81%8B%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-left-ventricle",
    "category": "からだ",
    "prompt": "心臓の4つの部屋のうち、\n筋肉の壁が最も厚いのはどれ？",
    "choices": [
      "右心房",
      "右心室",
      "左心室",
      "左心房"
    ],
    "answer": 2,
    "explanation": "左心室は高い圧力をかけて全身のすみずみへ血液を送り出す必要があるため、右心室の約3倍もの厚い心筋層をもっています。",
    "hint": "肺ではなく、全身に向けて力強く血液を押し出す部屋です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ヒトの心臓」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%92%E3%83%88%E3%81%AE%E5%BF%83%E8%87%93#%E5%B7%A6%E5%BF%83:~:text=%E5%B7%A6%E5%BF%83%E5%AE%A4%E3%81%AF%E5%8F%B3%E5%BF%83%E5%AE%A4%E3%81%AB%E6%AF%94%E3%81%B9%E3%81%A6%E5%A3%81%E3%81%8C%E9%9D%9E%E5%B8%B8%E3%81%AB%E5%8E%9A%E3%81%84"
    }
  },
  {
    "id": "bdy-coronary-artery",
    "category": "からだ",
    "prompt": "心臓の筋肉そのものに酸素と栄養を\n届ける血管を何という？",
    "choices": [
      "肺動脈",
      "冠動脈",
      "頸動脈",
      "大静脈"
    ],
    "answer": 1,
    "explanation": "冠動脈は心臓の表面を王冠のように取り巻く血管で、ここが詰まると心筋に酸素が届かなくなり心筋梗塞を起こします。",
    "hint": "心臓の周りを「かんむり」のように取り囲んでいることから付いた名前です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「冠動脈」",
      "url": "https://ja.wikipedia.org/wiki/%E5%86%A0%E5%8B%95%E8%84%88#%E6%A6%82%E8%A6%81:~:text=%E5%BF%83%E8%87%93%E3%81%AE%E4%B8%8A%E3%81%AB%E5%86%A0%E3%81%AE%E3%82%88%E3%81%86%E3%81%AB%E4%B9%97%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B%E8%A1%80%E7%AE%A1%EF%BC%88%E5%8B%95%E8%84%88%EF%BC%89%E3%81%A7"
    }
  },
  {
    "id": "bdy-lung-lobes",
    "category": "からだ",
    "prompt": "ヒトの肺は、左右それぞれ\nいくつの「肺葉」に分かれている？",
    "choices": [
      "右が2つ、左が3つ",
      "左右とも2つ",
      "左右とも3つ",
      "右が3つ、左が2つ"
    ],
    "answer": 3,
    "explanation": "右肺は上・中・下の3葉、左肺は上・下の2葉に分かれています。左側に心臓がやや張り出しているため左肺のほうが小さめです。",
    "hint": "胸のやや左側に心臓が収まるスペースがあるため、左側のほうが少ないです。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「肺」",
      "url": "https://ja.wikipedia.org/wiki/%E8%82%BA#%E6%A7%8B%E9%80%A0:~:text=%E5%B7%A6%E8%82%BA%E3%81%AB%E4%B8%AD%E8%91%89%E3%81%8C%E3%81%AA%E3%81%84%E3%81%AE%E3%81%AF%E3%80%81%E5%B7%A6%E5%8F%B3%E3%81%AE%E8%82%BA%E3%82%92%E9%9A%94%E3%81%A6%E3%82%8B%E7%B8%A6%E9%9A%94%E3%81%AB%E3%81%82%E3%82%8B%E5%BF%83%E8%87%93%E3%81%8C%E4%BD%93%E5%B9%B9%E3%81%AE%E4%B8%AD%E5%BF%83%E3%82%88%E3%82%8A%E3%82%82%E5%B7%A6%E3%81%AB%E5%AF%84%E3%81%A3%E3%81%A6%E3%81%8A%E3%82%8A"
    }
  },
  {
    "id": "bdy-alveoli-gas",
    "category": "からだ",
    "prompt": "肺の気管支の末端にあり、\n酸素と二酸化炭素を交換する小さな袋はどれ？",
    "choices": [
      "肺胞",
      "絨毛",
      "糸球体",
      "扁桃"
    ],
    "answer": 0,
    "explanation": "肺胞は周囲を毛細血管に覆われたブドウの房状の袋で、成人では左右合わせて約3億個もの肺胞がガス交換を担います。",
    "hint": "「肺」の中にある無数の小さな「泡」のような袋を指す漢字2文字です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「肺胞」",
      "url": "https://ja.wikipedia.org/wiki/%E8%82%BA%E8%83%9E#%E8%A7%A3%E5%89%96:~:text=%E8%82%BA%E8%83%9E%E3%82%92%E5%8F%96%E3%82%8A%E5%9B%B2%E3%82%80%E6%AF%9B%E7%B4%B0%E8%A1%80%E7%AE%A1%E5%86%85%E7%9A%AE%E7%B4%B0%E8%83%9E%E3%81%A8%E5%9F%BA%E5%BA%95%E8%86%9C%E3%82%92%E4%BB%8B%E3%81%97%E3%81%A6%E8%A1%80%E6%B6%B2%E7%A9%BA%E6%B0%97%E9%96%A2%E9%96%80%E3%82%92%E5%BD%A2%E6%88%90%E3%81%97"
    }
  },
  {
    "id": "bdy-liver-largest-organ",
    "category": "からだ",
    "prompt": "ヒトの内臓の中で最も重く、\n代謝や解毒を担う最大の臓器はどれ？",
    "choices": [
      "胃",
      "腎臓",
      "肝臓",
      "膵臓"
    ],
    "answer": 2,
    "explanation": "肝臓は成人で重さ約1.2〜1.5キログラムに達する最大の内臓で、栄養素の代謝、有害物質の解毒、胆汁の生成などを行います。",
    "hint": "アルコールの分解を担うことでも知られ、「沈黙の臓器」と呼ばれます。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「肝臓」",
      "url": "https://ja.wikipedia.org/wiki/%E8%82%9D%E8%87%93#%E7%96%BE%E6%82%A3:~:text=%E4%BD%93%E5%A4%96%E3%81%8B%E3%82%89%E6%91%82%E5%8F%96%E3%81%95%E3%82%8C%E3%81%9F%E6%9C%89%E5%AE%B3%E7%89%A9%E8%B3%AA%E3%82%84%E8%96%AC%E7%89%A9%E3%81%AE%E5%88%86%E8%A7%A3%EF%BC%88%E4%BB%A3%E8%AC%9D%EF%BC%89%E3%81%8C%E9%81%85%E3%81%8F%E3%81%AA%E3%81%A3%E3%81%9F%E3%82%8A"
    }
  },
  {
    "id": "bdy-bile-production",
    "category": "からだ",
    "prompt": "脂肪の消化吸収を助ける「胆汁」を\n作り出している臓器はどれ？",
    "choices": [
      "胆嚢",
      "肝臓",
      "膵臓",
      "十二指腸"
    ],
    "answer": 1,
    "explanation": "胆汁は肝臓の細胞で作られ、胆嚢へ送られて一時的に蓄え・濃縮されたのち、食事の刺激で十二指腸へ分泌されます。",
    "hint": "「胆嚢」は蓄えて濃縮する場所であり、製造工場は別の大きな臓器です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「胆汁」",
      "url": "https://ja.wikipedia.org/wiki/%E8%83%86%E6%B1%81#%E8%83%86%E6%B1%81%E3%81%AE%E5%83%8D%E3%81%8D:~:text=%E3%83%93%E3%83%AA%E3%83%AB%E3%83%93%E3%83%B3%E3%81%AF%E8%82%9D%E8%87%93%E3%81%A7%E3%82%B0%E3%83%AB%E3%82%AF%E3%83%AD%E3%83%B3,%E8%83%86%E6%B1%81%E3%81%A8%E3%81%A8%E3%82%82%E3%81%AB%E5%88%86%E6%B3%8C%E3%81%95%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-stomach-acid",
    "category": "からだ",
    "prompt": "胃液に含まれ、食べ物の殺菌や\n消化酵素の働きを助ける強酸はどれ？",
    "choices": [
      "硫酸",
      "硝酸",
      "リン酸",
      "塩酸"
    ],
    "answer": 3,
    "explanation": "胃酸の主成分は塩酸で、pH1〜2という強い酸性を保ち、口から入った細菌を殺菌するとともにペプシンの働きを助けます。",
    "hint": "化学式HClで表され、理科の実験でもよく使われる強酸です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「胃酸」",
      "url": "https://ja.wikipedia.org/wiki/%E8%83%83%E9%85%B8#:~:text=%E5%A1%A9%E9%85%B8%E3%81%AF%E3%83%9A%E3%83%97%E3%82%B7%E3%83%8E%E3%83%BC%E3%82%B2%E3%83%B3%E3%82%92%E6%B4%BB%E6%80%A7%E5%8C%96%E3%81%97%E3%81%A6%E3%83%9A%E3%83%97%E3%82%B7%E3%83%B3%E3%81%A8%E3%81%84%E3%81%86%E9%85%B5%E7%B4%A0%E3%81%AB%E5%A4%89%E5%8C%96%E3%81%95%E3%81%9B"
    }
  },
  {
    "id": "bdy-pepsin-enzyme",
    "category": "からだ",
    "prompt": "胃液に含まれ、主にタンパク質を\n分解する働きをもつ消化酵素はどれ？",
    "choices": [
      "ペプシン",
      "アミラーゼ",
      "リパーゼ",
      "ラクターゼ"
    ],
    "answer": 0,
    "explanation": "ペプシンは胃の主細胞から前駆体のペプシノーゲンとして分泌され、胃酸によって活性化してタンパク質を分解します。",
    "hint": "強い酸性の胃の中でよく働く酵素で、某炭酸飲料の名前の由来にもなっています。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ペプシン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9A%E3%83%97%E3%82%B7%E3%83%B3#:~:text=%E3%83%9A%E3%83%97%E3%82%B7%E3%83%B3%20(pepsin,%E3%82%BF%E3%83%B3%E3%83%91%E3%82%AF%E8%B3%AA%E5%88%86%E8%A7%A3%E9%85%B5%E7%B4%A0%E3%81%AE%E4%B8%80%E3%81%A4%E3%80%82"
    }
  },
  {
    "id": "bdy-amylase-saliva",
    "category": "からだ",
    "prompt": "だ液に含まれ、ごはんなどのデンプンを\n分解する消化酵素はどれ？",
    "choices": [
      "ペプシン",
      "リパーゼ",
      "アミラーゼ",
      "トリプシン"
    ],
    "answer": 2,
    "explanation": "だ液や膵液に含まれるアミラーゼは、デンプンを麦芽糖などに分解します。ごはんをよく噛むと甘みを感じるのはこの働きです。",
    "hint": "白米を口の中で長く噛み続けると甘くなってくる原因の酵素です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「アミラーゼ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%9F%E3%83%A9%E3%83%BC%E3%82%BC#:~:text=%E3%81%AF%E3%82%B8%E3%82%A2%E3%82%B9%E3%82%BF%E3%83%BC%E3%82%BC%E3%81%A8%E3%82%82%E7%A7%B0%E3%81%95%E3%82%8C%E3%82%8B%E3%80%81%E8%86%B5%E6%B6%B2%E3%82%84%E5%94%BE%E6%B6%B2%E3%81%AB%E5%90%AB%E3%81%BE%E3%82%8C%E3%82%8B%E6%B6%88%E5%8C%96%E9%85%B5%E7%B4%A0%E3%80%82"
    }
  },
  {
    "id": "bdy-small-intestine-villi",
    "category": "からだ",
    "prompt": "小腸の内壁にびっしりと並び、\n栄養素を効率よく吸収する突起はどれ？",
    "choices": [
      "肺胞",
      "絨毛",
      "味蕾",
      "糸球体"
    ],
    "answer": 1,
    "explanation": "小腸の粘膜ひだの表面には無数の絨毛があり、その表面積を大きく広げることで消化された栄養素を効率的に吸収します。",
    "hint": "じゅうたんの毛足のように細かな突起が並んでいる様子を表す言葉です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「絨毛」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B5%A8%E6%AF%9B#:~:text=%E8%85%B8%E7%AE%A1%E7%B2%98%E8%86%9C%E3%81%AE%E7%B5%A8%E6%AF%9B%EF%BC%9A%E8%85%B8%E7%B5%A8%E6%AF%9B"
    }
  },
  {
    "id": "bdy-duodenum-name",
    "category": "からだ",
    "prompt": "胃の出口から続く小腸の最初の部分を、\n指を並べた幅に由来して何という？",
    "choices": [
      "空腸",
      "回腸",
      "盲腸",
      "十二指腸"
    ],
    "answer": 3,
    "explanation": "十二指腸は胃のすぐ下に続く約25〜30センチメートルの管で、指を12本並べた長さに相当することが名前の由来です。",
    "hint": "長さが指を「12」本並べたくらいであることから名付けられました。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「十二指腸」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8D%81%E4%BA%8C%E6%8C%87%E8%85%B8#:~:text=%E8%83%83%E3%81%A8%E5%B0%8F%E8%85%B8%E3%82%92%E3%81%A4%E3%81%AA%E3%81%90%E6%B6%88%E5%8C%96%E7%AE%A1%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-large-intestine-water",
    "category": "からだ",
    "prompt": "消化管のうち、食べかすから水分を吸収して\n便を作る役割を主に担うのはどれ？",
    "choices": [
      "大腸",
      "食道",
      "十二指腸",
      "胆嚢"
    ],
    "answer": 0,
    "explanation": "大腸は小腸で栄養素が吸収されたあとの内容物から水分や電解質を吸収し、腸内細菌の働きも経て便を形成・排出します。",
    "hint": "小腸の先に続く太い管で、盲腸・結腸・直腸から成り立っています。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「大腸」",
      "url": "https://ja.wikipedia.org/wiki/%E5%A4%A7%E8%85%B8#:~:text=%E3%81%8A%E3%82%88%E3%81%B3%E4%B8%80%E9%83%A8%E3%81%AE%E6%A0%84%E9%A4%8A%E7%B4%A0%E3%81%AE%E5%90%B8%E5%8F%8E%E3%81%A8%E6%B0%B4%E5%88%86%E3%81%AE%E5%90%B8%E5%8F%8E%E3%81%8C%E8%A1%8C%E3%82%8F%E3%82%8C%E3%82%8B%E9%83%A8%E4%BD%8D%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-pancreas-insulin",
    "category": "からだ",
    "prompt": "血糖値を下げるホルモン「インスリン」を\n分泌している臓器はどれ？",
    "choices": [
      "肝臓",
      "腎臓",
      "膵臓",
      "副腎"
    ],
    "answer": 2,
    "explanation": "膵臓のランゲルハンス島にあるβ細胞からインスリンが分泌され、血液中のブドウ糖を細胞に取り込ませて血糖値を下げます。",
    "hint": "胃の後ろ側に横たわり、消化液の分泌と血糖調節の両方を担う臓器です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「インスリン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%AA%E3%83%B3#:~:text=%E8%86%B5%E8%87%93%E3%81%AE%CE%B2%E7%B4%B0%E8%83%9E%E6%95%B0%E3%81%AE%E6%B8%9B%E5%B0%91%E3%80%81%CE%B2%E7%B4%B0%E8%83%9E%E3%81%AE%E3%83%9B%E3%83%AB%E3%83%A2%E3%83%B3%E5%88%86%E6%B3%8C%E6%A9%9F%E8%83%BD%E3%81%AE%E4%BD%8E%E4%B8%8B"
    }
  },
  {
    "id": "bdy-glucagon-hormone",
    "category": "からだ",
    "prompt": "膵臓から分泌され、インスリンとは逆に\n血糖値を上げる働きをもつホルモンはどれ？",
    "choices": [
      "メラトニン",
      "グルカゴン",
      "オキシトシン",
      "カルシトニン"
    ],
    "answer": 1,
    "explanation": "グルカゴンは膵臓のランゲルハンス島のα細胞から分泌され、肝臓に蓄えられたグリコーゲンの分解を促して血糖値を上げます。",
    "hint": "ブドウ糖を意味する「グルコース」と語源が似ている名前です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「グルカゴン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%83%AB%E3%82%AB%E3%82%B4%E3%83%B3#:~:text=%E8%82%9D%E7%B4%B0%E8%83%9E%E3%81%AB%E5%83%8D%E3%81%8D%E3%81%8B%E3%81%91%E3%82%8B%E3%81%93%E3%81%A8%E3%81%A7%E3%82%B0%E3%83%AA%E3%82%B3%E3%83%BC%E3%82%B2%E3%83%B3%E3%82%92%E5%88%86%E8%A7%A3%E3%81%99%E3%82%8B%E3%82%88%E3%81%86%E4%BF%A1%E5%8F%B7%E3%82%92%E9%80%81%E3%82%8A"
    }
  },
  {
    "id": "bdy-kidney-nephron",
    "category": "からだ",
    "prompt": "腎臓で血液をろ過して尿をつくる\n基本単位を何という？",
    "choices": [
      "ニューロン",
      "サルコメア",
      "アルベオリ",
      "ネフロン"
    ],
    "answer": 3,
    "explanation": "ネフロンは腎小体と尿細管からなる尿生成の基本単位で、ヒトの腎臓1個あたり約100万個ものネフロンが存在します。",
    "hint": "ギリシャ語で腎臓を意味する「ネフロス」に由来するカタカナ4文字です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ネフロン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%8D%E3%83%95%E3%83%AD%E3%83%B3#:~:text=%E8%85%8E%E8%87%93%E3%81%AE%E5%9F%BA%E6%9C%AC%E7%9A%84%E3%81%AA%E6%A9%9F%E8%83%BD%E5%8D%98%E4%BD%8D%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "bdy-spleen-role",
    "category": "からだ",
    "prompt": "胃の左後ろ側にあり、古くなった赤血球を\n壊す働きなどを担う臓器はどれ？",
    "choices": [
      "脾臓",
      "膵臓",
      "胸腺",
      "副腎"
    ],
    "answer": 0,
    "explanation": "脾臓は左の上腹部にある暗赤色の臓器で、寿命を迎えた赤血球の破壊や免疫に関わるリンパ球の働きなどを担っています。",
    "hint": "「膵臓」と字がよく似ていますが、つくりが「卑」の漢字で表される臓器です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「脾臓」",
      "url": "https://ja.wikipedia.org/wiki/%E8%84%BE%E8%87%93#%E8%84%BE%E8%87%93%E3%81%AE%E6%A9%9F%E8%83%BD:~:text=%E5%8F%A4%E3%81%84%E8%A1%80%E7%90%83%E3%81%AE%E7%A0%B4%E5%A3%8A%EF%BC%9A%E8%84%BE%E8%87%93%E5%86%85%E3%81%AB%E3%81%AF%E5%B9%85%E3%81%8C3%20%CE%BCm%E7%A8%8B%E5%BA%A6%E3%81%AE%E7%B4%B0%E3%81%84%E8%A1%80%E7%AE%A1%E3%81%8C%E5%AD%98%E5%9C%A8%E3%81%97"
    }
  },
  {
    "id": "bdy-epiglottis-swallow",
    "category": "からだ",
    "prompt": "食べ物を飲み込む際、気管の入り口に\nふたをして誤嚥を防ぐ軟骨組織はどれ？",
    "choices": [
      "声帯",
      "口蓋垂",
      "喉頭蓋",
      "扁桃"
    ],
    "answer": 2,
    "explanation": "喉頭蓋は飲み込みの瞬間に後ろへ倒れて気管の入り口をふさぎ、食べ物や飲み物が食道へ正しく進むよう振り分けます。",
    "hint": "「のど」の入り口にかぶさる「ふた」という意味の漢字3文字です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「喉頭蓋」",
      "url": "https://ja.wikipedia.org/wiki/%E5%96%89%E9%A0%AD%E8%93%8B#:~:text=%E5%9A%A5%E4%B8%8B%E5%86%85%E5%AE%B9%E7%89%A9%E3%81%8C%E9%A3%9F%E9%81%93%E3%81%B8%E6%B5%81%E3%82%8C%E3%81%93%E3%82%80%E3%82%88%E3%81%86%E3%81%AB"
    }
  },
  {
    "id": "bdy-hemoglobin-oxygen",
    "category": "からだ",
    "prompt": "赤血球に含まれ、酸素と結びついて\n全身へ運ぶ鉄を含むタンパク質はどれ？",
    "choices": [
      "アルブミン",
      "ヘモグロビン",
      "フィブリノゲン",
      "グロブリン"
    ],
    "answer": 1,
    "explanation": "ヘモグロビンは鉄を含むヘム色素とタンパク質から成り、酸素の多い肺で酸素と結合し、酸素の少ない末梢組織で放出します。",
    "hint": "血液が赤く見える理由でもあり、不足すると貧血につながります。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ヘモグロビン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%98%E3%83%A2%E3%82%B0%E3%83%AD%E3%83%93%E3%83%B3#%E6%A9%9F%E8%83%BD:~:text=%E9%85%B8%E7%B4%A0%E5%88%86%E5%9C%A7%E3%81%8C%E9%AB%98%E3%81%84%E8%82%BA%E8%83%9E%E6%AF%9B%E7%B4%B0%E8%A1%80%E7%AE%A1%E3%81%A7%E3%81%AF%E9%85%B8%E7%B4%A0%E3%81%A8%E7%B5%90%E5%90%88%E3%81%97%E3%82%84%E3%81%99%E3%81%8F"
    }
  },
  {
    "id": "bdy-red-blood-cell-nucleus",
    "category": "からだ",
    "prompt": "ヒトの成熟した赤血球の特徴として\n正しいものはどれ？",
    "choices": [
      "核を2つもっている",
      "球体ではなく立方体である",
      "自ら抗体を作り出す",
      "細胞核をもたない"
    ],
    "answer": 3,
    "explanation": "ヒトを含む哺乳類の成熟した赤血球は核を失った中央がくぼむ円盤状をしており、狭い毛細血管も柔軟に通り抜けられます。",
    "hint": "酸素をたくさん運ぶスペースを確保するため、成熟の過程でDNAのある部分を捨てます。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「赤血球」",
      "url": "https://ja.wikipedia.org/wiki/%E8%B5%A4%E8%A1%80%E7%90%83#%E8%84%8A%E6%A4%8E%E5%8B%95%E7%89%A9:~:text=%E5%93%BA%E4%B9%B3%E9%A1%9E%E3%81%AE%E6%88%90%E7%86%9F%E3%81%97%E3%81%9F%E8%B5%A4%E8%A1%80%E7%90%83%E3%81%AF%E3%83%92%E3%83%88%E3%81%AE%E8%B5%A4%E8%A1%80%E7%90%83%E3%81%AB%E4%BC%BC%E3%81%A6%E3%81%84%E3%81%A6%E7%84%A1%E6%A0%B8"
    }
  },
  {
    "id": "bdy-platelets-clotting",
    "category": "からだ",
    "prompt": "血管が傷ついたときに集まって傷口をふさぎ、\n出血を止める血液成分はどれ？",
    "choices": [
      "血小板",
      "赤血球",
      "好中球",
      "リンパ球"
    ],
    "answer": 0,
    "explanation": "血小板は血管壁の損傷部位に速やかに付着・凝集して血栓を作り、さらに血液凝固因子と協力して止血を完了させます。",
    "hint": "血液細胞の中で最も小さく、かさぶたのもとになる働きをします。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「血小板」",
      "url": "https://ja.wikipedia.org/wiki/%E8%A1%80%E5%B0%8F%E6%9D%BF#%E6%A6%82%E8%A6%81:~:text=%E8%A1%80%E5%B0%8F%E6%9D%BF%E3%81%A9%E3%81%86%E3%81%97%E3%81%8C%E5%87%9D%E9%9B%86%E3%81%97%E5%82%B7%E5%8F%A3%E3%82%92%E5%A1%9E%E3%81%84%E3%81%A7%E8%A1%80%E6%A0%93%E3%82%92%E5%BD%A2%E6%88%90%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-white-blood-cell",
    "category": "からだ",
    "prompt": "体内に侵入した細菌やウイルスなどの\n異物から体を守る血液細胞はどれ？",
    "choices": [
      "赤血球",
      "血小板",
      "白血球",
      "血漿"
    ],
    "answer": 2,
    "explanation": "白血球には好中球・リンパ球・単球などの種類があり、細菌の貪食や抗体の産生などを通じて体を感染症から守っています。",
    "hint": "色の名前がついており、免疫システムの主役となる血液細胞です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「白血球」",
      "url": "https://ja.wikipedia.org/wiki/%E7%99%BD%E8%A1%80%E7%90%83#:~:text=%E5%A4%96%E9%83%A8%E3%81%8B%E3%82%89%E4%BD%93%E5%86%85%E3%81%AB%E4%BE%B5%E5%85%A5%E3%81%97%E3%81%9F%E7%B4%B0%E8%8F%8C%E3%83%BB%E3%82%A6%E3%82%A4%E3%83%AB%E3%82%B9%E3%81%AA%E3%81%A9%E3%81%AE%E7%95%B0%E7%89%A9%E3%81%AE%E6%8E%92%E9%99%A4%E3%82%84"
    }
  },
  {
    "id": "bdy-plasma-liquid",
    "category": "からだ",
    "prompt": "血液の半分以上を占め、栄養素や\n老廃物を運ぶ淡黄色の液体成分はどれ？",
    "choices": [
      "リンパ液",
      "血漿",
      "脳脊髄液",
      "組織液"
    ],
    "answer": 1,
    "explanation": "血漿は血液の約55%を占める液体成分で、約90%が水からなり、タンパク質・ブドウ糖・ホルモン・二酸化炭素などを運びます。",
    "hint": "血液を遠心分離したとき、赤い血球の上に浮かぶ透明感のある液体です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「血漿」",
      "url": "https://ja.wikipedia.org/wiki/%E8%A1%80%E6%BC%BF#:~:text=%E8%A1%80%E6%B6%B2%E3%81%AB%E5%90%AB%E3%81%BE%E3%82%8C%E3%82%8B%E6%B6%B2%E4%BD%93%E6%88%90%E5%88%86%E3%81%AE%E4%B8%80%E3%81%A4%E3%81%A7%E3%80%81%E8%A1%80%E6%B6%B2%E3%81%AE55%25%E3%82%92%E5%8D%A0%E3%82%81%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-abo-landsteiner",
    "category": "からだ",
    "prompt": "ABO式血液型を発見し、ノーベル賞を\n受賞したオーストリアの医師は誰？",
    "choices": [
      "ルイ・パスツール",
      "ロベルト・コッホ",
      "アレクサンダー・フレミング",
      "カール・ラントシュタイナー"
    ],
    "answer": 3,
    "explanation": "カール・ラントシュタイナーは1900年ごろにABO式血液型を発見し、安全な輸血への道を開いた功績で1930年にノーベル賞を受けました。",
    "hint": "のちにRh式血液型の発見にも関わった、輸血医学の父と呼ばれる人物です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「カール・ラントシュタイナー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%BC%E3%83%AB%E3%83%BB%E3%83%A9%E3%83%B3%E3%83%88%E3%82%B7%E3%83%A5%E3%82%BF%E3%82%A4%E3%83%8A%E3%83%BC#%E7%94%9F%E6%B6%AF%E3%83%BB%E7%B5%8C%E6%AD%B4:~:text=1900%E5%B9%B4%E3%81%ABABO%E5%BC%8F%E8%A1%80%E6%B6%B2%E5%9E%8B%E3%82%92%E7%99%BA%E8%A6%8B%E3%80%81%E7%BF%8C1901%E5%B9%B411%E6%9C%8814%E6%97%A5%E3%81%AB%E8%AB%96%E6%96%87%E3%82%92%E7%99%BA%E8%A1%A8%E3%80%82"
    }
  },
  {
    "id": "bdy-blood-type-o",
    "category": "からだ",
    "prompt": "ABO式血液型において、赤血球表面に\nA抗原もB抗原ももたないのはどれ？",
    "choices": [
      "O型",
      "A型",
      "B型",
      "AB型"
    ],
    "answer": 0,
    "explanation": "O型の赤血球表面にはA抗原もB抗原も存在せず、一方で血漿中には抗A抗体と抗B抗体の両方をもっています。",
    "hint": "ドイツ語で「何もない（ゼロ）」を意味する記号に由来するとされます。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ABO式血液型」",
      "url": "https://ja.wikipedia.org/wiki/ABO%E5%BC%8F%E8%A1%80%E6%B6%B2%E5%9E%8B#%E5%9C%B0%E7%90%86%E7%9A%84%E5%88%86%E5%B8%83:~:text=ABO%E5%BC%8F%E8%A1%80%E6%B6%B2%E5%9E%8B%E3%81%AE%E9%81%BA%E4%BC%9D%E5%AD%90%E5%88%86%E5%B8%83%E3%81%AF%E6%AF%8D%E9%9B%86%E5%9B%A3%EF%BC%88%E5%9C%B0%E5%9F%9F%E3%82%84%E4%BA%BA%E7%A8%AE%EF%BC%89%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E5%B7%AE%E3%81%8C%E5%A4%A7%E3%81%8D%E3%81%8F"
    }
  },
  {
    "id": "bdy-artery-vs-vein",
    "category": "からだ",
    "prompt": "解剖学で「動脈」とは、\nどのような血液が流れる血管を指す？",
    "choices": [
      "酸素を多く含む血液だけ",
      "心臓へ戻っていく血液",
      "心臓から送り出される血液",
      "必ず鮮やかな赤色の血液"
    ],
    "answer": 2,
    "explanation": "動脈と静脈は酸素量ではなく血流の向きで定義されます。肺動脈には酸素の少ない静脈血が流れますが、心臓から出るため動脈です。",
    "hint": "肺へ向かう血管には酸素が少ない血液が流れていても「肺動脈」と呼ばれます。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「動脈」",
      "url": "https://ja.wikipedia.org/wiki/%E5%8B%95%E8%84%88#:~:text=%E5%8F%8D%E5%AF%BE%E3%81%AB%E3%80%81%E5%BF%83%E8%87%93%E3%81%B8%E6%B5%81%E3%82%8C%E8%BE%BC%E3%82%80%E8%A1%80%E6%B6%B2%E3%81%AE%E6%B5%81%E3%82%8C%E3%82%8B%E8%A1%80%E7%AE%A1%E3%81%AF%E9%9D%99%E8%84%88%E3%81%A8%E5%91%BC%E3%81%B0%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-vein-valves",
    "category": "からだ",
    "prompt": "血圧が低いため、血液の逆流を防ぐ\n「弁」が内部に多くある血管はどれ？",
    "choices": [
      "大動脈",
      "静脈",
      "細動脈",
      "毛細血管"
    ],
    "answer": 1,
    "explanation": "静脈は動脈より血圧が低く重力に逆らって心臓へ血液を戻す必要があるため、特に手足の静脈には逆流防止の静脈弁が発達しています。",
    "hint": "全身を巡ったあとの血液を心臓へ送り返す帰り道の血管です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「静脈」",
      "url": "https://ja.wikipedia.org/wiki/%E9%9D%99%E8%84%88#%E6%A7%8B%E9%80%A0%E3%83%BB%E6%A6%82%E8%A6%81:~:text=%E9%9D%99%E8%84%88%E3%81%AE%E5%A4%9A%E3%81%8F%E3%81%AB%E3%81%AF%E9%80%86%E6%B5%81%E9%98%B2%E6%AD%A2%E3%81%AA%E3%81%A9%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AB%E9%9D%99%E8%84%88%E5%BC%81%EF%BC%88venous%20valve%EF%BC%89%E3%81%8C%E3%81%A4%E3%81%84%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-antibody-bcell",
    "category": "からだ",
    "prompt": "病原体などの抗原に結びつく「抗体」を\n作る細胞へと分化するリンパ球はどれ？",
    "choices": [
      "赤血球",
      "NK細胞",
      "好酸球",
      "B細胞"
    ],
    "answer": 3,
    "explanation": "B細胞は骨髄で成熟するリンパ球の一種で、抗原の刺激を受けると形質細胞に分化し、特定の異物を攻撃する抗体を大量に産生します。",
    "hint": "骨髄で成熟するリンパ球で、英語の頭文字にちなんだアルファベット1文字がつきます。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「B細胞」",
      "url": "https://ja.wikipedia.org/wiki/B%E7%B4%B0%E8%83%9E#%E5%88%86%E5%8C%96%E9%81%8E%E7%A8%8B:~:text=%E6%8A%97%E5%8E%9F%E3%81%AE%E5%AD%98%E5%9C%A8%E4%B8%8B%E3%81%A7%E6%8A%97%E4%BD%93%E3%82%92%E7%94%A3%E7%94%9F%E3%81%99%E3%82%8B%E3%81%B9%E3%81%8F"
    }
  },
  {
    "id": "bdy-macrophage-phagocytosis",
    "category": "からだ",
    "prompt": "細菌や死んだ細胞を取り込んで分解する\n「食作用」をもつ免疫細胞はどれ？",
    "choices": [
      "マクロファージ",
      "赤血球",
      "血小板",
      "脂肪細胞"
    ],
    "answer": 0,
    "explanation": "マクロファージは「大食細胞」とも呼ばれ、侵入した細菌や老廃物を食べて処理するだけでなく、その情報をT細胞へ伝える役割も担います。",
    "hint": "ギリシャ語で「大きな食べ手」という意味の名前をもつ免疫細胞です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「マクロファージ」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9E%E3%82%AF%E3%83%AD%E3%83%95%E3%82%A1%E3%83%BC%E3%82%B8#%E9%A3%9F%E4%BD%9C%E7%94%A8:~:text=%E3%83%9E%E3%82%AF%E3%83%AD%E3%83%95%E3%82%A1%E3%83%BC%E3%82%B8%E3%81%8C%E7%B4%B0%E8%8F%8C%E3%80%81%E3%82%A6%E3%82%A4%E3%83%AB%E3%82%B9%E3%80%81%E6%AD%BB%E3%82%93%E3%81%A0%E7%B4%B0%E8%83%9E%E7%AD%89%E3%81%AE%E7%95%B0%E7%89%A9%E3%82%92%E5%8F%96%E3%82%8A%E8%BE%BC%E3%82%80%E3%81%93%E3%81%A8%E3%82%92%E9%A3%9F%E4%BD%9C%E7%94%A8%E3%81%A8%E5%91%BC%E3%81%B6%E3%80%82"
    }
  },
  {
    "id": "bdy-lymph-node",
    "category": "からだ",
    "prompt": "首やわきの下などリンパ管の途中にあり、\n細菌や異物をろ過する器官はどれ？",
    "choices": [
      "汗腺",
      "涙腺",
      "リンパ節",
      "副甲状腺"
    ],
    "answer": 2,
    "explanation": "リンパ節は全身に数百個存在する豆状の器官で、リンパ液に含まれる細菌やウイルスを免疫細胞が食い止める関所の役割を果たします。",
    "hint": "風邪をひいたときに首すじやあごの下が腫れることがある場所です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「リンパ節」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AA%E3%83%B3%E3%83%91%E7%AF%80#:~:text=%E3%81%82%E3%82%8B%E3%81%84%E3%81%AF%E7%94%9F%E3%81%98%E3%81%9F%E9%9D%9E%E8%87%AA%E5%B7%B1%E7%95%B0%E7%89%A9,%E9%96%A2%E6%89%80%E3%81%AE%E3%82%88%E3%81%86%E3%81%AA%E6%A9%9F%E8%83%BD%E3%82%92%E6%8C%81%E3%81%A4%E3%80%82"
    }
  },
  {
    "id": "bdy-anaphylaxis-allergy",
    "category": "からだ",
    "prompt": "食物やハチ毒などで短時間に全身に\n激しい症状が出るアレルギー反応はどれ？",
    "choices": [
      "ホメオスタシス",
      "アナフィラキシー",
      "アポトーシス",
      "アシドーシス"
    ],
    "answer": 1,
    "explanation": "アナフィラキシーは複数の臓器に急速に現れる重篤なアレルギー反応で、血圧低下や意識障害を伴う場合はアナフィラキシーショックと呼びます。",
    "hint": "緊急時の自己注射薬「エピペン」が使われることでも知られる症状です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「アナフィラキシー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%8A%E3%83%95%E3%82%A3%E3%83%A9%E3%82%AD%E3%82%B7%E3%83%BC#%E3%82%A2%E3%83%8A%E3%83%95%E3%82%A3%E3%83%A9%E3%82%AD%E3%82%B7%E3%83%BC%E3%81%B8%E3%81%AE%E5%AF%BE%E5%BF%9C:~:text=%E6%80%A5%E6%BF%80%E3%81%AA%E8%A1%80%E5%9C%A7%E4%BD%8E%E4%B8%8B%E3%80%81%E5%BF%83%E5%81%9C%E6%AD%A2%E3%80%81%E6%84%8F%E8%AD%98%E6%B6%88%E5%A4%B1%E3%81%AA%E3%81%A9%E3%81%AE%E7%97%87%E7%8A%B6%E3%81%8C%E7%8F%BE%E3%82%8C%E3%82%8B%E3%81%93%E3%81%A8%E3%81%8C%E3%81%82%E3%82%8B%E3%81%9F%E3%82%81%E4%B8%A6%E8%A1%8C%E3%81%97%E3%81%A6%E5%AF%BE%E5%87%A6%E3%81%8C%E5%BF%85%E8%A6%81%E3%81%A8%E3%81%AA%E3%82%8B"
    }
  },
  {
    "id": "bdy-vaccine-mechanism",
    "category": "からだ",
    "prompt": "無毒化・弱毒化した病原体や成分を投与し、\nあらかじめ免疫を獲得させる医薬品はどれ？",
    "choices": [
      "抗生物質",
      "鎮痛薬",
      "抗ヒスタミン薬",
      "ワクチン"
    ],
    "answer": 3,
    "explanation": "ワクチンは免疫系に病原体の特徴をあらかじめ記憶させることで、実際に感染した際に発症や重症化を防ぐ予防用の医薬品です。",
    "hint": "語源はラテン語で「雌牛」を意味する言葉で、予防接種として使われます。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ワクチン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AF%E3%82%AF%E3%83%81%E3%83%B3#:~:text=%E7%97%85%E5%8E%9F%E4%BD%93%E3%81%8B%E3%82%89%E4%BD%9C%E3%82%89%E3%82%8C%E3%81%9F%E7%84%A1%E6%AF%92%E5%8C%96%E3%81%82%E3%82%8B%E3%81%84%E3%81%AF%E5%BC%B1%E6%AF%92%E5%8C%96%E3%81%95%E3%82%8C%E3%81%9F%E6%8A%97%E5%8E%9F"
    }
  },
  {
    "id": "bdy-cerebellum-balance",
    "category": "からだ",
    "prompt": "脳の後下部に位置し、運動の微調整や\n体のバランス維持を担う部位はどれ？",
    "choices": [
      "小脳",
      "前頭葉",
      "延髄",
      "海馬"
    ],
    "answer": 0,
    "explanation": "小脳は大脳の後ろ下側にあり、筋肉の協調運動や姿勢の保持、自転車の運転など体で覚える運動学習に重要な役割を果たします。",
    "hint": "「大脳」と対になる名前をもつ、後頭部の下側にある部位です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「小脳」",
      "url": "https://ja.wikipedia.org/wiki/%E5%B0%8F%E8%84%B3#%E6%A6%82%E8%A6%81:~:text=%E3%83%92%E3%83%88%E3%81%AE%E5%B0%8F%E8%84%B3%E3%81%AF%E9%81%8B%E5%8B%95%E3%82%92%E9%96%8B%E5%A7%8B%E3%81%99%E3%82%8B%E3%82%8F%E3%81%91%E3%81%A7%E3%81%AF%E3%81%AA%E3%81%84%E3%81%8C"
    }
  },
  {
    "id": "bdy-brainstem-vital",
    "category": "からだ",
    "prompt": "中脳・橋・延髄からなり、呼吸や心拍など\n生命維持の中枢をなす脳の部位はどれ？",
    "choices": [
      "小脳",
      "大脳皮質",
      "脳幹",
      "脳梁"
    ],
    "answer": 2,
    "explanation": "脳幹は大脳と脊髄を結ぶ位置にあり、呼吸・心拍・血圧調節・嚥下など意識せずに生命を維持するための重要な働きを司ります。",
    "hint": "木の「みき」のように脳の根幹を支えていることからついた名称です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「脳幹」",
      "url": "https://ja.wikipedia.org/wiki/%E8%84%B3%E5%B9%B9#%E6%A9%8B:~:text=%E6%A9%8B%E3%81%AF%E4%B8%AD%E8%84%B3%E3%81%A8%E5%BB%B6%E9%AB%84%E3%81%AE%E9%96%93%E3%81%A7%E5%B0%8F%E8%84%B3%E3%81%AE%E5%89%8D%E6%96%B9%E3%81%AB%E4%BD%8D%E7%BD%AE%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-hippocampus-memory",
    "category": "からだ",
    "prompt": "新しい記憶の形成に深く関わり、\nタツノオトシゴに似た形から名付いた脳の部位は？",
    "choices": [
      "扁桃体",
      "海馬",
      "視床",
      "松果体"
    ],
    "answer": 1,
    "explanation": "大脳辺縁系にある海馬は、日々の出来事などの短期的な情報を整理し、長期記憶として定着させる過程で中心的な役割を担います。",
    "hint": "タツノオトシゴの別名にもなっている漢字2文字の器官です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「海馬 (脳)」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B5%B7%E9%A6%AC_(%E8%84%B3)#:~:text=%E6%B5%B7%E9%A6%AC%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E9%95%B7%E6%9C%9F%E8%A8%98%E6%86%B6%E3%81%8C%E5%A2%97%E5%BC%B7%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-hypothalamus-temp",
    "category": "からだ",
    "prompt": "体温調節・食欲・自律神経・ホルモン分泌の\n中枢として働く間脳の部位はどれ？",
    "choices": [
      "小脳",
      "後頭葉",
      "脳梁",
      "視床下部"
    ],
    "answer": 3,
    "explanation": "視床下部は親指の先ほどの小さな領域ですが、体温や満腹感のコントロール、下垂体を通じた内分泌系の司令塔として働きます。",
    "hint": "間脳の「視床」という領域のすぐ下に位置することから名付けられました。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「視床下部」",
      "url": "https://ja.wikipedia.org/wiki/%E8%A6%96%E5%BA%8A%E4%B8%8B%E9%83%A8#:~:text=%E8%A6%96%E5%BA%8A%E4%B8%8B%E9%83%A8%E3%81%AF%E4%BA%A4%E6%84%9F%E7%A5%9E%E7%B5%8C%E3%83%BB%E5%89%AF%E4%BA%A4%E6%84%9F%E7%A5%9E%E7%B5%8C%E6%A9%9F%E8%83%BD%E5%8F%8A%E3%81%B3%E5%86%85%E5%88%86%E6%B3%8C%E6%A9%9F%E8%83%BD%E3%82%92%E5%85%A8%E4%BD%93%E3%81%A8%E3%81%97%E3%81%A6%E7%B7%8F%E5%90%88%E7%9A%84%E3%81%AB%E8%AA%BF%E7%AF%80%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-rem-sleep-meaning",
    "category": "からだ",
    "prompt": "夢を見やすい「レム睡眠」の「レム（REM）」は、\nどのような現象の頭文字？",
    "choices": [
      "急速眼球運動",
      "緩徐脳波活動",
      "呼吸一時停止",
      "体温急降下"
    ],
    "answer": 0,
    "explanation": "REMはRapid Eye Movement（急速眼球運動）の略です。レム睡眠中は体の筋肉は緩んでいますが、脳は活発に働き目が素早く動きます。",
    "hint": "閉じたまぶたの下で、ある感覚器官がキョロキョロと素早く動く現象です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「レム睡眠」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AC%E3%83%A0%E7%9D%A1%E7%9C%A0#%E3%83%8E%E3%83%B3%E3%83%AC%E3%83%A0%E7%9D%A1%E7%9C%A0:~:text=%E6%80%A5%E9%80%9F%E7%9C%BC%E7%90%83%E9%81%8B%E5%8B%95%E3%82%92%E4%BC%B4%E3%82%8F%E3%81%AA%E3%81%84%E7%9D%A1%E7%9C%A0,%EF%BC%88%E3%81%98%E3%82%87%E3%81%AF%E3%81%99%E3%81%84%E3%81%BF%E3%82%93%EF%BC%89%E3%81%A8%E3%81%84%E3%81%86"
    }
  },
  {
    "id": "bdy-sympathetic-nerve",
    "category": "からだ",
    "prompt": "緊張や運動時に優位に働き、\n心拍数や血圧を上げる自律神経はどれ？",
    "choices": [
      "副交感神経",
      "運動神経",
      "交感神経",
      "視神経"
    ],
    "answer": 2,
    "explanation": "交感神経は活動やストレスに備える「闘争・逃走反応」を司り、心拍数の増加、気管支の拡張、瞳孔の散大などを引き起こします。",
    "hint": "自律神経は「副」がつくものとつかないものの2種類があり、こちらは活動時のアクセル役です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「交感神経系」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BA%A4%E6%84%9F%E7%A5%9E%E7%B5%8C%E7%B3%BB#:~:text=%E8%87%AA%E5%BE%8B%E7%A5%9E%E7%B5%8C%E7%B3%BB%E3%81%AE%E4%B8%80%E3%81%A4%E3%80%82"
    }
  },
  {
    "id": "bdy-parasympathetic-nerve",
    "category": "からだ",
    "prompt": "休息時や睡眠時に優位に働き、\n胃腸の消化活動を活発にする自律神経はどれ？",
    "choices": [
      "交感神経",
      "副交感神経",
      "三叉神経",
      "聴神経"
    ],
    "answer": 1,
    "explanation": "副交感神経は心身をリラックスさせるブレーキ役で、心拍数を落ち着かせ、消化液の分泌や胃腸の運動を促進して体の回復を助けます。",
    "hint": "興奮時の神経と対になり、リラックスや消化のタイミングで主役になります。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「副交感神経系」",
      "url": "https://ja.wikipedia.org/wiki/%E5%89%AF%E4%BA%A4%E6%84%9F%E7%A5%9E%E7%B5%8C%E7%B3%BB#:~:text=%E8%87%AA%E5%BE%8B%E7%A5%9E%E7%B5%8C%E7%B3%BB%E3%81%AE%E4%B8%80%E9%83%A8%E3%82%92%E6%A7%8B%E6%88%90%E3%81%99%E3%82%8B%E7%A5%9E%E7%B5%8C%E7%B3%BB%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-melatonin-sleep",
    "category": "からだ",
    "prompt": "周囲が暗くなると松果体から分泌が増え、\n自然な眠りを促すホルモンはどれ？",
    "choices": [
      "アドレナリン",
      "コルチゾール",
      "ガストリン",
      "メラトニン"
    ],
    "answer": 3,
    "explanation": "メラトニンは「睡眠ホルモン」とも呼ばれ、強い光を浴びると分泌が抑えられ、夜になり暗くなると分泌が増えて眠気を誘います。",
    "hint": "朝に太陽の光を浴びると分泌が止まり、約14〜16時間後に再び分泌が始まります。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「メラトニン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A1%E3%83%A9%E3%83%88%E3%83%8B%E3%83%B3#%E5%82%AC%E7%9C%A0%E3%83%BB%E7%94%9F%E4%BD%93%E3%83%AA%E3%82%BA%E3%83%A0%E3%81%AE%E8%AA%BF%E7%AF%80%E4%BD%9C%E7%94%A8:~:text=%E6%97%A5%E4%B8%AD%E3%80%81%E5%BC%B7%E3%81%84%E5%85%89%E3%82%92%E6%B5%B4%E3%81%B3%E3%82%8B%E3%81%A8%E3%83%A1%E3%83%A9%E3%83%88%E3%83%8B%E3%83%B3%E3%81%AE%E5%88%86%E6%B3%8C%E3%81%AF%E6%B8%9B%E5%B0%91%E3%81%97%E3%80%81%E5%A4%9C%E3%80%81%E6%9A%97%E3%81%8F%E3%81%AA%E3%81%A3%E3%81%A6%E3%81%8F%E3%82%8B%E3%81%A8%E5%88%86%E6%B3%8C%E9%87%8F%E3%81%8C%E5%A2%97%E3%81%88%E3%82%8B"
    }
  },
  {
    "id": "bdy-circadian-rhythm",
    "category": "からだ",
    "prompt": "ヒトを含む多くの生物に備わる、\n約24時間周期の体内時計のリズムを何という？",
    "choices": [
      "概日リズム",
      "概月リズム",
      "概年リズム",
      "基礎代謝リズム"
    ],
    "answer": 0,
    "explanation": "概日リズム（サーカディアンリズム）は約24時間周期で睡眠・覚醒や体温、ホルモン分泌を調整する生理現象で、朝の光で同調されます。",
    "hint": "「おおよそ1日」という意味の漢字2文字が頭についています。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「概日リズム」",
      "url": "https://ja.wikipedia.org/wiki/%E6%A6%82%E6%97%A5%E3%83%AA%E3%82%BA%E3%83%A0#:~:text=%E7%B4%8424%E6%99%82%E9%96%93%E5%91%A8%E6%9C%9F%E3%81%A7%E5%A4%89%E5%8B%95%E3%81%99%E3%82%8B%E7%94%9F%E7%90%86%E7%8F%BE%E8%B1%A1%E3%81%A7"
    }
  },
  {
    "id": "bdy-synapse-junction",
    "category": "からだ",
    "prompt": "神経細胞（ニューロン）同士が\n情報を受け渡すための接合部を何という？",
    "choices": [
      "ミエリン鞘",
      "ランビエ絞輪",
      "シナプス",
      "中心体"
    ],
    "answer": 2,
    "explanation": "シナプスは神経細胞と次の細胞の間のわずかな隙間を含む接合部で、神経伝達物質の放出などによって電気信号を受け渡します。",
    "hint": "ギリシャ語で「結びつく」を意味する言葉に由来するカタカナ4文字です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「シナプス」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B7%E3%83%8A%E3%83%97%E3%82%B9#%E5%8C%96%E5%AD%A6%E3%82%B7%E3%83%8A%E3%83%97%E3%82%B9:~:text=%E7%B4%B0%E8%83%9E%E9%96%93%E3%81%AB%E7%A5%9E%E7%B5%8C%E4%BC%9D%E9%81%94%E7%89%A9%E8%B3%AA%E3%81%8C%E6%94%BE%E5%87%BA%E3%81%95%E3%82%8C"
    }
  },
  {
    "id": "bdy-patellar-reflex",
    "category": "からだ",
    "prompt": "膝の下を軽く叩くと無意識に足が跳ね上がる\n「膝蓋腱反射」の中枢はどこ？",
    "choices": [
      "大脳皮質",
      "脊髄",
      "小脳",
      "延髄"
    ],
    "answer": 1,
    "explanation": "膝蓋腱反射は感覚神経から入った信号が大脳を経由せず脊髄で直接運動神経へ伝わるため、意識より速く足が跳ね上がります。",
    "hint": "脳まで信号が上るのを待たず、背骨の中を通る太い神経の束で折り返します。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「深部腱反射」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B7%B1%E9%83%A8%E8%85%B1%E5%8F%8D%E5%B0%84#%E5%8F%8D%E5%B0%84%E3%81%AE%E4%BA%A2%E9%80%B2:~:text=%E4%B8%8A%E4%BD%8D%E3%81%AE%E9%81%8B%E5%8B%95%E7%B3%BB%EF%BC%88%E9%8C%90%E4%BD%93%E8%B7%AF%EF%BC%9A%E5%A4%A7%E8%84%B3%E4%B8%AD%E5%BF%83%E5%89%8D%E5%9B%9E%E3%80%9C%E5%86%85%E5%8C%85%E3%80%9C%E5%BB%B6%E9%AB%84%E9%8C%90%E4%BD%93%E4%BA%A4%E5%8F%89%E3%80%9C%E8%84%8A%E9%AB%84%E5%81%B4%E7%B4%A2%EF%BC%89%E3%81%AB%E9%9A%9C%E5%AE%B3%E3%81%8C%E3%81%82%E3%81%A3%E3%81%9F%E5%A0%B4%E5%90%88"
    }
  },
  {
    "id": "bdy-adrenaline-hormone",
    "category": "からだ",
    "prompt": "危険や強いストレスを感じたとき副腎髄質から\n分泌され、心拍数を上げるホルモンはどれ？",
    "choices": [
      "インスリン",
      "メラトニン",
      "カルシトニン",
      "アドレナリン"
    ],
    "answer": 3,
    "explanation": "アドレナリン（エピネフリン）は緊急時に心拍数や血圧、血糖値を素早く高め、体が即座に大きな力を発揮できる状態を整えます。",
    "hint": "興奮したときに「◯◯が出る」と日常会話でもよく使われるホルモンです。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「アドレナリン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%83%89%E3%83%AC%E3%83%8A%E3%83%AA%E3%83%B3#:~:text=%E8%A1%80%E4%B8%AD%E3%81%AB%E6%94%BE%E5%87%BA%E3%81%95%E3%82%8C%E3%82%8B%E3%81%A8%E5%BF%83%E6%8B%8D%E6%95%B0%E3%82%84%E8%A1%80%E5%9C%A7%E3%82%92%E4%B8%8A%E3%81%92"
    }
  },
  {
    "id": "bdy-thyroid-hormone",
    "category": "からだ",
    "prompt": "のどぼとけの下に蝶のような形で位置し、\n新陳代謝を促すホルモンを出す器官はどれ？",
    "choices": [
      "甲状腺",
      "副腎",
      "下垂体",
      "胸腺"
    ],
    "answer": 0,
    "explanation": "甲状腺はヨウ素を材料に甲状腺ホルモンを分泌し、全身のエネルギー代謝や体温の維持、子どもの成長発達をコントロールします。",
    "hint": "海藻に含まれるヨウ素を必要とする、首の前面にある内分泌器官です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「甲状腺」",
      "url": "https://ja.wikipedia.org/wiki/%E7%94%B2%E7%8A%B6%E8%85%BA#:~:text=%E3%81%A8%E3%81%AF%E3%80%81%E9%A0%9A%E9%83%A8%E5%89%8D%E9%9D%A2%E3%81%AB%E4%BD%8D%E7%BD%AE%E3%81%99%E3%82%8B%E5%86%85%E5%88%86%E6%B3%8C%E5%99%A8%E5%AE%98%E3%80%82"
    }
  },
  {
    "id": "bdy-brain-energy-glucose",
    "category": "からだ",
    "prompt": "通常の状態において、ヒトの脳が\n主なエネルギー源として使う栄養素はどれ？",
    "choices": [
      "食物繊維",
      "ビタミンC",
      "ブドウ糖",
      "コレステロール"
    ],
    "answer": 2,
    "explanation": "脳は体重の約2%ほどの重さながら全身のエネルギーの約20%を消費し、通常は血液から供給されるブドウ糖を主な燃料とします。",
    "hint": "炭水化物が消化されてできる単糖類で、英語ではグルコースと呼ばれます。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「グルコース」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B0%E3%83%AB%E3%82%B3%E3%83%BC%E3%82%B9#%E5%8C%BB%E7%99%82%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E5%88%A9%E7%94%A8:~:text=%E8%A1%80%E6%B6%B2%E5%86%85%E3%81%AE%E3%83%96%E3%83%89%E3%82%A6%E7%B3%96%E6%BF%83%E5%BA%A6%EF%BC%88%E8%A1%80%E7%B3%96%E5%80%A4%EF%BC%89%E3%81%AF"
    }
  },
  {
    "id": "bdy-retina-light",
    "category": "からだ",
    "prompt": "眼球の奥の内壁に広がり、光を受け取って\n神経信号に変える薄い膜はどれ？",
    "choices": [
      "角膜",
      "網膜",
      "結膜",
      "強膜"
    ],
    "answer": 1,
    "explanation": "網膜はカメラの撮像素子にあたる組織で、水晶体を通過して結ばれた光の像を視細胞が電気信号に変換し、視神経を通じて脳へ送ります。",
    "hint": "目の奥にあり、ここが剥がれてしまう病気を「◯◯剥離」といいます。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「網膜」",
      "url": "https://ja.wikipedia.org/wiki/%E7%B6%B2%E8%86%9C#:~:text=%E9%9B%BB%E6%B0%97%E4%BF%A1%E5%8F%B7%EF%BC%88%E7%A5%9E%E7%B5%8C%E4%BF%A1%E5%8F%B7%EF%BC%89%E3%81%B8%E3%81%A8%E5%A4%89%E6%8F%9B%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-cones-color",
    "category": "からだ",
    "prompt": "網膜にあり、明るい場所で色を識別する\n働きを担う視細胞はどれ？",
    "choices": [
      "桿体細胞",
      "有毛細胞",
      "嗅細胞",
      "錐体細胞"
    ],
    "answer": 3,
    "explanation": "ヒトの網膜には主に赤・緑・青の光に反応する3種類の錐体細胞があり、これらの反応の組み合わせによって多彩な色を見分けます。",
    "hint": "円すい形（コーン）に似た形をしていることからこの漢字が使われています。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「錐体細胞」",
      "url": "https://ja.wikipedia.org/wiki/%E9%8C%90%E4%BD%93%E7%B4%B0%E8%83%9E#%E6%95%B0%E3%81%A8%E5%88%86%E5%B8%83:~:text=%E7%B6%B2%E8%86%9C%E3%81%AB%E3%81%82%E3%82%8B%E8%A6%96%E7%B4%B0%E8%83%9E%E3%81%AE%E3%81%86%E3%81%A1%E3%80%81%E6%A1%BF%E4%BD%93%E3%81%AE%E7%B7%8F%E6%95%B0%E3%81%AF%E7%B4%841%E5%84%84%E5%80%8B%E3%81%A7%E3%80%81%E9%8C%90%E4%BD%93%E3%81%AE%E7%B7%8F%E6%95%B0%E3%81%AF%E7%B4%84700%E4%B8%87%E5%80%8B%E3%81%A8%E3%81%95%E3%82%8C%E3%82%8B"
    }
  },
  {
    "id": "bdy-rods-dark",
    "category": "からだ",
    "prompt": "網膜にあり、暗い場所でもわずかな光を\n感じ取る働きを担う視細胞はどれ？",
    "choices": [
      "桿体細胞",
      "錐体細胞",
      "神経節細胞",
      "色素上皮細胞"
    ],
    "answer": 0,
    "explanation": "桿体細胞は光の感度が非常に高く、薄暗い場所での明暗や形の認識を担います。そのため暗闇では色の違いが分かりにくくなります。",
    "hint": "細長い棒（ロッド）のような形をしていることから名付けられた視細胞です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「桿体細胞」",
      "url": "https://ja.wikipedia.org/wiki/%E6%A1%BF%E4%BD%93%E7%B4%B0%E8%83%9E#%E5%85%89%E5%88%BA%E6%BF%80%E3%81%AE%E5%8F%97%E5%AE%B9:~:text=%E7%B6%B2%E8%86%9C%E3%82%92%E6%A7%8B%E6%88%90%E3%81%99%E3%82%8B%E3%82%82%E3%81%86%E4%B8%80%E3%81%A4%E3%81%AE%E8%A6%96%E7%B4%B0%E8%83%9E%E3%81%A7%E3%81%82%E3%82%8B%E9%8C%90%E4%BD%93%E7%B4%B0%E8%83%9E%E3%81%AF"
    }
  },
  {
    "id": "bdy-iris-pupil",
    "category": "からだ",
    "prompt": "瞳孔の大きさを変化させて、目に入る光の量を\n調節するカメラの絞り状の組織はどれ？",
    "choices": [
      "角膜",
      "水晶体",
      "虹彩",
      "硝子体"
    ],
    "answer": 2,
    "explanation": "虹彩は黒目の周りの色がついたドーナツ状の膜で、明るい所では瞳孔を縮め、暗い所では広げて網膜に届く光量を調節します。",
    "hint": "人の目の色が茶色や青色に見えるのは、この組織のメラニン色素の量によるものです。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「虹彩」",
      "url": "https://ja.wikipedia.org/wiki/%E8%99%B9%E5%BD%A9#:~:text=%E7%B6%B2%E8%86%9C%E3%81%AB%E5%85%A5%E3%82%8B%E5%85%89%E3%81%AE%E9%87%8F%E3%82%92%E8%AA%BF%E7%AF%80%E3%81%99%E3%82%8B%E5%BD%B9%E5%89%B2%E3%82%92%E6%8C%81%E3%81%A4%E3%80%82"
    }
  },
  {
    "id": "bdy-crystalline-lens",
    "category": "からだ",
    "prompt": "目の内部にあり、厚みを変えてピントを合わせる\nカメラのレンズにあたる組織はどれ？",
    "choices": [
      "虹彩",
      "水晶体",
      "網膜",
      "涙腺"
    ],
    "answer": 1,
    "explanation": "水晶体は透明で弾力のある凸レンズ状の組織です。遠くを見るときは薄くなり、近くを見るときは厚くなって焦点を合わせます。",
    "hint": "加齢などでこの透明な組織が白く濁る病気が「白内障」です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「水晶体」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B0%B4%E6%99%B6%E4%BD%93#%E3%83%92%E3%83%88%E3%81%AE%E6%B0%B4%E6%99%B6%E4%BD%93:~:text=%E7%84%A1%E8%89%B2%E9%80%8F%E6%98%8E%E3%81%AA%E5%87%B8%E3%83%AC%E3%83%B3%E3%82%BA%E7%8A%B6%E3%81%AE%E7%B5%84%E7%B9%94%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-cochlea-hearing",
    "category": "からだ",
    "prompt": "内耳にあり、カタツムリの殻のような渦巻き状で\n音を電気信号に変える器官はどれ？",
    "choices": [
      "鼓膜",
      "耳管",
      "三半規管",
      "蝸牛"
    ],
    "answer": 3,
    "explanation": "蝸牛の内部はリンパ液で満たされ、音の振動が有毛細胞を揺らすことで電気信号に変換され、聴神経を通って脳へ伝えられます。",
    "hint": "「カタツムリ」を意味する漢字2文字がそのまま器官の名前になっています。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「蝸牛」",
      "url": "https://ja.wikipedia.org/wiki/%E8%9D%B8%E7%89%9B#:~:text=%E5%86%85%E8%80%B3%E3%81%AB%E3%81%82%E3%82%8A%E8%81%B4%E8%A6%9A%E3%82%92%E5%8F%B8%E3%82%8B%E6%84%9F%E8%A6%9A%E5%99%A8%E5%AE%98%E3%81%A7%E3%81%82%E3%82%8B%E8%9D%B8%E7%89%9B%E7%AE%A1%EF%BC%88cochlear%20duct%EF%BC%89%E3%81%8C%E7%B4%8D%E3%81%BE%E3%81%A3%E3%81%A6%E3%81%84%E3%82%8B"
    }
  },
  {
    "id": "bdy-semicircular-canals",
    "category": "からだ",
    "prompt": "内耳にあり、頭の回転を感じ取って\n平衡感覚を司る3本の輪状の器官はどれ？",
    "choices": [
      "三半規管",
      "蝸牛",
      "鼓室",
      "外耳道"
    ],
    "answer": 0,
    "explanation": "三半規管は互いにほぼ直角に交わる3つの半円形の管からなり、頭が動くと内部のリンパ液が流れて回転の向きや速さを感知します。",
    "hint": "乗り物酔いやめまいに関係が深い、数字の「3」がつく耳の器官です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「三半規管」",
      "url": "https://ja.wikipedia.org/wiki/%E4%B8%89%E5%8D%8A%E8%A6%8F%E7%AE%A1#:~:text=%E3%81%AF%E5%B9%B3%E8%A1%A1%E6%84%9F%E8%A6%9A%EF%BC%88%E5%9B%9E%E8%BB%A2%E5%8A%A0%E9%80%9F%E5%BA%A6%EF%BC%89%E3%82%92%E5%8F%B8%E3%82%8B%E5%99%A8%E5%AE%98%E3%81%A7%E3%81%82%E3%82%8A"
    }
  },
  {
    "id": "bdy-eustachian-tube",
    "category": "からだ",
    "prompt": "中耳と鼻の奥をつなぎ、鼓膜の内外の\n気圧を調節する管を何という？",
    "choices": [
      "気管",
      "涙管",
      "耳管",
      "胆管"
    ],
    "answer": 2,
    "explanation": "耳管は普段閉じていますが、つばを飲み込んだりあくびをしたりすると開き、飛行機内やトンネル通過時の耳の詰まりを解消します。",
    "hint": "高い山に登ったとき、つばを飲み込んで「耳抜き」をするときに開く管です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「耳管」",
      "url": "https://ja.wikipedia.org/wiki/%E8%80%B3%E7%AE%A1#%E9%BC%93%E5%AE%A4%E5%86%85%E3%81%AE%E5%9C%A7%E5%8A%9B%E8%AA%BF%E6%95%B4:~:text=%E3%81%93%E3%81%AE%E5%86%85%E5%A4%96%E3%81%AE%E7%A9%BA%E6%B0%97%E5%9C%A7%E3%82%92%E7%AD%89%E3%81%97%E3%81%8F%E3%81%99%E3%82%8B%E3%81%A8%E3%81%84%E3%81%86%E5%9C%A7%E5%8A%9B%E8%AA%BF%E6%95%B4%E3%81%AB"
    }
  },
  {
    "id": "bdy-taste-buds",
    "category": "からだ",
    "prompt": "主に舌の表面の乳頭などに分布し、\n食べ物の味を感じ取る受容器官はどれ？",
    "choices": [
      "絨毛",
      "味蕾",
      "糸球体",
      "汗腺"
    ],
    "answer": 1,
    "explanation": "味蕾は花のつぼみのような形をした小さな器官で、だ液に溶けた味物質を味細胞が感知し、神経を通じて脳へ味覚を伝えます。",
    "hint": "「味」を感じる花の「つぼみ」という意味の漢字2文字で表されます。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「味蕾」",
      "url": "https://ja.wikipedia.org/wiki/%E5%91%B3%E8%95%BE#:~:text=%E8%88%8C%E3%82%84%E8%BB%9F%E5%8F%A3%E8%93%8B%E3%81%AB%E3%81%82%E3%82%8B%E9%A3%9F%E3%81%B9%E7%89%A9%E3%81%AE%E5%91%B3%E3%82%92%E6%84%9F%E3%81%98%E3%82%8B%E5%B0%8F%E3%81%95%E3%81%AA%E5%99%A8%E5%AE%98%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-five-basic-tastes",
    "category": "からだ",
    "prompt": "甘味・塩味・酸味・苦味と合わせて\n「基本五味」を構成する5つ目の味はどれ？",
    "choices": [
      "辛味",
      "渋味",
      "脂味",
      "うま味"
    ],
    "answer": 3,
    "explanation": "うま味は1908年に日本の化学者・池田菊苗が昆布だしからグルタミン酸を発見したことで提唱され、世界共通語「UMAMI」となりました。",
    "hint": "辛味は痛覚、渋味は触覚の一種とされます。昆布やかつお節のだしに豊かな味です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「うま味」",
      "url": "https://ja.wikipedia.org/wiki/%E3%81%86%E3%81%BE%E5%91%B3#%E5%90%8D%E7%A7%B0:~:text=%E3%81%9D%E3%82%8C%E3%81%BE%E3%81%A7%E3%81%AB%E7%9F%A5%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%81%9F%E9%85%B8%E5%91%B3,%E3%81%A8%E3%81%97%E3%81%A6%E3%81%93%E3%82%8C%E3%82%92%E3%80%8C%E3%81%86%E3%81%BE%E5%91%B3%E3%80%8D%E3%81%A8%E5%90%8D%E4%BB%98%E3%81%91%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "bdy-olfactory-cells",
    "category": "からだ",
    "prompt": "鼻腔の天井付近の粘膜に集まり、\n空気中のにおい分子を感知する細胞はどれ？",
    "choices": [
      "嗅細胞",
      "味細胞",
      "視細胞",
      "有毛細胞"
    ],
    "answer": 0,
    "explanation": "嗅上皮にある嗅細胞は空気とともに吸い込んだにおい分子を専用の受容体でとらえ、嗅球を経て脳へにおいの情報を伝えます。",
    "hint": "「においをかぐ」という意味の漢字1文字がつく感覚細胞です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「嗅覚」",
      "url": "https://ja.wikipedia.org/wiki/%E5%97%85%E8%A6%9A#%E6%A9%9F%E6%A7%8B:~:text=%E9%BC%BB%E4%B8%AD%E9%9A%94%E3%81%A8%E4%B8%8A%E9%BC%BB%E7%94%B2%E4%BB%8B%E3%81%AE%E9%96%93%E3%81%AB%E3%81%82%E3%82%8B%E7%B2%98%E8%86%9C%EF%BC%88%E5%97%85%E4%B8%8A%E7%9A%AE%EF%BC%89%E3%81%AE%E5%97%85%E7%B4%B0%E8%83%9E%E3%81%AB%E3%82%88%E3%81%A3%E3%81%A6%E6%84%9F%E7%9F%A5%E3%81%95%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-melanin-skin",
    "category": "からだ",
    "prompt": "皮膚や毛髪の色を決め、紫外線から\n細胞のDNAを守る働きをもつ色素はどれ？",
    "choices": [
      "ビリルビン",
      "ヘモグロビン",
      "メラニン",
      "ロドプシン"
    ],
    "answer": 2,
    "explanation": "メラニンは皮膚のメラノサイトで作られる黒褐色の色素で、紫外線を吸収して皮膚の奥の細胞やDNAが傷つくのを防いでいます。",
    "hint": "日焼けをすると皮膚の中で生成が増え、肌が黒くなる原因となる色素です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「メラニン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%A1%E3%83%A9%E3%83%8B%E3%83%B3#%E3%82%AC%E3%83%B3:~:text=%E7%B4%B0%E8%83%9E%E6%A0%B8%E3%81%AEDNA%E3%82%92%E6%90%8D%E5%A3%8A%E3%81%99%E3%82%8B%E5%A4%AA%E9%99%BD%E3%81%8B%E3%82%89%E3%81%AE%E7%B4%AB%E5%A4%96%E7%B7%9A%E3%82%92%E6%AF%9B%E3%82%84%E7%9A%AE%E8%86%9A%E3%81%AE%E3%83%A1%E3%83%A9%E3%83%8B%E3%83%B3%E8%89%B2%E7%B4%A0%E3%81%A7%E5%90%B8%E5%8F%8E%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-keratin-nail-hair",
    "category": "からだ",
    "prompt": "ヒトの髪の毛や爪の主成分となっている、\n丈夫な繊維状のタンパク質はどれ？",
    "choices": [
      "ミオシン",
      "ケラチン",
      "アルブミン",
      "エラスチン"
    ],
    "answer": 1,
    "explanation": "ケラチンは硫黄を含むアミノ酸のシステインを多く含む硬いタンパク質で、髪の毛・爪・皮膚の角質層を構成して体を守ります。",
    "hint": "動物の角や羽毛の主成分でもあり、パーマ液はこのタンパク質の結合に作用します。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ケラチン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B1%E3%83%A9%E3%83%81%E3%83%B3#:~:text=%E7%A1%AC%E8%B3%AA%E3%82%B1%E3%83%A9%E3%83%81%E3%83%B3%E3%81%AF%E6%B0%B4%E3%82%92%E3%81%AF%E3%81%98%E3%82%81%E3%81%A8%E3%81%97%E3%81%A6%E5%A4%9A%E3%81%8F%E3%81%AE%E4%B8%AD%E6%80%A7%E6%BA%B6%E5%AA%92%E3%81%AB%E4%B8%8D%E6%BA%B6%E3%81%A7"
    }
  },
  {
    "id": "bdy-eccrine-sweat",
    "category": "からだ",
    "prompt": "全身の皮膚に広く分布し、体温調節のため\nサラサラした汗を出す汗腺はどれ？",
    "choices": [
      "アポクリン腺",
      "皮脂腺",
      "乳腺",
      "エクリン腺"
    ],
    "answer": 3,
    "explanation": "エクリン腺は全身に数百万個分布しており、約99%が水分の汗を皮膚表面に分泌し、その気化熱によって体温の上昇を抑えます。",
    "hint": "わきの下などに多いアポクリン腺と対比される、全身にある一般的な汗腺です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「汗腺」",
      "url": "https://ja.wikipedia.org/wiki/%E6%B1%97%E8%85%BA#%E3%82%A2%E3%83%9D%E3%82%A8%E3%82%AF%E3%83%AA%E3%83%B3%E8%85%BA:~:text=%E3%82%A2%E3%83%9D%E3%82%A8%E3%82%AF%E3%83%AA%E3%83%B3%E8%85%BA%E3%81%AF%E8%85%8B%E7%AA%A9%E3%81%A8%E8%82%9B%E9%96%80%E5%91%A8%E5%9B%B2%E3%81%AB%E5%AD%98%E5%9C%A8%E3%81%97%E3%80%81%E7%9A%AE%E8%86%9A%E8%A1%A8%E9%9D%A2%E3%81%AB%E9%96%8B%E5%8F%A3%E3%81%99%E3%82%8B%E7%AE%A1%E3%82%92%E6%9C%89%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-vitamin-a-vision",
    "category": "からだ",
    "prompt": "不足すると暗い所で目が見えにくくなる\n「夜盲症」の原因となるビタミンはどれ？",
    "choices": [
      "ビタミンA",
      "ビタミンB2",
      "ビタミンC",
      "ビタミンK"
    ],
    "answer": 0,
    "explanation": "ビタミンAは網膜で光を感じる色素ロドプシンの構成成分であり、不足すると暗い場所での視覚順応が低下して夜盲症を起こします。",
    "hint": "アルファベットの一番最初の文字がつく脂溶性ビタミンで、ニンジンなどのβ-カロテンから作られます。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ビタミンA」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3A#%E7%94%9F%E7%90%86%E6%B4%BB%E6%80%A7:~:text=%EF%BD%A1%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3A%E3%81%A7%E3%81%82%E3%82%8B%E3%83%AC%E3%83%81%E3%83%8E%E3%83%BC%E3%83%AB%E3%81%8C%E4%B8%8D%E8%B6%B3%E3%81%99%E3%82%8B%E3%81%A8%E4%B8%8A%E8%A8%98%E3%81%AE%E3%82%88%E3%81%86%E3%81%AA%E5%BD%B9%E5%89%B2%E3%82%92%E6%8B%85%E3%81%86%E3%83%AD%E3%83%89%E3%83%97%E3%82%B7%E3%83%B3%E3%81%8C%E6%A9%9F%E8%83%BD%E3%81%97%E3%81%AA%E3%81%8F%E3%81%AA%E3%82%8A"
    }
  },
  {
    "id": "bdy-vitamin-b1-beriberi",
    "category": "からだ",
    "prompt": "糖質の代謝に不可欠で、不足すると\n「脚気」を引き起こすビタミンはどれ？",
    "choices": [
      "ビタミンA",
      "ビタミンD",
      "ビタミンB1",
      "ビタミンE"
    ],
    "answer": 2,
    "explanation": "ビタミンB1（チアミン）は糖質をエネルギーに変える補酵素として働き、不足すると末梢神経障害やむくみなどを伴う脚気を発症します。",
    "hint": "精白米中心の食事で不足しやすかった栄養素で、豚肉や玄米に豊富に含まれます。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「チアミン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%81%E3%82%A2%E3%83%9F%E3%83%B3#%E6%91%82%E5%8F%96%E6%99%82%E3%81%AE%E6%B3%A8%E6%84%8F:~:text=%E3%81%93%E3%81%86%E3%81%84%E3%81%A3%E3%81%9F%E5%A0%B4%E5%90%88%E3%81%AF%E3%80%81%E9%AB%98%E5%90%B8%E5%8F%8E%E7%8E%87%E3%81%AE%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3B1%E8%AA%98%E5%B0%8E%E4%BD%93%E3%82%92%E6%91%82%E5%8F%96%E3%81%99%E3%82%8B%E3%81%A8%E8%89%AF%E3%81%84%E3%80%82"
    }
  },
  {
    "id": "bdy-vitamin-c-scurvy",
    "category": "からだ",
    "prompt": "コラーゲン合成に必要で、不足すると\n「壊血病」を引き起こすビタミンはどれ？",
    "choices": [
      "ビタミンB12",
      "ビタミンC",
      "ビタミンD",
      "ビタミンK"
    ],
    "answer": 1,
    "explanation": "ヒトは体内でビタミンCを合成できず、極端に不足すると血管壁のコラーゲンが保てなくなり、歯ぐきや皮膚から出血する壊血病になります。",
    "hint": "大航海時代の船員たちを苦しめ、柑橘類をとることで予防できると知られた栄養素です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ビタミンC」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3C#%E5%A3%8A%E8%A1%80%E7%97%85%E3%81%AE%E9%98%B2%E6%AD%A2:~:text=%E3%82%B3%E3%83%A9%E3%83%BC%E3%82%B2%E3%83%B3%E3%81%8C%E5%90%88%E6%88%90%E3%81%95%E3%82%8C%E3%81%9A%E3%81%AB%E8%A1%80%E7%AE%A1%E3%81%8C%E3%82%82%E3%82%8D%E3%81%8F%E3%81%AA%E3%81%A3%E3%81%A6%E5%87%BA%E8%A1%80%E3%82%92%E8%B5%B7%E3%81%93%E3%81%99%E3%82%88%E3%81%86%E3%81%AB%E3%81%AA%E3%82%8B%EF%BC%88%E5%A3%8A%E8%A1%80%E7%97%85%EF%BC%89%E3%80%82"
    }
  },
  {
    "id": "bdy-vitamin-d-sunlight",
    "category": "からだ",
    "prompt": "日光（紫外線）を浴びることで皮膚でも合成され、\nカルシウム吸収を助けるビタミンはどれ？",
    "choices": [
      "ビタミンB1",
      "ビタミンC",
      "葉酸",
      "ビタミンD"
    ],
    "answer": 3,
    "explanation": "ビタミンDは小腸からのカルシウム吸収を促進して骨を丈夫に保ちます。魚類やきのこ類からとるほか、適度な日光浴でも体内で作られます。",
    "hint": "別名「太陽のビタミン」とも呼ばれ、骨の健康に深く関わる脂溶性ビタミンです。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ビタミンD」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3D#%E3%82%B5%E3%83%97%E3%83%AA%E3%83%A1%E3%83%B3%E3%83%88:~:text=%E6%97%A5%E5%85%89%E6%B5%B4%E3%81%AB%E3%82%88%E3%82%8B%E7%9A%AE%E8%86%9A%E3%81%A7%E3%81%AE%E5%90%88%E6%88%90%E3%81%8C%E4%B8%BB%E3%81%AA%E4%BE%9B%E7%B5%A6%E6%BA%90%E3%81%A7%E3%81%82%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "bdy-vitamin-k-clotting",
    "category": "からだ",
    "prompt": "血液の凝固に必要な因子の合成を助け、\n納豆に多く含まれるビタミンはどれ？",
    "choices": [
      "ビタミンK",
      "ビタミンA",
      "ビタミンB6",
      "ビタミンC"
    ],
    "answer": 0,
    "explanation": "ビタミンKは肝臓での血液凝固因子の合成や骨へのカルシウム定着に不可欠です。納豆菌が豊富に作るため納豆に多く含まれます。",
    "hint": "ドイツ語で血液凝固を意味する言葉の頭文字が名前に使われています。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ビタミンK」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3K#%E4%BD%93%E5%86%85%E5%8B%95%E6%85%8B:~:text=%E8%A1%80%E6%B6%B2%E5%87%9D%E5%9B%BA%E3%81%AB%E9%96%A2%E3%82%8F%E3%82%8B%E5%9B%A0%E5%AD%90%E3%82%92%E6%B4%BB%E6%80%A7%E5%8C%96%E3%81%99%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AB%E5%88%A9%E7%94%A8%E3%81%95%E3%82%8C%E3%82%8B%E3%81%BB%E3%81%8B"
    }
  },
  {
    "id": "bdy-fat-soluble-vitamins",
    "category": "からだ",
    "prompt": "水に溶けにくく油脂に溶けやすい\n「脂溶性ビタミン」4種類の組み合わせはどれ？",
    "choices": [
      "ビタミンA・B・C・D",
      "ビタミンB・C・E・K",
      "ビタミンA・D・E・K",
      "ビタミンA・C・D・E"
    ],
    "answer": 2,
    "explanation": "ビタミン全13種類のうち、脂溶性ビタミンはA・D・E・Kの4種類です。残りのビタミンB群とビタミンCは水溶性ビタミンに分類されます。",
    "hint": "「これだけ」という語呂合わせで覚えられる4種類で、ビタミンB群やCは水溶性です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ビタミン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3#%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3%E3%81%AE%E4%B8%80%E8%A6%A7:~:text=%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3%E3%81%AF%E8%84%82%E6%BA%B6%E6%80%A7%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3%E3%81%A8%E6%B0%B4%E6%BA%B6%E6%80%A7%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3%E3%81%AB%E5%88%86%E9%A1%9E%E3%81%95%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-iron-anemia",
    "category": "からだ",
    "prompt": "ヘモグロビンの材料となり、不足すると\n最も一般的な貧血の原因となるミネラルはどれ？",
    "choices": [
      "カリウム",
      "鉄",
      "ナトリウム",
      "マグネシウム"
    ],
    "answer": 1,
    "explanation": "体内の鉄の約7割は赤血球のヘモグロビンに存在します。不足すると酸素運搬能力が低下し、鉄欠乏性貧血を引き起こします。",
    "hint": "レバーや赤身肉、ホウレンソウなどに含まれる金属元素です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「鉄欠乏性貧血」",
      "url": "https://ja.wikipedia.org/wiki/%E9%89%84%E6%AC%A0%E4%B9%8F%E6%80%A7%E8%B2%A7%E8%A1%80#:~:text=%E4%BD%93%E5%86%85%E3%81%AB%E9%89%84%E3%81%8C%E4%B8%8D%E8%B6%B3%E3%81%99%E3%82%8B%E4%BA%8B%E3%81%AB%E3%82%88%E3%82%8A"
    }
  },
  {
    "id": "bdy-calcium-bone",
    "category": "からだ",
    "prompt": "ヒトの体内に最も多く存在するミネラルで、\n約99%が骨や歯にあるものはどれ？",
    "choices": [
      "鉄",
      "亜鉛",
      "カリウム",
      "カルシウム"
    ],
    "answer": 3,
    "explanation": "カルシウムは体重の約1.5〜2%を占める人体最大のミネラルで、約99%が骨と歯に蓄えられ、残り約1%が神経伝達や筋収縮に働きます。",
    "hint": "牛乳や小魚に豊富に含まれ、丈夫な骨格を作るのに欠かせない栄養素です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「カルシウム」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%AB%E3%83%AB%E3%82%B7%E3%82%A6%E3%83%A0#%E5%9C%B0%E7%90%83%E5%8C%96%E5%AD%A6:~:text=%E3%82%B5%E3%83%B3%E3%82%B4%E8%99%AB%E3%81%8C%E5%BD%A2%E6%88%90%E3%81%99%E3%82%8B%E5%A4%96%E9%AA%A8%E6%A0%BC%E3%81%AB%E7%94%B1%E6%9D%A5%E3%81%99%E3%82%8B%E3%82%B5%E3%83%B3%E3%82%B4%E7%A4%81%E3%81%AE%E5%AF%84%E4%B8%8E%E3%81%8C%E5%A4%A7%E3%81%8D%E3%81%84%E3%81%A8%E8%80%83%E3%81%88%E3%82%89%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-essential-amino-acids",
    "category": "からだ",
    "prompt": "体内で十分に合成できず食事からとる必要がある\nヒトの「必須アミノ酸」は通常何種類？",
    "choices": [
      "9種類",
      "5種類",
      "15種類",
      "20種類"
    ],
    "answer": 0,
    "explanation": "体のタンパク質を構成する20種類のアミノ酸のうち、リジンやロイシンなど9種類は体内で必要量を合成できない必須アミノ酸です。",
    "hint": "タンパク質を作るアミノ酸は全部で20種類あり、そのうち半分弱の1桁の数です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「必須アミノ酸」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BF%85%E9%A0%88%E3%82%A2%E3%83%9F%E3%83%8E%E9%85%B8#%E3%83%92%E3%83%88%E3%81%AE%E5%BF%85%E9%A0%88%E3%82%A2%E3%83%9F%E3%83%8E%E9%85%B8:~:text=%E3%83%92%E3%83%88%E3%81%A7%E3%81%AF%E3%80%81%E4%B8%80%E8%88%AC%E3%81%AB%E6%AC%A1%E3%81%AE8%E7%A8%AE%E3%81%AA%E3%81%84%E3%81%97%E3%83%92%E3%82%B9%E3%83%81%E3%82%B8%E3%83%B3%E3%82%92%E8%BF%BD%E5%8A%A0%E3%81%97%E3%81%9F9%E7%A8%AE%E9%A1%9E%E3%81%8C%E5%BF%85%E9%A0%88%E3%82%A2%E3%83%9F%E3%83%8E%E9%85%B8%E3%81%AB%E5%90%AB%E3%81%BE%E3%82%8C%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-three-major-nutrients",
    "category": "からだ",
    "prompt": "体のエネルギー源となる「三大栄養素」の\n正しい組み合わせはどれ？",
    "choices": [
      "ビタミン・ミネラル・食物繊維",
      "炭水化物・ビタミン・タンパク質",
      "炭水化物・脂質・タンパク質",
      "脂質・ミネラル・タンパク質"
    ],
    "answer": 2,
    "explanation": "炭水化物（糖質）・脂質・タンパク質はエネルギーを生み出す三大栄養素と呼ばれ、これにビタミンとミネラルを加えると五大栄養素になります。",
    "hint": "1グラムあたり4〜9キロカロリーのエネルギーを生み出す3つの栄養素です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「栄養素」",
      "url": "https://ja.wikipedia.org/wiki/%E6%A0%84%E9%A4%8A%E7%B4%A0#:~:text=%E8%9B%8B%E7%99%BD%E8%B3%AA%E3%80%81%E8%84%82%E8%82%AA%E3%80%81%E7%82%AD%E6%B0%B4%E5%8C%96%E7%89%A9%E3%81%AE%E4%B8%89%E5%A4%A7%E6%A0%84%E9%A4%8A%E7%B4%A0%E3%81%AE%E3%81%BB%E3%81%8B%E3%81%AB%E3%80%81%E7%84%A1%E6%A9%9F%E8%B3%AA%E3%80%81%E3%83%93%E3%82%BF%E3%83%9F%E3%83%B3%E3%81%AA%E3%81%A9%E4%BA%94%E5%A4%A7%E6%A0%84%E9%A4%8A%E7%B4%A0%E3%82%92%E6%8C%87%E3%81%99"
    }
  },
  {
    "id": "bdy-collagen-protein",
    "category": "からだ",
    "prompt": "皮膚や骨、軟骨などに広く含まれ、\n人体の全タンパク質の約3割を占めるものはどれ？",
    "choices": [
      "アルブミン",
      "コラーゲン",
      "アミラーゼ",
      "ペプシン"
    ],
    "answer": 1,
    "explanation": "コラーゲンは三重らせん構造をもつ丈夫な繊維状タンパク質で、皮膚の弾力や骨・腱・血管の強度を保つ土台となっています。",
    "hint": "ゼラチンの原料でもあり、肌のハリに関係するタンパク質としてよく知られます。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「コラーゲン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%A9%E3%83%BC%E3%82%B2%E3%83%B3#:~:text=%E4%B8%BB%E3%81%AB%E8%84%8A%E6%A4%8E%E5%8B%95%E7%89%A9%E3%81%AE%E7%9C%9F%E7%9A%AE%E3%80%81%E9%9D%B1%E5%B8%AF%E3%80%81%E8%85%B1%E3%80%81%E9%AA%A8%E3%80%81%E8%BB%9F%E9%AA%A8%E3%81%AA%E3%81%A9%E3%82%92%E6%A7%8B%E6%88%90%E3%81%99%E3%82%8B%E3%82%BF%E3%83%B3%E3%83%91%E3%82%AF%E8%B3%AA%E3%81%AE%E3%81%B2%E3%81%A8%E3%81%A4%E3%80%82"
    }
  },
  {
    "id": "bdy-human-chromosomes",
    "category": "からだ",
    "prompt": "ヒトの通常の体細胞1個に含まれる\n染色体の本数は合計で何本？",
    "choices": [
      "23本",
      "36本",
      "64本",
      "46本"
    ],
    "answer": 3,
    "explanation": "ヒトの体細胞には常染色体44本（22対）と性染色体2本（1対）の合計46本の染色体が含まれ、父母から23本ずつ受け継ぎます。",
    "hint": "精子と卵子にはそれぞれ23本ずつあり、受精するとその2倍になります。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「染色体」",
      "url": "https://ja.wikipedia.org/wiki/%E6%9F%93%E8%89%B2%E4%BD%93#%E3%83%92%E3%83%88%E3%81%AE%E6%9F%93%E8%89%B2%E4%BD%93:~:text=%E3%83%92%E3%83%88%E3%81%AE%E4%BD%93%E7%B4%B0%E8%83%9E%E3%81%AF%E5%90%88%E8%A8%8846%E6%9C%AC%EF%BC%8823%E5%AF%BE%EF%BC%89%E3%81%AE%E6%9F%93%E8%89%B2%E4%BD%93%E3%82%92%E6%8C%81%E3%81%A4%E3%80%82"
    }
  },
  {
    "id": "bdy-sex-chromosomes",
    "category": "からだ",
    "prompt": "ヒトの性染色体の組み合わせとして、\n一般的な男性と女性の組はどれ？",
    "choices": [
      "男性がXY、女性がXX",
      "男性がXX、女性がXY",
      "男性がYY、女性がXX",
      "男性がXY、女性がYY"
    ],
    "answer": 0,
    "explanation": "ヒトでは通常、卵子は必ずX染色体をもち、精子がX染色体をもてばXX（女性）、Y染色体をもてばXY（男性）になります。",
    "hint": "女性は同じ形の染色体が2本そろい、男性は異なる2種類の組み合わせになります。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「性染色体」",
      "url": "https://ja.wikipedia.org/wiki/%E6%80%A7%E6%9F%93%E8%89%B2%E4%BD%93#%E6%80%A7%E6%9F%93%E8%89%B2%E4%BD%93%E3%81%A8%E6%80%A7%E6%B1%BA%E5%AE%9A%E6%A7%98%E5%BC%8F:~:text=%E5%BD%A2%E6%85%8B%E3%81%AE%E9%9B%8C%E9%9B%84%E3%82%92%E6%B1%BA%E3%82%81%E3%82%8B%E7%82%B9%E3%81%8C,%E3%81%8C%E5%AD%98%E5%9C%A8%E3%81%99%E3%82%8B%E3%81%8C"
    }
  },
  {
    "id": "bdy-dna-double-helix",
    "category": "からだ",
    "prompt": "1953年にワトソンとクリックらが提唱した、\nDNAの基本的な立体構造はどれ？",
    "choices": [
      "一重環状構造",
      "三重平板構造",
      "二重らせん構造",
      "球状結晶構造"
    ],
    "answer": 2,
    "explanation": "DNAは2本のポリヌクレオチド鎖が塩基対で結びつきながらねじれた二重らせん構造をとり、遺伝情報の正確な複製を可能にしています。",
    "hint": "2本の鎖がらせん階段のようにねじれ合った有名な形です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「デオキシリボ核酸」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%87%E3%82%AA%E3%82%AD%E3%82%B7%E3%83%AA%E3%83%9C%E6%A0%B8%E9%85%B8#%E6%AD%B4%E5%8F%B2:~:text=%E3%83%AF%E3%83%88%E3%82%BD%E3%83%B3%E3%81%A8%E3%82%AF%E3%83%AA%E3%83%83%E3%82%AF%E3%81%AE%E4%BA%8C%E9%87%8D,%E4%B8%80%E9%80%A3%E3%81%AE5%E6%9C%AC%E3%81%AE%E8%AB%96%E6%96%87%E3%82%92%E6%8E%B2%E8%BC%89%E3%81%97%E3%81%9F"
    }
  },
  {
    "id": "bdy-mitochondria-atp",
    "category": "からだ",
    "prompt": "細胞内で酸素を使って栄養素を分解し、\nエネルギー物質ATPを作る細胞小器官はどれ？",
    "choices": [
      "ゴルジ体",
      "ミトコンドリア",
      "リソソーム",
      "中心体"
    ],
    "answer": 1,
    "explanation": "ミトコンドリアは「細胞の発電所」とも呼ばれ、細胞呼吸によって生命活動のエネルギー通貨であるATPの大部分を産生します。",
    "hint": "独自のDNAをもっており、大昔に別の細菌が細胞に共生した起源説でも知られます。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ミトコンドリア」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9F%E3%83%88%E3%82%B3%E3%83%B3%E3%83%89%E3%83%AA%E3%82%A2#%E3%81%8C%E3%82%93%E3%81%A8%E3%83%9F%E3%83%88%E3%82%B3%E3%83%B3%E3%83%89%E3%83%AA%E3%82%A2:~:text=%E3%82%80%E3%81%97%E3%82%8D%E8%A7%A3%E7%B3%96%E7%B3%BB%E3%81%AB%E3%82%88%E3%82%8B%E3%82%A8%E3%83%8D%E3%83%AB%E3%82%AE%E3%83%BC%E7%94%A3%E7%94%9F%E3%81%AB%E4%BE%9D%E5%AD%98%E3%81%99%E3%82%8B%E7%B4%B0%E8%83%9E%E3%81%AF"
    }
  },
  {
    "id": "bdy-ribosome-protein",
    "category": "からだ",
    "prompt": "細胞内にあり、mRNAの遺伝情報をもとに\nタンパク質を合成する小さな器官はどれ？",
    "choices": [
      "リソソーム",
      "ペルオキシソーム",
      "中心小体",
      "リボソーム"
    ],
    "answer": 3,
    "explanation": "リボソームはRNAとタンパク質からなる粒子で、mRNAの塩基配列を読み取りながらアミノ酸を順につなげてタンパク質を組み立てます。",
    "hint": "リボ核酸（RNA）に由来する名前をもつ、タンパク質の組み立て工場です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「リボソーム」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%AA%E3%83%9C%E3%82%BD%E3%83%BC%E3%83%A0#%E6%A6%82%E8%A6%81:~:text=%E7%89%B9%E5%AE%9A%E3%81%AE%E3%82%BF%E3%83%B3%E3%83%91%E3%82%AF%E8%B3%AA%E3%82%92%E7%94%9F%E6%88%90%E3%81%99%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AE%E6%AD%A3%E3%81%97%E3%81%84%E3%82%A2%E3%83%9F%E3%83%8E%E9%85%B8%E3%81%AE%E9%85%8D%E5%88%97%E3%82%92%E6%B1%BA%E5%AE%9A%E3%81%99%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-ips-cell-yamanaka",
    "category": "からだ",
    "prompt": "体細胞からさまざまな組織に分化できる\n「iPS細胞」を開発した日本の科学者は誰？",
    "choices": [
      "山中伸弥",
      "大村智",
      "本庶佑",
      "大隅良典"
    ],
    "answer": 0,
    "explanation": "山中伸弥は体細胞に4つの遺伝子を導入して初期化し、多様な細胞へ分化できるiPS細胞を作製した功績で2012年にノーベル賞を受賞しました。",
    "hint": "京都大学で人工多能性幹細胞の研究を率い、2012年にノーベル生理学・医学賞を受けました。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「人工多能性幹細胞」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BA%BA%E5%B7%A5%E5%A4%9A%E8%83%BD%E6%80%A7%E5%B9%B9%E7%B4%B0%E8%83%9E#:~:text=%E5%B1%B1%E4%B8%AD%E4%BC%B8%E5%BC%A5%E7%8E%87%E3%81%84%E3%82%8B%E4%BA%AC%E9%83%BD%E5%A4%A7%E5%AD%A6%E3%81%AE,%E3%81%8B%E3%82%89%E5%88%9D%E3%82%81%E3%81%A6%E4%BD%9C%E3%82%89%E3%82%8C%E3%81%9F%E3%80%82"
    }
  },
  {
    "id": "bdy-body-water-ratio",
    "category": "からだ",
    "prompt": "健康な成人の体重に占める水分（体液）の\n割合は、おおよそどれくらい？",
    "choices": [
      "約20%",
      "約40%",
      "約60%",
      "約90%"
    ],
    "answer": 2,
    "explanation": "成人の体の約60%は水分で構成され、細胞内液と細胞外液に分かれています。新生児では約70〜80%と高く、加齢とともにやや減少します。",
    "hint": "体重の半分より少し多く、3分の2弱ほどを水分が占めています。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「体液」",
      "url": "https://ja.wikipedia.org/wiki/%E4%BD%93%E6%B6%B2#%E4%BD%93%E6%B6%B2%E9%87%8F:~:text=%E3%83%92%E3%83%88%E3%81%AE%E6%88%90%E4%BA%BA%E7%94%B7%E6%80%A7%E3%81%AB%E3%81%8A%E3%81%84%E3%81%A6%E3%80%81%E5%81%A5%E5%B8%B8%E6%99%82%E3%81%AE%E5%85%A8%E4%BD%93%E6%B6%B2%EF%BC%88%E7%B4%B0%E8%83%9E%E5%86%85%E6%B6%B2%EF%BC%8B%E7%B4%B0%E8%83%9E%E5%A4%96%E6%B6%B2%EF%BC%89%E3%81%AF%E4%BD%93%E9%87%8D%E3%81%AE60%25%E3%82%92%E5%8D%A0%E3%82%81%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-umbilical-cord",
    "category": "からだ",
    "prompt": "母親の胎盤と胎児を結び、酸素や栄養を運ぶ\n「へその緒」の正式な医学用語はどれ？",
    "choices": [
      "羊膜",
      "臍帯",
      "卵管",
      "絨毛"
    ],
    "answer": 1,
    "explanation": "臍帯（さいたい）は胎盤と胎児のへそを結ぶ長さ約50センチメートルの管で、内部を通る血管によって栄養の供給と老廃物の排出を担います。",
    "hint": "「へそ」を意味する難しい漢字に「帯」をつけた熟語です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「臍帯」",
      "url": "https://ja.wikipedia.org/wiki/%E8%87%8D%E5%B8%AF#:~:text=%E8%83%8E%E5%85%90%E3%81%A8%E8%83%8E%E7%9B%A4%E3%81%A8%E3%82%92%E7%B9%8B%E3%81%90%E7%99%BD%E3%81%84%E7%AE%A1%E7%8A%B6%E3%81%AE%E7%B5%84%E7%B9%94%E3%80%82"
    }
  },
  {
    "id": "bdy-stethoscope-laennec",
    "category": "からだ",
    "prompt": "1816年にフランスの医師ラエンネックが考案した、\n心音や呼吸音を聴く医療器具はどれ？",
    "choices": [
      "血圧計",
      "体温計",
      "内視鏡",
      "聴診器"
    ],
    "answer": 3,
    "explanation": "ルネ・ラエンネックは患者の胸に直接耳を当てるのを避けるため紙を丸めて音を聴いたことがきっかけで、木製の筒状の聴診器を発明しました。",
    "hint": "診察室で医師が首から下げ、胸や背中に当てて使う定番の器具です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「聴診器」",
      "url": "https://ja.wikipedia.org/wiki/%E8%81%B4%E8%A8%BA%E5%99%A8#%E6%AD%B4%E5%8F%B2:~:text=%E3%83%95%E3%83%A9%E3%83%B3%E3%82%B9%E3%81%AE%E5%8C%BB%E5%B8%AB%E3%83%AB%E3%83%8D%E3%83%BB%E3%83%A9%E3%82%A8%E3%83%B3%E3%83%8D%E3%83%83%E3%82%AF%E3%81%8C"
    }
  },
  {
    "id": "bdy-xray-roentgen",
    "category": "からだ",
    "prompt": "1895年にレントゲンが発見し、人体内部の\n骨などを撮影する診断に革命を起こした放射線は？",
    "choices": [
      "X線",
      "α線",
      "β線",
      "赤外線"
    ],
    "answer": 0,
    "explanation": "ヴィルヘルム・レントゲンは正体不明の未知の光線という意味でX線と名付け、妻の手の骨を撮影した写真が世界中に衝撃を与えました。",
    "hint": "数学で「未知数」を表すアルファベット1文字が名前に使われています。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「X線」",
      "url": "https://ja.wikipedia.org/wiki/X%E7%B7%9A#:~:text=1895%E5%B9%B411%E6%9C%888%E6%97%A5"
    }
  },
  {
    "id": "bdy-penicillin-fleming",
    "category": "からだ",
    "prompt": "1928年にアレクサンダー・フレミングが\nアオカビから発見した世界初の抗生物質はどれ？",
    "choices": [
      "ストレプトマイシン",
      "アスピリン",
      "ペニシリン",
      "インスリン"
    ],
    "answer": 2,
    "explanation": "フレミングは培養皿に混入したアオカビの周囲で細菌が溶けているのに気づきペニシリンを発見、感染症治療の歴史を大きく変えました。",
    "hint": "アオカビの学名「ペニシリウム」に由来する名前をもつ薬です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ペニシリン」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9A%E3%83%8B%E3%82%B7%E3%83%AA%E3%83%B3#:~:text=1928%E5%B9%B4%E3%81%AB%E3%82%A4%E3%82%AE%E3%83%AA%E3%82%B9%E3%83%BB%E3%82%B9%E3%82%B3%E3%83%83%E3%83%88%E3%83%A9%E3%83%B3%E3%83%89,%E4%B8%96%E7%95%8C%E3%81%A7%E5%88%9D%E3%81%AE%E6%8A%97%E7%94%9F%E7%89%A9%E8%B3%AA%E3%81%A7%E3%81%82%E3%82%8B%E3%80%82"
    }
  },
  {
    "id": "bdy-jenner-smallpox",
    "category": "からだ",
    "prompt": "1796年に牛痘を接種して天然痘を予防する\n種痘法を確立したイギリスの医師は誰？",
    "choices": [
      "ウィリアム・ハーヴェイ",
      "エドワード・ジェンナー",
      "ジョゼフ・リスター",
      "ジョン・スノウ"
    ],
    "answer": 1,
    "explanation": "エドワード・ジェンナーは牛の病気である牛痘にかかった人が天然痘にかかりにくい点に着目して種痘法を開発し、予防接種の礎を築きました。",
    "hint": "天然痘撲滅の第一歩を開いた「免疫学の父」として知られる人物です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「エドワード・ジェンナー」",
      "url": "https://ja.wikipedia.org/wiki/%E3%82%A8%E3%83%89%E3%83%AF%E3%83%BC%E3%83%89%E3%83%BB%E3%82%B8%E3%82%A7%E3%83%B3%E3%83%8A%E3%83%BC#%E7%B5%8C%E6%AD%B4:~:text=%E5%A4%A9%E7%84%B6%E7%97%98%E3%81%AB%E5%AF%BE%E3%81%99%E3%82%8B%E4%BA%88%E9%98%B2%E6%8E%A5%E7%A8%AE%E3%81%AF"
    }
  },
  {
    "id": "bdy-bmi-formula",
    "category": "からだ",
    "prompt": "肥満や痩せの目安として使われる\n体格指数「BMI」の正しい計算式はどれ？",
    "choices": [
      "体重(kg) ÷ 身長(m)",
      "身長(cm) ÷ 体重(kg)",
      "体重(kg) × 身長(m)の2乗",
      "体重(kg) ÷ 身長(m)の2乗"
    ],
    "answer": 3,
    "explanation": "BMI（Body Mass Index）は体重(kg)を身長(m)の2乗で割って算出します。日本肥満学会では22を標準値、25以上を肥満としています。",
    "hint": "体重を身長（メートル単位）で「2回」割って求める計算式です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「ボディマス指数」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%9C%E3%83%87%E3%82%A3%E3%83%9E%E3%82%B9%E6%8C%87%E6%95%B0#:~:text=Body%20Mass%20Index%E3%81%AB%E3%81%AF%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%81%AE%E5%AE%9A%E8%A8%B3%E3%81%8C%E5%AD%98%E5%9C%A8%E3%81%9B%E3%81%9A"
    }
  },
  {
    "id": "bdy-ecg-heart",
    "category": "からだ",
    "prompt": "心臓の拍動にともなう微弱な電気信号を\n波形として記録する検査はどれ？",
    "choices": [
      "心電図",
      "脳波検査",
      "筋電図",
      "超音波検査"
    ],
    "answer": 0,
    "explanation": "心電図（ECG）は手足や胸に電極を貼り、心筋の収縮を引き起こす電気的変化を波形として記録することで不整脈や心筋梗塞を調べます。",
    "hint": "病院のモニターでピッピッと山なりの波を描くおなじみの検査です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「心電図」",
      "url": "https://ja.wikipedia.org/wiki/%E5%BF%83%E9%9B%BB%E5%9B%B3#%E8%83%B8%E9%83%A8%E8%AA%98%E5%B0%8E:~:text=%E5%BF%83%E8%87%93%E3%82%92%E6%B0%B4%E5%B9%B3%E3%81%AB%E5%88%87%E3%81%A3%E3%81%9F%E6%96%AD%E9%9D%A2%E3%81%A7%E3%81%AE%E9%9B%BB%E6%B0%97%E4%BF%A1%E5%8F%B7%E3%81%AE%E6%96%B9%E5%90%91%E3%82%92%E8%A6%B3%E5%AF%9F%E3%81%99%E3%82%8B%E3%81%BB%E3%81%8B"
    }
  },
  {
    "id": "bdy-pulse-oximeter",
    "category": "からだ",
    "prompt": "指先などに挟んで光を通すことで、\n血中酸素飽和度（SpO2）を測る装置はどれ？",
    "choices": [
      "スパイロメーター",
      "ネブライザー",
      "パルスオキシメーター",
      "マンシェット"
    ],
    "answer": 2,
    "explanation": "パルスオキシメーターは日本の技術者・青柳卓雄が原理を発明し、採血せずに赤色光と赤外光で動脈血の酸素飽和度と脈拍数を測れます。",
    "hint": "脈拍数と血中の酸素の割合を同時に測定できるクリップ型の医療機器です。",
    "art": "heart",
    "reference": {
      "title": "Wikipedia「パルスオキシメーター」",
      "url": "https://ja.wikipedia.org/wiki/%E3%83%91%E3%83%AB%E3%82%B9%E3%82%AA%E3%82%AD%E3%82%B7%E3%83%A1%E3%83%BC%E3%82%BF%E3%83%BC#:~:text=%E3%81%A8%E3%81%AF%E3%80%81%E7%9A%AE%E8%86%9A%E3%82%92%E9%80%9A%E3%81%97%E3%81%A6%E5%8B%95%E8%84%88%E8%A1%80%E9%85%B8%E7%B4%A0%E9%A3%BD%E5%92%8C%E5%BA%A6%EF%BC%88SpO2%EF%BC%89%E3%81%A8%E8%84%88%E6%8B%8D%E6%95%B0%E3%82%92%E6%B8%AC%E5%AE%9A%E3%81%99%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AE%E8%A3%85%E7%BD%AE"
    }
  }
]
