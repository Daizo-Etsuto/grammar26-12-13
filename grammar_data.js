const GRAMMAR_DATA = [
  {
    "id": 1,
    "category": "①書き換え",
    "origNo": 1,
    "question": "Could you open the window?\nWould you mind (       ) the window?",
    "answer1": "opening",
    "distractors1": [
      "open",
      "to open",
      "opened"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "Would you mind ～ing? は「～していただけませんか」。mind の後ろは動名詞。\n「窓を開けていただけませんか。」"
  },
  {
    "id": 2,
    "category": "①書き換え",
    "origNo": 2,
    "question": "What is the meaning of this word?\nWhat does this word (       )?",
    "answer1": "mean",
    "distractors1": [
      "means",
      "meaning",
      "meant"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "the meaning of ～（～の意味）を動詞 mean（意味する）で表す。does の後ろは原形。\n「この単語はどういう意味ですか。」"
  },
  {
    "id": 3,
    "category": "①書き換え",
    "origNo": 3,
    "question": "It was raining hard, but we went out.\n(       ) it was raining hard, we went out.",
    "answer1": "Although",
    "distractors1": [
      "Because",
      "However",
      "If"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "although は「～だけれども」。but を使った逆接を従属節で表す。Though も可。\n「雨が激しく降っていましたが、私たちは外出しました。」"
  },
  {
    "id": 4,
    "category": "①書き換え",
    "origNo": 4,
    "question": "She speaks both English and French.\nShe speaks French as (       ) as English.",
    "answer1": "well",
    "distractors1": [
      "good",
      "better",
      "best"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "as well as ～ は「～に加えて」。both A and B とほぼ同じ内容を表す。\n「彼女は英語もフランス語も話します。」"
  },
  {
    "id": 5,
    "category": "①書き換え",
    "origNo": 5,
    "question": "The box is so heavy that I cannot carry it.\nThe box is (       ) heavy for me to carry.",
    "answer1": "too",
    "distractors1": [
      "so",
      "very",
      "enough"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "so ～ that ... cannot は too ～ for 人 to do（人には～すぎて…できない）で表せる。\n「その箱は重すぎて私には運べません。」"
  },
  {
    "id": 6,
    "category": "①書き換え",
    "origNo": 6,
    "question": "He is so tall that he can reach the shelf.\nHe is tall (       ) to reach the shelf.",
    "answer1": "enough",
    "distractors1": [
      "too",
      "so",
      "very"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "形容詞＋enough＋to do は「…できるほど～だ」。enough は形容詞の後ろ。\n「彼は棚に手が届くほど背が高いです。」"
  },
  {
    "id": 7,
    "category": "①書き換え",
    "origNo": 7,
    "question": "I last saw her three years ago.\nI have not seen her (       ) three years.",
    "answer1": "for",
    "distractors1": [
      "since",
      "ago",
      "in"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "現在完了の否定で、最後に会ってからの期間を表す。for＋期間。\n「私は3年間彼女に会っていません。」"
  },
  {
    "id": 8,
    "category": "①書き換え",
    "origNo": 8,
    "question": "My father bought this car ten years ago.\nMy father has (       ) this car for ten years.",
    "answer1": "had",
    "distractors1": [
      "bought",
      "have",
      "having"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "buy は一時的な動作。所有の継続は have の現在完了 has had で表す。\n「父は10年前にこの車を買い、今も所有しています。」"
  },
  {
    "id": 9,
    "category": "①書き換え",
    "origNo": 9,
    "question": "It took me an hour to finish my homework.\nI (       ) an hour finishing my homework.",
    "answer1": "spent",
    "distractors1": [
      "took",
      "spend",
      "spending"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "spend＋時間＋～ing は「～するのに時間を費やす」。過去形 spent を用いる。\n「私は宿題を終えるのに1時間かかりました。」"
  },
  {
    "id": 10,
    "category": "①書き換え",
    "origNo": 10,
    "question": "Please tell me how I should use this machine.\nPlease tell me how (       ) use this machine.",
    "answer1": "to",
    "distractors1": [
      "for",
      "should",
      "can"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "how to do は「…の仕方」。疑問詞＋主語＋should＋動詞を疑問詞＋不定詞に書き換える。\n「この機械の使い方を教えてください。」"
  },
  {
    "id": 11,
    "category": "①書き換え",
    "origNo": 11,
    "question": "I do not know the boy who is standing over there.\nI do not know the boy (       ) over there.",
    "answer1": "standing",
    "distractors1": [
      "stand",
      "to stand",
      "stood"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "who is standing を現在分詞 standing に置き換え、直前の the boy を修飾する。\n「私は向こうに立っている少年を知りません。」"
  },
  {
    "id": 12,
    "category": "①書き換え",
    "origNo": 12,
    "question": "This is a picture which was painted by my sister.\nThis is a picture (       ) by my sister.",
    "answer1": "painted",
    "distractors1": [
      "paint",
      "painting",
      "to paint"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "which was painted を過去分詞 painted に置き換える。絵は描かれる側なので過去分詞。\n「これは私の姉（妹）が描いた絵です。」"
  },
  {
    "id": 13,
    "category": "①書き換え",
    "origNo": 13,
    "question": "No other mountain in Japan is as high as Mt. Fuji.\nMt. Fuji is (       ) than any other mountain in Japan.",
    "answer1": "higher",
    "distractors1": [
      "high",
      "highest",
      "more high"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "比較級＋than any other＋単数名詞で最上級と同じ内容を表す。\n「富士山は日本で最も高い山です。」"
  },
  {
    "id": 14,
    "category": "①書き換え",
    "origNo": 14,
    "question": "Tom is not as old as Ken.\nKen is (       ) than Tom.",
    "answer1": "older",
    "distractors1": [
      "old",
      "oldest",
      "more old"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "not as ～ as は「…ほど～ではない」。比較の主語を入れ替え、比較級で表す。\n「ケンはトムより年上です。」"
  },
  {
    "id": 15,
    "category": "①書き換え",
    "origNo": 15,
    "question": "You must not enter this room.\nYou are not (       ) to enter this room.",
    "answer1": "allowed",
    "distractors1": [
      "allow",
      "allowing",
      "to allow"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "be allowed to do は「…することを許されている」。否定形で禁止を表す。\n「この部屋に入ってはいけません。」"
  },
  {
    "id": 16,
    "category": "①書き換え",
    "origNo": 16,
    "question": "She was absent from school because she was ill.\nShe was absent from school because (       ) her illness.",
    "answer1": "of",
    "distractors1": [
      "for",
      "to",
      "from"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "because の後ろは節、because of の後ろは名詞（句）。her illness は名詞句。\n「彼女は病気のため学校を休みました。」"
  },
  {
    "id": 17,
    "category": "①書き換え",
    "origNo": 17,
    "question": "If you do not hurry, you will miss the train.\n(       ) you hurry, you will miss the train.",
    "answer1": "Unless",
    "distractors1": [
      "If",
      "Although",
      "Because"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "unless は「～しない限り」で if ... not に相当する。\n「急がないと電車に乗り遅れますよ。」"
  },
  {
    "id": 18,
    "category": "①書き換え",
    "origNo": 18,
    "question": "I got up early so that I could catch the first train.\nI got up early in (       ) to catch the first train.",
    "answer1": "order",
    "distractors1": [
      "case",
      "fact",
      "time"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "in order to do は「…するために」。主節と目的を表す節の主語が同じ場合に使える。\n「私は始発電車に乗るために早起きしました。」"
  },
  {
    "id": 19,
    "category": "①書き換え",
    "origNo": 19,
    "question": "My mother made me clean my room.\nI was made (       ) clean my room by my mother.",
    "answer1": "to",
    "distractors1": [
      "for",
      "at",
      "with"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "使役動詞 make の能動態では原形不定詞、受動態では to 不定詞を使う。\n「私は母に自分の部屋を掃除させられました。」"
  },
  {
    "id": 20,
    "category": "①書き換え",
    "origNo": 20,
    "question": "The news surprised everyone in the room.\nEveryone in the room was (       ) at the news.",
    "answer1": "surprised",
    "distractors1": [
      "surprise",
      "surprising",
      "to surprise"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "surprise は「驚かせる」。be surprised at ～ は「～に驚く」で、感情を受ける人を主語にする。\n「その知らせに部屋にいた全員が驚きました。」"
  },
  {
    "id": 21,
    "category": "①書き換え",
    "origNo": 21,
    "question": "He is a good swimmer.\nHe swims (       ).",
    "answer1": "well",
    "distractors1": [
      "good",
      "better",
      "best"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "good swimmer を動詞 swim と副詞 well で表す。\n「彼は泳ぐのが上手です。」"
  },
  {
    "id": 22,
    "category": "①書き換え",
    "origNo": 22,
    "question": "I hope to see you again soon.\nI am looking forward to (       ) you again soon.",
    "answer1": "seeing",
    "distractors1": [
      "see",
      "to see",
      "saw"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "look forward to の to は前置詞なので動名詞を続ける。\n「また近いうちにあなたに会えることを楽しみにしています。」"
  },
  {
    "id": 23,
    "category": "①書き換え",
    "origNo": 23,
    "question": "She said nothing at the meeting.\nShe did not say (       ) at the meeting.",
    "answer1": "anything",
    "distractors1": [
      "nothing",
      "something",
      "everything"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "nothing は not ... anything に相当する。\n「彼女は会議で何も言いませんでした。」"
  },
  {
    "id": 24,
    "category": "①書き換え",
    "origNo": 24,
    "question": "He is proud of his son.\nHe takes (       ) in his son.",
    "answer1": "pride",
    "distractors1": [
      "proud",
      "care",
      "part"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "take pride in は be proud of と同義。\n「彼は息子を誇りに思っています。」"
  },
  {
    "id": 25,
    "category": "①書き換え",
    "origNo": 25,
    "question": "We must protect the environment.\nThe environment must be (       ) by us.",
    "answer1": "protected",
    "distractors1": [
      "protect",
      "protecting",
      "to protect"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "助動詞の受動態は must be＋過去分詞。\n「私たちは環境を守らなければなりません。」"
  },
  {
    "id": 26,
    "category": "①書き換え",
    "origNo": 26,
    "question": "I prefer tea to coffee.\nI like tea (       ) than coffee.",
    "answer1": "better",
    "distractors1": [
      "good",
      "best",
      "well"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "prefer A to B は like A better than B に相当。\n「私はコーヒーより紅茶のほうが好きです。」"
  },
  {
    "id": 27,
    "category": "①書き換え",
    "origNo": 27,
    "question": "I have never read such an interesting book before.\nThis is the (       ) interesting book I have ever read.",
    "answer1": "most",
    "distractors1": [
      "more",
      "much",
      "very"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "現在完了の経験と最上級を組み合わせる。\n「これは私が今まで読んだ中で最も面白い本です。」"
  },
  {
    "id": 28,
    "category": "①書き換え",
    "origNo": 28,
    "question": "She began studying English in 2020 and still studies it.\nShe has studied English (       ) 2020.",
    "answer1": "since",
    "distractors1": [
      "for",
      "from",
      "in"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "since＋起点で継続を表す。\n「彼女は2020年からずっと英語を勉強しています。」"
  },
  {
    "id": 29,
    "category": "①書き換え",
    "origNo": 29,
    "question": "He left without saying goodbye.\nHe left and did not (       ) goodbye.",
    "answer1": "say",
    "distractors1": [
      "said",
      "saying",
      "to say"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "without＋動名詞は「～せずに」。\n「彼はさよならも言わずに立ち去りました。」"
  },
  {
    "id": 30,
    "category": "①書き換え",
    "origNo": 30,
    "question": "I could not help laughing at his joke.\nI could not (       ) laughing at his joke.",
    "answer1": "stop",
    "distractors1": [
      "stopped",
      "stopping",
      "to stop"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "cannot help ～ing は笑いを抑えられないことを表す。\n「私は彼の冗談に笑わずにはいられませんでした。」"
  },
  {
    "id": 31,
    "category": "①書き換え",
    "origNo": 31,
    "question": "Please remember to lock the door.\nPlease do not (       ) to lock the door.",
    "answer1": "forget",
    "distractors1": [
      "forgot",
      "forgetting",
      "to forget"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "remember to do は忘れずにすること。\n「忘れずにドアに鍵をかけてください。」"
  },
  {
    "id": 32,
    "category": "①書き換え",
    "origNo": 32,
    "question": "She resembles her mother.\nShe takes (       ) her mother.",
    "answer1": "after",
    "distractors1": [
      "for",
      "off",
      "up"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "take after は「～に似ている」。\n「彼女は母親に似ています。」"
  },
  {
    "id": 33,
    "category": "①書き換え",
    "origNo": 33,
    "question": "He is interested in science.\nHe has an (       ) in science.",
    "answer1": "interest",
    "distractors1": [
      "interesting",
      "interested",
      "interests"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "have an interest in は興味を持つこと。\n「彼は科学に興味があります。」"
  },
  {
    "id": 34,
    "category": "①書き換え",
    "origNo": 34,
    "question": "I was unable to answer the question.\nI (       ) not answer the question.",
    "answer1": "could",
    "distractors1": [
      "can",
      "was",
      "would"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "be unable to は cannot の意味。\n「私はその質問に答えることができませんでした。」"
  },
  {
    "id": 35,
    "category": "①書き換え",
    "origNo": 35,
    "question": "The teacher gave me some advice.\nI was (       ) some advice by the teacher.",
    "answer1": "given",
    "distractors1": [
      "give",
      "gave",
      "giving"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "間接目的語を主語にした受動態。\n「私は先生からいくつか助言をもらいました。」"
  },
  {
    "id": 36,
    "category": "①書き換え",
    "origNo": 36,
    "question": "What a beautiful flower this is!\nHow (       ) this flower is!",
    "answer1": "beautiful",
    "distractors1": [
      "beauty",
      "beautifully",
      "more beautiful"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "How＋形容詞＋主語＋動詞の感嘆文。\n「これはなんて美しい花なのでしょう。」"
  },
  {
    "id": 37,
    "category": "①書き換え",
    "origNo": 37,
    "question": "She is used to getting up early.\nShe is accustomed to (       ) up early.",
    "answer1": "getting",
    "distractors1": [
      "get",
      "to get",
      "got"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "be accustomed to の to は前置詞。\n「彼女は早起きすることに慣れています。」"
  },
  {
    "id": 38,
    "category": "①書き換え",
    "origNo": 38,
    "question": "He succeeded in passing the exam.\nHe managed to (       ) the exam.",
    "answer1": "pass",
    "distractors1": [
      "passing",
      "passed",
      "to pass"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "manage to do は何とか成功すること。\n「彼は何とか試験に合格しました。」"
  },
  {
    "id": 39,
    "category": "①書き換え",
    "origNo": 39,
    "question": "I want you to stay here.\nI would (       ) you to stay here.",
    "answer1": "like",
    "distractors1": [
      "want",
      "hope",
      "wish"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "would like 人 to do は希望を丁寧に表す。\n「私はあなたにここにいてほしいです。」"
  },
  {
    "id": 40,
    "category": "①書き換え",
    "origNo": 40,
    "question": "He may be right.\nIt is (       ) that he is right.",
    "answer1": "possible",
    "distractors1": [
      "possibly",
      "possibility",
      "impossible"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "may の可能性を possible で表す。\n「彼は正しいかもしれません。」"
  },
  {
    "id": 41,
    "category": "①書き換え",
    "origNo": 41,
    "question": "The meeting was put off until Friday.\nThe meeting was (       ) until Friday.",
    "answer1": "postponed",
    "distractors1": [
      "postpone",
      "postponing",
      "to postpone"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "put off は postpone と同義。\n「会議は金曜日まで延期されました。」"
  },
  {
    "id": 42,
    "category": "①書き換え",
    "origNo": 42,
    "question": "I am certain that she will come.\nI am (       ) that she will come.",
    "answer1": "sure",
    "distractors1": [
      "surely",
      "certainly",
      "clear"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "be sure that は確信を表す。\n「私は彼女が来ると確信しています。」"
  },
  {
    "id": 43,
    "category": "①書き換え",
    "origNo": 43,
    "question": "He went to London by air.\nHe (       ) to London.",
    "answer1": "flew",
    "distractors1": [
      "fly",
      "flying",
      "flown"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "by air は飛行機での移動。fly の過去形は flew。\n「彼は飛行機でロンドンへ行きました。」"
  },
  {
    "id": 44,
    "category": "①書き換え",
    "origNo": 44,
    "question": "She arrived at the station at noon.\nShe (       ) the station at noon.",
    "answer1": "reached",
    "distractors1": [
      "reach",
      "reaching",
      "to reach"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "reach は他動詞なので at は不要。\n「彼女は正午に駅に着きました。」"
  },
  {
    "id": 45,
    "category": "①書き換え",
    "origNo": 45,
    "question": "I have no idea what he means.\nI do not (       ) what he means.",
    "answer1": "know",
    "distractors1": [
      "knew",
      "known",
      "knowing"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "have no idea は知らないことを表す。\n「私は彼が何を意味しているのか分かりません。」"
  },
  {
    "id": 46,
    "category": "①書き換え",
    "origNo": 46,
    "question": "He is responsible for this project.\nHe is in (       ) of this project.",
    "answer1": "charge",
    "distractors1": [
      "care",
      "favor",
      "front"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "in charge of は担当・責任を表す。\n「彼はこのプロジェクトの責任者です。」"
  },
  {
    "id": 47,
    "category": "①書き換え",
    "origNo": 47,
    "question": "We discussed the problem yesterday.\nWe talked (       ) the problem yesterday.",
    "answer1": "about",
    "distractors1": [
      "with",
      "to",
      "for"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "discuss は他動詞、talk about は前置詞が必要。\n「私たちは昨日その問題について話し合いました。」"
  },
  {
    "id": 48,
    "category": "①書き換え",
    "origNo": 48,
    "question": "The glass is full of water.\nThe glass is filled (       ) water.",
    "answer1": "with",
    "distractors1": [
      "of",
      "by",
      "in"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "be filled with は「～で満たされている」。\n「そのコップは水でいっぱいです。」"
  },
  {
    "id": 49,
    "category": "①書き換え",
    "origNo": 49,
    "question": "I am satisfied with the result.\nI am (       ) with the result.",
    "answer1": "pleased",
    "distractors1": [
      "please",
      "pleasing",
      "to please"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "be pleased with は結果への満足を表す。\n「私はその結果に満足しています。」"
  },
  {
    "id": 50,
    "category": "①書き換え",
    "origNo": 50,
    "question": "He did his best to win the race.\nHe tried his (       ) to win the race.",
    "answer1": "hardest",
    "distractors1": [
      "hard",
      "harder",
      "hardly"
    ],
    "answer2": null,
    "distractors2": null,
    "explanation": "try one's hardest は最大限努力すること。\n「彼はその競走に勝つために全力を尽くしました。」"
  },
  {
    "id": 51,
    "category": "①書き換え",
    "origNo": 51,
    "question": "She is too young to travel alone.\nShe is not (       ) (       ) to travel alone.",
    "answer1": "old",
    "distractors1": [
      "young",
      "older",
      "oldest"
    ],
    "answer2": "enough",
    "distractors2": [
      "too",
      "so",
      "very"
    ],
    "explanation": "too young を not old enough で表す。\n「彼女は幼すぎて一人で旅行できません。」"
  },
  {
    "id": 52,
    "category": "①書き換え",
    "origNo": 52,
    "question": "He is taller than all the other boys in his class.\nHe is (       ) (       ) boy in his class.",
    "answer1": "the",
    "distractors1": [
      "a",
      "an",
      "most"
    ],
    "answer2": "tallest",
    "distractors2": [
      "tall",
      "taller",
      "more tall"
    ],
    "explanation": "比較級＋all the other を最上級にする。\n「彼はクラスの男子の中で最も背が高いです。」"
  },
  {
    "id": 53,
    "category": "①書き換え",
    "origNo": 53,
    "question": "I have never seen a more beautiful sunset.\nThis is the most beautiful sunset I have (       ) (       ).",
    "answer1": "ever",
    "distractors1": [
      "never",
      "already",
      "yet"
    ],
    "answer2": "seen",
    "distractors2": [
      "see",
      "saw",
      "seeing"
    ],
    "explanation": "否定と比較級を最上級と経験の現在完了に変える。\n「これは私が今まで見た中で最も美しい夕焼けです。」"
  },
  {
    "id": 54,
    "category": "①書き換え",
    "origNo": 54,
    "question": "Three years have passed since he moved here.\nIt (       ) (       ) three years since he moved here.",
    "answer1": "has",
    "distractors1": [
      "have",
      "had",
      "is"
    ],
    "answer2": "been",
    "distractors2": [
      "be",
      "was",
      "being"
    ],
    "explanation": "It has been＋期間＋since は経過時間を表す。\n「彼がここに引っ越してきてから3年が経ちました。」"
  },
  {
    "id": 55,
    "category": "①書き換え",
    "origNo": 55,
    "question": "She started living here five years ago and still lives here.\nShe (       ) (       ) here for five years.",
    "answer1": "has",
    "distractors1": [
      "have",
      "had",
      "is"
    ],
    "answer2": "lived",
    "distractors2": [
      "live",
      "living",
      "to live"
    ],
    "explanation": "現在完了の継続を使う。has stayed などは文脈により可。\n「彼女は5年間ずっとここに住んでいます。」"
  },
  {
    "id": 56,
    "category": "①書き換え",
    "origNo": 56,
    "question": "He died ten years ago.\nHe has (       ) (       ) for ten years.",
    "answer1": "been",
    "distractors1": [
      "be",
      "was",
      "being"
    ],
    "answer2": "dead",
    "distractors2": [
      "die",
      "died",
      "dying"
    ],
    "explanation": "die は瞬間の動作、be dead は状態。\n「彼が亡くなってから10年が経ちました。」"
  },
  {
    "id": 57,
    "category": "①書き換え",
    "origNo": 57,
    "question": "I borrowed this book a week ago and still have it.\nI have (       ) this book (       ) a week.",
    "answer1": "kept",
    "distractors1": [
      "keep",
      "keeping",
      "to keep"
    ],
    "answer2": "for",
    "distractors2": [
      "since",
      "ago",
      "in"
    ],
    "explanation": "borrow の継続は keep で表す。\n「私はこの本を1週間前に借りて、今も持っています。」"
  },
  {
    "id": 58,
    "category": "①書き換え",
    "origNo": 58,
    "question": "My sister is twice my age.\nMy sister is twice (       ) old (       ) I am.",
    "answer1": "as",
    "distractors1": [
      "so",
      "more",
      "too"
    ],
    "answer2": "as",
    "distractors2": [
      "than",
      "to",
      "that"
    ],
    "explanation": "倍数＋as＋形容詞＋as の構文。\n「私の姉（妹）は私の2倍の年齢です。」"
  },
  {
    "id": 59,
    "category": "①書き換え",
    "origNo": 59,
    "question": "This bag is cheaper than that one.\nThat bag is (       ) (       ) than this one.",
    "answer1": "more",
    "distractors1": [
      "most",
      "much",
      "as"
    ],
    "answer2": "expensive",
    "distractors2": [
      "cheap",
      "cheaper",
      "cheapest"
    ],
    "explanation": "cheap と expensive の比較級で主語を逆にする。\n「あのかばんはこのかばんより値段が高いです。」"
  },
  {
    "id": 60,
    "category": "①書き換え",
    "origNo": 60,
    "question": "Both Tom and Ken were absent.\n(       ) Tom (       ) Ken was present.",
    "answer1": "Neither",
    "distractors1": [
      "Either",
      "Both",
      "Not"
    ],
    "answer2": "nor",
    "distractors2": [
      "or",
      "and",
      "but"
    ],
    "explanation": "neither A nor B は両方の否定。\n「トムもケンも欠席していました。」"
  },
  {
    "id": 61,
    "category": "①書き換え",
    "origNo": 61,
    "question": "You can choose tea or coffee.\nYou can choose (       ) tea (       ) coffee.",
    "answer1": "either",
    "distractors1": [
      "neither",
      "both",
      "not"
    ],
    "answer2": "or",
    "distractors2": [
      "nor",
      "and",
      "but"
    ],
    "explanation": "either A or B は二者択一。\n「紅茶かコーヒーのどちらかを選べます。」"
  },
  {
    "id": 62,
    "category": "①書き換え",
    "origNo": 62,
    "question": "She is a singer and also a pianist.\nShe is not (       ) a singer (       ) also a pianist.",
    "answer1": "only",
    "distractors1": [
      "just",
      "even",
      "ever"
    ],
    "answer2": "but",
    "distractors2": [
      "and",
      "or",
      "nor"
    ],
    "explanation": "not only A but also B は「AだけでなくBも」。\n「彼女は歌手であるだけでなく、ピアニストでもあります。」"
  },
  {
    "id": 63,
    "category": "①書き換え",
    "origNo": 63,
    "question": "He did not go out because of the heavy rain.\nHe did not go out because it (       ) (       ).",
    "answer1": "rained",
    "distractors1": [
      "rain",
      "rains",
      "raining"
    ],
    "answer2": "heavily",
    "distractors2": [
      "heavy",
      "heavier",
      "heaviest"
    ],
    "explanation": "名詞句を主語と動詞のある節に変える。\n「彼は大雨のため外出しませんでした。」"
  },
  {
    "id": 64,
    "category": "①書き換え",
    "origNo": 64,
    "question": "Though he was tired, he kept working.\nIn (       ) (       ) his tiredness, he kept working.",
    "answer1": "spite",
    "distractors1": [
      "case",
      "fact",
      "order"
    ],
    "answer2": "of",
    "distractors2": [
      "for",
      "to",
      "with"
    ],
    "explanation": "in spite of＋名詞は譲歩を表す。\n「彼は疲れていたにもかかわらず、働き続けました。」"
  },
  {
    "id": 65,
    "category": "①書き換え",
    "origNo": 65,
    "question": "If you do not study hard, you will fail.\nStudy hard, (       ) you (       ) fail.",
    "answer1": "or",
    "distractors1": [
      "and",
      "but",
      "so"
    ],
    "answer2": "will",
    "distractors2": [
      "would",
      "can",
      "do"
    ],
    "explanation": "命令文＋or は「さもないと」。\n「一生懸命勉強しなさい。そうしないと不合格になりますよ。」"
  },
  {
    "id": 66,
    "category": "①書き換え",
    "origNo": 66,
    "question": "If you turn left, you will see the bank.\nTurn left, (       ) you (       ) see the bank.",
    "answer1": "and",
    "distractors1": [
      "or",
      "but",
      "if"
    ],
    "answer2": "will",
    "distractors2": [
      "would",
      "can",
      "do"
    ],
    "explanation": "命令文＋and は条件と結果を表す。\n「左に曲がれば銀行が見えます。」"
  },
  {
    "id": 67,
    "category": "①書き換え",
    "origNo": 67,
    "question": "I do not know where I should go.\nI do not know (       ) (       ) go.",
    "answer1": "where",
    "distractors1": [
      "what",
      "when",
      "how"
    ],
    "answer2": "to",
    "distractors2": [
      "for",
      "should",
      "can"
    ],
    "explanation": "疑問詞＋to不定詞で間接疑問の内容を表す。\n「私はどこへ行けばよいのか分かりません。」"
  },
  {
    "id": 68,
    "category": "①書き換え",
    "origNo": 68,
    "question": "He told me that I should wait outside.\nHe told me (       ) (       ) outside.",
    "answer1": "to",
    "distractors1": [
      "for",
      "that",
      "should"
    ],
    "answer2": "wait",
    "distractors2": [
      "waited",
      "waiting",
      "waits"
    ],
    "explanation": "tell 人 to do は指示を表す。\n「彼は私に外で待つように言いました。」"
  },
  {
    "id": 69,
    "category": "①書き換え",
    "origNo": 69,
    "question": "She said to me, \"Do not touch it.\"\nShe told me (       ) (       ) touch it.",
    "answer1": "not",
    "distractors1": [
      "no",
      "never",
      "don't"
    ],
    "answer2": "to",
    "distractors2": [
      "for",
      "at",
      "with"
    ],
    "explanation": "否定の命令の間接話法は tell 人 not to do。\n「彼女は私にそれに触らないように言いました。」"
  },
  {
    "id": 70,
    "category": "①書き換え",
    "origNo": 70,
    "question": "He said, \"I am busy now.\"\nHe said that (       ) (       ) busy then.",
    "answer1": "he",
    "distractors1": [
      "I",
      "she",
      "they"
    ],
    "answer2": "was",
    "distractors2": [
      "is",
      "were",
      "am"
    ],
    "explanation": "間接話法で人称・時制・時の副詞を変える。\n「彼はそのとき忙しいと言いました。」"
  },
  {
    "id": 71,
    "category": "①書き換え",
    "origNo": 71,
    "question": "People speak English in many countries.\nEnglish (       ) (       ) in many countries.",
    "answer1": "is",
    "distractors1": [
      "are",
      "was",
      "were"
    ],
    "answer2": "spoken",
    "distractors2": [
      "speak",
      "spoke",
      "speaking"
    ],
    "explanation": "現在形の受動態は is＋過去分詞。\n「英語は多くの国で話されています。」"
  },
  {
    "id": 72,
    "category": "①書き換え",
    "origNo": 72,
    "question": "Someone has stolen my bicycle.\nMy bicycle has (       ) (       ).",
    "answer1": "been",
    "distractors1": [
      "be",
      "was",
      "being"
    ],
    "answer2": "stolen",
    "distractors2": [
      "steal",
      "stole",
      "stealing"
    ],
    "explanation": "現在完了の受動態は has been＋過去分詞。\n「私の自転車が盗まれました。」"
  },
  {
    "id": 73,
    "category": "①書き換え",
    "origNo": 73,
    "question": "They will build a new bridge next year.\nA new bridge will (       ) (       ) next year.",
    "answer1": "be",
    "distractors1": [
      "been",
      "being",
      "is"
    ],
    "answer2": "built",
    "distractors2": [
      "build",
      "building",
      "to build"
    ],
    "explanation": "未来の受動態は will be＋過去分詞。\n「来年、新しい橋が建設される予定です。」"
  },
  {
    "id": 74,
    "category": "①書き換え",
    "origNo": 74,
    "question": "We saw him enter the room.\nHe was seen (       ) (       ) the room.",
    "answer1": "to",
    "distractors1": [
      "for",
      "at",
      "in"
    ],
    "answer2": "enter",
    "distractors2": [
      "entered",
      "entering",
      "enters"
    ],
    "explanation": "知覚動詞の原形不定詞は受動態で to 不定詞になる。\n「私たちは彼が部屋に入るのを見ました。」"
  },
  {
    "id": 75,
    "category": "①書き換え",
    "origNo": 75,
    "question": "A mechanic repaired my car for me.\nI (       ) my car (       ) by a mechanic.",
    "answer1": "had",
    "distractors1": [
      "have",
      "has",
      "having"
    ],
    "answer2": "repaired",
    "distractors2": [
      "repair",
      "repairing",
      "to repair"
    ],
    "explanation": "have＋物＋過去分詞で依頼してしてもらうことを表す。got も可。\n「私は整備士に車を修理してもらいました。」"
  },
  {
    "id": 76,
    "category": "①書き換え",
    "origNo": 76,
    "question": "She asked me to help her.\nShe asked (       ) my (       ).",
    "answer1": "for",
    "distractors1": [
      "to",
      "of",
      "with"
    ],
    "answer2": "help",
    "distractors2": [
      "helped",
      "helping",
      "helps"
    ],
    "explanation": "ask for＋名詞は求めることを表す。\n「彼女は私に助けを求めました。」"
  },
  {
    "id": 77,
    "category": "①書き換え",
    "origNo": 77,
    "question": "I found the book easily.\nI had no (       ) (       ) the book.",
    "answer1": "trouble",
    "distractors1": [
      "troubles",
      "troubled",
      "troubling"
    ],
    "answer2": "finding",
    "distractors2": [
      "find",
      "found",
      "to find"
    ],
    "explanation": "have no trouble ～ing は苦労せずにすること。difficulty も可。\n「私は苦労せずにその本を見つけました。」"
  },
  {
    "id": 78,
    "category": "①書き換え",
    "origNo": 78,
    "question": "He could not solve the problem.\nHe was (       ) (       ) solve the problem.",
    "answer1": "unable",
    "distractors1": [
      "able",
      "enable",
      "ability"
    ],
    "answer2": "to",
    "distractors2": [
      "for",
      "at",
      "of"
    ],
    "explanation": "be unable to は能力・可能性の否定。\n「彼はその問題を解くことができませんでした。」"
  },
  {
    "id": 79,
    "category": "①書き換え",
    "origNo": 79,
    "question": "I was surprised to hear the news.\nThe news (       ) (       ).",
    "answer1": "surprised",
    "distractors1": [
      "surprise",
      "surprising",
      "to surprise"
    ],
    "answer2": "me",
    "distractors2": [
      "I",
      "my",
      "mine"
    ],
    "explanation": "感情を引き起こすものを主語にして surprise を使う。\n「私はその知らせを聞いて驚きました。」"
  },
  {
    "id": 80,
    "category": "①書き換え",
    "origNo": 80,
    "question": "The movie was so boring that I fell asleep.\nIt was (       ) a boring movie (       ) I fell asleep.",
    "answer1": "such",
    "distractors1": [
      "so",
      "very",
      "too"
    ],
    "answer2": "that",
    "distractors2": [
      "which",
      "what",
      "who"
    ],
    "explanation": "such＋a＋形容詞＋名詞＋that の構文。\n「その映画はとても退屈だったので、私は眠ってしまいました。」"
  },
  {
    "id": 81,
    "category": "①書き換え",
    "origNo": 81,
    "question": "He spoke slowly so that everyone could understand him.\nHe spoke slowly in (       ) (       ) everyone could understand him.",
    "answer1": "order",
    "distractors1": [
      "case",
      "fact",
      "spite"
    ],
    "answer2": "that",
    "distractors2": [
      "to",
      "which",
      "what"
    ],
    "explanation": "in order that＋節は目的を表す。\n「彼はみんなが理解できるようにゆっくり話しました。」"
  },
  {
    "id": 82,
    "category": "①書き換え",
    "origNo": 82,
    "question": "She went to the library to study.\nShe went to the library in (       ) (       ) study.",
    "answer1": "order",
    "distractors1": [
      "case",
      "fact",
      "spite"
    ],
    "answer2": "to",
    "distractors2": [
      "that",
      "for",
      "of"
    ],
    "explanation": "in order to は目的の不定詞を明示する。\n「彼女は勉強するために図書館へ行きました。」"
  },
  {
    "id": 83,
    "category": "①書き換え",
    "origNo": 83,
    "question": "It is impossible for me to finish this today.\nI (       ) (       ) this today.",
    "answer1": "cannot",
    "distractors1": [
      "could",
      "can",
      "do"
    ],
    "answer2": "finish",
    "distractors2": [
      "finished",
      "finishing",
      "to finish"
    ],
    "explanation": "it is impossible for 人 to do を cannot で表す。\n「私には今日これを終えることはできません。」"
  },
  {
    "id": 84,
    "category": "①書き換え",
    "origNo": 84,
    "question": "He is likely to win the race.\nIt is likely (       ) he (       ) win the race.",
    "answer1": "that",
    "distractors1": [
      "which",
      "what",
      "who"
    ],
    "answer2": "will",
    "distractors2": [
      "would",
      "is",
      "was"
    ],
    "explanation": "be likely to を it is likely that の形にする。\n「彼はその競走に勝つ可能性が高いです。」"
  },
  {
    "id": 85,
    "category": "①書き換え",
    "origNo": 85,
    "question": "She seems to be ill.\nIt (       ) (       ) she is ill.",
    "answer1": "seems",
    "distractors1": [
      "seem",
      "seemed",
      "seeming"
    ],
    "answer2": "that",
    "distractors2": [
      "which",
      "what",
      "who"
    ],
    "explanation": "seem to be を It seems that に変える。\n「彼女は病気のようです。」"
  },
  {
    "id": 86,
    "category": "①書き換え",
    "origNo": 86,
    "question": "He seems to have lost his key.\nIt seems that he (       ) (       ) his key.",
    "answer1": "has",
    "distractors1": [
      "have",
      "had",
      "is"
    ],
    "answer2": "lost",
    "distractors2": [
      "lose",
      "losing",
      "to lose"
    ],
    "explanation": "完了不定詞は主節より前の出来事を表す。\n「彼は鍵をなくしたようです。」"
  },
  {
    "id": 87,
    "category": "①書き換え",
    "origNo": 87,
    "question": "I wish I could fly.\nIf (       ) I (       ) fly!",
    "answer1": "only",
    "distractors1": [
      "ever",
      "even",
      "just"
    ],
    "answer2": "could",
    "distractors2": [
      "can",
      "will",
      "may"
    ],
    "explanation": "If only は実現しにくい願望を表す。\n「空を飛べたらなあ。」"
  },
  {
    "id": 88,
    "category": "①書き換え",
    "origNo": 88,
    "question": "I do not have enough money, so I cannot buy it.\nIf I (       ) enough money, I (       ) buy it.",
    "answer1": "had",
    "distractors1": [
      "have",
      "has",
      "having"
    ],
    "answer2": "could",
    "distractors2": [
      "can",
      "will",
      "may"
    ],
    "explanation": "仮定法過去は現在の事実に反する仮定。\n「十分なお金があれば、それを買えるのに。」"
  },
  {
    "id": 89,
    "category": "①書き換え",
    "origNo": 89,
    "question": "Without your help, I could not finish this work.\nIf it (       ) not for your help, I (       ) not finish this work.",
    "answer1": "were",
    "distractors1": [
      "was",
      "is",
      "are"
    ],
    "answer2": "could",
    "distractors2": [
      "can",
      "will",
      "may"
    ],
    "explanation": "If it were not for は「～がなければ」。\n「あなたの助けがなければ、私はこの仕事を終えることができないでしょう。」"
  },
  {
    "id": 90,
    "category": "①書き換え",
    "origNo": 90,
    "question": "He is the boy whose father is a doctor.\nHe is the boy (       ) a father (       ) is a doctor.",
    "answer1": "with",
    "distractors1": [
      "has",
      "have",
      "of"
    ],
    "answer2": "who",
    "distractors2": [
      "which",
      "whom",
      "whose"
    ],
    "explanation": "whose father を with a father who で表す。\n「彼は父親が医者である少年です。」"
  },
  {
    "id": 91,
    "category": "①書き換え",
    "origNo": 91,
    "question": "This is the house in which I was born.\nThis is the house (       ) I (       ) born.",
    "answer1": "where",
    "distractors1": [
      "which",
      "when",
      "why"
    ],
    "answer2": "was",
    "distractors2": [
      "am",
      "is",
      "were"
    ],
    "explanation": "場所を表す in which は関係副詞 where にできる。\n「ここは私が生まれた家です。」"
  },
  {
    "id": 92,
    "category": "①書き換え",
    "origNo": 92,
    "question": "I know the reason why she left.\nI know (       ) she (       ).",
    "answer1": "why",
    "distractors1": [
      "where",
      "when",
      "how"
    ],
    "answer2": "left",
    "distractors2": [
      "leave",
      "leaving",
      "to leave"
    ],
    "explanation": "the reason why の内容を間接疑問で表す。\n「私は彼女がなぜ立ち去ったのか知っています。」"
  },
  {
    "id": 93,
    "category": "①書き換え",
    "origNo": 93,
    "question": "The man who is talking to Mary is my uncle.\nThe man (       ) (       ) Mary is my uncle.",
    "answer1": "talking",
    "distractors1": [
      "talk",
      "talked",
      "to talk"
    ],
    "answer2": "to",
    "distractors2": [
      "with",
      "for",
      "at"
    ],
    "explanation": "関係代名詞＋be動詞を省き現在分詞で修飾する。\n「メアリーと話している男性は私のおじです。」"
  },
  {
    "id": 94,
    "category": "①書き換え",
    "origNo": 94,
    "question": "The language that is spoken in Brazil is Portuguese.\nThe language (       ) (       ) Brazil is Portuguese.",
    "answer1": "spoken",
    "distractors1": [
      "speak",
      "spoke",
      "speaking"
    ],
    "answer2": "in",
    "distractors2": [
      "at",
      "on",
      "to"
    ],
    "explanation": "過去分詞で受動の意味を表す。\n「ブラジルで話されている言語はポルトガル語です。」"
  },
  {
    "id": 95,
    "category": "①書き換え",
    "origNo": 95,
    "question": "I have nothing that I can eat.\nI have nothing (       ) (       ).",
    "answer1": "to",
    "distractors1": [
      "for",
      "at",
      "of"
    ],
    "answer2": "eat",
    "distractors2": [
      "ate",
      "eaten",
      "eating"
    ],
    "explanation": "名詞を修飾する不定詞で用途・可能性を表す。\n「私には食べるものが何もありません。」"
  },
  {
    "id": 96,
    "category": "①書き換え",
    "origNo": 96,
    "question": "She is the first person who arrived here.\nShe is the first person (       ) (       ) here.",
    "answer1": "to",
    "distractors1": [
      "for",
      "at",
      "of"
    ],
    "answer2": "arrive",
    "distractors2": [
      "arrived",
      "arriving",
      "arrives"
    ],
    "explanation": "the first＋名詞＋to do の構文。\n「彼女はここに最初に到着した人です。」"
  },
  {
    "id": 97,
    "category": "①書き換え",
    "origNo": 97,
    "question": "As soon as he got home, he called me.\nHe called me the (       ) he (       ) home.",
    "answer1": "moment",
    "distractors1": [
      "time",
      "hour",
      "second"
    ],
    "answer2": "got",
    "distractors2": [
      "get",
      "gets",
      "getting"
    ],
    "explanation": "the moment＋節は as soon as と同義。minute も可。\n「彼は帰宅するとすぐに私に電話をかけました。」"
  },
  {
    "id": 98,
    "category": "①書き換え",
    "origNo": 98,
    "question": "He did not realize his mistake until yesterday.\nIt was not (       ) yesterday (       ) he realized his mistake.",
    "answer1": "until",
    "distractors1": [
      "since",
      "when",
      "after"
    ],
    "answer2": "that",
    "distractors2": [
      "when",
      "which",
      "what"
    ],
    "explanation": "It was not until ... that は「～になって初めて」。\n「彼は昨日になって初めて自分の間違いに気づきました。」"
  },
  {
    "id": 99,
    "category": "①書き換え",
    "origNo": 99,
    "question": "Whenever I see this photo, I remember my childhood.\nEvery (       ) I see this photo, I am (       ) of my childhood.",
    "answer1": "time",
    "distractors1": [
      "times",
      "day",
      "moment"
    ],
    "answer2": "reminded",
    "distractors2": [
      "remind",
      "reminding",
      "to remind"
    ],
    "explanation": "every time は whenever、be reminded of は思い出させられること。\n「この写真を見るたびに、私は子どものころを思い出します。」"
  },
  {
    "id": 100,
    "category": "①書き換え",
    "origNo": 100,
    "question": "No matter how hard you try, you cannot please everyone.\n(       ) hard you try, you cannot (       ) everyone.",
    "answer1": "However",
    "distractors1": [
      "Whatever",
      "Whenever",
      "Wherever"
    ],
    "answer2": "please",
    "distractors2": [
      "pleased",
      "pleasing",
      "to please"
    ],
    "explanation": "however＋形容詞・副詞は no matter how に相当。\n「どんなに努力しても、すべての人を喜ばせることはできません。」"
  },
  {
    "id": 101,
    "category": "②語法",
    "origNo": 1,
    "question": "We enjoyed (    ) tennis.",
    "choices": [
      "play",
      "played",
      "to playing",
      "playing"
    ],
    "answer": "playing",
    "explanation": "正解：playing。enjoy の後は動名詞。\n和訳：「私たちはテニスを楽しみました。」"
  },
  {
    "id": 102,
    "category": "②語法",
    "origNo": 2,
    "question": "He wants (    ) a doctor.",
    "choices": [
      "being",
      "to be",
      "been",
      "be"
    ],
    "answer": "to be",
    "explanation": "正解：to be。want to do で「～したい」。\n和訳：「彼は医者になりたいです。」"
  },
  {
    "id": 103,
    "category": "②語法",
    "origNo": 3,
    "question": "Please listen (    ) me.",
    "choices": [
      "on",
      "for",
      "to",
      "at"
    ],
    "answer": "to",
    "explanation": "正解：to。listen to で「～を聞く」。\n和訳：「私の話を聞いてください。」"
  },
  {
    "id": 104,
    "category": "②語法",
    "origNo": 4,
    "question": "I have (    ) apple in my bag.",
    "choices": [
      "many",
      "a",
      "any",
      "an"
    ],
    "answer": "an",
    "explanation": "正解：an。母音で始まる単数名詞には an。\n和訳：「かばんにリンゴが1個入っています。」"
  },
  {
    "id": 105,
    "category": "②語法",
    "origNo": 5,
    "question": "My sister is good (    ) math.",
    "choices": [
      "in",
      "on",
      "to",
      "at"
    ],
    "answer": "at",
    "explanation": "正解：at。be good at で「～が得意」。\n和訳：「姉は数学が得意です。」"
  },
  {
    "id": 106,
    "category": "②語法",
    "origNo": 6,
    "question": "How (    ) students are in your class?",
    "choices": [
      "long",
      "much",
      "often",
      "many"
    ],
    "answer": "many",
    "explanation": "正解：many。数えられる名詞には how many。\n和訳：「あなたのクラスには何人の生徒がいますか。」"
  },
  {
    "id": 107,
    "category": "②語法",
    "origNo": 7,
    "question": "I was born (    ) July.",
    "choices": [
      "in",
      "by",
      "at",
      "on"
    ],
    "answer": "in",
    "explanation": "正解：in。月の前は in。\n和訳：「私は7月に生まれました。」"
  },
  {
    "id": 108,
    "category": "②語法",
    "origNo": 8,
    "question": "The sun (    ) in the east.",
    "choices": [
      "falls",
      "sets",
      "rises",
      "raises"
    ],
    "answer": "rises",
    "explanation": "正解：rises。rise は「昇る」。\n和訳：「太陽は東から昇ります。」"
  },
  {
    "id": 109,
    "category": "②語法",
    "origNo": 9,
    "question": "This picture was (    ) by Ken.",
    "choices": [
      "taken",
      "take",
      "taking",
      "took"
    ],
    "answer": "taken",
    "explanation": "正解：taken。受動態は be＋過去分詞。\n和訳：「この写真はケンによって撮られました。」"
  },
  {
    "id": 110,
    "category": "②語法",
    "origNo": 10,
    "question": "I have never (    ) to Kyoto.",
    "choices": [
      "going",
      "go",
      "went",
      "been"
    ],
    "answer": "been",
    "explanation": "正解：been。have been to は訪問経験。\n和訳：「私は京都に行ったことがありません。」"
  },
  {
    "id": 111,
    "category": "②語法",
    "origNo": 11,
    "question": "She is the (    ) girl in her class.",
    "choices": [
      "taller",
      "more tall",
      "tallest",
      "tall"
    ],
    "answer": "tallest",
    "explanation": "正解：tallest。範囲内の最上級。\n和訳：「彼女はクラスで最も背が高い女子です。」"
  },
  {
    "id": 112,
    "category": "②語法",
    "origNo": 12,
    "question": "I will call you when I (    ) home.",
    "choices": [
      "getting",
      "got",
      "will get",
      "get"
    ],
    "answer": "get",
    "explanation": "正解：get。時を表す副詞節では未来も現在形。\n和訳：「家に着いたら電話します。」"
  },
  {
    "id": 113,
    "category": "②語法",
    "origNo": 13,
    "question": "Could you (    ) me your pen?",
    "choices": [
      "lend",
      "borrow",
      "keep",
      "learn"
    ],
    "answer": "lend",
    "explanation": "正解：lend。lend は「貸す」。\n和訳：「ペンを貸していただけますか。」"
  },
  {
    "id": 114,
    "category": "②語法",
    "origNo": 14,
    "question": "We must (    ) the rules.",
    "choices": [
      "followed",
      "follows",
      "follow",
      "following"
    ],
    "answer": "follow",
    "explanation": "正解：follow。must の後は原形。\n和訳：「私たちは規則を守らなければなりません。」"
  },
  {
    "id": 115,
    "category": "②語法",
    "origNo": 15,
    "question": "I am looking (    ) my lost key.",
    "choices": [
      "into",
      "at",
      "for",
      "after"
    ],
    "answer": "for",
    "explanation": "正解：for。look for は「探す」。\n和訳：「私はなくした鍵を探しています。」"
  },
  {
    "id": 116,
    "category": "②語法",
    "origNo": 16,
    "question": "He has lived here (    ) 2020.",
    "choices": [
      "since",
      "during",
      "for",
      "until"
    ],
    "answer": "since",
    "explanation": "正解：since。起点には since。\n和訳：「彼は2020年からここに住んでいます。」"
  },
  {
    "id": 117,
    "category": "②語法",
    "origNo": 17,
    "question": "It is important (    ) breakfast.",
    "choices": [
      "to eat",
      "eaten",
      "eat",
      "ate"
    ],
    "answer": "to eat",
    "explanation": "正解：to eat。It is 形容詞 to do の構文。\n和訳：「朝食を食べることは大切です。」"
  },
  {
    "id": 118,
    "category": "②語法",
    "origNo": 18,
    "question": "My mother made me (    ) my room.",
    "choices": [
      "cleaned",
      "clean",
      "to clean",
      "cleans"
    ],
    "answer": "clean",
    "explanation": "正解：clean。make＋人＋原形。\n和訳：「母は私に部屋を掃除させました。」"
  },
  {
    "id": 119,
    "category": "②語法",
    "origNo": 19,
    "question": "The boy (    ) is running is my cousin.",
    "choices": [
      "where",
      "what",
      "when",
      "who"
    ],
    "answer": "who",
    "explanation": "正解：who。人を先行詞とする主格関係代名詞。\n和訳：「走っている少年は私のいとこです。」"
  },
  {
    "id": 120,
    "category": "②語法",
    "origNo": 20,
    "question": "I don't have (    ) money with me.",
    "choices": [
      "many",
      "any",
      "a few",
      "every"
    ],
    "answer": "any",
    "explanation": "正解：any。否定文の不可算名詞には any。\n和訳：「私はお金を持ち合わせていません。」"
  },
  {
    "id": 121,
    "category": "②語法",
    "origNo": 21,
    "question": "Please (    ) off the light before leaving.",
    "choices": [
      "put",
      "take",
      "turn",
      "get"
    ],
    "answer": "turn",
    "explanation": "正解：turn。turn off は「消す」。\n和訳：「出る前に明かりを消してください。」"
  },
  {
    "id": 122,
    "category": "②語法",
    "origNo": 22,
    "question": "She was absent (    ) school yesterday.",
    "choices": [
      "by",
      "with",
      "to",
      "from"
    ],
    "answer": "from",
    "explanation": "正解：from。be absent from は「欠席する」。\n和訳：「彼女は昨日学校を休みました。」"
  },
  {
    "id": 123,
    "category": "②語法",
    "origNo": 23,
    "question": "I am too tired (    ) walk.",
    "choices": [
      "for",
      "to",
      "of",
      "that"
    ],
    "answer": "to",
    "explanation": "正解：to。too ... to do は「～すぎてできない」。\n和訳：「私は疲れすぎて歩けません。」"
  },
  {
    "id": 124,
    "category": "②語法",
    "origNo": 24,
    "question": "He speaks English very (    ).",
    "choices": [
      "well",
      "best of",
      "better than",
      "good"
    ],
    "answer": "well",
    "explanation": "正解：well。動詞を修飾する副詞 well。\n和訳：「彼は英語をとても上手に話します。」"
  },
  {
    "id": 125,
    "category": "②語法",
    "origNo": 25,
    "question": "We arrived (    ) the station at noon.",
    "choices": [
      "at",
      "on",
      "to",
      "for"
    ],
    "answer": "at",
    "explanation": "正解：at。arrive at は比較的小さな場所への到着。\n和訳：「私たちは正午に駅に着きました。」"
  },
  {
    "id": 126,
    "category": "②語法",
    "origNo": 26,
    "question": "I am interested (    ) learning French.",
    "choices": [
      "to",
      "at",
      "in",
      "with"
    ],
    "answer": "in",
    "explanation": "正解：in。be interested in は「～に興味がある」。\n和訳：「私はフランス語を学ぶことに興味があります。」"
  },
  {
    "id": 127,
    "category": "②語法",
    "origNo": 27,
    "question": "She has been sick (    ) three days.",
    "choices": [
      "since",
      "at",
      "for",
      "from"
    ],
    "answer": "for",
    "explanation": "正解：for。期間には for。\n和訳：「彼女は3日間病気です。」"
  },
  {
    "id": 128,
    "category": "②語法",
    "origNo": 28,
    "question": "He is afraid (    ) making mistakes.",
    "choices": [
      "with",
      "of",
      "to",
      "at"
    ],
    "answer": "of",
    "explanation": "正解：of。be afraid of doing は「～を恐れる」。\n和訳：「彼は間違えることを恐れています。」"
  },
  {
    "id": 129,
    "category": "②語法",
    "origNo": 29,
    "question": "Do you know (    ) he lives?",
    "choices": [
      "whose",
      "which",
      "where",
      "what"
    ],
    "answer": "where",
    "explanation": "正解：where。間接疑問の where＋主語＋動詞。\n和訳：「彼がどこに住んでいるか知っていますか。」"
  },
  {
    "id": 130,
    "category": "②語法",
    "origNo": 30,
    "question": "This is the book (    ) I bought yesterday.",
    "choices": [
      "what",
      "who",
      "that",
      "where"
    ],
    "answer": "that",
    "explanation": "正解：that。物を先行詞とする目的格関係代名詞。\n和訳：「これは私が昨日買った本です。」"
  },
  {
    "id": 131,
    "category": "②語法",
    "origNo": 31,
    "question": "I would like you (    ) here.",
    "choices": [
      "to stay",
      "stay",
      "stayed",
      "staying"
    ],
    "answer": "to stay",
    "explanation": "正解：to stay。would like 人 to do。\n和訳：「あなたにここにいてほしいです。」"
  },
  {
    "id": 132,
    "category": "②語法",
    "origNo": 32,
    "question": "We are proud (    ) our team.",
    "choices": [
      "for",
      "of",
      "at",
      "to"
    ],
    "answer": "of",
    "explanation": "正解：of。be proud of は「誇りに思う」。\n和訳：「私たちは自分たちのチームを誇りに思っています。」"
  },
  {
    "id": 133,
    "category": "②語法",
    "origNo": 33,
    "question": "She stopped (    ) because she was tired.",
    "choices": [
      "running",
      "run",
      "to running",
      "ran"
    ],
    "answer": "running",
    "explanation": "正解：running。stop doing は「～するのをやめる」。\n和訳：「彼女は疲れたので走るのをやめました。」"
  },
  {
    "id": 134,
    "category": "②語法",
    "origNo": 34,
    "question": "I have no idea (    ) to do next.",
    "choices": [
      "who of",
      "what",
      "that",
      "which of"
    ],
    "answer": "what",
    "explanation": "正解：what。what to do は「何をすべきか」。\n和訳：「次に何をすべきか全く分かりません。」"
  },
  {
    "id": 135,
    "category": "②語法",
    "origNo": 35,
    "question": "The news made us (    ).",
    "choices": [
      "happily",
      "happiness",
      "to happy",
      "happy"
    ],
    "answer": "happy",
    "explanation": "正解：happy。make＋目的語＋形容詞。\n和訳：「その知らせは私たちを喜ばせました。」"
  },
  {
    "id": 136,
    "category": "②語法",
    "origNo": 36,
    "question": "He takes (    ) his father in appearance.",
    "choices": [
      "out",
      "off",
      "up",
      "after"
    ],
    "answer": "after",
    "explanation": "正解：after。take after は「似ている」。\n和訳：「彼は外見が父親に似ています。」"
  },
  {
    "id": 137,
    "category": "②語法",
    "origNo": 37,
    "question": "I prefer tea (    ) coffee.",
    "choices": [
      "with",
      "than",
      "from",
      "to"
    ],
    "answer": "to",
    "explanation": "正解：to。prefer A to B は「BよりAを好む」。\n和訳：「私はコーヒーより紅茶が好きです。」"
  },
  {
    "id": 138,
    "category": "②語法",
    "origNo": 38,
    "question": "Please help yourself (    ) some cake.",
    "choices": [
      "with",
      "for",
      "to",
      "at"
    ],
    "answer": "to",
    "explanation": "正解：to。help oneself to は「自由に食べる」。\n和訳：「ケーキを自由に召し上がってください。」"
  },
  {
    "id": 139,
    "category": "②語法",
    "origNo": 39,
    "question": "He is used to (    ) early.",
    "choices": [
      "gets up",
      "got up",
      "get up",
      "getting up"
    ],
    "answer": "getting up",
    "explanation": "正解：getting up。be used to doing は「慣れている」。\n和訳：「彼は早起きに慣れています。」"
  },
  {
    "id": 140,
    "category": "②語法",
    "origNo": 40,
    "question": "I wish I (    ) a bird.",
    "choices": [
      "have been",
      "will be",
      "were",
      "am"
    ],
    "answer": "were",
    "explanation": "正解：were。現在の事実に反する願望には仮定法過去。\n和訳：「鳥だったらいいのにと思います。」"
  },
  {
    "id": 141,
    "category": "②語法",
    "origNo": 41,
    "question": "Neither of the two answers (    ) correct.",
    "choices": [
      "is",
      "have",
      "be",
      "were being"
    ],
    "answer": "is",
    "explanation": "正解：is。neither of はここでは単数扱い。\n和訳：「2つの答えはどちらも正しくありません。」"
  },
  {
    "id": 142,
    "category": "②語法",
    "origNo": 42,
    "question": "She is looking forward to (    ) you.",
    "choices": [
      "seen",
      "saw",
      "see",
      "seeing"
    ],
    "answer": "seeing",
    "explanation": "正解：seeing。to は前置詞なので動名詞。\n和訳：「彼女はあなたに会うのを楽しみにしています。」"
  },
  {
    "id": 143,
    "category": "②語法",
    "origNo": 43,
    "question": "The room is filled (    ) flowers.",
    "choices": [
      "with",
      "by",
      "to",
      "of"
    ],
    "answer": "with",
    "explanation": "正解：with。be filled with は「～で満たされる」。\n和訳：「部屋は花でいっぱいです。」"
  },
  {
    "id": 144,
    "category": "②語法",
    "origNo": 44,
    "question": "He succeeded (    ) passing the exam.",
    "choices": [
      "in",
      "at",
      "for",
      "to"
    ],
    "answer": "in",
    "explanation": "正解：in。succeed in doing は「～に成功する」。\n和訳：「彼は試験に合格しました。」"
  },
  {
    "id": 145,
    "category": "②語法",
    "origNo": 45,
    "question": "You had better (    ) a coat.",
    "choices": [
      "wearing",
      "wear",
      "wore",
      "to wear"
    ],
    "answer": "wear",
    "explanation": "正解：wear。had better の後は原形。\n和訳：「コートを着たほうがよいです。」"
  },
  {
    "id": 146,
    "category": "②語法",
    "origNo": 46,
    "question": "I don't know the (    ) of this word.",
    "choices": [
      "meant",
      "meaningful",
      "mean",
      "meaning"
    ],
    "answer": "meaning",
    "explanation": "正解：meaning。冠詞と of の間には名詞。\n和訳：「この単語の意味が分かりません。」"
  },
  {
    "id": 147,
    "category": "②語法",
    "origNo": 47,
    "question": "She gave me some useful (    ).",
    "choices": [
      "advice",
      "advises",
      "advices",
      "advise"
    ],
    "answer": "advice",
    "explanation": "正解：advice。advice は不可算名詞。\n和訳：「彼女は私に役立つ助言をくれました。」"
  },
  {
    "id": 148,
    "category": "②語法",
    "origNo": 48,
    "question": "We ran (    ) of milk this morning.",
    "choices": [
      "into",
      "out",
      "over",
      "away"
    ],
    "answer": "out",
    "explanation": "正解：out。run out of は「使い果たす」。\n和訳：「今朝牛乳を切らしました。」"
  },
  {
    "id": 149,
    "category": "②語法",
    "origNo": 49,
    "question": "He decided to put (    ) the meeting until Friday.",
    "choices": [
      "in",
      "off",
      "on",
      "up"
    ],
    "answer": "off",
    "explanation": "正解：off。put off は「延期する」。\n和訳：「彼は会議を金曜日まで延期することにしました。」"
  },
  {
    "id": 150,
    "category": "②語法",
    "origNo": 50,
    "question": "The movie was so (    ) that I fell asleep.",
    "choices": [
      "bore",
      "boring",
      "bored",
      "boredom"
    ],
    "answer": "boring",
    "explanation": "正解：boring。物が人を退屈させる場合は boring。\n和訳：「映画がとても退屈だったので眠ってしまいました。」"
  },
  {
    "id": 151,
    "category": "②語法",
    "origNo": 51,
    "question": "She has difficulty (    ) English.",
    "choices": [
      "to speaking",
      "speaking",
      "speak",
      "spoke"
    ],
    "answer": "speaking",
    "explanation": "正解：speaking。have difficulty doing は「～するのに苦労する」。\n和訳：「彼女は英語を話すのに苦労しています。」"
  },
  {
    "id": 152,
    "category": "②語法",
    "origNo": 52,
    "question": "He is responsible (    ) the accident.",
    "choices": [
      "for",
      "of",
      "with",
      "to"
    ],
    "answer": "for",
    "explanation": "正解：for。be responsible for は「責任がある」。\n和訳：「彼にはその事故の責任があります。」"
  },
  {
    "id": 153,
    "category": "②語法",
    "origNo": 53,
    "question": "The man (    ) car was stolen called the police.",
    "choices": [
      "who",
      "which",
      "whom",
      "whose"
    ],
    "answer": "whose",
    "explanation": "正解：whose。所有格の関係代名詞 whose。\n和訳：「車を盗まれた男性は警察に電話しました。」"
  },
  {
    "id": 154,
    "category": "②語法",
    "origNo": 54,
    "question": "I have my hair (    ) once a month.",
    "choices": [
      "cut",
      "cuts",
      "to cut",
      "cutting"
    ],
    "answer": "cut",
    "explanation": "正解：cut。have＋物＋過去分詞は「～してもらう」。\n和訳：「私は月に一度髪を切ってもらいます。」"
  },
  {
    "id": 155,
    "category": "②語法",
    "origNo": 55,
    "question": "The new bridge is under (    ).",
    "choices": [
      "construct",
      "construction",
      "constructive",
      "constructed"
    ],
    "answer": "construction",
    "explanation": "正解：construction。under construction は「建設中」。\n和訳：「新しい橋は建設中です。」"
  },
  {
    "id": 156,
    "category": "②語法",
    "origNo": 56,
    "question": "He apologized (    ) being late.",
    "choices": [
      "for",
      "to",
      "at",
      "with"
    ],
    "answer": "for",
    "explanation": "正解：for。apologize for は「～を謝る」。\n和訳：「彼は遅刻したことを謝りました。」"
  },
  {
    "id": 157,
    "category": "②語法",
    "origNo": 57,
    "question": "She is familiar (    ) this software.",
    "choices": [
      "of",
      "for",
      "with",
      "to"
    ],
    "answer": "with",
    "explanation": "正解：with。人が主語なら be familiar with。\n和訳：「彼女はこのソフトウェアに詳しいです。」"
  },
  {
    "id": 158,
    "category": "②語法",
    "origNo": 58,
    "question": "The teacher encouraged us (    ) questions.",
    "choices": [
      "asking",
      "to ask",
      "ask",
      "asked"
    ],
    "answer": "to ask",
    "explanation": "正解：to ask。encourage 人 to do。\n和訳：「先生は私たちに質問するよう勧めました。」"
  },
  {
    "id": 159,
    "category": "②語法",
    "origNo": 59,
    "question": "The price includes the cost of (    ).",
    "choices": [
      "deliver",
      "delivered",
      "delivery",
      "delivering it to"
    ],
    "answer": "delivery",
    "explanation": "正解：delivery。of の後に名詞 delivery が適切。\n和訳：「価格には配送料が含まれています。」"
  },
  {
    "id": 160,
    "category": "②語法",
    "origNo": 60,
    "question": "He was unable to (    ) the difference between the twins.",
    "choices": [
      "talk",
      "say",
      "tell",
      "speak"
    ],
    "answer": "tell",
    "explanation": "正解：tell。tell the difference は「違いを見分ける」。\n和訳：「彼は双子の違いを見分けられませんでした。」"
  },
  {
    "id": 161,
    "category": "②語法",
    "origNo": 61,
    "question": "The doctor advised him to give (    ) smoking.",
    "choices": [
      "in",
      "up",
      "off",
      "out"
    ],
    "answer": "up",
    "explanation": "正解：up。give up は「やめる」。\n和訳：「医師は彼に禁煙するよう助言しました。」"
  },
  {
    "id": 162,
    "category": "②語法",
    "origNo": 62,
    "question": "I came (    ) an old photograph while cleaning my desk.",
    "choices": [
      "along",
      "through",
      "over",
      "across"
    ],
    "answer": "across",
    "explanation": "正解：across。come across は「偶然見つける」。\n和訳：「机を掃除していると古い写真を偶然見つけました。」"
  },
  {
    "id": 163,
    "category": "②語法",
    "origNo": 63,
    "question": "The result was quite different (    ) what I expected.",
    "choices": [
      "with",
      "at",
      "from",
      "of"
    ],
    "answer": "from",
    "explanation": "正解：from。different from は「～と異なる」。\n和訳：「結果は私の予想とかなり違っていました。」"
  },
  {
    "id": 164,
    "category": "②語法",
    "origNo": 64,
    "question": "She made an (    ) to solve the problem herself.",
    "choices": [
      "attempt",
      "attention",
      "amount",
      "attitude"
    ],
    "answer": "attempt",
    "explanation": "正解：attempt。make an attempt to do は「試みる」。\n和訳：「彼女は自分で問題を解決しようとしました。」"
  },
  {
    "id": 165,
    "category": "②語法",
    "origNo": 65,
    "question": "The heavy rain prevented us (    ) going out.",
    "choices": [
      "at",
      "from",
      "of",
      "to"
    ],
    "answer": "from",
    "explanation": "正解：from。prevent 人 from doing。\n和訳：「大雨のため私たちは外出できませんでした。」"
  },
  {
    "id": 166,
    "category": "②語法",
    "origNo": 66,
    "question": "I cannot afford (    ) such an expensive computer.",
    "choices": [
      "to buying",
      "to buy",
      "buy",
      "bought"
    ],
    "answer": "to buy",
    "explanation": "正解：to buy。afford to do は「～する余裕がある」。\n和訳：「私にはそんな高価なパソコンを買う余裕がありません。」"
  },
  {
    "id": 167,
    "category": "②語法",
    "origNo": 67,
    "question": "The medicine had no (    ) on his illness.",
    "choices": [
      "event",
      "affect",
      "effect",
      "effort"
    ],
    "answer": "effect",
    "explanation": "正解：effect。have an effect on は「影響を与える」。\n和訳：「その薬は彼の病気に効果がありませんでした。」"
  },
  {
    "id": 168,
    "category": "②語法",
    "origNo": 68,
    "question": "He insisted (    ) paying for dinner.",
    "choices": [
      "of",
      "on",
      "at",
      "to"
    ],
    "answer": "on",
    "explanation": "正解：on。insist on doing は「～すると言い張る」。\n和訳：「彼は夕食代を払うと言い張りました。」"
  },
  {
    "id": 169,
    "category": "②語法",
    "origNo": 69,
    "question": "We should take care not to (    ) the same mistake.",
    "choices": [
      "do",
      "have",
      "make",
      "take"
    ],
    "answer": "make",
    "explanation": "正解：make。make a mistake は「間違える」。\n和訳：「同じ間違いをしないよう注意すべきです。」"
  },
  {
    "id": 170,
    "category": "②語法",
    "origNo": 70,
    "question": "She is capable (    ) solving the problem alone.",
    "choices": [
      "of",
      "with",
      "for",
      "to"
    ],
    "answer": "of",
    "explanation": "正解：of。be capable of doing は「～できる」。\n和訳：「彼女は一人でその問題を解決できます。」"
  },
  {
    "id": 171,
    "category": "②語法",
    "origNo": 71,
    "question": "The population of this city has (    ) rapidly.",
    "choices": [
      "grown up",
      "raised",
      "increased",
      "lifted"
    ],
    "answer": "increased",
    "explanation": "正解：increased。increase は「増加する」。\n和訳：「この都市の人口は急速に増えました。」"
  },
  {
    "id": 172,
    "category": "②語法",
    "origNo": 72,
    "question": "He did not (    ) to my email.",
    "choices": [
      "belong",
      "respond",
      "depend",
      "attend"
    ],
    "answer": "respond",
    "explanation": "正解：respond。respond to は「返答する」。\n和訳：「彼は私のメールに返事をしませんでした。」"
  },
  {
    "id": 173,
    "category": "②語法",
    "origNo": 73,
    "question": "The flight was canceled (    ) to bad weather.",
    "choices": [
      "owing of",
      "due",
      "thanks for",
      "because of"
    ],
    "answer": "due",
    "explanation": "正解：due。due to は「～が原因で」。\n和訳：「悪天候のため便が欠航しました。」"
  },
  {
    "id": 174,
    "category": "②語法",
    "origNo": 74,
    "question": "She has a great deal of (    ) in teaching children.",
    "choices": [
      "experimented",
      "experienced",
      "experiences of",
      "experience"
    ],
    "answer": "experience",
    "explanation": "正解：experience。経験一般は不可算名詞 experience。\n和訳：「彼女は子どもを教える経験が豊富です。」"
  },
  {
    "id": 175,
    "category": "②語法",
    "origNo": 75,
    "question": "The two countries have much in (    ).",
    "choices": [
      "ordinary",
      "common",
      "general",
      "usual"
    ],
    "answer": "common",
    "explanation": "正解：common。have much in common は「共通点が多い」。\n和訳：「その2国には共通点が多くあります。」"
  },
  {
    "id": 176,
    "category": "②語法",
    "origNo": 76,
    "question": "I found it difficult (    ) his explanation.",
    "choices": [
      "to understand",
      "to understanding",
      "understand",
      "understood"
    ],
    "answer": "to understand",
    "explanation": "正解：to understand。find it 形容詞 to do の形式目的語。\n和訳：「彼の説明を理解するのは難しいと感じました。」"
  },
  {
    "id": 177,
    "category": "②語法",
    "origNo": 77,
    "question": "The book is worth (    ) again.",
    "choices": [
      "to read",
      "to reading",
      "read",
      "reading"
    ],
    "answer": "reading",
    "explanation": "正解：reading。be worth doing は「～する価値がある」。\n和訳：「その本はもう一度読む価値があります。」"
  },
  {
    "id": 178,
    "category": "②語法",
    "origNo": 78,
    "question": "He was accused (    ) stealing the money.",
    "choices": [
      "of",
      "with",
      "to",
      "for"
    ],
    "answer": "of",
    "explanation": "正解：of。accuse 人 of doing は「～で非難・告発する」。\n和訳：「彼は金を盗んだとして告発されました。」"
  },
  {
    "id": 179,
    "category": "②語法",
    "origNo": 79,
    "question": "We must find a (    ) to the problem before it gets worse.",
    "choices": [
      "reason",
      "solution",
      "cause",
      "result"
    ],
    "answer": "solution",
    "explanation": "正解：solution。solution to は「～の解決策」。\n和訳：「悪化する前にその問題の解決策を見つけなければなりません。」"
  },
  {
    "id": 180,
    "category": "②語法",
    "origNo": 80,
    "question": "Not until I got home (    ) that I had lost my wallet.",
    "choices": [
      "did I realize",
      "I realized",
      "I did realize",
      "had I realized"
    ],
    "answer": "did I realize",
    "explanation": "正解：did I realize。否定的な副詞句が文頭に来ると倒置。\n和訳：「帰宅して初めて財布をなくしたことに気づきました。」"
  },
  {
    "id": 181,
    "category": "②語法",
    "origNo": 81,
    "question": "Had it not been for your help, I (    ) the project on time.",
    "choices": [
      "had not finished",
      "will not finish",
      "cannot finish",
      "could not have finished"
    ],
    "answer": "could not have finished",
    "explanation": "正解：could not have finished。過去の事実に反する仮定法過去完了。\n和訳：「あなたの助けがなければ期限内に計画を終えられなかったでしょう。」"
  },
  {
    "id": 182,
    "category": "②語法",
    "origNo": 82,
    "question": "The more carefully you listen, (    ) you will understand.",
    "choices": [
      "better than",
      "the best",
      "more better",
      "the better"
    ],
    "answer": "the better",
    "explanation": "正解：the better。the 比較級, the 比較級 の構文。\n和訳：「注意深く聞けば聞くほどよく理解できるでしょう。」"
  },
  {
    "id": 183,
    "category": "②語法",
    "origNo": 83,
    "question": "He is said (    ) abroad when he was young.",
    "choices": [
      "to have studied",
      "having studied",
      "to study",
      "studying"
    ],
    "answer": "to have studied",
    "explanation": "正解：to have studied。述語より前の時点は完了不定詞。\n和訳：「彼は若い頃に留学したと言われています。」"
  },
  {
    "id": 184,
    "category": "②語法",
    "origNo": 84,
    "question": "No sooner had we sat down (    ) the phone rang.",
    "choices": [
      "that",
      "then",
      "when",
      "than"
    ],
    "answer": "than",
    "explanation": "正解：than。no sooner ... than は「～するとすぐ」。\n和訳：「座るやいなや電話が鳴りました。」"
  },
  {
    "id": 185,
    "category": "②語法",
    "origNo": 85,
    "question": "The manager demanded that the report (    ) by noon.",
    "choices": [
      "has submitted",
      "is submitting",
      "submits",
      "be submitted"
    ],
    "answer": "be submitted",
    "explanation": "正解：be submitted。要求を表す that 節では原形、ここでは受動態。\n和訳：「部長は報告書を正午までに提出するよう要求しました。」"
  },
  {
    "id": 186,
    "category": "②語法",
    "origNo": 86,
    "question": "It was not his wealth but his kindness (    ) impressed me.",
    "choices": [
      "what",
      "that",
      "where",
      "whom"
    ],
    "answer": "that",
    "explanation": "正解：that。It was ... that の強調構文。\n和訳：「私に感銘を与えたのは彼の富ではなく親切さでした。」"
  },
  {
    "id": 187,
    "category": "②語法",
    "origNo": 87,
    "question": "She could not make herself (    ) in the noisy room.",
    "choices": [
      "hearing",
      "hear",
      "heard",
      "to hear"
    ],
    "answer": "heard",
    "explanation": "正解：heard。make oneself heard は「声を聞いてもらう」。\n和訳：「騒がしい部屋で彼女は自分の声を聞いてもらえませんでした。」"
  },
  {
    "id": 188,
    "category": "②語法",
    "origNo": 88,
    "question": "(    ) the weather, the event will take place outdoors.",
    "choices": [
      "Apart to",
      "According with",
      "Instead to",
      "Regardless of"
    ],
    "answer": "Regardless of",
    "explanation": "正解：Regardless of。regardless of は「～にかかわらず」。\n和訳：「天候にかかわらず行事は屋外で行われます。」"
  },
  {
    "id": 189,
    "category": "②語法",
    "origNo": 89,
    "question": "He took it for (    ) that everyone agreed with him.",
    "choices": [
      "granting",
      "granted",
      "certainly",
      "surely"
    ],
    "answer": "granted",
    "explanation": "正解：granted。take it for granted that は「当然と思う」。\n和訳：「彼は全員が自分に賛成していると当然のように思っていました。」"
  },
  {
    "id": 190,
    "category": "②語法",
    "origNo": 90,
    "question": "The evidence was not sufficient to (    ) his claim.",
    "choices": [
      "suppose",
      "support",
      "suspect",
      "supply"
    ],
    "answer": "support",
    "explanation": "正解：support。support a claim は「主張を裏付ける」。\n和訳：「その証拠は彼の主張を裏付けるには不十分でした。」"
  },
  {
    "id": 191,
    "category": "②語法",
    "origNo": 91,
    "question": "We must distinguish facts (    ) opinions when reading the news.",
    "choices": [
      "from",
      "to",
      "by",
      "with"
    ],
    "answer": "from",
    "explanation": "正解：from。distinguish A from B は「区別する」。\n和訳：「ニュースを読むとき事実と意見を区別しなければなりません。」"
  },
  {
    "id": 192,
    "category": "②語法",
    "origNo": 92,
    "question": "She is reluctant (    ) her personal information online.",
    "choices": [
      "sharing",
      "to share",
      "to sharing",
      "share"
    ],
    "answer": "to share",
    "explanation": "正解：to share。be reluctant to do は「～したがらない」。\n和訳：「彼女はネット上で個人情報を共有したがりません。」"
  },
  {
    "id": 193,
    "category": "②語法",
    "origNo": 93,
    "question": "The company aims to (    ) its dependence on imported materials.",
    "choices": [
      "refuse",
      "remove from",
      "replace with",
      "reduce"
    ],
    "answer": "reduce",
    "explanation": "正解：reduce。reduce dependence は「依存を減らす」。\n和訳：「その会社は輸入原材料への依存を減らすことを目指しています。」"
  },
  {
    "id": 194,
    "category": "②語法",
    "origNo": 94,
    "question": "His explanation was so (    ) that even beginners could understand it.",
    "choices": [
      "vague",
      "misleading",
      "clear",
      "complicated"
    ],
    "answer": "clear",
    "explanation": "正解：clear。clear は「明快な」。\n和訳：「彼の説明はとても明快で初心者にも理解できました。」"
  },
  {
    "id": 195,
    "category": "②語法",
    "origNo": 95,
    "question": "There is no (    ) in arguing about something we cannot change.",
    "choices": [
      "meaning to",
      "reason of",
      "purpose to",
      "point"
    ],
    "answer": "point",
    "explanation": "正解：point。there is no point in doing は「～しても無意味」。\n和訳：「変えられないことについて議論しても意味がありません。」"
  },
  {
    "id": 196,
    "category": "②語法",
    "origNo": 96,
    "question": "The task turned out to be far more difficult than we had (    ).",
    "choices": [
      "anticipated",
      "participated",
      "distributed",
      "contributed"
    ],
    "answer": "anticipated",
    "explanation": "正解：anticipated。anticipate は「予想する」。\n和訳：「その仕事は予想していたよりはるかに難しいと分かりました。」"
  },
  {
    "id": 197,
    "category": "②語法",
    "origNo": 97,
    "question": "I would rather you (    ) the matter with anyone else.",
    "choices": [
      "did not discuss",
      "do not discussing",
      "not to discuss",
      "will not discuss"
    ],
    "answer": "did not discuss",
    "explanation": "正解：did not discuss。would rather＋主語＋過去形で現在・未来の希望。\n和訳：「あなたにはその件をほかの人と話さないでほしいです。」"
  },
  {
    "id": 198,
    "category": "②語法",
    "origNo": 98,
    "question": "The proposal was rejected on the (    ) that it would cost too much.",
    "choices": [
      "surfaces",
      "floors",
      "grounds",
      "fields"
    ],
    "answer": "grounds",
    "explanation": "正解：grounds。on the grounds that は「～という理由で」。\n和訳：「費用がかかりすぎるという理由で提案は却下されました。」"
  },
  {
    "id": 199,
    "category": "②語法",
    "origNo": 99,
    "question": "The information is available to anyone, (    ) of age or nationality.",
    "choices": [
      "dependent",
      "capable",
      "regardless",
      "aware"
    ],
    "answer": "regardless",
    "explanation": "正解：regardless。regardless of は「～に関係なく」。\n和訳：「その情報は年齢や国籍に関係なく誰でも利用できます。」"
  },
  {
    "id": 200,
    "category": "②語法",
    "origNo": 100,
    "question": "If she had followed the doctor's advice, she (    ) better now.",
    "choices": [
      "would have felt yesterday",
      "will feel",
      "would feel",
      "had felt"
    ],
    "answer": "would feel",
    "explanation": "正解：would feel。過去の仮定と現在の結果を組み合わせる混合仮定法。\n和訳：「医師の助言に従っていたら今はもっと体調がよいでしょう。」"
  },
  {
    "id": 201,
    "category": "③誤文訂正",
    "origNo": 1,
    "question": "1（How many） 2（water） 3（do you） 4（need）?",
    "answerNum": 1,
    "explanation": "How many → How much。water は不可算名詞なので How much を使う。\n「水はどのくらい必要ですか。」"
  },
  {
    "id": 202,
    "category": "③誤文訂正",
    "origNo": 2,
    "question": "My mother gets up 1（in） 2（six） 3（every） 4（morning）.",
    "answerNum": 1,
    "explanation": "in → at。時刻の前には at を使う。\n「母は毎朝6時に起きます。」"
  },
  {
    "id": 203,
    "category": "③誤文訂正",
    "origNo": 3,
    "question": "1（This is） 2（the） 3（most tall） 4（building in town）.",
    "answerNum": 3,
    "explanation": "most tall → tallest。tall の最上級は tallest。\n「これは町で最も高い建物です。」"
  },
  {
    "id": 204,
    "category": "③誤文訂正",
    "origNo": 4,
    "question": "1（We） 2（have lived） here 3（since three years） 4（without moving）.",
    "answerNum": 3,
    "explanation": "since three years → for three years。期間には for、起点には since を使う。\n「私たちは引っ越さずに3年間ここに住んでいます。」"
  },
  {
    "id": 205,
    "category": "③誤文訂正",
    "origNo": 5,
    "question": "1（She） 2（is good） 3（at） 4（dance）.",
    "answerNum": 4,
    "explanation": "dance → dancing。前置詞 at の後に動詞を置く場合は動名詞にする。\n「彼女はダンスが得意です。」"
  },
  {
    "id": 206,
    "category": "③誤文訂正",
    "origNo": 6,
    "question": "1（He） 2（was born） 3（on） 4（May）.",
    "answerNum": 3,
    "explanation": "on → in。月だけを表す場合は in を使う。\n「彼は5月に生まれました。」"
  },
  {
    "id": 207,
    "category": "③誤文訂正",
    "origNo": 7,
    "question": "My sister is 1（as taller） 2（as） 3（I） 4（am）.",
    "answerNum": 1,
    "explanation": "as taller → as tall。as ～ as の間には原級を使う。\n「姉（妹）は私と同じくらい背が高いです。」"
  },
  {
    "id": 208,
    "category": "③誤文訂正",
    "origNo": 8,
    "question": "1（I） 2（have） 3（never） 4（saw） such a bird.",
    "answerNum": 4,
    "explanation": "saw → seen。現在完了は have＋過去分詞。see の過去分詞は seen。\n「私はそのような鳥を一度も見たことがありません。」"
  },
  {
    "id": 209,
    "category": "③誤文訂正",
    "origNo": 9,
    "question": "The window was 1（break） 2（by） 3（Tom） 4（yesterday）.",
    "answerNum": 1,
    "explanation": "break → broken。受動態は be動詞＋過去分詞。\n「その窓は昨日トムによって割られました。」"
  },
  {
    "id": 210,
    "category": "③誤文訂正",
    "origNo": 10,
    "question": "1（He） 2（asked） 3（me） 4（help him）.",
    "answerNum": 4,
    "explanation": "help him → to help him。ask＋人＋to不定詞の形を使う。\n「彼は私に手伝ってくれるよう頼みました。」"
  },
  {
    "id": 211,
    "category": "③誤文訂正",
    "origNo": 11,
    "question": "She made me 1（to laugh） 2（at） 3（her joke） 4（yesterday）.",
    "answerNum": 1,
    "explanation": "to laugh → laugh。使役動詞 make＋人＋動詞の原形。\n「昨日、彼女の冗談で私は笑ってしまいました。」"
  },
  {
    "id": 212,
    "category": "③誤文訂正",
    "origNo": 12,
    "question": "1（There are） 2（much） 3（people） 4（in the park）.",
    "answerNum": 2,
    "explanation": "much → many。people は数えられる複数名詞なので many。\n「公園にはたくさんの人がいます。」"
  },
  {
    "id": 213,
    "category": "③誤文訂正",
    "origNo": 13,
    "question": "1（We） 2（are looking forward） 3（to） 4（see you）.",
    "answerNum": 4,
    "explanation": "see you → seeing you。look forward to の to は前置詞なので動名詞が続く。\n「私たちはあなたに会うのを楽しみにしています。」"
  },
  {
    "id": 214,
    "category": "③誤文訂正",
    "origNo": 14,
    "question": "1（He） 2（has） 3（already） 4（ate） lunch.",
    "answerNum": 4,
    "explanation": "ate → eaten。eat の過去分詞は eaten。\n「彼はすでに昼食を食べました。」"
  },
  {
    "id": 215,
    "category": "③誤文訂正",
    "origNo": 15,
    "question": "This is the boy 1（which） 2（helped） 3（me） 4（yesterday）.",
    "answerNum": 1,
    "explanation": "which → who。先行詞が人で主格の場合は who または that。\n「こちらが昨日私を助けてくれた少年です。」"
  },
  {
    "id": 216,
    "category": "③誤文訂正",
    "origNo": 16,
    "question": "1（I） 2（don't know） 3（where is he） 4（now）.",
    "answerNum": 3,
    "explanation": "where is he → where he is。間接疑問文は疑問詞＋主語＋動詞の語順。\n「私は彼が今どこにいるのか知りません。」"
  },
  {
    "id": 217,
    "category": "③誤文訂正",
    "origNo": 17,
    "question": "1（She） 2（speaks） English 3（fluent） 4（at work）.",
    "answerNum": 3,
    "explanation": "fluent → fluently。動詞 speaks を修飾するのは副詞。\n「彼女は職場で流ちょうに英語を話します。」"
  },
  {
    "id": 218,
    "category": "③誤文訂正",
    "origNo": 18,
    "question": "1（He） 2（is） 3（enough old） 4（to drive）.",
    "answerNum": 3,
    "explanation": "enough old → old enough。enough は形容詞の後に置く。\n「彼は車を運転できる年齢に達しています。」"
  },
  {
    "id": 219,
    "category": "③誤文訂正",
    "origNo": 19,
    "question": "1（Although） 2（he was tired）, 3（but） 4（he kept working）.",
    "answerNum": 3,
    "explanation": "but → 削除。although で従属節を導く場合、主節の前に but は不要。\n「彼は疲れていましたが、働き続けました。」"
  },
  {
    "id": 220,
    "category": "③誤文訂正",
    "origNo": 20,
    "question": "He stopped 1（smoke） 2（last） 3（year） 4（for health reasons）.",
    "answerNum": 1,
    "explanation": "smoke → smoking。「喫煙をやめる」は stop smoking。\n「彼は健康上の理由で昨年たばこをやめました。」"
  },
  {
    "id": 221,
    "category": "③誤文訂正",
    "origNo": 21,
    "question": "1（She） 2（has visited） 3（Paris） 4（last year）.",
    "answerNum": 2,
    "explanation": "has visited → visited。last year は明確な過去の時なので過去形を使う。\n「彼女は昨年パリを訪れました。」"
  },
  {
    "id": 222,
    "category": "③誤文訂正",
    "origNo": 22,
    "question": "The news 1（were） 2（very） 3（surprising） 4（to us）.",
    "answerNum": 1,
    "explanation": "were → was。news は不可算名詞で単数扱い。\n「その知らせは私たちにとってとても驚くべきものでした。」"
  },
  {
    "id": 223,
    "category": "③誤文訂正",
    "origNo": 23,
    "question": "1（He） 2（lent） 3（a book） 4（from me）.",
    "answerNum": 4,
    "explanation": "from me → to me。lend は貸すという意味で、貸す相手は to で示す。\n「彼は私に本を貸してくれました。」"
  },
  {
    "id": 224,
    "category": "③誤文訂正",
    "origNo": 24,
    "question": "1（Each student） 2（have） 3（a desk） 4（in this room）.",
    "answerNum": 2,
    "explanation": "have → has。each が付く単数名詞には単数形の動詞を使う。\n「この部屋では生徒一人ひとりに机があります。」"
  },
  {
    "id": 225,
    "category": "③誤文訂正",
    "origNo": 25,
    "question": "She suggested 1（to go） 2（by train） 3（instead of） 4（by bus）.",
    "answerNum": 1,
    "explanation": "to go → going。suggest の後には動名詞を使う。\n「彼女はバスではなく電車で行くことを提案しました。」"
  },
  {
    "id": 226,
    "category": "③誤文訂正",
    "origNo": 26,
    "question": "1（He） 2（is used） 3（to） 4（get up early）.",
    "answerNum": 4,
    "explanation": "get up early → getting up early。be used to は「～に慣れている」で to は前置詞。\n「彼は早起きに慣れています。」"
  },
  {
    "id": 227,
    "category": "③誤文訂正",
    "origNo": 27,
    "question": "1（The teacher） 2（let） 3（us） 4（to leave early）.",
    "answerNum": 4,
    "explanation": "to leave early → leave early。let＋人＋動詞の原形。\n「先生は私たちが早く帰ることを許してくれました。」"
  },
  {
    "id": 228,
    "category": "③誤文訂正",
    "origNo": 28,
    "question": "1（I） have 2（a lot of） 3（homeworks） 4（today）.",
    "answerNum": 3,
    "explanation": "homeworks → homework。homework は不可算名詞。\n「私は今日、宿題がたくさんあります。」"
  },
  {
    "id": 229,
    "category": "③誤文訂正",
    "origNo": 29,
    "question": "1（She） 2（is） 3（one of） 4（the best player） on the team.",
    "answerNum": 4,
    "explanation": "the best player → the best players。one of の後は複数名詞。\n「彼女はチームで最も優れた選手の一人です。」"
  },
  {
    "id": 230,
    "category": "③誤文訂正",
    "origNo": 30,
    "question": "1（He） 2（has） 3（been dead） 4（since five years）.",
    "answerNum": 4,
    "explanation": "since five years → for five years。five years は期間なので for を使う。\n「彼が亡くなって5年になります。」"
  },
  {
    "id": 231,
    "category": "③誤文訂正",
    "origNo": 31,
    "question": "The man standing over there 1（are） 2（my uncle） 3（from） 4（Osaka）.",
    "answerNum": 1,
    "explanation": "are → is。主語 The man は単数。\n「向こうに立っている男性は大阪出身の私のおじです。」"
  },
  {
    "id": 232,
    "category": "③誤文訂正",
    "origNo": 32,
    "question": "1（I） 2（found） 3（it） 4（difficulty） to solve the problem.",
    "answerNum": 4,
    "explanation": "difficulty → difficult。find＋形式目的語 it＋形容詞＋to不定詞。\n「私はその問題を解くのが難しいと感じました。」"
  },
  {
    "id": 233,
    "category": "③誤文訂正",
    "origNo": 33,
    "question": "She told 1（to me） 2（the truth） 3（about） 4（the accident）.",
    "answerNum": 1,
    "explanation": "to me → me。tell＋人＋物 の形では人の前に to を置かない。\n「彼女はその事故についての真実を私に話しました。」"
  },
  {
    "id": 234,
    "category": "③誤文訂正",
    "origNo": 34,
    "question": "1（He） 2（discussed） 3（about the problem） 4（with me） yesterday.",
    "answerNum": 3,
    "explanation": "about the problem → the problem。discuss は他動詞なので目的語の前に about は不要。\n「彼は昨日、その問題について私と話し合いました。」"
  },
  {
    "id": 235,
    "category": "③誤文訂正",
    "origNo": 35,
    "question": "This book is worth 1（to read） 2（even） 3（more than） 4（once）.",
    "answerNum": 1,
    "explanation": "to read → reading。be worth ～ing は「～する価値がある」。\n「この本は何度も読む価値があります。」"
  },
  {
    "id": 236,
    "category": "③誤文訂正",
    "origNo": 36,
    "question": "1（We） 2（had） 3（our car） 4（repair） yesterday.",
    "answerNum": 4,
    "explanation": "repair → repaired。have＋物＋過去分詞で「～してもらう」。\n「私たちは昨日、車を修理してもらいました。」"
  },
  {
    "id": 237,
    "category": "③誤文訂正",
    "origNo": 37,
    "question": "She was made 1（clean） 2（the room） 3（after） 4（school）.",
    "answerNum": 1,
    "explanation": "clean → to clean。make の受動態では to不定詞を使う。\n「彼女は放課後、その部屋を掃除させられました。」"
  },
  {
    "id": 238,
    "category": "③誤文訂正",
    "origNo": 38,
    "question": "1（He） 2（prevented） 3（me） 4（to enter the room）.",
    "answerNum": 4,
    "explanation": "to enter the room → from entering the room。prevent＋人＋from ～ing。\n「彼は私がその部屋に入るのを妨げました。」"
  },
  {
    "id": 239,
    "category": "③誤文訂正",
    "origNo": 39,
    "question": "The number of students 1（are） 2（increasing） 3（in） 4（this town）.",
    "answerNum": 1,
    "explanation": "are → is。the number of の主語の中心は number で単数。\n「この町では生徒の数が増えています。」"
  },
  {
    "id": 240,
    "category": "③誤文訂正",
    "origNo": 40,
    "question": "1（Not only Tom） 2（but also his brothers） 3（is） 4（coming）.",
    "answerNum": 3,
    "explanation": "is → are。not only A but also B では通常 B に動詞を一致させる。\n「トムだけでなく、彼の兄弟たちも来ます。」"
  },
  {
    "id": 241,
    "category": "③誤文訂正",
    "origNo": 41,
    "question": "She is married 1（with） 2（a doctor） 3（from） 4（Canada）.",
    "answerNum": 1,
    "explanation": "with → to。be married to ～ が標準的な表現。\n「彼女はカナダ出身の医師と結婚しています。」"
  },
  {
    "id": 242,
    "category": "③誤文訂正",
    "origNo": 42,
    "question": "1（He） 2（is） 3（responsible） 4（of the accident）.",
    "answerNum": 4,
    "explanation": "of the accident → for the accident。be responsible for ～ は「～に責任がある」。\n「彼にはその事故の責任があります。」"
  },
  {
    "id": 243,
    "category": "③誤文訂正",
    "origNo": 43,
    "question": "I prefer tea 1（than） 2（coffee） 3（in） 4（the morning）.",
    "answerNum": 1,
    "explanation": "than → to。prefer A to B の形を使う。\n「私は朝はコーヒーより紅茶のほうが好きです。」"
  },
  {
    "id": 244,
    "category": "③誤文訂正",
    "origNo": 44,
    "question": "1（He） 2（is） 3（senior） 4（than me）.",
    "answerNum": 4,
    "explanation": "than me → to me。senior は比較対象を to で示す。\n「彼は私より年上です。」"
  },
  {
    "id": 245,
    "category": "③誤文訂正",
    "origNo": 45,
    "question": "She insisted on 1（pay） 2（for） 3（dinner） 4（herself）.",
    "answerNum": 1,
    "explanation": "pay → paying。前置詞 on の後は動名詞。\n「彼女は夕食代を自分で払うと言い張りました。」"
  },
  {
    "id": 246,
    "category": "③誤文訂正",
    "origNo": 46,
    "question": "1（He） 2（apologized） 3（me） 4（for being late）.",
    "answerNum": 3,
    "explanation": "me → to me。apologize to 人 for 理由 の形。\n「彼は遅刻したことを私に謝りました。」"
  },
  {
    "id": 247,
    "category": "③誤文訂正",
    "origNo": 47,
    "question": "1（The box） 2（is） 3（too heavy） 4（for me to lift it）.",
    "answerNum": 4,
    "explanation": "for me to lift it → for me to lift。主語 The box が lift の意味上の目的語なので it は不要。\n「その箱は重すぎて私には持ち上げられません。」"
  },
  {
    "id": 248,
    "category": "③誤文訂正",
    "origNo": 48,
    "question": "1（I） 2（have） 3（no idea） 4（what does he want）.",
    "answerNum": 4,
    "explanation": "what does he want → what he wants。間接疑問文は疑問詞＋主語＋動詞。\n「私は彼が何を欲しがっているのか全く分かりません。」"
  },
  {
    "id": 249,
    "category": "③誤文訂正",
    "origNo": 49,
    "question": "1（She） 2（asked） 3（me） 4（where did I live）.",
    "answerNum": 4,
    "explanation": "where did I live → where I lived。間接疑問文の語順と時制の一致に注意。\n「彼女は私にどこに住んでいるのか尋ねました。」"
  },
  {
    "id": 250,
    "category": "③誤文訂正",
    "origNo": 50,
    "question": "He denied 1（to steal） 2（the money） 3（from） 4（the drawer）.",
    "answerNum": 1,
    "explanation": "to steal → stealing。deny の後には動名詞を使う。\n「彼は引き出しからお金を盗んだことを否定しました。」"
  },
  {
    "id": 251,
    "category": "③誤文訂正",
    "origNo": 51,
    "question": "1（The teacher） 2（advised） 3（us） 4（not be late）.",
    "answerNum": 4,
    "explanation": "not be late → not to be late。advise＋人＋not to不定詞。\n「先生は私たちに遅刻しないよう忠告しました。」"
  },
  {
    "id": 252,
    "category": "③誤文訂正",
    "origNo": 52,
    "question": "1（She） 2（is accustomed） 3（to） 4（work at night）.",
    "answerNum": 4,
    "explanation": "work at night → working at night。be accustomed to の to は前置詞。\n「彼女は夜働くことに慣れています。」"
  },
  {
    "id": 253,
    "category": "③誤文訂正",
    "origNo": 53,
    "question": "He could not help 1（to laugh） 2（at） 3（the joke） 4（last night）.",
    "answerNum": 1,
    "explanation": "to laugh → laughing。cannot help ～ing は「～せずにはいられない」。\n「彼は昨夜、その冗談に笑わずにはいられませんでした。」"
  },
  {
    "id": 254,
    "category": "③誤文訂正",
    "origNo": 54,
    "question": "1（It） 2（is） 3（no use） 4（complain about it）.",
    "answerNum": 4,
    "explanation": "complain about it → complaining about it。It is no use ～ing は「～しても無駄だ」。\n「そのことについて不平を言っても無駄です。」"
  },
  {
    "id": 255,
    "category": "③誤文訂正",
    "origNo": 55,
    "question": "She spent two hours 1（to write） 2（the report） 3（for） 4（her teacher）.",
    "answerNum": 1,
    "explanation": "to write → writing。spend＋時間＋～ing の形。\n「彼女は先生に提出する報告書を書くのに2時間を費やしました。」"
  },
  {
    "id": 256,
    "category": "③誤文訂正",
    "origNo": 56,
    "question": "1（He） 2（had difficulty） 3（in） 4（find the key）.",
    "answerNum": 4,
    "explanation": "find the key → finding the key。have difficulty in ～ing の形。\n「彼は鍵を見つけるのに苦労しました。」"
  },
  {
    "id": 257,
    "category": "③誤文訂正",
    "origNo": 57,
    "question": "1（The book） 2（which） 3（cover is red） 4（belongs to me）.",
    "answerNum": 2,
    "explanation": "which → whose。所有関係を表す関係代名詞 whose を使う。\n「表紙が赤いその本は私のものです。」"
  },
  {
    "id": 258,
    "category": "③誤文訂正",
    "origNo": 58,
    "question": "1（This is） 2（the house） 3（which） 4（I was born）.",
    "answerNum": 3,
    "explanation": "which → where。先行詞が場所で、節内に場所の副詞が欠けるので where または in which。\n「これが私の生まれた家です。」"
  },
  {
    "id": 259,
    "category": "③誤文訂正",
    "origNo": 59,
    "question": "1（He has two sons）, 2（both of which） 3（work） 4（in Tokyo）.",
    "answerNum": 2,
    "explanation": "both of which → both of whom。先行詞が人なので前置詞 of の後には whom を使う。\n「彼には息子が二人いて、二人とも東京で働いています。」"
  },
  {
    "id": 260,
    "category": "③誤文訂正",
    "origNo": 60,
    "question": "1（She） 2（is） 3（the only person） 4（whom knows the answer）.",
    "answerNum": 4,
    "explanation": "whom knows the answer → who knows the answer。関係詞が節内の主語なので who または that。\n「彼女は答えを知っている唯一の人です。」"
  },
  {
    "id": 261,
    "category": "③誤文訂正",
    "origNo": 61,
    "question": "1（The reason） 2（why） 3（he was absent） 4（were unclear）.",
    "answerNum": 4,
    "explanation": "were unclear → was unclear。主語の中心は単数の reason。\n「彼が欠席した理由ははっきりしませんでした。」"
  },
  {
    "id": 262,
    "category": "③誤文訂正",
    "origNo": 62,
    "question": "If I were you, 1（I will） 2（accept） 3（the offer） 4（at once）.",
    "answerNum": 1,
    "explanation": "I will → I would。仮定法過去の主節には would などを使う。\n「もし私があなたなら、すぐにその申し出を受け入れるでしょう。」"
  },
  {
    "id": 263,
    "category": "③誤文訂正",
    "origNo": 63,
    "question": "1（I wish） 2（I） 3（can） 4（speak French fluently）.",
    "answerNum": 3,
    "explanation": "can → could。現在の事実に反する願望は wish＋仮定法過去。\n「フランス語を流ちょうに話せたらいいのにと思います。」"
  },
  {
    "id": 264,
    "category": "③誤文訂正",
    "origNo": 64,
    "question": "It was not until midnight 1（when） 2（he） 3（returned） 4（home）.",
    "answerNum": 1,
    "explanation": "when → that。It was not until ～ that ... の強調構文。\n「彼が帰宅したのは真夜中になってからでした。」"
  },
  {
    "id": 265,
    "category": "③誤文訂正",
    "origNo": 65,
    "question": "1（No sooner） 2（had he arrived） 3（when） 4（it began to rain）.",
    "answerNum": 3,
    "explanation": "when → than。No sooner ～ than ... の相関表現。\n「彼が到着するやいなや、雨が降り始めました。」"
  },
  {
    "id": 266,
    "category": "③誤文訂正",
    "origNo": 66,
    "question": "Hardly had she sat down 1（than） 2（the phone） 3（rang） 4（again）.",
    "answerNum": 1,
    "explanation": "than → when。Hardly ～ when ... の相関表現。\n「彼女が座るやいなや、電話が再び鳴りました。」"
  },
  {
    "id": 267,
    "category": "③誤文訂正",
    "origNo": 67,
    "question": "1（Only then） 2（I realized） 3（how serious） 4（the problem was）.",
    "answerNum": 2,
    "explanation": "I realized → did I realize。否定・限定的な副詞句 Only then が文頭に来ると倒置が起こる。\n「そのとき初めて、私はその問題がどれほど深刻かに気づきました。」"
  },
  {
    "id": 268,
    "category": "③誤文訂正",
    "origNo": 68,
    "question": "Not until the next day 1（he learned） 2（the truth） 3（about） 4（the incident）.",
    "answerNum": 1,
    "explanation": "he learned → did he learn。Not until ～ が文頭に来ると主節は倒置。\n「翌日になって初めて、彼はその事件の真相を知りました。」"
  },
  {
    "id": 269,
    "category": "③誤文訂正",
    "origNo": 69,
    "question": "1（It is high time） 2（you） 3（to go） 4（to bed）.",
    "answerNum": 3,
    "explanation": "to go → went。It is high time＋主語＋過去形で「もう～する時間だ」。\n「あなたはもう寝る時間です。」"
  },
  {
    "id": 270,
    "category": "③誤文訂正",
    "origNo": 70,
    "question": "1（She） 2（objected） 3（to） 4（be treated like a child）.",
    "answerNum": 4,
    "explanation": "be treated like a child → being treated like a child。object to の to は前置詞。受動の動名詞は being＋過去分詞。\n「彼女は子どものように扱われることに反対しました。」"
  },
  {
    "id": 271,
    "category": "③誤文訂正",
    "origNo": 71,
    "question": "He would rather stay home 1（than to go） 2（out） 3（in） 4（the rain）.",
    "answerNum": 1,
    "explanation": "than to go → than go。would rather A than B では動詞の原形を並べる。\n「彼は雨の中を外出するより家にいたいと思っています。」"
  },
  {
    "id": 272,
    "category": "③誤文訂正",
    "origNo": 72,
    "question": "1（The more） 2（you practice）, 3（the good） 4（you become）.",
    "answerNum": 3,
    "explanation": "the good → the better。the＋比較級, the＋比較級 の構文。\n「練習すればするほど、上達します。」"
  },
  {
    "id": 273,
    "category": "③誤文訂正",
    "origNo": 73,
    "question": "1（What） 2（surprised me most） 3（were） 4（his sudden departure）.",
    "answerNum": 3,
    "explanation": "were → was。What 節が主語で補語が単数の場合は was。\n「私を最も驚かせたのは彼の突然の出発でした。」"
  },
  {
    "id": 274,
    "category": "③誤文訂正",
    "origNo": 74,
    "question": "1（Although） the weather was much colder than we had expected, we decided 2（going） ahead with our plan to visit the museum 3（that） had opened 4（the previous week）.",
    "answerNum": 2,
    "explanation": "going → to go。decide の目的語には to不定詞を用いる。\n「天気は予想していたよりずっと寒かったのですが、私たちは前の週に開館した博物館を訪れる計画を予定どおり実行することにしました。」"
  },
  {
    "id": 275,
    "category": "③誤文訂正",
    "origNo": 75,
    "question": "My father, who 1（has worked） at the same hospital for more than twenty years, 2（is used to） 3（get up） early even 4（on his days off）.",
    "answerNum": 3,
    "explanation": "get up → getting up。be used to ～ing は「～することに慣れている」。\n「同じ病院で20年以上働いている父は、休日でさえ早起きすることに慣れています。」"
  },
  {
    "id": 276,
    "category": "③誤文訂正",
    "origNo": 76,
    "question": "1（Despite） it was raining heavily when we left the station, we managed 2（to reach） the hotel 3（before） the last bus 4（stopped running）.",
    "answerNum": 1,
    "explanation": "Despite → Although。後ろが主語＋動詞の節なので接続詞を用いる。\n「駅を出たとき激しい雨が降っていましたが、私たちは最終バスの運行が終わる前になんとかホテルに着きました。」"
  },
  {
    "id": 277,
    "category": "③誤文訂正",
    "origNo": 77,
    "question": "The teacher told us 1（not to forget） to bring the books 2（we had borrowed） from the library, because they 3（had to） 4（return） by Friday.",
    "answerNum": 4,
    "explanation": "return → be returned。本は返却される側なので受動態にする。\n「先生は、金曜日までに返却しなければならないので、図書館から借りた本を忘れずに持ってくるよう私たちに言いました。」"
  },
  {
    "id": 278,
    "category": "③誤文訂正",
    "origNo": 78,
    "question": "I was 1（so impressed） by the speech that I could not help 2（to think） about what I could do 3（to make） our community a 4（better place）.",
    "answerNum": 2,
    "explanation": "to think → thinking。cannot help ～ing は「～せずにはいられない」。\n「私はそのスピーチにとても感銘を受け、地域社会をよりよい場所にするために自分に何ができるか考えずにはいられませんでした。」"
  },
  {
    "id": 279,
    "category": "③誤文訂正",
    "origNo": 79,
    "question": "The number of students who 1（take part in） the annual speech contest 2（has increased） considerably 3（since） the event 4（has begun） three years ago.",
    "answerNum": 4,
    "explanation": "has begun → began。three years ago は過去の特定時点なので過去形。\n「毎年開催されるスピーチコンテストに参加する生徒の数は、その行事が3年前に始まって以来、大幅に増えています。」"
  },
  {
    "id": 280,
    "category": "③誤文訂正",
    "origNo": 80,
    "question": "1（Neither） of the two answers that the students gave 2（during） the discussion was correct, so the teacher asked them 3（explain） their ideas 4（in more detail）.",
    "answerNum": 3,
    "explanation": "explain → to explain。ask＋人＋to不定詞の形。\n「討論中に生徒たちが出した二つの答えはどちらも正しくなかったので、先生は彼らに考えをもっと詳しく説明するよう求めました。」"
  },
  {
    "id": 281,
    "category": "③誤文訂正",
    "origNo": 81,
    "question": "The woman 1（which） was sitting next to me on the train offered to help me 2（carry） my heavy suitcase 3（when） we arrived 4（at the station）.",
    "answerNum": 1,
    "explanation": "which → who または that。先行詞が人で主格の関係代名詞を用いる。\n「電車で私の隣に座っていた女性は、駅に着いたとき、私の重いスーツケースを運ぶのを手伝うと申し出てくれました。」"
  },
  {
    "id": 282,
    "category": "③誤文訂正",
    "origNo": 82,
    "question": "My sister has been looking forward 1（to visiting） the town 2（where） our grandparents used to live, ever since she 3（has seen） the photographs 4（in an old album）.",
    "answerNum": 3,
    "explanation": "has seen → saw。ここでは写真を見た過去の出来事を起点とする。\n「姉（妹）は古いアルバムの写真を見て以来、祖父母がかつて住んでいた町を訪れるのをずっと楽しみにしています。」"
  },
  {
    "id": 283,
    "category": "③誤文訂正",
    "origNo": 83,
    "question": "The new library is 1（much larger） than the old one, and it provides students 2（with） a quiet place 3（in which） they can 4（concentrate to） their studies.",
    "answerNum": 4,
    "explanation": "concentrate to → concentrate on。「～に集中する」は concentrate on。\n「新しい図書館は古い図書館よりずっと大きく、生徒たちに勉強に集中できる静かな場所を提供しています。」"
  },
  {
    "id": 284,
    "category": "③誤文訂正",
    "origNo": 84,
    "question": "1（Having finished） all the work that had to be done before noon, the students were allowed 2（leave） the classroom and spend 3（the rest of） the afternoon 4（outside）.",
    "answerNum": 2,
    "explanation": "leave → to leave。be allowed to do は「～することを許される」。\n「正午までに済ませるべき仕事をすべて終えた生徒たちは、教室を出て午後の残りの時間を外で過ごすことを許されました。」"
  },
  {
    "id": 285,
    "category": "③誤文訂正",
    "origNo": 85,
    "question": "1（What） the guide explained to us was quite different from the information 2（that） we had found online before 3（we left） home, which made us 4（to wonder） what was true.",
    "answerNum": 4,
    "explanation": "to wonder → wonder。使役動詞 make＋人＋動詞の原形。\n「ガイドが説明したことは、私たちが家を出る前にインターネットで見つけた情報とはかなり異なっていたので、私たちは何が本当なのか疑問に思いました。」"
  },
  {
    "id": 286,
    "category": "③誤文訂正",
    "origNo": 86,
    "question": "If I 1（had known） that the road leading to the village was closed, I 2（would have taken） another route instead of 3（drive） all the way there 4（in the rain）.",
    "answerNum": 3,
    "explanation": "drive → driving。instead of の of は前置詞なので動名詞を用いる。\n「村へ通じる道が通行止めだと知っていたら、雨の中をはるばるそこまで車で行くのではなく、別の道を選んでいたでしょう。」"
  },
  {
    "id": 287,
    "category": "③誤文訂正",
    "origNo": 87,
    "question": "1（In spite） his lack of experience, the young man managed to solve a problem 2（that） none of the other workers 3（had been able to） deal with 4（on their own）.",
    "answerNum": 1,
    "explanation": "In spite → In spite of。「～にもかかわらず」は in spite of＋名詞。\n「経験不足にもかかわらず、その若者はほかの作業員の誰も自力では対処できなかった問題をなんとか解決しました。」"
  },
  {
    "id": 288,
    "category": "③誤文訂正",
    "origNo": 88,
    "question": "The professor suggested that each student 1（read） the article carefully before 2（writing） a report, but he did not explain 3（us） how long the report 4（should be）.",
    "answerNum": 3,
    "explanation": "us → to us。explain は人を直接目的語に取らず explain to 人とする。\n「教授は各学生が報告書を書く前にその記事を注意深く読むよう提案しましたが、報告書をどのくらいの長さにすべきかは私たちに説明しませんでした。」"
  },
  {
    "id": 289,
    "category": "③誤文訂正",
    "origNo": 89,
    "question": "It was not until I 1（started living） abroad 2（when） I realized how important it was 3（to understand） the customs of people 4（from different cultures）.",
    "answerNum": 2,
    "explanation": "when → that。It was not until ～ that ... は「～になって初めて…」。\n「海外で暮らし始めて初めて、異なる文化を持つ人々の習慣を理解することがいかに重要かに気づきました。」"
  },
  {
    "id": 290,
    "category": "③誤文訂正",
    "origNo": 90,
    "question": "The books 1（laying） on the desk near the window belong to a student 2（who） has been absent 3（from school） for several days 4（because of illness）.",
    "answerNum": 1,
    "explanation": "laying → lying。lie（横たわる）の現在分詞は lying。lay は他動詞。\n「窓の近くの机の上に置いてある本は、病気で数日間学校を休んでいる生徒のものです。」"
  },
  {
    "id": 291,
    "category": "③誤文訂正",
    "origNo": 91,
    "question": "The more time we spend 1（talking） with people whose opinions differ from ours, 2（the easier） it becomes 3（for us） 4（understanding） their points of view.",
    "answerNum": 4,
    "explanation": "understanding → to understand。it becomes easier for 人 to do の形。\n「自分たちと意見の異なる人々と話す時間が長ければ長いほど、彼らの考え方を理解しやすくなります。」"
  },
  {
    "id": 292,
    "category": "③誤文訂正",
    "origNo": 92,
    "question": "Not only 1（the students enjoyed） the concert that was held in the school hall, but their parents also 2（seemed） to be deeply 3（moved） by the music 4（performed） there.",
    "answerNum": 1,
    "explanation": "the students enjoyed → did the students enjoy。否定的な not only が文頭に来ると倒置が起こる。\n「生徒たちは学校のホールで開かれた演奏会を楽しんだだけでなく、保護者たちもそこで演奏された音楽に深く感動したようでした。」"
  },
  {
    "id": 293,
    "category": "③誤文訂正",
    "origNo": 93,
    "question": "The scientist, 1（whose） research has attracted attention around the world, is said 2（to have discovered） a method 3（which） enables plants 4（grow） with less water.",
    "answerNum": 4,
    "explanation": "grow → to grow。enable＋目的語＋to不定詞。\n「世界中の注目を集めている研究を行うその科学者は、植物がより少ない水で育つことを可能にする方法を発見したと言われています。」"
  },
  {
    "id": 294,
    "category": "③誤文訂正",
    "origNo": 94,
    "question": "I wish I 1（had listened） more carefully to the instructions before I began the experiment, because I would not 2（have made） so many mistakes if I 3（did） so 4（at the time）.",
    "answerNum": 3,
    "explanation": "did → had done。過去の事実に反する仮定法過去完了では if＋had＋過去分詞。\n「実験を始める前に指示をもっと注意深く聞いておけばよかったと思います。あのときそうしていたら、これほど多くの間違いをしなかったでしょうから。」"
  },
  {
    "id": 295,
    "category": "③誤文訂正",
    "origNo": 95,
    "question": "The manager insisted 1（on） the importance of checking every detail, even if doing so meant 2（to spend） several more hours 3（at the office） than we 4（had planned）.",
    "answerNum": 2,
    "explanation": "to spend → spending。mean ～ing は「～することを意味する・伴う」。\n「たとえ予定より何時間も長く職場にいることになっても、細部まですべて確認することが重要だと責任者は強く主張しました。」"
  },
  {
    "id": 296,
    "category": "③誤文訂正",
    "origNo": 96,
    "question": "1（Hardly） had we reached the top of the mountain 2（than） a thick fog began to cover the area, making it 3（impossible） for us 4（to see） the path ahead.",
    "answerNum": 2,
    "explanation": "than → when。Hardly had S＋過去分詞 when ... は「～するとすぐに…」。\n「山頂に着くやいなや、濃い霧が辺りを覆い始め、私たちは前方の道が見えなくなりました。」"
  },
  {
    "id": 297,
    "category": "③誤文訂正",
    "origNo": 97,
    "question": "The young musician is believed 1（to have written） several of her best songs while 2（traveling） through countries 3（where） she had never visited 4（before）.",
    "answerNum": 3,
    "explanation": "where → which または that。visit は他動詞なので目的格の関係代名詞が必要。\n「その若い音楽家は、それまで訪れたことのない国々を旅している間に、彼女の代表曲のうち数曲を書いたと考えられています。」"
  },
  {
    "id": 298,
    "category": "③誤文訂正",
    "origNo": 98,
    "question": "1（Had it not been） for the help of the volunteers, many of the families affected by the flood 2（would not have received） the food and water 3（that） they were 4（in need）.",
    "answerNum": 4,
    "explanation": "in need → in need of。be in need of ～ は「～を必要としている」。\n「ボランティアの助けがなかったら、洪水の被害を受けた多くの家庭は、必要としていた食料や水を受け取れなかったでしょう。」"
  },
  {
    "id": 299,
    "category": "③誤文訂正",
    "origNo": 99,
    "question": "1（No matter how difficult may the task seem）, you should not give up until you have tried every possible way 2（of solving） the problem 3（that） you are 4（faced with）.",
    "answerNum": 1,
    "explanation": "No matter how difficult may the task seem → No matter how difficult the task may seem。譲歩節では主語＋助動詞＋動詞の語順にする。\n「どんなに難しい課題に思えても、直面している問題を解決するために考えられるあらゆる方法を試すまでは、諦めるべきではありません。」"
  },
  {
    "id": 300,
    "category": "③誤文訂正",
    "origNo": 100,
    "question": "The information 1（provided） by the local authorities was not accurate enough 2（for us） to decide 3（whether） the building was worth 4（to visit） during our short stay.",
    "answerNum": 4,
    "explanation": "to visit → visiting。be worth ～ing は「～する価値がある」。\n「地元当局が提供した情報は、短い滞在中にその建物を訪れる価値があるかどうかを判断できるほど正確ではありませんでした。」"
  }
];
