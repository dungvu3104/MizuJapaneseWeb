/* Mizu Japanese · Feed chill clips: slow, quiet everyday moments (original scenes and lines) */
/* line: who|japanese|reading|english|vietnamese|feeling|reaction|action|directions */
const FDCHILL=[
{id:'ch-night',f:'chill',lv:'N5',t:'夜の 音楽',te:'Night music',tv:'Nhạc đêm',sc:[{b:'nightroom',n:1,c:'ユキ:112:1.12,ネコ:258'}],l:[
`ユキ|今日も 一日 おつかれさま。|きょうも いちにち おつかれさま。|Good work today, too.|Hôm nay cũng vất vả rồi.|happy|||cam:w`,
`ユキ|お茶を 入れました。あたたかいです。|おちゃを いれました。あたたかいです。|I made some tea. It's warm.|Mình pha trà rồi. Ấm quá.|neu|||p:ユキ=cup`,
`ユキ|しずかな 音楽を 聞きましょう。|しずかな おんがくを ききましょう。|Let's listen to some quiet music.|Mình nghe chút nhạc nhẹ nhé.|neu|||`,
`ネコ|にゃあ。|にゃあ。|Meow.|Meo.|happy|||`,
`ユキ|ネコも ねむそうですね。|ネコも ねむそうですね。|The cat looks sleepy too.|Mèo cũng có vẻ buồn ngủ nhỉ.|happy|||`,
`ユキ|また あした。おやすみなさい。|また あした。おやすみなさい。|See you tomorrow. Good night.|Hẹn mai nhé. Chúc ngủ ngon.|neu|||`],
k:['音楽|おんがく|music|âm nhạc','お茶|おちゃ|tea|trà','しずか|しずか|quiet|yên tĩnh','ねむい|ねむい|sleepy|buồn ngủ']},

{id:'ch-rain',f:'chill',lv:'N5',t:'雨の 午後',te:'A rainy afternoon',tv:'Buổi chiều mưa',sc:[{b:'rainwin',c:'ミナミ:112:1.12'}],l:[
`|雨の 音が 聞こえます。|あめの おとが きこえます。|You can hear the sound of rain.|Có thể nghe thấy tiếng mưa.|neu|||cam:w`,
`ミナミ|今日は どこも 行きません。|きょうは どこも いきません。|I'm not going anywhere today.|Hôm nay mình không đi đâu cả.|neu|||`,
`ミナミ|本を 読んで、ゆっくり します。|ほんを よんで、ゆっくり します。|I'll read a book and take it easy.|Mình sẽ đọc sách và thư thả.|happy|||p:ミナミ=book`,
`ミナミ|雨の 日も 好きです。|あめの ひも すきです。|I like rainy days too.|Mình cũng thích ngày mưa.|happy|||`,
`|窓の 外は 少し 暗く なりました。|まどの そとは すこし くらく なりました。|Outside the window, it got a little dark.|Bên ngoài cửa sổ trời đã tối đi một chút.|neu|||`],
k:['雨|あめ|rain|mưa','音|おと|sound|âm thanh','窓|まど|window|cửa sổ','ゆっくり|ゆっくり|slowly, at ease|thong thả']},

{id:'ch-stars',f:'chill',lv:'N5',t:'星を 見に',te:'Going to see the stars',tv:'Đi ngắm sao',sc:[{b:'rooftop',n:1,c:'ハル:104:1.06,ユキ:250:1.06'}],l:[
`|夜の 屋上は とても しずかです。|よるの おくじょうは とても しずかです。|The rooftop at night is very quiet.|Sân thượng ban đêm rất yên tĩnh.|neu|||cam:w`,
`ハル|見て。星が きれいだよ。|みて。ほしが きれいだよ。|Look. The stars are beautiful.|Nhìn kìa. Sao đẹp quá.|happy||point|`,
`ユキ|本当。たくさん ありますね。|ほんとう。たくさん ありますね。|Really. There are so many.|Thật. Nhiều quá nhỉ.|happy|||`,
`ハル|あ、流れ星。|あ、ながれぼし。|Oh, a shooting star.|A, sao băng.|happy|||`,
`ユキ|何を おねがいしましたか。|なにを おねがいしましたか。|What did you wish for?|Cậu đã ước gì vậy?|think|||`,
`ハル|ひみつです。|ひみつです。|It's a secret.|Bí mật.|happy|||`],
k:['星|ほし|star|ngôi sao','屋上|おくじょう|rooftop|sân thượng','流れ星|ながれぼし|shooting star|sao băng','ひみつ|ひみつ|secret|bí mật']},

{id:'ch-dusk',f:'chill',lv:'N4',t:'川の そばで',te:'By the river',tv:'Bên dòng sông',sc:[{b:'dusk',c:'ケンタ:120:1.06'}],l:[
`|夕方の 川は オレンジ色です。|ゆうがたの かわは オレンジいろです。|The river in the evening is orange.|Dòng sông lúc chiều tà màu cam.|neu|||cam:w`,
`ケンタ|仕事の あとで、少し 散歩します。|しごとの あとで、すこし さんぽします。|After work, I take a short walk.|Sau giờ làm, mình đi dạo một chút.|neu|||`,
`ケンタ|風が 気持ちいいです。|かぜが きもちいいです。|The wind feels nice.|Gió thật dễ chịu.|happy|||`,
`ケンタ|鳥が 家へ 帰って いきます。|とりが いえへ かえって いきます。|The birds are flying home.|Lũ chim đang bay về tổ.|neu|||`,
`ケンタ|ぼくも そろそろ 帰ろう。|ぼくも そろそろ かえろう。|I should head home soon too.|Mình cũng sắp về thôi.|happy|||m:ケンタ>250`],
k:['夕方|ゆうがた|evening|chiều tối','散歩|さんぽ|a walk|đi dạo','風|かぜ|wind|gió','気持ちいい|きもちいい|feels nice|dễ chịu']},

{id:'ch-snow',f:'chill',lv:'N5',t:'雪の 夜',te:'A snowy night',tv:'Đêm tuyết',sc:[{b:'snow',n:1,c:'ユキ:118:1.1'}],l:[
`|雪が しずかに ふって います。|ゆきが しずかに ふって います。|Snow is falling quietly.|Tuyết đang rơi lặng lẽ.|neu|||cam:w`,
`ユキ|わあ、まっしろ。|わあ、まっしろ。|Wow, it's all white.|Oa, trắng xóa.|happy|||`,
`ユキ|さむいですね。手が つめたいです。|さむいですね。てが つめたいです。|It's cold, isn't it? My hands are cold.|Lạnh nhỉ. Tay mình lạnh cóng.|nervous|||`,
`ユキ|自動販売機で あたたかい お茶を 買います。|じどうはんばいきで あたたかい おちゃを かいます。|I'll buy hot tea from the vending machine.|Mình mua trà nóng ở máy bán hàng tự động.|neu|||p:ユキ=cup`,
`ユキ|あたたかい。ほっと します。|あたたかい。ほっと します。|So warm. What a relief.|Ấm quá. Nhẹ cả người.|happy|||`],
k:['雪|ゆき|snow|tuyết','つめたい|つめたい|cold (to the touch)|lạnh','自動販売機|じどうはんばいき|vending machine|máy bán hàng tự động','あたたかい|あたたかい|warm|ấm']},

{id:'ch-morning',f:'chill',lv:'N5',t:'しずかな 朝',te:'A quiet morning',tv:'Buổi sáng yên tĩnh',sc:[{b:'morning',c:'ミナミ:120:1.12,ネコ:262'}],l:[
`|朝の 光が 入って きました。|あさの ひかりが はいって きました。|The morning light came in.|Ánh nắng ban mai đã chiếu vào.|neu|||cam:w`,
`ミナミ|おはよう。よく ねた？|おはよう。よく ねた？|Morning. Did you sleep well?|Chào buổi sáng. Ngủ ngon không?|happy||wave|`,
`ネコ|にゃ。|にゃ。|Mew.|Meo.|happy|||`,
`ミナミ|コーヒーの いい におい。|コーヒーの いい におい。|The nice smell of coffee.|Mùi cà phê thơm quá.|happy|||p:ミナミ=cup`,
`ミナミ|今日は 日曜日。ゆっくり しよう。|きょうは にちようび。ゆっくり しよう。|Today is Sunday. Let's take it slow.|Hôm nay là Chủ nhật. Thong thả thôi.|happy|||`],
k:['朝|あさ|morning|buổi sáng','光|ひかり|light|ánh sáng','におい|におい|smell|mùi','日曜日|にちようび|Sunday|Chủ nhật']},

{id:'ch-letter',f:'chill',lv:'N5',t:'夜の 手紙',te:'A letter at night',tv:'Lá thư đêm khuya',sc:[{b:'nightroom',n:1,c:'ハル:112:1.12'}],l:[
`|夜。ハルさんは 手紙を 書いて います。|よる。ハルさんは てがみを かいて います。|Night. Haru is writing a letter.|Đêm. Haru đang viết thư.|neu|||cam:w;p:ハル=book`,
`ハル|おばあちゃん、元気ですか。|おばあちゃん、げんきですか。|Grandma, how are you?|Bà ơi, bà có khỏe không?|neu|||`,
`ハル|東京は もう 冬です。|とうきょうは もう ふゆです。|It's already winter in Tokyo.|Tokyo đã vào đông rồi.|neu|||`,
`ハル|毎日 学校で がんばって います。|まいにち がっこうで がんばって います。|I'm doing my best at school every day.|Ngày nào cháu cũng cố gắng ở trường.|happy|||`,
`ハル|春に 会いに 行きます。|はるに あいに いきます。|I'll come to see you in spring.|Mùa xuân cháu sẽ về thăm bà.|happy|||`],
k:['手紙|てがみ|letter|thư','元気|げんき|well, healthy|khỏe','冬|ふゆ|winter|mùa đông','春|はる|spring|mùa xuân']},

{id:'ch-train',f:'chill',lv:'N4',t:'夜の 電車',te:'The night train',tv:'Chuyến tàu đêm',sc:[{b:'train',n:1,c:'ケンタ:150:1.3'}],l:[
`|夜の 電車。人は 少ないです。|よるの でんしゃ。ひとは すくないです。|The night train. There are few people.|Chuyến tàu đêm. Ít người.|neu|||cam:w`,
`ケンタ|今日は ちょっと つかれました。|きょうは ちょっと つかれました。|I'm a little tired today.|Hôm nay mình hơi mệt.|sad|||`,
`ケンタ|イヤホンで 好きな 歌を 聞きます。|イヤホンで すきな うたを ききます。|I listen to my favorite song with earphones.|Mình nghe bài hát yêu thích bằng tai nghe.|happy|||`,
`ケンタ|町の 光が きれいです。|まちの ひかりが きれいです。|The city lights are pretty.|Ánh đèn thành phố đẹp quá.|happy|||`,
`ケンタ|あしたも がんばろう。|あしたも がんばろう。|I'll do my best tomorrow too.|Mai lại cố gắng nhé.|happy|||`],
k:['電車|でんしゃ|train|tàu điện','つかれる|つかれる|to get tired|mệt','歌|うた|song|bài hát','町|まち|town|thị trấn']},

{id:'ch-balcony',f:'chill',lv:'N4',t:'あじさいと 雨',te:'Hydrangeas and rain',tv:'Cẩm tú cầu và mưa',sc:[{b:'balcony',n:1,r:0,c:'ユキ:236:1.12'}],l:[
`|六月。雨の 夜です。|ろくがつ。あめの よるです。|June. A rainy night.|Tháng sáu. Một đêm mưa.|neu|||cam:w`,
`ユキ|あじさいが きれいに さいて います。|あじさいが きれいに さいて います。|The hydrangeas are blooming beautifully.|Hoa cẩm tú cầu đang nở rất đẹp.|happy|||`,
`ユキ|海の 向こうが 少し 明るいですね。|うみの むこうが すこし あかるいですね。|It's a little bright beyond the sea.|Phía bên kia biển hơi sáng nhỉ.|think|||`,
`ユキ|雨の 音を 聞くと、心が しずかに なります。|あめの おとを きくと、こころが しずかに なります。|When I hear the rain, my heart grows calm.|Nghe tiếng mưa, lòng mình dịu lại.|neu|||`,
`ユキ|もう 少し ここに いよう。|もう すこし ここに いよう。|I'll stay here a little longer.|Ở đây thêm chút nữa thôi.|happy|||`],
k:['あじさい|あじさい|hydrangea|hoa cẩm tú cầu','海|うみ|sea|biển','明るい|あかるい|bright|sáng','心|こころ|heart, mind|tâm hồn']}
];
if(typeof FDX!=='undefined')FDX.push(...FDCHILL);
