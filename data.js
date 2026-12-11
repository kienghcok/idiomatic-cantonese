/**
 * 《地道粵語（香港話）：20天流利說》互動網頁數據文件
 * ---------------------------------------------------------
 * 結構對應原書正編 20 課 + 專題「粵語傳意項目」（略去前言、語音系統、常用字表）。
 * 全書正編第 01–20 課已全部完整填入；
 * 「粵語傳意項目」第 01–02 組已填入，第 03–20 組已按原書目錄建好骨架。
 */

window.EASE_CANTONESE_DATA = {
  bookTitle: "地道粵語（香港話）",
  bookSubtitle: "20天流利說 · 互動網頁版",

  // ==================== 20 課正編 ====================
  lessons: [
    // ==================== 第 01 課：農曆新年（完整示範） ====================
    {
      id: 1,
      topic: "節慶",
      title: "農曆新年",
      pinyinTitle: "Nung⁴ Lig⁶ Sen¹ Nin⁴",

      leadSentence: {
        cantonese: "喺中國人嘅心目中，農曆新年始終係至至重要嘅。",
        mandarin: "在中國人的心目中，農曆新年還是最最重要的。"
      },

      // 1. 課文（逐句對讀，點擊即可播放對應音頻片段）
      text: {
        fullAudio: "audio/1-1.mp3",
        sentences: [
          {
            cantonese: "香港華洋共處，全年嘅中西節慶不斷，但喺中國人嘅心目中，農曆新年始終係至至重要嘅。",
            pinyin: "Hêng¹ Gong² wa⁴ yêng⁴ gung⁶ qu², qun⁴ nin⁴ gé³ zung¹ sei¹ jid³ hing³ bed¹ dün⁶, dan⁶ hei² Zung¹ Guog³ yen⁴ gé³ sem¹ mug⁶ zung¹, nung⁴ lig⁶ sen¹ nin⁴ qi² zung¹ hei⁶ ji³ ji³ zung⁶ yiu³ gé³.",
            mandarin: "香港華洋共處。全年的中西節慶不斷，但在中國人的心目中，農曆新年還是最最重要的。",
            audio: ""
          },
          {
            cantonese: "香港人將過年嘅習俗相當完整噉相傳落嚟。",
            pinyin: "Hêng¹ Gong² yen⁴ zêng¹ guo³ nin⁴ gé³ zab⁶ zug⁶ sêng¹ dong¹ yun⁴ jing² gem² sêng¹ qun⁴ log⁶ lei⁴.",
            mandarin: "香港人把過年的習俗相當完整地傳承下來。",
            audio: ""
          },
          {
            cantonese: "年初一，爭上頭炷香。",
            pinyin: "Nin⁴ co¹ yed¹, zeng¹ sêng⁶⁻² teo⁴ ju³ hêng¹.",
            mandarin: "年初一，爭着上頭炷香。",
            audio: ""
          },
          {
            cantonese: "所謂頭炷香，就係喺新年開歲（子時）向神明敬奉嘅第一炷香，以此祈求來年一切順景。",
            pinyin: "So² wei⁶ teo⁴ ju³ hêng¹, zeo⁶ hei⁶ hei² sen¹ nin⁴ hoi¹ sêu³ (ji² xi⁴) hêng³ sen⁴ ming⁴ ging³ fung⁶ gé³ dei⁶ yed¹ ju³ hêng¹, yi⁵ qi² kéi⁴ keo⁴ loi⁴ nin⁴ yed¹ cei³ sên⁶ ging².",
            mandarin: "所謂頭炷香，就是在新年開歲（子時）向神明敬奉的第一炷香，以此祈求來年一切順景。",
            audio: ""
          },
          {
            cantonese: "年初二，到車公廟轉風車，即轉動廟內特設銅風車嘅葉輪，以求時來運轉，「改禍為祥」。",
            pinyin: "Nin⁴ co¹ yi⁶, dou³ Cé¹ Gung¹ Miu⁶⁻² jun³ fung¹ cé¹, jig¹ jun³ dung⁶ miu⁶ noi⁶ deg⁶ qid³ tung⁴ fung¹ cé¹ gé³ yib⁶ lên⁴, yi⁵ keo⁴ xi⁴ loi⁴ wen⁶ jun², “goi² wo⁶ wei⁴ cêng⁴”.",
            mandarin: "年初二，到車公廟轉風車，即轉動廟內特設銅風車的葉輪，以求時來運轉，「改禍為祥」。",
            audio: ""
          },
          {
            cantonese: "年初三為「赤口」。",
            pinyin: "Nin⁴ co¹ sam¹ wei⁴ “cég³ heo²”.",
            mandarin: "年初三為「赤口」日。",
            audio: ""
          },
          {
            cantonese: "相傳廣東古代為百越聚居之地，弱勢部族往往喺新歲期間受到強勢部族嘅搶掠，所以視年初三為不祥之日，互不拜年。",
            pinyin: "Sêng¹ qun⁴ Guong² Dung¹ gu² doi⁶ wei⁴ Bag³ Yud⁶ zêu⁶ gêu¹ ji¹ déi⁶, yêg⁶ sei³ bou⁶ zug⁶ wong⁵ wong⁵ hei² sen¹ sêu³ kéi⁴ gan¹ seo⁶ dou³ kêng⁴ sei³ bou⁶ zug⁶ gé³ cêng² lêg⁶, so² yi⁵ xi⁶ nin⁴ co¹ sam¹ wei⁴ bed¹ cêng⁴ ji¹ yed⁶, wu⁶ bed¹ bai³ nin⁴.",
            mandarin: "相傳廣東古代為百越聚居之地，弱勢部族往往在新歲期間受到強勢部族的搶掠，故視年初三為不祥之日，互不拜年。",
            audio: ""
          },
          {
            cantonese: "到到正月廿六，觀音借庫，即向觀音菩薩借錢，以回饋社會。",
            pinyin: "Dou³ dou³ jing¹ yud⁶ ya⁶ lug⁶, Gun¹ Yem¹ zé³ fu³, jig¹ hêng³ Gun¹ Yem¹ Pou⁴ Sad³ zé³ qin⁴⁻², yi⁵ wui⁴ kuei⁵ sé⁵ wui⁶⁻².",
            mandarin: "到了正月廿六，觀音借庫，即向觀音菩薩借錢，以回饋社會。",
            audio: ""
          },
          {
            cantonese: "善信必須申明：借你財星拱照、借你財運亨通、借你財源廣進、借你財來有方。",
            pinyin: "Xin⁶ sên³ bid¹ sêu¹ sen¹ ming⁴: zé³ néi⁵ coi⁴ xing¹ gung² jiu³, zé³ néi⁵ coi⁴ wen⁶ heng¹ tung¹, zé³ néi⁵ coi⁴ yun⁴ guong² zên³, zé³ néi⁵ coi⁴ loi⁴ yeo⁵ fong¹.",
            mandarin: "善信必須申明：借你財星拱照、借你財運亨通、借你財源廣進、借你財來有方。",
            audio: ""
          },
          {
            cantonese: "今年借庫，出年還庫。",
            pinyin: "Gem¹ nin⁴⁽²⁾ zé³ fu³, cêd¹ nin⁴⁽²⁾ wan⁴ fu³.",
            mandarin: "今年借庫，明年還庫。",
            audio: ""
          }
        ]
      },

      // 2. 生詞卡片（含詞性、釋義、粵普例句）
      vocab: [
        {
          word: "始終",
          pinyin: "qi² zung¹",
          pos: "副詞",
          senses: [
            {
              meaning: "畢竟",
              examples: [{ cantonese: "佢始終係你親生阿媽。", mandarin: "她畢竟是你親媽。" }]
            }
          ],
          audio: ""
        },
        {
          word: "至至",
          pinyin: "ji³ ji³",
          pos: "重疊副詞",
          senses: [
            {
              meaning: "最最，表強調",
              examples: [{ cantonese: "我至至中意就係呢首歌。", mandarin: "我最最喜歡就是這首歌。" }]
            }
          ],
          audio: ""
        },
        {
          word: "將",
          pinyin: "zêng¹",
          pos: "介詞",
          senses: [
            {
              meaning: "把，只用在所涉成分長的句子",
              examples: [{ cantonese: "將頭先買番嚟嘅嘢通通放喺廚房度。", mandarin: "把剛才買回來的東西全部放在廚房裏。" }]
            }
          ],
          audio: ""
        },
        {
          word: "順景",
          pinyin: "sên⁶ ging²",
          pos: "形容詞",
          senses: [
            {
              meaning: "（際遇）好",
              examples: [{ cantonese: "我係前年經濟順景嗰陣買嘅樓。", mandarin: "我是前年經濟好的時候買的房子。" }]
            }
          ],
          audio: ""
        },
        {
          word: "風車",
          pinyin: "fung¹ cé¹",
          pos: "名詞",
          senses: [
            {
              meaning: "廟宇用具，讓善信轉動葉輪，祈求轉運",
              examples: [{ cantonese: "轉吓個風車車葉啦，祈求來年順景。", mandarin: "把風車葉輪轉動一下，祈求來年好運。" }]
            }
          ],
          audio: ""
        },
        {
          word: "到到",
          pinyin: "dou³ dou³",
          pos: "複合介詞",
          senses: [
            {
              meaning: "到了，後隨時間詞語",
              examples: [{ cantonese: "佢到到畢業嗰年結咗婚。", mandarin: "她到了畢業那年結了婚。" }]
            }
          ],
          audio: ""
        },
        {
          word: "廿",
          pinyin: "ya⁶",
          pos: "數詞",
          senses: [
            {
              meaning: "二十，只用於組成複合數詞",
              examples: [{ cantonese: "我大佬廿七歲，細妹廿一歲。", mandarin: "我哥哥二十七歲，妹妹二十一歲。" }]
            }
          ],
          audio: ""
        },
        {
          word: "掕",
          pinyin: "léng³",
          pos: "動詞",
          senses: [
            {
              meaning: "帶上某人，含累贅義",
              examples: [{ cantonese: "一個大人掕住三個細路，確實辛苦。", mandarin: "一個成人帶着仨小孩兒，確實累。" }]
            }
          ],
          audio: ""
        },
        {
          word: "行大運",
          pinyin: "hang⁴ dai⁶ wen⁶",
          pos: "固化動詞",
          senses: [
            {
              meaning: "喜慶日，在特定街區兜圈表示慶祝",
              examples: [{ cantonese: "新人喺典禮完咗後，上車行大運。", mandarin: "新人在典禮完成後，坐車兜圈表示慶祝。" }]
            }
          ],
          audio: ""
        },
        {
          word: "霸位",
          pinyin: "ba³ wei⁶⁻²",
          pos: "動詞",
          senses: [
            {
              meaning: "佔座",
              examples: [{ cantonese: "先到先得，唔畀霸位。", mandarin: "先到先得，不許佔座。" }]
            }
          ],
          audio: ""
        },
        {
          word: "逗利是",
          pinyin: "deo⁶ lei⁶ xi⁶",
          pos: "動詞",
          senses: [
            {
              meaning: "收紅包兒",
              examples: [{ cantonese: "細佬哥至中意逗利是。", mandarin: "小孩兒最喜歡收紅包兒。" }]
            }
          ],
          audio: ""
        },
        {
          word: "正",
          pinyin: "zéng³",
          pos: "感歎詞",
          senses: [
            {
              meaning: "表示讚賞",
              examples: [{ cantonese: "嗰間印度餐廳，正！", mandarin: "那家印度餐廳，棒極了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "學你話齋",
          pinyin: "hog⁶ néi⁵ wa⁶ zai¹",
          pos: "句首短語",
          senses: [
            {
              meaning: "正如你所說的；表示引用別人的話。「你」可用別的代詞或表人的名詞代替。",
              examples: [
                { cantonese: "學佢話齋，做生意誠信第一。", mandarin: "正如他所說，做生意誠信第一。" },
                { cantonese: "學我哋主任話齋，錢係搵唔晒㗎。", mandarin: "正如我們主任所說，你不可能把所有的錢都掙下來。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "唔到你",
          pinyin: "m⁴ dou³ néi⁵",
          pos: "動詞",
          senses: [
            {
              meaning: "你控制不了，表示無奈",
              examples: [{ cantonese: "喺噉嘅情況下，唔到你嘞。", mandarin: "在這樣的情況下，你不得不接受現實。" }]
            }
          ],
          audio: ""
        },
        {
          word: "黐家",
          pinyin: "qi¹ ga¹",
          pos: "動詞",
          senses: [
            {
              meaning: "戀家",
              examples: [{ cantonese: "我老公有度好：黐家。", mandarin: "我老公有個優點：戀家。" }]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（每課兩組）
      dialogues: [
        {
          title: "留港過年",
          fullAudio: "audio/1-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "喂，仲有唔夠一個禮拜就過年，有乜計劃呀？",
              pinyin: "Wei³, zung⁶ yeo⁵ m⁴ geo³ yed¹ go³ lei⁵ bai³ zeo⁶ guo³ nin⁴, yeo⁵ med¹ gei³ wag⁶ a³?",
              mandarin: "喂，還有不到一個星期就過年，有什麼計劃沒有？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "掕住兩個細路，邊度都唔想去，留港過年啦。",
              pinyin: "Léng³ ju⁶ lêng⁵ go³ sei³ lou⁶, bin¹ dou⁶ dou¹ m⁴ sêng² hêu³, leo⁴ gong² guo³ nin⁴ la¹.",
              mandarin: "兩個小孩兒真把我困住了，哪兒也不想去，只好留港過年了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "冇所謂啦，留港過年一樣可以玩得開心。",
              pinyin: "Mou⁵ so² wei⁶ la¹, leo⁴ gong² guo³ nin⁴ yed¹ yêng⁶ ho² yi⁵ wan² deg¹ hoi¹ sem¹.",
              mandarin: "別犯愁，留港過年一樣可以玩兒得開心。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我知，都同佢哋計劃好晒㗎嘞。",
              pinyin: "Ngo⁵ ji¹, dou¹ tung⁴ kêu⁵ déi⁶ gei³ wag⁶ hou² sai³ ga³ leg³.",
              mandarin: "知道，跟他們都計劃好了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "年初一晚尖沙咀有花車匯演噃。",
              pinyin: "Nin⁴ co¹ yed¹ man⁵ Jim¹ Sa¹ Zêu² yeo⁵ fa¹ cé¹ wui⁶ yin² bo³.",
              mandarin: "對了，年初一晚上尖沙咀有花車匯演。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "啲細路緊張到死，下晝五點鐘就要去霸位。",
              pinyin: "Di¹ sei³ lou⁶ gen² zêng¹ dou³ séi², ha⁶ zeo³ ng⁵ dim² zung¹ zeo⁶ yiu³ hêu³ ba³ wei⁶⁻².",
              mandarin: "小孩兒興奮得很，下午五點就要去佔位子。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "年初二晚煙花匯演，百看不厭。逗完利是去睇煙花，佢哋嗰晚直情唔使瞓。",
              pinyin: "Nin⁴ co¹ yi⁶ man⁵ yin¹ fa¹ wui⁶ yin², bag³ hon³ bed¹ yim³. Deo⁶ yun⁴ lei⁶ xi⁶ hêu³ tei² yin¹ fa¹, kêu⁵ déi⁶ go² man⁵ jig⁶ qing⁴ m⁴ sei² fen³.",
              mandarin: "年初二晚煙花匯演，百看不厭。收了紅包兒去看煙花，那天晚上他們簡直不用睡。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "噉又係嘅，煙花年年放，年年新花款。",
              pinyin: "Gem² yeo⁶ hei⁶ gé³, yin¹ fa¹ nin⁴ nin⁴ fong³, nin⁴ nin⁴ sen¹ fa¹ fun².",
              mandarin: "那也是，煙花年年放，年年花式不同。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "年初三赤口噃，畀啲細路瞓番一日嘞。",
              pinyin: "Nin⁴ co¹ sam¹ cég³ heo² bo³, béi² di¹ sei³ lou⁶ fen³ fan¹ yed¹ yed⁶ leg³.",
              mandarin: "年初三赤口，讓小孩兒好好兒睡一天吧。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我就唔得閒嘞，下晝睇跑馬，睇吓有冇橫財運，來年事事馬到功成。",
              pinyin: "Ngo⁵ zeo⁶ m⁴ deg¹ han⁴ leg³, ha⁶ zeo³ tei² pao² ma⁵, tei² ha⁵ yeo⁵ mou⁵ wang⁴ coi⁴ wen⁶, loi⁴ nin⁴ xi⁶ xi⁶ ma⁵ dou³ gung¹ xing⁴.",
              mandarin: "我就忙乎起來了，下午看賽馬，看看有沒有橫財運，來年事事馬到功成。",
              audio: ""
            }
          ]
        },
        {
          title: "外出過年",
          fullAudio: "audio/1-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "聽日我同老婆外出過年，喺度預先同你拜個早年嘞。",
              pinyin: "Ting¹ yed⁶ ngo⁵ tung⁴ lou⁵ po⁴ ngoi⁶ cêd¹ guo³ nin⁴, hei² dou⁶ yu⁶ xin¹ tung⁴ néi⁵ bai³ go³ zou² nin⁴ leg³.",
              mandarin: "明天我跟我愛人外出過年，在這裏預祝你新年快樂。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "多謝，多謝，我又先同你講番句：新年快樂。",
              pinyin: "Do¹ zé⁶, do¹ zé⁶, ngo⁵ yeo⁶ xin¹ tung⁴ néi⁵ gong² fan¹ gêu³: sen¹ nin⁴ fai³ log⁶.",
              mandarin: "謝謝，謝謝，我也先跟你講一句：新年快樂。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "我哋係去日本北海道滑雪。",
              pinyin: "Ngo⁵ déi⁶ hei⁶ hêu³ Yed⁶ Bun² Beg¹ Hoi² Dou⁶ wad⁶ xud³.",
              mandarin: "我們是去日本北海道滑雪。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "正！學你話齋，啲錢係搵嚟使㗎。",
              pinyin: "Zéng³! Hog⁶ néi⁵ wa⁶ zai¹, di¹ qin⁴⁻² hei⁶ wen² lei⁴ sei² ga³.",
              mandarin: "棒極了！正如你所說的，錢是掙來花的。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "呢次去，一嚟了咗老婆嘅心願，想有 BB 之前盡量去玩吓。",
              pinyin: "Ni¹ qi³ hêu³, yed¹ lei⁴ liu⁵ zo² lou⁵ po⁴ gé³ sem¹ yun⁶, sêng² yeo⁵ bi¹ bi¹ ji¹ qin⁴ zên⁶ lêng⁶ hêu³ wan² ha⁵.",
              mandarin: "這次去，一來滿足老婆的心願，想在有小孩兒之前盡量外出走走。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "廿四孝老公噃，唔話得。",
              pinyin: "Ya⁶ séi³ hao³ lou⁵ gung¹ bo³, m⁴ wa⁶ deg¹.",
              mandarin: "你這個老公真會體貼人，不錯不錯。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "二嚟係出去避年，老婆嗰邊嘅姨媽姑爹煩到死。",
              pinyin: "Yi⁶ lei⁴ hei⁶ cêd¹ hêu³ béi⁶ nin⁴, lou⁵ po⁴ go² bin¹ gé³ yi⁴ ma¹ gu¹ dé¹ fan⁴ dou³ séi².",
              mandarin: "二來是出去避年，老婆那邊的七大姑八大姨煩死人。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "冇計啦，結咗婚就唔到你㗎喇。",
              pinyin: "Mou⁵ gei³⁻² la¹, gid³ zo² fen¹ zeo⁶ m⁴ dou³ néi⁵ ga³ la³.",
              mandarin: "沒辦法，結了婚你就控制不了的了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "你又點過年呀？",
              pinyin: "Néi⁵ yeo⁶ dim² guo³ nin⁴ a³?",
              mandarin: "你呢，你打算怎樣過年呀？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "你知啦，我老公好黐家㗎。今年係我哋第三年留港過年。",
              pinyin: "Néi⁵ ji¹ la¹, ngo⁵ lou⁵ gung¹ hou² qi¹ ga¹ ga³. Gem¹ nin⁴⁽²⁾ hei⁶ ngo⁵ déi⁶ dei⁶ sam¹ nin⁴ leo⁴ gong² guo³ nin⁴.",
              mandarin: "你知道的，我老公老愛待在家裏。今年是我們第三年留港過年了。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "利是逗來",
        intro: "香港話「利是」的基本義與普通話相同，即指包着錢的紅紙包兒，用於饋贈和獎勵，但使用範圍有別。香港話包括：",
        items: [
          {
            term: "新年派發",
            desc: "新年期間贈與直系小孩兒或未婚的後輩，以示親情關懷。"
          },
          {
            term: "喜慶場合",
            desc: "喜慶場合（如生日、結婚）派發出去，以取意頭。"
          },
          {
            term: "酬謝需要",
            desc: "酬謝需要，如有人幫了個忙。"
          },
          {
            term: "利利是是",
            desc: "長輩給出遠門的後輩，祝願他（她）「利利是是」，即一路平安，順順利利。"
          },
          {
            term: "大吉利是",
            tag: "安心消災應對語",
            desc: "當聽到不祥語句，即表示：醜嘅唔靈，好嘅靈（但願不祥的意味能消失，吉祥的意味能保持）。",
            example: "如：賭徒步入賭場時，聽見別人說什麼「又嚟賭，唔怕輸呀？」可用「大吉利是」回應。"
          }
        ],
        outro: ""
      }
    },

    // ==================== 第 02 課：恭喜發財（已完整填寫） ====================
    {
      id: 2,
      topic: "問候",
      title: "恭喜發財",
      pinyinTitle: "Gung¹ Héi² Fad³ Coi⁴",

      leadSentence: {
        cantonese: "恭喜發財，利是逗來。",
        mandarin: "恭喜發財，紅包拿來。"
      },

      // 1. 課文
      text: {
        fullAudio: "audio/2-1.mp3",
        sentences: [
          {
            cantonese: "上個世紀五六十年代香港人生活艱苦，老百姓冇病冇痛，不涉官非，不欠債主，大家過得年關，平安是福，完全冇「發財」嘅貪念。",
            pinyin: "Sêng⁶ go³ sei³ géi² ng⁵ lug⁶ seb⁶ nin⁴ doi⁶ Hêng¹ Gong² yen⁴ seng¹ wud⁶ gan¹ fu², lou⁵ bag³ xing³ mou⁵ béng⁶ mou⁵ tung³, bed¹ xib³ gun¹ féi¹, bed¹ him³ zai³ ju², dai⁶ ga¹ guo³ deg¹ nin⁴ guan¹, ping⁴ ngon¹ xi⁶ fug¹, yun⁴ qun⁴ mou⁵ “fad³ coi⁴” gé³ tam¹ nim⁶.",
            mandarin: "上個世紀五六十年代香港人生活艱苦，老百姓沒什麼病患，不涉官非，不欠債主，大家順利過年，平安是福，完全沒有「發財」的貪念。",
            audio: ""
          },
          {
            cantonese: "到咗七十年代，電視開始普及，大家慢慢抵擋唔住電視台「歡樂今宵」嘅影響。",
            pinyin: "Dou³ zo² ced¹ seb⁶ nin⁴ doi⁶, din⁶ xi⁶ hoi¹ qi² pou² keb⁶, dai⁶ ga¹ man⁶ man⁶⁻²⁽¹⁾ dei² dong² m⁴ ju⁶ din⁶ xi⁶ toi⁴ “Fun¹ Log⁶ Gem¹ Xiu¹” gé³ ying² hêng².",
            mandarin: "到了七十年代，電視開始普及，大家慢慢抵擋不住電視台「歡樂今宵」的影響。",
            audio: ""
          },
          {
            cantonese: "「恭喜發財」平地而起。",
            pinyin: "“Gung¹ héi² fad³ coi⁴” ping⁴ déi⁶ yi⁴ héi².",
            mandarin: "「恭喜發財」平地而起。",
            audio: ""
          },
          {
            cantonese: "細佬哥更諗出「恭喜發財，利是逗來」噉嘅講法。",
            pinyin: "Sei³ lou² go¹ geng³ nem² cêd¹ “gung¹ héi² fad³ coi⁴, lei⁶ xi⁶ deo⁶ loi⁴” gem² gé³ gong² fad³.",
            mandarin: "小孩兒更想出「恭喜發財，紅包拿來」這樣的說法。",
            audio: ""
          },
          {
            cantonese: "以前嘅人，亦有祝福語，實實在在，熟人講熟話。",
            pinyin: "Yi⁵ qin⁴ gé³ yen⁴, yig⁶ yeo⁵ zug¹ fug¹ yu⁵, sed⁶ sed⁶ zoi⁶ zoi⁶, sug⁶ yen⁴ gong² sug⁶ wa⁶⁻².",
            mandarin: "以前的人，也有祝福語，實實在在的，看對象來說。",
            audio: ""
          },
          {
            cantonese: "譬如，同老一輩講「身壯力健」，同平輩講「龍馬精神」，同後輩講「快高長大」，而家呢，係生人講生話，就一句「乜乜快樂」。",
            pinyin: "Péi³ yu⁴, tung⁴ lou⁵ yed¹ bui³ gong² “sen¹ zong³ lig⁶ gin⁶”, tung⁴ ping⁴ bui³ gong² “lung⁴ ma⁵ jing¹ sen⁴”, tung⁴ heo⁶ bui³ gong² “fai³ gou¹ zêng² dai⁶”, yi⁴ ga¹ né¹, hei⁶ seng¹ yen⁴ gong² seng¹ wa⁶⁻², zeo⁶ yed¹ gêu³ “med¹ med¹ fai³ log⁶”.",
            mandarin: "譬如，跟老一輩說「身壯力健」，跟平輩說「龍馬精神」，跟後輩說「快高長大」。現在呢，不看對象就一句「什麼什麼快樂」。",
            audio: ""
          },
          {
            cantonese: "呢種泛泛嘅祝福，講咗等於冇講，但係卻避開咗「求財心切」嘅嫌疑。",
            pinyin: "Ni¹ zung² fan⁶ fan⁶ gé³ zug¹ fug¹, gong² zo² deng² yu¹ mou⁵ gong², dan⁶ hei⁶ kêg³ béi⁶ hoi¹ zo² “keo⁴ coi⁴ sem¹ qid³” gé³ yim⁴ yi⁴.",
            mandarin: "這種泛泛的祝福，說了等於沒說，但是卻避開了「求財心切」的嫌疑。",
            audio: ""
          },
          {
            cantonese: "不過，而家啲人心態變咗，真金白銀邊個唔要？",
            pinyin: "Bed¹ guo³, yi⁴ ga¹ di¹ yen⁴ sem¹ tai³ bin³ zo², zen¹ gem¹ bag⁶ ngen⁴ bin¹ go³ m⁴ yiu³?",
            mandarin: "不過，現在的人心態變了，真金白銀誰會嫌棄？",
            audio: ""
          },
          {
            cantonese: "過嚫農曆新年，連鬼佬都識得講 Gung Hei Fat Choy 呀。",
            pinyin: "Guo³ cen¹ nung⁴ lig⁶ sen¹ nin⁴, lin⁴ guei² lou² dou¹ xig¹ deg¹ gong² Gung Hei Fat Choy a³.",
            mandarin: "每逢農曆新年，連老外也懂得說 Gung Hei Fat Choy 了。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "冇病冇痛",
          pinyin: "mou⁵ béng⁶ mou⁵ tung³",
          pos: "謂詞性慣用語",
          senses: [
            {
              meaning: "指身體健康，不受病痛的困擾折磨",
              examples: [{ cantonese: "佢都八十出頭，行得食得，冇病冇痛。", mandarin: "他已經八十出頭，能走能吃，沒什麼病痛。" }]
            }
          ],
          audio: ""
        },
        {
          word: "（細佬）哥",
          pinyin: "(sei³ lou²) go¹",
          pos: "名詞後綴",
          senses: [
            {
              meaning: "添加親切色彩。下文的「（朋友）仔」指同齡、要好的年輕朋友。",
              examples: [
                { cantonese: "我屋企有三個大人，一個細佬哥。", mandarin: "我家裏有三個大人，一個小孩兒。" },
                { cantonese: "佢喺學校都有幾個朋友仔。", mandarin: "他在學校有幾個要好的朋友。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "乜乜",
          pinyin: "med¹ med¹",
          pos: "泛指詞",
          senses: [
            {
              meaning: "用在名詞前，替代某人某物",
              examples: [{ cantonese: "聽講佢係乜乜大學嘅乜乜教授。", mandarin: "聽說他是什麼大學的所謂教授。" }]
            }
          ],
          audio: ""
        },
        {
          word: "上車",
          pinyin: "sêng⁶⁻² cé¹",
          pos: "固化動詞",
          senses: [
            {
              meaning: "喻指首次購買房子",
              examples: [{ cantonese: "而家後生仔上車難，上到車都成身債。", mandarin: "現在年輕人買房子難，買了也負債累累。" }]
            }
          ],
          audio: ""
        },
        {
          word: "真金白銀",
          pinyin: "zen¹ gem¹ bag⁶ ngen⁴",
          pos: "複合名詞",
          senses: [
            {
              meaning: "強調實實在在、正正當當的金錢",
              examples: [{ cantonese: "間屋係真金白銀買返嚟㗎。", mandarin: "房子是用白花花的銀子買回來的。" }]
            }
          ],
          audio: ""
        },
        {
          word: "過嚫",
          pinyin: "guo³ cen¹",
          pos: "動詞",
          senses: [
            {
              meaning: "每逢，可與時間詞或處所詞連用",
              examples: [
                { cantonese: "我哋過嚫年都會去嗰度住幾日。", mandarin: "我們每逢過年都會上那兒住幾天。" },
                { cantonese: "佢過嚫澳門都會同我哋食餐飯。", mandarin: "他每逢到澳門都會跟我們吃頓飯。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "戥",
          pinyin: "deng⁶",
          pos: "介詞",
          senses: [
            {
              meaning: "替，表示正面或負面原因",
              examples: [
                { cantonese: "佢考試得咗，我真戥佢開心。", mandarin: "他考試通過了，我真替他高興。" },
                { cantonese: "呢次升職冇佢份，我哋都戥佢唔抵。", mandarin: "這次他升不了職，我們都替他不值。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "四正",
          pinyin: "xi³ zéng³",
          pos: "形容詞",
          senses: [
            {
              meaning: "形容空間佈局規則整齊",
              examples: [{ cantonese: "間屋間隔好四正，地方好用。", mandarin: "房子設計很規則整齊，地方很見使。" }]
            }
          ],
          audio: ""
        },
        {
          word: "光猛",
          pinyin: "guong¹ mang⁵",
          pos: "形容詞",
          senses: [
            {
              meaning: "形容光線充足",
              examples: [{ cantonese: "大房夠晒光猛，細房差啲。", mandarin: "大的房間光線充足，小的房間差點兒。" }]
            }
          ],
          audio: ""
        },
        {
          word: "字",
          pinyin: "ji⁶",
          pos: "時間詞",
          senses: [
            {
              meaning: "五分鐘的時段成為一個「字」",
              examples: [{ cantonese: "我等咗四個字佢哋仲未到。", mandarin: "我等了二十分鐘他們還沒到。" }]
            }
          ],
          audio: ""
        },
        {
          word: "揀",
          pinyin: "gan²",
          pos: "動詞",
          senses: [
            {
              meaning: "挑，表示選擇",
              examples: [{ cantonese: "畀你揀先，你揀完我至揀。", mandarin: "讓你先挑，你挑完我才挑。" }]
            }
          ],
          audio: ""
        },
        {
          word: "入伙",
          pinyin: "yeb⁶ fo²",
          pos: "動詞",
          senses: [
            {
              meaning: "搬進新居",
              examples: [{ cantonese: "而家仲裝修緊，到下個月至入得伙。", mandarin: "現在還在裝修，到下個月才能搬進去。" }]
            }
          ],
          audio: ""
        },
        {
          word: "預埋",
          pinyin: "yu⁶ mai⁴",
          pos: "動詞",
          senses: [
            {
              meaning: "把某人計算在某項活動中",
              examples: [{ cantonese: "我哋報咗名學廣東話，預埋你個噃。", mandarin: "我們報了名學粵語，把你也算在內了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "啱",
          pinyin: "ngam¹",
          pos: "動詞",
          senses: [
            {
              meaning: "指某項活動適合於某人",
              examples: [{ cantonese: "呢個遊戲啱八歲到十歲嘅細佬哥玩。", mandarin: "這個遊戲適合於八歲到十歲的孩子玩兒。" }]
            }
          ],
          audio: ""
        },
        {
          word: "諗住",
          pinyin: "nem² ju⁶",
          pos: "動詞",
          senses: [
            {
              meaning: "考慮",
              examples: [{ cantonese: "呢個假期你諗住點過？", mandarin: "這個假期你打算怎麼過？" }]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組）
      dialogues: [
        {
          title: "喬遷之喜",
          fullAudio: "audio/2-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "恭喜你哋喬遷之喜。",
              pinyin: "Gung¹ héi² néi⁵ déi⁶ kiu⁴ qin¹ ji¹ héi².",
              mandarin: "恭喜你們喬遷之喜。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "入嚟，入嚟，歡迎歡迎。",
              pinyin: "Yeb⁶ lei⁴, yeb⁶ lei⁴, fun¹ ying⁴ fun¹ ying⁴.",
              mandarin: "進來，進來，歡迎歡迎。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "我都戥你哋開心，辛苦咁多年，卒之上到車。",
              pinyin: "Ngo⁵ dou¹ deng⁶ néi⁵ déi⁶ hoi¹ sem¹, sen¹ fu² gem³ do¹ nin⁴, zêd¹ ji¹ sêng⁶⁻² dou³⁻² cé¹.",
              mandarin: "我實在替你們高興，努力這麼些年，終於買了房子。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我哋等咗好耐先等到呢個筍價。",
              pinyin: "Ngo⁵ déi⁶ deng² zo² hou² noi⁶ xin¹ deng² dou³⁻² ni¹ go³ sên² ga³.",
              mandarin: "我們等了好久才等到這個合算的價錢。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "喂，你間屋間隔好四正，而且夠晒光猛。",
              pinyin: "Wei³, néi⁵ gan¹ ngug¹ gan³ gag³ hou² xi³ zéng³, yi⁴ cé² geo³ sai³ guong¹ mang⁵.",
              mandarin: "嚯，你房子設計很規則而且光線充足。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我哋呢度係兩房戶。樓齡十七年，舊係舊啲，但係生活好方便。",
              pinyin: "Ngo⁵ déi⁶ ni¹ dou⁶ hei⁶ lêng⁵ fong⁴⁻² wu⁶. Leo⁴⁻² ling⁴ seb⁶ ced¹ nin⁴, geo⁶ hei⁶ geo⁶ di¹, dan⁶ hei⁶ seng¹ wud⁶ hou² fong¹ bin⁶.",
              mandarin: "我們這兒是兩房戶。樓齡十七年，舊是舊一點兒，可是生活很方便。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "係噃，呢度好好搵，行兩三個字就係地鐵站。",
              pinyin: "Hei⁶ bo³, ni¹ dou⁶ hou² hou² wen², hang⁴ lêng⁵ sam¹ go³ ji⁶ zeo⁶ hei⁶ déi⁶ tid³ zam⁶.",
              mandarin: "對了，這兒很好找，走十來分鐘就是地鐵站。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "係我老婆揀㗎，左近有齊銀行、商場同食肆㗎。",
              pinyin: "Hei⁶ ngo⁵ lou⁵ po⁴ gan² ga³, zo² gen⁶⁻² yeo⁵ cei⁴ ngen⁴ hong⁴, sêng¹ cêng⁴ tung⁴ xig⁶ xi³ ga³.",
              mandarin: "是我老婆挑的，附近銀行、商場和飯館全有。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "嗱，下禮拜六啦，我哋擺入伙酒，預埋你㗎嘞。",
              pinyin: "Na⁴, ha⁶ lei⁵ bai³ lug⁶ la¹, ngo⁵ déi⁶ bai² yeb⁶ fo² zeo², yu⁶ mai⁴ néi⁵ ga³ leg³.",
              mandarin: "喏，下星期六吧，我們擺個酒席慶祝慶祝，你得來，把你算在內了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "多謝多謝！",
              pinyin: "Do¹ zé⁶ do¹ zé⁶!",
              mandarin: "多謝多謝！",
              audio: ""
            }
          ]
        },
        {
          title: "創業夢想",
          fullAudio: "audio/2-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "好耐冇見，近排點呀？",
              pinyin: "Hou² noi⁶ mou⁵ gin³, gen⁶ pai⁴⁻² dim² a³?",
              mandarin: "好久不見，近況如何？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "都係噉啦。",
              pinyin: "Dou¹ hei⁶ gem² la¹.",
              mandarin: "一切如常。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "仲喺嗰間公司做呀？",
              pinyin: "Zung⁶ hei² go² gan¹ gung¹ xi¹ zou⁶ a⁴?",
              mandarin: "還是在那家公司上班嗎？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "係，不過近排同啲朋友仔傾吓創業噉啦。",
              pinyin: "Hei⁶, bed¹ guo³ gen⁶ pai⁴⁻² tung⁴ di¹ peng⁴ yeo⁵ zei² king¹ ha⁵ cong³ yib⁶ gem² la¹.",
              mandarin: "是的，不過近來跟朋友聊聊創業罷了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "係噃，潮流興創業。",
              pinyin: "Hei⁶ bo³, qiu⁴ leo⁴ hing¹ cong³ yib⁶.",
              mandarin: "對了，潮流興創業。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "喺辦公室做死一世，都唔啱我嘅。",
              pinyin: "Hei² ban⁶ gung¹ sed¹ zou⁶ séi² yed¹ sei³, dou¹ m⁴ ngam¹ ngo⁵ gé³.",
              mandarin: "在辦公室裏幹一輩子，我可一點兒沒興趣。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "諗住自己做老闆呀？競爭好大，風險亦好大個噃。",
              pinyin: "Nem² ju⁶ ji⁶ géi² zou⁶ lou⁵ ban² a³? Ging³ zeng¹ hou² dai⁶, fung¹ him² yig⁶ hou² dai⁶ go³ bo³.",
              mandarin: "想着自己當老闆啊？競爭很大，風險也很大，你知道的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我知，創業係要做功課，要交學費嘅。",
              pinyin: "Ngo⁵ ji¹, cong³ yib⁶ hei⁶ yiu³ zou⁶ gung¹ fo³, yiu³ gao¹ hog⁶ fei³ gé³.",
              mandarin: "我知道，創業是要充分準備，並且要付出代價的。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "你識諗就好，萬事起頭難吖嘛。我祝你哋成功。",
              pinyin: "Néi⁵ xig¹ nem² zeo⁶ hou², man⁶ xi⁶ héi² teo⁴ nan⁴ a¹ ma³. Ngo⁵ zug¹ néi⁵ déi⁶ xing⁴ gung¹.",
              mandarin: "你會考慮就好，俗話說，萬事起頭難。我祝你們成功。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "多謝晒！",
              pinyin: "Do¹ zé⁶ sai³!",
              mandarin: "謝謝！",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "喜慶祝賀",
        intro: "",
        items: [
          {
            term: "新年",
            desc: "心想事成、萬事如意"
          },
          {
            term: "生日",
            desc: "快高長大（對兒童）\n事業有成（對青年）\n福壽安康（對老年）"
          },
          {
            term: "結婚",
            desc: "龍鳳呈祥、富貴榮華"
          },
          {
            term: "開業",
            desc: "大展宏圖、貨如輪轉"
          },
          {
            term: "生意",
            desc: "財源廣進、生意興隆"
          }
        ],
        outro: ""
      }
    },
    // ==================== 第 03 課：茶餐廳（已完整填寫） ====================
    {
      id: 3,
      topic: "飲食",
      title: "茶餐廳",
      pinyinTitle: "Ca⁴ Can¹ Téng¹",

      leadSentence: {
        cantonese: "滿足你「平、靚、正、快」嘅要求。",
        mandarin: "滿足你「平、靚、正、快」的消費需求。"
      },

      // 1. 課文（17 句）
      text: {
        fullAudio: "audio/3-1.mp3",
        sentences: [
          {
            cantonese: "「茶餐廳」，顧名思義，係既供應「茶」又供應「餐」嘅食肆。",
            pinyin: "“Ca⁴ can¹ téng¹”, gu³ ming⁴ xi¹ yi⁶, hei⁶ géi³ gung¹ ying³ “ca⁴” yeo⁶ gung¹ ying³ “can¹” gé³ xig⁶ xi³.",
            mandarin: "「茶餐廳」，顧名思義，是既供應「茶」又供應「餐」的小館。",
            audio: ""
          },
          {
            cantonese: "茶，分唐茶同西茶。",
            pinyin: "Ca⁴, fen¹ tong⁴ ca⁴ tung⁴ sei¹ ca⁴.",
            mandarin: "茶，分唐茶和西茶。",
            audio: ""
          },
          {
            cantonese: "餐，亦分唐餐同西餐。",
            pinyin: "Can¹, yig⁶ fen¹ tong⁴ can¹ tung⁴ sei¹ can¹.",
            mandarin: "餐，也分唐餐和西餐。",
            audio: ""
          },
          {
            cantonese: "香港人講求拚搏，而所謂拚搏，無非係效率同求變嘅心態。",
            pinyin: "Hêng¹ Gong² yen⁴ gong² keo⁴ ping³ bog³, yi⁴ so² wei⁶ ping³ bog³, mou⁴ féi¹ hei⁶ hao⁶ lêd⁶ tung⁴ keo⁴ bin³ gé³ sem¹ tai³.",
            mandarin: "香港人講求拚搏，而所謂拚搏，無非是效率和求變的心態。",
            audio: ""
          },
          {
            cantonese: "反映喺「食」呢方面，唐茶保留喺傳統嘅茶居。",
            pinyin: "Fan² ying² hei² “xig⁶” ni¹ fong¹ min⁶, tong⁴ ca⁴ bou² leo⁴ hei² qun⁴ tung² gé³ ca⁴ gêu¹.",
            mandarin: "反映在「吃」這方面，唐茶保留在傳統的茶樓。",
            audio: ""
          },
          {
            cantonese: "唐餐呢，就集中表現喺粥粉麵飯嗰度。",
            pinyin: "Tong⁴ can¹ né¹, zeo⁶ zab⁶ zung¹ biu² yin⁶ hei² zug¹ fen² min⁶ fan⁶ go² dou⁶.",
            mandarin: "唐餐呢，就集中表現在粥粉麵飯上。",
            audio: ""
          },
          {
            cantonese: "香港嘅茶餐廳脫胎自上世紀五六十年代嘅冰室。",
            pinyin: "Hêng¹ Gong² gé³ ca⁴ can¹ téng¹ tüd³ toi¹ ji⁶ sêng⁶ sei³ géi² ng⁵ lug⁶ seb⁶ nin⁴ doi⁶ gé³ bing¹ sed¹.",
            mandarin: "香港的茶餐廳脫胎自上世紀五六十年代的冰室。",
            audio: ""
          },
          {
            cantonese: "而家油麻地廟街左近仲保留一兩間。",
            pinyin: "Yi⁴ ga¹ Yeo⁴ Ma⁴ Déi⁶⁻² Miu⁶ Gai¹ zo² gen⁶⁻² zung⁶ bou² leo⁴ yed¹ lêng⁵ gan¹.",
            mandarin: "現在油麻地廟街附近還保留一兩家。",
            audio: ""
          },
          {
            cantonese: "標誌為卡位同大吊扇。",
            pinyin: "Biu¹ ji³ wei⁴ ka¹ wei⁶⁻² tung⁴ dai⁶ diu³ xin³.",
            mandarin: "標誌是卡座和大吊扇。",
            audio: ""
          },
          {
            cantonese: "七八十年代逐漸興起嘅茶餐廳，大吊扇畀空調取代咗，但卡位猶在。",
            pinyin: "Ced¹ bad³ seb⁶ nin⁴ doi⁶ zug⁶ jim⁶ hing¹ héi² gé³ ca⁴ can¹ téng¹, dai⁶ diu³ xin³ béi² hung¹ tiu⁴ cêu² doi⁶ zo², dan⁶ ka¹ wei⁶⁻² yeo⁴ zoi⁶.",
            mandarin: "七八十年代逐漸興起的茶餐廳，大吊扇被空調取代了，可卡座還在。",
            audio: ""
          },
          {
            cantonese: "食啲乜呢？",
            pinyin: "Xig⁶ di¹ med¹ né¹?",
            mandarin: "吃什麼呢？",
            audio: ""
          },
          {
            cantonese: "一，西茶，以檸茶、奶茶、咖啡為主；二，唐餐，即中式快餐；三，西式簡餐。",
            pinyin: "Yed¹, sei¹ ca⁴, yi⁵ ning⁴⁻² ca⁴, nai⁵ ca⁴, ga³ fé¹ wei⁴ ju²; yi⁶, tong⁴ can¹, jig¹ zung¹ xig¹ fai³ can¹; sam¹, sei¹ xig¹ gan² can¹.",
            mandarin: "一，西茶，以檸檬茶、加奶的紅茶、咖啡為主；二，唐餐，即中式快餐；三，西式簡餐。",
            audio: ""
          },
          {
            cantonese: "噉就完全符合中下層打工仔要求「平、靚、正、快」嘅消費心理。",
            pinyin: "Gem² zeo⁶ yun⁴ qun⁴ fu⁴ heb⁶ zung¹ ha⁶ ceng⁴ da² gung¹ zei² yiu¹ keo⁴ “péng⁴, léng³, zéng³, fai³” gé³ xiu¹ fei³ sem¹ léi⁵.",
            mandarin: "這就完全符合中下層勞動者要求「平、靚、正、快」的消費心理。",
            audio: ""
          },
          {
            cantonese: "平，便宜。",
            pinyin: "Péng⁴, pin⁴ yi⁴.",
            mandarin: "平，便宜。",
            audio: ""
          },
          {
            cantonese: "靚，食材地道。",
            pinyin: "Léng³, xig⁶ coi⁴ déi⁶ dou⁶.",
            mandarin: "靚，食材地道。",
            audio: ""
          },
          {
            cantonese: "正，夠鑊氣。",
            pinyin: "Zéng³, geo³ wog⁶ héi³.",
            mandarin: "正，夠火候。",
            audio: ""
          },
          {
            cantonese: "快，從落單到埋單半粒鐘搞掂。",
            pinyin: "Fai³, cung⁴ log⁶ dan¹ dou³ mai⁴ dan¹ bun³ leb¹ zung¹ gao² dim⁶.",
            mandarin: "快，從下單到結賬半小時完事。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "食肆",
          pinyin: "xig⁶ xi³",
          pos: "名詞",
          senses: [
            {
              meaning: "大小飯館",
              examples: [{ cantonese: "呢度通街都係食肆。", mandarin: "這兒哪兒都有大小飯館。" }]
            }
          ],
          audio: ""
        },
        {
          word: "唐",
          pinyin: "tong⁴",
          pos: "限定詞",
          senses: [
            {
              meaning: "中國；與外國（洋、番、西）相對",
              examples: [
                { cantonese: "間唐樓幾好住，衰喺冇電梯。", mandarin: "那唐樓住得挺舒服的，差在沒電梯。" },
                { cantonese: "喺而家嘅香港，着唐衫嘅人有，但好少見。", mandarin: "在現在的香港，穿傳統的中式衣服的人還有，但不多見。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "茶居",
          pinyin: "ca⁴ gêu¹",
          pos: "名詞",
          senses: [
            {
              meaning: "茶館的舊稱",
              examples: [{ cantonese: "卅年前嗰度係間茶居。", mandarin: "三十年前那兒是一家茶館。" }]
            }
          ],
          audio: ""
        },
        {
          word: "粥粉麵飯",
          pinyin: "zug¹ fen² min⁶ fan⁶",
          pos: "固定格式",
          senses: [
            {
              meaning: "茶餐廳的主流食物",
              examples: [{ cantonese: "間茶餐廳粥粉麵飯樣樣齊。", mandarin: "那家茶餐廳粥粉麵飯都不缺。" }]
            }
          ],
          audio: ""
        },
        {
          word: "冰室",
          pinyin: "bing¹ sed¹",
          pos: "名詞",
          senses: [
            {
              meaning: "供應冰凍飲料的小館",
              examples: [{ cantonese: "油麻地仲有一兩間懷舊冰室。", mandarin: "油麻地還有一兩家懷舊冰室。" }]
            }
          ],
          audio: ""
        },
        {
          word: "左近",
          pinyin: "zo² gen⁶⁻²",
          pos: "名詞",
          senses: [
            {
              meaning: "附近",
              examples: [
                { cantonese: "唔該，左近有冇超市呀？", mandarin: "請問，附近有超市嗎？" },
                { cantonese: "佢就住喺左近。", mandarin: "他就住在附近。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "卡位",
          pinyin: "ka¹ wei⁶⁻²",
          pos: "名詞",
          senses: [
            {
              meaning: "雙雙面對的座位，類似火車的硬席",
              examples: [{ cantonese: "我中意坐兩人卡位，好傾偈。", mandarin: "我喜歡坐兩人的卡座，方便聊天。" }]
            }
          ],
          audio: ""
        },
        {
          word: "畀／俾",
          pinyin: "béi²",
          pos: "介詞",
          senses: [
            {
              meaning: "給；付給",
              examples: [
                { cantonese: "我應該畀你，定係畀佢？", mandarin: "我應該給你，還是給他？" },
                { cantonese: "你唔使畀小費，呢度唔興。", mandarin: "你不用給小費，這兒用不着。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "打工仔",
          pinyin: "da² gung¹ zei²",
          pos: "名詞",
          senses: [
            {
              meaning: "工薪階層的成員",
              examples: [{ cantonese: "有時候，做打工仔舒服過做老細。", mandarin: "有時候，員工比老闆舒服。" }]
            }
          ],
          audio: ""
        },
        {
          word: "夠鑊氣",
          pinyin: "geo³ wog⁶ héi³",
          pos: "固定格式",
          senses: [
            {
              meaning: "火候到家",
              examples: [{ cantonese: "佢炒餸一流，夠晒鑊氣。", mandarin: "她很會炒菜，火候很到家。" }]
            }
          ],
          audio: ""
        },
        {
          word: "搞掂",
          pinyin: "gao² dim⁶",
          pos: "動詞",
          senses: [
            {
              meaning: "終於完成",
              examples: [
                { cantonese: "佢好識整電腦，兩下手腳搞掂。", mandarin: "他很會修理電腦，兩下子完事。" },
                { cantonese: "做到夜晚十二點仲未搞掂。", mandarin: "幹到夜裏十二點還沒完事。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "落單",
          pinyin: "log⁶ dan¹",
          pos: "動詞",
          senses: [
            {
              meaning: "（顧客）點菜下單子",
              examples: [{ cantonese: "唔該同我哋落單吖。", mandarin: "勞駕給我們下單子。" }]
            }
          ],
          audio: ""
        },
        {
          word: "埋單",
          pinyin: "mai⁴ dan¹",
          pos: "動詞",
          senses: [
            {
              meaning: "（飯館顧客）結賬。注意：在這裏香港話只用「埋單」，不用「買單」。",
              examples: [
                { cantonese: "邊度埋單？", mandarin: "哪兒付款？" },
                { cantonese: "你哋邊個埋單？", mandarin: "你們誰付款？" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "粒鐘",
          pinyin: "leb¹ zung¹",
          pos: "名詞",
          senses: [
            {
              meaning: "小時",
              examples: [
                { cantonese: "整呢味嘢要半粒鐘。", mandarin: "做這個菜要半小時。" },
                { cantonese: "排隊排咗兩粒鐘，腳都軟埋。", mandarin: "排隊排了兩小時，腿直發軟。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "你同我定",
          pinyin: "néi⁵ tung⁴ ngo⁵ ding⁶",
          pos: "安慰用語",
          senses: [
            {
              meaning: "別着急；別擔心",
              examples: [{ cantonese: "死嘞，呢次實遲到。——你同我定。", mandarin: "糟糕，這次準遲到。——放心好了（不會遲到的）。" }]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "飲啲乜？",
          fullAudio: "audio/3-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "行到攰到死，搵地方唞吓隻腳嘍喂。",
              pinyin: "Hang⁴ dou³ gui⁶ dou³ séi², wen² déi⁶ fong¹ teo² ha⁵ zég³ gêg³ lo³ wei³.",
              mandarin: "走得累極了，找個地方歇歇腿吧。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "好嘢，前面有間茶餐廳。",
              pinyin: "Hou² yé⁵, qin⁴ min⁶ yeo⁵ gan¹ ca⁴ can¹ téng¹.",
              mandarin: "真巧，前面就有一家茶餐廳。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "你飲啲乜？我先嚟杯凍檸茶。",
              pinyin: "Néi⁵ yem² di¹ med¹? Ngo⁵ xin¹ lei⁴ bui¹ dung³ ning⁴⁻² ca⁴.",
              mandarin: "你喝什麼？我先來一杯凍檸檬茶。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "凍檸樂啦。你呢？",
              pinyin: "Dung³ ning⁴⁻² log⁶ la¹. Néi⁵ né¹?",
              mandarin: "凍檸檬兌可樂，你呢？",
              audio: ""
            },
            {
              speaker: "丙",
              cantonese: "我覺得七喜好飲啲，可樂甜得滯。噉唔該嚟杯凍檸七。",
              pinyin: "Ngo⁵ gog³ deg¹ ced¹ héi² hou² yem² di¹, ho² log⁶ tim⁴ deg¹ zei⁶. Gem² m⁴ goi¹ lei⁴ bui¹ dung³ ning⁴⁻² ced¹.",
              mandarin: "我覺得七喜好喝點兒，可樂太甜了。勞駕就來一杯凍檸檬兌七喜汽水兒好了。",
              audio: ""
            },
            {
              speaker: "丁",
              cantonese: "哈，乜你哋個個都叫檸檬飲料嘅。我呀，凍檸蜜。",
              pinyin: "Ha¹, med¹ néi⁵ déi⁶ go³ go³ dou¹ giu³ ning⁴ mung¹ yem² liu⁶⁻² gé². Ngo⁵ a³, dung³ ning⁴⁻² med⁶.",
              mandarin: "哈，你們怎麼人人都點檸檬飲料。我呀，凍檸檬兌蜂蜜。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "有少少餓添，唔該嚟個菠蘿油，嚟四個啦。",
              pinyin: "Yeo⁵ xiu² xiu² ngo⁶ tim¹, m⁴ goi¹ lei⁴ go³ bo¹ lo⁴ yeo⁴, lei⁴ séi³ go³ la¹.",
              mandarin: "感覺有點兒餓了，勞駕來一個菠蘿包夾黃油，來四個吧。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "三個好喇。我唔食，怕肥。",
              pinyin: "Sam¹ go³ hou² la³. Ngo⁵ m⁴ xig⁶, pa³ féi⁴.",
              mandarin: "三個夠了。我不吃，怕油膩。",
              audio: ""
            },
            {
              speaker: "丙",
              cantonese: "唔該埋單，我請。",
              pinyin: "M⁴ goi¹ mai⁴ dan¹, ngo⁵ céng².",
              mandarin: "勞駕結賬，我請客。",
              audio: ""
            },
            {
              speaker: "服務員",
              cantonese: "出便畀。",
              pinyin: "Cêd¹ bin⁶ béi².",
              mandarin: "請到舖子前台付款。",
              audio: ""
            }
          ]
        },
        {
          title: "食啲乜？",
          fullAudio: "audio/3-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "時間唔多，就喺呢度食罷啦。",
              pinyin: "Xi⁴ gan¹ m⁴ do¹, zeo⁶ hei² ni¹ dou⁶ xig⁶ ba² la¹.",
              mandarin: "時間不多，就在這兒吃算了。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "啱好嗰度有四個人嘅卡位。",
              pinyin: "Ngam¹ hou² go² dou⁶ yeo⁵ séi³ go³ yen⁴ gé³ ka¹ wei⁶⁻².",
              mandarin: "那兒剛好有四個人坐的卡座。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "大家食乜，快啲叫。",
              pinyin: "Dai⁶ ga¹ xig⁶ med¹, fai³ di¹ giu³.",
              mandarin: "大家吃什麼，快點兒要。",
              audio: ""
            },
            {
              speaker: "丙",
              cantonese: "四個乾炒牛河，再嚟一窩生菜魚片粥。",
              pinyin: "Séi³ go³ gon¹ cao² ngeo⁴ ho⁴⁻², zoi³ lei⁴ yed¹ wo¹ sang¹ coi³ yu⁴ pin³⁻² zug¹.",
              mandarin: "四客乾炒牛肉河粉，再來一小鍋生菜魚片粥。",
              audio: ""
            },
            {
              speaker: "丁",
              cantonese: "呢度啲乾炒牛河掂唔掂㗎？",
              pinyin: "Ni¹ dou⁶ di¹ gon¹ cao² ngeo⁴ ho⁴⁻² dim⁶ m⁴ dim⁶ ga³?",
              mandarin: "這兒的乾炒牛肉河粉行不行啊？",
              audio: ""
            },
            {
              speaker: "丙",
              cantonese: "你同我定。我試過幾次都質量穩定，正！",
              pinyin: "Néi⁵ tung⁴ ngo⁵ ding⁶. Ngo⁵ xi³ guo³ géi² qi³ dou¹ zed¹ lêng⁶ wen² ding⁶, zéng³!",
              mandarin: "你放心好了。我嚐過很多次，覺得質量穩定，不錯！",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "牛河好難炒㗎。牛肉要薄身，河粉要彈牙，鑊氣又要夠。",
              pinyin: "Ngeo⁴ ho⁴⁻² hou² nan⁴ cao² ga³. Ngeo⁴ yug⁶ yiu³ bog⁶ sen¹, ho⁴ fen² yiu³ dan⁶ nga⁴, wog⁶ héi³ yeo⁶ yiu³ geo³.",
              mandarin: "牛肉河粉很難炒，牛肉切得要薄，河粉爽口而不黏牙，還有火候要掌握得很好。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "點啲芥辣一流。",
              pinyin: "Dim² di¹ gai³ lad⁶ yed¹ leo⁴.",
              mandarin: "蘸着芥末吃，沒治了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "而家真係好難搵到正宗嘅乾炒牛河嘞。",
              pinyin: "Yi⁴ ga¹ zen¹ hei⁶ hou² nan⁴ wen² dou³⁻² jing³ zung¹ gé³ gon¹ cao² ngeo⁴ ho⁴⁻² leg³.",
              mandarin: "現在真是很難找到正宗的乾炒牛肉河粉了。",
              audio: ""
            },
            {
              speaker: "丙",
              cantonese: "所以話呢，味道屬於集體回憶嚟㗎。",
              pinyin: "So² yi⁵ wa⁶ né¹, méi⁶ dou⁶ sug⁶ yu¹ zeb⁶ tei² wui⁴ yig¹ lei⁴ ga³.",
              mandarin: "所以我說呀，味道確實屬於集體回憶。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "食肆用語",
        intro: "",
        items: [
          {
            term: "走",
            desc: "指顧客要求製作食物時免除某種調料。",
            example: "如：「走青」，粥品不要擱蔥花；「走色」，蓋飯不要擱醬油；「走糖」，咖啡不要擱糖；「走辣」，菜餚不擱辣味調料。"
          },
          {
            term: "餅",
            desc: "點心中的「餅」在香港師奶中有特殊地位。除了自用，一般用作送禮。品種繁多，味道各異，如「杏仁餅」和「雞仔餅」就大不相同。",
            example: "注意：「老婆餅」是甜的，而「老公餅」是鹹的。"
          },
          {
            term: "鑊",
            desc: "凡炒必講求「鑊氣」。飯館能否贏得口碑，就要信奉「鑊氣是王道」這一信條。「鑊」在香港話中衍生出不少俗語：",
            example: "如：「孭鑊」（背黑鍋）；「補鑊」（做錯了事，盡力挽救）；「大鑊」（用作感歎詞，喻糟糕透頂，大難臨頭）；至於「打鑊甘」（近乎黑社會用語，喻狠揍某人）。"
          },
          {
            term: "雞與鴨",
            desc: "雞與鴨，形象對立，常用搭配為：",
            example: "「雞同鴨講」（喻兩人語言或話題上無法溝通）；「雞手鴨腳」（喻某人做事笨手笨腳，不利落）；「雞毛鴨血」（喻某人投資損失慘重）。"
          },
          {
            term: "乾炒與濕炒",
            desc: "你要一份炒牛河，往往需要進一步明確，是「乾炒」還是「濕炒」。前者河粉乾身，用醬油炒，配料為豆芽菜。後者河粉濕身，不用醬油而用青柿子椒勾芡。"
          }
        ],
        outro: ""
      }
    },

    // ==================== 第 04 課：購物天堂（已完整填寫） ====================
    {
      id: 4,
      topic: "購物",
      title: "購物天堂",
      pinyinTitle: "Keo³ Med⁶ Tin¹ Tong⁴",

      leadSentence: {
        cantonese: "去香港買嘢，首選中環。",
        mandarin: "去香港購物，首選中環。"
      },

      // 1. 課文（17 句）
      text: {
        fullAudio: "audio/4-1.mp3",
        sentences: [
          {
            cantonese: "香港點解叫做「購物天堂」嘅？",
            pinyin: "Hêng¹ Gong² dim² gai² giu³ zou⁶ “keo³ med⁶ tin¹ tong⁴” gé³?",
            mandarin: "香港為什麼叫做「購物天堂」呢？",
            audio: ""
          },
          {
            cantonese: "自由港囉。",
            pinyin: "Ji⁶ yeo⁴ gong² lo¹.",
            mandarin: "自由港嘛。",
            audio: ""
          },
          {
            cantonese: "除煙酒之外，乜嘢都唔使打稅。",
            pinyin: "Cêu⁴ yin¹ zeo² ji¹ ngoi⁶, med¹ yé⁵ dou¹ m⁴ sei² da² sêu³.",
            mandarin: "除了煙酒之外，什麼都不用繳稅。",
            audio: ""
          },
          {
            cantonese: "噉，啲嘢就平，款式就多噉解。",
            pinyin: "Gem², di¹ yé⁵ zeo⁶ péng⁴, fun² xig¹ zeo⁶ do¹ gem² gai².",
            mandarin: "所以東西便宜，款式多樣。",
            audio: ""
          },
          {
            cantonese: "無論喺香港定係九龍，地鐵沿線就係最好嘅購物導圖。",
            pinyin: "Mou⁴ lên⁶ hei² Hêng¹ Gong² ding⁶ hei⁶ Geo² Lung⁴, déi⁶ tid³ yin⁴ xin³ zeo⁶ hei⁶ zêu³ hou² gé³ keo³ med⁶ dou⁶ tou⁴.",
            mandarin: "無論在香港或者九龍，地鐵沿線就是最佳的購物導圖。",
            audio: ""
          },
          {
            cantonese: "去香港買嘢，首選中環；而中環嘅檔次一般高過九龍。",
            pinyin: "Hêu³ Hêng¹ Gong² mai⁵ yé⁵, seo² xun² Zung¹ Wan⁴; yi⁴ Zung¹ Wan⁴ gé³ dong³ qi³ yed¹ bun¹ gou¹ guo³ Geo² Lung⁴.",
            mandarin: "去香港購物，首選中環，而中環的檔次一般比九龍高。",
            audio: ""
          },
          {
            cantonese: "如果要睇睇世界知名時裝品牌，唔少得去吓置地廣場。",
            pinyin: "Yu⁴ guo² yiu³ tei² tei² sei³ gai³ ji¹ ming⁴ xi⁴ zong¹ ben² pai⁴, m⁴ xiu² deg¹ hêu³ ha⁵ Ji³ Déi⁶ Guong² Cêng⁴.",
            mandarin: "如果要看看世界知名時裝品牌，免不了要逛逛置地廣場。",
            audio: ""
          },
          {
            cantonese: "置地廣場雖然經已有啲歷史，但係進駐嗰度好多都係品牌嘅旗艦店。",
            pinyin: "Ji³ Déi⁶ Guong² Cêng⁴ sêu¹ yin⁴ ging¹ yi⁵ yeo⁵ di¹ lig⁶ xi², dan⁶ hei⁶ zên³ ju³ go² dou⁶ hou² do¹ dou¹ hei⁶ ben² pai⁴ gé³ kéi⁴ lam⁶ dim³.",
            mandarin: "置地廣場雖然已經有點兒老舊，但是進駐那邊許多都是品牌的旗艦店。",
            audio: ""
          },
          {
            cantonese: "行完中環，去吓銅鑼灣嘅時代廣場都好。",
            pinyin: "Hang⁴ yun⁴ Zung¹ Wan⁴, hêu³ ha⁵ Tung⁴ Lo⁴ Wan¹ gé³ Xi⁴ Doi⁶ Guong² Cêng⁴ dou¹ hou².",
            mandarin: "看完中環，就去銅鑼灣的時代廣場看看好了。",
            audio: ""
          },
          {
            cantonese: "九龍就去油尖旺區。",
            pinyin: "Geo² Lung⁴ zeo⁶ hêu³ Yeo⁴ Jim¹ Wong⁶ kêu¹.",
            mandarin: "九龍就去油尖旺區。",
            audio: ""
          },
          {
            cantonese: "「油」係油麻地，「尖」係尖沙咀，「旺」係旺角。",
            pinyin: "“Yeo⁴” hei⁶ Yeo⁴ Ma⁴ Déi⁶⁻², “jim¹” hei⁶ Jim¹ Sa¹ Zêu², “wong⁶” hei⁶ Wong⁶ Gog³.",
            mandarin: "「油」是油麻地，「尖」是尖沙咀，「旺」是旺角。",
            audio: ""
          },
          {
            cantonese: "嗰度乜都有得買，乜嘢價錢都有得傾。",
            pinyin: "Go² dou⁶ med¹ dou¹ yeo⁵ deg¹ mai⁵, med¹ yé⁵ ga³ qin⁴ dou¹ yeo⁵ deg¹ king¹.",
            mandarin: "那裏什麼都可以買得到，什麼價錢都可以商議。",
            audio: ""
          },
          {
            cantonese: "不過，千祈唔好去做水魚。",
            pinyin: "Bed¹ guo³, qin¹ kéi⁴ m⁴ hou² hêu³ zou⁶ sêu² yu⁴⁻².",
            mandarin: "不過，千萬當心別讓宰。",
            audio: ""
          },
          {
            cantonese: "特別係油旺區，劏客事件屢屢發生。",
            pinyin: "Deg⁶ bid⁶ hei⁶ Yeo⁴ Wong⁶ kêu¹, tong¹ hag³ xi⁶ gin⁶⁻² lêu⁵ lêu⁵ fad³ seng¹.",
            mandarin: "特別是油旺區，宰客事件屢屢發生。",
            audio: ""
          },
          {
            cantonese: "點樣先唔會中招？",
            pinyin: "Dim² yêng⁶⁻² xin¹ m⁴ wui⁵ zung³ jiu¹?",
            mandarin: "怎樣才不會受騙？",
            audio: ""
          },
          {
            cantonese: "好多時都喺常識範圍。",
            pinyin: "Hou² do¹ xi⁴ dou¹ hei² sêng⁴ xig¹ fan⁶ wei⁴.",
            mandarin: "很多時候都在常識範圍，",
            audio: ""
          },
          {
            cantonese: "諗住買乜要做足功課呀，財不可外露呀，等等。",
            pinyin: "Nem² ju⁶ mai⁵ med¹ yiu³ zou⁶ zug¹ gung¹ fo³ a³, coi⁴ bed¹ ho² ngoi⁶ lou⁶ a³, deng² deng².",
            mandarin: "譬如說，想着要買什麼得預先了解清楚，財不可外露，等等。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（16 張卡片）
      vocab: [
        {
          word: "囉",
          pinyin: "lo¹",
          pos: "句末助詞",
          senses: [
            {
              meaning: "表示明顯的事實",
              examples: [{ cantonese: "邊個遲到？——佢囉。", mandarin: "誰遲到了？——他唄。" }]
            }
          ],
          audio: ""
        },
        {
          word: "打稅",
          pinyin: "da² sêu³",
          pos: "動詞",
          senses: [
            {
              meaning: "上稅",
              examples: [{ cantonese: "呢啲嘢要打稅個噃。", mandarin: "這些東西得上稅。" }]
            }
          ],
          audio: ""
        },
        {
          word: "平",
          pinyin: "péng⁴",
          pos: "形容詞",
          senses: [
            {
              meaning: "便宜",
              examples: [
                { cantonese: "我以為呢度平，嗰度仲平。", mandarin: "我以為這兒便宜，那兒更便宜。" },
                { cantonese: "平係平咗啲，但係冇平到邊度去。", mandarin: "是便宜了點兒，但沒便宜到哪兒去。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "噉解",
          pinyin: "gem² gai²",
          pos: "句末助詞",
          senses: [
            {
              meaning: "表示原因",
              examples: [{ cantonese: "佢冇打電話嚟，即係佢唔去噉解。", mandarin: "她沒打電話來，這表明她不去。" }]
            }
          ],
          audio: ""
        },
        {
          word: "定係",
          pinyin: "ding⁶ hei⁶",
          pos: "連詞",
          senses: [
            {
              meaning: "還是，用於疑問句，表示選擇",
              examples: [
                { cantonese: "你去定係佢去？", mandarin: "你去還是他去？" },
                { cantonese: "你諗住聽日去定係後日先去？", mandarin: "你想明天去還是後天才去？" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "過",
          pinyin: "guo³",
          pos: "助詞",
          senses: [
            {
              meaning: "用在形容詞後面，表示比較",
              examples: [
                { cantonese: "呢間飯店平過嗰間。", mandarin: "這家飯館比那家便宜。" },
                { cantonese: "佢老婆薪水高過佢。", mandarin: "他老婆工資比他高。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "唔少得",
          pinyin: "m⁴ xiu² deg¹",
          pos: "副詞",
          senses: [
            {
              meaning: "免不了",
              examples: [{ cantonese: "過嚫澳門，唔少得買啲手信返嚟。", mandarin: "每逢去澳門，免不了買點兒手信回來。" }]
            }
          ],
          audio: ""
        },
        {
          word: "都好",
          pinyin: "dou¹ hou²",
          pos: "句末助詞",
          senses: [
            {
              meaning: "表示可以接受的選擇",
              examples: [{ cantonese: "冇人去，你去都好。", mandarin: "沒人去，你去也行。" }]
            }
          ],
          audio: ""
        },
        {
          word: "有得傾",
          pinyin: "yeo⁵ deg¹ king¹",
          pos: "動詞",
          senses: [
            {
              meaning: "有商量的餘地",
              examples: [
                { cantonese: "嗰件事仲有得傾。", mandarin: "那件事還可以商量着辦。" },
                { cantonese: "唔好意思，你嗰件事冇得傾。", mandarin: "對不起，你那件事沒法解決。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "做水魚",
          pinyin: "zou⁶ sêu² yu⁴⁻²",
          pos: "固化動詞",
          senses: [
            {
              meaning: "受騙（錢財損失）",
              examples: [{ cantonese: "以為執到平嘢，結果做咗水魚。", mandarin: "以為撿到便宜貨，結果被人騙了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "劏",
          pinyin: "tong¹",
          pos: "動詞",
          senses: [
            {
              meaning: "宰（客）",
              examples: [
                { cantonese: "唔劏你劏邊個？", mandarin: "宰你沒商量。" },
                { cantonese: "唔想畀人劏，最好唔好幫襯嗰度。", mandarin: "不想給人宰，最好別光顧那兒。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "今時唔同往日",
          pinyin: "gem¹ xi⁴ m⁴ tung⁴ wong⁵ yed⁶",
          pos: "成語",
          senses: [
            {
              meaning: "不可同日而語",
              examples: [{ cantonese: "今時唔同往日，一千蚊唔見使。", mandarin: "現在跟以前不一樣了，一千塊錢不禁花。" }]
            }
          ],
          audio: ""
        },
        {
          word: "梗係",
          pinyin: "geng² hei⁶",
          pos: "副詞",
          senses: [
            {
              meaning: "當然，表示肯定",
              examples: [
                { cantonese: "梗係佢啦，仲有邊個啫？", mandarin: "當然是他，還會有誰？" },
                { cantonese: "出咁高價，梗係唔得啦。", mandarin: "出那麼高的價錢，當然不行嘍。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "通街",
          pinyin: "tung¹ gai¹",
          pos: "副詞",
          senses: [
            {
              meaning: "到處（在特定範圍內）",
              examples: [{ cantonese: "咁嘅嘢喺香港，通街都有得賣。", mandarin: "這種東西在香港，哪兒哪兒都買得着。" }]
            }
          ],
          audio: ""
        },
        {
          word: "點為之",
          pinyin: "dim² wei⁴ ji¹",
          pos: "疑問詞",
          senses: [
            {
              meaning: "怎麼才算",
              examples: [{ cantonese: "點為之「過分」，有時好難講。", mandarin: "怎麼才算「過分」，有時很難判定。" }]
            }
          ],
          audio: ""
        },
        {
          word: "出世紙",
          pinyin: "cêd¹ sei³ ji²",
          pos: "名詞",
          senses: [
            {
              meaning: "出生證明",
              examples: [{ cantonese: "你有冇帶 BB 嘅出生紙嚟？", mandarin: "你有沒有帶小孩兒的出生證明來？" }]
            },
            {
              meaning: "產品來源證",
              examples: [{ cantonese: "隻錶冇出世紙買唔過。", mandarin: "這手錶沒有產品來源證就不買了。" }]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "炒唔炒得起",
          fullAudio: "audio/4-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "你話今年嘅蘋果 iPhone 炒唔炒得起吖嗱？",
              pinyin: "Néi⁵ wa⁶ gem¹ nin⁴ gé³ ping⁴ guo² iPhone cao² m⁴ cao² deg¹ héi² a¹ na⁴?",
              mandarin: "你說今年的蘋果 iPhone 能炒起來嗎？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "今時唔同往日嘞。以往港版機由於內地需求大，有一定嘅二手炒賣市場。",
              pinyin: "Gem¹ xi⁴ m⁴ tung⁴ wong⁵ yed⁶ leg³. Yi⁵ wong⁵ gong² ban² géi¹ yeo⁴ yu¹ noi⁶ déi⁶ sêu¹ keo⁴ dai⁶, yeo⁵ yed¹ ding⁶ gé³ yi⁶ seo² cao² mai⁶ xi⁵ cêng⁴.",
              mandarin: "不可同日而語了。以往港版機由於內地需求大，有一定的二手炒賣市場。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "今年港深兩地同時預售噃，有乜影響呢？",
              pinyin: "Gem¹ nin⁴ gong² sem¹ lêng⁵ déi⁶ tung⁴ xi⁴ yu⁶ seo⁶ bo³, yeo⁵ med¹ ying² hêng² né¹?",
              mandarin: "今年港深兩地同時預售，有什麼影響呢？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "梗係有啦，內地嘅需求梗受影響啦。",
              pinyin: "Geng² hei⁶ yeo⁵ la¹, noi⁶ déi⁶ gé³ sêu¹ keo⁴ geng² seo⁶ ying² hêng² la¹.",
              mandarin: "當然有，內地的需求當然受影響了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "不過，港版機平內地機成九百蚊噃。",
              pinyin: "Bed¹ guo³, gong² ban² géi¹ péng⁴ noi⁶ déi⁶ géi¹ séng⁴ geo² bag³ men¹ bo³.",
              mandarin: "不過，港版機比內地機便宜九百塊錢哪。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "九百蚊啫。港版機運上去要一定嘅成本，而且銷路唔明朗。",
              pinyin: "Geo² bag³ men¹ zé¹. Gong² ban² géi¹ wen⁶ sêng⁵ hêu³ yiu³ yed¹ ding⁶ gé³ xing⁴ bun², yi⁴ cé² xiu¹ lou⁶ m⁴ ming⁴ long⁵.",
              mandarin: "才九百塊。港版機運上去要一定的成本，而且銷路不明朗。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "聽講有隻玫瑰金幾犀利㗎。",
              pinyin: "Téng¹ gong² yeo⁵ zég³ mui⁴ guei³ gem¹ géi² sei¹ léi⁶ ga³.",
              mandarin: "聽說有部玫瑰金挺厲害的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "冇錯。玫瑰金 iPhone 7 Plus 128G，買家轉手會多賺 6000 港紙，噉又點啫？",
              pinyin: "Mou⁵ co³. Mui⁴ guei³ gem¹ iPhone ced¹ Plus yed¹ bag³ yi⁶ seb⁶ bad³ G, mai⁵ ga¹ jun² seo² wui⁵ do¹ zan⁶ lug⁶ qin¹ gong² ji², gem² yeo⁶ dim² zé¹?",
              mandarin: "沒錯，玫瑰金 iPhone 7 Plus 128G，買家轉手可多賺 6000 塊港幣，那又怎麼樣？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "啱聽，就怕炒唔起，炒賣時間越短，個價就越會瘋狂插水。",
              pinyin: "Ngam¹ téng¹, zeo⁶ pa³ cao² m⁴ héi², cao² mai⁶ xi⁴ gan³ yud⁶ dün², go³ ga³ zeo⁶ yud⁶ wui⁵ fung¹ kuong⁴ cab³ sêu².",
              mandarin: "說得對，只怕炒不起來，炒賣時間越短，價格就越會瘋狂跳樓。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "冇計啦，內地果粉就等住 iPhone 8 面世。",
              pinyin: "Mou⁵ gei³⁻² la¹, noi⁶ déi⁶ guo² fen² zeo⁶ deng² ju⁶ iPhone bad³ min⁶ sei³.",
              mandarin: "沒轍了，內地果粉就期待 iPhone 8 面世。",
              audio: ""
            }
          ]
        },
        {
          title: "劏你都有份",
          fullAudio: "audio/4-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "我聽日下晝返深圳，上晝喺旺角飲完茶，想去買番隻靚錶，去邊度買好呀？",
              pinyin: "Ngo⁵ ting¹ yed⁶ ha⁶ zeo³ fan¹ Sem¹ Zen³, sêng⁶ zeo³ hei² Wong⁶ Gog³ yem² yun⁴ ca⁴, sêng² hêu³ mai⁵ fan¹ zég³ léng³ biu¹, hêu³ bin¹ dou⁶ mai⁵ hou² a³?",
              mandarin: "我明天下午回深圳，上午在旺角喝茶完了想去買一隻好的手錶，到哪兒買好呀？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "旺角通街都有靚錶賣，不過你要注意唔好畀人劏噃。",
              pinyin: "Wong⁶ Gog³ tung¹ gai¹ dou¹ yeo⁵ léng³ biu¹ mai⁶, bed¹ guo³ néi⁵ yiu³ ju³ yi³ m⁴ hou² béi² yen⁴ tong¹ bo³.",
              mandarin: "旺角哪兒哪兒都有好錶賣，不過你得注意別讓人家宰。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "我就怕呢樣。",
              pinyin: "Ngo⁵ zeo⁶ pa³ ni¹ yêng⁶.",
              mandarin: "我就害怕給人宰。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "又唔使咁驚青。嗱，盡量幫襯門口黏住「優」呀「正」呀標籤嘅專門店。",
              pinyin: "Yeo⁶ m⁴ sei² gem³ géng¹ céng¹. Na⁴, zên⁶ lêng⁶ bong¹ cen³ mun⁴ heo² qi¹ ju⁶ “yeo¹” a³ “zéng³” a³ biu¹ qim¹ gé³ jun¹ mun⁴ dim³.",
              mandarin: "用不着那麼擔心。喏，盡量光顧門口貼着「優」呀「正」呀標籤的專門店。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "我會㗎嘞。",
              pinyin: "Ngo⁵ wui⁵ ga³ leg³.",
              mandarin: "我會的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "問題係當你揀到眼花繚亂嗰陣，又或者啲 sales 起勢噉氹你，你經已畀人呃咗都唔知。",
              pinyin: "Men⁶ tei⁴ hei⁶ dong¹ néi⁵ gan² dou³ ngan⁵ fa¹ liu⁴ lün⁶ go² zen⁶⁻², yeo⁶ wag⁶ zé² di¹ sales héi² sei³ gem² tem³ néi⁵, néi⁵ ging¹ yi⁵ béi² yen⁴ ngag¹ zo² dou¹ m⁴ ji¹.",
              mandarin: "問題是當你挑到眼花繚亂的時候，又或者售貨員使勁地哄你，你可能讓人騙了還蒙在鼓裏呢。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "係噃，我會打醒精神㗎嘞。",
              pinyin: "Hei⁶ bo³, ngo⁵ wui⁵ da² xing² jing¹ sen⁴ ga³ leg³.",
              mandarin: "那是，我會特別小心的了。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "仲有，買錶一定要買正規行貨，唔好貪平買水貨。",
              pinyin: "Zung⁶ yeo⁵, mai⁵ biu¹ yed¹ ding⁶ yiu³ mai⁵ jing³ kuei¹ hong⁴ fo³, m⁴ hou² tam¹ péng⁴ mai⁵ sêu² fo³.",
              mandarin: "還有，買手錶一定要買正版行貨，別貪圖便宜買水貨。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "點為之買行貨呢？",
              pinyin: "Dim² wei⁴ ji¹ mai⁵ hong⁴ fo³ né¹?",
              mandarin: "怎麼才算是買到了行貨？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "品牌手錶都有公價，記得向店舖攞出世紙呀。",
              pinyin: "Ben² pai⁴ seo² biu¹ dou¹ yeo⁵ gung¹ ga³, géi³ deg¹ hêng³ dim³ pou³ lo² cêd¹ sei³ ji² a³.",
              mandarin: "品牌手錶都有公價，記得向商店索取產地來源證明啊。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "港紙叫法",
        intro: "生活上，港紙嘅叫法，第一項係正規嘅講法，第二項係比較市井嘅講法，第三項係普通話嘅講法。例如：",
        items: [
          { term: "三萬蚊 ＝ 三皮嘢", tag: "三萬塊錢" },
          { term: "三千蚊 ＝ 三叉嘢", tag: "三千塊錢" },
          { term: "三百蚊 ＝ 三嚿水", tag: "三百塊錢" },
          { term: "卅呀蚊 ＝ 三條嘢", tag: "三十塊錢" },
          { term: "三蚊 ＝ 三雞士", tag: "三塊錢" }
        ],
        outro: "另外，對於紙質面鈔，由於改版的緣故，一千塊和五百塊的叫法已消失，但保留一百塊（一條紅衫魚）和十塊錢（一隻花蟹；舊版叫青蟹，已很少見）。"
      }
    },

    // ==================== 第 05 課：市井旺角（已完整填寫） ====================
    {
      id: 5,
      topic: "風土",
      title: "市井旺角",
      pinyinTitle: "Xi⁵ Zeng² Wong⁶ Gog³",

      leadSentence: {
        cantonese: "多元文化一直濃縮喺旺角呢笪彈丸之地。",
        mandarin: "多元文化一直濃縮在旺角這塊彈丸之地。"
      },

      // 1. 課文（12 句）
      text: {
        fullAudio: "audio/5-1.mp3",
        sentences: [
          {
            cantonese: "市井旺角唔係九龍嘅銅鑼灣，亦唔係兩極化嘅尖沙咀。",
            pinyin: "Xi⁵ zeng² Wong⁶ Gog³ m⁴ hei⁶ Geo² Lung⁴ gé³ Tung⁴ Lo⁴ Wan¹, yig⁶ m⁴ hei⁶ lêng⁵ gig⁶ fa³ gé³ Jim¹ Sa¹ Zêu².",
            mandarin: "市井旺角不是九龍的銅鑼灣，也不是兩極化的尖沙咀。",
            audio: ""
          },
          {
            cantonese: "同係吃喝玩樂購物消費嘅熱點，旺角更能包容唔同嘅興趣同文化。",
            pinyin: "Tung⁴ hei⁶ hég³ hod³ wan⁴ log⁶ keo³ med⁶ xiu¹ fei³ gé³ yid⁶ dim², Wong⁶ Gog³ geng³ neng⁴ bao¹ yung⁴ m⁴ tung⁴ gé³ hing³ cêu³ tung⁴ men⁴ fa³.",
            mandarin: "同樣是吃喝玩樂購物消費的熱點，旺角更能包容不同的興趣和文化。",
            audio: ""
          },
          {
            cantonese: "一日廿四個鐘，都有唔同嘅顏色、噪音同氣味；人潮流轉其中，各有自己嘅小天地。",
            pinyin: "Yed¹ yed⁶ ya⁶ séi³ go³ zung¹, dou¹ yeo⁵ m⁴ tung⁴ gé³ ngan⁴ xig¹, cou³ yem¹ tung⁴ héi³ méi⁶; yen⁴ qiu⁴ leo⁴ jun² kéi⁴ zung¹, gog³ yeo⁵ ji⁶ géi² gé³ xiu² tin¹ déi⁶.",
            mandarin: "一天二十四個小時，都有不同的顏色、噪音和氣味；人潮流轉其中，各有自己的小天地。",
            audio: ""
          },
          {
            cantonese: "龍蛇混雜，雅俗並存。",
            pinyin: "Lung⁴ sé⁴ wen⁶ zab⁶, nga⁵ zug⁶ bing⁶ qun⁴.",
            mandarin: "龍蛇混雜，雅俗並存。",
            audio: ""
          },
          {
            cantonese: "多元文化一直濃縮喺旺角呢笪彈丸之地。",
            pinyin: "Do¹ yun⁴ men⁴ fa³ yed¹ jig⁶ nung⁴ sug¹ hei² Wong⁶ Gog³ ni¹ dad³ dan⁶ yun² ji¹ déi⁶.",
            mandarin: "多元文化一直濃縮在旺角這塊彈丸之地。",
            audio: ""
          },
          {
            cantonese: "多元文化其實係雅稱，真正源自香港本土嘅次文化就得一個，就係 MK 文化。",
            pinyin: "Do¹ yun⁴ men⁴ fa³ kéi⁴ sed⁶ hei⁶ nga⁵ qing¹, zen¹ jing³ yun⁴ ji⁶ Hêng¹ Gong² bun² tou² gé³ qi³ men⁴ fa³ zeo⁶ deg¹ yed¹ go³, zeo⁶ hei⁶ MK men⁴ fa³.",
            mandarin: "多元文化其實是雅稱，真正源自香港本土的次文化只有一個，就是 MK 文化。",
            audio: ""
          },
          {
            cantonese: "MK 者，Mong Kok（旺角）之英文簡寫。",
            pinyin: "MK zé², Mong Kok (Wong⁶ Gog³) ji¹ ying¹ men⁴⁻² gan² sé².",
            mandarin: "MK 者，Mong Kok（旺角）之英文簡寫。",
            audio: ""
          },
          {
            cantonese: "MK 仔，即旺角仔，泛指金毛一族。",
            pinyin: "MK zei², jig¹ Wong⁶ Gog³ zei², fan⁶ ji² gem¹ mou⁴⁻¹ yed¹ zug⁶.",
            mandarin: "MK 仔，即旺角仔，泛指把頭髮染成金色的一個社會群體。",
            audio: ""
          },
          {
            cantonese: "話人好 MK，即係好老土、低俗兼夾蠱惑。",
            pinyin: "Wa⁶ yen⁴ hou² MK, jig¹ hei⁶ hou² lou⁵ tou², dei¹ zug⁶ gim¹ geb³ gu² wag⁶.",
            mandarin: "說人家很 MK，就是很老土、低俗和狡猾的意思。",
            audio: ""
          },
          {
            cantonese: "呢啲人多嚟自草根，教育水準低，從事低增值服務業。",
            pinyin: "Ni¹ di¹ yen⁴ do¹ lei⁴ ji⁶ cou² gen¹, gao³ yug⁶ sêu² zên² dei¹, cung⁴ xi⁶ dei¹ zeng¹ jig⁶ fug⁶ mou⁶ yib⁶.",
            mandarin: "這些人多來自草根，教育水平低，從事低增值服務業。",
            audio: ""
          },
          {
            cantonese: "形象嚟講，披肩髮、粗飾物、黑背心。",
            pinyin: "Ying⁴ zêng⁶ lei⁴ gong², péi¹ gin¹ fad³, cou¹ xig¹ med⁶, heg¹ bui³ sem¹.",
            mandarin: "至於形象，披肩髮、粗飾物、黑背心。",
            audio: ""
          },
          {
            cantonese: "由於旺角係九龍區凌晨過後嘅交通樞紐，小巴通宵行走，造就咗旺角不夜天嘅獨特市井文化。",
            pinyin: "Yeo⁴ yu¹ Wong⁶ Gog³ hei⁶ Geo² Lung⁴ kêu¹ ling⁴ sen⁴ guo³ heo⁶ gé³ gao¹ tung¹ xu¹ neo², xiu² ba¹ tung¹ xiu¹ heng⁴ zeo², zou⁶ zeo⁶ zo² Wong⁶ Gog³ bed¹ yé⁶ tin¹ gé³ dug⁶ deg⁶ xi⁵ zeng² men⁴ fa³.",
            mandarin: "由於旺角是九龍區凌晨過後的交通樞紐，小巴通宵行駛，造就了旺角不夜天的獨特市井文化。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "鐘",
          pinyin: "zung¹",
          pos: "非自由詞，跟數詞連用",
          senses: [
            {
              meaning: "小時",
              examples: [{ cantonese: "琴晚得瞓咗三個鐘。", mandarin: "昨晚才睡了三個小時。" }]
            }
          ],
          audio: ""
        },
        {
          word: "笪",
          pinyin: "dad³",
          pos: "量詞",
          senses: [
            {
              meaning: "用於地方",
              examples: [{ cantonese: "前面有笪草地，可以坐吓休息。", mandarin: "前面有一片草地，可以坐着休息休息。" }]
            },
            {
              meaning: "用於攤開的糊狀物",
              examples: [{ cantonese: "睇住，呢度有笪鼻涕。", mandarin: "看着，這兒有一攤鼻涕。" }]
            }
          ],
          audio: ""
        },
        {
          word: "兼夾",
          pinyin: "gim¹ geb³",
          pos: "副詞",
          senses: [
            {
              meaning: "表示兩種性質同時存在：又",
              examples: [{ cantonese: "嗰度賣嘅蛋糕大件兼夾好食。", mandarin: "那兒賣的蛋糕塊兒大又好吃。" }]
            }
          ],
          audio: ""
        },
        {
          word: "蠱惑",
          pinyin: "gu² wag⁶",
          pos: "形容詞",
          senses: [
            {
              meaning: "狡猾，愛算計別人",
              examples: [{ cantonese: "呢停人夠晒蠱惑，唔好行咁埋。", mandarin: "這種人愛算計別人，少跟他來往。" }]
            }
          ],
          audio: ""
        },
        {
          word: "呢吓",
          pinyin: "né¹ ha²",
          pos: "句末助詞，用於疑問句",
          senses: [
            {
              meaning: "強調疑問",
              examples: [{ cantonese: "點解佢唔想嚟呢吓？", mandarin: "他究竟為什麼不願意來？" }]
            }
          ],
          audio: ""
        },
        {
          word: "好耐",
          pinyin: "hou² noi⁶",
          pos: "時間詞",
          senses: [
            {
              meaning: "很久",
              examples: [{ cantonese: "我等咗好耐都唔見佢哋嚟。", mandarin: "我等了很久也沒見他們來。" }]
            }
          ],
          audio: ""
        },
        {
          word: "噉",
          pinyin: "gem²",
          pos: "句首副詞",
          senses: [
            {
              meaning: "那麼（引出判斷）",
              examples: [{ cantonese: "噉，你哋仲想唔想去？", mandarin: "那麼，你們還想去嗎？" }]
            }
          ],
          audio: ""
        },
        {
          word: "明",
          pinyin: "ming⁴",
          pos: "動詞",
          senses: [
            {
              meaning: "明白",
              examples: [{ cantonese: "你明未？唔明，我再講多一次。", mandarin: "你明白了嗎？還不明白的話，我再解釋一遍。" }]
            }
          ],
          audio: ""
        },
        {
          word: "得番",
          pinyin: "deg¹ fan¹",
          pos: "動詞",
          senses: [
            {
              meaning: "剩下",
              examples: [{ cantonese: "我個袋得番五百蚊。", mandarin: "我口袋只剩下五百塊。" }]
            }
          ],
          audio: ""
        },
        {
          word: "起",
          pinyin: "héi²",
          pos: "動詞",
          senses: [
            {
              meaning: "建造",
              examples: [{ cantonese: "政府預留呢塊地起大型商場。", mandarin: "政府預留這塊地來建大型商場。" }]
            }
          ],
          audio: ""
        },
        {
          word: "發達",
          pinyin: "fad³ dad⁶",
          pos: "形容詞",
          senses: [
            {
              meaning: "繁榮",
              examples: [{ cantonese: "香港上世紀七八十年代先發達起嚟。", mandarin: "香港上世紀七八十年代才繁榮起來。" }]
            }
          ],
          audio: ""
        },
        {
          word: "唔到你唔服",
          pinyin: "m⁴ dou³ néi⁵ m⁴ fug⁶",
          pos: "習用語",
          senses: [
            {
              meaning: "不能不服",
              examples: [{ cantonese: "佢演藝高超，唔到你唔服。", mandarin: "他演藝高超，你不能不服。" }]
            }
          ],
          audio: ""
        },
        {
          word: "唔多覺",
          pinyin: "m⁴ do¹ gog³",
          pos: "動詞",
          senses: [
            {
              meaning: "沒怎麼注意",
              examples: [{ cantonese: "佢幾時返到嚟公司，我真唔多覺。", mandarin: "他什麼時候回到公司，我真沒注意。" }]
            }
          ],
          audio: ""
        },
        {
          word: "好耐世界",
          pinyin: "hou² noi⁶ sei³ gai³",
          pos: "習用語",
          senses: [
            {
              meaning: "用於感歎，表示很久很久以前；口語中常用「好耐之前」，也有「咸豐年代」的說法。",
              examples: [{ cantonese: "我哋大家上次幾時聚埋一齊？好耐世界嘍。", mandarin: "我們大家上次什麼時候聚在一起？很久很久以前的事兒了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "得個亂字",
          pinyin: "deg¹ go³ lün⁶ ji⁶",
          pos: "習用語",
          senses: [
            {
              meaning: "形容亂糟糟的",
              examples: [{ cantonese: "我個仔間房，得個亂字。", mandarin: "我兒子的房間裏面，你要多亂有多亂。" }]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "話說灣仔",
          fullAudio: "audio/5-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "香港有維多利亞港，點解唔聽見話有維多利亞城呢吓？",
              pinyin: "Hêng¹ Gong² yeo⁵ Wei⁴ Do¹ Léi⁶ Nga³ Gong², dim² gai² m⁴ téng¹ gin³ wa⁶ yeo⁵ Wei⁴ Do¹ Léi⁶ Nga³ Xing⁴ né¹ ha²?",
              mandarin: "香港有維多利亞港，怎麼沒有聽說有維多利亞城的？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "有，好耐之前有過。英國人佔領香港後就建立咗維多利亞城。",
              pinyin: "Yeo⁵, hou² noi⁶ ji¹ qin⁴ yeo⁵ guo³. Ying¹ Guog³ yen⁴ jim³ ling⁵ Hêng¹ Gong² heo⁶ zeo⁶ gin³ leb⁶ zo² Wei⁴ Do¹ Léi⁶ Nga³ Xing⁴.",
              mandarin: "有，很久以前有過。英國人佔領香港後即建立了維多利亞城。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "噉而家去咗邊呀？",
              pinyin: "Gem² yi⁴ ga¹ hêu³ zo² bin¹ a³?",
              mandarin: "現在在哪兒了？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "冇咗嘞。當時嘅維城係由西環到灣仔嗰個地段。出咗灣仔就等於出咗城。",
              pinyin: "Mou⁵ zo² leg³. Dong¹ xi⁴ gé³ Wei⁴ Xing⁴ hei⁶ yeo⁴ Sei¹ Wan⁴ dou³ Wan¹ Zei² go² go³ déi⁶ dün⁶. Cêd¹ zo² Wan¹ Zei² zeo⁶ deng² yu¹ cêd¹ zo² xing⁴⁻².",
              mandarin: "沒了。當時的維城就是從西環到灣仔那個地段。出了灣仔就等於出了城。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "我明嘞。港島東面一發展，維城就唔存在嘞，得番維港呢個名。",
              pinyin: "Ngo⁵ ming⁴ leg³. Gong² Dou² dung¹ min⁶ yed¹ fad³ jin², Wei⁴ Xing⁴ zeo⁶ m⁴ qun⁴ zoi⁶ leg³, deg¹ fan¹ Wei⁴ Gong² ni¹ go³ méng⁴⁻².",
              mandarin: "我明白了。港島東面一發展，維城就不存在了，只剩下維港這個名字。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "灣仔舊區二戰後先起，而港島東面先發展。",
              pinyin: "Wan¹ Zei² geo⁶ kêu¹ yi⁶ jin³ heo⁶ xin¹ héi², yi⁴ Gong² Dou² dung¹ min⁶ xin¹ fad³ jin².",
              mandarin: "灣仔舊區二戰後才建，而港島東面隨之才發展。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "係噃，我見到灣仔啲橫街窄巷兩便都係唐樓。",
              pinyin: "Hei⁶ bo³, ngo⁵ gin³ dou³⁻² Wan¹ Zei² di¹ wang⁴ gai¹ zag³ hong⁶ lêng⁵ bin⁶ dou¹ hei⁶ tong⁴ leo⁴⁻².",
              mandarin: "那是，我看到灣仔窄窄的街巷兩旁都是唐樓。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "啲唐樓都係南北走向嘅，加上天棚相連，形成長長嘅空中走廊，好有特色。",
              pinyin: "Di¹ tong⁴ leo⁴⁻² dou¹ hei⁶ nam⁴ beg¹ zeo² hêng³ gé³, ga¹ sêng⁶⁻² tin¹ pang⁴⁻² sêng¹ lin⁴, ying⁴ xing⁴ cêng⁴⁻² cêng⁴ gé³ hung¹ zung¹ zeo² long⁴, hou² yeo⁵ deg⁶ xig¹.",
              mandarin: "那些唐樓都是南北走向的，加上天台相連，形成長長的空中走廊，是很有特色的。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "我睇見嗰度啲舖頭仔都係「上居下舖」或者「前店後廠」，香港人真務實。",
              pinyin: "Ngo⁵ tei² gin³ go² dou⁶ di¹ pou³ teo⁴⁻² zei² dou¹ hei⁶ “sêng⁶ gêu¹ ha⁶ pou³” wag⁶ zé² “qin⁴ dim³ heo⁶ cong²”, Hêng¹ Gong² yen⁴ zen¹ mou⁶ sed⁶.",
              mandarin: "我看見那裏的小店舖都是「上居下舖」或者「前店後廠」，香港人真務實。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "香港西環清末民初經已好發達，灣仔嘅東面開發就遲咗差唔多成百年。",
              pinyin: "Hêng¹ Gong² Sei¹ Wan⁴ qing¹ mud⁶ men⁴ co¹ ging¹ yi⁵ hou² fad³ dad⁶, Wan¹ Zei² gé³ dung¹ min⁶ hoi¹ fad³ zeo⁶ qi⁴ zo² ca¹ m⁴ do¹ séng⁴ bag³ nin⁴.",
              mandarin: "香港西環清末民初已經十分繁榮，灣仔的東面開發就差不多晚了一百年。",
              audio: ""
            }
          ]
        },
        {
          title: "重慶大廈",
          fullAudio: "audio/5-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "香港有好多古靈精怪嘅嘢，唔到你唔服。",
              pinyin: "Hêng¹ Gong² yeo⁵ hou² do¹ gu² ling⁴ jing¹ guai³ gé³ yé⁵, m⁴ dou³ néi⁵ m⁴ fug⁶.",
              mandarin: "香港有不少稀奇古怪的東西，你不能不佩服他們的靈活性。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "古靈精怪，點講呢？",
              pinyin: "Gu² ling⁴ jing¹ guai³, dim² gong² né¹?",
              mandarin: "稀奇古怪，這該怎麼說？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "港島有蘭桂坊，九龍有重慶大廈，出晒名。",
              pinyin: "Gong² Dou² yeo⁵ Lan⁴ Guei³ Fong¹, Geo² Lung⁴ yeo⁵ Cung⁴ Hing³ Dai⁶ Ha⁶, cêd¹ sai³ méng⁴⁻².",
              mandarin: "港島有蘭桂坊，九龍有重慶大廈，眾所周知。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "蘭桂坊就聽講過，重慶大廈就唔多覺。乜重慶人嚟起㗎？",
              pinyin: "Lan⁴ Guei³ Fong¹ zeo⁶ téng¹ gong² guo³, Cung⁴ Hing³ Dai⁶ Ha⁶ zeo⁶ m⁴ do¹ gog³. Med¹ Cung⁴ Hing³ yen⁴ lei⁴ héi² ga³?",
              mandarin: "蘭桂坊就聽說過，重慶大廈就沒怎麼注意。重慶人跑來蓋的？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "梗係唔係啦，當時一班華僑喺尖沙咀嘅黃金地段起嚟紀念抗戰勝利嘅。",
              pinyin: "Geng² hei⁶ m⁴ hei⁶ la¹, dong¹ xi⁴ yed¹ ban¹ wa⁴ kiu⁴ hei² Jim¹ Sa¹ Zêu² gé³ wong⁴ gem¹ déi⁶ dün⁶ héi² lei⁴ géi³ nim⁶ kong³ jin³ xing³ léi⁶ gé³.",
              mandarin: "當然不是的，當時一批華僑在尖沙咀的黃金地段蓋起來為紀念抗戰勝利的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "好耐世界囉噃。",
              pinyin: "Hou² noi⁶ sei³ gai³ lo³ bo³.",
              mandarin: "那是很久以前的事情了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "而家佢變咗國外烏龜黨首選廉價落腳地，亦係南亞人、非洲人臨時棲身之地。",
              pinyin: "Yi⁴ ga¹ kêu⁵ bin³ zo² guog³ ngoi⁶ wu¹ guei¹ dong² seo² xun² lim⁴ ga³ log⁶ gêg³ déi⁶, yig⁶ hei⁶ nam⁴ nga³ yen⁴, féi¹ zeo¹ yen⁴ lem⁴ xi⁴ cei¹ sen¹ ji¹ déi⁶.",
              mandarin: "現在它成了國外背包客首選廉價落腳地，也是南亞人、非洲人臨時棲身之地。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "香港人唔住，住嘅都係唔同膚色、唔同文化嘅人，又係幾特別嘅喎。",
              pinyin: "Hêng¹ Gong² yen⁴ m⁴ ju⁶, ju⁶ gé³ dou¹ hei⁶ m⁴ tung⁴ fu¹ xig¹, m⁴ tung⁴ men⁴ fa³ gé³ yen⁴, yeo⁶ hei⁶ géi² deg⁶ bid⁶ gé³ wo³.",
              mandarin: "香港人並不入住，入住的都是不同膚色，不同文化的人，真是有其特色。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "你可能以為嗰度得個亂字，但入住嘅人往往感覺到嘅係包容、認同、商機。",
              pinyin: "Néi⁵ ho² neng⁴ yi⁵ wei⁴ go² dou⁶ deg¹ go³ lün⁶ ji⁶, dan⁶ yeb⁶ ju⁶ gé³ yen⁴ wong⁵ wong⁵ gem² gog³ dou³⁻² gé³ hei⁶ bao¹ yung⁴, ying⁶ tung⁴, sêng¹ géi¹.",
              mandarin: "你可能以為那裏面十分亂，但入住的人往往感覺到的是包容、認同和商機。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "香港人好實際，有錢大家搵吖嘛。你有你搵，我有我搵，大有大搵，細有細搵。",
              pinyin: "Hêng¹ Gong² yen⁴ hou² sed⁶ zei³, yeo⁵ qin⁴⁻² dai⁶ ga¹ wen² a¹ ma³. Néi⁵ yeo⁵ néi⁵ wen², ngo⁵ yeo⁵ ngo⁵ wen², dai⁶ yeo⁵ dai⁶ wen², sei³ yeo⁵ sei³ wen².",
              mandarin: "香港人很現實，有錢大家賺好了。你賺你的，我賺我的，大有大賺，小有小賺。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "樓宇戶型",
        intro: "香港人信奉「四仔」，即屋仔（房子）、車仔（汽車）、老婆仔（妻子）、BB 仔（小孩兒）。「屋仔」行頭，即係話「『有瓦遮頭』大過天」噉解。所以話呢，樓宇名稱花款就特別多：",
        items: [
          {
            term: "細價樓、中價樓、豪宅",
            desc: "細價樓（六百萬元以下）、中價樓（一千萬元以下）、豪宅。"
          },
          {
            term: "一手樓、二手樓",
            desc: "新盤住宅與轉售住宅。"
          },
          {
            term: "唐樓",
            desc: "七十年代之前建的、無電梯設施的舊式樓宇。"
          },
          {
            term: "單棟樓",
            desc: "獨立樓宇。"
          },
          {
            term: "迷你戶",
            desc: "「豆腐膶」咁大，面積介乎於 19 至 38 平方米。"
          },
          {
            term: "公屋",
            desc: "在政府「居者有其屋」的福利政策下，指比市價低、專門供通過入息審查的低收入家庭居住的單位。"
          },
          {
            term: "籠屋與劏房",
            desc: "前者其實就是一個床位外加鐵籠圍住的棲身之處。後者指一個住宅單位分隔成若干微型住所。兩者的租客主要是在貧窮線上掙扎的草根階層。"
          },
          {
            term: "海景樓、煙花樓、樓景樓",
            desc: "就樓宇向外的視野來說，有「海景樓」，即可看到大海；「煙花樓」，即可看到每逢年初二在維港上空施放的煙火。兩者為售樓商生造之詞，意在促銷。而「樓景樓」只能看見對面的樓宇，毫無自然景色可言。"
          },
          {
            term: "凶宅",
            desc: "特指曾經發生過凶殺命案的單位。港人迷信，一般十分避忌此類單位。"
          }
        ],
        outro: ""
      }
    },
    // ==================== 第 06 課：麥嘜同麥兜（已完整填寫） ====================
    {
      id: 6,
      topic: "動漫",
      title: "麥嘜同麥兜",
      pinyinTitle: "Meg⁶ Meg¹ Tung⁴ Meg⁶ Deo¹",

      leadSentence: {
        cantonese: "麥嘜同麥兜都係粉紅色嘅豬仔。",
        mandarin: "麥嘜和麥兜都是粉紅色的小豬。"
      },

      // 1. 課文（10 句）
      text: {
        fullAudio: "audio/6-1.mp3",
        sentences: [
          {
            cantonese: "香港卡通中嘅麥嘜（McMug）同麥兜（McDull）出現於 1988 年。",
            pinyin: "Hêng¹ Gong² ka¹ tung¹ zung¹ gé³ Meg⁶ Meg¹ tung⁴ Meg⁶ Deo¹ cêd¹ yin⁶ yu¹ yed¹ geo² bad³ bad³ nin⁴.",
            mandarin: "香港卡通中的麥嘜和麥兜出現在 1988 年。",
            audio: ""
          },
          {
            cantonese: "兩個都係畫成粉紅色嘅豬仔，都係香港人精明一面嘅化身。",
            pinyin: "Lêng⁵ go³ dou¹ hei⁶ wag⁶ xing⁴ fen² hung⁴ xig¹ gé³ ju¹ zei², dou¹ hei⁶ Hêng¹ Gong² yen⁴ jing¹ ming⁴ yed¹ min⁶ gé³ fa³ sen¹.",
            mandarin: "兩個都是畫成粉紅色的小豬，都是香港人精明一面的化身。",
            audio: ""
          },
          {
            cantonese: "麥嘜呢，富家子弟，英文講得□□（lag¹）聲。",
            pinyin: "Meg⁶ Meg¹ né¹, fu³ ga¹ ji² dei⁶, ying¹ men⁴⁻² gong² deg¹ lag¹ lag¹ séng¹.",
            mandarin: "麥嘜呢，富家子弟，英語說得棒極了。",
            audio: ""
          },
          {
            cantonese: "麥兜呢，窮家子弟，憑住佢戇頭戇腦嘅「死蠢」精神，竟然成為咗香港草根階層嘅一個文化符號。",
            pinyin: "Meg⁶ Deo¹ né¹, kung⁴ ga¹ ji² dei⁶, peng⁴ ju⁶ kêu⁵ ngong⁶ teo⁴ ngong⁶ nou⁵ gé³ “séi² cên²” jing¹ sen⁴, ging² yin⁴ xing⁴ wei⁴ zo² Hêng¹ Gong² cou² gen¹ gai¹ ceng⁴ gé³ yed¹ go³ men⁴ fa³ fu⁴ hou⁶.",
            mandarin: "麥兜呢，窮家子弟，憑他愣頭愣腦、不會變通的精神，竟然成為了香港草根階層的一個文化符號。",
            audio: ""
          },
          {
            cantonese: "佢嘅經歷平淡無奇，但真實噉體現咗普通市民嘅生存狀態同行為方式，並連帶展示出香港所特有嘅歷史文化印記。",
            pinyin: "Kêu⁵ gé³ ging¹ lig⁶ ping⁴ dam⁶ mou⁴ kéi⁴, dan⁶ zen¹ sed⁶ gem² tei² yin⁶ zo² pou² tung¹ xi⁵ men⁴ gé³ seng¹ qun⁴ zong⁶ tai³ tung⁴ heng⁴ wei⁴ fong¹ xig¹, bing⁶ lin⁴ dai³ jin² xi⁶ cêd¹ Hêng¹ Gong² so² deg⁶ yeo⁵ gé³ lig⁶ xi² men⁴ fa³ yen³ géi³.",
            mandarin: "他的經歷平淡無奇，可真實地體現了普通市民的生存狀態和行為方式，並連帶展示了香港所特有的歷史文化印記。",
            audio: ""
          },
          {
            cantonese: "麥兜坦然噉，富有幽默噉接受失敗。",
            pinyin: "Meg⁶ Deo¹ tan² yin⁴ gem², fu³ yeo⁵ yeo¹ meg⁶ gem² jib³ seo⁶ sed¹ bai⁶.",
            mandarin: "麥兜坦然地、富有幽默地接受失敗。",
            audio: ""
          },
          {
            cantonese: "佢唔學似周潤發佢哋，社會上嘅「成功」吓吓等待住佢哋。",
            pinyin: "Kêu⁵ m⁴ hog⁶ qi⁵ Zeo¹ Yên⁶ Fad³ kêu⁵ déi⁶, sé⁵ wui⁶⁻² sêng⁶ gé³ “xing⁴ gung¹” ha⁵ ha⁵ deng² doi⁶ ju⁶ kêu⁵ déi⁶.",
            mandarin: "他不像周潤發他們，社會上的「成功」無時無刻等待着他們。",
            audio: ""
          },
          {
            cantonese: "佢從來冇失望嘅感覺，佢積極噉，努力噉，喺處處撞板嘅城市裏頭認真噉生活。",
            pinyin: "Kêu⁵ cung⁴ loi⁴ mou⁵ sed¹ mong⁶ gé³ gem² gog³, kêu⁵ jig¹ gig⁶ gem², nou⁵ lig⁶ gem², hei² qu³ qu³ zong⁶ ban² gé³ xing⁴ xi⁵ lêu⁵ teo⁴ ying⁶ zen¹ gem² seng¹ wud⁶.",
            mandarin: "他從來沒有失望的感覺，他積極地、努力地、在處處碰壁的城市裏面認真地生活。",
            audio: ""
          },
          {
            cantonese: "佢嘅口號係：「一二三四五六七，多勞多得。」",
            pinyin: "Kêu⁵ gé³ heo² hou⁶ hei⁶: “Yed¹ yi⁶ sam¹ séi³ ng⁵ lug⁶ ced¹, do¹ lou⁴ do¹ deg¹.”",
            mandarin: "他的口號是：「一二三四五六七，多勞多得。」",
            audio: ""
          },
          {
            cantonese: "明天會更好，麥兜信呢樣嘢，香港人亦信呢樣嘢。",
            pinyin: "Ming⁴ tin¹ wui⁵ geng³ hou², Meg⁶ Deo¹ sên³ ni¹ yêng⁶ yé⁵, Hêng¹ Gong² yen⁴ yig⁶ sên³ ni¹ yêng⁶ yé⁵.",
            mandarin: "明天會更好，麥兜信這一套，香港人也信這一套。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "死",
          pinyin: "séi²",
          pos: "前綴",
          senses: [
            {
              meaning: "用於強調「不變」",
              examples: [
                { cantonese: "佢份人死蠢。", mandarin: "他可是死腦筋。" },
                { cantonese: "佢死忠，你都冇佢符。", mandarin: "他就死硬派，你拿他沒辦法。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "講得□□聲",
          pinyin: "gong² deg¹ lag¹ lag¹ séng¹",
          pos: "複合動詞",
          senses: [
            {
              meaning: "形容講某種語言的流利程度",
              examples: [{ cantonese: "佢英文講得□□聲，十足十似鬼佬。", mandarin: "他英語說得棒極了，完全像個老外。" }]
            }
          ],
          audio: ""
        },
        {
          word: "唔學似",
          pinyin: "m⁴ hog⁶ qi⁵",
          pos: "動詞",
          senses: [
            {
              meaning: "相比之下處於劣勢",
              examples: [{ cantonese: "我唔學似佢哋噉，細細個就坐飛機旅行。", mandarin: "我不像他們那樣，小時候就坐上飛機去旅行。" }]
            }
          ],
          audio: ""
        },
        {
          word: "吓吓",
          pinyin: "ha⁵ ha⁵",
          pos: "副詞",
          senses: [
            {
              meaning: "強調反覆出現的情形",
              examples: [{ cantonese: "唔好吓吓都要人幫手。", mandarin: "別老要人家幫忙。" }]
            }
          ],
          audio: ""
        },
        {
          word: "撞板",
          pinyin: "zong⁶ ban²",
          pos: "固化動詞",
          senses: [
            {
              meaning: "碰釘子",
              examples: [
                { cantonese: "撞板多過食飯。", mandarin: "老碰釘子。" },
                { cantonese: "你咁做唔得，實撞板。", mandarin: "你這樣做可不行，準失敗。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "得意",
          pinyin: "deg¹ yi³",
          pos: "形容詞",
          senses: [
            {
              meaning: "討人喜歡",
              examples: [{ cantonese: "佢個 BB 女好得意。", mandarin: "她的小女孩兒可愛極了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "嗰停",
          pinyin: "go² ting²",
          pos: "限定詞",
          senses: [
            {
              meaning: "那種",
              examples: [
                { cantonese: "佢唔係嗰停人，唔會做出噉嘅事。", mandarin: "他不是那種人，不會做出這樣的事情。" },
                { cantonese: "嗰停西瓜未食過。", mandarin: "那品種的西瓜沒吃過。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "個樣",
          pinyin: "go³ yêng²",
          pos: "名詞",
          senses: [
            {
              meaning: "模樣",
              examples: [{ cantonese: "佢個樣似老竇。", mandarin: "他模樣像他爸。" }]
            }
          ],
          audio: ""
        },
        {
          word: "焗住",
          pinyin: "gug⁶ ju⁶",
          pos: "助動詞",
          senses: [
            {
              meaning: "不得不",
              examples: [{ cantonese: "今日啲飛賣晒，焗住聽日返。", mandarin: "今天的車票賣光了，只好明天才回來。" }]
            }
          ],
          audio: ""
        },
        {
          word: "所以話呢",
          pinyin: "so² yi⁵ wa⁶ né¹",
          pos: "話語標記",
          senses: [
            {
              meaning: "表示總結",
              examples: [{ cantonese: "所以話呢，仔大仔世界。", mandarin: "我說吶，兒女大了有自己的生活。" }]
            }
          ],
          audio: ""
        },
        {
          word: "唔怪之得",
          pinyin: "m⁴ guai³ ji¹ deg¹",
          pos: "連詞",
          senses: [
            {
              meaning: "難怪",
              examples: [{ cantonese: "突然間落大雨，唔怪之得大家都遲到。", mandarin: "突然下起大雨，難怪大夥兒都遲到。" }]
            }
          ],
          audio: ""
        },
        {
          word: "七仔",
          pinyin: "ced¹ zei²",
          pos: "縮略詞",
          senses: [
            {
              meaning: "替代「7-11 便利店」",
              examples: [{ cantonese: "屋企樓下有間七仔，好方便。", mandarin: "我家樓下有家便利店，十分方便。" }]
            }
          ],
          audio: ""
        },
        {
          word: "落重本",
          pinyin: "log⁶ cung⁵ bun²",
          pos: "動詞",
          senses: [
            {
              meaning: "投資不少錢",
              examples: [{ cantonese: "產品滯銷，焗住落重本賣廣告。", mandarin: "產品滯銷，不得不大量投資刊登廣告。" }]
            }
          ],
          audio: ""
        },
        {
          word: "去偷去搶",
          pinyin: "hêu³ teo¹ hêu³ cêng²",
          pos: "習用語",
          senses: [
            {
              meaning: "喻指做出違法行為",
              examples: [{ cantonese: "搵錢講正道，千祈唔好去偷去搶。", mandarin: "賺錢要走正道，不要走歪道。" }]
            }
          ],
          audio: ""
        },
        {
          word: "啱聽",
          pinyin: "ngam¹ téng¹",
          pos: "動詞",
          senses: [
            {
              meaning: "說的有道理",
              examples: [{ cantonese: "佢講嘅嘢幾啱聽。", mandarin: "他說的話有道理。" }]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "麥兜正傳",
          fullAudio: "audio/6-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "你知唔知麥兜幾時出世㗎？",
              pinyin: "Néi⁵ ji¹ m⁴ ji¹ Meg⁶ Deo¹ géi² xi⁴ cêd¹ sei³ ga³?",
              mandarin: "你知道麥兜什麼時候出生的嗎？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "好似喺 1988 年啩，係一隻粉紅色嘅豬仔。",
              pinyin: "Hou² qi⁵ hei² yed¹ geo² bad³ bad³ nin⁴ gua³, hei⁶ yed¹ zég³ fen² hung⁴ xig¹ gé³ ju¹ zei².",
              mandarin: "好像是在 1988 年吧，是一頭粉紅色的小豬。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "粉紅色？好得意噃。梗係 IQ 爆棚嗰停嘞。",
              pinyin: "Fen² hung⁴ xig¹? Hou² deg¹ yi³ bo³. Geng² hei⁶ IQ bao³ pang⁴ go² ting² leg³.",
              mandarin: "粉紅色？挺討人喜歡的。肯定是智商一流了。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "唔係噃。同你同我一樣，個樣死蠢，諗法死蠢，但係冇害人之心。",
              pinyin: "M⁴ hei⁶ bo³. Tung⁴ néi⁵ tung⁴ ngo⁵ yed¹ yêng⁶, go³ yêng⁶⁻² séi² cên², nem² fad³ séi² cên², dan⁶ hei⁶ mou⁵ hoi⁶ yen⁴ ji¹ sem¹.",
              mandarin: "才不是。跟你和我一樣，愣乎乎的，傻呵呵的，可沒有害人之心。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "就係噉樣，佢抱住希望迎接人生，往往得到嘅係失望，依然唔服輸、唔放棄。",
              pinyin: "Zeo⁶ hei⁶ gem² yêng⁶⁻², kêu⁵ pou⁵ ju⁶ héi¹ mong⁶ ying⁴ jib³ yen⁴ seng¹, wong⁵ wong⁵ deg¹ dou³⁻² gé³ hei⁶ sed¹ mong⁶, yi¹ yin⁴ m⁴ fug⁶ xu¹, m⁴ fong³ héi³.",
              mandarin: "就這樣，他抱着希望迎接人生，往往得到的是失望，依然唔服輸、不放棄。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "佢有啲金句，譬如「大難不死，必有鑊粥」、「天有不測之風雲，人有霎時之蛋撻」。",
              pinyin: "Kêu⁵ yeo⁵ di¹ gem¹ gêu³, péi³ yu⁴ “dai⁶ nan⁶ bed¹ séi², bid¹ yeo⁵ wog⁶ zug¹”, “tin¹ yeo⁵ bed¹ ceg¹ ji¹ fung¹ wen⁴, yen⁴ yeo⁵ sab³ xi⁴ ji¹ dan⁶ tad¹”.",
              mandarin: "他有些名言，譬如「大難不死，必有鍋粥」、「天有不測之風雲，人有霎時之蛋撻」。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "係呀，你聽到笑唔出，但會有感觸。",
              pinyin: "Hei⁶ a³, néi⁵ téng¹ dou³⁻² xiu³ m⁴ cêd¹, dan⁶ wui⁵ yeo⁵ gem² zug¹.",
              mandarin: "對，你聽到了笑不出來，但會有感觸。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "因為呢啲係現實，係好多香港人經歷過而焗住要接受嘅現實，但係大家照樣執着噉生活。",
              pinyin: "Yen¹ wei⁶ ni¹ di¹ hei⁶ yin⁶ sed⁶, hei⁶ hou² do¹ Hêng¹ Gong² yen⁴ ging¹ lig⁶ guo³ yi⁴ gug⁶ ju⁶ yiu³ jib³ seo⁶ gé³ yin⁶ sed⁶, dan⁶ hei⁶ dai⁶ ga¹ jiu³ yêng⁶⁽²⁾ zeb¹ zêg⁶ gem² seng¹ wud⁶.",
              mandarin: "因為這些是現實，是許多香港人經歷過而不得不接受的現實，但是大家照樣執着地生活。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "所以話呢，豬仔麥兜就成為大人細路至中意嘅卡通人物。",
              pinyin: "So² yi⁵ wa⁶ né¹, ju¹ zei² Meg⁶ Deo¹ zeo⁶ xing⁴ wei⁴ dai⁶ yen⁴ sei³ lou⁶ ji³ zung¹ yi³ gé³ ka¹ tung¹ yen⁴ med⁶⁻².",
              mandarin: "所以說，小豬麥兜就成為大人小孩兒最喜愛的卡通人物。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "唔怪之得通街都有黐住麥兜形象嘅文具呀、衫褲呀、細佬哥書呀賣啦。",
              pinyin: "M⁴ guai³ ji¹ deg¹ tung¹ gai¹ dou¹ yeo⁵ qi¹ ju⁶ Meg⁶ Deo¹ ying⁴ zêng⁶ gé³ men⁴ gêu⁶ a³, sam¹ fu³ a³, sei³ lou² go¹ xu¹ a³ mai⁶ la¹.",
              mandarin: "難怪到處都有黏着麥兜形象的文具呀、衣服褲子呀、小人書呀賣了。",
              audio: ""
            }
          ]
        },
        {
          title: "「港漫」係乜",
          fullAudio: "audio/6-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "「港漫」係乜？",
              pinyin: "“Gong² man⁶” hei⁶ med¹?",
              mandarin: "「港漫」是什麼？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "聽講係香港本土原產漫畫嘅簡稱。我喺七仔度見過。",
              pinyin: "Téng¹ gong² hei⁶ Hêng¹ Gong² bun² tou² yun⁴ can² man⁶ wa⁶⁻² gé³ gan² qing¹. Ngo⁵ hei² ced¹ zei² dou⁶ gin³ guo³.",
              mandarin: "聽說是香港本土原產漫畫的簡稱。我在七十一便利店看見過。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "乜嘢係「本土原產」，咁囉嗦嘅？",
              pinyin: "Med¹ yé⁵ hei⁶ “bun² tou² yun⁴ can²”, gem³ lo¹ so¹ gé²?",
              mandarin: "什麼是「本土原產」？怪囉嗦的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我間中都睇過佢哋嘅解釋，話係學足美國英雄漫畫㗎。",
              pinyin: "Ngo⁵ gan³ zung¹ dou¹ tei² guo³ kêu⁵ déi⁶ gé³ gai² xig¹, wa⁶ hei⁶ hog⁶ zug¹ Méi⁵ Guog³ ying¹ hung⁴ man⁶ wa⁶⁻² ga³.",
              mandarin: "我偶爾也看過他們的解釋，說是以美國英雄漫畫為藍本。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "噉即係點呀？",
              pinyin: "Gem² jig¹ hei⁶ dim² a³?",
              mandarin: "那指的是什麼？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "理念上「肌肉等於力量」，內容上「打打殺殺」，製作上落重本，整到靚一靚。",
              pinyin: "Léi⁵ nim⁶ sêng⁶ “géi¹ yug⁶ deng² yu¹ lig⁶ lêng⁶”, noi⁶ yung⁴ sêng⁶ “da² da² sad³ sad³”, zei³ zog³ sêng⁶ log⁶ cung⁵ bun², jing² dou³ léng³ yed¹ léng³.",
              mandarin: "理念上「肌肉等於力量」，內容上「暴力是一切」，製作上下重本兒，精美極了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "都幾吸引啲學生哥個噃。呢啲叫視角刺激，或者心理鬆弛吖嘛。",
              pinyin: "Dou¹ géi² keb¹ yen⁵ di¹ hog⁶ sang¹ go¹ go³ bo³. Ni¹ di¹ giu³ xi⁶ gog³ qi³ gig¹, wag⁶ zé² sem¹ léi⁵ sung¹ qi⁴ a¹ ma³.",
              mandarin: "這倒能吸引年輕學生的。這就叫做視角刺激，或者心理鬆弛。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "既然有一批「港漫死忠」喺度，噉就有生存空間啦。",
              pinyin: "Géi³ yin⁴ yeo⁵ yed¹ pei¹ “gong² man⁶ séi² zung¹” hei² dou⁶, gem² zeo⁶ yeo⁵ seng¹ qun⁴ hung¹ gan¹ la¹.",
              mandarin: "既然有一批「港漫死黨」在這兒，那就有了生存空間。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "「港漫」屬於「俗」藝術，又冇叫你去偷去搶，香港人講包容。",
              pinyin: "“Gong² man⁶” sug⁶ yu¹ “zug⁶” ngei⁶ sêd⁶, yeo⁶ mou⁵ giu³ néi⁵ hêu³ teo¹ hêu³ cêng², Hêng¹ Gong² yen⁴ gong² bao¹ yung⁴.",
              mandarin: "「港漫」屬於「俗」藝術，並沒有唆使任何違法行為，香港人講包容。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "啱聽，始終喺港澳同東南亞，甚至遠至美加都仲係有市場嘅。",
              pinyin: "Ngam¹ téng¹, qi² zung¹ hei² Gong² Ngou³ tung⁴ Dung¹ Nam⁴ Nga³, sem⁶ ji³ yun⁵ ji³ Méi⁵ Ga¹ dou¹ zung⁶ hei⁶ yeo⁵ xi⁵ cêng⁴ gé³.",
              mandarin: "說得對，畢竟在港澳和東南亞，甚至遠至美加還是有市場的。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "說「煲」",
        intro: "「煲」作為動詞，原意為「把糧食放在水裏長時間熬」。香港話裏有多層延伸意，使用頻率較高。除了被廣泛接受的「煲電話粥」之外，還有：",
        items: [
          {
            term: "煲蠟",
            desc: "特指中秋節期間小孩兒點燃蠟燭，然後往裏潑點兒水使火焰升高的遊戲。"
          },
          {
            term: "煲碟",
            desc: "指長時間觀看影碟。",
            example: "例：邊度都唔去，留喺屋企煲碟。"
          },
          {
            term: "煲煙",
            desc: "指一根接着一根抽煙。",
            example: "例：佢兩個喺外面一便煲煙一便傾偈。"
          },
          {
            term: "煲新聞",
            desc: "指長時間報導評論某則新聞。",
            example: "例：呢單新聞，報紙係噉煲。"
          },
          {
            term: "煲老藕",
            desc: "喻指懷着騙財騙色企圖的男性與富有的、上了年紀的女性結婚。"
          },
          {
            term: "煲冇米粥",
            desc: "指憑空議論，毫無實質內容。",
            example: "例：要做就做，煲冇米粥有乜意思？"
          },
          {
            term: "煲水新聞",
            desc: "指媒體上的虛假消息。",
            example: "例：報紙話係嘅話，煲水新聞啫。"
          }
        ],
        outro: ""
      }
    },

    // ==================== 第 07 課：迪士尼樂園（已完整填寫） ====================
    {
      id: 7,
      topic: "休閒",
      title: "迪士尼樂園",
      pinyinTitle: "Dig⁶ Xi⁶ Néi⁴ Log⁶ Yun⁴",

      leadSentence: {
        cantonese: "喺嗰度睇巡遊，直情冇得彈。",
        mandarin: "在那兒看遊行，棒極了。"
      },

      // 1. 課文（14 句）
      text: {
        fullAudio: "audio/7-1.mp3",
        sentences: [
          {
            cantonese: "香港迪士尼樂園一共有四個主題區域：美國小鎮大街、探險世界、幻想世界、明日世界。",
            pinyin: "Hêng¹ Gong² Dig⁶ Xi⁶ Néi⁴ Log⁶ Yun⁴ yed¹ gung⁶ yeo⁵ séi³ go³ ju² tei⁴ kêu¹ wig⁶: Méi⁵ Guog³ Xiu² Zen³ Dai⁶ Gai¹, Tam³ Him² Sei³ Gai³, Wan⁶ Sêng² Sei³ Gai³, Ming⁴ Yed⁶ Sei³ Gai³.",
            mandarin: "香港迪士尼樂園一共有四個主題區域：美國小鎮大街、探險世界、幻想世界、明日世界。",
            audio: ""
          },
          {
            cantonese: "每個區域都畀遊客帶嚟奇妙嘅體驗。",
            pinyin: "Mui⁵ go³ kêu¹ wig⁶ dou¹ béi² yeo⁴ hag³ dai³ lei⁴ kéi⁴ miu⁶ gé³ tei² yim⁶.",
            mandarin: "每個區域都給遊客帶來奇妙的體驗。",
            audio: ""
          },
          {
            cantonese: "大街富有廿世紀初典型嘅美國小鎮懷舊色彩。",
            pinyin: "Dai⁶ gai¹ fu³ yeo⁵ ya⁶ sei³ géi² co¹ din² ying⁴ gé³ Méi⁵ Guog³ xiu² zen³ wai⁴ geo⁶ xig¹ coi².",
            mandarin: "大街富有二十世紀初典型的美國小鎮懷舊色彩。",
            audio: ""
          },
          {
            cantonese: "喺嗰度睇巡遊，直情冇得彈。",
            pinyin: "Hei² go² dou⁶ tei² cên⁴ yeo⁴, jig⁶ qing⁴ mou⁵ deg¹ tan⁴.",
            mandarin: "在那兒看遊行，棒極了。",
            audio: ""
          },
          {
            cantonese: "探險世界營造出原始森林嘅場景。",
            pinyin: "Tam³ Him² Sei³ Gai³ ying⁴ zou⁶ cêd¹ yun⁴ qi² sem¹ lem⁴ gé³ cêng⁴ ging².",
            mandarin: "探險世界營造出原始森林的場景，",
            audio: ""
          },
          {
            cantonese: "你仲可以參加漂流之旅添。",
            pinyin: "Néi⁵ zung⁶ ho² yi⁵ cam¹ ga¹ piu¹ leo⁴ ji¹ lêu⁵ tim¹.",
            mandarin: "你還可以參加漂流之旅。",
            audio: ""
          },
          {
            cantonese: "幻想世界設計成一個童話般嘅夢幻花園，等你近距離同以前喺電視睇到嘅卡通人物真人接觸。",
            pinyin: "Wan⁶ Sêng² Sei³ Gai³ qid³ gei³ xing⁴ yed¹ go³ tung⁴ wa⁶ bun¹ gé³ mung⁶ wan⁶ fa¹ yun⁴⁻², deng² néi⁵ ken⁵ kêu⁵ léi⁴ tung⁴ yi⁵ qin⁴ hei² din⁶ xi⁶ tei² dou³⁻² gé³ ka¹ tung¹ yen⁴ med⁶⁻² zen¹ yen⁴ jib³ zug¹.",
            mandarin: "幻想世界設計成一個童話般的夢幻花園，讓你近距離跟以前在電視看到卡通人物真人接觸。",
            audio: ""
          },
          {
            cantonese: "感覺上好奇妙，好似返老還童噉。",
            pinyin: "Gem² gog³ sêng⁶ hou² kéi⁴ miu⁶, hou² qi⁵ fan² lou⁵ wan⁴ tung⁴ gem².",
            mandarin: "感覺上很奇妙，好像返老還童那樣。",
            audio: ""
          },
          {
            cantonese: "明日世界係一片充滿科幻奇談嘅天地。",
            pinyin: "Ming⁴ Yed⁶ Sei³ Gai³ hei⁶ yed¹ pin³ cung¹ mun⁵ fo¹ wan⁶ kéi⁴ tam⁴ gé³ tin¹ déi⁶.",
            mandarin: "明日世界是一片充滿科幻奇談的天地。",
            audio: ""
          },
          {
            cantonese: "坐上虛擬嘅飛碟體驗深不可測嘅時空旅程，嚇你餐死。",
            pinyin: "Co⁵ sêng⁵ hêu¹ yi⁵ gé³ féi¹ dib⁶ tei² yim⁶ sem¹ bed¹ ho² ceg¹ gé³ xi⁴ hung¹ lêu⁵ qing⁴, hag³ néi⁵ can¹ séi².",
            mandarin: "坐上虛擬的飛碟體驗深不可測的時空旅程，真嚇人。",
            audio: ""
          },
          {
            cantonese: "晚黑作為餘興嘅一場星夢奇緣煙花表演令人流連忘返。",
            pinyin: "Man⁵ heg¹ zog³ wei⁴ yu⁴ hing³ gé³ yed¹ cêng⁴ Xing¹ Mung⁶ Kéi⁴ Yun⁴ yin¹ fa¹ biu² yin² ling⁶ yen⁴ leo⁴ lin⁴ mong⁶ fan².",
            mandarin: "晚上作為餘興的一場星夢奇緣煙花表演令人流連忘返。",
            audio: ""
          },
          {
            cantonese: "大家其實唔係睇煙花，而係喺煙花之中，喺主題樂曲之中。",
            pinyin: "Dai⁶ ga¹ kéi⁴ sed⁶ m⁴ hei⁶ tei² yin¹ fa¹, yi⁴ hei⁶ hei² yin¹ fa¹ ji¹ zung¹, hei² ju² tei⁴ ngog⁶ kug¹ ji¹ zung¹.",
            mandarin: "其實大家不是看煙花，而是沉浸在煙花之中、在主題樂曲之中。",
            audio: ""
          },
          {
            cantonese: "香港迪士尼點解咁成功，因為所有人都會樂在其中。",
            pinyin: "Hêng¹ Gong² Dig⁶ Xi⁶ Néi⁴ dim² gai² gem³ xing⁴ gung¹, yen¹ wei⁶ so² yeo⁵ yen⁴ dou¹ wui⁵ log⁶ zoi⁶ kéi⁴ zung¹.",
            mandarin: "香港迪士尼為什麼那麼成功，因為所有人都會樂在其中。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "直情",
          pinyin: "jig⁶ qing⁴",
          pos: "副詞",
          senses: [
            {
              meaning: "肯定",
              examples: [{ cantonese: "佢直情唔啱。", mandarin: "他肯定不對。" }]
            },
            {
              meaning: "乾脆",
              examples: [{ cantonese: "第啲人嘅意見，佢直情唔聽。", mandarin: "別人的意見他乾脆不聽。" }]
            }
          ],
          audio: ""
        },
        {
          word: "冇得彈",
          pinyin: "mou⁵ deg¹ tan⁴",
          pos: "動詞",
          senses: [
            {
              meaning: "無可挑剔",
              examples: [{ cantonese: "佢哋嘅服務效率冇得彈。", mandarin: "他們的服務效率無可挑剔。" }]
            }
          ],
          audio: ""
        },
        {
          word: "仲……添",
          pinyin: "zung⁶ …… tim¹",
          pos: "對應結構",
          senses: [
            {
              meaning: "表示添加",
              examples: [{ cantonese: "一碗飯食唔飽，我仲想要一碗添。", mandarin: "一碗飯吃不飽，我還想再來一碗。" }]
            }
          ],
          audio: ""
        },
        {
          word: "等",
          pinyin: "deng²",
          pos: "助動詞",
          senses: [
            {
              meaning: "讓",
              examples: [
                { cantonese: "等我嚟。", mandarin: "讓我來。" },
                { cantonese: "等佢哋試試我嘅手藝。", mandarin: "讓他們嚐嚐我的手藝。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "餐死",
          pinyin: "can¹ séi²",
          pos: "虛化補語",
          senses: [
            {
              meaning: "用在動詞後面，表示強調",
              examples: [
                { cantonese: "老闆知道實鬧你餐死。", mandarin: "老闆知道了準狠狠尅你一頓。" },
                { cantonese: "睇見佢個樣，大家笑餐死。", mandarin: "看見他那模樣，大家開懷大笑。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "咁",
          pinyin: "gem³",
          pos: "指示代詞",
          senses: [
            {
              meaning: "那麼；這麼",
              examples: [
                { cantonese: "條褲咁窄，我着唔落。", mandarin: "褲子這麼窄，我穿不下。" },
                { cantonese: "個天咁熱，仲着西裝？", mandarin: "天氣那麼熱，還穿西服？" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "未曾",
          pinyin: "méi⁶ ceng⁴",
          pos: "副詞",
          senses: [
            {
              meaning: "還沒有",
              examples: [{ cantonese: "我知佢嘅名，但未曾見過面。", mandarin: "我知道他的名字，但還沒有見過面。" }]
            }
          ],
          audio: ""
        },
        {
          word: "嘈住",
          pinyin: "cou⁴ ju⁶",
          pos: "動詞",
          senses: [
            {
              meaning: "嚷嚷（要）",
              examples: [{ cantonese: "佢成日嘈住過澳門玩。", mandarin: "他整天嚷嚷要去澳門玩兒。" }]
            }
          ],
          audio: ""
        },
        {
          word: "心都離埋",
          pinyin: "sem¹ dou¹ léi⁴ mai⁴",
          pos: "習用語",
          senses: [
            {
              meaning: "表示很擔心或很難過",
              examples: [{ cantonese: "聽到噉嘅消息，心都離埋。", mandarin: "聽到這樣的消息，心裏很不安。" }]
            }
          ],
          audio: ""
        },
        {
          word: "過（重新）",
          pinyin: "guo³",
          pos: "動詞詞綴",
          senses: [
            {
              meaning: "表示重新",
              examples: [
                { cantonese: "我頭先排錯隊，焗住排過。", mandarin: "我剛才排錯了隊，只好重新再排。" },
                { cantonese: "你買重咗嘞，快啲去買過啦。", mandarin: "你買重複了，趕緊重新再買。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "過（距離）",
          pinyin: "guo³",
          pos: "動詞詞綴",
          senses: [
            {
              meaning: "表示距離",
              examples: [
                { cantonese: "唔該你坐過少少，等個細佬哥坐吓。", mandarin: "勞駕您挪一下，讓這小孩兒坐坐。" },
                { cantonese: "唔該你企過少少，我冇掟企。", mandarin: "勞駕您挪一下，我沒有地方站。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "耐唔耐",
          pinyin: "noi⁶ m⁴ noi⁶⁻²",
          pos: "副詞",
          senses: [
            {
              meaning: "久不久",
              examples: [{ cantonese: "佢耐唔耐都有打電話過嚟嘅。", mandarin: "他久不久也會打個電話過來。" }]
            }
          ],
          audio: ""
        },
        {
          word: "得着",
          pinyin: "deg¹ zêg⁶",
          pos: "名詞",
          senses: [
            {
              meaning: "好處",
              examples: [{ cantonese: "大家傾吓呢次實驗嘅得着咧？", mandarin: "大家談談這次實驗的收穫好嗎？" }]
            }
          ],
          audio: ""
        },
        {
          word: "得個睇字",
          pinyin: "deg¹ go³ tei² ji⁶",
          pos: "動詞結構",
          senses: [
            {
              meaning: "光看（含不滿）",
              examples: [{ cantonese: "呢次參觀得個睇字，冇人講解。", mandarin: "這次參觀光看，沒人講解。" }]
            }
          ],
          audio: ""
        },
        {
          word: "冇厘",
          pinyin: "mou⁵ léi⁴",
          pos: "動詞詞綴",
          senses: [
            {
              meaning: "表示程度低",
              examples: [
                { cantonese: "琴晚冇點瞓，今早冇厘精神。", mandarin: "昨晚沒怎麼睡，今早精神不振。" },
                { cantonese: "近排冇厘胃口，乜都唔想食。", mandarin: "這一陣子根本沒胃口，什麼也不想吃。" }
              ]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "海洋公園",
          fullAudio: "audio/7-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "琴日去海洋公園玩成點呀？",
              pinyin: "Kem⁴ yed⁶ hêu³ Hoi² Yêng⁴ Gung¹ Yun⁴⁻² wan² séng⁴ dim² a³?",
              mandarin: "昨天上海洋公園玩兒得怎樣？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "啲細佬哥玩得真係開心，都唔肯走。",
              pinyin: "Di¹ sei³ lou² go¹ wan² deg¹ zen¹ hei⁶ hoi¹ sem¹, dou¹ m⁴ heng² zeo².",
              mandarin: "小孩兒玩兒得高興極了，都不願意離開。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "梗係啦，係細佬哥都中意去啦。",
              pinyin: "Geng² hei⁶ la¹, hei⁶ sei³ lou² go¹ dou¹ zung¹ yi³ hêu³ la¹.",
              mandarin: "當然嘍，小孩兒都會喜歡。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "個家姐就中意睇水族館，睇到淨係喺書本上見過啲魚生生猛猛噉喺自己身邊游過。",
              pinyin: "Go³ ga¹ zé¹ zeo⁶ zung¹ yi³ tei² sêu² zug⁶ gun², tei² dou³⁻² jing⁶ hei⁶ hei² xu¹ bun² sêng⁶ gin³ guo³ di¹ yu⁴⁻² sang¹ sang¹ mang⁵ mang⁵ gem² hei² ji⁶ géi² sen¹ bin¹ yeo⁴ guo³.",
              mandarin: "姐姐很喜歡看水族館，看到光在書本上看過的魚活生生地從自己身邊游過。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "有好多魚佢喺書本上未曾見過添噃。",
              pinyin: "Yeo⁵ hou² do¹ yu⁴⁻² kêu⁵ hei² xu¹ bun² sêng⁶ méi⁶ ceng⁴ gin³ guo³ tim¹ bo³.",
              mandarin: "有不少魚她在書本上還沒見過的呢。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "個細佬呢，嘈住要坐過山車。睇佢姐弟兩個俯衝落嚟，就嚟跌落大海噉，心都離埋。",
              pinyin: "Go³ sei³ lou² né¹, cou⁴ ju⁶ yiu³ co⁵ guo³ san¹ cé¹. Tei² kêu⁵ zé² dei⁶ lêng⁵ go³ fu² cung¹ log⁶ lei⁴, zeo⁶ lei⁴ did³ log⁶ dai⁶ hoi² gem², sem¹ dou¹ léi⁴ mai⁴.",
              mandarin: "弟弟呢，直嚷着要坐過山車。看他們姐弟倆俯衝下來，好像要丟進大海一樣，心都快跳出來。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "我而家都唔敢坐過山車嘞，嚇自己一餐死啫。",
              pinyin: "Ngo⁵ yi⁴ ga¹ dou¹ m⁴ gem² co⁵ guo³ san¹ cé¹ leg³, hag³ ji⁶ géi² yed¹ can¹ séi² zé¹.",
              mandarin: "我現在不敢再坐過山車了，生怕把自己嚇個半死。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "細路仔唔同，唔知死吖嘛。細佬落咗嚟仲想排過隊坐第二輪。",
              pinyin: "Sei³ lou⁶ zei² m⁴ tung⁴, m⁴ ji¹ séi² a¹ ma³. Sei³ lou² log⁶ zo² lei⁴ zung⁶ sêng² pai⁴ guo³ dêu² co⁵ dei⁶ yi⁶ lên⁴.",
              mandarin: "小孩兒不同，沒有危險的意識。弟弟下來了還想重新排隊再坐一次。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "耐唔耐同啲細路仔出嚟癲吓都好嘅。",
              pinyin: "Noi⁶ m⁴ noi⁶⁻² tung⁴ di¹ sei³ lou⁶ zei² cêd¹ lei⁴ din¹ ha⁵ dou¹ hou² gé³.",
              mandarin: "每隔一段時間帶小孩兒出來瘋一回是不錯的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "係呃，對細路對大人都有得着。",
              pinyin: "Hei⁶ eg¹, dêu³ sei³ lou⁶ dêu³ dai⁶ yen⁴ dou¹ yeo⁵ deg¹ zêg⁶.",
              mandarin: "是的，對小孩兒對家長都有好處。",
              audio: ""
            }
          ]
        },
        {
          title: "R66 旋轉餐廳",
          fullAudio: "audio/7-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "喺高處睇香港嘅靚景，其實有個好地方。",
              pinyin: "Hei² gou¹ qu³ tei² Hêng¹ Gong² gé³ léng³ ging², kéi⁴ sed⁶ yeo⁵ go³ hou² déi⁶ fong¹.",
              mandarin: "從高處看香港的美景，其實有個好地方。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "太平山頂啦，係人都知。",
              pinyin: "Tai³ Ping⁴ San¹ déng² la¹, hei⁶ yen⁴ dou¹ ji¹.",
              mandarin: "太平山頂唄，大家都知道。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "上太平山得個睇字，冇厘動感。我話灣仔嘅旋轉餐廳呀。",
              pinyin: "Sêng⁵ Tai³ Ping⁴ San¹ deg¹ go³ tei² ji⁶, mou⁵ léi⁴ dung⁶ gem². Ngo⁵ wa⁶ Wan¹ Zei² gé³ xun⁴ jun² can¹ téng¹ a³.",
              mandarin: "上太平山，光看，毫無動感。我說的是灣仔的旋轉餐廳。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "係咪灣仔合和中心嗰間呀？聽過未去過。",
              pinyin: "Hei⁶ mei⁶ Wan¹ Zei² Heb⁶ Wo⁴ Zung¹ Sem¹ go² gan¹ a³? Téng¹ guo³ méi⁶ hêu³ guo³.",
              mandarin: "就是灣仔合和中心，是吧？聽說過但沒去過。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "係嘞。佢又叫做 R66 餐廳。事關成個餐廳係個大圓盤，每 66 分鐘轉個圈。",
              pinyin: "Hei⁶ leg³. Kêu⁵ yeo⁶ giu³ zou⁶ R lug⁶ seb⁶ lug⁶ can¹ téng¹. Xi⁶ guan¹ séng⁴ go³ can¹ téng¹ hei⁶ go³ dai⁶ yun⁴ pun⁴⁻², mui⁵ lug⁶ seb⁶ lug⁶ fen¹ zung¹ jun³ go³ hün¹.",
              mandarin: "對了，它又叫做 R66 餐廳。因為整個餐廳是個大圓盤，每 66 分鐘轉個圈。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "正斗喎。係點轉法呀？",
              pinyin: "Zéng³ deo² wo³. Hei⁶ dim² jun³ fad³ a³?",
              mandarin: "棒極了。是怎麼個轉法？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "順時針轉。向西睇，係港澳碼頭。向北睇，係九龍南，望到獅子山㗎。",
              pinyin: "Sên⁶ xi⁴ zem¹ jun³. Hêng³ sei¹ tei², hei⁶ Gong² Ngou³ Ma⁵ Teo⁴. Hêng³ beg¹ tei², hei⁶ Geo² Lung⁴ nam⁴, mong⁶ dou³⁻² Xi¹ Ji² San¹ ga³.",
              mandarin: "順時針轉。朝西看，是港澳碼頭。朝北看，是九龍南，可以看見獅子山。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "東面，筲箕灣。南面睇唔到嘅喎。",
              pinyin: "Dung¹ min⁶, Sao¹ Géi¹ Wan¹. Nam⁴ min⁶ tei² m⁴ dou³⁻² gé³ wo³.",
              mandarin: "東面，筲箕灣。南面看不了什麼嘛。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "東面望唔到筲箕灣。南面可以望到對面山嘅行山徑。過啲遠處，就係太平山頂。",
              pinyin: "Dung¹ min⁶ mong⁶ m⁴ dou³⁻² Sao¹ Géi¹ Wan¹. Nam⁴ min⁶ ho² yi⁵ mong⁶ dou³⁻² dêu³ min⁶ san¹ gé³ hang⁴ san¹ ging³. Guo³ di¹ yun⁵ qu³, zeo⁶ hei⁶ Tai³ Ping⁴ San¹ déng².",
              mandarin: "東面看不到筲箕灣，南面可以看到對面山的行山徑。再過去一點兒，遠處就是太平山頂。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "哦，原來你講嘅動感就係噉嘅。晚黑嚟睇夜景肯定一流。",
              pinyin: "O⁵, yun⁴ loi⁴ néi⁵ gong² gé³ dung⁶ gem² zeo⁶ hei⁶ gem² gé³. Man⁵ heg¹ lei⁴ tei² yé⁶ ging² heng² ding⁶ yed¹ leo⁴.",
              mandarin: "哦，原來你說的動感就是這樣。晚上來看夜景可是一流。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "同形異義詞",
        intro: "無論學香港話，還是學普通話，語音差別是一種顯性差別。真正的難點在於詞語差別；這是一種隱性差別。初學者往往為「同形」所蒙蔽而在使用中忽略其「異義」，以致溝通不順。我們下面以「氣」為例，加以說明。",
        items: [
          {
            term: "口氣",
            desc: "粵：指「口臭」\n普：說話的氣勢",
            example: "粵：佢口氣大。\n普：他的口氣真不小。"
          },
          {
            term: "好氣",
            desc: "粵：指「耐性」\n普：好態度",
            example: "粵：我忙到死，冇咁好氣理佢哋。\n普：聽見他這麼說，我真沒好氣兒。"
          },
          {
            term: "通氣 ①",
            desc: "粵：指「透氣」\n普：透氣",
            example: "粵：除咗鞋，等隻腳通吓氣。\n普：到外面走走，透透氣。"
          },
          {
            term: "通氣 ②",
            desc: "粵：指「體貼人」\n普：互通聲氣",
            example: "粵：人哋兩個有事，通氣啲，走啦。\n普：部門上下不通氣，工作不好開展。"
          },
          {
            term: "熱氣",
            desc: "粵：指「上火」\n普：熱的水蒸氣",
            example: "粵：食咁多煎炸嘢，好熱氣㗎。\n普：鍋裏冒着熱氣。"
          }
        ],
        outro: ""
      }
    },

    // ==================== 第 08 課：沙灘游水（已完整填寫） ====================
    {
      id: 8,
      topic: "運動",
      title: "沙灘游水",
      pinyinTitle: "Sa¹ Tan¹ Yeo⁴ Sêu²",

      leadSentence: {
        cantonese: "淺水灣，香港最具代表性嘅沙灘。",
        mandarin: "淺水灣，香港最具代表性的沙灘。"
      },

      // 1. 課文（14 句）
      text: {
        fullAudio: "audio/8-1.mp3",
        sentences: [
          {
            cantonese: "潮流興健身減肥。",
            pinyin: "Qiu⁴ leo⁴ hing¹ gin⁶ sen¹ gam² féi⁴.",
            mandarin: "潮流興健身減肥。",
            audio: ""
          },
          {
            cantonese: "肥唔諗住減嘞，聽其自然啦，健身係要注意嘅。",
            pinyin: "Féi⁴ m⁴ nem² ju⁶ gam² leg³, ting³ kéi⁴ ji⁶ yin⁴ la¹, gin⁶ sen¹ hei⁶ yiu³ ju³ yi³ gé³.",
            mandarin: "減肥就不考慮了，聽其自然好了，健身倒是得注意的。",
            audio: ""
          },
          {
            cantonese: "有條件嘅，游吓水噉唔錯㗎。",
            pinyin: "Yeo⁵ tiu⁴ gin⁶⁻² gé³, yeo⁴ ha⁵ sêu² gem² m⁴ co³ ga³.",
            mandarin: "有條件的話，游游泳是挺不錯的。",
            audio: ""
          },
          {
            cantonese: "香港嘅沙灘一般水清沙幼，水溫適中，每年四月到十一月都啱游水。",
            pinyin: "Hêng¹ Gong² gé³ sa¹ tan¹ yed¹ bun¹ sêu² qing¹ sa¹ yeo³, sêu² wen¹ xig¹ zung¹, mui⁵ nin⁴ séi³ yud⁶ dou³ seb⁶ yed¹ yud⁶ dou¹ ngam¹ yeo⁴ sêu².",
            mandarin: "香港的沙灘一般水清沙細，水溫適中，每年四月到十一月都適合游泳。",
            audio: ""
          },
          {
            cantonese: "港島南岸有好幾個靚灘連住。",
            pinyin: "Gong² Dou² nam⁴ ngon⁶ yeo⁵ hou² géi² go³ léng³ tan¹ lin⁴ ju⁶.",
            mandarin: "港島南岸連着有好幾個漂亮的沙灘。",
            audio: ""
          },
          {
            cantonese: "深水灣啦，近近哋市區，啲人中意去嗰度燒烤。",
            pinyin: "Sem¹ Sêu² Wan¹ la¹, ken⁵ ken⁵⁻² déi⁶⁻² xi⁵ kêu¹, di¹ yen⁴ zung¹ yi³ hêu³ go² dou⁶ xiu¹ hao².",
            mandarin: "深水灣，靠近市區，人們喜歡到那兒燒烤。",
            audio: ""
          },
          {
            cantonese: "揸車轉三兩個彎就到淺水灣——香港最具代表性嘅沙灘。一流。",
            pinyin: "Za¹ cé¹ jun³ sam¹ lêng⁵ go³ wan¹ zeo⁶ dou³ Qin² Sêu² Wan¹ — Hêng¹ Gong² zêu³ gêu⁶ doi⁶ biu² xing³ gé³ sa¹ tan¹. Yed¹ leo⁴.",
            mandarin: "開車轉兩三個彎就到香港最具代表性的沙灘——淺水灣。很不錯的。",
            audio: ""
          },
          {
            cantonese: "記得到淺水灣酒店影番幾張相噃。",
            pinyin: "Géi³ deg¹ dou³ Qin² Sêu² Wan¹ Zeo² Dim³ ying² fan¹ géi² zêng¹ sêng³⁻² bo³.",
            mandarin: "別忘了在淺水灣酒店拍幾張照片。",
            audio: ""
          },
          {
            cantonese: "再過去就係赤柱。正灘沙粒較粗，哽腳。",
            pinyin: "Zoi³ guo³ hêu³ zeo⁶ hei⁶ Cég³ Qu⁵. Jing³ tan¹ sa¹ leb¹ gao³ cou¹, ngeng² gêg³.",
            mandarin: "往前走就是赤柱。正灘沙粒比較粗，硌腳。",
            audio: ""
          },
          {
            cantonese: "如果你住喺港島東，介紹你去石澳，灘闊而平，嗰度有好多度假屋。",
            pinyin: "Yu⁴ guo² néi⁵ ju⁶ hei² Gong² Dou² dung¹, gai³ xiu⁶ néi⁵ hêu³ Ség⁶ Ngou³, tan¹ fud³ yi⁴ ping⁴, go² dou⁶ yeo⁵ hou² do¹ dou⁶ ga³ ngug¹.",
            mandarin: "如果你住在港島東，介紹你去石澳，沙灘寬而平，那裏有不少度假屋。",
            audio: ""
          },
          {
            cantonese: "行過少少就係大浪灣，衝浪人士首選。",
            pinyin: "Hang⁴ guo³ xiu² xiu² zeo⁶ hei⁶ Dai⁶ Long⁶ Wan¹, cung¹ long⁶ yen⁴ xi⁶ seo² xun².",
            mandarin: "走不遠就是大浪灣，衝浪人士首選。",
            audio: ""
          },
          {
            cantonese: "九龍冇乜值得推介嘅地方，反而離島梅窩嘅銀礦灣，一家人喺嗰度過週末，遠離煩囂，悠遊自在。",
            pinyin: "Geo² Lung⁴ mou⁵ med¹ jig⁶ deg¹ têu¹ gai³ gé³ déi⁶ fong¹, fan² yi⁴ léi⁴ dou² Mui⁴ Wo¹ gé³ Ngen⁴ Kuong³ Wan¹, yed¹ ga¹ yen⁴ hei² go² dou⁶ guo³ zeo¹ mud⁶, yun⁵ léi⁴ fan⁴ hiu¹, yeo⁴ yeo⁴ ji⁶ zoi⁶.",
            mandarin: "九龍沒有什麼值得推介的地方，反而離島梅窩的銀礦灣，一家人在那裏過週末，遠離喧囂，悠遊自在。",
            audio: ""
          },
          {
            cantonese: "去沙灘游水，安全第一，而且要防範啲沙灘老鼠噃。",
            pinyin: "Hêu³ sa¹ tan¹ yeo⁴ sêu², ngon¹ qun⁴ dei⁶ yed¹, yi⁴ cé² yiu³ fong⁴ fan⁶ di¹ sa¹ tan¹ lou⁵ xu² bo³.",
            mandarin: "到沙灘游泳，安全第一，而且得防範那些沙灘小偷。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "幼",
          pinyin: "yeo³",
          pos: "形容詞",
          senses: [
            {
              meaning: "細（跟「粗」相對）",
              examples: [
                { cantonese: "沙灘啲沙好幼，喺上面行好舒服。", mandarin: "沙灘的沙細得很，在上面走很舒服。" },
                { cantonese: "條繩太幼，有冇條粗啲㗎？", mandarin: "這繩子太細，有沒有粗一點兒的？" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "近近哋",
          pinyin: "ken⁵ ken⁵⁻² déi⁶⁻²",
          pos: "副詞",
          senses: [
            {
              meaning: "不遠；相當近",
              examples: [{ cantonese: "嗰度近近哋，行個零字就到。", mandarin: "那裏不遠，走不了十分鐘就到。" }]
            }
          ],
          audio: ""
        },
        {
          word: "揸車",
          pinyin: "za¹ cé¹",
          pos: "動詞",
          senses: [
            {
              meaning: "駕駛；開車",
              examples: [
                { cantonese: "佢啱啱學識揸車。", mandarin: "他剛學會開車。" },
                { cantonese: "我經常揸車返工。", mandarin: "我通常開車上班。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "影相",
          pinyin: "ying² sêng³⁻²",
          pos: "動詞",
          senses: [
            {
              meaning: "照相",
              examples: [{ cantonese: "唔該同我哋影張相。", mandarin: "勞駕替我們照個相。" }]
            }
          ],
          audio: ""
        },
        {
          word: "番",
          pinyin: "fan¹",
          pos: "語氣助詞",
          senses: [
            {
              meaning: "表示強調",
              examples: [{ cantonese: "呢度風景夠晒靚，影番兩張相咧？", mandarin: "這兒風景挺美，照幾張相吧。" }]
            }
          ],
          audio: ""
        },
        {
          word: "哽腳",
          pinyin: "ngeng² gêg³",
          pos: "動詞",
          senses: [
            {
              meaning: "硌腳",
              examples: [{ cantonese: "隻鞋入咗粒沙，哽腳。", mandarin: "這鞋子裏進了一顆沙子，硌腳。" }]
            }
          ],
          audio: ""
        },
        {
          word: "中意……多啲",
          pinyin: "zung¹ yi³ …… do¹ di¹",
          pos: "謂詞結構",
          senses: [
            {
              meaning: "更喜歡",
              examples: [{ cantonese: "我中意飲咖啡多啲。", mandarin: "我更喜歡喝咖啡。" }]
            }
          ],
          audio: ""
        },
        {
          word: "少啲……都唔得",
          pinyin: "xiu² di¹ …… dou¹ m⁴ deg¹",
          pos: "謂詞結構",
          senses: [
            {
              meaning: "缺……不行",
              examples: [{ cantonese: "做呢行，少啲經驗都唔得。", mandarin: "幹這行，少點兒經驗都不行。" }]
            }
          ],
          audio: ""
        },
        {
          word: "腳骨力",
          pinyin: "gêg³ gued¹ lig⁶",
          pos: "名詞",
          senses: [
            {
              meaning: "腳勁兒",
              examples: [{ cantonese: "佢行慣山，腳骨力唔錯。", mandarin: "他習慣上山走走，腳勁兒還很足。" }]
            }
          ],
          audio: ""
        },
        {
          word: "威水史",
          pinyin: "wei¹ sêu² xi²",
          pos: "名詞",
          senses: [
            {
              meaning: "在某行業裏有顯著的業績，叫「威水」",
              examples: [{ cantonese: "佢喺嗰行撈咗成卅年，都有段威水史㗎。", mandarin: "他在那行打滾了三十年有多，業績顯著。" }]
            }
          ],
          audio: ""
        },
        {
          word: "差唔多……咁滯",
          pinyin: "ca¹ m⁴ do¹ …… gem³ zei⁶",
          pos: "修飾語結構",
          senses: [
            {
              meaning: "某種情況快要發生",
              examples: [{ cantonese: "我哋嗰日差唔多遲到咁滯。", mandarin: "我們那天差點兒遲到了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "試過",
          pinyin: "xi³ guo³",
          pos: "助動詞",
          senses: [
            {
              meaning: "曾經",
              examples: [{ cantonese: "我試過一餐食五碗飯。", mandarin: "我曾經一頓吃五碗米飯。" }]
            }
          ],
          audio: ""
        },
        {
          word: "先過",
          pinyin: "xin¹ guo³",
          pos: "動詞",
          senses: [
            {
              meaning: "比某人早（做某事）",
              examples: [{ cantonese: "排隊我先過佢哋幾個。", mandarin: "我比他們幾個先排上隊。" }]
            }
          ],
          audio: ""
        },
        {
          word: "逼到冚一冚",
          pinyin: "big¹ dou³ hem⁶ yed¹ hem⁶",
          pos: "謂詞結構",
          senses: [
            {
              meaning: "擠得水洩不通；也常說「逼到爆／死」或「人山人海」",
              examples: [{ cantonese: "嗰個地鐵站口上落班時分直情逼到冚一冚。", mandarin: "那個地鐵站口上下班時分簡直擠得水洩不通。" }]
            }
          ],
          audio: ""
        },
        {
          word: "遊船河",
          pinyin: "yeo⁴ xun⁴ ho⁴⁻²",
          pos: "動詞",
          senses: [
            {
              meaning: "乘船兜風作樂；也可說「遊車河」",
              examples: [
                { cantonese: "禮拜日我哋由香港仔出發遊船河。", mandarin: "星期天我們從香港仔出發乘船兜風。" },
                { cantonese: "琴晚我哋坐佢架新車上太平山遊車河。", mandarin: "昨晚我們坐上他的新車上太平山兜風去了。" }
              ]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "行山",
          fullAudio: "audio/8-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "我中意行山，又中意游水。之不過，都係中意行山多啲。",
              pinyin: "Ngo⁵ zung¹ yi³ hang⁴ san¹, yeo⁶ zung¹ yi³ yeo⁴ sêu². Ji¹ bed¹ guo³, dou¹ hei⁶ zung¹ yi³ hang⁴ san¹ do¹ di¹.",
              mandarin: "我喜歡爬山，也喜歡游泳。不過，還是比較喜歡爬山。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "咪係「欺山莫欺水」吖嘛。",
              pinyin: "Mei⁶ hei⁶ “héi¹ san¹ mog⁶ héi¹ sêu²” a¹ ma³.",
              mandarin: "那不是「欺山莫欺水」嗎？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "亦都唔好「欺山」噃，山洪暴發死人你聽見過㗎啦，所以，行山都要係安全第一。",
              pinyin: "Yig⁶ dou¹ m⁴ hou² “héi¹ san¹” bo³, san¹ hung⁴ bou⁶ fad³ séi² yen⁴ néi⁵ téng¹ gin³ guo³ ga³ la¹, so² yi⁵, hang⁴ san¹ dou¹ yiu³ hei⁶ ngon¹ qun⁴ dei⁶ yed¹.",
              mandarin: "也不能「欺山」，山洪暴發，出人命，你聽說過吧，所以，爬山也得安全第一。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "仲有八仙嶺山火呢。",
              pinyin: "Zung⁶ yeo⁵ Bad³ Xin¹ Léng⁵ san¹ fo² né¹.",
              mandarin: "還有八仙嶺山火的事故呢。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "行山雖然冇爬山咁辛苦，但係少啲腳骨力都唔得㗎。",
              pinyin: "Hang⁴ san¹ sêu¹ yin⁴ mou⁵ pa⁴ san¹ gem³ sen¹ fu², dan⁶ hei⁶ xiu² di¹ gêg³ gued¹ lig⁶ dou¹ m⁴ deg¹ ga³.",
              mandarin: "爬山雖然沒有登山那麼需要氣力，但腳力一點兒不能少。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "全港聽講有三百五十幾座山噃。講講你行山嘅威水史嚟聽吓。",
              pinyin: "Qun⁴ gong² téng¹ gong² yeo⁵ sam¹ bag³ ng⁵ seb⁶ géi² zo⁶ san¹ bo³. Gong² gong² néi⁵ hang⁴ san¹ gé³ wei¹ sêu² xi² lei⁴ téng¹ ha⁵.",
              mandarin: "全港聽說有三百五十多座山。說說你爬山的光榮歷史來聽聽。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "矮嘅有畫眉山，400 公尺。高嘅有大帽山，差唔多成千公尺咁滯。都行過。",
              pinyin: "Ngei² gé³ yeo⁵ Wa⁶ Méi⁴ San¹, séi³ bag³ gung¹ cég³. Gou¹ gé³ yeo⁵ Dai⁶ Mou⁶⁻² San¹, ca¹ m⁴ do¹ séng⁴ qin¹ gung¹ cég³ gem³ zei⁶. Dou¹ hang⁴ guo³.",
              mandarin: "矮的有畫眉山，400 公尺。高的有大帽山，差不多有一千公尺。全都去過。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "大帽山，即係大霧山咪呀？我哋試過夜晚黑開車上去睇雪。",
              pinyin: "Dai⁶ Mou⁶⁻² San¹, jig¹ hei⁶ Dai⁶ Mou⁶ San¹ mei⁶ a³? Ngo⁵ déi⁶ xi³ guo³ yé⁶ man⁵ heg¹ hoi¹ cé¹ sêng⁵ hêu³ tei² xud³.",
              mandarin: "大帽山，就是大霧山，是吧？我們曾經在深夜駕車上去觀雪。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "我至中意紫羅蘭山，唔高，山腰有平台，好適合集體活動。",
              pinyin: "Ngo⁵ ji³ zung¹ yi³ Ji² Lo⁴ Lan⁴ San¹, m⁴ gou¹, san¹ yiu¹ yeo⁵ ping⁴ toi⁴, hou² xig¹ heb⁶ zeb⁶ tei² wud⁶ dung⁶.",
              mandarin: "我最喜歡紫羅蘭山，不高。山腰有平台，很適合集體活動。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我呢，中意獅子山。睇至噃，未上過去。",
              pinyin: "Ngo⁵ né¹, zung¹ yi³ Xi¹ Ji² San¹. Tei² ji³ bo³, méi⁶ sêng⁵ guo³ hêu³.",
              mandarin: "我呢，喜歡獅子山。光看，還沒有上過。",
              audio: ""
            }
          ]
        },
        {
          title: "離島遊",
          fullAudio: "audio/8-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "你揀定未呀？去大嶼山、南丫島定係長洲呀？",
              pinyin: "Néi⁵ gan² ding⁶ méi⁶ a³? Hêu³ Dai⁶ Yu⁴ San¹, Nam⁴ Nga¹ Dou² ding⁶ hei⁶ Cêng⁴ Zeo¹ a³?",
              mandarin: "你選定了沒有？去大嶼山、南丫島還是長洲？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "都未去過。就去人至少嘅地方啦，我至怕多人㗎嘞。",
              pinyin: "Dou¹ méi⁶ hêu³ guo³. Zeo⁶ hêu³ yen⁴ ji³ xiu² gé³ déi⁶ fong¹ la¹, ngo⁵ ji³ pa³ do¹ yen⁴ ga³ leg³.",
              mandarin: "全沒去過。就去人最少的地方吧。我最怕人多。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "噉就去長洲罷啦。長洲喺香港東南面，作為漁港，長洲先過香港發達㗎。",
              pinyin: "Gem² zeo⁶ hêu³ Cêng⁴ Zeo¹ ba² la¹. Cêng⁴ Zeo¹ hei² Hêng¹ Gong² dung¹ nam⁴ min⁶, zog³ wei⁴ yu⁴ gong², Cêng⁴ Zeo¹ xin¹ guo³ Hêng¹ Gong² fad³ dad⁶ ga³.",
              mandarin: "那就上長洲去得了。長洲在香港東南面，作為漁港，長洲比香港發展得早。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "呢個時節去，可以睇啲乜？",
              pinyin: "Ni¹ go³ xi⁴ jid³ hêu³, ho² yi⁵ tei² di¹ med¹?",
              mandarin: "這個時節去，能看什麼？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "而家都五月底咯，太平清醮完咗咯。唔係呀，啲人睇飄色巡遊，逼到冚一冚。",
              pinyin: "Yi⁴ ga¹ dou¹ ng⁵ yud⁶ dei² log³, Tai³ Ping⁴ Qing¹ Jiu³ yun⁴ zo² log³. M⁴ hei⁶ a³, di¹ yen⁴ tei² piu¹ xig¹ cên⁴ yeo⁴, big¹ dou³ hem⁶ yed¹ hem⁶.",
              mandarin: "現在已經五月底了，太平清醮已經完了。不然的話，大家看飄色巡遊，會擠得水洩不通。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "呀，係噃，搶包山噃。",
              pinyin: "A³, hei⁶ bo³, cêng² bao¹ san¹ bo³.",
              mandarin: "對，對了，搶包山。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "呢啲係民俗。仲有一度歷史古跡值得睇，就係「張保仔洞」。",
              pinyin: "Ni¹ di¹ hei⁶ men⁴ zug⁶. Zung⁶ yeo⁵ yed¹ dou⁶ lig⁶ xi² gu² jig¹ jig⁶ deg¹ tei², zeo⁶ hei⁶ “Zêng¹ Bou² Zei² Dung⁶”.",
              mandarin: "這些是民俗。還有一處歷史古跡值得看，就是「張保仔洞」。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "記起嚟嘞，張保仔係大海盜。噉「張保仔洞」，直情係金銀滿地啦。",
              pinyin: "Géi³ héi² lei⁴ leg³, Zêng¹ Bou² Zei² hei⁶ dai⁶ hoi² dou⁶. Gem² “Zêng¹ Bou² Zei² Dung⁶”, jig⁶ qing⁴ hei⁶ gem¹ ngen⁴ mun⁵ déi⁶ la¹.",
              mandarin: "記起來了，張保仔是大海盜，那麼「張保仔洞」，當然是金銀滿地了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "嗱，香港旅遊局就整咗一條「張保仔號」嘅仿古木帆船，畀大家遊船河㗎。",
              pinyin: "Na⁴, Hêng¹ Gong² lêu⁵ yeo⁴ gug⁶⁻² zeo⁶ jing² zo² yed¹ tiu⁴ “Zêng¹ Bou² Zei² Hou⁶” gé³ fong² gu² mug⁶ fan⁴ xun⁴, béi² dai⁶ ga¹ yeo⁴ xun⁴ ho⁴⁻² ga³.",
              mandarin: "喏，香港旅遊局就複製了一條「張保仔號」的仿古木帆船，供大家去遊船河。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "好嘢。呢條船實要坐吓。",
              pinyin: "Hou² yé⁵. Ni¹ tiu⁴ xun⁴ sed⁶ yiu³ co⁵ ha⁵.",
              mandarin: "好呀。這條船一定要坐坐。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "賊仔與老鼠",
        intro: "香港話稱偷東西的人為「賊仔」和「老鼠」。但是，「老鼠」一詞只能跟作案的公共場所搭配用，如：沙灘老鼠（在海灘作案的小偷兒），機場老鼠，機艙老鼠，球場老鼠，旅店老鼠，辦公室老鼠等等。\n在香港常見的盜竊行為有：",
        items: [
          {
            term: "高買",
            desc: "即商店行竊，負刑事責任。",
            example: "例：高買留案底㗎，千祈唔好以身試法呀。"
          },
          {
            term: "打荷包",
            desc: "即扒走錢包。",
            example: "例：弊，畀人打咗荷包。"
          },
          {
            term: "打斧頭",
            desc: "即代人辦事，如購物，從中佔便宜。",
            example: "例：佢好老實，叫佢買嘢唔打斧頭。"
          },
          {
            term: "穿櫃桶底",
            desc: "即公司僱員擅自挪用或侵吞公款。",
            example: "例：公司畀人穿櫃桶底，唔見咗成百萬。"
          },
          {
            term: "撻（嘢）",
            desc: "指順手牽羊盜竊物品。",
            example: "例：喂，袋好你部手機，咪畀人博懵撻咗去。"
          }
        ],
        outro: ""
      }
    },

    // ==================== 第 09 課：黑幫影片（已完整填寫） ====================
    {
      id: 9,
      topic: "影視",
      title: "黑幫影片",
      pinyinTitle: "Heg¹ Bong¹ Ying² Pin³⁻²",

      leadSentence: {
        cantonese: "電影係香港嘅名片。",
        mandarin: "電影是香港的名片。"
      },

      // 1. 課文（10 句）
      text: {
        fullAudio: "audio/9-1.mp3",
        sentences: [
          {
            cantonese: "電影係香港嘅名片。",
            pinyin: "Din⁶ ying² hei⁶ Hêng¹ Gong² gé³ ming⁴ pin³⁻².",
            mandarin: "電影是香港的名片。",
            audio: ""
          },
          {
            cantonese: "其中「黑幫片」絕對唔輸蝕畀美國嘅荷里活。",
            pinyin: "Kéi⁴ zung¹ “heg¹ bong¹ pin³⁻²” jud⁶ dêu³ m⁴ xu¹ xid⁶ béi² Méi⁵ Guog³ gé³ Ho⁴ Léi⁵ Wud⁶.",
            mandarin: "當中「黑幫片」絕對不亞於美國的好萊塢。",
            audio: ""
          },
          {
            cantonese: "香港黑幫片嘅主調係，以一個同主流社會相對立嘅邊緣空間嚟表達暴力。",
            pinyin: "Hêng¹ Gong² heg¹ bong¹ pin³⁻² gé³ ju² diu⁶ hei⁶, yi⁵ yed¹ go³ tung⁴ ju² leo⁴ sé⁵ wui⁶⁻² sêng¹ dêu³ leb⁶ gé³ bin¹ yun⁴ hung¹ gan¹ lei⁴ biu² dad⁶ bou⁶ lig⁶.",
            mandarin: "香港黑幫片的主調是，以一個與主流社會相對立的邊緣空間來表達暴力。",
            audio: ""
          },
          {
            cantonese: "譬如，周潤發由於喺《英雄本色》中嘅出色表演，使到佢成為當時黑幫片中扮演大佬嘅不二人選。",
            pinyin: "Péi³ yu⁴, Zeo¹ Yên⁶ Fad³ yeo⁴ yu¹ hei² “Ying¹ Hung⁴ Bun² Xig¹” zung¹ gé³ cêd¹ xig¹ biu² yin², sei² dou³ kêu⁵ xing⁴ wei⁴ dong¹ xi⁴ heg¹ bong¹ pin³⁻² zung¹ ban⁶ yin² dai⁶ lou² gé³ bed¹ yi⁶ yen⁴ xun².",
            mandarin: "譬如，周潤發由於在《英雄本色》中的出色表演，使得他成為當時黑幫片中扮演大哥的不二人選。",
            audio: ""
          },
          {
            cantonese: "接住落嚟嘅《監獄風雲》代表咗黑幫片嘅古典時代。",
            pinyin: "Jib³ ju⁶ log⁶ lei⁴ gé³ “Gam¹ Yug⁶ Fung¹ Wen⁴” doi⁶ biu² zo² heg¹ bong¹ pin³⁻² gé³ gu² din² xi⁴ doi⁶.",
            mandarin: "接着下來的《監獄風雲》代表了黑幫片的古典時代。",
            audio: ""
          },
          {
            cantonese: "主人公雖然經歷坎坷，但一諾千金，豪情蓋天，用槍戰嚟解決恩仇。",
            pinyin: "Ju² yen⁴ gung¹ sêu¹ yin⁴ ging¹ lig⁶ hem² ho², dan⁶ yed¹ nog⁶ qin¹ gem¹, hou⁴ qing⁴ goi³ tin¹, yung⁶ cêng¹ jin³ lei⁴ gai² küd³ yen¹ seo⁴.",
            mandarin: "主人公雖然經歷坎坷，但卻一諾千金，豪情蓋天，用槍戰來解決恩仇。",
            audio: ""
          },
          {
            cantonese: "一個金庸式嘅江湖世界慢慢噉展示喺觀眾眼前：義氣係王道。",
            pinyin: "Yed¹ go³ Gem¹ Yung⁴ xig¹ gé³ gong¹ wu⁴ sei³ gai³ man⁶ man⁶⁻²⁽¹⁾ gem² jin² xi⁶ hei² gun¹ zung³ ngan⁵ qin⁴: yi⁶ héi³ hei⁶ wong⁴ dou⁶.",
            mandarin: "一個金庸式的江湖世界慢慢地展示在觀眾眼前：義氣是王道。",
            audio: ""
          },
          {
            cantonese: "除此之外，香港電影人又從現實中搵到另一個娛樂元素：賭。",
            pinyin: "Cêu⁴ qi² ji¹ ngoi⁶, Hêng¹ Gong² din⁶ ying² yen⁴ yeo⁶ cung⁴ yin⁶ sed⁶ zung¹ wen² dou³⁻² ling⁶ yed¹ go³ yu⁴ log⁶ yun⁴ sou³: dou².",
            mandarin: "除此之外，香港電影人又從現實中找到另一個娛樂元素：賭。",
            audio: ""
          },
          {
            cantonese: "代表作好多，《賭神》、《賭俠》、《賭霸》，開啟咗黑幫片嘅造神時代。",
            pinyin: "Doi⁶ biu² zog³ hou² do¹, “Dou² Sen⁴”, “Dou² Heb⁶”, “Dou² Ba³”, hoi¹ kei² zo² heg¹ bong¹ pin³⁻² gé³ zou⁶ sen⁴ xi⁴ doi⁶.",
            mandarin: "代表作很多，《賭神》、《賭俠》、《賭霸》，開啟了黑幫片的造神時代。",
            audio: ""
          },
          {
            cantonese: "喺呢個意義上講，《蠱惑仔》系列係突破之作：黑幫係人，唔係神，但硬係跳唔出個人英雄主義嘅框架。",
            pinyin: "Hei² ni¹ go³ yi³ yi⁶ sêng⁶ gong², “Gu² Wag⁶ Zei²” hei⁶ lid⁶ hei⁶ ted⁶ po³ ji¹ zog³: heg¹ bong¹ hei⁶ yen⁴, m⁴ hei⁶ sen⁴, dan⁶ ngang⁶⁻² hei⁶ tiu³ m⁴ cêd¹ go³ yen⁴ ying¹ hung⁴ ju² yi⁶ gé³ kuang¹ ga³⁻².",
            mandarin: "在這個意義上說，《蠱惑仔》系列是突破之作：黑幫是人，不是神，但就是跳不出個人英雄主義的框架。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "名片",
          pinyin: "ming⁴ pin³⁻²",
          pos: "名詞",
          senses: [
            {
              meaning: "喻指身份象徵",
              examples: [{ cantonese: "呢個產品就係我公司嘅名片。", mandarin: "這個產品就是我公司的實力象徵。" }]
            }
          ],
          audio: ""
        },
        {
          word: "輸蝕畀",
          pinyin: "xu¹ xid⁶ béi²",
          pos: "動詞",
          senses: [
            {
              meaning: "（水平）低於",
              examples: [{ cantonese: "我哋嘅技術團隊一啲都唔輸蝕畀佢哋。", mandarin: "我們的技術團隊一點兒也不低於他們。" }]
            }
          ],
          audio: ""
        },
        {
          word: "王道",
          pinyin: "wong⁴ dou⁶",
          pos: "名詞",
          senses: [
            {
              meaning: "喻指最高的標準",
              examples: [{ cantonese: "粵菜嚟講，鑊氣係王道。", mandarin: "粵菜來說，火候是王道。" }]
            }
          ],
          audio: ""
        },
        {
          word: "硬係",
          pinyin: "ngang⁶⁻² hei⁶",
          pos: "副詞",
          senses: [
            {
              meaning: "一直",
              examples: [
                { cantonese: "琴晚我硬係瞓唔着。", mandarin: "昨晚我怎麼睡也睡不着。" },
                { cantonese: "我講過佢多次，佢硬係唔聽。", mandarin: "我說了她多次，她就是不聽。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "吉位",
          pinyin: "ged¹ wei⁶⁻²",
          pos: "名詞",
          senses: [
            {
              meaning: "空座兒；「吉」代替「空」",
              examples: [
                { cantonese: "巴士後面仲有兩個吉位。", mandarin: "公共汽車後面還有兩個空座兒。" },
                { cantonese: "吉手去探訪好似唔係幾好噃。", mandarin: "空着手去探訪恐怕不太好（意指應該帶點兒小禮物）。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "冇計",
          pinyin: "mou⁵ gei³⁻²",
          pos: "話語標記",
          senses: [
            {
              meaning: "沒轍；無計可施",
              examples: [{ cantonese: "人都走咗咯，冇計嘞。", mandarin: "人都離開了，沒辦法了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "大",
          pinyin: "dai⁶",
          pos: "形容詞",
          senses: [
            {
              meaning: "指「長大」",
              examples: [{ cantonese: "我喺灣仔大嘅。", mandarin: "我在灣仔長大的。" }]
            }
          ],
          audio: ""
        },
        {
          word: "送飯",
          pinyin: "sung³ fan⁶",
          pos: "動詞",
          senses: [
            {
              meaning: "喻指邊吃飯邊做某事",
              examples: [{ cantonese: "我細個係卡通片送飯大嘅。", mandarin: "我小時候是邊吃飯邊看動漫片長大的（因為入了迷，離不開）。" }]
            }
          ],
          audio: ""
        },
        {
          word: "谷",
          pinyin: "gug¹",
          pos: "動詞",
          senses: [
            {
              meaning: "盡一切辦法提升",
              examples: [{ cantonese: "細佬哥嘅學習成績冇法谷，要慢慢引導。", mandarin: "小孩兒的學習成績沒法人為拔高，得慢慢引導。" }]
            }
          ],
          audio: ""
        },
        {
          word: "咁蹺",
          pinyin: "gem³ kiu²",
          pos: "形副詞",
          senses: [
            {
              meaning: "恰好；正遇上某種機會",
              examples: [{ cantonese: "嗰日咁蹺喺巴士度撞到佢。", mandarin: "那天恰好在公共汽車上碰見他。" }]
            }
          ],
          audio: ""
        },
        {
          word: "急急腳噉",
          pinyin: "geb¹ geb¹ gêg³ gem²",
          pos: "副詞",
          senses: [
            {
              meaning: "匆匆忙忙",
              examples: [{ cantonese: "佢聽完電話就急急腳噉出咗去。", mandarin: "他聽完電話就匆匆忙忙走了出去。" }]
            }
          ],
          audio: ""
        },
        {
          word: "撲飛",
          pinyin: "pog³ féi¹",
          pos: "動詞",
          senses: [
            {
              meaning: "通過種種辦法弄票；「飛」代替「票」",
              examples: [{ cantonese: "下禮拜音樂會，個女叫我同佢撲兩張飛。", mandarin: "下星期音樂會，女兒叫我替她弄兩張票。" }]
            }
          ],
          audio: ""
        },
        {
          word: "騷",
          pinyin: "sou¹",
          pos: "動詞",
          senses: [
            {
              meaning: "出現在公開場合；源自英文 show",
              examples: [{ cantonese: "社會名人就係要耐唔耐騷吓，呢啲叫「公關」。", mandarin: "社會名人就是要久不久公開露露面，這叫「公關」。" }]
            }
          ],
          audio: ""
        },
        {
          word: "黐線",
          pinyin: "qi¹ xin³",
          pos: "話語標記",
          senses: [
            {
              meaning: "神經病（罵人話）",
              examples: [{ cantonese: "咁嘅嘢都講得出！黐線！", mandarin: "這樣的話也說得出來！神經病！" }]
            }
          ],
          audio: ""
        },
        {
          word: "生鬼",
          pinyin: "sang¹ guei²",
          pos: "形容詞",
          senses: [
            {
              meaning: "形容詼諧，滑稽",
              examples: [{ cantonese: "佢講嘢好鬼生鬼。", mandarin: "他說話風趣得很（「好鬼」用來強調）。" }]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "電影危機",
          fullAudio: "audio/9-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "琴晚同朋友睇咗齣戲，發現好多吉位。",
              pinyin: "Kem⁴ man⁵ tung⁴ peng⁴ yeo⁵ tei² zo² cêd¹ héi³, fad³ xin⁶ hou² do¹ ged¹ wei⁶⁻².",
              mandarin: "昨晚跟朋友看了場電影，發現空座不少。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "而家睇戲嘅人唔多嘍。",
              pinyin: "Yi⁴ ga¹ tei² héi³ gé³ yen⁴ m⁴ do¹ lo³.",
              mandarin: "現在看電影的人不多了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "嗨，世界係噉㗎嘞，好多嘢盛極而衰，冇計嘅。",
              pinyin: "Hai⁴, sei³ gai³ hei⁶ gem² ga³ leg³, hou² do¹ yé⁵ xing⁶ gig⁶ yi⁴ sêu¹, mou⁵ gei³⁻² gé³.",
              mandarin: "噢，世界就是這樣，很多東西盛極而衰，沒轍的了。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "香港電影正係經歷艱難嘅時期。",
              pinyin: "Hêng¹ Gong² din⁶ ying² jing³ hei⁶ ging¹ lig⁶ gan¹ nan⁴ gé³ xi⁴ kéi⁴.",
              mandarin: "香港電影正是經歷艱難的時期。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "嗱，五六十年代武俠片有《黃飛鴻傳》、粵劇戲曲片《帝女花》，喺東南亞好有市場。",
              pinyin: "Na⁴, ng⁵ lug⁶ seb⁶ nin⁴ doi⁶ mou⁵ heb⁶ pin³⁻² yeo⁵ “Wong⁴ Féi¹ Hung⁴ Jun⁶”, yud⁶ kég⁶ héi³ kug¹ pin³⁻² “Dei³ Nêu⁵⁻² Fa¹”, hei² Dung¹ Nam⁴ Nga³ hou² yeo⁵ xi⁵ cêng⁴.",
              mandarin: "喏，五六十年代武俠片有《黃飛鴻傳》、粵劇戲曲片《帝女花》，在東南亞很有市場。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我七十年代出世，係睇功夫片大㗎。嗰陣時，香港電影就係靠李小龍影響西方影界。",
              pinyin: "Ngo⁵ ced¹ seb⁶ nin⁴ doi⁶ cêd¹ sei³, hei⁶ tei² gung¹ fu¹ pin³⁻² dai⁶ ga³. Go² zen⁶⁻² xi⁴, Hêng¹ Gong² din⁶ ying² zeo⁶ hei⁶ kao³ Léi⁵ Xiu² Lung⁴ ying² hêng² sei¹ fong¹ ying² gai³.",
              mandarin: "我七十年代出生，看功夫片長大的。那時候，香港電影就是靠李小龍影響西方影界。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "我細過你幾歲，至中意睇黑社會片《英雄本色》，係攞佢嚟送飯㗎。",
              pinyin: "Ngo⁵ sei³ guo³ néi⁵ géi² sêu³, ji³ zung¹ yi³ tei² heg¹ sé⁵ wui⁶⁻² pin³⁻² “Ying¹ Hung⁴ Bun² Xig¹”, hei⁶ lo² kêu⁵ lei⁴ sung³ fan⁶ ga³.",
              mandarin: "我比你小幾歲，最喜歡看黑社會影片《英雄本色》，拿它就飯吃。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "九十年代香港電影話就話唔掂，居然同鬼佬合作拍製到《花樣年華》噉嘅佳作。",
              pinyin: "Geo² seb⁶ nin⁴ doi⁶ Hêng¹ Gong² din⁶ ying² wa⁶ zeo⁶ wa⁶ m⁴ dim⁶, gêu¹ yin⁴ tung⁴ guei² lou² heb⁶ zog³ pag³ zei³ dou³⁻² “Fa¹ Yêng⁶ Nin⁴ Wa⁴” gem² gé³ gai¹ zog³.",
              mandarin: "九十年代香港電影說是走下坡，可是跟老外合作倒拍製了《花樣年華》這樣的佳作。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "而家呢，自己玩死自己，冇星級大師，冇人捧新人，冇谷到票房嘅新話題。",
              pinyin: "Yi⁴ ga¹ né¹, ji⁶ géi² wan² séi² ji⁶ géi², mou⁵ xing¹ keb¹ dai⁶ xi¹, mou⁵ yen⁴ pung² sen¹ yen⁴, mou⁵ gug¹ dou³⁻² piu³ fong⁴ gé³ sen¹ wa⁶ tei⁴.",
              mandarin: "現在呢，自己折磨自己，沒星級大師，沒人捧新人，沒有能使票房飆升的新話題。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "五年，最多等十年，香港電影仲有冇得玩，真係唔知。",
              pinyin: "Ng⁵ nin⁴, zêu³ do¹ deng² seb⁶ nin⁴, Hêng¹ Gong² din⁶ ying² zung⁶ yeo⁵ mou⁵ deg¹ wan², zen¹ hei⁶ m⁴ ji¹.",
              mandarin: "五年，最多等十年，香港電影還玩兒得下去嗎？是一個大疑問。",
              audio: ""
            }
          ]
        },
        {
          title: "紅館開騷",
          fullAudio: "audio/9-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "哈，咁蹺嘅，喺度撞到你嘅。急急腳噉去邊呀？",
              pinyin: "Ha¹, gem³ kiu² gé², hei² dou⁶ zong⁶ dou³⁻² néi⁵ gé². Geb¹ geb¹ gêg³ gem² hêu³ bin¹ a³?",
              mandarin: "哈，真巧，在這兒碰到你了。匆匆忙忙的上哪兒去？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "去撲飛呀，今年聖誕節陳慧琳紅館開騷。",
              pinyin: "Hêu³ pog³ féi¹ a³, gem¹ nin⁴ xing³ dan³ jid³ Cen⁴ Wei⁶ Lem⁴ Hung⁴ Gun² hoi¹ sou¹.",
              mandarin: "去弄票呀，今年聖誕節陳慧琳在紅館開個唱。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "佢好似好耐冇喺紅館登場囉噃。",
              pinyin: "Kêu⁵ hou² qi⁵ hou² noi⁶ mou⁵ hei² Hung⁴ Gun² deng¹ cêng⁴ lo³ bo³.",
              mandarin: "她好像很久沒在紅館登場了。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "七年。你知啦，啲歌星耐唔耐都要喺紅館騷吓先保持住個知名度㗎嘛。",
              pinyin: "Ced¹ nin⁴. Néi⁵ ji¹ la¹, di¹ go¹ xing¹ noi⁶ m⁴ noi⁶⁻² dou¹ yiu³ hei² Hung⁴ Gun² sou¹ ha⁵ xin¹ bou² qi⁴ ju⁶ go³ ji¹ ming⁴ dou⁶ ga³ ma³.",
              mandarin: "七年。歌星隔一段時間總得在紅館亮一下相才能保持知名度，你懂的。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "演唱會我癮頭唔大，不過黃子華嘅棟篤笑就一定去捧場。",
              pinyin: "Yin² cêng³ wui⁶⁻² ngo⁵ yen⁵ teo⁴ m⁴ dai⁶, bed¹ guo³ Wong⁴ Ji² Wa⁴ gé³ dung⁶ dug¹ xiu³ zeo⁶ yed¹ ding⁶ hêu³ pung² cêng⁴.",
              mandarin: "演唱會我癮頭兒不大，不過黃子華的棟篤笑就準去捧場。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "舊年佢嘅棟篤笑我都有去，開十一場我得撲到一場嘅飛。",
              pinyin: "Geo⁶ nin⁴ kêu⁵ gé³ dung⁶ dug¹ xiu³ ngo⁵ dou¹ yeo⁵ hêu³, hoi¹ seb⁶ yed¹ cêng⁴ ngo⁵ deg¹ pog³ dou³⁻² yed¹ cêng⁴ gé³ féi¹.",
              mandarin: "去年他的棟篤笑我去了，演出十一場我只弄到一場的票。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "佢嗰次嘅棟篤笑嘅名係「唔黐線唔正常」，講得好到唔到你唔服。",
              pinyin: "Kêu⁵ go² qi³ gé³ dung⁶ dug¹ xiu³ gé³ méng⁴⁻² hei⁶ “M⁴ Qi¹ Xin³ M⁴ Jing³ Sêng⁴”, gong² deg¹ hou² dou³ m⁴ dou³ néi⁵ m⁴ fug⁶.",
              mandarin: "他那次的棟篤笑的名字是「不犯神經病不正常」，講得棒極了，你不能不佩服。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "佢後半橛講狗仔真係好生鬼。",
              pinyin: "Kêu⁵ heo⁶ bun³ güd⁶ gong² geo² zei² zen¹ hei⁶ hou² sang¹ guei².",
              mandarin: "他後半段講小狗的故事相當風趣。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "唔生鬼，人哋又點會叫佢男神呢。",
              pinyin: "M⁴ sang¹ guei², yen⁴ déi⁶ yeo⁶ dim² wui⁵ giu³ kêu⁵ nam⁴ sen⁴ né¹.",
              mandarin: "不搞笑，人家怎麼會叫他男神呢。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我有事走先嘞，得閒再傾過。",
              pinyin: "Ngo⁵ yeo⁵ xi⁶ zeo² xin¹ leg³, deg¹ han⁴ zoi³ king¹ guo³.",
              mandarin: "我有事兒先走了，有空兒再聊。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "態度輕浮",
        intro: "香港話形容某人態度輕浮，用詞方面幾經變化。",
        items: [
          {
            term: "沙塵 ／ 沙塵白霍",
            tag: "三四十年代",
            desc: "三四十年代出現了「沙塵」及其強調形式「沙塵白霍」。"
          },
          {
            term: "牙擦 ／ 牙擦擦 ／ 牙擦友",
            tag: "五十年代",
            desc: "五十年代出現「牙擦」及其強調形式「牙擦擦」，指人即為「牙擦友」。"
          },
          {
            term: "招積",
            tag: "六十年代",
            desc: "六十年代出現「招積」，語勢加強，而具有挑釁性。"
          },
          {
            term: "大鼻 ／ 獅子咁大個鼻",
            tag: "七十年代",
            desc: "七十年代，香港經濟起飛，不少人開始發跡，對任何看不順的人和事傲氣十足，嗤之以鼻。人們稱之為「大鼻」，延伸為「獅子咁大個鼻」。而獅子指的就是香港滙豐銀行門前的獅子，凸顯經濟實力。"
          },
          {
            term: "寸（串）／ 寸到飛起",
            tag: "八十年代",
            desc: "八十年代，社會心態開始變得虛浮並帶有越來越多的侵犯性。這就為之「寸（串）」，或「寸到飛起」，不可一世。"
          },
          {
            term: "寸嘴",
            tag: "九十年代至今",
            desc: "九十年代直到現在，「寸」的強調式「寸嘴」，特指說話不饒人。"
          }
        ],
        outro: ""
      }
    },

    // ==================== 第 10 課：香港電車（已完整填寫） ====================
    {
      id: 10,
      topic: "交通",
      title: "香港電車",
      pinyinTitle: "Hêng¹ Gong² Din⁶ Cé¹",

      leadSentence: {
        cantonese: "最經濟實惠噉遊覽香港就係坐電車。",
        mandarin: "遊覽香港乘電車是最經濟實惠的。"
      },

      // 1. 課文（14 句）
      text: {
        fullAudio: "audio/10-1.mp3",
        sentences: [
          {
            cantonese: "其實呢，最經濟實惠噉遊覽香港就係坐電車。制得過㗎。",
            pinyin: "Kéi⁴ sed⁶ né¹, zêu³ ging¹ zei³ sed⁶ wei⁶ gem² yeo⁴ lam⁵ Hêng¹ Gong² zeo⁶ hei⁶ co⁵ din⁶ cé¹. Zei³ deg¹ guo³ ga³.",
            mandarin: "其實呢，遊覽香港乘電車是最經濟實惠的，值得很。",
            audio: ""
          },
          {
            cantonese: "畀兩蚊雞，坐成個鐘頭車，由東面嘅筲箕灣直落到西面嘅堅尼地城噃。",
            pinyin: "Béi² lêng⁵ men¹ gei¹, co⁵ séng⁴ go³ zung¹ teo⁴ cé¹, yeo⁴ dung¹ min⁶ gé³ Sao¹ Géi¹ Wan¹ jig⁶ log⁶ dou³ sei¹ min⁶ gé³ Gin¹ Néi⁴ Déi⁶ Xing⁴ bo³.",
            mandarin: "給兩塊錢坐上個把小時。從東面的筲箕灣可一直坐到西面的堅尼地城。",
            audio: ""
          },
          {
            cantonese: "如果買番本《叮叮香港電車地圖》，仲正。",
            pinyin: "Yu⁴ guo² mai⁵ fan¹ bun² “Ding¹ Ding¹ Hêng¹ Gong² Din⁶ Cé¹ Déi⁶ Tou⁴”, zung⁶ zéng³.",
            mandarin: "如果買一本《叮叮香港電車地圖》，那更好。",
            audio: ""
          },
          {
            cantonese: "事關沿途去到邊有晒說明，唔使頭岳岳唔知睇乜。",
            pinyin: "Xi⁶ guan¹ yin⁴ tou⁴ hêu³ dou³ bin¹ yeo⁵ sai³ xud³ ming⁴, m⁴ sei² teo⁴ ngog⁶ ngog⁶ m⁴ ji¹ tei² med¹.",
            mandarin: "沿途到哪兒全有說明，用不着左顧右盼，不知道該看什麼。",
            audio: ""
          },
          {
            cantonese: "電車慢係慢啲，但係慢得嚟好鬼方便，每隔二百零米就有個站。",
            pinyin: "Din⁶ cé¹ man⁶ hei⁶ man⁶ di¹, dan⁶ hei⁶ man⁶ deg¹ lei⁴ hou² guei² fong¹ bin⁶, mui⁵ gag³ yi⁶ bag³ léng⁴ mei⁵ zeo⁶ yeo⁵ go³ zam⁶.",
            mandarin: "不錯，電車慢是慢了點兒，但這有它的方便之處。每隔兩百多米就有一個站。",
            audio: ""
          },
          {
            cantonese: "你蕩失路，唔使驚，清脆嘅「叮叮」聲提醒你已返到人間。",
            pinyin: "Néi⁵ dong⁶ sed¹ lou⁶, m⁴ sei² géng¹, qing¹ cêu³ gé³ “ding¹ ding¹” séng¹ tei⁴ xing² néi⁵ yi⁵ fan¹ dou³ yen⁴ gan¹.",
            mandarin: "你迷了路，不用擔心，清脆的「叮叮」聲提醒你已回到人間。",
            audio: ""
          },
          {
            cantonese: "電車路本身就係分辨方向同位置嘅參考坐標吖嘛。",
            pinyin: "Din⁶ cé¹ lou⁶ bun² sen¹ zeo⁶ hei⁶ fen¹ bin⁶ fong¹ hêng³ tung⁴ wei⁶ ji³ gé³ cam¹ hao² zo⁶ biu¹ a¹ ma³.",
            mandarin: "因為電車路本身就是分辨方向和位置的參考坐標。",
            audio: ""
          },
          {
            cantonese: "點解叫「叮叮」？就好似汽車喇叭「砵砵」聲噉解。",
            pinyin: "Dim² gai² giu³ “ding¹ ding¹”? Zeo⁶ hou² qi⁵ héi³ cé¹ la¹ ba¹ “bud¹ bud¹” séng¹ gem² gai².",
            mandarin: "為什麼叫「叮叮」？這好像汽車喇叭「砵砵」聲一個道理。",
            audio: ""
          },
          {
            cantonese: "「叮叮車」就成為電車嘅代稱。",
            pinyin: "“Ding¹ ding¹ cé¹” zeo⁶ xing⁴ wei⁴ din⁶ cé¹ gé³ doi⁶ qing¹.",
            mandarin: "「叮叮車」就成為電車的代稱。",
            audio: ""
          },
          {
            cantonese: "佢的的確確係香港人嘅集體回憶。",
            pinyin: "Kêu⁵ dig¹ dig¹ kog³ kog³ hei⁶ Hêng¹ Gong² yen⁴ gé³ zeb⁶ tei² wui⁴ yig¹.",
            mandarin: "它確確實實是香港人的集體回憶。",
            audio: ""
          },
          {
            cantonese: "佢經已有百幾年歷史，好多人三代都係坐佢返工放工、返學放學㗎。",
            pinyin: "Kêu⁵ ging¹ yi⁵ yeo⁵ bag³ géi² nin⁴ lig⁶ xi², hou² do¹ yen⁴ sam¹ doi⁶ dou¹ hei⁶ co⁵ kêu⁵ fan¹ gung¹ fong³ gung¹, fan¹ hog⁶ fong³ hog⁶ ga³.",
            mandarin: "它已經有一百多年歷史。很多人三代都是乘電車上班下班、上學放學的。",
            audio: ""
          },
          {
            cantonese: "你話逼到沙甸魚罐頭好啦，但係佢功不可沒。",
            pinyin: "Néi⁵ wa⁶ big¹ dou³ sa¹ din¹ yu⁴⁻² gun³ teo⁴⁻² hou² la¹, dan⁶ hei⁶ kêu⁵ gung¹ bed¹ ho² mud⁶.",
            mandarin: "你盡可以說它擠得像沙丁魚罐頭一樣，但它功不可沒。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "制得過",
          pinyin: "zei³ deg¹ guo³",
          pos: "動詞",
          senses: [
            {
              meaning: "合算",
              examples: [
                { cantonese: "噉嘅合作條件制得過，可以接受。", mandarin: "這樣的合作條件挺合算的，可以接受。" },
                { cantonese: "買二手車，風險大，制唔過。", mandarin: "買二手汽車，風險大，不合算。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "蚊雞",
          pinyin: "men¹ gei¹",
          pos: "非自由詞",
          senses: [
            {
              meaning: "「蚊」，口語中指「塊（錢）」；「蚊雞」是加強形式，只能用於十塊錢或十塊錢以下的整數。",
              examples: [{ cantonese: "而家啲報紙要成七蚊雞一份。", mandarin: "現在的報紙要七塊錢一份哪。" }]
            }
          ],
          audio: ""
        },
        {
          word: "直落",
          pinyin: "jig⁶ log⁶",
          pos: "動詞",
          senses: [
            {
              meaning: "直奔（某地）",
              examples: [{ cantonese: "搭呢路巴士直落柴灣。", mandarin: "乘這號公共汽車直接到柴灣。" }]
            }
          ],
          audio: ""
        },
        {
          word: "叮叮",
          pinyin: "ding¹ ding¹",
          pos: "名詞",
          senses: [
            {
              meaning: "喻指香港的電車",
              examples: [{ cantonese: "得兩三個站，搭叮叮（車）至實惠。", mandarin: "只有兩三個站的距離，乘電車最合算。" }]
            }
          ],
          audio: ""
        },
        {
          word: "晒",
          pinyin: "sai³",
          pos: "助詞",
          senses: [
            {
              meaning: "全都",
              examples: [
                { cantonese: "買區內二手樓，呢度有晒說明。", mandarin: "買區內二手樓，這兒全有說明。" },
                { cantonese: "個會嘅日程安排，喺晒度。", mandarin: "會議的日程安排，全在這兒。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "事關",
          pinyin: "xi⁶ guan¹",
          pos: "連詞",
          senses: [
            {
              meaning: "因為",
              examples: [{ cantonese: "總經理冇嚟，事關佢有約在先。", mandarin: "總經理沒來，因為他有約在先。" }]
            }
          ],
          audio: ""
        },
        {
          word: "頭岳岳",
          pinyin: "teo⁴ ngog⁶ ngog⁶",
          pos: "狀態詞",
          senses: [
            {
              meaning: "左右顧盼的樣子",
              examples: [{ cantonese: "睇佢頭岳岳噉嘅款就知佢唔熟路。", mandarin: "看他向周圍看來看去就知道他對這兒不熟。" }]
            }
          ],
          audio: ""
        },
        {
          word: "好鬼",
          pinyin: "hou² guei²",
          pos: "副詞",
          senses: [
            {
              meaning: "十分",
              examples: [{ cantonese: "沖完涼，好鬼舒服。", mandarin: "洗完澡，十分舒服。" }]
            }
          ],
          audio: ""
        },
        {
          word: "沙甸魚罐頭",
          pinyin: "sa¹ din¹ yu⁴⁻² gun³ teo⁴⁻²",
          pos: "名詞",
          senses: [
            {
              meaning: "喻指特別擠的密封空間；口語中常說的「逼到爆／死」",
              examples: [{ cantonese: "放工時段，架架車都逼到沙甸魚罐頭噉。", mandarin: "下班時段，每輛車都擠得不得了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "話乜嘢好啦",
          pinyin: "wa⁶ med¹ yé⁵ hou² la¹",
          pos: "習用格式",
          senses: [
            {
              meaning: "表示讓步；也常說「點都好啦」",
              examples: [
                { cantonese: "話乜嘢好啦，我就要噉做。", mandarin: "不管別人怎麼說，我堅持這樣做。" },
                { cantonese: "食乜嘢好啦，唔好放辣就得。", mandarin: "不管吃什麼，不要放辣就行。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "過啲",
          pinyin: "guo³ di¹",
          pos: "動詞",
          senses: [
            {
              meaning: "過去不遠",
              examples: [{ cantonese: "超市過啲就有個車站。", mandarin: "離超市不遠就有個車站。" }]
            }
          ],
          audio: ""
        },
        {
          word: "啫",
          pinyin: "zé¹",
          pos: "語氣助詞",
          senses: [
            {
              meaning: "強調數量少；罷了",
              examples: [{ cantonese: "佢畀咗我五百蚊啫。", mandarin: "他才給了我五百塊。" }]
            }
          ],
          audio: ""
        },
        {
          word: "冚唪唥",
          pinyin: "hem⁶ bang⁶ lang⁶",
          pos: "副詞",
          senses: [
            {
              meaning: "所有",
              examples: [
                { cantonese: "啲文件冚唪唥核對過嘞。", mandarin: "所有文件都核對過了。" },
                { cantonese: "食唔晒嘅蛋糕冚唪唥打包拎走。", mandarin: "吃不完的蛋糕全部打包拿走。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "預",
          pinyin: "yu⁶",
          pos: "動詞",
          senses: [
            {
              meaning: "預先（計算）",
              examples: [{ cantonese: "由紅磡到羅湖，三個字一班車，十個字到，時間上好好預。", mandarin: "從紅磡到羅湖，十五分鐘一班火車，五十分鐘到，時間上大可以預先計算好。" }]
            }
          ],
          audio: ""
        },
        {
          word: "行到腳軟",
          pinyin: "hang⁴ dou³ gêg³ yun⁵",
          pos: "動詞結構",
          senses: [
            {
              meaning: "走得很累，雙腿發軟",
              examples: [{ cantonese: "嗰條斜路，行到我腳軟。", mandarin: "路真陡，走得我雙腿發軟。" }]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "遊電車河",
          fullAudio: "audio/10-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "電車認真抵坐。你冇事，搭電車回味吓香港歷史都好㗎。",
              pinyin: "Din⁶ cé¹ ying⁶ zen¹ dei² co⁵. Néi⁵ mou⁵ xi⁶, dab³ din⁶ cé¹ wui⁴ méi⁶ ha⁵ Hêng¹ Gong² lig⁶ xi² dou¹ hou² ga³.",
              mandarin: "坐電車挺值的。你沒事兒，坐上電車回味一下香港歷史挺不錯的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "香港開埠都唔夠兩百年，有乜嘢睇頭先？",
              pinyin: "Hêng¹ Gong² hoi¹ feo⁶ dou¹ m⁴ geo³ lêng⁵ bag³ nin⁴, yeo⁵ med¹ yé⁵ tei² teo⁴ xin¹?",
              mandarin: "香港開埠不到兩百年，有什麼看頭兒呢？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "你搭電車由西向東行十個站度吖，就知嘞。",
              pinyin: "Néi⁵ dab³ din⁶ cé¹ yeo⁴ sei¹ hêng³ dung¹ hang⁴ seb⁶ go³ zam⁶ dou² a¹, zeo⁶ ji¹ leg³.",
              mandarin: "你乘電車從西往東走那麼個十個站就可以領會了。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "港島最西就係西環，過啲就係西營盤。",
              pinyin: "Gong² Dou² zêu³ sei¹ zeo⁶ hei⁶ Sei¹ Wan⁴, guo³ di¹ zeo⁶ hei⁶ Sei¹ Ying⁴ Pun⁴.",
              mandarin: "港島最西就是西環，再往前一點兒就是西營盤。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "冇錯。西營盤開發得最早。嗰度而家你仲可以睇到清末民初嘅建築，有晒騎樓㗎。",
              pinyin: "Mou⁵ co³. Sei¹ Ying⁴ Pun⁴ hoi¹ fad³ deg¹ zêu³ zou². Go² dou⁶ yi⁴ ga¹ néi⁵ zung⁶ ho² yi⁵ tei² dou³⁻² qing¹ mud⁶ men⁴ co¹ gé³ gin³ zug¹, yeo⁵ sai³ ké⁴ leo⁴⁻² ga³.",
              mandarin: "沒錯。西營盤開發得最早。那裏現在你還可以看到清末民初的建築，全配上騎樓。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我知，搭電車三四個站就到上環。嗰度集中咗好多百年老店，專門賣古董同海味。",
              pinyin: "Ngo⁵ ji¹, dab³ din⁶ cé¹ sam¹ séi³ go³ zam⁶ zeo⁶ dou³ Sêng⁶ Wan⁴. Go² dou⁶ zab⁶ zung¹ zo² hou² do¹ bag³ nin⁴ lou⁵ dim³, jun¹ mun⁴ mai⁶ gu² dung² tung⁴ hoi² méi⁶⁻².",
              mandarin: "是的，乘電車三四個站就到上環。那裏集中了許多百年老店，專門出售古董和海味。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "古董係賣畀鬼佬嘅，海味係賣畀有錢人家嘅。呢啲舖頭見證咗香港早年發展嘅歷史。",
              pinyin: "Gu² dung² hei⁶ mai⁶ béi² guei² lou² gé³, hoi² méi⁶⁻² hei⁶ mai⁶ béi² yeo⁵ qin⁴⁻² yen⁴ ga¹ gé³. Ni¹ di¹ pou³ teo⁴⁻² gin³ jing³ zo² Hêng¹ Gong² zou² nin⁴ fad³ jin² gé³ lig⁶ xi².",
              mandarin: "古董是賣給老外的，海味是賣給富有人家的。這些商店見證了香港早年發展的歷史。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "電車經過上環街市轉入直路就馬上到中環——香港嘅心臟。",
              pinyin: "Din⁶ cé¹ ging¹ guo³ Sêng⁶ Wan⁴ Gai¹ Xi⁵ jun³ yeb⁶ jig⁶ lou⁶ zeo⁶ ma⁵ sêng⁶ dou³ Zung¹ Wan⁴ — Hêng¹ Gong² gé³ sem¹ zong⁶.",
              mandarin: "電車經過上環街市轉入直路就馬上到中環——香港的心臟。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "銀行區吖嘛，滙豐、中銀、花旗、渣打、恒生冚唪唥喺晒度。",
              pinyin: "Ngen⁴ hong⁴ kêu¹ a¹ ma³, Wui⁶ Fung¹, Zung¹ Ngen⁴, Fa¹ Kéi⁴, Za¹ Da², Heng⁴ Seng¹ hem⁶ bang⁶ lang⁶ hei² sai³ dou⁶.",
              mandarin: "就是銀行區，滙豐、中銀、渣打、花旗、恒生全在那裏。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "係噃，電車十個站啫，就可以領略到香港由小漁村轉變成國際金融中心嘅歷史嘞。",
              pinyin: "Hei⁶ bo³, din⁶ cé¹ seb⁶ go³ zam⁶ zé¹, zeo⁶ ho² yi⁵ ling⁵ lêg⁶ dou³⁻² Hêng¹ Gong² yeo⁴ xiu² yu⁴ qun¹ jun² bin³ xing⁴ guog³ zei³ gem¹ yung⁴ zung¹ sem¹ gé³ lig⁶ xi² leg³.",
              mandarin: "沒錯，電車十個站罷了，就可以領略到香港從小漁村轉變成國際金融中心的歷史了。",
              audio: ""
            }
          ]
        },
        {
          title: "香港地鐵",
          fullAudio: "audio/10-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "香港地鐵冇得彈。班次密，時間上好預好多。",
              pinyin: "Hêng¹ Gong² déi⁶ tid³ mou⁵ deg¹ tan⁴. Ban¹ qi³ med⁶, xi⁴ gan¹ sêng⁶ hou² yu⁶ hou² do¹.",
              mandarin: "香港地鐵好得沒話說。班次密，讓你預先計算好你的時間。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我話香港地鐵有三樣好。第一，香港好九龍好，地鐵沿線買嘢方便。",
              pinyin: "Ngo⁵ wa⁶ Hêng¹ Gong² déi⁶ tid³ yeo⁵ sam¹ yêng⁶ hou². Dei⁶ yed¹, Hêng¹ Gong² hou² Geo² Lung⁴ hou², déi⁶ tid³ yin⁴ xin³ mai⁵ yé⁵ fong¹ bin⁶.",
              mandarin: "我說香港地鐵有三個優點。第一，無論香港還是九龍，地鐵沿線買東西方便。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "係噃，香港中環到銅鑼灣，九龍就尖沙咀到旺角。",
              pinyin: "Hei⁶ bo³, Hêng¹ Gong² Zung¹ Wan⁴ dou³ Tung⁴ Lo⁴ Wan¹, Geo² Lung⁴ zeo⁶ Jim¹ Sa¹ Zêu² dou³ Wong⁶ Gog³.",
              mandarin: "對，香港中環到銅鑼灣，九龍就是尖沙咀到旺角。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "第二呢，轉車方便，行過對面月台就得。唔使行上行落，兜兜轉轉，行到腳軟。",
              pinyin: "Dei⁶ yi⁶ né¹, jun³ cé¹ fong¹ bin⁶, hang⁴ guo³ dêu³ min⁶ yud⁶ toi⁴ zeo⁶ deg¹. M⁴ sei² hang⁴ sêng⁵ hang⁴ log⁶, deo¹ deo¹ jun³ jun³, hang⁴ dou³ gêg³ yun⁵.",
              mandarin: "第二呢，換乘方便，走到對面站台就行。用不着上上下下，轉來轉去，腿都跑累了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "第三係咪連接機場快線同羅湖？",
              pinyin: "Dei⁶ sam¹ hei⁶ mei⁶ lin⁴ jib³ géi¹ cêng⁴ fai³ xin³ tung⁴ Lo⁴ Wu⁴?",
              mandarin: "第三是不是連接機場快線和羅湖？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "啱嘞。",
              pinyin: "Ngam¹ leg³.",
              mandarin: "對了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "不過，講番轉頭，時間允許嘅話，我仲係中意搭巴士多啲。",
              pinyin: "Bed¹ guo³, gong² fan¹ jun³ teo⁴, xi⁴ gan¹ wen⁵ hêu² gé³ wa⁶, ngo⁵ zung⁶ hei⁶ zung¹ yi³ dab³ ba¹ xi² do¹ di¹.",
              mandarin: "不過，話說回來，時間允許的話，我還是比較喜歡坐巴士。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "點解嘅？",
              pinyin: "Dim² gai² gé²?",
              mandarin: "為什麼哪？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "地鐵有種壓抑感。香港做乜都好似搶住嚟噉。",
              pinyin: "Déi⁶ tid³ yeo⁵ zung² ngad³ yig¹ gem². Hêng¹ Gong² zou⁶ med¹ dou¹ hou² qi⁵ cêng² ju⁶ lei⁴ gem².",
              mandarin: "地鐵有種壓抑感。香港幹什麼都好像搶着來似的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "噉又係。巴士有時都幾逼吓，但喺途中望出窗外有動感，就有種舒緩嘅感覺。",
              pinyin: "Gem² yeo⁶ hei⁶. Ba¹ xi² yeo⁵ xi⁴ dou¹ géi² big¹ ha⁵, dan⁶ hei² tou⁴ zung¹ mong⁶ cêd¹ cêng¹ ngoi⁶ yeo⁵ dung⁶ gem², zeo⁶ yeo⁵ zung² xu¹ wun⁴ gé³ gem² gog³.",
              mandarin: "那倒是。巴士有時也挺擠的，但是在途中往窗外看看，有動感，也就有種舒緩的感覺。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "單音節擬聲詞",
        intro: "",
        items: [
          {
            term: "「叮」",
            pinyin: "ding¹",
            desc: "形容微波爐停止運作的聲音。",
            example: "喺微波爐叮番熱啲湯。"
          },
          {
            term: "「嘟」",
            pinyin: "dud¹",
            desc: "形容刷卡時的聲音。",
            example: "你嘟卡先入得去。"
          },
          {
            term: "「砵」",
            pinyin: "bud¹",
            desc: "形容汽車按喇叭的聲音。",
            example: "前面架車做乜鬼？砵佢啦！"
          },
          {
            term: "「呤」",
            pinyin: "ling¹",
            desc: "形容鬧鐘、電鈴大聲作響的聲音。",
            example: "一早就畀個鬧鐘呤醒我。"
          },
          {
            term: "「揼」",
            pinyin: "dem²",
            desc: "形容重物墮入水裏的聲音，只能用於「靚到揼一聲」，比喻非常漂亮。"
          }
        ],
        outro: ""
      }
    },
    // ==================== 第 11 課：籌備婚禮非易事（已完整填寫） ====================
    {
      id: 11,
      topic: "戀愛",
      title: "籌備婚禮非易事",
      pinyinTitle: "Ceo⁴ Béi⁶ Fen¹ Lei⁵ Féi¹ Yi⁶ Xi⁶",

      leadSentence: {
        cantonese: "阿 Ann 終於決定同阿 Mike 拉埋天窗。",
        mandarin: "阿 Ann 終於決定跟阿 Mike 結婚。"
      },

      // 1. 課文（7 句）
      text: {
        fullAudio: "audio/11-1.mp3",
        sentences: [
          {
            cantonese: "阿 Ann 終於決定同拍拖咗三年嘅阿 Mike 拉埋天窗。",
            pinyin: "A³ Ann zung¹ yu¹ küd³ ding⁶ tung⁴ pag³ to¹ zo² sam¹ nin⁴ gé³ A³ Mike lai¹ mai⁴ tin¹ cêng¹.",
            mandarin: "阿 Ann 終於決定跟談了三年戀愛的阿 Mike 結婚。",
            audio: ""
          },
          {
            cantonese: "佢哋兩個都想搞個完美、難忘嘅婚禮。",
            pinyin: "Kêu⁵ déi⁶ lêng⁵ go³ dou¹ sêng² gao² go³ yun⁴ méi⁵, nan⁴ mong⁴ gé³ fen¹ lei⁵.",
            mandarin: "他們倆都希望辦一個完美、難忘的婚禮。",
            audio: ""
          },
          {
            cantonese: "阿 Ann 因應住預算同已揀好嘅吉日，先喺酒店訂咗十五圍枱，然後又買咗去日本沖繩嘅婚紗攝影套餐，原先諗住搞掂咗婚禮最緊要嘅項目之後，其他嘅細節慢慢安排未遲。",
            pinyin: "A³ Ann yen¹ ying³ ju⁶ yu⁶ xun³ tung⁴ yi⁵ gan² hou² gé³ ged¹ yed⁶, xin¹ hei² zeo² dim³ déng⁶ zo² seb⁶ ng⁵ wei⁴ toi⁴⁻², yin⁴ heo⁶ yeo⁶ mai⁵ zo² hêu³ Yed⁶ Bun² Cung¹ Xing⁴ gé³ fen¹ sa¹ xib³ ying² tou³ can¹, yun⁴ xin¹ nem² ju⁶ gao² dim⁶ zo² fen¹ lei⁵ zêu³ gen² yiu³ gé³ hong⁶ mug⁶ ji¹ heo⁶, kéi⁴ ta¹ gé³ sei³ jid³ man⁶ man⁶⁻²⁽¹⁾ ngon¹ pai⁴ méi⁶ qi⁴.",
            mandarin: "阿 Ann 因應預算和選定的吉期，先在酒店訂了十五桌酒席，然後又買了去日本沖繩的婚紗攝影套餐。原先以為落實了婚禮最要緊的項目之後，其他的細節可以從容安排。",
            audio: ""
          },
          {
            cantonese: "點知事與願違，煩惱接踵而來。",
            pinyin: "Dim² ji¹ xi⁶ yu⁵ yun⁶ wei⁴, fan⁴ nou⁵ jib³ zung² yi⁴ loi⁴.",
            mandarin: "想不到事與願違，煩惱接踵而來。",
            audio: ""
          },
          {
            cantonese: "最失預算嘅係，雙方家長所請嘅親朋戚友，人數遠超預期，酒席要加碼到廿五圍。",
            pinyin: "Zêu³ sed¹ yu⁶ xun³ gé³ hei⁶, sêng¹ fong¹ ga¹ zêng² so² céng² gé³ cen¹ peng⁴ qig¹ yeo⁵, yen⁴ sou³ yun⁵ qiu¹ yu⁶ kéi⁴, zeo² jig⁶ yiu³ ga¹ ma⁵ dou³ ya⁶ ng⁵ wei⁴.",
            mandarin: "最失預算的是，雙方家長所請的親朋戚友，人數遠超預期，酒席要增加到二十五桌。",
            audio: ""
          },
          {
            cantonese: "喺開支大增嘅壓力下，阿 Ann 日日同阿 Mike 嘈，整到佢成個人落晒形，失眠、頭痛、冇胃口，情緒跌落谷底。",
            pinyin: "Hei² hoi¹ ji¹ dai⁶ zeng¹ gé³ ngad³ lig⁶ ha⁶, A³ Ann yed⁶ yed⁶ tung⁴ A³ Mike ceo⁴, jing² dou³ kêu⁵ séng⁴ go³ yen⁴ log⁶ sai³ ying⁴, sed¹ min⁴, teo⁴ tung³, mou⁵ wei⁶ heo², qing⁴ sêu⁵ did³ log⁶ gug¹ dei².",
            mandarin: "在開支大增的壓力下，阿 Ann 天天跟阿 Mike 吵，使她消瘦了不少，失眠、頭疼、沒胃口，情緒下跌到最低點。",
            audio: ""
          },
          {
            cantonese: "好彩佢未婚夫好識 do，心平氣和噉同佢商量，剔除咗不必要嘅開銷，喺心理同生理上舒緩阿 Ann 長期積累嘅壓力，婚禮卒之順利舉行。",
            pinyin: "Hou² coi² kêu⁵ méi⁶ fen¹ fu¹ hou² xig¹ du¹, sem¹ ping⁴ héi³ wo⁴ gem² tung⁴ kêu⁵ sêng¹ lêng⁴, tig¹ cêu⁴ zo² bed¹ bid¹ yiu³ gé³ hoi¹ xiu¹, hei² sem¹ léi⁵ tung⁴ seng¹ léi⁵ sêng⁶ xu¹ wun⁴ A³ Ann cêng⁴ kéi⁴ jig¹ lêu⁶ gé³ ngad³ lig⁶, fen¹ lei⁵ zêd¹ ji¹ sên⁶ léi⁶ gêu² heng⁴.",
            mandarin: "幸虧她未婚夫十分體貼，心平氣和地跟她商量減免了不必要的開支，在心理和生理上舒緩阿 Ann 長期積累的壓力，結果婚禮順利舉行。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "阿",
          pinyin: "a³",
          pos: "前綴",
          senses: [
            {
              meaning: "用在單音姓氏前面，以增強親切感。注意變調。",
              examples: [{ cantonese: "阿梁同阿譚都係我嘅同事。", mandarin: "梁先生和譚先生都是我的同事。" }]
            }
          ],
          audio: ""
        },
        {
          word: "拉埋天窗",
          pinyin: "lai¹ mai⁴ tin¹ cêng¹",
          pos: "固化動詞",
          senses: [
            {
              meaning: "喻指結婚",
              examples: [{ cantonese: "佢哋兩個拍拖冇幾耐就拉埋天窗。", mandarin: "他們倆沒談多久就結了婚。" }]
            }
          ],
          audio: ""
        },
        {
          word: "圍枱",
          pinyin: "wei⁴ toi⁴⁻²",
          pos: "名詞",
          senses: [
            {
              meaning: "酒席，用於數詞後面",
              examples: [{ cantonese: "訂咗幾多圍枱？——三圍枱。", mandarin: "訂了多少席？——三席。" }]
            }
          ],
          audio: ""
        },
        {
          word: "緊要",
          pinyin: "gen² yiu³",
          pos: "形容詞",
          senses: [
            {
              meaning: "要緊。注意：語序不同。",
              examples: [
                { cantonese: "唔緊要。", mandarin: "不要緊。" },
                { cantonese: "我有件好緊要嘅事同你講。", mandarin: "我有一件十分要緊的事兒跟你說。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "加碼到",
          pinyin: "ga¹ ma⁵ dou³",
          pos: "動詞",
          senses: [
            {
              meaning: "增加到某個數額",
              examples: [{ cantonese: "一千蚊唔夠，加碼到千五啦。", mandarin: "一千塊錢不夠，增加到一千五吧。" }]
            }
          ],
          audio: ""
        },
        {
          word: "嘈",
          pinyin: "ceo⁴",
          pos: "動詞",
          senses: [
            {
              meaning: "吵架",
              examples: [
                { cantonese: "你同佢嘈冇用嘅。", mandarin: "你跟他吵沒用。" },
                { cantonese: "佢哋兩公婆成日嘈。", mandarin: "他們兩口子成天吵架。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "整到",
          pinyin: "jing² dou³",
          pos: "動詞",
          senses: [
            {
              meaning: "使得；引出補語成分",
              examples: [{ cantonese: "落雨冇帶遮，整到成身濕晒。", mandarin: "下雨沒帶傘，弄得全身濕透。" }]
            }
          ],
          audio: ""
        },
        {
          word: "跌落谷底",
          pinyin: "did³ log⁶ gug¹ dei²",
          pos: "動詞結構",
          senses: [
            {
              meaning: "下滑到很低的程度",
              examples: [{ cantonese: "一聽到冇佢份，情緒跌咗落谷底。", mandarin: "一聽到沒他的份兒，心情十分低落。" }]
            }
          ],
          audio: ""
        },
        {
          word: "好彩",
          pinyin: "hou² coi²",
          pos: "句首副詞",
          senses: [
            {
              meaning: "幸虧",
              examples: [
                { cantonese: "好彩個天冇落雨。", mandarin: "幸虧沒下雨。" },
                { cantonese: "好彩搶救及時，佢先執番條命仔。", mandarin: "幸虧搶救及時，他才保住了性命。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "識 do",
          pinyin: "xig¹ du¹",
          pos: "動詞",
          senses: [
            {
              meaning: "會依據情況行事，體貼人",
              examples: [
                { cantonese: "佢好識 do 㗎。", mandarin: "她很會體貼人。" },
                { cantonese: "佢都講到出口嘞，你識 do 啦。", mandarin: "他已當面提出來了，你就順他的意吧。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "卒之",
          pinyin: "zêd¹ ji¹",
          pos: "副詞",
          senses: [
            {
              meaning: "終於",
              examples: [{ cantonese: "我哋卒之搵到佢間屋。", mandarin: "我們終於找到他的房子。" }]
            }
          ],
          audio: ""
        },
        {
          word: "黑仔",
          pinyin: "heg¹ zei²",
          pos: "形容詞",
          senses: [
            {
              meaning: "喻指倒霉",
              examples: [{ cantonese: "我今日真黑仔，又遲到，又唔記得帶文件返公司。", mandarin: "我今天倒霉透了，又遲到，又忘帶文件回公司。" }]
            }
          ],
          audio: ""
        },
        {
          word: "大佬",
          pinyin: "dai⁶ lou²",
          pos: "感歎詞",
          senses: [
            {
              meaning: "表示不滿，不耐煩。男女共用。",
              examples: [
                { cantonese: "大佬呀！咁嘅數你都計錯！", mandarin: "喂，這麼簡單的數你也計算錯！" },
                { cantonese: "大佬呀！你快啲得唔得！", mandarin: "喂，你快點兒，行不行！" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "揦脷",
          pinyin: "la² léi⁶",
          pos: "形容詞",
          senses: [
            {
              meaning: "由於代價不菲而感到心疼",
              examples: [{ cantonese: "擺圍酒要成三萬銀，揦脷！", mandarin: "辦一桌酒席得三萬塊錢，真心疼！" }]
            }
          ],
          audio: ""
        },
        {
          word: "幾係嘢",
          pinyin: "géi² hei⁶ yé⁵",
          pos: "習用語",
          senses: [
            {
              meaning: "喻指花錢不少；也指吃力",
              examples: [{ cantonese: "拉隊去歐洲玩十日，幾係嘢㗎。", mandarin: "一幫人去歐洲玩兒十天，花費不少哪。" }]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "紅色炸彈",
          fullAudio: "audio/11-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "今個月真黑仔，一連收到三個紅色炸彈。",
              pinyin: "Gem¹ go³ yud⁶ zen¹ heg¹ zei², yed¹ lin⁴ seo¹ dou³⁻² sam¹ go³ hung⁴ xig¹ za³ dan⁶⁻².",
              mandarin: "這個月真倒楣，一連收到三個婚宴邀請。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "你命水好囉，我一個都冇。",
              pinyin: "Néi⁵ méng⁶ sêu² hou² lo¹, ngo⁵ yed¹ go³ dou¹ mou⁵.",
              mandarin: "你真幸運，我一個也沒有。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "喂，大佬，三個噃。兩叉嘢噉就冇咗。",
              pinyin: "Wei³, dai⁶ lou², sam¹ go³ bo³. Lêng⁵ ca¹ yé⁵ gem² zeo⁶ mou⁵ zo².",
              mandarin: "喂，老兄，三個呀。兩千塊錢說沒就沒有了呀。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "使唔使咁揦脷呀？",
              pinyin: "Sei² m⁴ sei² gem³ la² léi⁶ a³?",
              mandarin: "要那麼多錢嗎？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "唔係你估。今時唔同往日嘞，公價人情升呢嘞。一般酒樓都破五啦。",
              pinyin: "M⁴ hei⁶ néi⁵ gu². Gem¹ xi⁴ m⁴ tung⁴ wong⁵ yed⁶ leg³, gung¹ ga³ yen⁴ qing⁴ xing¹ lé¹ leg³. Yed¹ bun¹ zeo² leo⁴ dou¹ po³ ng⁵ la¹.",
              mandarin: "當然了。現在跟過去無法相提並論了，公價人情升級了。一般酒樓已經破五了。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "冇計啦，而家嘅婚禮消費冚唪唥計埋，分分鐘要成卅呀萬㗎。",
              pinyin: "Mou⁵ gei³⁻² la¹, yi⁴ ga¹ gé³ fen¹ lei⁵ xiu¹ fei³ hem⁶ bang⁶ lang⁶ gei³ mai⁴, fen¹ fen¹ zung¹ yiu³ séng⁴ sa¹ a⁶ man⁶ ga³.",
              mandarin: "沒法了，現在的婚禮消費統統計算進去，很可能要三十萬塊錢哩。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "噉又係，而家嘅新人九成九供緊樓㗎。",
              pinyin: "Gem² yeo⁶ hei⁶, yi⁴ ga¹ gé³ sen¹ yen⁴ geo² xing⁴ geo² gung¹ gen² leo⁴⁻² ga³.",
              mandarin: "那也是，現在的新人九成九正在供樓呢。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "慳得就慳之餘，都希望能夠回收些小。",
              pinyin: "Han¹ deg¹ zeo⁶ han¹ ji¹ yu⁴, dou¹ héi¹ mong⁶ neng⁴ geo³ wui⁴ seo¹ sé¹ xiu².",
              mandarin: "能省就省之餘，都希望能夠回收點什麼。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "即係點呀？",
              pinyin: "Jig¹ hei⁶ dim² a³?",
              mandarin: "這話怎麼說？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "嗱，婚宴酒席一般十五六萬個噃。人情呢，七成歸新人自己。你識計數㗎啦。",
              pinyin: "Na⁴, fen¹ yin³ zeo² jig⁶ yed¹ bun¹ seb⁶ ng⁵ lug⁶ man⁶ go³ bo³. Yen⁴ qing⁴ né¹, ced¹ xing⁴ guei¹ sen¹ yen⁴ ji⁶ géi². Néi⁵ xig¹ gei³ sou³ ga³ la¹.",
              mandarin: "喏，婚宴酒席一般十五六萬塊錢。人情呢，七成歸新人自己。你算算看。",
              audio: ""
            }
          ]
        },
        {
          title: "奉子成婚",
          fullAudio: "audio/11-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "呢個聖誕節同阿 May 去邊度玩呀？",
              pinyin: "Ni¹ go³ xing³ dan³ jid³ tung⁴ A³ May hêu³ bin¹ dou⁶ wan² a³?",
              mandarin: "這個聖誕節和阿 May 去哪兒玩兒呀？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "邊度都唔去，留喺屋企計數。",
              pinyin: "Bin¹ dou⁶ dou¹ m⁴ hêu³, leo⁴ hei² ngug¹ kéi² gei³ sou³.",
              mandarin: "哪兒也不去，留在家裏算賬。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "數銀紙？阿 May 同你數埋一份？",
              pinyin: "Sou² ngen⁴ ji²? A³ May tung⁴ néi⁵ sou² mai⁴ yed¹ fen⁶?",
              mandarin: "數鈔票？阿 May 跟你一塊數？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "梗係唔係啦。嗱，阿 May 有咗。",
              pinyin: "Geng² hei⁶ m⁴ hei⁶ la¹. Na⁴, A³ May yeo⁵ zo².",
              mandarin: "當然不是嘍。聽着，阿 May 懷孕了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "嘩，恭喜晒。下一步，奉子成婚啦。",
              pinyin: "Wa³, gung¹ héi² sai³. Ha⁶ yed¹ bou⁶, fung⁶ ji² xing⁴ fen¹ la¹.",
              mandarin: "哇，恭喜恭喜。下一步，該奉子成婚了吧。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "本來我哋都諗住出年五月結婚嘅，而家有咗 BB，噉就順水推舟嘞。",
              pinyin: "Bun² loi⁴ ngo⁵ déi⁶ dou¹ nem² ju⁶ cêd¹ nin⁴⁽²⁾ ng⁵ yud⁶ gid³ fen¹ gé³, yi⁴ ga¹ yeo⁵ zo² bi¹ bi¹, gem² zeo⁶ sên⁶ sêu² têu¹ zeo¹ leg³.",
              mandarin: "本來我們盤算着明年五月結婚的，現在有了小孩兒，那就順水推舟好了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "又結婚又生仔，都幾係嘢㗎。",
              pinyin: "Yeo⁶ gid³ fen¹ yeo⁶ sang¹ zei², dou¹ géi² hei⁶ yé⁵ ga³.",
              mandarin: "又結婚又生小孩兒，得不少錢哪。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "梗係啦。",
              pinyin: "Geng² hei⁶ la¹.",
              mandarin: "當然嘍。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "而家結婚，點都要預備一筆㗎。",
              pinyin: "Yi⁴ ga¹ gid³ fen¹, dim² dou¹ yiu³ yu⁶ béi⁶ yed¹ bed¹ ga³.",
              mandarin: "現在結婚，說什麼也得準備一筆錢哪。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "不過噉就了咗阿 May 個心願啦。",
              pinyin: "Bed¹ guo³ gem² zeo⁶ liu⁵ zo² A³ May go³ sem¹ yun⁶ la¹.",
              mandarin: "不過這就滿足了阿 May 的心願了。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "婚戀用語",
        intro: "",
        items: [
          {
            term: "有情飲水飽，冇情食飯饑",
            desc: "這是上世紀五六十年代粵語長片中「愛情至上」的金句，直譯為「有了愛情，喝水（不用吃飯）也可以飽肚子，沒了愛情，吃了飯還是餓肚子」。為了愛情，闊少爺於是可以娶貧家女，幸福大結局。"
          },
          {
            term: "掟煲",
            desc: "情人間提出分手。「掟」指扔掉（拋棄），而「煲」暗喻「共同生活」。常用的近義詞有「甩拖」（相對於「拍拖」）和「散咗」。另外，情人間分了手仍會保持某種親密的關係，那就是「掟煲唔掟蓋」。"
          },
          {
            term: "箍煲",
            desc: "試圖挽救瀕於破裂的感情關係。"
          },
          {
            term: "成個老襯，從此受困",
            desc: "按結婚進行曲的第一節旋律重新填詞，明示「你這個笨蛋，從此失去自由」。"
          },
          {
            term: "曬恩愛",
            desc: "夫妻之間恩恩愛愛的形象。"
          }
        ],
        outro: ""
      }
    },

    // ==================== 第 12 課：香港師奶要升呢（已完整填寫） ====================
    {
      id: 12,
      topic: "教育",
      title: "香港師奶要升呢",
      pinyinTitle: "Hêng¹ Gong² Xi¹ Nai⁵⁻¹ Yiu³ Xing¹ Lé¹",

      leadSentence: {
        cantonese: "三十年後今日嘅師奶就唔同囉。",
        mandarin: "三十年後的今天，師奶就不同了。"
      },

      // 1. 課文（14 句）
      text: {
        fullAudio: "audio/12-1.mp3",
        sentences: [
          {
            cantonese: "師奶係乜東東？省港澳嘅家庭主婦。",
            pinyin: "Xi¹ nai⁵⁻¹ hei⁶ med¹ dung¹ dung¹? Sang² Gong² Ngou³ gé³ ga¹ ting⁴ ju² fu⁵.",
            mandarin: "師奶是什麼？省港澳家庭主婦。",
            audio: ""
          },
          {
            cantonese: "就攞香港師奶嚟講，可分兩個唔同嘅層次。",
            pinyin: "Zeo⁶ lo² Hêng¹ Gong² xi¹ nai⁵⁻¹ lei⁴ gong², ho² fen¹ lêng⁵ go³ m⁴ tung⁴ gé³ ceng⁴ qi³.",
            mandarin: "就拿香港師奶來說，可分兩個不同的層次。",
            audio: ""
          },
          {
            cantonese: "相對深入民心嘅，就係「牛頭角順嫂」。",
            pinyin: "Sêng¹ dêu³ sem¹ yeb⁶ men⁴ sem¹ gé³, zeo⁶ hei⁶ “Ngeo⁴ Teo⁴ Gog³ Sên⁶ Sou²”.",
            mandarin: "相對深入民心的，就是「牛頭角順嫂」。",
            audio: ""
          },
          {
            cantonese: "佢係靠上世紀八十年代一齣電視劇而上位。",
            pinyin: "Kêu⁵ hei⁶ kao³ sêng⁶ sei³ géi² bad³ seb⁶ nin⁴ doi⁶ yed¹ cêd¹ din⁶ xi⁶ kég⁶ yi⁴ sêng⁶⁻² wei⁶⁻².",
            mandarin: "她是靠上世紀八十年代一齣電視劇而上位的。",
            audio: ""
          },
          {
            cantonese: "傳統嘅形象係：人到中年，小學未畢業，衣着唔入時。",
            pinyin: "Qun⁴ tung² gé³ ying⁴ zêng⁶ hei⁶: yen⁴ dou³ zung¹ nin⁴, xiu² hog⁶ méi⁶ bed¹ yib⁶, yi¹ zêg³ m⁴ yeb⁶ xi⁴.",
            mandarin: "傳統的形象是：人到中年，小學未畢業，穿着不入時。",
            audio: ""
          },
          {
            cantonese: "雖則心地善良，但係巴渣、無知。",
            pinyin: "Sêu¹ zeg¹ sem¹ déi⁶ xin⁶ lêng⁴, dan⁶ hei⁶ ba¹ za¹, mou⁴ ji¹.",
            mandarin: "雖然心地善良，可是潑辣、無知。",
            audio: ""
          },
          {
            cantonese: "強項係講價。",
            pinyin: "Kêng⁴ hong⁶ hei⁶ gong² ga³.",
            mandarin: "強項是討價還價。",
            audio: ""
          },
          {
            cantonese: "丈夫嫌佢水桶身材，仔女嫌佢囉嗦長氣。",
            pinyin: "Zêng⁶ fu¹ yim⁴ kêu⁵ sêu² tung² sen¹ coi⁴, zei² nêu⁵⁻² yim⁴ kêu⁵ lo¹ so¹ cêng⁴ héi³.",
            mandarin: "丈夫嫌她水桶身材，兒女嫌她愛叨嘮。",
            audio: ""
          },
          {
            cantonese: "直到而家，呢個形象不時仲會喺大眾傳媒出現。",
            pinyin: "Jig⁶ dou³ yi⁴ ga¹, ni¹ go³ ying⁴ zêng⁶ bed¹ xi⁴ zung⁶ wui⁵ hei² dai⁶ zung³ qun⁴ mui⁴ cêd¹ yin⁶.",
            mandarin: "直到現在，這個形象還不時出現在大眾媒體中。",
            audio: ""
          },
          {
            cantonese: "三十年後今日嘅師奶就唔同囉。",
            pinyin: "Sam¹ seb⁶ nin⁴ heo⁶ gem¹ yed⁶ gé³ xi¹ nai⁵⁻¹ zeo⁶ m⁴ tung⁴ lo¹.",
            mandarin: "三十年後的今天，師奶就不同了。",
            audio: ""
          },
          {
            cantonese: "中產、高學歷、無慾無求，但求有時間照顧仔女。",
            pinyin: "Zung¹ can², gou¹ hog⁶ lig⁶, mou⁴ yug⁶ mou⁴ keo⁴, dan⁶ keo⁴ yeo⁵ xi⁴ gan¹ jiu³ gu³ zei² nêu⁵⁻².",
            mandarin: "中產、高學歷、無慾無求，但求有時間照顧兒女。",
            audio: ""
          },
          {
            cantonese: "呢種師奶尤以仔女將會或正在就讀小學嘅媽咪為主。",
            pinyin: "Ni¹ zung² xi¹ nai⁵⁻¹ yeo⁴ yi⁵ zei² nêu⁵⁻² zêng¹ wui⁵ wag⁶ jing³ zoi⁶ zeo⁶ dug⁶ xiu² hog⁶ gé³ ma¹ mi⁴ wei⁴ ju².",
            mandarin: "這種師奶尤以兒女將會或正在就讀小學的媽咪為主。",
            audio: ""
          },
          {
            cantonese: "佢哋自認嘅任務就係唔好畀仔女輸喺起跑線上。",
            pinyin: "Kêu⁵ déi⁶ ji⁶ ying⁶ gé³ yem⁶ mou⁶ zeo⁶ hei⁶ m⁴ hou² béi² zei² nêu⁵⁻² xu¹ hei² héi² pao² xin³ sêng⁶.",
            mandarin: "她們自認的任務就是不讓兒女輸在起跑線上。",
            audio: ""
          },
          {
            cantonese: "噉，就要升呢，重新學習如何管教，如何引導，如何維護親子關係嘞。",
            pinyin: "Gem², zeo⁶ yiu³ xing¹ lé¹, cung⁴ sen¹ hog⁶ zab⁶ yu⁴ ho⁴ gun² gao³, yu⁴ ho⁴ yen⁵ dou⁶, yu⁴ ho⁴ wei⁴ wu⁶ cen¹ ji² guan¹ hei⁶ leg³.",
            mandarin: "那麼，就要自我提高，重新學習如何管教，如何引導，如何維護親子關係了。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "乜東東",
          pinyin: "med¹ dung¹ dung¹",
          pos: "名詞",
          senses: [
            {
              meaning: "謔稱，泛指東西",
              examples: [{ cantonese: "你睇緊啲係乜東東？", mandarin: "你在看什麼玩意兒？" }]
            }
          ],
          audio: ""
        },
        {
          word: "上位",
          pinyin: "sêng⁶⁻² wei⁶⁻²",
          pos: "動詞",
          senses: [
            {
              meaning: "躥紅，具知名度",
              examples: [{ cantonese: "佢係靠呢首歌上位。", mandarin: "她是憑着這首歌躥紅的。" }]
            }
          ],
          audio: ""
        },
        {
          word: "蝦",
          pinyin: "ha¹",
          pos: "動詞",
          senses: [
            {
              meaning: "欺負",
              examples: [{ cantonese: "唔准蝦你細妹。", mandarin: "不許欺負你妹妹。" }]
            }
          ],
          audio: ""
        },
        {
          word: "巴渣",
          pinyin: "ba¹ za¹",
          pos: "形容詞",
          senses: [
            {
              meaning: "尖刻潑辣，說話不饒人",
              examples: [{ cantonese: "嗰幾個女人旁若無人，巴渣到死。", mandarin: "那幾個女的旁若無人，說話十分尖刻。" }]
            }
          ],
          audio: ""
        },
        {
          word: "講價",
          pinyin: "gong² ga³",
          pos: "動詞",
          senses: [
            {
              meaning: "砍價；商家甩賣則用「劈價」",
              examples: [{ cantonese: "我真服咗佢，噉講價都有。", mandarin: "我真佩服他，砍價真狠。" }]
            }
          ],
          audio: ""
        },
        {
          word: "水桶身材",
          pinyin: "sêu² tung² sen¹ coi⁴",
          pos: "複合名詞",
          senses: [
            {
              meaning: "謔指女性，無線條美、粗矮身材",
              examples: [{ cantonese: "佢噉嘅身材，直情係水桶身材。", mandarin: "她這樣的身材，毫無線條可言，活像一隻水桶。" }]
            }
          ],
          audio: ""
        },
        {
          word: "仔女",
          pinyin: "zei² nêu⁵⁻²",
          pos: "集體名詞",
          senses: [
            {
              meaning: "家庭裏的兒女",
              examples: [{ cantonese: "佢啲仔女大嘞，出晒身嘞。", mandarin: "她的兒女都長大了，工作了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "長氣",
          pinyin: "cêng⁴ héi³",
          pos: "形容詞",
          senses: [
            {
              meaning: "形容人沒完沒了地叨嘮",
              examples: [{ cantonese: "佢長氣到死，一件事講四五次。", mandarin: "她真會叨嘮，一件事情能說上四五遍。" }]
            }
          ],
          audio: ""
        },
        {
          word: "升呢",
          pinyin: "xing¹ lé¹",
          pos: "動詞",
          senses: [
            {
              meaning: "提升（水平、等級，等）；「呢」源自英文 level",
              examples: [{ cantonese: "你哋唔及時升呢就 out 啦。", mandarin: "你們不及時自我提升就落後了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "Keep 住",
          pinyin: "Keep ju⁶",
          pos: "動詞",
          senses: [
            {
              meaning: "保持某種狀態",
              examples: [{ cantonese: "你 keep 住噉嘅速度，半粒鐘會到。", mandarin: "你保持這樣的速度，半小時就到。" }]
            }
          ],
          audio: ""
        },
        {
          word: "睇衰",
          pinyin: "tei² sêu¹",
          pos: "動詞",
          senses: [
            {
              meaning: "看扁",
              examples: [{ cantonese: "人哋有人哋嘅長處，唔好成日睇衰人哋。", mandarin: "別人有別人的長處，別整天把人家看扁了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "夾硬",
          pinyin: "gab³ ngang⁶⁻²",
          pos: "副詞",
          senses: [
            {
              meaning: "做事不考慮後果",
              examples: [
                { cantonese: "千祈唔好夾硬嚟。", mandarin: "你千萬不要胡來。" },
                { cantonese: "佢夾硬逼咗上巴士。", mandarin: "他楞擠上了公共汽車。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "乜……物",
          pinyin: "med¹ …… med⁶",
          pos: "謂詞性並列格式",
          senses: [
            {
              meaning: "表示泛指，含厭惡感",
              examples: [{ cantonese: "佢個女揀飲擇食，成日嫌乜嫌物。", mandarin: "他女兒偏食，整天嫌這不好，嫌那不好的。" }]
            }
          ],
          audio: ""
        },
        {
          word: "都有之",
          pinyin: "dou¹ yeo⁵ ji¹",
          pos: "謂詞性結構",
          senses: [
            {
              meaning: "某種負面情況可能出現；含警告義",
              examples: [
                { cantonese: "成日遲到，老闆炒你都有之。", mandarin: "老是遲到，老闆沒準會把你辭退。" },
                { cantonese: "借錢唔還，人哋告你都有之。", mandarin: "借錢不還，人家沒準會告你。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "冇符",
          pinyin: "mou⁵ fu⁴",
          pos: "動詞",
          senses: [
            {
              meaning: "感到無可奈何，沒有辦法應對",
              examples: [
                { cantonese: "佢哋毀約，你都冇符。", mandarin: "他們毀約，你也沒轍。" },
                { cantonese: "對住呢班唔聽教嘅學生，我真係冇晒符。", mandarin: "對着這班調皮學生，我真的一點兒辦法也沒有。" }
              ]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "「怪獸家長」（之一）",
          fullAudio: "audio/12-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "喂，早晨。急急腳噉去邊度呀？",
              pinyin: "Wei³, zou² sen⁴. Geb¹ geb¹ gêg³ gem² hêu³ bin¹ dou⁶ a³?",
              mandarin: "喂，早安。匆匆忙忙往哪兒去？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "哦，去對面嗰間補習社，同個仔報名週末補習英文。",
              pinyin: "O⁵, hêu³ dêu³ min⁶ go² gan¹ bou² zab⁶ sé⁵, tung⁴ go³ zei² bou³ méng⁴⁻² zeo¹ mud⁶ bou² zab⁶ ying¹ men⁴⁻².",
              mandarin: "哦，上對面那家補習社，跟我兒子報名週末補習英語。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "你同我講過，你個仔英文唔錯個噃，次次測驗差唔多都攞到一百分個噃。",
              pinyin: "Néi⁵ tung⁴ ngo⁵ gong² guo³, néi⁵ go³ zei² ying¹ men⁴⁻² m⁴ co³ go³ bo³, qi³ qi³ ceg¹ yim⁶ ca¹ m⁴ do¹ dou¹ lo² dou³⁻² yed¹ bag³ fen¹ go³ bo³.",
              mandarin: "你跟我說過，你兒子英語挺不錯的，每次測驗差不多都拿到一百分的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "係就係，但係我唔想佢輸喺起跑線度，想佢 keep 住次次都要攞佢一百分。",
              pinyin: "Hei⁶ zeo⁶ hei⁶, dan⁶ hei⁶ ngo⁵ m⁴ sêng² kêu⁵ xu¹ hei² héi² pao² xin³ dou⁶, sêng² kêu⁵ keep ju⁶ qi³ qi³ dou¹ yiu³ lo² kêu⁵ yed¹ bag³ fen¹.",
              mandarin: "對，沒錯。但是我不想他輸在起跑線上，要他每次測驗都繼續拿他個一百分。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "週末喎，都唔畀個仔唞吓，玩吓，做吓佢自己中意做嘅嘢咩？",
              pinyin: "Zeo¹ mud⁶ wo³, dou¹ m⁴ béi² go³ zei² teo² ha⁵, wan² ha⁵, zou⁶ ha⁵ kêu⁵ ji⁶ géi² zung¹ yi³ zou⁶ gé³ yé⁵ mé¹?",
              mandarin: "週末嘛，幹嗎不讓你兒子休息休息，玩兒玩兒，做一些他喜歡做的事情呢？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "嗨，你有所不知㗎嘞。佢哋班九成幾嘅同學仔都有補習，佢唔去，會畀人睇衰㗎。",
              pinyin: "Hai⁴, néi⁵ yeo⁵ so² bed¹ ji¹ ga³ leg³. Kêu⁵ déi⁶ ban¹ geo² xing⁴ géi² gé³ tung⁴ hog⁶ zei² dou¹ yeo⁵ bou² zab⁶, kêu⁵ m⁴ hêu³, wui⁵ béi² yen⁴ tei² sêu¹ ga³.",
              mandarin: "唉，你不太了解情況。他們班九成多的同學都報名補習，他不去，會讓人看不起的。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "你唔能夠唔顧自己個仔嘅性格同興趣，夾硬叫佢學乜學物嘅喎。",
              pinyin: "Néi⁵ m⁴ neng⁴ geo³ m⁴ gu³ ji⁶ géi² go³ zei² gé³ xing³ gag³ tung⁴ hing³ cêu³, gab³ ngang⁶⁻² giu³ kêu⁵ hog⁶ med¹ hog⁶ med⁶ gé³ wo³.",
              mandarin: "你可不能不顧自己兒子的性格和興趣，楞要他學這學那的呀。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "冇計㗎。你唔畀佢補習，佢第時攞唔到一百分，賴你都有之。",
              pinyin: "Mou⁵ gei³⁻² ga³. Néi⁵ m⁴ béi² kêu⁵ bou² zab⁶, kêu⁵ dei⁶ xi⁴ lo² m⁴ dou³⁻² yed¹ bag³ fen¹, lai⁶ néi⁵ dou¹ yeo⁵ ji¹.",
              mandarin: "沒法子。你不讓他補習，他哪天拿不到一百分，準埋怨你。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "喂，噉叫咩教育呀？",
              pinyin: "Wei³, gem² giu³ mé¹ gao³ yug⁶ a³?",
              mandarin: "喂，這是什麼教育呀？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "「怪獸家長」都係做定㗎嘞。",
              pinyin: "“Guai³ seo³ ga¹ zêng²” dou¹ hei⁶ zou⁶ ding⁶ ga³ leg³.",
              mandarin: "「怪獸家長」真沒法不做。",
              audio: ""
            }
          ]
        },
        {
          title: "「怪獸家長」（之二）",
          fullAudio: "audio/12-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "我個女喺中學教書，琴晚返到屋企話畀學生家長喺學校鬧。",
              pinyin: "Ngo⁵ go³ nêu⁵⁻² hei² zung¹ hog⁶ gao³ xu¹, kem⁴ man⁵ fan¹ dou³ ngug¹ kéi² wa⁶ béi² hog⁶ sang¹ ga¹ zêng² hei² hog⁶ hao⁶ nao⁶.",
              mandarin: "我女兒在中學教書，昨晚回到家裏說讓學生家長在學校裏罵。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "吓？噉都有嘅？件事點解會噉㗎？",
              pinyin: "Ha²? Gem² dou¹ yeo⁵ gé²? Gin⁶ xi⁶ dim² gai² wui⁵ gem² ga³?",
              mandarin: "喲，竟然有這樣的事情？事情怎樣發生的？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "我個女話，個學生成個禮拜都唔交功課，咪罰佢留堂補做功課囉。",
              pinyin: "Ngo⁵ go³ nêu⁵⁻² wa⁶, go³ hog⁶ sang¹ séng⁴ go³ lei⁵ bai³ dou¹ m⁴ gao¹ gung¹ fo³, mei⁶ fed⁶ kêu⁵ leo⁴ tong⁴ bou² zou⁶ gung¹ fo³ lo¹.",
              mandarin: "我女兒說，那學生整個星期都沒交作業，那還不罰他課後留校補寫作業呀。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "抵罰呃。嗰個學生家長嘈啲乜嘢呀？",
              pinyin: "Dei² fed⁶ eg¹. Go² go³ hog⁶ sang¹ ga¹ zêng² ceo⁴ di¹ med¹ yé⁵ a³?",
              mandarin: "該罰嘛。那學生家長埋怨些什麼哪？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "佢都講唔出啲乜，一味話絕不容忍老師蝦細路。",
              pinyin: "Kêu⁵ dou¹ gong² m⁴ cêd¹ di¹ med¹, yed¹ méi⁶ wa⁶ jud⁶ bed¹ yung⁴ yen² lou⁵ xi¹ ha¹ sei³ lou⁶.",
              mandarin: "她也說不出什麼來，一個勁兒說絕不容忍老師欺負小孩兒。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "嗱，而家學校一個唔好嘅傾向係學生曳，家長惡，老師冇晒符。",
              pinyin: "Na⁴, yi⁴ ga¹ hog⁶ hao⁶ yed¹ go³ m⁴ hou² gé³ king¹ hêng³ hei⁶ hog⁶ sang¹ yei⁵, ga¹ zêng² ngog³, lou⁵ xi¹ mou⁵ sai³ fu⁴.",
              mandarin: "喏，現在學校一個不好的傾向是學生調皮，家長不講理，老師難以應付。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "弊就弊喺有啲家長一方面放任自己仔女唔學好，另一方面隨意挑剔老師、學校。",
              pinyin: "Bei⁶ zeo⁶ bei⁶ hei² yeo⁵ di¹ ga¹ zêng² yed¹ fong¹ min⁶ fong³ yem⁶ ji⁶ géi² zei² nêu⁵⁻² m⁴ hog⁶ hou², ling⁶ yed¹ fong¹ min⁶ cêu⁴ yi³ tiu¹ tig¹ lou⁵ xi¹, hog⁶ hao⁶.",
              mandarin: "遺憾的是有些家長一方面放任自己子女不好好學，另一方面隨意挑剔老師、學校。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "直情係唔負責任，亦算係怪獸家長嘅一種。",
              pinyin: "Jig⁶ qing⁴ hei⁶ m⁴ fu⁶ zag³ yem⁶, yig⁶ xun³ hei⁶ guai³ seo³ ga¹ zêng² gé³ yed¹ zung².",
              mandarin: "當然是不負責任，也算是怪獸家長的一種。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "老師教書改卷壓力唔少，遇到噉嘅怪獸家長壓力尤其大，何以保證教學質量呢？",
              pinyin: "Lou⁵ xi¹ gao³ xu¹ goi² gün² ngad³ lig⁶ m⁴ xiu², yu⁶ dou³⁻² gem² gé³ guai³ seo³ ga¹ zêng² ngad³ lig⁶ yeo⁴ kéi⁴ dai⁶, ho⁴ yi⁵ bou² jing³ gao³ hog⁶ zed¹ lêng⁶ né¹?",
              mandarin: "老師教書改卷壓力不小，遇上這樣的怪獸家長壓力尤其大，怎樣才能保證教學質量呢？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "唯有開多啲家長會，加強互相溝通㗎咋。",
              pinyin: "Wei⁴ yeo⁵ hoi¹ do¹ di¹ ga¹ zêng² wui⁶⁻², ga¹ kêng⁴ wu⁶ sêng¹ keo¹ tung¹ ga³ za³.",
              mandarin: "只能開多點兒家長會，希望加強互相溝通。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "新潮英語借詞",
        intro: "香港的英語借詞構成方式五花八門，非常豐富。",
        items: [
          {
            term: "茶煲",
            tag: "trouble",
            desc: "一部分凸顯漢化，既有漢化音譯的形式，如：「茶煲」（trouble），指麻煩極了，借代指女人。",
            example: "例：煩少我一陣得唔得，你個人真係茶煲。"
          },
          {
            term: "杯茶",
            tag: "cup of tea",
            desc: "又有漢化意譯的形式，如「（某人）杯茶」（cup of tea），指興趣所在。",
            example: "例：移民美國唔係我杯茶。"
          },
          {
            term: "like",
            tag: "直接借用",
            desc: "另一部分，直接借過來用，如「like」，充當動詞，用法完全漢化（like 切分成兩個明顯的音節）；或當名詞用（即贊成）。",
            example: "例：我唔 li-ke 呀（即喜歡）。\n例：調查結果，一百人有六十三個 like（即贊成）。"
          }
        ],
        outro: ""
      }
    },

    // ==================== 第 13 課：此両不同彼両（已完整填寫） ====================
    {
      id: 13,
      topic: "差異",
      title: "此両不同彼両",
      pinyinTitle: "Qi² Lêng² Bed¹ Tung⁴ Béi² Lêng²",

      leadSentence: {
        cantonese: "香港同內地嘅「両」有些小差別。",
        mandarin: "香港和內地的「両」確實是有點兒差別。"
      },

      // 1. 課文（12 句）
      text: {
        fullAudio: "audio/13-1.mp3",
        sentences: [
          {
            cantonese: "深圳嘅姑媽落嚟香港準備買啲海味同金飾返去送畀未來新抱。",
            pinyin: "Sem¹ Zen³ gé³ gu¹ ma¹ log⁶ lei⁴ Hêng¹ Gong² zên² béi⁶ mai⁵ di¹ hoi² méi⁶⁻² tung⁴ gem¹ xig¹ fan¹ hêu³ sung³ béi² méi⁶ loi⁴ sen¹ pou⁵.",
            mandarin: "深圳的姑媽到香港去準備買點兒海味和飾金回去送給未來的媳婦。",
            audio: ""
          },
          {
            cantonese: "找數嗰陣覺得海味嘅「両」同金飾嘅「両」有啲唔同，查證之下，發現香港同內地嘅「両」的而且確有些小差別。",
            pinyin: "Zao² sou³ go² zen⁶⁻² gog³ deg¹ hoi² méi⁶⁻² gé³ “lêng²” tung⁴ gem¹ xig¹ gé³ “lêng²” yeo⁵ di¹ m⁴ tung⁴, ca⁴ jing³ ji¹ ha⁶, fad³ yin⁶ Hêng¹ Gong² tung⁴ noi⁶ déi⁶ gé³ “lêng²” dig¹ yi⁴ cé² kog³ yeo⁵ sé¹ xiu² ca¹ bid⁶.",
            mandarin: "付款的時候覺得海味的「両」和飾金的「両」有點兒不同。查證之下，發現香港和內地的「両」確實是有點兒差別。",
            audio: ""
          },
          {
            cantonese: "內地 1 斤 10 両（500 克），1 両就係 50 克。",
            pinyin: "Noi⁶ déi⁶ yed¹ gen¹ seb⁶ lêng² (ng⁵ bag³ hag¹), yed¹ lêng² zeo⁶ hei⁶ ng⁵ seb⁶ hag¹.",
            mandarin: "內地 1 斤 10 両（500 克），1 両就是 50 克。",
            audio: ""
          },
          {
            cantonese: "香港 1 斤 16 両（604.8 克），1 両即 37.8 克。",
            pinyin: "Hêng¹ Gong² yed¹ gen¹ seb⁶ lug⁶ lêng² (lug⁶ bag³ ling⁴ séi³ dim² bad³ hag¹), yed¹ lêng² jig¹ sam¹ seb⁶ ced¹ dim² bad³ hag¹.",
            mandarin: "香港 1 斤 16 両（604.8 克），1 両即 37.8 克。",
            audio: ""
          },
          {
            cantonese: "但係呢個數字淨係適用於海味。",
            pinyin: "Dan⁶ hei⁶ ni¹ go³ sou³ ji⁶ jing⁶ hei⁶ xig¹ yung⁶ yu¹ hoi² méi⁶⁻².",
            mandarin: "可是這個數字只適用於海味。",
            audio: ""
          },
          {
            cantonese: "金飾就唔同嘞，得 37.4 克。",
            pinyin: "Gem¹ xig¹ zeo⁶ m⁴ tung⁴ leg³, deg¹ sam¹ seb⁶ ced¹ dim² séi³ hag¹.",
            mandarin: "飾金就不同，只有 37.4 克。",
            audio: ""
          },
          {
            cantonese: "呢啲法定數字，唔同舖頭執行起上嚟會有唔同，但係冇得拗。",
            pinyin: "Ni¹ di¹ fad³ ding⁶ sou³ ji⁶, m⁴ tung⁴ pou³ teo⁴⁻² zeb¹ heng⁴ héi² sêng⁵ lei⁴ wui⁵ yeo⁵ m⁴ tung⁴, dan⁶ hei⁶ mou⁵ deg¹ ngao³.",
            mandarin: "這些法定數字，不同的店舖執行起來還會不同。但是，這可不容爭議。",
            audio: ""
          },
          {
            cantonese: "除咗両，仲有呎。",
            pinyin: "Cêu⁴ zo² lêng², zung⁶ yeo⁵ cég³.",
            mandarin: "除了両，還有呎。",
            audio: ""
          },
          {
            cantonese: "香港成日講千呎豪宅，究竟折算成平方米，又有幾多呢？",
            pinyin: "Hêng¹ Gong² séng⁴ yed⁶ gong² qin¹ cég³ hou⁴ zag⁶⁻², geo³ ging² jid³ xun³ xing⁴ ping⁴ fong¹ mei⁵, yeo⁶ yeo⁵ géi² do¹ né¹?",
            mandarin: "香港整天講千呎豪宅，折算成平方米，究竟是多少？",
            audio: ""
          },
          {
            cantonese: "原來，1 平方呎約莫等於 0.0929 平方米。",
            pinyin: "Yun⁴ loi⁴, yed¹ ping⁴ fong¹ cég³ yêg³ mog⁶⁻² deng² yu¹ ling⁴ dim² ling⁴ geo² yi⁶ geo² ping⁴ fong¹ mei⁵.",
            mandarin: "原來，1 平方呎大概等於 0.0929 平方米。",
            audio: ""
          },
          {
            cantonese: "千呎豪宅其實就係 92.9 平方米。",
            pinyin: "Qin¹ cég³ hou⁴ zag⁶⁻² kéi⁴ sed⁶ zeo⁶ hei⁶ geo² seb⁶ yi⁶ dim² geo² ping⁴ fong¹ mei⁵.",
            mandarin: "千呎豪宅其實就是 92.9 平方米。",
            audio: ""
          },
          {
            cantonese: "行行吓街，見到啲提子咁靚，買啲嚟食吖，不過記住，香港人興用磅，1 磅唔夠 1 斤，得 0.454 公斤㗎咋。",
            pinyin: "Hang⁴ hang⁴ ha⁵ gai¹, gin³ dou³⁻² di¹ tei⁴ ji² gem³ léng³, mai⁵ di¹ lei⁴ xig⁶ a¹, bed¹ guo³ géi³ ju⁶, Hêng¹ Gong² yen⁴ hing¹ yung⁶ bong⁶, yed¹ bong⁶ m⁴ geo³ yed¹ gen¹, deg¹ ling⁴ dim² séi³ ng⁵ séi³ gung¹ gen¹ ga³ za³.",
            mandarin: "逛街的時候，眼看葡萄那麼誘人，買點兒嚐嚐吧。不過記住，香港人流行用磅，1 磅不到 1 斤，只有 0.454 公斤罷了。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "新抱",
          pinyin: "sen¹ pou⁵",
          pos: "名詞",
          senses: [
            {
              meaning: "兒媳",
              examples: [{ cantonese: "佢好中意佢未來新抱。", mandarin: "她很喜歡她未來的兒媳。" }]
            }
          ],
          audio: ""
        },
        {
          word: "找數",
          pinyin: "zao² sou³",
          pos: "動詞",
          senses: [
            {
              meaning: "結賬付款",
              examples: [{ cantonese: "呢餐輪到我找數，大家唔好爭。", mandarin: "這頓輪到我結賬，請大家不要搶着來。" }]
            }
          ],
          audio: ""
        },
        {
          word: "落",
          pinyin: "log⁶",
          pos: "動詞",
          senses: [
            {
              meaning: "下（地名）；注意香港人方向感的表達方式",
              examples: [
                { cantonese: "你聽日上北京，幾時返番落香港？", mandarin: "你明天上北京，什麼時候回香港？（南北向）" },
                { cantonese: "由銅鑼灣落灣仔，行路都得啦。", mandarin: "從銅鑼灣到灣仔，走路也可以。（東西向）" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "的而且確",
          pinyin: "dig¹ yi⁴ cé² kog³",
          pos: "副詞",
          senses: [
            {
              meaning: "的的確確",
              examples: [{ cantonese: "呢啲的而且確係佢寫嘅字。", mandarin: "這的的確確是他寫的字。" }]
            }
          ],
          audio: ""
        },
        {
          word: "冇得拗",
          pinyin: "mou⁵ deg¹ ngao³",
          pos: "動詞",
          senses: [
            {
              meaning: "不容爭辯",
              examples: [{ cantonese: "呢啲係行內規矩，冇得拗。", mandarin: "這是行內規矩，不容爭辯。" }]
            }
          ],
          audio: ""
        },
        {
          word: "（行行）吓",
          pinyin: "(hang⁴ hang⁴) ha⁵",
          pos: "助詞",
          senses: [
            {
              meaning: "用在單音節的重疊動詞之後，表示隨時發生的情況",
              examples: [
                { cantonese: "瞓瞓吓，突然電話響。", mandarin: "正在睡的時候，突然電話鈴響。" },
                { cantonese: "做做吓，突然覺得噉做唔多妥。", mandarin: "正幹着，突然發覺這樣做不對路。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "提子",
          pinyin: "tei⁴ ji²",
          pos: "名詞",
          senses: [
            {
              meaning: "葡萄（果實）",
              examples: [{ cantonese: "新疆提子爽兼夾甜。", mandarin: "新疆葡萄又爽又甜。" }]
            }
          ],
          audio: ""
        },
        {
          word: "嗰陣",
          pinyin: "go² zen⁶⁻²",
          pos: "名詞",
          senses: [
            {
              meaning: "（那）時候",
              examples: [
                { cantonese: "嗰陣你都未夠廿歲。", mandarin: "那時候你還沒二十歲。" },
                { cantonese: "我喺呢度返工嗰陣佢啱畢業。", mandarin: "我在這兒上班的時候他剛畢業。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "醒定",
          pinyin: "xing² ding⁶",
          pos: "形容詞",
          senses: [
            {
              meaning: "集中精神留意周遭情況",
              examples: [{ cantonese: "過關嗰陣醒定啲，睇實行李。", mandarin: "過海關的時候，留意點兒，看好行李。" }]
            }
          ],
          audio: ""
        },
        {
          word: "慳得就慳",
          pinyin: "han¹ deg¹ zeo⁶ han¹",
          pos: "謂詞結構",
          senses: [
            {
              meaning: "能省就省（開支）",
              examples: [{ cantonese: "單點貴，不如嚟個大拼盤，平好多。慳得就慳吖嘛。", mandarin: "單叫貴，不如來個大拼盤，便宜很多。能省就省唄。" }]
            }
          ],
          audio: ""
        },
        {
          word: "領嘢",
          pinyin: "léng⁵ yé⁵",
          pos: "動詞",
          senses: [
            {
              meaning: "上當受騙",
              examples: [{ cantonese: "俗語話：便宜莫貪。唔係，分分鐘領嘢。", mandarin: "俗話說：便宜莫貪。否則，隨時招損失。" }]
            }
          ],
          audio: ""
        },
        {
          word: "三（九）唔識七",
          pinyin: "sam¹ (geo²) m⁴ xig¹ ced¹",
          pos: "形容詞",
          senses: [
            {
              meaning: "素不相識",
              examples: [{ cantonese: "我同佢三（九）唔識七。", mandarin: "我跟他素不相識。" }]
            }
          ],
          audio: ""
        },
        {
          word: "監",
          pinyin: "gam³",
          pos: "動詞",
          senses: [
            {
              meaning: "強迫（做）",
              examples: [{ cantonese: "細佬哥唔想學，咪監佢學。", mandarin: "小孩兒不想學，別強迫他學。" }]
            }
          ],
          audio: ""
        },
        {
          word: "味",
          pinyin: "méi⁶⁻²",
          pos: "量詞",
          senses: [
            {
              meaning: "用於菜餚",
              examples: [{ cantonese: "嗰晚喺佢屋企，佢整咗好幾味餸我哋食。", mandarin: "那天晚上在她家裏，她弄了好幾個菜給我們吃。" }]
            }
          ],
          audio: ""
        },
        {
          word: "（冇嘢講）搵嚟講",
          pinyin: "(mou⁵ yé⁵ gong²) wen² lei⁴ gong²",
          pos: "謂詞結構",
          senses: [
            {
              meaning: "多餘（含厭煩感）",
              examples: [
                { cantonese: "嗱，呢啲叫做冇嘢講搵嚟講。", mandarin: "喏，這就叫沒話找話說。" },
                { cantonese: "你都係搵嚟講㗎啫，邊個信呀？", mandarin: "你這隨便說說而已，沒人信。" }
              ]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "此團友不同彼團友",
          fullAudio: "audio/13-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "我濟南親戚一家人想報團落嚟香港玩吓，但係覺得市場好亂，唔知報乜團好。",
              pinyin: "Ngo⁵ Zei³ Nam⁴ cen¹ qig¹ yed¹ ga¹ yen⁴ sêng² bou³ tün⁴ log⁶ lei⁴ Hêng¹ Gong² wan² ha⁵, dan⁶ hei⁶ gog³ deg¹ xi⁵ cêng⁴ hou² lün⁶, m⁴ ji¹ bou³ med¹ tün⁴ hou².",
              mandarin: "我濟南親戚一家人想參團到香港來玩兒玩兒，但是感覺到市場挺亂，不知道報什麼團好。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "叫佢哋醒定啲，千祈唔好貪平報啲低價團。",
              pinyin: "Giu³ kêu⁵ déi⁶ xing² ding⁶ di¹, qin¹ kéi⁴ m⁴ hou² tam¹ péng⁴ bou³ di¹ dei¹ ga³ tün⁴.",
              mandarin: "吩咐他們注意，別貪便宜報那些低價團。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "佢哋落嚟一次唔容易，四五個人喎，梗係想慳得就慳㗎啦。",
              pinyin: "Kêu⁵ déi⁶ log⁶ lei⁴ yed¹ qi³ m⁴ yung⁴ yi⁶, séi³ ng⁵ go³ yen⁴ wo³, geng² hei⁶ sêng² han¹ deg¹ zeo⁶ han¹ ga³ la¹.",
              mandarin: "他們來一趟不容易，四五個人哪，當然想能省點兒就省點兒。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "問題係，嗰啲噉嘅低價團實際上係強逼購物團，千祈唔好領嘢呀。",
              pinyin: "Men⁶ tei⁴ hei⁶, go² di¹ gem² gé³ dei¹ ga³ tün⁴ sed⁶ zei³ sêng⁶ hei⁶ kêng⁵ big¹ keo³ med⁶ tün⁴, qin¹ kéi⁴ m⁴ hou² léng⁵ yé⁵ a³.",
              mandarin: "問題是，那些這樣的低價團實際上是強迫購物團，可千萬別上當。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "你咪嚇人噃。",
              pinyin: "Néi⁵ mei⁵ hag³ yen⁴ bo³.",
              mandarin: "你別嚇唬人。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "冇嚇你呃，提醒你要報就報正規嘅團之嘛。",
              pinyin: "Mou⁵ hag³ néi⁵ eg¹, tei⁴ xing² néi⁵ yiu³ bou³ zeo⁶ bou³ jing³ kuei¹ gé³ tün⁴ ji¹ ma³.",
              mandarin: "沒有嚇唬你的意思，只是提醒你要報就報正規的團而已。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "多謝提醒，不過你講「強逼購物」，似乎誇張啲喎。我就唔買，你點強逼我先？",
              pinyin: "Do¹ zé⁶ tei⁴ xing², bed¹ guo³ néi⁵ gong² “kêng⁵ big¹ keo³ med⁶”, qi⁵ fu⁴ kua¹ zêng¹ di¹ wo³. Ngo⁵ zeo⁶ m⁴ mai⁵, néi⁵ dim² kêng⁵ big¹ ngo⁵ xin¹?",
              mandarin: "謝謝提醒，不過你說「強迫購物」，似乎有點兒誇張了吧？我就不買，你怎麼強迫我呀？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "話唔係噉講嘅。你唔買，自然有「影子團友」用各種手段監你買，佢哋旨在劏客之嘛。",
              pinyin: "Wa⁶ m⁴ hei⁶ gem² gong² gé³. Néi⁵ m⁴ mai⁵, ji⁶ yin⁴ yeo⁵ “ying² ji² tün⁴ yeo⁵” yung⁶ gog³ zung² seo² dün⁶ gam³ néi⁵ mai⁵, kêu⁵ déi⁶ ji² zoi⁶ tong¹ hag³ ji¹ ma³.",
              mandarin: "話不是這樣說的。你不買，自然會有「影子團友」用各種手段逼你買，他們就是要宰客。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "咁多團友，你知邊個係「影子團友」先？",
              pinyin: "Gem³ do¹ tün⁴ yeo⁵, néi⁵ ji¹ bin¹ go³ hei⁶ “ying² ji² tün⁴ yeo⁵” xin¹?",
              mandarin: "那麼些團友，你怎麼知道誰是「影子團友」呢？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "嗱，你就要注意嘞，三九唔識七嘅人行埋嚟爆粗威脅，然後唔畀走，搞到你冇晒安全感，就係嘞。",
              pinyin: "Na⁴, néi⁵ zeo⁶ yiu³ ju³ yi³ leg³, sam¹ geo² m⁴ xig¹ ced¹ gé³ yen⁴ hang⁴ mai⁴ lei⁴ bao³ cou¹ wei¹ hib³, yin⁴ heo⁶ m⁴ béi² zeo², gao² dou³ néi⁵ mou⁵ sai³ ngon¹ qun⁴ gem², zeo⁶ hei⁶ leg³.",
              mandarin: "喏，你得注意了，毫不相識的人走過來爆粗威脅，然後不讓走，使你完全沒有安全感，就是了。",
              audio: ""
            }
          ]
        },
        {
          title: "百搭文化",
          fullAudio: "audio/13-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "又搬出嚟討論嘞：「香港係唔係文化沙漠」，一啲意思都冇。",
              pinyin: "Yeo⁶ bun¹ cêd¹ lei⁴ tou² lên⁶ leg³: “Hêng¹ Gong² hei⁶ m⁴ hei⁶ men⁴ fa³ sa¹ mog⁶”, yed¹ di¹ yi³ xi³ dou¹ mou⁵.",
              mandarin: "又搬出來討論了：「香港是不是文化沙漠」，一點兒意思也沒有。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "噉又唔係嘅，我始終贊成話香港文化屬於「半唐番文化」。",
              pinyin: "Gem² yeo⁶ m⁴ hei⁶ gé³, ngo⁵ qi² zung¹ zan³ xing⁴ wa⁶ Hêng¹ Gong² men⁴ fa³ sug⁶ yu¹ “bun³ tong⁴ fan¹ men⁴ fa³”.",
              mandarin: "那也不是，我一貫贊成說香港文化屬於「半中不西文化」。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "「半唐番」，倒不如講「百搭」，好似食蝦餃飲可樂噉。",
              pinyin: "“Bun³ tong⁴ fan¹”, dou³ bed¹ yu⁴ gong² “bag³ dab³”, hou² qi⁵ xig⁶ ha¹ gao² yem² ho² log⁶ gem².",
              mandarin: "「半中不西」，倒不如說「百搭」，譬如說吃蝦餃喝可樂。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "樓下超市食街就有百搭麵食，廿蚊三味，廿五蚊四味，任你點搭配。",
              pinyin: "Leo⁴ ha⁶ qiu¹ xi⁵ xig⁶ gai¹ zeo⁶ yeo⁵ bag³ dab³ min⁶ xig⁶, ya⁶ men¹ sam¹ méi⁶⁻², ya⁶ ng⁵ men¹ séi³ méi⁶⁻², yem⁶ néi⁵ dim² dab³ pui³.",
              mandarin: "樓下超市食街就可以吃上百搭麵食，二十塊三種選擇，二十五塊四種，任你搭配。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "係噃，你要腸仔、墨魚丸加冬菇又得，想點就點。",
              pinyin: "Hei⁶ bo³, néi⁵ yiu³ cêng⁴⁻² zei², meg⁶ yu⁴ yun⁴⁻² ga¹ dung¹ gu¹ yeo⁶ deg¹, sêng² dim² zeo⁶ dim².",
              mandarin: "是呀，你點小香腸、墨魚丸子加香菇也行，自得其適。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "嗱，呢啲就叫香港精神，冇矛盾，只有相容、並存、雙贏。",
              pinyin: "Na⁴, ni¹ di¹ zeo⁶ giu³ Hêng¹ Gong² jing¹ sen⁴, mou⁵ mao⁴ tên⁵, ji² yeo⁵ sêng¹ yung⁴, bing⁶ qun⁴, sêng¹ yéng⁴.",
              mandarin: "喏，這就叫香港精神，不存在矛盾，只有相容、並存和雙贏。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "你噉講法等於宣佈「香港係唔係文化沙漠」嘅討論直情係冇嘢講搵嚟講。",
              pinyin: "Néi⁵ gem² gong² fad³ deng² yu¹ xun¹ bou³ “Hêng¹ Gong² hei⁶ m⁴ hei⁶ men⁴ fa³ sa¹ mog⁶” gé³ tou² lên⁶ jig⁶ qing⁴ hei⁶ mou⁵ yé⁵ gong² wen² lei⁴ gong².",
              mandarin: "你這種說法等於宣佈「香港是不是文化沙漠」的討論完全是多餘的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "冇錯，香港「半唐番」文化過去有，而家有，將來亦一樣有。",
              pinyin: "Mou⁵ co³, Hêng¹ Gong² “bun³ tong⁴ fan¹” men⁴ fa³ guo³ hêu³ yeo⁵, yi⁴ ga¹ yeo⁵, zêng¹ loi⁴ yig⁶ yed¹ yêng⁶ yeo⁵.",
              mandarin: "不錯，香港「半中不西」文化過去有，現在有，將來也一樣有。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "唔單止飲食業，大公司大企業一樣講究半唐番嘅經營模式。",
              pinyin: "M⁴ dan¹ ji² yem² xig⁶ yib⁶, dai⁶ gung¹ xi¹ dai⁶ kéi⁵ yib⁶ yed¹ yêng⁶ gong² geo³ bun³ tong⁴ fan¹ gé³ ging¹ ying⁴ mou⁴ xig¹.",
              mandarin: "不光是飲食業，大公司大企業同樣講究半中不西的經營模式。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "點講呢？「唐」係中式嘅家族生意傳統，「番」係西式嘅全球化管理元素。",
              pinyin: "Dim² gong² né¹? “Tong⁴” hei⁶ zung¹ xig¹ gé³ ga¹ zug⁶ sang¹ yi³ qun⁴ tung², “fan¹” hei⁶ sei¹ xig¹ gé³ qun⁴ keo⁴ fa³ gun² léi⁵ yun⁴ sou³.",
              mandarin: "我該怎麼說呢？「中」是中式的家族生意傳統，「西」是西式的全球化管理元素。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "此雞不同彼雞",
        intro: "",
        items: [
          {
            term: "內含雞肉",
            desc: "• 「糯米雞」，廣東早點，內含雞塊的糯米糰子。"
          },
          {
            term: "不含雞肉（一）：具有雞的某些特徵",
            desc: "• 「雞翼袖」，指上衣極短的袖子。\n• 「雞心柿」，柿子一種，個兒小，酷似雞心。"
          },
          {
            term: "不含雞肉（二）：不具有雞的任何特徵",
            desc: "• 「雞仔餅」，傳統餅食，味道稍甜的小圓餅。\n• 「雞尾包」，一種廉價麵包。\n• 「大眼雞」，木質大帆船，香港傳統標識，前面為大眼雞，背景為太平山。\n• 「雞胡」，麻將用語，食雞胡，即打出贏額最小的牌。"
          }
        ],
        outro: ""
      }
    },

    // ==================== 第 14 課：至乞人憎嘅惡習（已完整填寫） ====================
    {
      id: 14,
      topic: "禮儀",
      title: "至乞人憎嘅惡習",
      pinyinTitle: "Ji³ Hed¹ Yen⁴ Zeng¹ Gé³ Ngog³ Zab⁶",

      leadSentence: {
        cantonese: "講吓衛生，尊重吓周圍嘅人好難為你咩？",
        mandarin: "講講衛生，尊重一下你周圍的人是很困難的事兒嗎？"
      },

      // 1. 課文（15 句）
      text: {
        fullAudio: "audio/14-1.mp3",
        sentences: [
          {
            cantonese: "話說英國有間電視台有感於而家嘅英國人比十幾年前粗魯得多，做咗個「十大惡習」評選，曾經被譽為「紳士國家」嘅英國卻面臨「禮儀危機」。",
            pinyin: "Wa⁶ xud³ Ying¹ Guog³ yeo⁵ gan¹ din⁶ xi⁶ toi⁴ yeo⁵ gem² yu¹ yi⁴ ga¹ gé³ Ying¹ Guog³ yen⁴ béi² seb⁶ géi² nin⁴ qin⁴ cou¹ lou⁵ deg¹ do¹, zou⁶ zo² go³ “seb⁶ dai⁶ ngog³ zab⁶” ping⁴ xun², ceng⁴ ging¹ béi⁶ yu⁶ wei⁴ “sen¹ xi⁶ guog³ ga¹” gé³ Ying¹ Guog³ kêg³ min⁶ lem⁴ “lei⁵ yi⁴ ngei⁴ géi¹”.",
            mandarin: "話說英國有一家電視台有感於當下的英國人比十多年前粗魯得多，做了一個「十大惡習」的評選，曾經被譽為「紳士國家」的英國卻面臨「禮儀危機」。",
            audio: ""
          },
          {
            cantonese: "十大惡習排第一嘅係隨地吐痰。",
            pinyin: "Seb⁶ dai⁶ ngog³ zab⁶ pai⁴ dei⁶ yed¹ gé³ hei⁶ cêu⁴ déi⁶ tou³ tam⁴.",
            mandarin: "十大惡習排第一的是隨地吐痰。",
            audio: ""
          },
          {
            cantonese: "第二係公然爆粗。",
            pinyin: "Dei⁶ yi⁶ hei⁶ gung¹ yin⁴ bao³ cou¹.",
            mandarin: "第二是公然說髒話。",
            audio: ""
          },
          {
            cantonese: "第三係排隊打尖。",
            pinyin: "Dei⁶ sam¹ hei⁶ pai⁴ dêu⁶⁻² da² jim¹.",
            mandarin: "第三是排隊加塞兒。",
            audio: ""
          },
          {
            cantonese: "第四係唔再講「請」同「唔該」。",
            pinyin: "Dei⁶ séi³ hei⁶ m⁴ zoi³ gong² “qing²” tung⁴ “m⁴ goi¹”.",
            mandarin: "第四是不再說「請」和「勞駕」。",
            audio: ""
          },
          {
            cantonese: "第五係喺公共場所大聲播音樂。",
            pinyin: "Dei⁶ ng⁵ hei⁶ hei² gung¹ gung⁶ cêng⁴ so² dai⁶ séng¹ bo³ yem¹ ngog⁶.",
            mandarin: "第五是在公共場所大聲放音樂。",
            audio: ""
          },
          {
            cantonese: "第六係喺公共場所打嗝或者放屁。",
            pinyin: "Dei⁶ lug⁶ hei⁶ hei² gung¹ gung⁶ cêng⁴ so² da² gag³ wag⁶ zé² fong³ péi³.",
            mandarin: "第六是在公共場所打嗝或者放屁。",
            audio: ""
          },
          {
            cantonese: "第七係喺公共場所大聲打手機。",
            pinyin: "Dei⁶ ced¹ hei⁶ hei² gung¹ gung⁶ cêng⁴ so² dai⁶ séng¹ da² seo² géi¹.",
            mandarin: "第七是在公共場所大聲打手機。",
            audio: ""
          },
          {
            cantonese: "第八係亂揸車或者偷泊人哋嘅車位。",
            pinyin: "Dei⁶ bad³ hei⁶ lün⁶ za¹ cé¹ wag⁶ zé² teo¹ pag³ yen⁴ déi⁶ gé³ cé¹ wei⁶⁻².",
            mandarin: "第八是不文明駕駛或偷停別人的車位。",
            audio: ""
          },
          {
            cantonese: "第九係喺公共交通工具上唔讓座。",
            pinyin: "Dei⁶ geo² hei⁶ hei² gung¹ gung⁶ gao¹ tung¹ gung¹ gêu⁶ sêng⁶ m⁴ yêng⁶ zo⁶.",
            mandarin: "第九是在公共交通工具上不讓座。",
            audio: ""
          },
          {
            cantonese: "第十係唔幫後面嘅人拉住度門，等人過。",
            pinyin: "Dei⁶ seb⁶ hei⁶ m⁴ bong¹ heo⁶ min⁶ gé³ yen⁴ lai¹ ju⁶ dou⁶ mun⁴, deng² yen⁴ guo³.",
            mandarin: "第十是不為後來的人把着門讓人通過。",
            audio: ""
          },
          {
            cantonese: "噉嘅惡習，你喺香港有冇撞見過呢？九成九走唔甩啦。",
            pinyin: "Gem² gé³ ngog³ zab⁶, néi⁵ hei² Hêng¹ Gong² yeo⁵ mou⁵ zong⁶ gin³ guo³ né¹? Geo² xing⁴ geo² zeo² m⁴ led¹ la¹.",
            mandarin: "這樣的惡習，你在香港遇上過嗎？九成九肯定遇上過。",
            audio: ""
          },
          {
            cantonese: "我喺地鐵仲見到有人喺我隔離位剪指甲添噃。",
            pinyin: "Ngo⁵ hei² déi⁶ tid³ zung⁶ gin³ dou³⁻² yeo⁵ yen⁴ hei² ngo⁵ gag³ léi⁴ wei⁶⁻² jin² ji² gab³ tim¹ bo³.",
            mandarin: "我在地鐵還遇上有人在我隔壁座兒剪指甲。",
            audio: ""
          },
          {
            cantonese: "喂，大佬，呢度唔係你屋企囉噃。",
            pinyin: "Wei³, dai⁶ lou², ni¹ dou⁶ m⁴ hei⁶ néi⁵ ngug¹ kéi² lo³ bo³.",
            mandarin: "喂，這裏可不是你的家。",
            audio: ""
          },
          {
            cantonese: "講吓衛生，尊重吓周圍嘅人好難為你咩？",
            pinyin: "Gong² ha⁵ wei⁶ seng¹, zên¹ zung⁶ ha⁵ zeo¹ wei⁴ gé³ yen⁴ hou² nan⁴ wei⁴ néi⁵ mé¹?",
            mandarin: "講講衛生，尊重一下你周圍的人是很困難的事兒嗎？",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "打尖",
          pinyin: "da² jim¹",
          pos: "動詞",
          senses: [
            {
              meaning: "排隊加塞兒",
              examples: [{ cantonese: "香港邊度都要排隊，但係好少人打尖。", mandarin: "香港哪兒哪兒都要排隊，可是加塞兒的人不多。" }]
            }
          ],
          audio: ""
        },
        {
          word: "撞見",
          pinyin: "zong⁶ gin³",
          pos: "動詞",
          senses: [
            {
              meaning: "碰見；遇上",
              examples: [
                { cantonese: "我喺機場撞見佢哋一家大細。", mandarin: "我在機場碰見他們一家子人。" },
                { cantonese: "有啲人就係夾硬打尖，撞見噉嘅情況你點做？", mandarin: "有些人就是楞加塞兒，你遇上這樣的情況怎麼做？" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "走唔甩",
          pinyin: "zeo² m⁴ led¹",
          pos: "動詞",
          senses: [
            {
              meaning: "走避不及",
              examples: [
                { cantonese: "有個賊畀警察捉到，走唔甩。", mandarin: "有個匪徒叫警察逮住了，逃不掉。" },
                { cantonese: "呢單嘢佢走唔甩㗎嘞。", mandarin: "這件事的責任他迴避不了。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "友",
          pinyin: "yeo⁵⁻²",
          pos: "名詞",
          senses: [
            {
              meaning: "傢伙，含貶義",
              examples: [{ cantonese: "嗰條友你唔好同佢行咁埋。", mandarin: "那個傢伙你跟他離遠點兒。" }]
            }
          ],
          audio: ""
        },
        {
          word: "都有嘅",
          pinyin: "dou¹ yeo⁵ gé²",
          pos: "謂詞結構",
          senses: [
            {
              meaning: "某事可能會發生，或表闡述或表驚訝",
              examples: [
                { cantonese: "佢一時唔記得都有嘅。", mandarin: "也許是他一時忘了（情有可原）。" },
                { cantonese: "佢哋借錢唔還都有嘅。", mandarin: "他們竟然借錢不還（太過分了）。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "核突",
          pinyin: "wed⁶ ded⁶",
          pos: "形容詞",
          senses: [
            {
              meaning: "噁心",
              examples: [{ cantonese: "椅下便有笪鼻涕，核突到死。", mandarin: "椅子下面有一灘鼻涕，噁心死了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "差人",
          pinyin: "cai¹ yen⁴",
          pos: "名詞",
          senses: [
            {
              meaning: "警察",
              examples: [{ cantonese: "嗰賊畀差人拉番去差館。", mandarin: "那小偷給警察押送到警察局。" }]
            }
          ],
          audio: ""
        },
        {
          word: "盞",
          pinyin: "zan²",
          pos: "動詞",
          senses: [
            {
              meaning: "落得",
              examples: [{ cantonese: "咁唔講誠信盞做壞自己嘅招牌。", mandarin: "這樣不講誠信只能毀了自己的名聲。" }]
            }
          ],
          audio: ""
        },
        {
          word: "搞到一身蟻",
          pinyin: "gao² dou³ yed¹ sen¹ ngei⁵",
          pos: "固化動詞",
          senses: [
            {
              meaning: "招惹諸多麻煩",
              examples: [{ cantonese: "卡冚卡分分鐘搞到自己一身蟻。", mandarin: "用一張信用卡來償還另一張信用卡的欠款，麻煩多多的呀！" }]
            }
          ],
          audio: ""
        },
        {
          word: "博",
          pinyin: "bog³",
          pos: "動詞",
          senses: [
            {
              meaning: "故意刺激對方使其採取行動來達到自己的目的",
              examples: [
                { cantonese: "架車停喺呢度博拉呀？", mandarin: "把車停在這裏，是想執法人員拘捕你嗎？" },
                { cantonese: "返工日日遲到直情係博炒。", mandarin: "天天上班遲到，簡直是想老闆炒你魷魚。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "出嚟撈",
          pinyin: "cêd¹ lei⁴ lou¹",
          pos: "動詞",
          senses: [
            {
              meaning: "在社會上混",
              examples: [{ cantonese: "出嚟撈要講誠信。", mandarin: "在社會上混是要講誠信的。" }]
            }
          ],
          audio: ""
        },
        {
          word: "眼超超",
          pinyin: "ngan⁵ qiu¹ qiu¹",
          pos: "動詞",
          senses: [
            {
              meaning: "用挑釁的眼光看",
              examples: [{ cantonese: "唔好眼超超噉睇人哋，博打咩？", mandarin: "別用這樣的眼光挑釁人家，找挨是不？" }]
            }
          ],
          audio: ""
        },
        {
          word: "郁吓",
          pinyin: "yug¹ ha⁵",
          pos: "助動詞",
          senses: [
            {
              meaning: "動不動（就做某事）",
              examples: [{ cantonese: "你嘅脾氣認真要改，唔好郁吓就發脾氣。", mandarin: "你的脾氣一定要改，別動不動就生氣。" }]
            }
          ],
          audio: ""
        },
        {
          word: "唔衰攞嚟衰",
          pinyin: "m⁴ sêu¹ lo² lei⁴ sêu¹",
          pos: "謂詞性結構",
          senses: [
            {
              meaning: "自找麻煩",
              examples: [{ cantonese: "邊個叫你撩嗰班人啫，唔衰攞嚟衰。", mandarin: "誰叫你惹怒那幫傢伙，純粹是自找麻煩。" }]
            }
          ],
          audio: ""
        },
        {
          word: "粗口爛舌",
          pinyin: "cou¹ heo² lan⁶ xid⁶",
          pos: "形容詞",
          senses: [
            {
              meaning: "髒話連連",
              examples: [{ cantonese: "粗口爛舌社會上冇人要你㗎。", mandarin: "左一句髒話右一句髒話社會上容不得你的。" }]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "吐痰要講文明",
          fullAudio: "audio/14-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "你睇嗰條友，直接向垃圾桶度吐痰都有嘅。",
              pinyin: "Néi⁵ tei² go² tiu⁴ yeo⁵⁻², jig⁶ jib³ hêng³ lab⁶ sab³ tung² dou⁶ tou³ tam⁴ dou¹ yeo⁵ gé².",
              mandarin: "你看那傢伙，竟然直接向垃圾桶裏吐痰。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "哎，核突到！",
              pinyin: "Ai³, wed⁶ ded⁶ dou³!",
              mandarin: "哎，噁心死了！",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "喺香港，噉嘅行為係違法㗎，畀差人捉到，罰錢㗎。",
              pinyin: "Hei² Hêng¹ Gong², gem² gé³ heng⁴ wei⁴ hei⁶ wei⁴ fad³ ga³, béi² cai¹ yen⁴ zug¹ dou³⁻², fed⁶ qin⁴⁻² ga³.",
              mandarin: "在香港，這樣的行為是違法的，讓警察逮着，要罰款的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "使唔使罰錢呀？講兩句算啦。",
              pinyin: "Sei² m⁴ sei² fed⁶ qin⁴⁻² a³? Gong² lêng⁵ gêu³ xun³ la¹.",
              mandarin: "用得着罰款嗎？說兩句算了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "香港係個法治社會，千祈咪以身試法。",
              pinyin: "Hêng¹ Gong² hei⁶ go³ fad³ ji⁶ sé⁵ wui⁶⁻², qin¹ kéi⁴ mei⁵ yi⁵ sen¹ xi³ fad³.",
              mandarin: "香港是個法治社會，千萬別以身試法。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "阿 Sir 成日跟住你，睇你有冇亂吐痰噉啊？",
              pinyin: "A³ sê⁴ séng⁴ yed⁶ gen¹ ju⁶ néi⁵, tei² néi⁵ yeo⁵ mou⁵ lün⁶ tou³ tam⁴ gem² a⁴?",
              mandarin: "警察整天跟着你，看你有沒有亂吐痰是吧？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "唔好有僥倖心理，冇事就冇事，一有起事上嚟，盞搞到自己一身蟻。",
              pinyin: "M⁴ hou² yeo⁵ hiu¹ heng⁶ sem¹ léi⁵, mou⁵ xi⁶ zeo⁶ mou⁵ xi⁶, yed¹ yeo⁵ héi² xi⁶ sêng⁵ lei⁴, zan² gao² dou³ ji⁶ géi² yed¹ sen¹ ngei⁵.",
              mandarin: "不要有僥倖心理，沒事就沒事，一有事就惹起一身麻煩，何必呢？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "噉又係，博拉咩？",
              pinyin: "Gem² yeo⁶ hei⁶, bog³ lai¹ mé¹?",
              mandarin: "那倒是，存心讓警察逮你嗎？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "拉就唔會拉，罰錢囉。定額罰款千五蚊。",
              pinyin: "Lai¹ zeo⁶ m⁴ wui⁵ lai¹, fed⁶ qin⁴⁻² lo¹. Ding⁶ ngag⁶ fed⁶ fun² qin¹ ng⁵ men¹.",
              mandarin: "不會逮你的，不過得罰款，定額罰款一千五百塊。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "呢啲叫做「唔衰攞嚟衰」，叫啲市民注意吓公共衛生都好嘅。",
              pinyin: "Ni¹ di¹ giu³ zou⁶ “m⁴ sêu¹ lo² lei⁴ sêu¹”, giu³ di¹ xi⁵ men⁴ ju³ yi³ ha⁵ gung¹ gung⁶ wei⁶ seng¹ dou¹ hou² gé³.",
              mandarin: "這就叫做「自找麻煩」，鼓勵市民講求公共衛生是應該的。",
              audio: ""
            }
          ]
        },
        {
          title: "何必爆粗",
          fullAudio: "audio/14-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "琴日報紙話，食肆兩班人眼超超起爭執，先動口，後動手。",
              pinyin: "Kem⁴ yed⁶ bou³ ji² wa⁶, xig⁶ xi³ lêng⁵ ban¹ yen⁴ ngan⁵ qiu¹ qiu¹ héi² zeng¹ zeb¹, xin¹ dung⁶ heo², heo⁶ dung⁶ seo².",
              mandarin: "昨天報紙說，飯館兩幫人互相瞪眼，爭執起來，先動口，後動手。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我都唔知點解而家啲人咁躁，郁吓就爆粗打交。",
              pinyin: "Ngo⁵ dou¹ m⁴ ji¹ dim² gai² yi⁴ ga¹ di¹ yen⁴ gem³ cou³, yug¹ ha⁵ zeo⁶ bao³ cou¹ da² gao¹.",
              mandarin: "我真不明白為什麼現在的人那麼煩躁，動不動就爆粗打架。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "前幾年我坐巴士發現啲中學生講粗口，而家呢，連大學生都講埋。",
              pinyin: "Qin⁴ géi² nin⁴ ngo⁵ co⁵ ba¹ xi² fad³ yin⁶ di¹ zung¹ hog⁶ sang¹ gong² cou¹ heo², yi⁴ ga¹ né¹, lin⁴ dai⁶ hog⁶ sang¹ dou¹ gong² mai⁴.",
              mandarin: "前幾年我乘公車發現有中學生說髒話，現在呢，連大學生也在說。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "係呀，男男女女都講。",
              pinyin: "Hei⁶ a³, nam⁴ nam⁴ nêu⁵ nêu⁵ dou¹ gong².",
              mandarin: "是的，男男女女都說。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "大學生喺特定嘅環境，用特定嘅語言，好難界定咩叫粗口。",
              pinyin: "Dai⁶ hog⁶ sang¹ hei² deg⁶ ding⁶ gé³ wan⁴ ging², yung⁶ deg⁶ ding⁶ gé³ yu⁵ yin⁴, hou² nan⁴ gai³ ding⁶ mé¹ giu³ cou¹ heo².",
              mandarin: "大學生在特定的環境，用特定的語言，很難界定什麼是髒話。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "凡事都有條底線，互相多啲尊重咪得囉。",
              pinyin: "Fan⁴ xi⁶ dou¹ yeo⁵ tiu⁴ dei² xin³, wu⁶ sêng¹ do¹ di¹ zên¹ zung⁶ mei⁶ deg¹ lo¹.",
              mandarin: "凡事都有條底線，互相多點兒尊重不就過去了嗎？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "學你話齋，出嚟撈都係遠離粗口世界好。",
              pinyin: "Hog⁶ néi⁵ wa⁶ zai¹, cêd¹ lei⁴ lou¹ dou¹ hei⁶ yun⁵ léi⁴ cou¹ heo² sei³ gai³ hou².",
              mandarin: "正如你說的那樣，在社會打滾還是盡量不說髒話為妙。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "一個人慣咗粗口爛舌，直情會影響佢嘅正常表達能力。",
              pinyin: "Yed¹ go³ yen⁴ guan³ zo² cou¹ heo² lan⁶ xid⁶, jig⁶ qing⁴ wui⁵ ying² hêng² kêu⁵ gé³ jing³ sêng⁴ biu² dad⁶ neng⁴ lig⁶.",
              mandarin: "一個人習慣用污言穢語，肯定會影響他的正常表達能力。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "你試做電台吖嗱，任何時候爆粗都係死罪：即炒！",
              pinyin: "Néi⁵ xi³ zou⁶ din⁶ toi⁴ a¹ na⁴, yem⁶ ho⁴ xi⁴ heo⁶ bao³ cou¹ dou¹ hei⁶ séi² zêu⁶: jig¹ cao²!",
              mandarin: "你在電台工作就知道，任何時候說髒話都是死罪：馬上解僱！",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "唔止電台啦，所有大機構都唔歡迎粗口職員啦，破壞公司形象吖嘛。",
              pinyin: "M⁴ ji² din⁶ toi⁴ la¹, so² yeo⁵ dai⁶ géi¹ keo³ dou¹ m⁴ fun¹ ying⁴ cou¹ heo² jig¹ yun⁴ la¹, po³ wai⁶ gung¹ xi¹ ying⁴ zêng⁶ a¹ ma³.",
              mandarin: "不光電台啦，所有大機構都不歡迎說髒話的職員，會破壞公司形象嘛。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "雲吞",
        intro: "「雲吞」，大致上相當於北方的「餛飩」。但坊間小店，你會聽到相關的種種暗語，叫你摸不着頭腦。",
        items: [
          {
            term: "傳統暗語：細食 ／ 細蓉",
            desc: "• 嚟碗細食 ＝ 來一碗淨雲吞（即不配麵條）。\n• 嚟碗細蓉 ＝ 來一碗雲吞麵（即雲吞加麵條）。"
          },
          {
            term: "暗喻（吸毒）：食雲吞麵 ／ 食雲吞粉",
            desc: "因為「雲吞」異序唸作「吞雲」，意指「吞雲吐霧」，為以前抽鴉片煙的形象，轉意為吸毒。所以橫街小巷裏會有人說：",
            example: "• 食雲吞麵，即食白麵兒（毒品）。\n• 食雲吞粉，即食白粉（毒品）。"
          },
          {
            term: "轉喻（髒紙巾團）：一嚿雲吞",
            desc: "從公共衛生出發，市民應該把痰吐在或者把鼻涕擤在紙巾上，包好再扔到垃圾筒裏。那「包着髒物的紙巾團」，委婉的叫法就是「雲吞」。",
            example: "例：有嚿雲吞喺你腳底，唔好踩落去（有一團髒紙巾在你腳下，別踏上去）。"
          }
        ],
        outro: ""
      }
    },

    // ==================== 第 15 課：新沙士殺到埋身（已完整填寫） ====================
    {
      id: 15,
      topic: "健康",
      title: "新沙士殺到埋身",
      pinyinTitle: "Sen¹ Sa¹ Xi⁶⁻² Sad³ Dou³ Mai⁴ Sen¹",

      leadSentence: {
        cantonese: "要注意個人衛生，減低風險先啱嘅。",
        mandarin: "還是得注意個人衛生，減低風險才對。"
      },

      // 1. 課文（14 句）
      text: {
        fullAudio: "audio/15-1.mp3",
        sentences: [
          {
            cantonese: "03 年嘅「沙士」同 15 年嘅「新沙士」有乜唔同呢吓？",
            pinyin: "Ling⁴ sam¹ nin⁴ gé³ “sa¹ xi⁶⁻²” tung⁴ yed¹ ng⁵ nin⁴ gé³ “sen¹ sa¹ xi⁶⁻²” yeo⁵ med¹ m⁴ tung⁴ né¹ ha²?",
            mandarin: "03 年的「沙士」跟 15 年的「新沙士」究竟有什麼不同？",
            audio: ""
          },
          {
            cantonese: "唔同變種嘅病毒。",
            pinyin: "M⁴ tung⁴ bin³ zung² gé³ béng⁶ dug⁶.",
            mandarin: "不同變種的病毒。",
            audio: ""
          },
          {
            cantonese: "死唔死人㗎？死得人㗎。",
            pinyin: "Séi² m⁴ séi² yen⁴ ga³? Séi² deg¹ yen⁴ ga³.",
            mandarin: "致命嗎？會致命的。",
            audio: ""
          },
          {
            cantonese: "之不過，03 年嗰隻傳染性高，喺社區人傳人，經過飛沫傳播。死亡率有成一成。",
            pinyin: "Ji¹ bed¹ guo³, ling⁴ sam¹ nin⁴ go² zég³ qun⁴ yim⁵ xing³ gou¹, hei² sé⁵ kêu¹ yen⁴ qun⁴ yen⁴, ging¹ guo³ féi¹ mud⁶ qun⁴ bo³. Séi² mong⁴ lêd⁶⁻² yeo⁵ séng⁴ yed¹ xing⁴.",
            mandarin: "但是，03 年那種傳染性高，在社區裏人傳人，透過飛沫傳播。死亡率大約一成。",
            audio: ""
          },
          {
            cantonese: "呢隻到目前為止，傳染性唔高，仲未喺社區出現人傳人嘅現象，但死亡率四成。",
            pinyin: "Ni¹ zég³ dou³ mug⁶ qin⁴ wei⁴ ji², qun⁴ yim⁵ xing³ m⁴ gou¹, zung⁶ méi⁶ hei² sé⁵ kêu¹ cêd¹ yin⁶ yen⁴ qun⁴ yen⁴ gé³ yin⁶ zêng⁶, dan⁶ séi² mong⁴ lêd⁶⁻² séi³ xing⁴.",
            mandarin: "這一種到目前為止，傳染性不高，還沒有在社區出現人傳人的現象，但死亡率佔四成。",
            audio: ""
          },
          {
            cantonese: "一領嘢就弊弊都冇咁弊，而且冇藥醫。",
            pinyin: "Yed¹ léng⁵ yé⁵ zeo⁶ bei⁶⁻² bei⁶ dou¹ mou⁵ gem³ bei⁶, yi⁴ cé² mou⁵ yêg⁶ yi¹.",
            mandarin: "一傳染上就麻煩大極了，而且還沒有治它的藥。",
            audio: ""
          },
          {
            cantonese: "新沙士個「新」字點解？",
            pinyin: "Sen¹ sa¹ xi⁶⁻² go³ “sen¹” ji⁶ dim² gai²?",
            mandarin: "新沙士的「新」，怎麼解釋？",
            audio: ""
          },
          {
            cantonese: "哦，啲人係噉安上去，表示同 03 年嗰隻唔同。",
            pinyin: "O⁵, di¹ yen⁴ hei⁶ gem² ngon¹ sêng⁵ hêu³, biu² xi⁶ tung⁴ ling⁴ sam¹ nin⁴ go² zég³ m⁴ tung⁴.",
            mandarin: "哦，隨意加上去的，表示跟 03 年的不同罷了。",
            audio: ""
          },
          {
            cantonese: "正名係「中東呼吸綜合症」。",
            pinyin: "Jing³ méng⁴⁻² hei⁶ “Zung¹ Dung¹ Fu¹ Keb¹ Zung³ Heb⁶ Jing³”.",
            mandarin: "正名是「中東呼吸綜合症」。",
            audio: ""
          },
          {
            cantonese: "12 年開始喺中東不斷錄得個案，慢慢就殺到嚟亞洲。",
            pinyin: "Yed¹ yi⁶ nin⁴ hoi¹ qi² hei² Zung¹ Dung¹ bed¹ dün⁶ lug⁶ deg¹ go³ ngon³, man⁶ man⁶⁻²⁽¹⁾ zeo⁶ sad³ dou³ lei⁴ Nga³ Zeo¹.",
            mandarin: "12 年開始在中東不斷出現個案，慢慢就傳到亞洲來。",
            audio: ""
          },
          {
            cantonese: "首先係馬來西亞，然後係菲律賓，而家輪到韓國。",
            pinyin: "Seo² xin¹ hei⁶ Ma⁵ Loi⁴ Sei¹ Nga³, yin⁴ heo⁶ hei⁶ Féi¹ Lêd⁶ Ben¹, yi⁴ ga¹ lên⁴ dou³ Hon⁴ Guog³.",
            mandarin: "首先在馬來西亞，然後是菲律賓，現在是韓國。",
            audio: ""
          },
          {
            cantonese: "韓國冇受到 03 年嗰隻嘅摧殘，乜都 □（hea³）住嚟做。",
            pinyin: "Hon⁴ Guog³ mou⁵ seo⁶ dou³ ling⁴ sam¹ nin⁴ go² zég³ gé³ cêu¹ can⁴, med¹ dou¹ hea³ ju⁶ lei⁴ zou⁶.",
            mandarin: "韓國沒有受到 03 年沙士的摧殘，什麼都對付着做。",
            audio: ""
          },
          {
            cantonese: "香港人身矜肉貴，郁吓就驚青到死。",
            pinyin: "Hêng¹ Gong² yen⁴ sen¹ ging¹ yug⁶ guei³, yug¹ ha⁵ zeo⁶ géng¹ céng¹ dou³ séi².",
            mandarin: "香港人十分重視自身的健康，問題一出現，就害怕得要命。",
            audio: ""
          },
          {
            cantonese: "話係噉話，都係要注意個人衛生，減低風險先啱嘅。",
            pinyin: "Wa⁶ hei⁶ gem² wa⁶, dou¹ hei⁶ yiu³ ju³ yi³ go³ yen⁴ wei⁶ seng¹, gam² dei¹ fung¹ him² xin¹ ngam¹ gé³.",
            mandarin: "說是那麼說，還是得注意個人衛生，減低風險才對。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "殺到埋身",
          pinyin: "sad³ dou³ mai⁴ sen¹",
          pos: "謂詞結構",
          senses: [
            {
              meaning: "喻指危機迫在眉睫",
              examples: [{ cantonese: "裁員潮殺到埋身，大家都喺度諗後路。", mandarin: "裁員潮迫在眉睫，大家都在考慮後路。" }]
            }
          ],
          audio: ""
        },
        {
          word: "死得人",
          pinyin: "séi² deg¹ yen⁴",
          pos: "動詞",
          senses: [
            {
              meaning: "（疾病等）能致命",
              examples: [{ cantonese: "呢種病症狀唔明顯，但係死得人。", mandarin: "這種病症狀不明顯，卻能致命。" }]
            }
          ],
          audio: ""
        },
        {
          word: "之不過",
          pinyin: "ji¹ bed¹ guo³",
          pos: "副詞",
          senses: [
            {
              meaning: "不過。注意：「之」為古漢語的殘留成分。",
              examples: [{ cantonese: "你講得有道理，之不過經費要盡快到位。", mandarin: "你講得有道理，可經費要迅速到位。" }]
            }
          ],
          audio: ""
        },
        {
          word: "弊弊都冇咁弊",
          pinyin: "bei⁶⁻² bei⁶ dou¹ mou⁵ gem³ bei⁶",
          pos: "固化結構",
          senses: [
            {
              meaning: "強調單音形容詞「弊」的最高格式：非常糟糕",
              examples: [{ cantonese: "護照唔見咗，錢又冇埋，噉就弊弊都冇咁弊。", mandarin: "護照沒了，錢又沒了，糟糕透頂。" }]
            }
          ],
          audio: ""
        },
        {
          word: "冇藥醫",
          pinyin: "mou⁵ yêg⁶ yi¹",
          pos: "動詞",
          senses: [
            {
              meaning: "沒藥治",
              examples: [
                { cantonese: "老人癡呆冇藥醫。", mandarin: "老人癡呆沒藥治。" },
                { cantonese: "俗語話：人蠢冇藥醫。", mandarin: "俗語說：愚蠢是不可救藥的。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "□住",
          pinyin: "hea³ ju⁶",
          pos: "副詞",
          senses: [
            {
              meaning: "敷衍；漫不經心地",
              examples: [{ cantonese: "呢件事冇得 □ 住嚟做。", mandarin: "這件事可不能馬虎。" }]
            }
          ],
          audio: ""
        },
        {
          word: "身矜肉貴",
          pinyin: "sen¹ ging¹ yug⁶ guei³",
          pos: "形容詞",
          senses: [
            {
              meaning: "珍重身體（含過分意）",
              examples: [{ cantonese: "佢身矜肉貴，屋企粗重嘢從來唔做。", mandarin: "他向來珍重自己身體，家裏粗重活兒一律不做。" }]
            }
          ],
          audio: ""
        },
        {
          word: "有心",
          pinyin: "yeo⁵ sem¹",
          pos: "動詞",
          senses: [
            {
              meaning: "想着別人",
              examples: [
                { cantonese: "佢真係有心嘅啫，年年都封番封利是。", mandarin: "她很體貼別人，每年過年都給紅包兒。" },
                { cantonese: "呢啲係孝敬你㗎。——你有心。", mandarin: "這些是孝敬您的。——謝謝您一番心意。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "咪搞",
          pinyin: "mei⁵ gao²",
          pos: "拒絕用語",
          senses: [
            {
              meaning: "我不幹",
              examples: [{ cantonese: "佢想拉我落水，咪搞。", mandarin: "他想拉我下水，我不幹（表示斷然拒絕）。" }]
            }
          ],
          audio: ""
        },
        {
          word: "前一排",
          pinyin: "qin⁴ yed¹ pai⁴⁻²",
          pos: "名詞",
          senses: [
            {
              meaning: "前些日子",
              examples: [{ cantonese: "前一排我病咗，冇返工。", mandarin: "前些日子我病了，沒上班。" }]
            }
          ],
          audio: ""
        },
        {
          word: "較飛",
          pinyin: "gao³ féi¹",
          pos: "固化動詞",
          senses: [
            {
              meaning: "冒險",
              examples: [{ cantonese: "唔好搏咁盡，咪將自己條命仔嚟較飛。", mandarin: "避免過勞，避免損害自己的身體健康。" }]
            }
          ],
          audio: ""
        },
        {
          word: "登六",
          pinyin: "deng¹ lug⁶",
          pos: "動詞",
          senses: [
            {
              meaning: "表示已到六十歲",
              examples: [{ cantonese: "出年我登六，退休嘞。", mandarin: "明年我六十歲，得退休了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "張嘢",
          pinyin: "zêng¹ yé⁵",
          pos: "非自由詞",
          senses: [
            {
              meaning: "後隨整數，表示年齡",
              examples: [{ cantonese: "你得三張幾嘢，仲後生。", mandarin: "你才三十來歲，還年輕。" }]
            }
          ],
          audio: ""
        },
        {
          word: "攰／勊",
          pinyin: "gui⁶",
          pos: "形容詞",
          senses: [
            {
              meaning: "累",
              examples: [{ cantonese: "我今日好攰，想早啲瞓。", mandarin: "我今天很累，想早點兒睡。" }]
            }
          ],
          audio: ""
        },
        {
          word: "極",
          pinyin: "gig⁶",
          pos: "結構助詞",
          senses: [
            {
              meaning: "引出讓步結構，後隨否定成分",
              examples: [
                { cantonese: "我個女食極都唔肥。", mandarin: "我女兒怎麼吃也不胖。" },
                { cantonese: "佢講極我都唔明。", mandarin: "不管他怎麼解釋，我還是不明白。" }
              ]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "維他命丸",
          fullAudio: "audio/15-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "啲乜嘢嚟㗎？邊個送㗎？",
              pinyin: "Di¹ med¹ yé⁵ lei⁴ ga³? Bin¹ go³ sung³ ga³?",
              mandarin: "這是什麼？誰送的？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "呢，係阿三叔喺加拿大帶番嚟送畀你嘅喎，維他命丸嚟㗎。",
              pinyin: "Né¹, hei⁶ A³ sam¹ sug¹ hei² Ga¹ Na⁴ Dai⁶ dai³ fan¹ lei⁴ sung³ béi² néi⁵ gé³ wo³, wei⁴ ta¹ ming⁶ yun⁴⁻² lei⁴ ga³.",
              mandarin: "喏，是三叔從加拿大帶回來送給你的，是維生素片。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "我冇叫佢帶吖，佢有心，不過食嚟有乜用？",
              pinyin: "Ngo⁵ mou⁵ giu³ kêu⁵ dai³ a¹, kêu⁵ yeo⁵ sem¹, bed¹ guo³ xig⁶ lei⁴ yeo⁵ med¹ yung⁶?",
              mandarin: "我沒叫他帶，謝謝他就是了，不過吃來有什麼用？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "佢話嗰邊平過香港。嗰邊啲唐人都流行食維他命丸。鬼佬嘢一定好嘅啦。",
              pinyin: "Kêu⁵ wa⁶ go² bin¹ péng⁴ guo³ Hêng¹ Gong². Go² bin¹ di¹ tong⁴ yen⁴ dou¹ leo⁴ heng⁴ xig⁶ wei⁴ ta¹ ming⁶ yun⁴⁻². Guei² lou² yé⁵ yed¹ ding⁶ hou² gé³ la¹.",
              mandarin: "他說那裏比香港便宜。那裏華人都流行吃維生素片。老外的東西一定是好東西。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "我信食療，我亦信常識。叫我日日吞埋晒唔知係乜嘅丸仔落肚，咪搞。",
              pinyin: "Ngo⁵ sên³ xig⁶ liu⁴, ngo⁵ yig⁶ sên³ sêng⁴ xig¹. Giu³ ngo⁵ yed⁶ yed⁶ ten¹ mai⁴ sai³ m⁴ ji¹ hei⁶ med¹ gé³ yun⁴⁻² zei² log⁶ tou⁵, mei⁵ gao².",
              mandarin: "我信食療，我也信常識，叫我天天把那些不知名的藥丸往肚子裏面嚥，免了吧。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "試都唔試吓？或者對身體有啲好處呢。",
              pinyin: "Xi³ dou¹ m⁴ xi³ ha⁵? Wag⁶ zé² dêu³ sen¹ tei² yeo⁵ di¹ hou² qu³ né¹.",
              mandarin: "吃一點兒試試看，可能對身體有好處呢。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "前一排報紙話，呢啲噉嘅維他命丸可能含有非法藥物成分，食咗冇病變有病。",
              pinyin: "Qin⁴ yed¹ pai⁴⁻² bou³ ji² wa⁶, ni¹ di¹ gem² gé³ wei⁴ ta¹ ming⁶ yun⁴⁻² ho² neng⁴ hem⁴ yeo⁵ féi¹ fad³ yêg⁶ med⁶ xing⁴ fen⁶, xig⁶ zo² mou⁵ béng⁶ bin³ yeo⁵ béng⁶.",
              mandarin: "前些日子報紙說，這樣的維生素片可能含有非法藥物成分，吃了沒病變有病。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "噉的確有風險噃。",
              pinyin: "Gem² dig¹ kog³ yeo⁵ fung¹ him² bo³.",
              mandarin: "那的確有風險哪。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "其實要健康唔難，多元化嘅均衡飲食就得啦。",
              pinyin: "Kéi⁴ sed⁶ yiu³ gin⁶ hong¹ m⁴ nan⁴, do¹ yun⁴ fa³ gé³ guen¹ heng⁴ yem² xig⁶ zeo⁶ deg¹ la¹.",
              mandarin: "其實想健康不難，多元化的均衡飲食就行了。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "千祈唔好將自己條命仔較飛呀。",
              pinyin: "Qin¹ kéi⁴ m⁴ hou² zêng¹ ji⁶ géi² tiu⁴ méng⁶ zei² gao³ féi¹ a³.",
              mandarin: "千萬別把自己的性命這樣糟蹋呀。",
              audio: ""
            }
          ]
        },
        {
          title: "只求「四得」",
          fullAudio: "audio/15-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "我表姐就嚟登六，紅光滿面，仲未退休，我問佢點保養身子，佢話要講求「四得」喎。",
              pinyin: "Ngo⁵ biu² zé² zeo⁶ lei⁴ deng¹ lug⁶, hung⁴ guong¹ mun⁵ min⁶, zung⁶ méi⁶ têu³ yeo¹, ngo⁵ men⁶ kêu⁵ dim² bou² yêng⁵ sen¹ ji², kêu⁵ wa⁶ yiu³ gong² keo⁴ “séi³ deg¹” wo³.",
              mandarin: "我表姐就快六十，紅光滿面，還沒退休，我問她怎樣保養身體，她說要講求「四得」。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "「四」乜嘢話？",
              pinyin: "“Séi³” med¹ yé⁵ wa²?",
              mandarin: "「四」什麼來着？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "「四得」，得唔得嘅「得」。行得、食得、瞓得、出得，係有道理㗎。",
              pinyin: "“Séi³ deg¹”, deg¹ m⁴ deg¹ gé³ “deg¹”. Hang⁴ deg¹, xig⁶ deg¹, fen³ deg¹, cêd¹ deg¹, hei⁶ yeo⁵ dou⁶ léi⁵ ga³.",
              mandarin: "「四得」，「得」表示「能」。就是說能走、能吃、能睡、能排出來，蠻有道理的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "哦，先六張嘢，「行得」、「食得」，大把人啦。",
              pinyin: "O⁵, xin¹ lug⁶ zêng¹ yé⁵, “hang⁴ deg¹”, “xig⁶ deg¹”, dai⁶ ba² yen⁴ la¹.",
              mandarin: "哦，才六十歲，「能走」、「能吃」，一般人都行。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "「瞓得」，就差啲嘞，上班一族好多人好易攰，瞓極都唔夠。",
              pinyin: "“Fen³ deg¹”, zeo⁶ ca¹ di¹ leg³, sêng⁵ ban¹ yed¹ zug⁶ hou² do¹ yen⁴ hou² yi⁶ gui⁶, fen³ gig⁶ dou¹ m⁴ geo³.",
              mandarin: "「能睡」，就不太理想，上班一族許多人很容易累，怎麼睡也不夠。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "瞓覺呢樣嘢呀，有時瞓佢四粒鐘會比嗰啲成晚眼光光等天光嘅有福氣。",
              pinyin: "Fen³ gao³ ni¹ yêng⁶ yé⁵ a³, yeo⁵ xi⁴ fen³ kêu⁵ séi³ leb¹ zung¹ wui⁵ béi² go² di¹ séng⁴ man⁵ ngan⁵ guong¹ guong¹ deng² tin¹ guong¹ gé³ yeo⁵ fug¹ héi³.",
              mandarin: "睡覺呀，有時睡他四個小時比那些整晚睜着眼睛等天亮的人有福氣。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "直情啦。「瞓得」，有錢買唔到㗎。",
              pinyin: "Jig⁶ qing⁴ la¹. “Fen³ deg¹”, yeo⁵ qin⁴⁻² mai⁵ m⁴ dou³⁻² ga³.",
              mandarin: "當然了，「能睡」，有錢也買不來的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "係嘞，仲有「出得」，係乜嘢意思呀？",
              pinyin: "Hei⁶ leg³, zung⁶ yeo⁵ “cêd¹ deg¹”, hei⁶ med¹ yé⁵ yi³ xi³ a³?",
              mandarin: "對了，還有「能排出」，這是什麼意思？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "佢話「出得」，就係排出腸裏面嘅毒素。你知啦，大腸癌同便秘有關㗎。",
              pinyin: "Kêu⁵ wa⁶ “cêd¹ deg¹”, zeo⁶ hei⁶ pai⁴ cêd¹ cêng⁴ lêu⁵ min⁶ gé³ dug⁶ sou³. Néi⁵ ji¹ la¹, dai⁶ cêng⁴ ngam⁴ tung⁴ bin⁶ béi³ yeo⁵ guan¹ ga³.",
              mandarin: "她說「能排出」，就是排出大腸裏面的毒素。你知道，大腸癌是跟便秘很有關係的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "多肉少菜，飲水唔夠，成日坐辦公室，冇乜運動，身體積積埋埋啲毒素，好唔健康。",
              pinyin: "Do¹ yug⁶ xiu² coi³, yem² sêu² m⁴ geo³, séng⁴ yed⁶ co⁵ ban⁶ gung¹ sed¹, mou⁵ med¹ wen⁶ dung⁶, sen¹ tei² jig¹ jig¹ mai⁴ mai⁴ di¹ dug⁶ sou³, hou² m⁴ gin⁶ hong¹.",
              mandarin: "多肉少菜，飲水不夠，整天坐辦公室，缺乏運動，身體的毒素積存起來，很不健康。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "說「命」",
        intro: "俗語說「一命二運三風水」，香港話中的「命」，有以下說法：",
        items: [
          {
            term: "條命凍過水",
            desc: "形容病勢危殆。",
            example: "例：佢條命凍過水，救唔番嘞。"
          },
          {
            term: "命水",
            desc: "指影響人的一生的運程。",
            example: "例：我命水唔好，一出世就冇咗老母。"
          },
          {
            term: "命硬",
            desc: "形容身體承受力大。",
            example: "例：佢命硬，傷得咁重，好快就出院。"
          },
          {
            term: "二奶命",
            desc: "指無法扶正，總是低人一等。",
            example: "例：佢副職都做足十年啦，正一二奶命。"
          },
          {
            term: "冇橫財命",
            desc: "自嘲無法得到意外之財。",
            example: "例：我年年噉買六合彩，冇橫財命吖嘛。"
          }
        ],
        outro: ""
      }
    },
    // ==================== 第 16 課：我哋呢班打工仔（已完整填寫） ====================
    {
      id: 16,
      topic: "商務",
      title: "我哋呢班打工仔",
      pinyinTitle: "Ngo⁵ Déi⁶ Ni¹ Ban¹ Da² Gung¹ Zei²",

      leadSentence: {
        cantonese: "我哋呢班打工仔，通街走糴直頭係壞腸胃。",
        mandarin: "我們這幫打工仔，到處奔波簡直是折磨腸胃。"
      },

      // 1. 課文（13 句）
      text: {
        fullAudio: "audio/16-1.mp3",
        sentences: [
          {
            cantonese: "「我哋呢班打工仔／通街走糴直頭係壞腸胃／搵嗰些小到月底點夠使？／確實認真濕滯。」",
            pinyin: "“Ngo⁵ déi⁶ ni¹ ban¹ da² gung¹ zei² / tung¹ gai¹ zeo² deg⁶ jig⁶ teo⁴ hei⁶ wai⁶ cêng⁴ wei⁶ / wen² go² sé¹ xiu² dou³ yud⁶ dei² dim² geo³ sei²? / kog³ sed⁶ ying⁶ zen¹ seb¹ zei⁶.”",
            mandarin: "「我們這幫打工仔／到處奔波簡直是折磨腸胃／賺那麼丁點兒錢到月底怎麼夠花？／真叫棘手。」",
            audio: ""
          },
          {
            cantonese: "呢首香港人嘅金曲，大抵四呀歲以上嘅中佬都會唱。",
            pinyin: "Ni¹ seo² Hêng¹ Gong² yen⁴ gé³ gem¹ kug¹, dai⁶ dei² séi³ a⁶ sêu³ yi⁵ sêng⁶ gé³ zung¹ lou² dou¹ wui⁵ cêng³.",
            mandarin: "這首香港人的金曲，大概四十歲以上的中年人都會唱。",
            audio: ""
          },
          {
            cantonese: "佢非常具體描繪出香港藍領群體嘅生活狀態。",
            pinyin: "Kêu⁵ féi¹ sêng⁴ gêu⁶ tei² miu⁴ kui² cêd¹ Hêng¹ Gong² lam⁴ léng⁵ kuen⁴ tei² gé³ seng¹ wud⁶ zong⁶ tai³.",
            mandarin: "它非常具體地描繪出香港藍領群體的生活狀態。",
            audio: ""
          },
          {
            cantonese: "到而家仲有其現實意義。",
            pinyin: "Dou³ yi⁴ ga¹ zung⁶ yeo⁵ kéi⁴ yin⁶ sed⁶ yi³ yi⁶.",
            mandarin: "到現在還有其現實意義。",
            audio: ""
          },
          {
            cantonese: "噉，白領又如何呢？",
            pinyin: "Gem², bag⁶ léng⁵ yeo⁶ yu⁴ ho⁴ né¹?",
            mandarin: "那，白領又如何呢？",
            audio: ""
          },
          {
            cantonese: "一啲都唔好得去邊。",
            pinyin: "Yed¹ di¹ dou¹ m⁴ hou² deg¹ hêu³ bin¹.",
            mandarin: "一點兒也沒有強到哪兒去。",
            audio: ""
          },
          {
            cantonese: "職場亞健康隨處可見。",
            pinyin: "Jig¹ cêng⁴ nga³ gin⁶ hong¹ cêu⁴ qu³ ho² gin³.",
            mandarin: "職場亞健康隨處可見。",
            audio: ""
          },
          {
            cantonese: "主要嚟自兩個方面。",
            pinyin: "Ju² yiu³ lei⁴ ji⁶ lêng⁵ go³ fong¹ min⁶.",
            mandarin: "主要是來自兩個方面。",
            audio: ""
          },
          {
            cantonese: "一係工時長、缺乏運動、飲食不均、體力透支所帶嚟嘅情緒上憂鬱、焦慮。",
            pinyin: "Yed¹ hei⁶ gung¹ xi⁴ cêng⁴, küd³ fad⁶ wen⁶ dung⁶, yem² xig⁶ bed¹ guen¹, tei² lig⁶ teo³ ji¹ so² dai³ lei⁴ gé³ qing⁴ sêu⁵ sêng⁶ yeo¹ wed¹, jiu¹ lêu⁶.",
            mandarin: "一是工時長、缺乏運動、飲食不均、體力透支所帶來的情緒上憂鬱、焦慮。",
            audio: ""
          },
          {
            cantonese: "二係追求業績所帶嚟嘅壓力瀕於爆煲。",
            pinyin: "Yi⁶ hei⁶ zêu¹ keo⁴ yib⁶ jig¹ so² dai³ lei⁴ gé³ ngad³ lig⁶ pen⁴ yu¹ bao³ bou¹.",
            mandarin: "二是追求業績所帶來的壓力瀕於崩潰。",
            audio: ""
          },
          {
            cantonese: "好多時返到屋企，脾氣大變殃及家人。",
            pinyin: "Hou² do¹ xi⁴ fan¹ dou³ ngug¹ kéi², péi⁴ héi³ dai⁶ bin³ yêng¹ keb⁶ ga¹ yen⁴.",
            mandarin: "許多時候回到家裏，脾氣大變殃及家人。",
            audio: ""
          },
          {
            cantonese: "加上港男中意「死撐唔求人」嘅個性，好容易出問題。",
            pinyin: "Ga¹ sêng⁶⁻² gong² nam⁴ zung¹ yi³ “séi² cang³ m⁴ keo⁴ yen⁴” gé³ go³ xing³, hou² yung⁴ yi⁶ cêd¹ men⁶ tei⁴.",
            mandarin: "加上香港男性愛「硬撐不求人」的習性，很容易出問題。",
            audio: ""
          },
          {
            cantonese: "雖則「拚搏」長久以嚟被視為香港精神，但係橡筋拉得太緊亦會斷，所以適當放鬆非常重要，包括積極地將減壓當作生活一部分。",
            pinyin: "Sêu¹ zeg¹ “ping³ bog³” cêng⁴ geo² yi⁵ lei⁴ béi⁶ xi⁶ wei⁴ Hêng¹ Gong² jing¹ sen⁴, dan⁶ hei⁶ zêng⁶ gen¹ lai¹ deg¹ tai³ gen² yig⁶ wui⁵ tün⁵, so² yi⁵ xig¹ dong³ fong³ sung¹ féi¹ sêng⁴ zung⁶ yiu³, bao¹ kud³ jig¹ gig⁶ déi⁶ zêng¹ gam² ngad³ dong³ zog³ seng¹ wud⁶ yed¹ bou⁶ fen⁶.",
            mandarin: "雖然「拚搏」長久以來被視為香港精神，但是橡皮筋拉得太緊也會斷，所以適當放鬆非常重要，包括積極地把減壓當作生活一部分。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "通街走糴",
          pinyin: "tung¹ gai¹ zeo² deg⁶",
          pos: "謂詞結構",
          senses: [
            {
              meaning: "四處奔波",
              examples: [{ cantonese: "通街走糴無非係為嗰兩餐。", mandarin: "四處奔波無非是為了糊口。" }]
            }
          ],
          audio: ""
        },
        {
          word: "使",
          pinyin: "sei²",
          pos: "動詞",
          senses: [
            {
              meaning: "花（錢）",
              examples: [
                { cantonese: "一個月淨食飯都要使成三千蚊。", mandarin: "一個月光吃飯也得花上三千塊錢。" },
                { cantonese: "你唔好咁大使呀，睇住嚟使。", mandarin: "你別亂花錢，省着點兒。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "濕滯",
          pinyin: "seb¹ zei⁶",
          pos: "形容詞",
          senses: [
            {
              meaning: "麻煩",
              examples: [{ cantonese: "老闆又拖糧，真夠晒濕滯。", mandarin: "老闆又遲發工資，這下子麻煩極了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "中佬",
          pinyin: "zung¹ lou²",
          pos: "謔稱",
          senses: [
            {
              meaning: "中年人",
              examples: [{ cantonese: "你都近五張嘢啦，中佬一個。", mandarin: "你也快五十歲了，步入中年了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "爆煲",
          pinyin: "bao³ bou¹",
          pos: "固化動詞",
          senses: [
            {
              meaning: "喻指承受不了，精神崩潰",
              examples: [{ cantonese: "盡量多休息，舒緩壓力，千祈唔好爆煲。", mandarin: "盡量多休息，舒緩壓力，千萬別自我控制不了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "噉囉",
          pinyin: "gem² lo¹",
          pos: "句末助詞",
          senses: [
            {
              meaning: "什麼的（用於列舉）",
              examples: [{ cantonese: "譬如講，行吓山，游吓水噉囉。", mandarin: "譬如說，在山裏走走，游游泳什麼的。" }]
            }
          ],
          audio: ""
        },
        {
          word: "嗰",
          pinyin: "go²",
          pos: "限定詞",
          senses: [
            {
              meaning: "用在數字前面，嫌少",
              examples: [
                { cantonese: "賺嗰幾百蚊，有鬼用咩！", mandarin: "賺那幾百塊錢，有屁用！" },
                { cantonese: "得嗰幾條友，做唔到嘢個噃。", mandarin: "只有那麼幾個人，幹不了事兒的。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "至好噃",
          pinyin: "ji³ hou² bo³",
          pos: "謂詞結構",
          senses: [
            {
              meaning: "用於句末，表示提醒",
              examples: [
                { cantonese: "今日有雨，帶番把遮至好噃。", mandarin: "今天有雨，帶把雨傘吧。" },
                { cantonese: "你叫佢等埋我哋至好噃。", mandarin: "你讓他最好等等我們。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "呻",
          pinyin: "sen³",
          pos: "動詞",
          senses: [
            {
              meaning: "埋怨",
              examples: [
                { cantonese: "你成日喺度呻有乜用啫，做吓嘢好過。", mandarin: "你整天埋怨這埋怨那，有什麼用？幹點兒活兒吧。" },
                { cantonese: "你一個月薪水成三萬幾銀，仲呻窮？", mandarin: "你一個月工資三萬塊有多，還哭窮？" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "補水",
          pinyin: "bou² sêu²",
          pos: "動詞",
          senses: [
            {
              meaning: "補貼",
              examples: [{ cantonese: "呢次加班有冇得補水？", mandarin: "這次加班有補貼嗎？" }]
            }
          ],
          audio: ""
        },
        {
          word: "食檸檬",
          pinyin: "xig⁶ ning⁴ mung¹",
          pos: "動詞",
          senses: [
            {
              meaning: "被無情拒絕",
              examples: [{ cantonese: "聽講李生向梁小姐求婚，食咗檸檬。", mandarin: "聽說李先生向梁小姐求婚，被拒絕了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "炒魷",
          pinyin: "cao² yeo⁴⁻²",
          pos: "動詞",
          senses: [
            {
              meaning: "「炒魷魚」的縮略語；解僱",
              examples: [{ cantonese: "你出差逾期不歸，老闆實炒你魷。", mandarin: "你出差逾期不歸，老闆準解僱你。" }]
            }
          ],
          audio: ""
        },
        {
          word: "冇呢隻歌仔唱",
          pinyin: "mou⁵ ni¹ zég³ go¹ zei² cêng³",
          pos: "固化動詞",
          senses: [
            {
              meaning: "某種做法再也行不通",
              examples: [{ cantonese: "擅自用公款請人食飯，冇呢隻歌仔唱嘞。", mandarin: "擅自用公款請人吃飯，不可能了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "搲晒頭",
          pinyin: "ngao¹ sai³ teo⁴",
          pos: "固化動詞",
          senses: [
            {
              meaning: "莫名其妙",
              examples: [{ cantonese: "聽到佢話辭職，大家都搲晒頭。", mandarin: "聽聞他說辭職，大家都大惑不解，莫名其妙。" }]
            }
          ],
          audio: ""
        },
        {
          word: "講笑搵第樣",
          pinyin: "gong² xiu³ wen² dei⁶ yêng⁶⁻²",
          pos: "固化動詞",
          senses: [
            {
              meaning: "提醒某人得嚴肅對待某事",
              examples: [{ cantonese: "喂，你噉講唔掂，講笑搵第樣噃。", mandarin: "喂，你這樣講不對，這可不能開玩笑。" }]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "點叫老細加薪",
          fullAudio: "audio/16-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "喂，你睇今年公司會唔會加薪吖嗱？",
              pinyin: "Wei³, néi⁵ tei² gem¹ nin⁴ gung¹ xi¹ wui⁵ m⁴ wui⁵ ga¹ sen¹ a¹ na⁴?",
              mandarin: "喂，你看今年公司會不會加薪？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "好難講。但係，如果你自問為公司立吓咗汗馬功勞，主動爭取加薪，又未嘗不可。",
              pinyin: "Hou² nan⁴ gong². Dan⁶ hei⁶, yu⁴ guo² néi⁵ ji⁶ men⁶ wei⁶ gung¹ xi¹ leb⁶ ha⁵ zo² hon⁶ ma⁵ gung¹ lou⁴, ju² dung⁶ zeng¹ cêu² ga¹ sen¹, yeo⁶ méi⁶ sêng⁴ bed¹ ho².",
              mandarin: "很難說。但是，如果你自問為公司立下了汗馬功勞，主動爭取加薪，完全可以嘗試一下。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "噉又係，諗諗自己值唔值得加薪先。",
              pinyin: "Gem² yeo⁶ hei⁶, nem² nem² ji⁶ géi² jig⁶ m⁴ jig⁶ deg¹ ga¹ sen¹ xin¹.",
              mandarin: "那是，首先考慮一下自己是否值得加薪。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "譬如講，有冇大嘅貢獻呀，一個人做幾個人嘅嘢呀，經常出差或者持續加班呀噉囉。",
              pinyin: "Péi³ yu⁴ gong², yeo⁵ mou⁵ dai⁶ gé³ gung³ hin³ a³, yed¹ go³ yen⁴ zou⁶ géi² go³ yen⁴ gé³ yé⁵ a³, ging¹ sêng⁴ cêd¹ cai¹ wag⁶ zé² qi⁴ zug⁶ ga¹ ban¹ a³ gem² lo¹.",
              mandarin: "譬如說，有沒有突出貢獻呀，一個人頂幾個人工作呀，經常出差或者持續加班等等。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "係吖，我哋幫公司賺到錢，雖然係加嗰幾百蚊，但係都會提升吓士氣。",
              pinyin: "Hei⁶ a¹, ngo⁵ déi⁶ bong¹ gung¹ xi¹ zan⁶ dou³⁻² qin⁴⁻², sêu¹ yin⁴ hei⁶ ga¹ go² géi² bag³ men¹, dan⁶ hei⁶ dou¹ wui⁵ tei⁴ xing¹ ha⁵ xi⁶ héi³.",
              mandarin: "對了，我們替公司賺了錢，雖然只是那幾百塊，但畢竟會提升一下士氣。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "又或者而家嘅薪酬明顯低於市場同業水平，又或者公司賺咗大錢呀。",
              pinyin: "Yeo⁶ wag⁶ zé² yi⁴ ga¹ gé³ sen¹ ceo⁴ ming⁴ hin² dei¹ yu¹ xi⁵ cêng⁴ tung⁴ yib⁶ sêu² ping⁴, yeo⁶ wag⁶ zé² gung¹ xi¹ zan⁶ zo² dai⁶ qin⁴⁻² a³.",
              mandarin: "又或者現在的薪酬明顯低於市場同業水平，又或者公司盈利可觀呀。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "我覺得中國人做老細同鬼佬做老細嘅反應唔同個噃。",
              pinyin: "Ngo⁵ gog³ deg¹ Zung¹ Guog³ yen⁴ zou⁶ lou⁵ sei³ tung⁴ guei² lou² zou⁶ lou⁵ sei³ gé³ fan² ying³ m⁴ tung⁴ go³ bo³.",
              mandarin: "我覺得中國人當老闆和老外當老闆的反應是不同的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "係呀，中國人做老細你要婉轉啲，鬼佬做老細你就不妨直接講。",
              pinyin: "Hei⁶ a³, Zung¹ Guog³ yen⁴ zou⁶ lou⁵ sei³ néi⁵ yiu³ yun² jun² di¹, guei² lou² zou⁶ lou⁵ sei³ néi⁵ zeo⁶ bed¹ fong⁴ jig⁶ jib³ gong².",
              mandarin: "對，中國人當老闆你要委婉一點，老外當老闆你就不妨直說。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "如果今年仲冇得加薪，唔排除搵工跳槽㗎。",
              pinyin: "Yu⁴ guo² gem¹ nin⁴ zung⁶ mou⁵ deg¹ ga¹ sen¹, m⁴ pai⁴ cêu⁴ wen² gung¹ tiu³ cou⁴ ga³.",
              mandarin: "如果今年還加不了薪，我另找工作跳槽算了。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "你鋪好晒後路至好噃，唔好喺老細面前威脅辭職。",
              pinyin: "Néi⁵ pou¹ hou² sai³ heo⁶ lou⁶ ji³ hou² bo³, m⁴ hou² hei² lou⁵ sei³ min⁶ qin⁴ wei¹ hib³ qi⁴ jig¹.",
              mandarin: "你得完全鋪好後路再說，不要在老闆面前威脅辭職。",
              audio: ""
            }
          ]
        },
        {
          title: "打工仔嘅新文化",
          fullAudio: "audio/16-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "琴晚同一個老闆朋友食飯，佢喺度呻新一代打工文化同過往有好大分別嘞。",
              pinyin: "Kem⁴ man⁵ tung⁴ yed¹ go³ lou⁵ ban² peng⁴ yeo⁵ xig⁶ fan⁶, kêu⁵ hei² dou⁶ sen³ sen¹ yed¹ doi⁶ da² gung¹ men⁴ fa³ tung⁴ guo³ wong⁵ yeo⁵ hou² dai⁶ fen¹ bid⁶ leg³.",
              mandarin: "昨晚跟一個老闆朋友吃飯，他不斷抱怨說新一代打工文化跟以前有很大的分別了。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "而家啲後生仔同我哋諗嘅真係唔同。",
              pinyin: "Yi⁴ ga¹ di¹ heo⁶ sang¹ zei² tung⁴ ngo⁵ déi⁶ nem² gé³ zen¹ hei⁶ m⁴ tung⁴.",
              mandarin: "現在那些年輕人跟我們想的的確不同。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "嗱，我朋友試過補水叫下屬加班。個下屬居然請佢食檸檬，仲話我畀番錢你，唔加。",
              pinyin: "Na⁴, ngo⁵ peng⁴ yeo⁵ xi³ guo³ bou² sêu² giu³ ha⁶ sug⁶ ga¹ ban¹. Go³ ha⁶ sug⁶ gêu¹ yin⁴ céng² kêu⁵ xig⁶ ning⁴ mung¹, zung⁶ wa⁶ ngo⁵ béi² fan¹ qin⁴⁻² néi⁵, m⁴ ga¹.",
              mandarin: "喏，我朋友曾經加錢叫下屬加班，那個下屬竟然一口拒絕，還說我給回你錢，不加班。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "佢哋唔係淨係睇人工㗎嘞。錢之外，仲要追求生活平衡啦，多啲同家人相處嘅時間啦。",
              pinyin: "Kêu⁵ déi⁶ m⁴ hei⁶ jing⁶ hei⁶ tei² yen⁴ gung¹ ga³ leg³. Qin⁴⁻² ji¹ ngoi⁶, zung⁶ yiu³ zêu¹ keo⁴ seng¹ wud⁶ ping⁴ heng⁴ la¹, do¹ di¹ tung⁴ ga¹ yen⁴ sêng¹ qu² gé³ xi⁴ gan¹ la¹.",
              mandarin: "他們不是光看工資的了。錢之外，還要追求生活平衡啦，多點兒跟家人相處的時間啦。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "舊時打工仔非常着重前景同發展，有得升職就好開心。",
              pinyin: "Geo⁶ xi⁴ da² gung¹ zei² féi¹ sêng⁴ zêg⁶ zung⁶ qin⁴ ging² tung⁴ fad³ jin², yeo⁵ deg¹ xing¹ jig¹ zeo⁶ hou² hoi¹ sem¹.",
              mandarin: "以往打工仔非常着重前景和發展，有升職機會就好滿意。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "係呀，有時仲因為想賺多啲錢自動加班。經濟唔順景，有人自願減薪，希望唔好被炒魷。",
              pinyin: "Hei⁶ a³, yeo⁵ xi⁴ zung⁶ yen¹ wei⁶ sêng² zan⁶ do¹ di¹ qin⁴⁻² ji⁶ dung⁶ ga¹ ban¹. Ging¹ zei³ m⁴ sên⁶ ging², yeo⁵ yen⁴ ji⁶ yun⁶ gam² sen¹, héi¹ mong⁶ m⁴ hou² béi⁶ cao² yeo⁴⁻².",
              mandarin: "對呀，有時還因為想多賺點兒錢自動加班。經濟不好，有人自願減薪，希望別給解僱。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "而家冇呢隻歌仔唱嘞。有人甚至畀佢升，佢都寧願唔升。我朋友直情搲晒頭。",
              pinyin: "Yi⁴ ga¹ mou⁵ ni¹ zég³ go¹ zei² cêng³ leg³. Yeo⁵ yen⁴ sem⁶ ji³ béi² kêu⁵ xing¹, kêu⁵ dou¹ ning⁴ yun⁶ m⁴ xing¹. Ngo⁵ peng⁴ yeo⁵ jig⁶ qing⁴ ngao¹ sai³ teo⁴.",
              mandarin: "現在沒這麼回事了。有人甚至讓他升職，他都寧願不升。我朋友真的無法理解。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "啲人好識計數㗎。升職即係工作多咗，責任大咗，人工又先加得少少。講笑搵第樣嘞。",
              pinyin: "Di¹ yen⁴ hou² xig¹ gei³ sou³ ga³. Xing¹ jig¹ jig¹ hei⁶ gung¹ zog³ do¹ zo², zag³ yem⁶ dai⁶ zo², yen⁴ gung¹ yeo⁶ xin¹ ga¹ deg¹ xiu² xiu². Gong² xiu³ wen² dei⁶ yêng⁶⁻² leg³.",
              mandarin: "他們很會計算的。升職就是工作多了，責任大了，而工資增加不多。別開這個玩笑了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "係噃，工作多咗，責任大咗，時間長咗，好難用銀紙嚟計算噃。",
              pinyin: "Hei⁶ bo³, gung¹ zog³ do¹ zo², zag³ yem⁶ dai⁶ zo², xi⁴ gan¹ cêng⁴ zo², hou² nan⁴ yung⁶ ngen⁴ ji² lei⁴ gei³ xun³ bo³.",
              mandarin: "那是，工作多了，責任大了，時間長了，很難用鈔票來計算的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "係囉。睇吓你哋做老闆嘅點樣同員工溝通嘞。",
              pinyin: "Hei⁶ lo¹. Tei² ha⁵ néi⁵ déi⁶ zou⁶ lou⁵ ban² gé³ dim² yêng⁶⁻² tung⁴ yun⁴ gung¹ keo¹ tung¹ leg³.",
              mandarin: "那就要看你們當老闆的如何跟員工溝通了。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "檸檬茶",
        intro: "2007 年，香港中學公開考試的中文作文試題只有三個字：「檸檬茶」。這充分說明檸檬茶並不是一般飲料那麼簡單。檸檬在香港的奇遇從與美國的可口可樂邂逅開始。茶餐廳的「檸樂」是最最經典的飲料，衍生出一個龐大的家族：",
        items: [
          { term: "凍檸樂", desc: "可樂裏面加檸檬片，冰鎮口味更佳。" },
          { term: "凍檸茶", desc: "與紅茶相配。" },
          { term: "凍檸水", desc: "檸檬加糖漿兌水。" },
          { term: "凍檸蜜", desc: "與西洋菜蜜相配。" },
          { term: "凍檸七", desc: "與美國的「七喜」汽水相配。" },
          { term: "凍檸賓", desc: "與英國的「利賓納」果汁相配，等等。" }
        ],
        outro: ""
      }
    },

    // ==================== 第 17 課：馬照跑（已完整填寫） ====================
    {
      id: 17,
      topic: "娛樂",
      title: "馬照跑",
      pinyinTitle: "Ma⁵ Jiu³ Pao²",

      leadSentence: {
        cantonese: "正係「馬照跑」就構成香港文化嘅一個重要部分。",
        mandarin: "所謂「馬照跑」就構成香港文化的一個重要部分。"
      },

      // 1. 課文（12 句）
      text: {
        fullAudio: "audio/17-1.mp3",
        sentences: [
          {
            cantonese: "香港跑馬，除咗七、八月份歇暑之外，一年三季，一週三次。",
            pinyin: "Hêng¹ Gong² pao² ma⁵, cêu⁴ zo² ced¹, bad³ yud⁶ fen⁶ hid³ xu² ji¹ ngoi⁶, yed¹ nin⁴ sam¹ guei³, yed¹ zeo¹ sam¹ qi³.",
            mandarin: "香港賽馬，除了七、八月份歇夏之外，一年三季，一週三次。",
            audio: ""
          },
          {
            cantonese: "跑馬嗰日，香港社會嘅生活脈搏明顯地加快。",
            pinyin: "Pao² ma⁵ go² yed⁶, Hêng¹ Gong² sé⁵ wui⁶⁻² gé³ seng¹ wud⁶ meg⁶ bog³ ming⁴ hin² déi⁶ ga¹ fai³.",
            mandarin: "賽馬那天，香港社會的生活脈搏明顯地加快。",
            audio: ""
          },
          {
            cantonese: "數以萬計嘅馬迷一齊湧向馬場，唔理係西裝革履、牛記笠記都期待住馬仔生性，期待住刀仔鋸大樹嘅奇跡出現。",
            pinyin: "Sou³ yi⁵ man⁶ gei³ gé³ ma⁵ mei⁴ yed¹ cei⁴ yung² hêng³ ma⁵ cêng⁴, m⁴ léi⁵ hei⁶ sei¹ zong¹ gag³ léi⁵, ngeo⁴ géi³ leb¹ géi³ dou¹ kéi⁴ doi⁶ ju⁶ ma⁵ zei² sang¹ xing³, kéi⁴ doi⁶ ju⁶ dou¹ zei² gê³ dai⁶ xu⁶ gé³ kéi⁴ jig¹ cêd¹ yin⁶.",
            mandarin: "數以萬計的馬迷一起湧向馬場。不管是西裝革履或平民打扮都期待着下了賭注的馬會勝出，期待着以小本博取大利的奇跡出現。",
            audio: ""
          },
          {
            cantonese: "到到閘門一開，馬迷嘅心就跟住馬蹄嗒嗒聲一齊跳動，忘形之時真係老竇姓乜都唔記得。",
            pinyin: "Dou³ dou³ zab⁶ mun⁴ yed¹ hoi¹, ma⁵ mei⁴ gé³ sem¹ zeo⁶ gen¹ ju⁶ ma⁵ tei⁴ deg¹ deg¹ séng¹ yed¹ cei⁴ tiu³ dung⁶, mong⁴ ying⁴ ji¹ xi⁴ zen¹ hei⁶ lou⁵ deo⁶ xing³ med¹ dou¹ m⁴ géi³ deg¹.",
            mandarin: "等到閘門一開，馬迷的心就跟着馬蹄嗒嗒聲一齊跳動，緊張之餘忘乎所以。",
            audio: ""
          },
          {
            cantonese: "總之，差唔多成個香港都畀「有馬則生，冇馬則死」嘅心態所麻醉。",
            pinyin: "Zung² ji¹, ca¹ m⁴ do¹ séng⁴ go³ Hêng¹ Gong² dou¹ béi² “yeo⁵ ma⁵ zeg¹ seng¹, mou⁵ ma⁵ zeg¹ séi²” gé³ sem¹ tai³ so² ma⁴ zêu³.",
            mandarin: "總之，差不多整個香港都被「有馬則生，無馬則死」的心態所麻醉。",
            audio: ""
          },
          {
            cantonese: "一場賽事落嚟，當然有輸有贏。",
            pinyin: "Yed¹ cêng⁴ coi³ xi⁶ log⁶ lei⁴, dong¹ yin⁴ yeo⁵ xu¹ yeo⁵ yéng⁴.",
            mandarin: "一場賽事下來，當然有輸有贏。",
            audio: ""
          },
          {
            cantonese: "但正所謂小數怕長計，成年累月噉計實則係輸多贏少。",
            pinyin: "Dan⁶ jing³ so² wei⁶ xiu² sou³ pa³ cêng⁴ gei³, séng⁴ nin⁴ lêu⁶ yud⁶ gem² gei³ sed⁶ zeg¹ hei⁶ xu¹ do¹ yéng⁴ xiu².",
            mandarin: "可是，小數目累加起來不得了，到頭來還是輸多贏少。",
            audio: ""
          },
          {
            cantonese: "嚟掘草皮嘅馬迷更多係嚟鋪草皮就真。",
            pinyin: "Lei⁴ gued⁶ cou² péi⁴ gé³ ma⁵ mei⁴ geng³ do¹ hei⁶ lei⁴ pou¹ cou² péi⁴ zeo⁶ zen¹.",
            mandarin: "到馬場來想撈一筆的馬迷，往往是輸家。",
            audio: ""
          },
          {
            cantonese: "你冇聽過噉嘅歌仔咩？",
            pinyin: "Néi⁵ mou⁵ téng¹ guo³ gem² gé³ go¹ zei² mé¹?",
            mandarin: "你聽見過這樣的歌詞沒有？",
            audio: ""
          },
          {
            cantonese: "「輸完又嚟賭過。」",
            pinyin: "“Xu¹ yun⁴ yeo⁶ lei⁴ dou² guo³.”",
            mandarin: "「輸了再賭。」",
            audio: ""
          },
          {
            cantonese: "噉，跑馬就仍然緊緊吸引住眾多嘅香港人。",
            pinyin: "Gem², pao² ma⁵ zeo⁶ ying⁴ yin⁴ gen² gen² keb¹ yen⁵ ju⁶ zung³ do¹ gé³ Hêng¹ Gong² yen⁴.",
            mandarin: "那麼，賽馬就仍然緊緊地吸引着眾多的香港人。",
            audio: ""
          },
          {
            cantonese: "正係「馬照跑」就構成香港文化嘅一個重要部分。",
            pinyin: "Jing³ hei⁶ “ma⁵ jiu³ pao²” zeo⁶ keo³ xing⁴ Hêng¹ Gong² men⁴ fa³ gé³ yed¹ go³ zung⁶ yiu³ bou⁶ fen⁶.",
            mandarin: "所謂「馬照跑」就構成香港文化的一個重要部分。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "牛記笠記",
          pinyin: "ngeo⁴ géi³ leb¹ géi³",
          pos: "並列名詞",
          senses: [
            {
              meaning: "指牛仔褲、T 恤衫（大眾化穿着）",
              examples: [{ cantonese: "假日出去玩，牛記笠記至舒服。", mandarin: "假日外出遊玩，穿牛仔褲、T 恤衫最舒服。" }]
            }
          ],
          audio: ""
        },
        {
          word: "馬仔",
          pinyin: "ma⁵ zei²",
          pos: "名詞",
          senses: [
            {
              meaning: "特指下了賭注的馬匹",
              examples: [{ cantonese: "下一場我買咗兩隻馬仔。", mandarin: "下一場我賭兩匹馬。" }]
            }
          ],
          audio: ""
        },
        {
          word: "生性",
          pinyin: "sang¹ xing³",
          pos: "形容詞",
          senses: [
            {
              meaning: "獲勝機會大",
              examples: [{ cantonese: "希望我啲馬仔生生性性。", mandarin: "希望我買的馬能勝出，讓我有所斬獲。" }]
            }
          ],
          audio: ""
        },
        {
          word: "刀仔鋸大樹",
          pinyin: "dou¹ zei² gê³ dai⁶ xu⁶",
          pos: "習用語",
          senses: [
            {
              meaning: "以小財博取大利",
              examples: [{ cantonese: "六合彩我都買過，刀仔鋸大樹噉啦。", mandarin: "六合彩我偶爾也買，希望以小錢得大彩。" }]
            }
          ],
          audio: ""
        },
        {
          word: "老竇姓乜都唔記得",
          pinyin: "lou⁵ deo⁶ xing³ med¹ dou¹ m⁴ géi³ deg¹",
          pos: "固化結構",
          senses: [
            {
              meaning: "形容高興萬分，控制不住自己（連父親姓什麼也忘了）",
              examples: [{ cantonese: "第一次買馬仔就中咗大獎，直情老竇姓乜都唔記得。", mandarin: "第一次賭馬就得了大獎，高興得實在控制不住自己。" }]
            }
          ],
          audio: ""
        },
        {
          word: "小數怕長計",
          pinyin: "xiu² sou³ pa³ cêng⁴ gei³",
          pos: "固化結構",
          senses: [
            {
              meaning: "喻指花錢積少成多",
              examples: [{ cantonese: "返工放工日日車費卅皮，一個月就成千蚊，小數怕長計噃。", mandarin: "上班下班天天車費三十塊，一個月下來差不多一千塊，真是加起來就受不了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "草皮",
          pinyin: "cou² péi⁴",
          pos: "名詞",
          senses: [
            {
              meaning: "借指賽馬場的草地",
              examples: [
                { cantonese: "想嚟掘多少草皮咧，冇咁易。", mandarin: "想來贏取多少吧，沒那麼容易（掘草皮＝賽馬贏錢）。" },
                { cantonese: "今晚又係嚟鋪草皮嘞。", mandarin: "今晚又輸了錢了（鋪草皮＝賽馬輸錢）。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "就真",
          pinyin: "zeo⁶ zen¹",
          pos: "謂詞結構",
          senses: [
            {
              meaning: "用於反駁上文的說法",
              examples: [{ cantonese: "唔係我，係佢就真。", mandarin: "可不是我，是他，沒錯。" }]
            }
          ],
          audio: ""
        },
        {
          word: "金多寶",
          pinyin: "gem¹ do¹ bou²",
          pos: "名詞",
          senses: [
            {
              meaning: "可觀的獎池",
              examples: [{ cantonese: "今晚金多寶噃，博吓咧？", mandarin: "今晚的獎池特別豐富，怎麼樣，買張彩票，碰碰運氣。" }]
            }
          ],
          audio: ""
        },
        {
          word: "邊有咁大隻蛤乸隨街跳",
          pinyin: "bin¹ yeo⁵ gem³ dai⁶ zég³ gab³ na² cêu⁴ gai¹ tiu³",
          pos: "習用語",
          senses: [
            {
              meaning: "天下沒有那麼便宜的事兒",
              examples: [{ cantonese: "噉就賺到第一桶金？邊有咁大隻蛤乸隨街跳㗎？", mandarin: "這樣就賺取了第一桶金？天下哪有這麼便宜的事兒。" }]
            }
          ],
          audio: ""
        },
        {
          word: "把鬼",
          pinyin: "ba² guei²",
          pos: "感歎語",
          senses: [
            {
              meaning: "沒用",
              examples: [{ cantonese: "要嚟把鬼！", mandarin: "要來幹嗎？沒用！" }]
            }
          ],
          audio: ""
        },
        {
          word: "錢財身外物",
          pinyin: "qin⁴ coi⁴ sen¹ ngoi⁶ med⁶",
          pos: "俗語",
          senses: [
            {
              meaning: "錢財乃浮雲的東西，用不着刻意去追求",
              examples: [{ cantonese: "有錢又點啫？錢財身外物吖嘛。", mandarin: "有錢又如何？不要把金錢看得太重。" }]
            }
          ],
          audio: ""
        },
        {
          word: "夠皮",
          pinyin: "geo³ péi⁴⁻²",
          pos: "動詞",
          senses: [
            {
              meaning: "足夠",
              examples: [{ cantonese: "五千蚊，夠皮未？", mandarin: "五千塊錢，夠了嗎？" }]
            }
          ],
          audio: ""
        },
        {
          word: "話啫",
          pinyin: "wa⁶ zé¹",
          pos: "副詞結構",
          senses: [
            {
              meaning: "雖然如此",
              examples: [{ cantonese: "話啫，佢係你阿媽嚟㗎嘛。", mandarin: "不管怎樣，她是你母親。" }]
            }
          ],
          audio: ""
        },
        {
          word: "入煞擋煞化煞",
          pinyin: "yeb⁶ sad³ dong² sad³ fa³ sad³",
          pos: "煞：名詞",
          senses: [
            {
              meaning: "煞，風水上指禍害",
              examples: [{ cantonese: "風水嘅嘢，無非講入煞、擋煞同化煞。", mandarin: "風水之道關乎如何提防禍害產生，防止禍害作亂以及把禍害消除。" }]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "六合彩",
          fullAudio: "audio/17-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "今晚六合彩有金多寶噃，唔買啲嚟玩吓？",
              pinyin: "Gem¹ man⁵ lug⁶ heb⁶ coi² yeo⁵ gem¹ do¹ bou² bo³, m⁴ mai⁵ di¹ lei⁴ wan² ha⁵?",
              mandarin: "今晚六合彩有金多寶哪，買幾張來碰碰運氣吧。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "你睇我有冇橫財命吖嗱？",
              pinyin: "Néi⁵ tei² ngo⁵ yeo⁵ mou⁵ wang⁴ coi⁴ méng⁶ a¹ na⁴?",
              mandarin: "你看我有沒有發橫財的運氣？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "六合彩係平等嘅，人人都有中獎機會。",
              pinyin: "Lug⁶ heb⁶ coi² hei⁶ ping⁴ deng² gé³, yen⁴ yen⁴ dou¹ yeo⁵ zung³ zêng² géi¹ wui⁶.",
              mandarin: "六合彩是平等的，每人都有中獎機會。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "講係噉講囉，49 選 6，仲要加埋個特別號碼喎。邊有咁大隻蛤乸隨街跳㗎？",
              pinyin: "Gong² hei⁶ gem² gong² lo¹, séi³ seb⁶ geo² xun² lug⁶, zung⁶ yiu³ ga¹ mai⁴ go³ deg⁶ bid⁶ hou⁶ ma⁵ wo³. Bin¹ yeo⁵ gem³ dai⁶ zég³ gab³ na² cêu⁴ gai¹ tiu³ ga³?",
              mandarin: "說是這樣說，49 選 6，而且還得加上個特別號碼。哪有那麼便宜的事情哪。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "你命水唔好咋嘛。六合彩四呀幾年創造咗成 400 名千萬富翁㗎。",
              pinyin: "Néi⁵ méng⁶ sêu² m⁴ hou² za³ ma³. Lug⁶ heb⁶ coi² séi³ a⁶ géi² nin⁴ cong³ zou⁶ zo² séng⁴ séi³ bag³ ming⁴ qin¹ man⁶ fu³ yung¹ ga³.",
              mandarin: "你命運不佳罷了。六合彩四十多年創造了超過 400 名千萬富翁。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "攞咁多錢嚟把鬼咩？橫財歸橫財，聽講好多中咗頭獎嘅都冇改變到原來嘅生活同工作。",
              pinyin: "Lo² gem³ do¹ qin⁴⁻² lei⁴ ba² guei² mé¹? Wang⁴ coi⁴ guei¹ wang⁴ coi⁴, téng¹ gong² hou² do¹ zung³ zo² teo⁴ zêng² gé³ dou¹ mou⁵ goi² bin³ dou³⁻² yun⁴ loi⁴ gé³ seng¹ wud⁶ tung⁴ gung¹ zog³.",
              mandarin: "要那麼些錢來幹嘛？橫財還橫財，聽說許多中了頭獎的都沒有改變原來的生活和工作。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "啱，錢財身外物。又唔帶得走嘅。留畀子孫，分分鐘害咗佢哋添。",
              pinyin: "Ngam¹, qin⁴ coi⁴ sen¹ ngoi⁶ med⁶. Yeo⁶ m⁴ dai³ deg¹ zeo² gé³. Leo⁴ béi² ji² xun¹, fen¹ fen¹ zung¹ hoi⁶ zo² kêu⁵ déi⁶ tim¹.",
              mandarin: "對，錢財乃身外物。人死了帶不走的。留給下一代，會害了他們的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "不過，我仲係中意輪到我中獎。唔使太多，百零萬夠皮。",
              pinyin: "Bed¹ guo³, ngo⁵ zung⁶ hei⁶ zung¹ yi³ lên⁴ dou³ ngo⁵ zung³ zêng². M⁴ sei² tai³ do¹, bag³ léng⁴ man⁶ geo³ péi⁴⁻².",
              mandarin: "不過，我還是喜歡輪到我中獎。用不了太多，一百多萬足夠了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "點呀，百零萬同老婆去一趟環球旅行噉啊？",
              pinyin: "Dim² a³, bag³ léng⁴ man⁶ tung⁴ lou⁵ po⁴ hêu³ yed¹ tong³ wan⁴ keo⁴ lêu⁵ heng⁴ gem² a⁴?",
              mandarin: "怎麼，拿着一百多萬陪老婆去一趟環球旅行是吧？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "冇錯。報答吓老婆係應該嘅。",
              pinyin: "Mou⁵ co³. Bou³ dab³ ha⁵ lou⁵ po⁴ hei⁶ ying¹ goi¹ gé³.",
              mandarin: "沒錯。報答一下老婆是應該的。",
              audio: ""
            }
          ]
        },
        {
          title: "風水",
          fullAudio: "audio/17-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "香港滙豐銀行喺港島中環嗰對銅獅子造型十分威猛噃。",
              pinyin: "Hêng¹ Gong² Wui⁶ Fung¹ Ngen⁴ Hong⁴ hei² Gong² Dou² Zung¹ Wan⁴ go² dêu³ tung⁴ xi¹ ji² zou⁶ ying⁴ seb⁶ fen¹ wei¹ mang⁵ bo³.",
              mandarin: "香港滙豐銀行在港島中環那對銅獅子造型十分威猛。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "梗係啦。佢唔單止係藝術品，更重要嘅佢係用嚟擋煞嘅。",
              pinyin: "Geng² hei⁶ la¹. Kêu⁵ m⁴ dan¹ ji² hei⁶ ngei⁶ sêd⁶ ben², geng³ zung⁶ yiu³ gé³ kêu⁵ hei⁶ yung⁶ lei⁴ dong² sad³ gé³.",
              mandarin: "當然了。它不光是藝術品，更重要的它是用來擋煞的。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "乜鬼佬洋行都信風水㗎？",
              pinyin: "Med¹ guei² lou² yêng⁴ hong⁴ dou¹ sên³ fung¹ sêu² ga³?",
              mandarin: "怎麼老外洋行也信風水的？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "風水喺香港好多人信㗎，唔理你係唐人定番鬼。",
              pinyin: "Fung¹ sêu² hei² Hêng¹ Gong² hou² do¹ yen⁴ sên³ ga³, m⁴ léi⁵ néi⁵ hei⁶ tong⁴ yen⁴ ding⁶ fan¹ guei².",
              mandarin: "風水在香港很多人是相信的，不管你是中國人還是外國人。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "唐人就話啫。從生仔到家居佈置、炒股投資甚至升學、選舉都同風水有關。",
              pinyin: "Tong⁴ yen⁴ zeo⁶ wa⁶ zé¹. Cung⁴ sang¹ zei² dou³ ga¹ gêu¹ bou³ ji³, cao² gu² teo⁴ ji¹ sem⁶ ji³ xing¹ hog⁶, xun² gêu² dou¹ tung⁴ fung¹ sêu² yeo⁵ guan¹.",
              mandarin: "中國人就是這樣。從生小孩兒到家居佈置、炒股投資甚至升學、選舉都跟風水有關。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "鬼佬一樣信到十足。嗱，滙豐銀行正正係喺太平山其中一條龍脈嘅穴位度。風水一流。",
              pinyin: "Guei² lou² yed¹ yêng⁶ sên³ dou³ seb⁶ zug¹. Na⁴, Wui⁶ Fung¹ Ngen⁴ Hong⁴ jing³ jing³ hei⁶ hei² Tai³ Ping⁴ San¹ kéi⁴ zung¹ yed¹ tiu⁴ lung⁴ meg⁶ gé³ yud⁶ wei⁶⁻² dou⁶. Fung¹ sêu² yed¹ leo⁴.",
              mandarin: "老外一樣非常相信。喏，滙豐銀行剛好是在太平山其中一條龍脈的穴位上。風水一流。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "同獅子有乜關係先？",
              pinyin: "Tung⁴ xi¹ ji² yeo⁵ med¹ guan¹ hei⁶ xin¹?",
              mandarin: "跟獅子有什麼關係呢？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我都未講完。問題係滙豐正門面海，海光入煞，所以要擺對銅獅子坐鎮擋煞。",
              pinyin: "Ngo⁵ dou¹ méi⁶ gong² yun⁴. Men⁶ tei⁴ hei⁶ Wui⁶ Fung¹ jing³ mun⁴ min⁶ hoi², hoi² guong¹ yeb⁶ sad³, so² yi⁵ yiu³ bai² dêu³ tung⁴ xi¹ ji² zo⁶ zen³ dong² sad³.",
              mandarin: "我還沒講完。問題是滙豐正門面海，海光入煞，所以要擺一對銅獅子坐鎮擋煞。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "呢啲都係信唔信由你嘅啫。",
              pinyin: "Ni¹ di¹ dou¹ hei⁶ sên³ m⁴ sên³ yeo⁴ néi⁵ gé³ zé¹.",
              mandarin: "這些都是信不信由你罷了。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "後門呢，種六樖棕櫚樹，叫做化煞催財噉話喎。",
              pinyin: "Heo⁶ mun⁴ né¹, zung³ lug⁶ po¹ zung¹ lêu⁵ xu⁶, giu³ zou⁶ fa³ sad³ cêu¹ coi⁴ gem² wa⁶ wo³.",
              mandarin: "後門呢，種六棵棕櫚樹，算是化煞催生財運。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "跑馬用語",
        intro: "香港跑馬到而家都跑咗百幾年嘞，逐漸形成咗成套嘅社會文化共識。首先，跑馬唔係簡單嘅賭博，要做功課㗎。馬嘅家族史、佢嘅脾性、體態、戰績同埋佢同人嘅配合規律唔能夠知啲唔知啲㗎。第二，跑馬唔係單純嘅體育競技，佢係嘉年華，大家齊齊享受。第三，跑馬有輸有贏，都係無形中支持咗香港嘅慈善事業。所以，作為普通老百姓，學識一啲跑馬嘅詞語係好自然嘅。",
        items: [
          {
            term: "漏閘",
            desc: "按理閘門一開，馬匹即往前奔跑。「漏閘」，即馬匹沒有掐着點跑出而輸在起跑線上。"
          },
          {
            term: "馬膽",
            desc: "指同組馬匹中成績可作參考之用的。",
            example: "「呢隻馬狀態非常好，可以做馬膽。」"
          },
          {
            term: "馬鼻",
            desc: "指以十分接近的距離（一個馬鼻之差）輸給對手。",
            example: "「輸畀七號馬馬鼻得亞軍。」"
          },
          {
            term: "沙地 ／ 草地",
            desc: "沙地，即沙地賽程；草地，即草地賽程。",
            example: "「呢隻馬先跑沙地 1500 米，後跑草地 1350 米，都唔錯。」"
          },
          {
            term: "開齋",
            desc: "指第一次獲勝。",
            example: "「佢隻馬卒之上禮拜六跑夜馬開齋。」（他的馬終於在上星期六夜場賽事中第一次獲勝。）"
          }
        ],
        outro: ""
      }
    },

    // ==================== 第 18 課：投資有道（已完整填寫） ====================
    {
      id: 18,
      topic: "投資",
      title: "投資有道",
      pinyinTitle: "Teo⁴ Ji¹ Yeo⁵ Dou⁶",

      leadSentence: {
        cantonese: "投資同投機唔同，係要做功課嘅。",
        mandarin: "投資和投機不同，是要做功課的。"
      },

      // 1. 課文（13 句）
      text: {
        fullAudio: "audio/18-1.mp3",
        sentences: [
          {
            cantonese: "香港嘅通脹極之嚴重。",
            pinyin: "Hêng¹ Gong² gé³ tung¹ zêng³ gig⁶ ji¹ yim⁴ zung⁶.",
            mandarin: "香港的通脹非常嚴重。",
            audio: ""
          },
          {
            cantonese: "投資呢，就係積極創富嘅一種手段。",
            pinyin: "Teo⁴ ji¹ né¹, zeo⁶ hei⁶ jig¹ gig⁶ cong³ fu³ gé³ yed¹ zung² seo² dün⁶.",
            mandarin: "投資呢，就是積極創富的一種手段。",
            audio: ""
          },
          {
            cantonese: "首先要明白嘅，投資同投機唔同。",
            pinyin: "Seo² xin¹ yiu³ ming⁴ bag⁶ gé³, teo⁴ ji¹ tung⁴ teo⁴ géi¹ m⁴ tung⁴.",
            mandarin: "首先要清楚的是，投資和投機不同。",
            audio: ""
          },
          {
            cantonese: "投資，譬如講，炒股或基金買賣，係要做功課嘅，唔能夠道聽途說，用類似賭博嘅心態盲目去馬。",
            pinyin: "Teo⁴ ji¹, péi³ yu⁴ gong², cao² gu² wag⁶ géi¹ gem¹ mai⁵ mai⁶, hei⁶ yiu³ zou⁶ gung¹ fo³ gé³, m⁴ neng⁴ geo³ dou⁶ ting³ tou⁴ xud³, yung⁶ lêu⁶ qi⁵ dou² bog³ gé³ sem¹ tai³ mang⁴ mug⁶ hêu³ ma⁵.",
            mandarin: "投資，譬如說，炒股或者基金買賣，是要做功課的，不能道聽途說，用類似賭博的心態盲目從事。",
            audio: ""
          },
          {
            cantonese: "等到虧損之後先發覺自己搞錯咗。",
            pinyin: "Deng² dou³ kuei¹ xun² ji¹ heo⁶ xin¹ fad³ gog³ ji⁶ géi² gao² co³ zo².",
            mandarin: "等到虧損之後才發覺自己搞錯了。",
            audio: ""
          },
          {
            cantonese: "後生仔仲有時間賺番損失嘅錢，長者分分鐘冇足夠時間轉虧為盈㗎。",
            pinyin: "Heo⁶ sang¹ zei² zung⁶ yeo⁵ xi⁴ gan¹ zan⁶ fan¹ xun² sed¹ gé³ qin⁴⁻², zêng² zé² fen¹ fen¹ zung¹ mou⁵ zug¹ geo³ xi⁴ gan¹ jun² kuei¹ wei⁴ ying⁴ ga³.",
            mandarin: "年輕人還有時間賺回損失的金錢，長者就很可能沒有足夠時間轉虧為盈。",
            audio: ""
          },
          {
            cantonese: "所以，後生仔可以承受高風險，以資金增值為目標，長者最好揀低風險嘅保本策略。",
            pinyin: "So² yi⁵, heo⁶ sang¹ zei² ho² yi⁵ xing⁴ seo⁶ gou¹ fung¹ him², yi⁵ ji¹ gem¹ zeng¹ jig⁶ wei⁴ mug⁶ biu¹, zêng² zé² zêu³ hou² gan² dei¹ fung¹ him² gé³ bou² bun² cag³ lêg⁶.",
            mandarin: "所以，年輕人可以承受高風險，以資金增值為目標，長者最好挑選低風險的保本策略。",
            audio: ""
          },
          {
            cantonese: "行內人士教路，話要注意四點。",
            pinyin: "Hong⁴ noi⁶ yen⁴ xi⁶ gao³ lou⁶, wa⁶ yiu³ ju³ yi³ séi³ dim².",
            mandarin: "行內人士指出，要注意四點。",
            audio: ""
          },
          {
            cantonese: "首先要避免羊群心理，唔好跟實熟人嘅投資決定。",
            pinyin: "Seo² xin¹ yiu³ béi⁶ min⁵ yêng⁴ kuen⁴ sem¹ léi⁵, m⁴ hou² gen¹ sed⁶ sug⁶ yen⁴ gé³ teo⁴ ji¹ küd³ ding⁶.",
            mandarin: "首先要避免羊群心理，不要跟隨熟人的投資決定。",
            audio: ""
          },
          {
            cantonese: "其次，唔好借錢投資。",
            pinyin: "Kéi⁴ qi³, m⁴ hou² zé³ qin⁴⁻² teo⁴ ji¹.",
            mandarin: "其次，不要借貸投資，",
            audio: ""
          },
          {
            cantonese: "因為唔係次次投資都能獲利，還錢嘅計算方式煩過梵蒂岡。",
            pinyin: "Yen¹ wei⁶ m⁴ hei⁶ qi³ qi³ teo⁴ ji¹ dou¹ neng⁴ wog⁶ léi⁶, wan⁴ qin⁴⁻² gé³ gei³ xun³ fong¹ xig¹ fan⁴ guo³ Fan⁴ Dei³ Gong¹.",
            mandarin: "因為不是每次投資都能獲利，而還錢的計算方式十分繁雜。",
            audio: ""
          },
          {
            cantonese: "第三，切忌盲目投資，投資工具多多，你唔識，實撞板。",
            pinyin: "Dei⁶ sam¹, qid³ géi⁶ mang⁴ mug⁶ teo⁴ ji¹, teo⁴ ji¹ gung¹ gêu⁶ do¹ do¹, néi⁵ m⁴ xig¹, sed⁶ zong⁶ ban².",
            mandarin: "第三，切忌盲目投資。投資工具有得是，你不懂，準吃虧。",
            audio: ""
          },
          {
            cantonese: "最後，入貨後要注意定期檢查價格嘅升跌。",
            pinyin: "Zêu³ heo⁶, yeb⁶ fo³ heo⁶ yiu³ ju³ yi³ ding⁶ kéi⁴ gim² ca⁴ ga³ gag³ gé³ xing¹ did³.",
            mandarin: "最後，入貨後要注意定期檢查價格的升跌。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "去馬",
          pinyin: "hêu³ ma⁵",
          pos: "動詞",
          senses: [
            {
              meaning: "執行",
              examples: [{ cantonese: "個計劃需要反覆論證至去馬。", mandarin: "那計劃需要反覆論證才上馬。" }]
            }
          ],
          audio: ""
        },
        {
          word: "後生仔",
          pinyin: "heo⁶ sang¹ zei²",
          pos: "名詞",
          senses: [
            {
              meaning: "年輕人（跟超過 65 歲的長者相對）",
              examples: [{ cantonese: "後生仔輸得起，所以佢哋敢想敢做。", mandarin: "年輕人輸得起，所以他們敢想敢做。" }]
            }
          ],
          audio: ""
        },
        {
          word: "番",
          pinyin: "fan¹",
          pos: "動詞後綴",
          senses: [
            {
              meaning: "表示回歸原來的狀態",
              examples: [
                { cantonese: "唔夠兩年佢就賺番原來蝕咗嘅錢。", mandarin: "不出兩年他就賺回原來虧蝕的錢。" },
                { cantonese: "還番本書畀你。", mandarin: "把書還給你。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "分分鐘",
          pinyin: "fen¹ fen¹ zung¹",
          pos: "副詞",
          senses: [
            {
              meaning: "強調某事隨時可能發生",
              examples: [
                { cantonese: "冇做足功課就學人投資，分分鐘血本無歸。", mandarin: "沒做足功課就跟着別人投資，隨時血本無歸。" },
                { cantonese: "仲唔走，分分鐘遲到。", mandarin: "還不走，沒準會遲到。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "教路",
          pinyin: "gao³ lou⁶",
          pos: "動詞",
          senses: [
            {
              meaning: "指出成事的竅門",
              examples: [{ cantonese: "佢有經驗，請佢教路至啱。", mandarin: "他有經驗，請他指點一下最合適。" }]
            }
          ],
          audio: ""
        },
        {
          word: "跟實",
          pinyin: "gen¹ sed⁶",
          pos: "動詞",
          senses: [
            {
              meaning: "盲目跟隨",
              examples: [{ cantonese: "各人有各人嘅打算，唔好跟實嗰啲所謂專家做決定。", mandarin: "各人有各人的打算，別老跟隨那些所謂專家做決定。" }]
            }
          ],
          audio: ""
        },
        {
          word: "煩過梵蒂岡",
          pinyin: "fan⁴ guo³ Fan⁴ Dei³ Gong¹",
          pos: "固化格式",
          senses: [
            {
              meaning: "麻煩得很。注意：「煩」、「梵」同音，以構成諧趣的謔稱。",
              examples: [{ cantonese: "申請去嗰度嘅簽證，煩過梵蒂岡呀。", mandarin: "申請上那裏的簽證，實在麻煩得很。" }]
            }
          ],
          audio: ""
        },
        {
          word: "實",
          pinyin: "sed⁶",
          pos: "副詞",
          senses: [
            {
              meaning: "準，一定",
              examples: [
                { cantonese: "你噉嘅方案，實唔通過。", mandarin: "你這樣的方案準通不過。" },
                { cantonese: "你噉嘅方案，實掂。", mandarin: "你這樣的方案，準行！" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "多多",
          pinyin: "do¹ do¹",
          pos: "後附加成分",
          senses: [
            {
              meaning: "用於消極名詞後，表示大的數量",
              examples: [
                { cantonese: "初初冇考慮清楚就決定，而家問題多多。", mandarin: "剛開始沒有考慮清楚就決定，現在問題陸續來了。" },
                { cantonese: "申請政府資助，麻煩多多。", mandarin: "申請政府資助，麻煩得很哪。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "扲",
          pinyin: "ngem⁴",
          pos: "動詞",
          senses: [
            {
              meaning: "從口袋裏往外掏",
              examples: [{ cantonese: "你喺度扲乜嘢呀？——扲鎖匙囉。", mandarin: "你在掏什麼？——掏鑰匙。" }]
            }
          ],
          audio: ""
        },
        {
          word: "貪過癮",
          pinyin: "tam¹ guo³ yen⁵",
          pos: "動詞",
          senses: [
            {
              meaning: "圖一時痛快，說出或做出某事（未經過認真考慮）",
              examples: [{ cantonese: "我細個試過貪過癮學人食煙。", mandarin: "我小時候圖痛快，別人抽煙我也學着抽煙。" }]
            }
          ],
          audio: ""
        },
        {
          word: "將死",
          pinyin: "zêng¹ séi²",
          pos: "動詞",
          senses: [
            {
              meaning: "比喻象棋裏給人將軍，失敗告終",
              examples: [{ cantonese: "佢提呢幾個問題立刻將死咗我。", mandarin: "他提的幾個問題使我無言以對，身陷絕境。" }]
            }
          ],
          audio: ""
        },
        {
          word: "講吓啫",
          pinyin: "gong² ha⁵ zé¹",
          pos: "動詞",
          senses: [
            {
              meaning: "說說而已",
              examples: [{ cantonese: "佢講吓啫，唔好介意。", mandarin: "他隨便說說，不必介意。" }]
            }
          ],
          audio: ""
        },
        {
          word: "驚死",
          pinyin: "géng¹ séi²",
          pos: "動詞",
          senses: [
            {
              meaning: "十分擔心",
              examples: [{ cantonese: "佢驚死遲到，成日催我早啲走。", mandarin: "他十分擔心遲到，整天催我早點兒出發。" }]
            }
          ],
          audio: ""
        },
        {
          word: "猶自可",
          pinyin: "yeo⁴ ji⁶ ho²",
          pos: "動詞（古漢語殘留用法）",
          senses: [
            {
              meaning: "表示讓步；可以接受",
              examples: [{ cantonese: "你要兩三千蚊猶自可，多啲就唔得喇。", mandarin: "你要兩三千塊錢，可以，多點兒不行。" }]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "唔做功課點投資",
          fullAudio: "audio/18-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "喂，投資唔係心血來潮，唔係貪過癮㗎。",
              pinyin: "Wei³, teo⁴ ji¹ m⁴ hei⁶ sem¹ hüd³ loi⁴ qiu⁴, m⁴ hei⁶ tam¹ guo³ yen⁵ ga³.",
              mandarin: "喂，投資不是心血來潮，不是求過癮。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我入行快卅年，本業賺到錢。我成日諗咪係時候投吓資做吓生意。",
              pinyin: "Ngo⁵ yeb⁶ hong⁴ fai³ sa¹ nin⁴, bun² yib⁶ zan⁶ dou³⁻² qin⁴⁻². Ngo⁵ séng⁴ yed⁶ nem² mei⁶ hei⁶ xi⁴ heo⁶ teo⁴ ha⁵ ji¹ zou⁶ ha⁵ sang¹ yi³.",
              mandarin: "我入行快三十年，本業賺到錢，我整天在想，是否是時候嘗試着投資做生意。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "男人係噉㗎嘞，事業上到某個階段，都希望有新突破。不過唔做功課點投資。",
              pinyin: "Nam⁴ yen⁴ hei⁶ gem² ga³ leg³, xi⁶ yib⁶ sêng⁵ dou³ meo⁵ go³ gai¹ dün⁶, dou¹ héi¹ mong⁶ yeo⁵ sen¹ ted⁶ po³. Bed¹ guo³ m⁴ zou⁶ gung¹ fo³ dim² teo⁴ ji¹.",
              mandarin: "男人就是這樣，事業達到某個階段，都希望有新突破，不過不做功課怎樣投資。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我想同朋友開咖啡館，你點睇？",
              pinyin: "Ngo⁵ sêng² tung⁴ peng⁴ yeo⁵ hoi¹ ga³ fé¹ gun², néi⁵ dim² tei²?",
              mandarin: "我想跟朋友開咖啡店，你怎樣看？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "第一，你睇中嘅地區人流、租金水準、居民消費能力、有幾多競爭對手，知唔知？",
              pinyin: "Dei⁶ yed¹, néi⁵ tei² zung³ gé³ déi⁶ kêu¹ yen⁴ leo⁴, zou¹ gem¹ sêu² zên², gêu¹ men⁴ xiu¹ fei³ neng⁴ lig⁶, yeo⁵ géi² do¹ ging³ zeng¹ dêu³ seo², ji¹ m⁴ ji¹?",
              mandarin: "第一，你看中的地區人流、租金水平、居民消費能力、有多少競爭對手，你知道嗎？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "唔知。",
              pinyin: "M⁴ ji¹.",
              mandarin: "不知道。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "第二，要幾多成本、人手點樣操作、員工點樣培訓、入貨程式又係點，知唔知？",
              pinyin: "Dei⁶ yi⁶, yiu³ géi² do¹ xing⁴ bun², yen⁴ seo² dim² yêng⁶⁻² cou¹ zog³, yun⁴ gung¹ dim² yêng⁶⁻² pui⁴ fen³, yeb⁶ fo³ qing⁴ xig¹ yeo⁶ hei⁶ dim², ji¹ m⁴ ji¹?",
              mandarin: "第二，要多少成本、人手如何操作、員工如何培訓、進貨程序又是如何，知道嗎？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "唔知。",
              pinyin: "M⁴ ji¹.",
              mandarin: "不知道。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "一旦蝕光，再集資，再蝕，再集資，係咪？呢條題都唔知嘅話，我勸你咪搞。",
              pinyin: "Yed¹ dan⁶ xid⁶ guong¹, zoi³ zab⁶ ji¹, zoi³ xid⁶, zoi³ zab⁶ ji¹, hei⁶ mei⁶? Ni¹ tiu⁴ tei⁴ dou¹ m⁴ ji¹ gé³ wa⁶, ngo⁵ hün³ néi⁵ mei⁵ gao².",
              mandarin: "一旦虧沒，再集資，再虧，再集資，是吧？這條問題還不知道的話，我勸你別幹。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "三條問題將死咗我嘞。",
              pinyin: "Sam¹ tiu⁴ men⁶ tei⁴ zêng¹ séi² zo² ngo⁵ leg³.",
              mandarin: "三條問題就把我將死了。",
              audio: ""
            }
          ]
        },
        {
          title: "創業起步難",
          fullAudio: "audio/18-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "有個調查報告話，而家啲大學生興創業，有興趣嘅成八成咁多。",
              pinyin: "Yeo⁵ go³ diu⁶ ca⁴ bou³ gou³ wa⁶, yi⁴ ga¹ di¹ dai⁶ hog⁶ sang¹ hing¹ cong³ yib⁶, yeo⁵ hing³ cêu³ gé³ séng⁴ bad³ xing⁴ gem³ do¹.",
              mandarin: "有個調查報告說，現在的大學生興創業，有興趣的佔八成那麼多。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "講吓啫，三成試吓試吓，真正去馬淨係得一成幾啫。",
              pinyin: "Gong² ha⁵ zé¹, sam¹ xing⁴ xi³ ha⁵ xi³ ha⁵, zen¹ jing³ hêu³ ma⁵ jing⁶ hei⁶ deg¹ yed¹ xing⁴ géi² zé¹.",
              mandarin: "說說罷了。三成人探探路，動真格的只有一成多而已。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "點解後生仔創業咁難呢吓？",
              pinyin: "Dim² gai² heo⁶ sang¹ zei² cong³ yib⁶ gem³ nan⁴ né¹ ha²?",
              mandarin: "為什麼年輕人創業那麼困難？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "諗都諗到啦。香港嘅學生哥細細個就接受應試教育，只求標準答案，偏離些小都唔敢。",
              pinyin: "Nem² dou¹ nem² dou³⁻² la¹. Hêng¹ Gong² gé³ hog⁶ sang¹ go¹ sei³ sei³ go³ zeo⁶ jib³ seo⁶ ying³ xi³ gao³ yug⁶, ji² keo⁴ biu¹ zên² dab³ ngon³, pin¹ léi⁴ sé¹ xiu² dou¹ m⁴ gem².",
              mandarin: "這不難明白。香港的學生從小就接受應試教育，只求標準答案，稍稍偏離一點兒也不敢。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "點都好，唔能夠錯。噉就乜創意、乜技巧、乜勇氣呀，零蛋！",
              pinyin: "Dim² dou¹ hou², m⁴ neng⁴ geo³ co³. Gem² zeo⁶ med¹ cong³ yi³, med¹ géi⁶ hao², med¹ yung⁵ héi³ a³, ling⁴ dan⁶⁻²!",
              mandarin: "不管怎麼樣，就是不能錯。那什麼創意、什麼技巧、什麼勇氣，全沒有。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "仲有呀，一般家長都傾向仔女揀啲低風險嘅職業，驚死冒險創業到時兩頭唔到岸。",
              pinyin: "Zung⁶ yeo⁵ a³, yed¹ bun¹ ga¹ zêng² dou¹ king¹ hêng³ zei² nêu⁵⁻² gan² di¹ dei¹ fung¹ him² gé³ jig¹ yib⁶, géng¹ séi² mou⁶ him² cong³ yib⁶ dou³ xi⁴ lêng⁵ teo⁴ m⁴ dou³ ngon⁶.",
              mandarin: "還有哪，一般家長都傾向兒女選擇低風險的職業，擔心冒險創業到時兩頭不到岸。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "仲有錢嘅問題，政府申請資助嘅渠道唔多，好多時要自己扲荷包。",
              pinyin: "Zung⁶ yeo⁵ qin⁴⁻² gé³ men⁶ tei⁴, jing³ fu² sen¹ qing² ji¹ zo⁶ gé³ kêu⁴ dou⁶ m⁴ do¹, hou² do¹ xi⁴ yiu³ ji⁶ géi² ngem⁴ ho⁴ bao¹.",
              mandarin: "還有錢的問題，政府申請資助的渠道不多，很多時候要自己掏腰包。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "三五萬猶自可，十零萬就好揦脷。",
              pinyin: "Sam¹ ng⁵ man⁶ yeo⁴ ji⁶ ho², seb⁶ léng⁴ man⁶ zeo⁶ hou² la² léi⁶.",
              mandarin: "三五萬尚可，十來萬就受不了。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "所以，越嚟越多嘅大學生畢業之後工作幾年搏命儲錢創業。",
              pinyin: "So² yi⁵, yud⁶ lei⁴ yud⁶ do¹ gé³ dai⁶ hog⁶ sang¹ bed¹ yib⁶ ji¹ heo⁶ gung¹ zog³ géi² nin⁴ bog³ méng⁶ cu⁵ qin⁴⁻² cong³ yib⁶.",
              mandarin: "所以，越來越多的大學生畢業之後工作幾年拚命存錢創業。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "不過，好多時要睇個人嘅，畢業最初幾年事業積累亦好重要。",
              pinyin: "Bed¹ guo³, hou² do¹ xi⁴ yiu³ tei² go³ yen⁴ gé³, bed¹ yib⁶ zêu³ co¹ géi² nin⁴ xi⁶ yib⁶ jig¹ lêu⁶ yig⁶ hou² zung⁶ yiu³.",
              mandarin: "不過，很多時候得看個人，畢業最初幾年事業積累也相當重要。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "水為財",
        intro: "香港話的「水」有錢財的意思，如「佢大把水」，即謂金銀滿屋，非常富有。又指鈔票，如「五嚿水」（五百塊）、「一撇水」（一千塊）。下面介紹幾個常用的固定結構：",
        items: [
          {
            term: "磅水",
            desc: "給錢。",
            example: "例：佢磅水過你未？（他給你錢了嗎？）"
          },
          {
            term: "度水",
            desc: "籌措金錢。",
            example: "例：下禮拜要交稅，諗吓去邊度度水先。（想想向哪兒借錢。）"
          },
          {
            term: "回水",
            desc: "退錢。",
            example: "例：喂，貨不對辦，回水！（喂，都是些次貨，退款！）"
          },
          {
            term: "抽水",
            desc: "拿仲介費。",
            example: "例：人哋梗係要抽水㗎啦。（他們肯定要收取仲介費的。）"
          }
        ],
        outro: ""
      }
    },

    // ==================== 第 19 課：澳門小城（已完整填寫） ====================
    {
      id: 19,
      topic: "旅遊",
      title: "澳門小城",
      pinyinTitle: "Ngou³ Mun⁴⁻² Xiu² Xing⁴",

      leadSentence: {
        cantonese: "澳門好細，隨便行吓，都有機會同歷史不期而遇。",
        mandarin: "澳門很小，隨意漫步，都有機會跟歷史不期而遇。"
      },

      // 1. 課文（10 句）
      text: {
        fullAudio: "audio/19-1.mp3",
        sentences: [
          {
            cantonese: "澳門好細，澳門人自稱「小城」。",
            pinyin: "Ngou³ Mun⁴⁻² hou² sei³, Ngou³ Mun⁴⁻² yen⁴ ji⁶ qing¹ “xiu² xing⁴”.",
            mandarin: "澳門很小，澳門人自稱「小城」。",
            audio: ""
          },
          {
            cantonese: "但係呢座小城蘊藏住眾多中葡融合嘅人文景觀。",
            pinyin: "Dan⁶ hei⁶ ni¹ zo⁶ xiu² xing⁴ wen⁵ cong⁴ ju⁶ zung³ do¹ zung¹ pou⁴ yung⁴ heb⁶ gé³ yen⁴ men⁴ ging² gun¹.",
            mandarin: "但是這座小城蘊藏着許多中葡融合的人文景觀。",
            audio: ""
          },
          {
            cantonese: "隨便行吓，都有機會同歷史不期而遇。",
            pinyin: "Cêu⁴ bin⁶⁻² hang⁴ ha⁵, dou¹ yeo⁵ géi¹ wui⁶ tung⁴ lig⁶ xi² bed¹ kéi⁴ yi⁴ yu⁶.",
            mandarin: "隨意漫步，都有機會跟歷史不期而遇。",
            audio: ""
          },
          {
            cantonese: "就去歷史城區打個白鴿轉咧？",
            pinyin: "Zeo⁶ hêu³ lig⁶ xi² xing⁴ kêu¹ da² go³ bag⁶ geb³ jun³ lé¹?",
            mandarin: "讓我們去歷史城區轉一圈好了。",
            audio: ""
          },
          {
            cantonese: "嗰度係一大片中葡風格共存嘅建築群，係喺澳門先睇得到㗎咋。",
            pinyin: "Go² dou⁶ hei⁶ yed¹ dai⁶ pin³ zung¹ pou⁴ fung¹ gag³ gung⁶ qun⁴ gé³ gin³ zug¹ kuen⁴, hei⁶ hei² Ngou³ Mun⁴⁻² xin¹ tei² deg¹ dou³⁻² ga³ za³.",
            mandarin: "那裏是一大片中葡風格並存的建築群，這只有在澳門才能看到。",
            audio: ""
          },
          {
            cantonese: "葡式嘅，有教堂，葡萄牙人信天主教，去到邊，教堂就起到邊，並且以堂區作為行政分區。",
            pinyin: "Pou⁴ xig¹ gé³, yeo⁵ gao³ tong⁴⁻², Pou⁴ Tou⁴ Nga⁴ yen⁴ sên³ tin¹ ju² gao³, hêu³ dou³ bin¹, gao³ tong⁴⁻² zeo⁶ héi² dou³ bin¹, bing⁶ cé² yi⁵ tong⁴ kêu¹ zog³ wei⁴ heng⁴ jing³ fen¹ kêu¹.",
            mandarin: "葡式的，有教堂，葡萄牙人信奉天主教，去到哪兒，就在哪兒建教堂，並且以堂區作為行政分區。",
            audio: ""
          },
          {
            cantonese: "中式嘅，有廟，有葡萄牙人首次登陸澳門嘅媽閣廟。",
            pinyin: "Zung¹ xig¹ gé³, yeo⁵ miu⁶⁻², yeo⁵ Pou⁴ Tou⁴ Nga⁴ yen⁴ seo² qi³ deng¹ lug⁶ Ngou³ Mun⁴⁻² gé³ Ma¹ Gog³ Miu⁶⁻².",
            mandarin: "中式的，有廟宇，有葡萄牙人首次登陸澳門的媽閣廟。",
            audio: ""
          },
          {
            cantonese: "喺歷史城區由北到南，向右手便行，經過玫瑰堂，上去就係大三巴同大砲台。",
            pinyin: "Hei² lig⁶ xi² xing⁴ kêu¹ yeo⁴ beg¹ dou³ nam⁴, hêng³ yeo⁶ seo² bin⁶ hang⁴, ging¹ guo³ Mui⁴ Guei³ Tong⁴⁻², sêng⁵ hêu³ zeo⁶ hei⁶ Dai⁶ Sam¹ Ba¹ tung⁴ Dai⁶ Pao³ Toi⁴.",
            mandarin: "在歷史城區從北往南，靠右邊走，經過玫瑰堂，往上就是大三巴和大砲台。",
            audio: ""
          },
          {
            cantonese: "向左手便行，順住東方斜巷上，你會發現濃烈嘅南歐風情，有狹長寧靜嘅石仔街，有用奶黃色、嫩綠色、棗紅色粉刷外牆嘅西洋建築。",
            pinyin: "Hêng³ zo² seo² bin⁶ hang⁴, sên⁶ ju⁶ Dung¹ Fong¹ Cé⁴ Hong⁶⁻² sêng⁵, néi⁵ wui⁵ fad³ yin⁶ nung⁴ lid⁶ gé³ nam⁴ ngeo¹ fung¹ qing⁴, yeo⁵ hab⁶ cêng⁴ ning⁴ jing⁶ gé³ ség⁶ zei² gai¹, yeo⁵ yung⁶ nai⁵ wong⁴ xig¹, nün⁶ lug⁶ xig¹, zou² hung⁴ xig¹ fen² cad³ ngoi⁶ cêng⁴ gé³ sei¹ yêng⁴ gin³ zug¹.",
            mandarin: "靠左邊走，沿着東方斜巷往上走，你會發現濃烈的南歐風情，有狹長寧靜、用特別的小石子鋪設的小街，有用奶黃色、嫩綠色、棗紅色粉刷其外牆的西洋建築。",
            audio: ""
          },
          {
            cantonese: "轉個彎啫，出現喺眼前話唔定就係另一派原汁原味嘅中國元素嘞。",
            pinyin: "Jun³ go³ wan¹ zé¹, cêd¹ yin⁶ hei² ngan⁵ qin⁴ wa⁶ m⁴ ding⁶ zeo⁶ hei⁶ ling⁶ yed¹ pai³ yun⁴ zeb¹ yun⁴ méi⁶ gé³ Zung¹ Guog³ yun⁴ sou³ leg³.",
            mandarin: "才拐一個彎，出現在眼前的可能就是另一派原汁原味的中國元素了。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（16 張卡片）
      vocab: [
        {
          word: "打個白鴿轉",
          pinyin: "da² go³ bag⁶ geb³ jun³",
          pos: "動詞",
          senses: [
            {
              meaning: "兜個圈",
              examples: [{ cantonese: "我出去打個白鴿轉就返嚟。", mandarin: "我出門兜個圈就回來。" }]
            }
          ],
          audio: ""
        },
        {
          word: "先……㗎咋",
          pinyin: "xin¹ …… ga³ za³",
          pos: "中嵌結構",
          senses: [
            {
              meaning: "才",
              examples: [{ cantonese: "呢啲嘢喺呢度先有得賣㗎咋。", mandarin: "這些東西只有在這兒才買得着。" }]
            }
          ],
          audio: ""
        },
        {
          word: "食過返尋味",
          pinyin: "xig⁶ guo³ fan¹ cem⁴ méi⁶",
          pos: "習用語",
          senses: [
            {
              meaning: "形容食品好吃，人們吃了還會回來找吃",
              examples: [{ cantonese: "呢度嘅乾炒牛河冇得彈，食過返尋味㗎。", mandarin: "這兒的牛肉炒河粉真正好，大有回頭客。" }]
            }
          ],
          audio: ""
        },
        {
          word: "右手便",
          pinyin: "yeo⁶ seo² bin⁶",
          pos: "名詞",
          senses: [
            {
              meaning: "右邊兒",
              examples: [{ cantonese: "右手便係男廁，左手便係女廁。", mandarin: "男廁在右邊兒，女廁在左邊兒。" }]
            }
          ],
          audio: ""
        },
        {
          word: "順住",
          pinyin: "sên⁶ ju⁶",
          pos: "介詞",
          senses: [
            {
              meaning: "沿着",
              examples: [{ cantonese: "點呀？順住呢條路上定落呀？", mandarin: "怎麼樣？沿着這條路上還是下？" }]
            }
          ],
          audio: ""
        },
        {
          word: "話唔定",
          pinyin: "wa⁶ m⁴ ding⁶",
          pos: "動詞",
          senses: [
            {
              meaning: "說不定",
              examples: [
                { cantonese: "冇晒佢消息，話唔定佢暫時唔返嚟。", mandarin: "完全沒有他的消息，說不定他暫時不回來。" },
                { cantonese: "幾時開會，而家仲話唔定。", mandarin: "什麼時候開會，現在還不好說。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "例牌",
          pinyin: "lei⁶ pai⁴⁻²",
          pos: "名詞",
          senses: [
            {
              meaning: "慣常的選擇，常用作副詞",
              examples: [
                { cantonese: "南方人食飯例牌先飲湯。", mandarin: "南方人吃飯通常先喝湯。" },
                { cantonese: "我返到公司例牌先睇電郵。", mandarin: "我回公司通常會看看電郵。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "……邊……邊",
          pinyin: "…… bin¹ …… bin¹",
          pos: "關聯結構",
          senses: [
            {
              meaning: "「邊」即「哪兒」，表示並列",
              examples: [{ cantonese: "我哋去海南島玩，行到邊，食到邊。", mandarin: "咱們上海南島玩兒，走到哪兒吃到哪兒。" }]
            }
          ],
          audio: ""
        },
        {
          word: "成行成市",
          pinyin: "xing⁴ hong⁴ xing⁴ xi⁵",
          pos: "謂詞結構",
          senses: [
            {
              meaning: "形容某行業已發展起來，頗具規模",
              examples: [{ cantonese: "呢度賣鞋，做到成行成市㗎。", mandarin: "這裏賣鞋，已經形成一個成熟的市場。" }]
            }
          ],
          audio: ""
        },
        {
          word: "零舍唔同",
          pinyin: "ling⁴ sé³ m⁴ tung⁴",
          pos: "複合副詞",
          senses: [
            {
              meaning: "讚稱與眾不同",
              examples: [{ cantonese: "澳門嘅杏仁餅零舍唔同，香港嘅同廣州嘅冇得比。", mandarin: "澳門的杏仁餅確實與眾不同，香港的和廣州的沒法相比。" }]
            }
          ],
          audio: ""
        },
        {
          word: "嗒",
          pinyin: "dab¹",
          pos: "動詞",
          senses: [
            {
              meaning: "細細品嚐（酒和糖果餅食）",
              examples: [{ cantonese: "嗒粒話梅可以止渴。", mandarin: "口含一枚話梅能解渴。" }]
            }
          ],
          audio: ""
        },
        {
          word: "叻仔",
          pinyin: "lég¹ zei²",
          pos: "名詞，可作形容詞",
          senses: [
            {
              meaning: "聰明，會辦事",
              examples: [{ cantonese: "佢叻仔，好識諗計。", mandarin: "他聰明靈活，很會想辦法。" }]
            }
          ],
          audio: ""
        },
        {
          word: "獨沽一味",
          pinyin: "dug⁶ gu¹ yed¹ méi⁶⁻²",
          pos: "謂詞結構",
          senses: [
            {
              meaning: "指經營單一",
              examples: [{ cantonese: "呢度淨係賣花生糖，獨沽一味。", mandarin: "這兒光經營一種食品，花生糖。" }]
            }
          ],
          audio: ""
        },
        {
          word: "起勢噉",
          pinyin: "héi² sei³ gem²",
          pos: "副詞",
          senses: [
            {
              meaning: "一個勁兒地；拚命",
              examples: [
                { cantonese: "個賊起勢噉走，警察起勢噉追。", mandarin: "小偷兒拚命逃，警察拚命追。" },
                { cantonese: "佢哋幾個起勢噉食，唔夠半粒鐘食個清光。", mandarin: "他們幾個一個勁兒地吃，用不了半小時把飯菜全吃光。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "學……噉諗",
          pinyin: "hog⁶ …… gem² nem²",
          pos: "謂詞結構",
          senses: [
            {
              meaning: "如某人所想",
              examples: [{ cantonese: "學佢噉諗就啱嘞。", mandarin: "像他那麼想就對了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "先至",
          pinyin: "xin¹ ji³",
          pos: "副詞",
          senses: [
            {
              meaning: "才",
              examples: [{ cantonese: "佢先，下個先至到你。", mandarin: "他在先，下一個才輪到你。" }]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "手信兩餅",
          fullAudio: "audio/19-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "嚟澳門嘅例牌動作之一係買手信。真㗎，包保你「食過返尋味」。",
              pinyin: "Lei⁴ Ngou³ Mun⁴⁻² gé³ lei⁶ pai⁴⁻² dung⁶ zog³ ji¹ yed¹ hei⁶ mai⁵ seo² sên³. Zen¹ ga³, bao¹ bou² néi⁵ “xig⁶ guo³ fan¹ cem⁴ méi⁶”.",
              mandarin: "來澳門的通常動作之一是買手信。不騙你，包保你吃過後回頭再買來吃。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我都聽過澳門手信一流，查實香港都有得賣吖，點解啲人就係認住澳門嘅呢吓？",
              pinyin: "Ngo⁵ dou¹ téng¹ guo³ Ngou³ Mun⁴⁻² seo² sên³ yed¹ leo⁴, ca⁴ sed⁶ Hêng¹ Gong² dou¹ yeo⁵ deg¹ mai⁶ a¹, dim² gai² di¹ yen⁴ zeo⁶ hei⁶ ying⁶ ju⁶ Ngou³ Mun⁴⁻² gé³ né¹ ha²?",
              mandarin: "我也聽說過澳門手信一流，其實香港也買得到，為什麼人們總認為澳門的最好呢？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "澳門手信歷史長，家族生意，幾代落嚟，食材、工藝都好講究。有晒口碑㗎。",
              pinyin: "Ngou³ Mun⁴⁻² seo² sên³ lig⁶ xi² cêng⁴, ga¹ zug⁶ sang¹ yi³, géi² doi⁶ log⁶ lei⁴, xig⁶ coi⁴, gung¹ ngei⁶ dou¹ hou² gong² geo³. Yeo⁵ sai³ heo² béi¹ ga³.",
              mandarin: "澳門手信歷史長，家族生意，幾代下來，食材、工藝都很講究。可謂口碑載道。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "係噃，佢哋嘅手信做到成行成市，唔簡單。",
              pinyin: "Hei⁶ bo³, kêu⁵ déi⁶ gé³ seo² sên³ zou⁶ dou³ xing⁴ hong⁴ xing⁴ xi⁵, m⁴ gan² dan¹.",
              mandarin: "對了，他們的手信業規模不小，絕不簡單。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "你要買，至好係去澳門半島嘅福隆新街同埋氹仔嘅官也街。嗰度啲嘢零舍唔同。",
              pinyin: "Néi⁵ yiu³ mai⁵, ji³ hou² hei⁶ hêu³ Ngou³ Mun⁴⁻² bun³ dou² gé³ Fug¹ Lung⁴ Sen¹ Gai¹ tung⁴ mai⁴ Tem⁵ Zei² gé³ Gun¹ Ya⁵ Gai¹. Go² dou⁶ di¹ yé⁵ ling⁴ sé³ m⁴ tung⁴.",
              mandarin: "你要買，最好是去澳門半島的福隆新街和氹仔的官也街。那兒的東西確實與眾不同。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "嗰兩笪地方有乜好介紹呀？",
              pinyin: "Go² lêng⁵ dad³ déi⁶ fong¹ yeo⁵ med¹ hou² gai³ xiu⁶ a³?",
              mandarin: "那兩個地方有什麼好介紹呀？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "澳門手信有兩停，味道淨係得南方有㗎咋：杏仁餅同雞仔餅。",
              pinyin: "Ngou³ Mun⁴⁻² seo² sên³ yeo⁵ lêng⁵ ting², méi⁶ dou⁶ jing⁶ hei⁶ deg¹ nam⁴ fong¹ yeo⁵ ga³ za³: heng⁶ yen⁴ béng² tung⁴ gei¹ zei² béng².",
              mandarin: "澳門手信有兩種，味道只有在南方才能嚐得到：杏仁餅和雞仔餅。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "有乜唔同呀？",
              pinyin: "Yeo⁵ med¹ m⁴ tung⁴ a³?",
              mandarin: "有什麼不同？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "杏仁餅甘香，雞仔餅呢，南乳香。就呢兩種「香」，就抵買嚟試試啦。",
              pinyin: "Heng⁶ yen⁴ béng² gem¹ hêng¹, gei¹ zei² béng² né¹, nam⁴ yu⁵ hêng¹. Zeo⁶ ni¹ lêng⁵ zung² “hêng¹”, zeo⁶ dei² mai⁵ lei⁴ xi³ xi³ la¹.",
              mandarin: "杏仁餅甘香，雞仔餅呢，南乳香。就這兩種「香」，就值得買來嚐嚐。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "即係話，杏仁餅嘅「香」同雞仔餅嘅「香」，嗒落至品嚐得出嚟。",
              pinyin: "Jig¹ hei⁶ wa⁶, heng⁶ yen⁴ béng² gé³ “hêng¹” tung⁴ gei¹ zei² béng² gé³ “hêng¹”, dab¹ log⁶ ji³ ben² sêng⁴ deg¹ cêd¹ lei⁴.",
              mandarin: "就是說，杏仁餅的「香」跟雞仔餅的「香」，細細品嚐才能感受得到。",
              audio: ""
            }
          ]
        },
        {
          title: "小賭怡情",
          fullAudio: "audio/19-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "人頭湧湧，人逼人噃。我喺度諗，邊度嚟咁多賭客呢吓。",
              pinyin: "Yen⁴ teo⁴ yung² yung², yen⁴ big¹ yen⁴ bo³. Ngo⁵ hei² dou⁶ nem², bin¹ dou⁶ lei⁴ gem³ do¹ dou² hag³ né¹ ha².",
              mandarin: "人山人海，真夠擠的，我在想究竟從哪兒來那麼些賭客哪。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "澳門開賭有兩個優勢：一，周遭地區好賭人士唔少，即係客源有保證。",
              pinyin: "Ngou³ Mun⁴⁻² hoi¹ dou² yeo⁵ lêng⁵ go³ yeo¹ sei³: yed¹, zeo¹ zou¹ déi⁶ kêu¹ hou³ dou² yen⁴ xi⁶ m⁴ xiu², jig¹ hei⁶ hag³ yun⁴ yeo⁵ bou² jing³.",
              mandarin: "澳門開賭有兩個優勢：一，周圍地區好賭的人不少，就是說客源有保證。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "東面嘅韓國人，西面嘅泰國人好賭豪賭有名㗎啦。",
              pinyin: "Dung¹ min⁶ gé³ Hon⁴ Guog³ yen⁴, sei¹ min⁶ gé³ Tai³ Guog³ yen⁴ hou³ dou² hou⁴ dou² yeo⁵ méng⁴⁻² ga³ la¹.",
              mandarin: "東面的韓國人，西面的泰國人好賭豪賭出了名的。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "二，澳門人叻仔，識得將中國元素同西方嘅營運模式結合起嚟。",
              pinyin: "Yi⁶, Ngou³ Mun⁴⁻² yen⁴ lég¹ zei², xig¹ deg¹ zêng¹ Zung¹ Guog³ yun⁴ sou³ tung⁴ sei¹ fong¹ gé³ ying⁴ wen⁶ mou⁴ xig¹ gid³ heb⁶ héi² lei⁴.",
              mandarin: "二，澳門人聰明，懂得把中國元素跟西方的營運模式結合起來。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "係呀，中式有中式嘅賭法，譬如講番攤啦，西式有西式嘅賭法，譬如講輪盤啦。",
              pinyin: "Hei⁶ a³, zung¹ xig¹ yeo⁵ zung¹ xig¹ gé³ dou² fad³, péi³ yu⁴ gong² fan¹ tan¹ la¹, sei¹ xig¹ yeo⁵ sei¹ xig¹ gé³ dou² fad³, péi³ yu⁴ gong² lên⁴ pun⁴⁻² la¹.",
              mandarin: "是的，中式有中式的賭法，譬如說番攤呀，西式有西式的賭法，譬如說輪盤呀。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "噉先至招到客㗎嘛。獨沽一味唔掂㗎。",
              pinyin: "Gem² xin¹ ji³ jiu¹ dou³⁻² hag³ ga³ ma³. Dug⁶ gu¹ yed¹ méi⁶⁻² m⁴ dim⁶ ga³.",
              mandarin: "這樣才能招徠客人，單一經營不行的。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "另外呢，都幾人性化，唔會起勢噉氹你落注。呢招就係提醒大家「小賭怡情」嘞。",
              pinyin: "Ling⁶ ngoi⁶ né¹, dou¹ géi² yen⁴ xing³ fa³, m⁴ wui⁵ héi² sei³ gem² tem³ néi⁵ log⁶ ju³. Ni¹ jiu¹ zeo⁶ hei⁶ tei⁴ xing² dai⁶ ga¹ “xiu² dou² yi⁴ qing⁴” leg³.",
              mandarin: "另外呢，也講究人性化，不會一個勁兒鼓動你下注。這一招就是提醒大家「小賭怡情」了。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "有閒錢先好賭同埋要守住自己嘅止蝕位，知道自己可以輸幾多，唔掂即刻收手離場。",
              pinyin: "Yeo⁵ han⁴ qin⁴⁻² xin¹ hou² dou² tung⁴ mai⁴ yiu³ seo² ju⁶ ji⁶ géi² gé³ ji² xid⁶ wei⁶⁻², ji¹ dou³ ji⁶ géi² ho² yi⁵ xu¹ géi² do¹, m⁴ dim⁶ jig¹ heg¹ seo¹ seo² léi⁴ cêng⁴.",
              mandarin: "有閒錢才去賭，以及要懂得守住自己的止蝕位，知道自己可以輸多少，不行馬上收手離場。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "講係噉講啫，「貪勝不知輸」係天下賭徒嘅心理。",
              pinyin: "Gong² hei⁶ gem² gong² zé¹, “tam¹ xing³ bed¹ ji¹ xu¹” hei⁶ tin¹ ha⁶ dou² tou⁴ gé³ sem¹ léi⁵.",
              mandarin: "說是這麼說，「貪勝不知輸」是天下賭徒的心理。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "哈，如果大家都學你噉諗，仲使開賭場嘅？",
              pinyin: "Ha¹, yu⁴ guo² dai⁶ ga¹ dou¹ hog⁶ néi⁵ gem² nem², zung⁶ sei² hoi¹ dou² cêng⁴ gé²?",
              mandarin: "哈，如果大家的想法跟你的一樣，那就沒人經營賭場了。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "賭場用語",
        intro: "俗語話「一百歲唔死都有新聞」。香港跑馬 1846 年開始，而澳門將賭博合法化係喺 1847 年。又係百幾年之後，1960 年更將博彩業確定為澳門經濟發展嘅龍頭大哥，事關澳門政府財政收入嘅一半係嚟自博彩稅收。Stanley 何嘅葡京酒店喺 1969 開業，壟斷晒一切，到到 2003 年賭權先開放，由一變六。你問我 Stanley 係乜誰？唓，何鴻燊吖嘛。睇嚟真係要介紹澳門賭場嘅用語畀大家至得嘞。",
        items: [
          { term: "籌碼種類", desc: "現金碼、泥碼、特碼" },
          { term: "賭枱種類", desc: "廿一點枱、百家樂枱、骰寶枱" },
          { term: "賭聖名言", desc: "賭博無必勝，輕注好怡情，閒錢來玩耍，保持娛樂性" }
        ],
        outro: ""
      }
    },

    // ==================== 第 20 課：漂在香港（已完整填寫） ====================
    {
      id: 20,
      topic: "移民",
      title: "漂在香港",
      pinyinTitle: "Piu¹ Zoi⁶ Hêng¹ Gong²",

      leadSentence: {
        cantonese: "按照港漂自己嘅統計，返歸、出國、留港各佔三分之一。",
        mandarin: "按照港漂自己的統計，回內地、出國、留港各佔三分之一。"
      },

      // 1. 課文（14 句）
      text: {
        fullAudio: "audio/20-1.mp3",
        sentences: [
          {
            cantonese: "同北漂唔同嘅係，漂喺香港嘅內地人難以有歸屬感。",
            pinyin: "Tung⁴ beg¹ piu¹ m⁴ tung⁴ gé³ hei⁶, piu¹ hei² Hêng¹ Gong² gé³ noi⁶ déi⁶ yen⁴ nan⁴ yi⁵ yeo⁵ guei¹ sug⁶ gem².",
            mandarin: "跟北漂不同的是，漂在香港的內地人很難有歸屬感。",
            audio: ""
          },
          {
            cantonese: "好多人覺得，香港只係一個中轉站，騎牛搵馬啫，斷斷唔會係最終嘅落腳地。",
            pinyin: "Hou² do¹ yen⁴ gog³ deg¹, Hêng¹ Gong² ji² hei⁶ yed¹ go³ zung¹ jun² zam⁶, ké⁴ ngeo⁴ wen² ma⁵ zé¹, dün⁶ dün⁶ m⁴ wui⁵ hei⁶ zêu³ zung¹ gé³ log⁶ gêg³ déi⁶.",
            mandarin: "很多人覺得，香港只是一個窺伺可乘之機的中轉站，絕對不會是歸宿地。",
            audio: ""
          },
          {
            cantonese: "的確，按照港漂自己嘅統計，返歸、出國、留港各佔三分之一。",
            pinyin: "Dig¹ kog³, ngon³ jiu³ gong² piu¹ ji⁶ géi² gé³ tung² gei³, fan¹ guei¹, cêd¹ guog³, leo⁴ gong² gog³ jim³ sam¹ fen⁶ ji¹ yed¹.",
            mandarin: "的確，按照港漂自己的統計，回內地、出國、留港各佔三分之一。",
            audio: ""
          },
          {
            cantonese: "點解又會噉嘅？",
            pinyin: "Dim² gai² yeo⁶ wui⁵ gem² gé²?",
            mandarin: "為什麼會是這樣？",
            audio: ""
          },
          {
            cantonese: "原因不外兩個。",
            pinyin: "Yun⁴ yen¹ bed¹ ngoi⁶ lêng⁵ go³.",
            mandarin: "原因不外兩條。",
            audio: ""
          },
          {
            cantonese: "一，職場上，有啲人喺香港嘅工作崗位同期待出現落差，或者適應唔到激烈競爭所帶嚟嘅壓力同氛圍。",
            pinyin: "Yed¹, jig¹ cêng⁴ sêng⁶, yeo⁵ di¹ yen⁴ hei² Hêng¹ Gong² gé³ gung¹ zog³ gong¹ wei⁶⁻² tung⁴ kéi⁴ doi⁶ cêd¹ yin⁶ log⁶ ca¹, wag⁶ zé² xig¹ ying³ m⁴ dou³⁻² gig¹ lid⁶ ging⁶ zeng¹ so² dai³ lei⁴ gé³ ngad³ lig⁶ tung⁴ fen¹ wei⁴.",
            mandarin: "一，職場上，有些人在香港的工作崗位跟期待出現落差，或者適應不了激烈競爭所帶來的壓力和氛圍。",
            audio: ""
          },
          {
            cantonese: "二，生活上，覺得好難融入呢個社會。",
            pinyin: "Yi⁶, seng¹ wud⁶ sêng⁶, gog³ deg¹ hou² nan⁴ yung⁴ yeb⁶ ni¹ go³ sé⁵ wui⁶⁻².",
            mandarin: "二，生活上，覺得很難融入這個社會。",
            audio: ""
          },
          {
            cantonese: "語言關唔好過。",
            pinyin: "Yu⁵ yin⁴ guan¹ m⁴ hou² guo³.",
            mandarin: "語言關不好過。",
            audio: ""
          },
          {
            cantonese: "成日都係「識聽唔識講」。",
            pinyin: "Séng⁴ yed⁶ dou¹ hei⁶ “xig¹ téng¹ m⁴ xig¹ gong²”.",
            mandarin: "來來去去都是「能聽懂，說不了」。",
            audio: ""
          },
          {
            cantonese: "社交嚟講，就冇嘢好傾，隔咗一層噉。",
            pinyin: "Sé⁵ gao¹ lei⁴ gong², zeo⁶ mou⁵ yé⁵ hou² king¹, gag³ zo² yed¹ ceng⁴ gem².",
            mandarin: "就社交來說，就沒法兒交流，隔了一層似的。",
            audio: ""
          },
          {
            cantonese: "講到住，仲慘。",
            pinyin: "Gong² dou³ ju⁶, zung⁶ cam².",
            mandarin: "說起住，更不是滋味。",
            audio: ""
          },
          {
            cantonese: "住慣大屋嘅北方人，總覺得香港嘅樓太逼仄，而且租間過得去嘅單位都萬萬聲。",
            pinyin: "Ju⁶ guan³ dai⁶ ngug¹ gé³ beg¹ fong¹ yen⁴, zung² gog³ deg¹ Hêng¹ Gong² gé³ leo⁴⁻² tai³ big¹ zeg¹, yi⁴ cé² zou¹ gan¹ guo³ deg¹ hêu³ gé³ dan¹ wei⁶⁻² dou¹ man⁶ man⁶⁻² séng¹.",
            mandarin: "習慣住大房子的北方人，總覺得香港的樓房太小，而且要租一套過得去的單元房，租金就過萬。",
            audio: ""
          },
          {
            cantonese: "講蝸居，係誇張啲，但始終係不爽。",
            pinyin: "Gong² wo¹ gêu¹, hei⁶ kua¹ zêng¹ di¹, dan⁶ qi² zung¹ hei⁶ bed¹ song².",
            mandarin: "說蝸居，是誇張了點兒。但心情就是不爽。",
            audio: ""
          },
          {
            cantonese: "打拚咗幾年，仲係原地踏步，唔到你唔諗㗎嘞。",
            pinyin: "Da² ping³ zo² géi² nin⁴, zung⁶ hei⁶ yun⁴ déi⁶ dab⁶ bou⁶, m⁴ dou³ néi⁵ m⁴ nem² ga³ leg³.",
            mandarin: "打拚了幾年，還是原地踏步，你就不能不考慮的了。",
            audio: ""
          }
        ]
      },

      // 2. 生詞（15 張卡片）
      vocab: [
        {
          word: "騎牛搵馬",
          pinyin: "ké⁴ ngeo⁴ wen² ma⁵",
          pos: "習用語",
          senses: [
            {
              meaning: "騎着牛找馬。比喻暫且安於現狀，等待更好的機會。",
              examples: [{ cantonese: "一步一步嚟，心急冇用。騎牛搵馬先啦。", mandarin: "一步一步來，別心急。先這麼着，然後等待機會好了。" }]
            }
          ],
          audio: ""
        },
        {
          word: "斷斷唔會",
          pinyin: "dün⁶ dün⁶ m⁴ wui⁵",
          pos: "複合動詞",
          senses: [
            {
              meaning: "「斷斷」表示「絕對」，即絕對不會",
              examples: [{ cantonese: "我了解佢，斷斷唔會做出噉嘅蠢事。", mandarin: "我了解她，絕對不會做出這樣的傻事兒。" }]
            }
          ],
          audio: ""
        },
        {
          word: "返歸",
          pinyin: "fan¹ guei¹",
          pos: "動詞",
          senses: [
            {
              meaning: "回家",
              examples: [{ cantonese: "幾時返歸？", mandarin: "什麼時候回家？" }]
            }
          ],
          audio: ""
        },
        {
          word: "識",
          pinyin: "xig¹",
          pos: "動詞",
          senses: [
            {
              meaning: "會；認識",
              examples: [
                { cantonese: "落嚟香港，要識英文，仲要識埋廣東話。", mandarin: "來香港，要懂英語，還要懂粵語。" },
                { cantonese: "我識佢，唔識佢細佬。", mandarin: "我認識他，不認識他的弟弟。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "傾",
          pinyin: "king¹",
          pos: "動詞",
          senses: [
            {
              meaning: "交談；討論",
              examples: [
                { cantonese: "得閒傾吓。", mandarin: "有空兒聊聊。" },
                { cantonese: "我哋傾緊個計劃。", mandarin: "我們正討論那個計劃。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "隔咗一層",
          pinyin: "gag³ zo² yed¹ ceng⁴",
          pos: "動詞結構",
          senses: [
            {
              meaning: "比喻有某種隔閡，無法直接溝通",
              examples: [{ cantonese: "由於文化差異，初初大家唔係傾得好埋，好似隔咗一層噉。", mandarin: "由於文化差異，剛開始大家談得並不暢快，好像有一堵牆分隔開。" }]
            }
          ],
          audio: ""
        },
        {
          word: "慘",
          pinyin: "cam²",
          pos: "形容詞",
          senses: [
            {
              meaning: "不幸",
              examples: [{ cantonese: "佢就慘囉，畀人打咗荷包。", mandarin: "他真倒霉，給人偷了錢包。" }]
            }
          ],
          audio: ""
        },
        {
          word: "無形中",
          pinyin: "mou⁴ ying⁴ zung¹",
          pos: "副詞",
          senses: [
            {
              meaning: "實際上",
              examples: [{ cantonese: "老闆同你升職，要你做嘅嘢多咗，無形中係減你薪啫。", mandarin: "老闆給你升職，要你幹的活兒多了，那實際上是減了你的工資。" }]
            }
          ],
          audio: ""
        },
        {
          word: "逼仄",
          pinyin: "big¹ zeg¹",
          pos: "形容詞",
          senses: [
            {
              meaning: "空間窄小",
              examples: [{ cantonese: "佢哋一家五個人，住得好逼仄。", mandarin: "他們一家五口人，住得很擠。" }]
            }
          ],
          audio: ""
        },
        {
          word: "萬萬聲",
          pinyin: "man⁶ man⁶⁻² séng¹",
          pos: "形容詞",
          senses: [
            {
              meaning: "「聲」表示強調數目之大",
              examples: [
                { cantonese: "而家買對名牌波鞋千千聲㗎。", mandarin: "現在一雙名牌球鞋得上千塊。" },
                { cantonese: "而家兩個人去轉台灣玩都成萬萬聲。", mandarin: "現在兩個人跑轉台灣也得一萬塊以上。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "唔到你唔",
          pinyin: "m⁴ dou³ néi⁵ m⁴",
          pos: "動詞結構",
          senses: [
            {
              meaning: "迫於無奈，你不能不",
              examples: [{ cantonese: "工廠趕貨，唔到你唔 OT。", mandarin: "工廠趕工，你不能不加班。" }]
            }
          ],
          audio: ""
        },
        {
          word: "你知啦",
          pinyin: "néi⁵ ji¹ la¹",
          pos: "話語標記",
          senses: [
            {
              meaning: "你懂的",
              examples: [{ cantonese: "你知啦，冇外國博士學位好難入香港嘅大學教書㗎。", mandarin: "沒有外國博士學位很難在香港的大學任教的，這你懂的。" }]
            }
          ],
          audio: ""
        },
        {
          word: "拉記",
          pinyin: "lai⁶ géi³",
          pos: "名詞",
          senses: [
            {
              meaning: "「記」是後綴，泛指處所，如「M 記」指麥當勞；「拉」是圖書館的英文第一音節的譯音；即指「圖書館」。大學生校園用語。",
              examples: [{ cantonese: "考試期間，拉記由朝早七點開放到晚黑十二點。", mandarin: "考試期間，圖書館從早上七點開放到晚上十二點。" }]
            }
          ],
          audio: ""
        },
        {
          word: "啩",
          pinyin: "gua³",
          pos: "句末助詞",
          senses: [
            {
              meaning: "表示懷疑；不確定",
              examples: [
                { cantonese: "係佢？——唔係啩？", mandarin: "是他？——不是吧。" },
                { cantonese: "個會幾時開？——聽講話喺月底啩。", mandarin: "會議什麼時候開？——聽說好像是在月底開。" }
              ]
            }
          ],
          audio: ""
        },
        {
          word: "阿 Sir",
          pinyin: "a³ sê⁴",
          pos: "名詞",
          senses: [
            {
              meaning: "指「老師」",
              examples: [
                { cantonese: "阿 Sir，我哋嘅成績點呀？", mandarin: "老師，我們的成績怎麼樣？（面稱）" },
                { cantonese: "佢哋班嘅阿 Sir 好好人，有問必答。", mandarin: "他們班的老師很不錯，有問必答。（背稱）" }
              ]
            }
          ],
          audio: ""
        }
      ],

      // 3. 微型會話（兩組共 20 句）
      dialogues: [
        {
          title: "融入香港：求學",
          fullAudio: "audio/20-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "點呀？嚟咗香港半年，適唔適應得到呢度嘅學習環境呀？",
              pinyin: "Dim² a³? Lei⁴ zo² Hêng¹ Gong² bun³ nin⁴, xig¹ m⁴ xig¹ ying³ deg¹ dou³⁻² ni¹ dou⁶ gé³ hog⁶ zab⁶ wan⁴ ging² a³?",
              mandarin: "怎樣？來了香港半年，能適應這兒的學習環境嗎？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "幾好。好彩落嚟之前做足功課。一吓適應唔到都知道喺邊度搵資料。",
              pinyin: "Géi² hou². Hou² coi² log⁶ lei⁴ ji¹ qin⁴ zou⁶ zug¹ gung¹ fo³. Yed¹ ha⁵ xig¹ ying³ m⁴ dou³⁻² dou¹ ji¹ dou³ hei² bin¹ dou⁶ wen² ji¹ liu⁶⁻².",
              mandarin: "還好，幸虧到來之前做好功課。一下子適應不了也知道在哪兒找資料。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "點樣利用呢度嘅教學資源好重要，掌握得好無形中就有主動權。",
              pinyin: "Dim² yêng⁶⁻² léi⁶ yung⁶ ni¹ dou⁶ gé³ gao³ hog⁶ ji¹ yun⁴ hou² zung⁶ yiu³, zêng² ngag¹ deg¹ hou² mou⁴ ying⁴ zung¹ zeo⁶ yeo⁵ ju² dung⁶ kün⁴.",
              mandarin: "怎樣利用這兒的教學資源很重要，掌握得好就等於有了主動權。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "我最大嘅體會就係呢度嘅學習、上堂、溝通模式同內地好唔同。",
              pinyin: "Ngo⁵ zêu³ dai⁶ gé³ tei² wui⁶ zeo⁶ hei⁶ ni¹ dou⁶ gé³ hog⁶ zab⁶, sêng⁵ tong⁴, keo¹ tung¹ mou⁴ xig¹ tung⁴ noi⁶ déi⁶ hou² m⁴ tung⁴.",
              mandarin: "我最大的體會就是這兒的學習、上課和溝通模式跟內地十分不同。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "呢度嘅主動權係喺學生度，而唔係成日等阿 Sir 問你問題。",
              pinyin: "Ni¹ dou⁶ gé³ ju² dung⁶ kün⁴ hei⁶ hei² hog⁶ sang¹ dou⁶, yi⁴ m⁴ hei⁶ séng⁴ yed⁶ deng² a³ sê⁴ men⁶ néi⁵ men⁶ tei⁴.",
              mandarin: "這兒的主動權是在學生那邊，而不是老等着老師問你問題。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "另外呢，你提問題，阿 Sir 淨係會引導你自己去發掘，因為好多問題係冇固定答案嘅。",
              pinyin: "Ling⁶ ngoi⁶ né¹, néi⁵ tei⁴ men⁶ tei⁴, a³ sê⁴ jing⁶ hei⁶ wui⁵ yen⁵ dou⁶ néi⁵ ji⁶ géi² hêu³ fad³ gued⁶, yen¹ wei⁶ hou² do¹ men⁶ tei⁴ hei⁶ mou⁵ gu³ ding⁶ dab³ ngon³ gé³.",
              mandarin: "另外嘛，你提問題，老師只會引導你自己去發掘，因為很多問題是沒有固定的答案的。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "噉嘅學法，會幫自己獨立思考，建立自信，清晰自身發展嘅方向。",
              pinyin: "Gem² gé³ hog⁶ fad³, wui⁵ bong¹ ji⁶ géi² dug⁶ leb⁶ xi¹ hao², gin³ leb⁶ ji⁶ sên³, qing¹ xig¹ ji⁶ sen¹ fad³ jin² gé³ fong¹ hêng³.",
              mandarin: "這樣學法，會幫助自己獨立思考，建立自信，清晰自身發展的方向。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "仲要盡快學識講粵語。校園裏面嘅粵語同社會上嘅粵語唔同㗎。",
              pinyin: "Zung⁶ yiu³ zên⁶ fai³ hog⁶ xig¹ gong² yud⁶ yu⁵. Hao⁶ yun⁴ lêu⁵ min⁶ gé³ yud⁶ yu⁵ tung⁴ sé⁵ wui⁶⁻² sêng⁶ gé³ yud⁶ yu⁵ m⁴ tung⁴ ga³.",
              mandarin: "還要盡快學會說粵語。校園裏面的粵語跟社會上的粵語是不同的。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "點唔同法？",
              pinyin: "Dim² m⁴ tung⁴ fad³?",
              mandarin: "怎麼不同？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "佢哋好習慣中英夾雜，而且會混合嚟用，譬如講「拉記」，即係圖書館。",
              pinyin: "Kêu⁵ déi⁶ hou² zab⁶ guan³ zung¹ ying¹ gab³ zab⁶, yi⁴ cé² wui⁵ wen⁶ heb⁶ lei⁴ yung⁶, péi³ yu⁴ gong² “lai⁶ géi³”, jig¹ hei⁶ tou⁴ xu¹ gun².",
              mandarin: "他們很習慣中英夾雜，而且會混合來用，譬如說「拉記」，就是圖書館。",
              audio: ""
            }
          ]
        },
        {
          title: "融入香港：求職",
          fullAudio: "audio/20-3.mp3",
          lines: [
            {
              speaker: "甲",
              cantonese: "你出年呢個時候就畢業囉噃，有乜打算呀？",
              pinyin: "Néi⁵ cêd¹ nin⁴⁽²⁾ ni¹ go³ xi⁴ heo⁶ zeo⁶ bed¹ yib⁶ lo³ bo³, yeo⁵ med¹ da² xun³ a³?",
              mandarin: "你明年這個時候就要畢業了，有什麼打算沒有？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "仲早，出年三四月份做畢業論文，五月份去諗都未遲。",
              pinyin: "Zung⁶ zou², cêd¹ nin⁴⁽²⁾ sam¹ séi³ yud⁶ fen⁶ zou⁶ bed¹ yib⁶ lên⁶ men⁴⁻², ng⁵ yud⁶ fen⁶ hêu³ nem² dou¹ méi⁶ qi⁴.",
              mandarin: "還早，明年三四月份做畢業論文，五月份去考慮還不晚。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "遲嘞，會好被動㗎。出年元旦一過，就要諗掂㗎嘞。",
              pinyin: "Qi⁴ leg³, wui⁵ hou² béi⁶ dung⁶ ga³. Cêd¹ nin⁴⁽²⁾ yun⁴ dan³ yed¹ guo³, zeo⁶ yiu³ nem² dim⁶ ga³ leg³.",
              mandarin: "晚了，會很被動的。明年元旦一過，就要考慮清楚了。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "使唔使咁緊張呀？",
              pinyin: "Sei² m⁴ sei² gem³ gen² zêng¹ a³?",
              mandarin: "用得着這麼着急嗎？",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "你諗住返內地定係留港發展先？定係兩邊都求職？",
              pinyin: "Néi⁵ nem² ju⁶ fan¹ noi⁶ déi⁶ ding⁶ hei⁶ leo⁴ gong² fad³ jin² xin¹? Ding⁶ hei⁶ lêng⁵ bin¹ dou¹ keo⁴ jig¹?",
              mandarin: "你打算回內地還是留港發展？還是兩邊都求職？",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "留港發展機會大啲啩。",
              pinyin: "Leo⁴ gong² fad³ jin² géi¹ wui⁶ dai⁶ di¹ gua³.",
              mandarin: "留港發展機會大一點兒吧。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "噉，你就要好好諗吓能唔能夠適應到香港嘅工作強度同工作文化囉喎。",
              pinyin: "Gem², néi⁵ zeo⁶ yiu³ hou² hou² nem² ha⁵ neng⁴ m⁴ neng⁴ geo³ xig¹ ying³ dou³⁻² Hêng¹ Gong² gé³ gung¹ zog³ kêng⁴ dou⁶ tung⁴ gung¹ zog³ men⁴ fa³ lo³ wo³.",
              mandarin: "那麼，你現在就要好好兒考慮考慮是否能適應香港的工作強度和工作文化了。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "好，多謝你嘅提醒。",
              pinyin: "Hou², do¹ zé⁶ néi⁵ gé³ tei⁴ xing².",
              mandarin: "好，謝謝你的提醒。",
              audio: ""
            },
            {
              speaker: "甲",
              cantonese: "你知啦，而家搵工好難。你不妨由底層做起，唔好吓吓強調學歷同薪酬嘅落差。",
              pinyin: "Néi⁵ ji¹ la¹, yi⁴ ga¹ wen² gung¹ hou² nan⁴. Néi⁵ bed¹ fong⁴ yeo⁴ dei² ceng⁴ zou⁶ héi², m⁴ hou² ha⁵ ha⁵ kêng⁴ diu⁶ hog⁶ lig⁶ tung⁴ sen¹ ceo⁴ gé³ log⁶ ca¹.",
              mandarin: "你懂的，現在找工作很難。你不妨從基層做起，不要老是強調學歷和薪酬的落差。",
              audio: ""
            },
            {
              speaker: "乙",
              cantonese: "係，我都聽講過好多有博士學位嘅人排緊隊㗎。",
              pinyin: "Hei⁶, ngo⁵ dou¹ téng¹ gong² guo³ hou² do¹ yeo⁵ bog³ xi⁶ hog⁶ wei⁶⁻² gé³ yen⁴ pai⁴ gen² dêu⁶⁻² ga³.",
              mandarin: "是，我聽說過很多持有博士學位的人正在排着隊呢。",
              audio: ""
            }
          ]
        }
      ],

      // 4. 鬼馬詞語話你知
      slang: {
        title: "□（hea³）",
        intro: "隨着「宅」、「宅男」、「宅女」的出現，香港話相應地出現了有音無字的 □（讀作 hea³），形容一種盡量不消耗體力、盡量不動用腦筋的生存狀態。基本意義有二：",
        items: [
          {
            term: "宅在家裏不出門",
            desc: "形容整天閒待在家裏。",
            example: "例：外面落雨，成個週末 □ 喺屋企煲碟追劇。抽象一點兒可以說：個仔寧願 □ 喺屋企都唔搵工。"
          },
          {
            term: "做事漫無目的，得過且過",
            desc: "形容敷衍了事、不認真對待工作。",
            example: "例：公司嘢 □ 吓 □ 吓咁做，博炒呀？又：啲嘢係咁 □ 住嚟做，點得㗎？"
          }
        ],
        outro: ""
      }
    }
  ],

  // ==================== 專題：粵語傳意項目（第 10 課與第 11 課之間） ====================
  communicative: {
    title: "粵語傳意項目",
    subtitle: "試試擺脫注音，跟着 MP3 一塊練交際。",
    fullAudio: "audio/003.mp3",
    items: [
      {
        id: 1,
        title: "打電話",
        tagline: "還要知道，怎麼接電話喎",
        lines: [
          { cantonese: "喂，唔該鄭生吖。", mandarin: "喂，勞駕找鄭先生。", audio: "" },
          { cantonese: "喂，唔該鄭生，我同佢有約嘅。", mandarin: "喂，勞駕找鄭先生，我跟他有約的。", audio: "" },
          { cantonese: "唔好意思，我哋呢度冇人姓鄭個噃。", mandarin: "對不起，我們這兒沒人姓鄭的。", audio: "" },
          { cantonese: "唔好意思，我哋呢度有兩個姓鄭嘅。", mandarin: "對不起，我們這兒有兩位姓鄭的。", audio: "" },
          { cantonese: "唔好意思，佢行開咗，轉頭再打啦。", mandarin: "對不起，他不在位子上，回頭再打吧。", audio: "" }
        ]
      },
      {
        id: 2,
        title: "打招呼",
        tagline: "只會講「你好」，就太 low",
        lines: [
          { cantonese: "早晨，飲完茶嚟？", mandarin: "早上好，喝了早茶了吧？", audio: "" },
          { cantonese: "好耐冇見噃，幾時得閒飲茶呀？", mandarin: "好久沒見，什麼時候有空兒喝喝茶呀？", audio: "" },
          { cantonese: "早晨，咁蹺喺度撞到你嘅？", mandarin: "早上好，在這兒碰見你真巧。", audio: "" },
          { cantonese: "帶個女去返學呀？", mandarin: "領着小女兒去上學呀？", audio: "" },
          { cantonese: "我而家趕時間，晏啲打電話畀你。", mandarin: "我現在趕時間，待會兒給你電話。", audio: "" }
        ]
      },
      {
        id: 3,
        title: "中式快餐",
        tagline: "記得點套餐，檸茶少冰走甜更健康",
        lines: [
          { cantonese: "喂，唔該班腩豆腐飯加底。", mandarin: "勞駕石斑豆腐飯，飯要多點兒。", audio: "" },
          { cantonese: "喂，唔該乾炒牛河，一杯檸樂。", mandarin: "勞駕醬油炒牛肉河粉，一杯可樂加檸檬。", audio: "" },
          { cantonese: "我呢，炸兩，魚生粥走青。", mandarin: "我呢，油條捲腸粉，魚片兒粥，免蔥花兒。", audio: "" },
          { cantonese: "我呢，叉蛋飯，快馬。", mandarin: "我呢，叉燒肉配雞蛋飯，請快點兒上。", audio: "" },
          { cantonese: "盛惠百卅蚊，唔該先畀錢吖。", mandarin: "一共一百三十塊，請先付款。", audio: "" }
        ]
      },
      {
        id: 4,
        title: "美容護膚品",
        tagline: "不如多給我點兒試用品",
        lines: [
          { cantonese: "試吓呢隻新配方咧。", mandarin: "試試這種新配方，好嗎？", audio: "" },
          { cantonese: "我畀你喺手度試吓先。", mandarin: "我讓你先在手上試一試。", audio: "" },
          { cantonese: "早晚用，喺面度拍完爽膚水之後用。", mandarin: "早晚使用，臉上沾上爽膚水以後使用。", audio: "" },
          { cantonese: "用咁多分量就夠。", mandarin: "用這麼些分量就夠。", audio: "" },
          { cantonese: "隻產品啱啱推出，買兩支有優惠價。", mandarin: "這產品剛剛推出，買兩支有優惠價。", audio: "" }
        ]
      },
      {
        id: 5,
        title: "交通",
        tagline: "看看人家怎麼坐車不會堵",
        lines: [
          { cantonese: "香港嘅交通都算方便，但係人多呢。", mandarin: "香港的交通都算方便，但是人多着哪。", audio: "" },
          { cantonese: "港島北岸嘅交通比起南岸好好多。", mandarin: "港島北岸的交通比南岸好很多。", audio: "" },
          { cantonese: "我朝朝返工都係逼完地鐵逼巴士。", mandarin: "我每天早上上班都是擠完地鐵擠巴士。", audio: "" },
          { cantonese: "唔該有落，前面路口吖。", mandarin: "勞駕有下的，前面路口好了。", audio: "" },
          { cantonese: "前面塞死，兜遠啲，制唔制？", mandarin: "前面擁堵，走遠一點兒，可以嗎？", audio: "" }
        ]
      },
      {
        id: 6,
        title: "應承",
        tagline: "周星星都說了，「應承得你，一定做到」",
        lines: [
          { cantonese: "你應承過我個噃。", mandarin: "你答應我的。", audio: "" },
          { cantonese: "我唔會咁快應承你，等我諗過先。", mandarin: "我不會那麼快答應你，讓我先考慮考慮。", audio: "" },
          { cantonese: "我個位同佢對調？冇得傾。", mandarin: "我的位子跟他對調？不可能。", audio: "" },
          { cantonese: "借錢畀佢，講笑搵第樣喇。", mandarin: "借錢給他，別開玩笑了。", audio: "" },
          { cantonese: "佢唔制，你都冇符喎。", mandarin: "她不答應你也沒轍。", audio: "" }
        ]
      },
      {
        id: 7,
        title: "謝意",
        tagline: "「唔該」和「多謝」有不同",
        lines: [
          { cantonese: "我同你買咗本書返嚟嘞。——唔該你噃。", mandarin: "我給你買了那本書回來了。——謝謝你了。", audio: "" },
          { cantonese: "呢件事交畀我做啦。——多謝你先。", mandarin: "這事兒交給我辦吧。——先謝謝你了。", audio: "" },
          { cantonese: "辦唔辦得成都多謝你先。", mandarin: "辦成辦不成都先謝謝你。", audio: "" },
          { cantonese: "我唔知點感謝至好。——唔使咁客氣。", mandarin: "我不知道怎樣感謝你。——別客氣。", audio: "" },
          { cantonese: "麻煩晒你噃。——乜說話吖，應該嘅。", mandarin: "真麻煩你了。——哪裏哪裏，應該的。", audio: "" }
        ]
      },
      {
        id: 8,
        title: "中意",
        tagline: "如果我想跟人表白……",
        lines: [
          { cantonese: "你中唔中意過澳門玩？——幾啦。", mandarin: "你喜歡去澳門玩兒嗎？——還可以吧。", audio: "" },
          { cantonese: "你中意乜，唔中意乜，話畀我聽吖。", mandarin: "你喜歡什麼，不喜歡什麼，告訴我吧。", audio: "" },
          { cantonese: "我中意綠色條裙多啲。", mandarin: "我比較喜歡那綠色的裙子。", audio: "" },
          { cantonese: "你中意食飯定食麵？——兩樣都得。", mandarin: "你喜歡吃飯還是吃麵？——兩樣都行。", audio: "" },
          { cantonese: "我一啲都唔中意 OT。", mandarin: "我一點兒也不喜歡加班工作。", audio: "" }
        ]
      },
      {
        id: 9,
        title: "乜嘢",
        tagline: "學人「串串哋」",
        lines: [
          { cantonese: "唔食嘢，點做嘢。", mandarin: "不吃東西，怎麼幹活兒。", audio: "" },
          { cantonese: "乜嘢嚟㗎，核突到死。", mandarin: "什麼來的，噁心死了。", audio: "" },
          { cantonese: "乜嘢咁交關呀，千零蚊咋嘛。", mandarin: "有什麼了不起的，千把塊錢而已。", audio: "" },
          { cantonese: "你唔好扮嘢。", mandarin: "你別裝蒜。", audio: "" },
          { cantonese: "你淨係識搵嘢嚟講。", mandarin: "你光會胡攪蠻纏。", audio: "" }
        ]
      },
      {
        id: 10,
        title: "忙啲乜",
        tagline: "忙着學粵語",
        lines: [
          { cantonese: "你近排忙唔忙呀？", mandarin: "最近忙嗎？", audio: "" },
          { cantonese: "打呢份工幾時都咁忙㗎啦。", mandarin: "幹這工作，哪有空閒的時候呀。", audio: "" },
          { cantonese: "你忙緊乜嘢？", mandarin: "你在忙什麼？", audio: "" },
          { cantonese: "忙到冇時間食飯。", mandarin: "忙得連吃飯的時間也沒有。", audio: "" },
          { cantonese: "忙到冇時間陪太太，慘。", mandarin: "忙得沒時間陪太太，唉。", audio: "" }
        ]
      },
      {
        id: 11,
        title: "咪做水魚",
        tagline: "砍價辨真大支招",
        lines: [
          { cantonese: "黑店成日諗計呃人錢，醒定啲噃。", mandarin: "無良商店整天想辦法騙你錢，當心點兒。", audio: "" },
          { cantonese: "你想買數碼相機咩？氹你買水貨。", mandarin: "你想買數碼相機嗎？遊說你買水貨。", audio: "" },
          { cantonese: "你想買手機咩？整部翻新嘅畀你。", mandarin: "你想買手機嗎？賣你一部翻新的。", audio: "" },
          { cantonese: "你想買海味咩？搞亂斤同両搶錢。", mandarin: "你想買海味嗎？混淆斤和両強搶。", audio: "" },
          { cantonese: "對於噉嘅行為，保留證據去報警。", mandarin: "對於這樣的行為，保留證據去報警。", audio: "" }
        ]
      },
      {
        id: 12,
        title: "唔好意思",
        tagline: "當你犯錯的時候……",
        lines: [
          { cantonese: "唔好意思，打錯電話。", mandarin: "不好意思，打錯電話了。", audio: "" },
          { cantonese: "唔好意思，記錯咗時間。", mandarin: "不好意思，記錯了時間。", audio: "" },
          { cantonese: "唔好意思，我以後會小心㗎嘞。", mandarin: "不好意思，我以後會更小心。", audio: "" },
          { cantonese: "唔好意思，我臨時有事，唔嚟得。", mandarin: "不好意思，我臨時有事，來不了。", audio: "" },
          { cantonese: "唔好意思，同我暢開呢一百蚊吖。", mandarin: "不好意思，幫我破開這一百塊錢吧。", audio: "" }
        ]
      },
      {
        id: 13,
        title: "表達意見",
        tagline: "拿把麥在手上",
        lines: [
          { cantonese: "你點睇佢個人？", mandarin: "他為人怎麼樣？", audio: "" },
          { cantonese: "你點睇呢個建議？", mandarin: "你看這個建議怎麼樣？", audio: "" },
          { cantonese: "佢噉講法唔錯得晒。", mandarin: "她這樣講並非全不合理。", audio: "" },
          { cantonese: "我諗大家應該考慮吓佢哋嘅意見。", mandarin: "我覺得大家應該考慮一下他們的意見。", audio: "" },
          { cantonese: "唔好嗱嗱聲就否定人哋嘅意見。", mandarin: "別急着否定別人的意見。", audio: "" }
        ]
      },
      {
        id: 14,
        title: "有冇搞錯",
        tagline: "當你不滿的時候……",
        lines: [
          { cantonese: "有冇搞錯，咁早嚟排隊？", mandarin: "那麼早就排上隊，用不着吧。", audio: "" },
          { cantonese: "有冇搞錯，你前面仲有三個人排隊㗎。", mandarin: "別胡來，你前面還有仨人排隊呢。", audio: "" },
          { cantonese: "有冇搞錯，就攞雞碎咁多錢出嚟？", mandarin: "就拿那丁點錢出來，太不像話了。", audio: "" },
          { cantonese: "有冇搞錯，噉嘅水平就話去做翻譯？", mandarin: "就那破水平就要去當翻譯，不怕寒磣？", audio: "" },
          { cantonese: "有冇搞錯，噉嘅說話都講得出口！", mandarin: "去你的，這樣的話也能說出來！", audio: "" }
        ]
      },
      {
        id: 15,
        title: "開導",
        tagline: "當你不爽的時候……",
        lines: [
          { cantonese: "係噉㗎喇，諗開啲啦。", mandarin: "哪兒哪兒都一樣，你還是想開點兒吧。", audio: "" },
          { cantonese: "係噉㗎喇，仔大仔世界。", mandarin: "哪兒哪兒都一樣，兒女大了就要獨立。", audio: "" },
          { cantonese: "係噉㗎喇，冇免費午餐㗎。", mandarin: "哪兒哪兒都一樣，沒有免費午餐的。", audio: "" },
          { cantonese: "係噉㗎喇，職場上要抵得諗。", mandarin: "哪兒哪兒都一樣，職場上要不怕吃虧。", audio: "" },
          { cantonese: "係噉㗎喇，在商言商吖嘛。", mandarin: "哪兒哪兒都一樣，這就叫在商言商。", audio: "" }
        ]
      },
      {
        id: 16,
        title: "返工放工",
        tagline: "其實我想放假",
        lines: [
          { cantonese: "早晨，返工呀？", mandarin: "早上好，上班去嗎？", audio: "" },
          { cantonese: "你返幾點㗎？", mandarin: "你幾點上班？", audio: "" },
          { cantonese: "你放幾點？", mandarin: "你幾點下班？", audio: "" },
          { cantonese: "你哋收幾點？", mandarin: "你們幾點停止營業？", audio: "" },
          { cantonese: "我哋食晏都有人喺度嘅。", mandarin: "我們午飯期間會有人在的。", audio: "" }
        ]
      },
      {
        id: 17,
        title: "可能",
        tagline: "人生就像一盒巧克力",
        lines: [
          { cantonese: "你要嘅，可以拎走。", mandarin: "你要的，可以拿走。", audio: "" },
          { cantonese: "個會押後舉行，極之可能。", mandarin: "會議延後舉行，十分可能。", audio: "" },
          { cantonese: "借晒啲錄音帶畀你，你又想呀你。", mandarin: "把所有的錄音帶借給你，不可能。", audio: "" },
          { cantonese: "一日行勻晒咁多地方，邊度得啫？", mandarin: "一天把那麼些地方都跑遍了，哪兒行呀？", audio: "" },
          { cantonese: "佢聽日嚟唔嚟得到，都話唔埋。", mandarin: "他明天來得了來不了，實在不好說。", audio: "" }
        ]
      },
      {
        id: 18,
        title: "申辯",
        tagline: "當你被誤解的時候……",
        lines: [
          { cantonese: "唔關我事，佢自己攞嚟衰啫。", mandarin: "沒我的事兒，他自找的。", audio: "" },
          { cantonese: "你冇預早通知我，唔怪得我冇嚟。", mandarin: "你沒預早通知我，不能怪我沒到。", audio: "" },
          { cantonese: "你噉講好冇道理個噃，諗真啲至講。", mandarin: "你這說話沒有道理，考慮清楚再說。", audio: "" },
          { cantonese: "你唔好急住先，聽我講吓。", mandarin: "你先別急，讓我解釋。", audio: "" },
          { cantonese: "佢原本想叫埋你，你電話又唔通。", mandarin: "他原本想把你也叫上，但是你電話打不通。", audio: "" }
        ]
      },
      {
        id: 19,
        title: "唔在乎",
        tagline: "I don't care.",
        lines: [
          { cantonese: "食乜嘢，你話事，我冇所謂。", mandarin: "吃什麼，你說了算，我無所謂。", audio: "" },
          { cantonese: "你想點就點，由得你。", mandarin: "你愛怎麼樣就怎麼樣，隨便你。", audio: "" },
          { cantonese: "邊個想去就去，我唔理。", mandarin: "誰愛去誰去，我管不着。", audio: "" },
          { cantonese: "邊個中意買就買，我唔買。", mandarin: "誰愛買誰買，我不買。", audio: "" },
          { cantonese: "我個人冇咁多講究，過得去就得。", mandarin: "我這人沒那麼些講究，過得去就行。", audio: "" }
        ]
      },
      {
        id: 20,
        title: "適應香港",
        tagline: "港漂一族啊",
        lines: [
          { cantonese: "你嚟咗香港幾耐呀？", mandarin: "你來了香港多久？", audio: "" },
          { cantonese: "年幾兩年嘞。", mandarin: "一年多，不到兩年。", audio: "" },
          { cantonese: "住得慣唔慣呀？", mandarin: "住習慣嗎？", audio: "" },
          { cantonese: "初時唔慣，而家慢慢慣咗嘞。", mandarin: "開始不習慣，現在慢慢適應了。", audio: "" },
          { cantonese: "香港人乜都要快，要比人快。", mandarin: "香港人什麼都要快，都要比別人快。", audio: "" }
        ]
      }
    ]
  }
};
