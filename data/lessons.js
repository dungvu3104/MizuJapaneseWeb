/* Mizu Japanese · Full lessons: vocabulary, grammar, stories, quizzes */
/* ---------- Full lessons ---------- */
const F={
1:{v:`わたし|私|I
わたしたち|私たち|we
あなた||you
あのひと|あの人|that person, he, she
あのかた|あの方|that person (polite)
みなさん|皆さん|everyone
～さん||Mr, Ms (after a name)
～ちゃん||added to a child's name
～じん|～人|a person from ~
せんせい|先生|teacher (not for yourself)
きょうし|教師|teacher, instructor
がくせい|学生|student
かいしゃいん|会社員|company employee
しゃいん|社員|employee of a company
ぎんこういん|銀行員|bank employee
いしゃ|医者|doctor
けんきゅうしゃ|研究者|researcher
エンジニア||engineer
だいがく|大学|university
びょういん|病院|hospital
でんき|電気|electricity, light
だれ||who
どなた||who (polite)
～さい|～歳|~ years old
なんさい|何歳|how old
おいくつ||how old (polite)
はい||yes
いいえ||no
しつれいですが|失礼ですが|excuse me, but
おなまえは|お名前は|may I have your name?
はじめまして||how do you do
～からきました|～から来ました|I came from ~
どうぞよろしく おねがいします|どうぞよろしく お願いします|nice to meet you
こちらは～さんです||this is Mr or Ms ~
アメリカ||USA
イギリス||UK
かんこく|韓国|South Korea
ちゅうごく|中国|China
にほん|日本|Japan`,
g:[{p:'N1 は N2 です',m:'"N1 is N2." は marks the topic and is read "wa" here. です ends the sentence politely.',ex:[['私は学生です。','わたしは がくせいです。','I am a student.']]},
{p:'N1 は N2 じゃ（では）ありません',m:'The negative of です: "N1 is not N2". じゃ is spoken; では is more formal.',ex:[['私は先生じゃありません。','わたしは せんせいじゃ ありません。','I am not a teacher.']]},
{p:'N1 は N2 ですか',m:'Put か at the end to make a question. Answer with はい or いいえ.',ex:[['あの人は医者ですか。','あのひとは いしゃですか。','Is that person a doctor?'],['はい、医者です。','はい、いしゃです。','Yes, a doctor.']]},
{p:'N も N です',m:'も means "also". It takes the place of は.',ex:[['ハルさんも学生です。','ハルさんも がくせいです。','Haru is a student too.']]},
{p:'N1 の N2',m:'の joins two nouns. Here N1 is the group N2 belongs to.',ex:[['私はさくら大学の学生です。','わたしは さくらだいがくの がくせいです。','I am a student at Sakura University.']]},
{p:'～さん',m:'Add さん after another person\'s name. Never use it for yourself.',ex:[['こちらは山田さんです。','こちらは やまださんです。','This is Mr or Ms Yamada.']]}],
st:{t:'はじめまして',e:'Nice to meet you',s:[['はじめまして。','はじめまして。','How do you do.'],['私はハルです。','わたしは ハルです。','I am Haru.'],['札幌から来ました。','さっぽろから きました。','I come from Sapporo.'],['さくら大学の学生です。','さくらだいがくの がくせいです。','I am a student at Sakura University.'],['こちらは山田さんです。','こちらは やまださんです。','This is Yamada.'],['山田さんは会社員です。','やまださんは かいしゃいんです。','Yamada is a company employee.'],['先生じゃありません。','せんせいじゃ ありません。','Not a teacher.'],['どうぞよろしくお願いします。','どうぞ よろしく おねがいします。','Nice to meet you.']],q:[['Where does Haru come from?','Sapporo','Osaka','the USA'],['What is Haru?','A student','A teacher','A doctor'],['What does Yamada do?','Works for a company','Teaches','Works in a bank']]},
pq:[['わたし＿＿がくせいです。','は',['は','を','に'],'I am a student.'],['やまださんは かいしゃいんです。わたし＿＿かいしゃいんです。','も',['も','を','に'],'Yamada is a company employee. I am one too.'],['わたしは さくらだいがく＿＿がくせいです。','の',['の','を','に'],'I am a student at Sakura University.'],['あのひとは せんせいです＿＿。','か',['か','の','も'],'Is that person a teacher?']]},
2:{v:`これ||this (near me)
それ||that (near you)
あれ||that (over there)
この～||this ~
その～||that ~
あの～||that ~ (over there)
ほん|本|book
じしょ|辞書|dictionary
ざっし|雑誌|magazine
しんぶん|新聞|newspaper
ノート||notebook
てちょう|手帳|pocket diary
めいし|名刺|business card
カード||card
えんぴつ|鉛筆|pencil
ボールペン||ballpoint pen
シャープペンシル||mechanical pencil
かぎ||key
とけい|時計|watch, clock
かさ|傘|umbrella
かばん||bag
テレビ||television
ラジオ||radio
カメラ||camera
コンピューター||computer
くるま|車|car
つくえ|机|desk
いす||chair
チョコレート||chocolate
コーヒー||coffee
おみやげ|お土産|souvenir, gift
えいご|英語|English
にほんご|日本語|Japanese
～ご|～語|~ language
なん|何|what
そう||so, that's right
ちがいます|違います|no, that's wrong
そうですか||I see
あのう||um, excuse me
どうぞ||here you are
どうも ありがとう ございます||thank you very much
これから おせわに なります|これから お世話に なります|I'm glad to be your neighbour
こちらこそ よろしく||nice to meet you too`,
g:[{p:'これ・それ・あれ',m:'これ is near the speaker, それ is near the listener, あれ is far from both. They stand alone as nouns.',ex:[['これは辞書です。','これは じしょです。','This is a dictionary.']]},
{p:'この・その・あの N',m:'Put この, その or あの directly before a noun.',ex:[['この本は私のです。','この ほんは わたしのです。','This book is mine.']]},
{p:'そうです・そうじゃありません',m:'Answer a "is it ~?" question with はい、そうです or いいえ、そうじゃありません (or ちがいます).',ex:[['それはテレビですか。','それは テレビですか。','Is that a TV?'],['はい、そうです。','はい、そうです。','Yes, it is.']]},
{p:'S1 か、S2 か',m:'Ask "is it A or B?" by putting か after each choice. Answer with the choice, not はい or いいえ.',ex:[['これはボールペンですか、シャープペンシルですか。','これは ボールペンですか、シャープペンシルですか。','Is this a ballpoint pen or a mechanical pencil?']]},
{p:'N1 の N2 (about, belonging to)',m:'の can show what N2 is about, or who owns it. The owned noun can be dropped: 私の = mine.',ex:[['これはコンピューターの本です。','これは コンピューターの ほんです。','This is a book about computers.'],['その傘はだれのですか。','その かさは だれのですか。','Whose is that umbrella?']]},
{p:'そうですか',m:'Said when you take in new information: "I see."',ex:[['この傘は山田さんのです。','この かさは やまださんのです。','This umbrella is Yamada\'s.'],['そうですか。','そうですか。','I see.']]}],
st:{t:'これは なんですか',e:'What is this?',s:[['ハル：はじめまして。ハルです。','ハル：はじめまして。ハルです。','Haru: How do you do. I\'m Haru.'],['これからお世話になります。','これから おせわに なります。','I\'m your new neighbour.'],['これは静岡のお茶です。どうぞ。','これは しずおかの おちゃです。どうぞ。','This is tea from Shizuoka. Here you are.'],['山田：どうもありがとうございます。','やまだ：どうも ありがとう ございます。','Yamada: Thank you very much.'],['山田：これもお茶ですか。','やまだ：これも おちゃですか。','Yamada: Is this tea too?'],['ハル：いいえ、違います。それはチョコレートです。','ハル：いいえ、ちがいます。それは チョコレートです。','Haru: No. That is chocolate.'],['山田：そうですか。山田です。こちらこそよろしく。','やまだ：そうですか。やまだです。こちらこそ よろしく。','Yamada: I see. I\'m Yamada. Nice to meet you too.']],q:[['What is the first gift?','Tea from Shizuoka','A Japanese book','A watch'],['Is the second gift tea?','No, it is chocolate','Yes, it is','No, it is a magazine'],['What does Haru say when handing it over?','どうぞ','ちがいます','そうですか']]},
pq:[['＿＿ほんは だれのですか。','この',['この','これ','どこ'],'Whose is this book?'],['それは ボールペンですか、シャープペンシルです＿＿。','か',['か','よ','の'],'Is that a ballpoint pen or a mechanical pencil?'],['これは コンピューター＿＿ほんです。','の',['の','も','を'],'This is a book about computers.'],['それは あなたの かさですか。…はい、＿＿です。','そう',['そう','それ','どう'],'Is that your umbrella? Yes, it is.']]},
3:{v:`ここ||here
そこ||there (near you)
あそこ||over there
どこ||where
こちら||this way, here (polite)
そちら||that way, there (polite)
あちら||that way over there (polite)
どちら||which way, where (polite)
きょうしつ|教室|classroom
しょくどう|食堂|cafeteria
じむしょ|事務所|office
かいぎしつ|会議室|meeting room
うけつけ|受付|reception desk
ロビー||lobby
へや|部屋|room
トイレ||toilet
おてあらい|お手洗い|toilet (polite)
かいだん|階段|stairs
エレベーター||lift, elevator
エスカレーター||escalator
じどうはんばいき|自動販売機|vending machine
でんわ|電話|telephone
くに|国|country
かいしゃ|会社|company
うち||house, home
くつ|靴|shoes
ネクタイ||necktie
ワイン||wine
うりば|売り場|counter or section of a store
ちか|地下|basement
～かい|～階|~th floor
なんがい|何階|which floor
～えん|～円|~ yen
いくら||how much
ひゃく|百|hundred
せん|千|thousand
まん|万|ten thousand
すみません||excuse me
～を みせて ください|～を 見せて ください|please show me ~
じゃ||well then
～を ください||I'll take ~, please give me ~`,
g:[{p:'ここ・そこ・あそこ',m:'Place words that work like これ・それ・あれ: near me, near you, over there.',ex:[['ここは食堂です。','ここは しょくどうです。','This is the cafeteria.']]},
{p:'N は place です',m:'Say where something or someone is.',ex:[['トイレはあそこです。','トイレは あそこです。','The toilet is over there.']]},
{p:'どこ・どちら',m:'どこ asks "where". どちら is the polite version, and also asks someone\'s country or company.',ex:[['エレベーターはどこですか。','エレベーターは どこですか。','Where is the lift?'],['お国はどちらですか。','おくには どちらですか。','Which country are you from?']]},
{p:'どこの N',m:'Ask where something was made, or which company or country it comes from.',ex:[['これはどこの車ですか。','これは どこの くるまですか。','Where is this car from?'],['日本の車です。','にほんの くるまです。','It\'s a Japanese car.']]},
{p:'いくらですか・～円',m:'Ask a price and answer with a number and 円.',ex:[['このネクタイはいくらですか。','この ネクタイは いくらですか。','How much is this tie?'],['千五百円です。','せんごひゃくえんです。','It\'s 1,500 yen.']]},
{p:'こちら・そちら・あちら',m:'Polite forms of ここ・そこ・あそこ, used by shop and office staff.',ex:[['エレベーターはこちらです。','エレベーターは こちらです。','The lift is this way.']]}],
st:{t:'デパートで',e:'At the department store',s:[['ハル：すみません。靴売り場はどこですか。','ハル：すみません。くつうりばは どこですか。','Haru: Excuse me. Where is the shoe section?'],['受付：五階でございます。','うけつけ：ごかいで ございます。','Reception: It\'s on the fifth floor.'],['ハル：すみません。その靴を見せてください。','ハル：すみません。その くつを みせて ください。','Haru: Excuse me. Please show me those shoes.'],['田中：はい、どうぞ。','たなか：はい、どうぞ。','Tanaka (staff): Here you are.'],['ハル：これはどこの靴ですか。','ハル：これは どこの くつですか。','Haru: Where are these shoes from?'],['田中：イタリアの靴です。','たなか：イタリアの くつです。','Tanaka: They are Italian shoes.'],['ハル：いくらですか。','ハル：いくらですか。','Haru: How much are they?'],['田中：一万八千円です。','たなか：いちまん はっせんえんです。','Tanaka: 18,000 yen.'],['ハル：じゃ、これをください。','ハル：じゃ、これを ください。','Haru: Then I\'ll take these.']],q:[['Which floor are the shoes on?','The fifth','The third','The basement'],['Where are the shoes from?','Italy','Japan','France'],['How much are they?','18,000 yen','8,000 yen','1,800 yen']]},
pq:[['トイレは＿＿ですか。…あそこです。','どこ',['どこ','だれ','なん'],'Where is the toilet? Over there.'],['これは＿＿の くるまですか。…にほんの くるまです。','どこ',['どこ','いくら','だれ'],'Where is this car from? It\'s Japanese.'],['この ネクタイは＿＿ですか。…3,000えんです。','いくら',['いくら','どこ','だれ'],'How much is this tie? 3,000 yen.'],['うけつけは ここですか。…いいえ、＿＿です。','あそこ',['あそこ','ここ','どこ'],'Is reception here? No, it\'s over there.']]},
4:{v:`おきます|起きます|get up, wake up
ねます|寝ます|go to bed, sleep
はたらきます|働きます|work
やすみます|休みます|rest, take a day off
べんきょうします|勉強します|study
おわります|終わります|finish, end
デパート||department store
ぎんこう|銀行|bank
ゆうびんきょく|郵便局|post office
としょかん|図書館|library
びじゅつかん|美術館|art museum
いま|今|now
～じ|～時|~ o'clock
～ふん|～分|~ minutes
はん|半|half past
なんじ|何時|what time
ごぜん|午前|a.m., morning
ごご|午後|p.m., afternoon
あさ|朝|morning
ひる|昼|daytime, noon
ばん|晩|night, evening
よる|夜|night
おととい||the day before yesterday
きのう||yesterday
きょう||today
あした||tomorrow
あさって||the day after tomorrow
けさ||this morning
こんばん|今晩|this evening
やすみ|休み|rest, holiday, day off
ひるやすみ|昼休み|lunch break
しけん|試験|exam
かいぎ|会議|meeting
えいが|映画|film, movie
まいあさ|毎朝|every morning
まいばん|毎晩|every night
まいにち|毎日|every day
げつようび|月曜日|Monday
かようび|火曜日|Tuesday
すいようび|水曜日|Wednesday
もくようび|木曜日|Thursday
きんようび|金曜日|Friday
どようび|土曜日|Saturday
にちようび|日曜日|Sunday
なんようび|何曜日|what day of the week
ばんごう|番号|number
たいへんですね|大変ですね|that must be hard`,
g:[{p:'今 ～時～分です',m:'Tell the time with 時 (hour) and 分 (minutes). 分 is read ふん or ぷん depending on the number.',ex:[['今四時十五分です。','いま よじ じゅうごふんです。','It\'s 4:15 now.']]},
{p:'V ます／ません／ました／ませんでした',m:'Polite verbs: present or future, its negative, the past, and the past negative.',ex:[['毎朝六時に起きます。','まいあさ ろくじに おきます。','I get up at six every morning.'],['きのう勉強しませんでした。','きのう べんきょう しませんでした。','I didn\'t study yesterday.']]},
{p:'N (time) に V',m:'Put に after a clock time or a day of the week. Don\'t use it with words like きょう, あした or 毎日.',ex:[['十一時に寝ます。','じゅういちじに ねます。','I go to bed at eleven.']]},
{p:'N1 から N2 まで',m:'"From N1 to N2", for times and places.',ex:[['銀行は九時から三時までです。','ぎんこうは くじから さんじまでです。','The bank is open from nine to three.']]},
{p:'N1 と N2',m:'と joins nouns: "N1 and N2".',ex:[['休みは土曜日と日曜日です。','やすみは どようびと にちようびです。','My days off are Saturday and Sunday.']]},
{p:'～ね',m:'ね at the end shows you share the feeling or want agreement.',ex:[['毎晩十二時まで勉強します。','まいばん じゅうにじまで べんきょう します。','I study until midnight every night.'],['大変ですね。','たいへんですね。','That must be hard.']]}],
st:{t:'ハルさんの 一日',e:'Haru\'s day',s:[['私は毎朝六時に起きます。','わたしは まいあさ ろくじに おきます。','I get up at six every morning.'],['九時から三時まで勉強します。','くじから さんじまで べんきょう します。','I study from nine to three.'],['昼休みは十二時から一時までです。','ひるやすみは じゅうにじから いちじまでです。','Lunch break is from twelve to one.'],['毎晩十一時半に寝ます。','まいばん じゅういちじはんに ねます。','I go to bed at 11:30 every night.'],['土曜日と日曜日は休みです。','どようびと にちようびは やすみです。','Saturday and Sunday are days off.'],['けさは七時に起きました。','けさは しちじに おきました。','This morning I got up at seven.'],['きのうは勉強しませんでした。','きのうは べんきょう しませんでした。','Yesterday I didn\'t study.']],q:[['When does Haru usually get up?','At six','At seven','At nine'],['When is the lunch break?','From twelve to one','From nine to three','From eleven to twelve'],['What happened yesterday?','Haru didn\'t study','Haru studied until midnight','Haru got up at six']]},
pq:[['まいあさ ろくじ＿＿おきます。','に',['に','を','の'],'I get up at six every morning.'],['ぎんこうは くじ＿＿さんじまでです。','から',['から','に','を'],'The bank is open from nine to three.'],['やすみは どようび＿＿にちようびです。','と',['と','を','に'],'My days off are Saturday and Sunday.'],['きのう べんきょう しません＿＿。','でした',['でした','です','ました'],'I didn\'t study yesterday.']]},
5:{v:`いきます|行きます|go
きます|来ます|come
かえります|帰ります|go home, return
がっこう|学校|school
スーパー||supermarket
えき|駅|station
ひこうき|飛行機|aeroplane
ふね|船|ship, boat
でんしゃ|電車|train
ちかてつ|地下鉄|underground, subway
しんかんせん|新幹線|bullet train
バス||bus
タクシー||taxi
じてんしゃ|自転車|bicycle
あるいて|歩いて|on foot
ひと|人|person
ともだち|友達|friend
かれ|彼|he, boyfriend
かのじょ|彼女|she, girlfriend
かぞく|家族|family
ひとりで|一人で|alone
せんしゅう|先週|last week
こんしゅう|今週|this week
らいしゅう|来週|next week
せんげつ|先月|last month
こんげつ|今月|this month
らいげつ|来月|next month
きょねん|去年|last year
ことし||this year
らいねん|来年|next year
～がつ|～月|month ~ (さんがつ = March)
なんがつ|何月|which month
ついたち|1日|the 1st (of a month)
ふつか|2日|the 2nd
みっか|3日|the 3rd
よっか|4日|the 4th
いつか|5日|the 5th
とおか|10日|the 10th
はつか|20日|the 20th
なんにち|何日|which day of the month
いつ||when
たんじょうび|誕生日|birthday
ふつう|普通|local (train)
きゅうこう|急行|rapid (train)
とっきゅう|特急|express (train)
つぎの|次の|next
どういたしまして||you're welcome`,
g:[{p:'N (place) へ 行きます・来ます・帰ります',m:'へ (read "e") shows the direction you move in.',ex:[['あした京都へ行きます。','あした きょうとへ いきます。','I\'ll go to Kyoto tomorrow.']]},
{p:'どこ［へ］も 行きません',m:'Question word + も + a negative verb means "not anywhere".',ex:[['日曜日どこも行きませんでした。','にちようび どこも いきませんでした。','I didn\'t go anywhere on Sunday.']]},
{p:'N (vehicle) で 行きます',m:'で shows how you travel. On foot is 歩いて, with no で.',ex:[['電車で会社へ行きます。','でんしゃで かいしゃへ いきます。','I go to work by train.']]},
{p:'N (person) と V',m:'と shows who you do something with. Alone is 一人で.',ex:[['家族と日本へ来ました。','かぞくと にほんへ きました。','I came to Japan with my family.']]},
{p:'いつ',m:'Asks "when". It takes no に.',ex:[['いつ大阪へ行きますか。','いつ おおさかへ いきますか。','When are you going to Osaka?']]},
{p:'～よ',m:'よ at the end tells the listener something they don\'t know yet.',ex:[['このバスは駅へ行きませんよ。','この バスは えきへ いきませんよ。','This bus doesn\'t go to the station, you know.']]}],
st:{t:'京都へ 行きます',e:'Going to Kyoto',s:[['来週の土曜日、友達と京都へ行きます。','らいしゅうの どようび、ともだちと きょうとへ いきます。','Next Saturday I\'m going to Kyoto with a friend.'],['新幹線で行きます。','しんかんせんで いきます。','We\'re going by bullet train.'],['土曜日は私の誕生日です。','どようびは わたしの たんじょうびです。','Saturday is my birthday.'],['去年の誕生日は、どこも行きませんでした。','きょねんの たんじょうびは、どこも いきませんでした。','On my birthday last year I didn\'t go anywhere.'],['日曜日の夜、うちへ帰ります。','にちようびの よる、うちへ かえります。','On Sunday night I\'ll come home.'],['月曜日は学校へ行きます。','げつようびは がっこうへ いきます。','On Monday I\'ll go to school.']],q:[['Who is Haru going with?','A friend','No one','Family'],['How are they travelling?','By bullet train','By bus','By plane'],['Why is Saturday special?','It\'s Haru\'s birthday','It\'s a school trip','A friend arrives']]},
pq:[['あした きょうと＿＿いきます。','へ',['へ','を','の'],'I\'ll go to Kyoto tomorrow.'],['でんしゃ＿＿かいしゃへ いきます。','で',['で','を','の'],'I go to work by train.'],['かぞく＿＿にほんへ きました。','と',['と','を','の'],'I came to Japan with my family.'],['にちようびは どこ＿＿いきませんでした。','も',['も','を','の'],'I didn\'t go anywhere on Sunday.']]},
6:{v:`たべます|食べます|eat
のみます|飲みます|drink
すいます|吸います|smoke (たばこを～)
みます|見ます|see, look at, watch
ききます|聞きます|hear, listen
よみます|読みます|read
かきます|書きます|write, draw
かいます|買います|buy
とります|撮ります|take (a photo)
します||do
あいます|会います|meet (ともだちに～)
ごはん|ご飯|a meal, cooked rice
あさごはん|朝ご飯|breakfast
ひるごはん|昼ご飯|lunch
ばんごはん|晩ご飯|dinner
パン||bread
たまご|卵|egg
にく|肉|meat
さかな|魚|fish
やさい|野菜|vegetable
くだもの|果物|fruit
みず|水|water
おちゃ|お茶|tea, green tea
こうちゃ|紅茶|black tea
ぎゅうにゅう|牛乳|milk
ジュース||juice
ビール||beer
おさけ|お酒|alcohol, sake
たばこ||cigarette, tobacco
てがみ|手紙|letter
レポート||report
しゃしん|写真|photograph
ビデオ||video
みせ|店|shop
にわ|庭|garden
しゅくだい|宿題|homework (～をします)
テニス||tennis (～をします)
サッカー||football (～をします)
おはなみ|お花見|cherry-blossom viewing
なに|何|what
いっしょに||together
ちょっと||a little, a while
いつも||always, usually
ときどき|時々|sometimes
それから||after that, and then
ええ||yes
いいですね||that sounds good
わかりました||I see, all right
なんですか|何ですか|yes? what is it?
じゃ、また あした||see you tomorrow`,
g:[{p:'N を V',m:'を (read "o") marks the object of the verb: the thing you eat, drink, read and so on.',ex:[['ジュースを飲みます。','ジュースを のみます。','I drink juice.']]},
{p:'N を します',m:'します ("do") goes with many nouns: sports, homework, cherry-blossom viewing.',ex:[['日曜日テニスをします。','にちようび テニスを します。','I play tennis on Sundays.'],['宿題をします。','しゅくだいを します。','I do my homework.']]},
{p:'何を しますか',m:'Ask what someone does or will do.',ex:[['月曜日何をしますか。','げつようび なにを しますか。','What will you do on Monday?'],['京都へ行きます。','きょうとへ いきます。','I\'ll go to Kyoto.']]},
{p:'なん と なに',m:'何 is read なん before a word starting with d, t or n, before の, and with counters. Elsewhere it is なに.',ex:[['それは何ですか。','それは なんですか。','What is that?'],['何を買いますか。','なにを かいますか。','What will you buy?']]},
{p:'N (place) で V',m:'で marks the place where an action happens.',ex:[['駅で新聞を買います。','えきで しんぶんを かいます。','I buy a newspaper at the station.']]},
{p:'V ませんか',m:'A polite invitation: "Won\'t you ~ with me?"',ex:[['いっしょに京都へ行きませんか。','いっしょに きょうとへ いきませんか。','Would you like to go to Kyoto with me?'],['ええ、いいですね。','ええ、いいですね。','Yes, that sounds good.']]},
{p:'V ましょう',m:'"Let\'s ~". Use it to suggest something, or to say yes to an invitation.',ex:[['ちょっと休みましょう。','ちょっと やすみましょう。','Let\'s take a short rest.']]},
{p:'～か (I see)',m:'Repeat the new information with か, said with a falling voice, to show you took it in. Join actions with それから.',ex:[['あした大阪城へ行きます。','あした おおさかじょうへ いきます。','I\'m going to Osaka Castle tomorrow.'],['大阪城ですか。いいですね。','おおさかじょうですか。いいですね。','Osaka Castle? Nice.']]}],
st:{t:'お花見',e:'Cherry-blossom viewing',s:[['山田：ハルさん、あしたいっしょにお花見をしませんか。','やまだ：ハルさん、あした いっしょに おはなみを しませんか。','Yamada: Haru, would you like to go cherry-blossom viewing with me tomorrow?'],['ハル：お花見ですか。いいですね。','ハル：おはなみですか。いいですね。','Haru: Cherry-blossom viewing? Sounds good.'],['山田：奈良へ行きましょう。','やまだ：ならへ いきましょう。','Yamada: Let\'s go to Nara.'],['ハル：どこで会いますか。','ハル：どこで あいますか。','Haru: Where shall we meet?'],['山田：九時半に駅で会いましょう。','やまだ：くじはんに えきで あいましょう。','Yamada: Let\'s meet at the station at 9:30.'],['ハル：わかりました。','ハル：わかりました。','Haru: All right.'],['朝、私はスーパーでパンとジュースを買います。','あさ、わたしは スーパーで パンと ジュースを かいます。','In the morning I\'ll buy bread and juice at the supermarket.'],['それから、電車で奈良へ行きます。','それから、でんしゃで ならへ いきます。','Then we\'ll go to Nara by train.'],['奈良でいっしょに昼ご飯を食べます。','ならで いっしょに ひるごはんを たべます。','We\'ll eat lunch together in Nara.'],['写真も撮ります。','しゃしんも とります。','We\'ll take photos too.']],q:[['Where will they go?','Nara','Osaka Castle','Kyoto'],['When and where will they meet?','At 9:30 at the station','At 10 at the supermarket','At 9 at school'],['What will Haru buy at the supermarket?','Bread and juice','Fish and vegetables','Beer']]},
pq:[['ジュース＿＿のみます。','を',['を','へ','の'],'I drink juice.'],['えき＿＿しんぶんを かいます。','で',['で','を','も'],'I buy a newspaper at the station.'],['ちょっと やすみ＿＿。','ましょう',['ましょう','ません','ました'],'Let\'s take a short rest.'],['＿＿を のみますか。','なに',['なに','なん','どこ'],'What will you drink?'],['いっしょに きょうとへ いき＿＿か。…ええ、いいですね。','ません',['ません','ませんでした','ました'],'Would you like to go to Kyoto with me? Yes, sounds good.']]},
7:{v:`きります|切ります|cut, slice
おくります|送ります|send
あげます||give
もらいます||receive
かします|貸します|lend
かります|借ります|borrow
おしえます|教えます|teach
ならいます|習います|learn
かけます||make (a phone call: でんわを～)
て|手|hand, arm
はし||chopsticks
スプーン||spoon
ナイフ||knife
フォーク||fork
はさみ||scissors
パソコン||personal computer
ケータイ||mobile phone
メール||email
ねんがじょう|年賀状|New Year card
けしゴム|消しゴム|eraser
かみ|紙|paper
はな|花|flower
シャツ||shirt
プレゼント||present
にもつ|荷物|luggage, parcel
おかね|お金|money
きっぷ|切符|ticket
クリスマス||Christmas
ちち|父|(my) father
はは|母|(my) mother
おとうさん|お父さん|(someone's) father
おかあさん|お母さん|(someone's) mother
もう||already
まだ||not yet
これから||from now on
すてきですね||how lovely
いらっしゃい||welcome
どうぞ おあがり ください|どうぞ お上がり ください|please come in
しつれいします|失礼します|excuse me (entering)
～は いかがですか||would you like ~?
いただきます||said before eating
ごちそうさまでした||said after eating`,
g:[{p:'N (tool, means) で V',m:'で shows the tool or means you use, including a language.',ex:[['はしで食べます。','はしで たべます。','I eat with chopsticks.'],['日本語でレポートを書きます。','にほんごで レポートを かきます。','I write the report in Japanese.']]},
{p:'「word」は ～語で何ですか',m:'Ask how to say a word in another language.',ex:[['「ありがとう」は英語で何ですか。','「ありがとう」は えいごで なんですか。','How do you say "arigatou" in English?'],['「Thank you」です。','「Thank you」です。','It\'s "thank you".']]},
{p:'N (person) に あげます・貸します・教えます',m:'に marks the person who receives.',ex:[['私は山田さんに花をあげました。','わたしは やまださんに はなを あげました。','I gave Yamada flowers.']]},
{p:'N (person) に（から） もらいます・借ります・習います',m:'Here に or から marks the person you receive from.',ex:[['私は母にシャツをもらいました。','わたしは ははに シャツを もらいました。','I got a shirt from my mother.']]},
{p:'もう V ました',m:'もう means "already". To say "not yet", answer いいえ、まだです.',ex:[['もう荷物を送りましたか。','もう にもつを おくりましたか。','Have you sent the parcel yet?'],['いいえ、まだです。','いいえ、まだです。','No, not yet.']]}],
st:{t:'友達の うちで',e:'At a friend\'s house',s:[['日曜日、山田さんのうちへ行きました。','にちようび、やまださんの うちへ いきました。','On Sunday I went to Yamada\'s house.'],['お母さん：いらっしゃい。どうぞお上がりください。','おかあさん：いらっしゃい。どうぞ おあがり ください。','Mother: Welcome. Please come in.'],['ハル：失礼します。','ハル：しつれいします。','Haru: Excuse me.'],['私は山田さんのお母さんに花をあげました。','わたしは やまださんの おかあさんに はなを あげました。','I gave Yamada\'s mother some flowers.'],['山田：「ありがとう」は英語で何ですか。','やまだ：「ありがとう」は えいごで なんですか。','Yamada: How do you say "arigatou" in English?'],['ハル：「サンキュー」です。','ハル：「サンキュー」です。','Haru: It\'s "thank you".'],['お母さん：ハルさん、もう晩ご飯を食べましたか。','おかあさん：ハルさん、もう ばんごはんを たべましたか。','Mother: Haru, have you had dinner yet?'],['ハル：いいえ、まだです。','ハル：いいえ、まだです。','Haru: No, not yet.'],['お母さん：じゃ、いっしょに食べましょう。','おかあさん：じゃ、いっしょに たべましょう。','Mother: Then let\'s eat together.']],q:[['What did Haru give Yamada\'s mother?','Flowers','Tea','A book'],['How is "arigatou" said in English?','サンキュー','グッバイ','ハロー'],['Had Haru eaten dinner?','Not yet','Yes, already','Haru doesn\'t eat dinner']]},
pq:[['はし＿＿ごはんを たべます。','で',['で','を','へ'],'I eat with chopsticks.'],['わたしは やまださん＿＿はなを あげました。','に',['に','で','を'],'I gave Yamada flowers.'],['もう にもつを おくりましたか。…いいえ、＿＿です。','まだ',['まだ','もう','いつも'],'Have you sent the parcel yet? No, not yet.'],['「ありがとう」は えいご＿＿なんですか。','で',['で','を','に'],'How do you say "arigatou" in English?']]},
8:{v:`ハンサム［な］||handsome
きれい［な］||beautiful, clean
しずか［な］|静か［な］|quiet
にぎやか［な］||lively, busy
ゆうめい［な］|有名［な］|famous
しんせつ［な］|親切［な］|kind
げんき［な］|元気［な］|healthy, well
ひま［な］|暇［な］|free (time)
べんり［な］|便利［な］|convenient
すてき［な］||lovely, nice
おおきい|大きい|big
ちいさい|小さい|small
あたらしい|新しい|new, fresh
ふるい|古い|old (things)
いい||good
わるい|悪い|bad
あつい|暑い|hot (weather)
さむい|寒い|cold (weather)
つめたい|冷たい|cold (to the touch)
むずかしい|難しい|difficult
やさしい|易しい|easy
たかい|高い|expensive, tall
やすい|安い|cheap
ひくい|低い|low
おもしろい||interesting, funny
おいしい||delicious
いそがしい|忙しい|busy
たのしい|楽しい|enjoyable
しろい|白い|white
くろい|黒い|black
あかい|赤い|red
あおい|青い|blue
さくら|桜|cherry blossom
やま|山|mountain
まち|町|town
たべもの|食べ物|food
ところ|所|place
りょう|寮|dormitory
レストラン||restaurant
せいかつ|生活|daily life
しごと|仕事|work, job
どう||how
どんな～||what kind of ~
とても||very
あまり||not very (with a negative)
そして||and
おげんきですか|お元気ですか|how are you?
そうですね||let me see, well`,
g:[{p:'な-adjectives and い-adjectives',m:'Japanese adjectives come in two kinds. な-adjectives take な before a noun; い-adjectives end in い.',ex:[['この町はにぎやかです。','この まちは にぎやかです。','This town is lively.'],['このカメラは高いです。','この カメラは たかいです。','This camera is expensive.']]},
{p:'Negative: ～じゃありません／～くないです',m:'な-adjective: drop な and add じゃありません. い-adjective: change い to くないです. いい becomes よくないです.',ex:[['この本はおもしろくないです。','この ほんは おもしろくないです。','This book isn\'t interesting.'],['山田さんは暇じゃありません。','やまださんは ひまじゃ ありません。','Yamada isn\'t free.']]},
{p:'Adjective + N',m:'Put the adjective before a noun: きれいな花, 高い山.',ex:[['奈良は古い町です。','ならは ふるい まちです。','Nara is an old town.']]},
{p:'とても・あまり',m:'とても means "very". あまり goes with a negative: "not very".',ex:[['きょうはとても寒いです。','きょうは とても さむいです。','It\'s very cold today.'],['この料理はあまりおいしくないです。','この りょうりは あまり おいしくないです。','This dish isn\'t very good.']]},
{p:'N は どうですか・N1 は どんな N2 ですか',m:'どう asks how something is. どんな asks what kind of thing it is.',ex:[['日本の生活はどうですか。','にほんの せいかつは どうですか。','How is life in Japan?'],['楽しいです。','たのしいです。','It\'s fun.']]},
{p:'S1 が、S2',m:'が joins two sentences that contrast: "~, but ~".',ex:[['日本の食べ物はおいしいですが、高いです。','にほんの たべものは おいしいですが、たかいです。','Japanese food is tasty, but expensive.']]},
{p:'どれ',m:'Asks "which one" out of three or more.',ex:[['山田さんの傘はどれですか。','やまださんの かさは どれですか。','Which umbrella is Yamada\'s?'],['あの青い傘です。','あの あおい かさです。','That blue one.']]}],
st:{t:'日本の 生活',e:'Life in Japan',s:[['日本の生活は楽しいです。','にほんの せいかつは たのしいです。','Life in Japan is fun.'],['私の寮は古いですが、きれいです。','わたしの りょうは ふるいですが、きれいです。','My dormitory is old, but clean.'],['町はとてもにぎやかです。','まちは とても にぎやかです。','The town is very lively.'],['日本の食べ物はおいしいですが、ちょっと高いです。','にほんの たべものは おいしいですが、ちょっと たかいです。','Japanese food is tasty, but a little expensive.'],['大学の先生はとても親切です。','だいがくの せんせいは とても しんせつです。','The teachers at university are very kind.'],['日本語は難しいですが、おもしろいです。','にほんごは むずかしいですが、おもしろいです。','Japanese is difficult, but interesting.'],['きょうはとても寒いです。','きょうは とても さむいです。','It\'s very cold today.'],['私は元気です。','わたしは げんきです。','I\'m well.']],q:[['What is Haru\'s dormitory like?','Old but clean','New and big','Noisy'],['What does Haru say about Japanese food?','Tasty but a little expensive','Cheap','Not tasty'],['What does Haru think of Japanese?','Difficult but interesting','Easy','Boring']]},
pq:[['この まちは＿＿です。','にぎやか',['にぎやか','にぎやかな','にぎやかい'],'This town is lively.'],['ならは＿＿まちです。','ふるい',['ふるい','ふるいな','ふるく'],'Nara is an old town.'],['この ほんは おもしろ＿＿です。','くない',['くない','じゃない','いない'],'This book isn\'t interesting.'],['きょうは＿＿さむいです。','とても',['とても','あまり','ぜんぜん'],'It\'s very cold today.'],['やまださんは＿＿ひとですか。…しんせつな ひとです。','どんな',['どんな','どう','どれ'],'What kind of person is Yamada? A kind person.']]},
9:{v:`わかります||understand
あります||have
すき［な］|好き［な］|like
きらい［な］|嫌い［な］|dislike
じょうず［な］|上手［な］|good at
へた［な］|下手［な］|poor at
のみもの|飲み物|drinks
りょうり|料理|dish, cooking
スポーツ||sport
やきゅう|野球|baseball
ダンス||dancing
りょこう|旅行|trip, travel
おんがく|音楽|music
うた|歌|song
クラシック||classical music
ジャズ||jazz
コンサート||concert
カラオケ||karaoke
かぶき|歌舞伎|kabuki
え|絵|picture, painting
じ|字|letter, character
かんじ|漢字|kanji
ひらがな||hiragana
かたかな||katakana
ローマじ|ローマ字|the Latin alphabet
こまかい おかね|細かい お金|small change
チケット||ticket
じかん|時間|time
ようじ|用事|something to do, an errand
やくそく|約束|appointment, promise
アルバイト||part-time job
ごしゅじん|ご主人|(someone's) husband
おっと|夫|(my) husband
おくさん|奥さん|(someone's) wife
つま|妻|(my) wife
こども|子ども|child
よく||well, often
だいたい||mostly, roughly
たくさん||a lot
すこし|少し|a little
ぜんぜん|全然|not at all (with a negative)
はやく|早く|early, quickly
～から||because ~
どうして||why
ざんねんですね|残念ですね|that's a shame
もしもし||hello (on the phone)
いっしょに いかがですか||would you like to join?
～は ちょっと…||~ is a bit difficult (a soft no)
だめですか||so you can't?
また こんど おねがいします|また 今度 お願いします|maybe next time`,
g:[{p:'N が あります・わかります',m:'With あります (have) and わかります (understand), the object takes が, not を.',ex:[['私は日本語が少しわかります。','わたしは にほんごが すこし わかります。','I understand a little Japanese.'],['きょうは約束があります。','きょうは やくそくが あります。','I have an appointment today.']]},
{p:'N が 好きです・嫌いです・上手です・下手です',m:'These words describe likes and skills. The thing takes が.',ex:[['私は音楽が好きです。','わたしは おんがくが すきです。','I like music.']]},
{p:'どんな N',m:'Ask for a type within a group.',ex:[['どんなスポーツが好きですか。','どんな スポーツが すきですか。','What sports do you like?'],['野球が好きです。','やきゅうが すきです。','I like baseball.']]},
{p:'よく・だいたい・たくさん・少し・あまり・全然',m:'Words for how much. あまり and 全然 go with a negative.',ex:[['漢字がだいたいわかります。','かんじが だいたい わかります。','I understand most kanji.'],['漢字が全然わかりません。','かんじが ぜんぜん わかりません。','I don\'t understand kanji at all.']]},
{p:'S1 から、S2',m:'から gives a reason: "Because S1, S2".',ex:[['時間がありませんから、新聞を読みません。','じかんが ありませんから、しんぶんを よみません。','I don\'t read the paper because I have no time.']]},
{p:'どうして',m:'Asks "why". Answer with ～から.',ex:[['どうしてきのう早く帰りましたか。','どうして きのう はやく かえりましたか。','Why did you go home early yesterday?'],['用事がありましたから。','ようじが ありましたから。','Because I had something to do.']]}],
st:{t:'カラオケ',e:'Karaoke',s:[['山田：ハルさん、カラオケが好きですか。','やまだ：ハルさん、カラオケが すきですか。','Yamada: Haru, do you like karaoke?'],['ハル：はい。歌は下手ですが、好きです。','ハル：はい。うたは へたですが、すきです。','Haru: Yes. I\'m bad at singing, but I like it.'],['山田：今晩、いっしょにいかがですか。','やまだ：こんばん、いっしょに いかがですか。','Yamada: Would you like to come tonight?'],['ハル：今晩ですか。今晩はちょっと…','ハル：こんばんですか。こんばんは ちょっと…','Haru: Tonight? Tonight is a bit difficult.'],['山田：だめですか。','やまだ：だめですか。','Yamada: You can\'t?'],['ハル：ええ。あした試験がありますから。','ハル：ええ。あした しけんが ありますから。','Haru: No. I have an exam tomorrow.'],['山田：そうですか。残念ですね。','やまだ：そうですか。ざんねんですね。','Yamada: I see. That\'s a shame.'],['ハル：また今度お願いします。','ハル：また こんど おねがいします。','Haru: Maybe next time.']],q:[['Why can\'t Haru go?','There\'s an exam tomorrow','Haru doesn\'t like karaoke','Haru has a part-time job'],['What does Haru say about singing?','Haru is bad at it','Haru is very good at it','Haru never sings'],['When was the invitation for?','Tonight','Tomorrow','Next week']]},
pq:[['わたしは おんがく＿＿すきです。','が',['が','を','に'],'I like music.'],['かんじが＿＿わかりません。','ぜんぜん',['ぜんぜん','たくさん','だいたい'],'I don\'t understand kanji at all.'],['じかんが ありません＿＿、しんぶんを よみません。','から',['から','を','も'],'I have no time, so I don\'t read the paper.'],['＿＿きのう はやく かえりましたか。…ようじが ありましたから。','どうして',['どうして','どう','どんな'],'Why did you go home early yesterday? I had something to do.']]},
10:{v:`あります||be, exist (things)
います||be, exist (people, animals)
いろいろ［な］||various
おとこの ひと|男の 人|man
おんなの ひと|女の 人|woman
おとこの こ|男の 子|boy
おんなの こ|女の 子|girl
いぬ|犬|dog
ねこ|猫|cat
パンダ||panda
ぞう|象|elephant
き|木|tree, wood
もの|物|thing
でんち|電池|battery
はこ|箱|box
スイッチ||switch
れいぞうこ|冷蔵庫|fridge
テーブル||table
ベッド||bed
たな|棚|shelf
ドア||door
まど|窓|window
ポスト||postbox
ビル||building
コンビニ||convenience store
こうえん|公園|park
きっさてん|喫茶店|café
～や|～屋|~ shop
のりば|乗り場|stop, rank (for transport)
けん|県|prefecture
うえ|上|on, above
した|下|under, below
まえ|前|in front of
うしろ||behind
みぎ|右|right
ひだり|左|left
なか|中|in, inside
そと|外|outside
となり|隣|next to
ちかく|近く|near
あいだ|間|between
～や ～［など］||~, ~ and so on`,
g:[{p:'N が あります・います',m:'Both mean "there is". あります is for things and plants; います is for people and animals.',ex:[['コンビニがあります。','コンビニが あります。','There is a convenience store.'],['男の子がいます。','おとこのこが います。','There is a boy.']]},
{p:'Place に N が あります・います',m:'Say what is in a place. に marks the place.',ex:[['机の上に写真があります。','つくえの うえに しゃしんが あります。','There is a photo on the desk.'],['庭に猫がいます。','にわに ねこが います。','There is a cat in the garden.']]},
{p:'N は place に あります・います',m:'Say where a known thing or person is. The thing comes first with は.',ex:[['銀行は駅の前にあります。','ぎんこうは えきの まえに あります。','The bank is in front of the station.']]},
{p:'N1 の 上・下・中・となり …',m:'Position words follow N1 の: on the desk, in the box, next to the door.',ex:[['冷蔵庫の中に卵があります。','れいぞうこの なかに たまごが あります。','There are eggs in the fridge.']]},
{p:'N1 や N2［など］',m:'や lists a few examples, not everything. と lists everything.',ex:[['箱の中に手紙や写真などがあります。','はこの なかに てがみや しゃしんなどが あります。','There are letters, photos and so on in the box.']]}],
st:{t:'私の 部屋',e:'My room',s:[['私の部屋にベッドと机があります。','わたしの へやに ベッドと つくえが あります。','In my room there is a bed and a desk.'],['机の上にパソコンや本などがあります。','つくえの うえに パソコンや ほんなどが あります。','On the desk there is a computer, books and so on.'],['ベッドの下に箱があります。','ベッドの したに はこが あります。','Under the bed there is a box.'],['箱の中に手紙や写真があります。','はこの なかに てがみや しゃしんが あります。','In the box there are letters and photos.'],['冷蔵庫の中に卵と牛乳があります。','れいぞうこの なかに たまごと ぎゅうにゅうが あります。','In the fridge there are eggs and milk.'],['窓の外に猫がいます。','まどの そとに ねこが います。','There is a cat outside the window.'],['猫の名前はミミです。','ねこの なまえは ミミです。','The cat\'s name is Mimi.']],q:[['What is under the bed?','A box','A cat','The fridge'],['What is in the fridge?','Eggs and milk','Juice and beer','Fish'],['Where is the cat?','Outside the window','On the bed','In the box']]},
pq:[['にわに ねこが＿＿。','います',['います','あります','いきます'],'There is a cat in the garden.'],['つくえの うえに ほんが＿＿。','あります',['あります','います','します'],'There is a book on the desk.'],['はこの なかに てがみ＿＿しゃしんが あります。','や',['や','を','で'],'In the box there are letters, photos and so on.'],['ぎんこうは えきの まえ＿＿あります。','に',['に','を','が'],'The bank is in front of the station.']]},
11:{v:`います||have (a child: こどもが～)
います||stay, be (in Japan: にほんに～)
かかります||take (time or money)
やすみます|休みます|take time off (かいしゃを～)
ひとつ|1つ|one (thing)
ふたつ|2つ|two
みっつ|3つ|three
よっつ|4つ|four
いつつ|5つ|five
むっつ|6つ|six
ななつ|7つ|seven
やっつ|8つ|eight
ここのつ|9つ|nine
とお|10|ten
いくつ||how many
ひとり|1人|one person
ふたり|2人|two people
～にん|～人|~ people
～だい|～台|counter for machines and cars
～まい|～枚|counter for flat things
～かい|～回|~ times
りんご||apple
みかん||mandarin orange
サンドイッチ||sandwich
カレーライス||curry and rice
アイスクリーム||ice cream
きって|切手|postage stamp
はがき||postcard
ふうとう|封筒|envelope
りょうしん|両親|parents
きょうだい|兄弟|brothers and sisters
あに|兄|(my) older brother
おにいさん|お兄さん|(someone's) older brother
あね|姉|(my) older sister
おねえさん|お姉さん|(someone's) older sister
おとうと|弟|(my) younger brother
いもうと|妹|(my) younger sister
がいこく|外国|foreign country
りゅうがくせい|留学生|international student
クラス||class
～じかん|～時間|~ hours
～しゅうかん|～週間|~ weeks
～かげつ|～か月|~ months
～ぐらい||about ~
どのくらい||how long, how much
ぜんぶで|全部で|in total
みんな||everyone, all
～だけ||only ~
ふなびん|船便|sea mail
こうくうびん|航空便|airmail
いってらっしゃい||see you later (to someone leaving)
いってきます||I'm off, see you later`,
g:[{p:'ひとつ・ふたつ … (counting things)',m:'Count general things with ひとつ to とお. The number usually goes straight before the verb.',ex:[['りんごを四つ買いました。','りんごを よっつ かいました。','I bought four apples.']]},
{p:'～人・～台・～枚 (counters)',m:'Japanese counts by type: 人 for people, 台 for machines and cars, 枚 for flat things like paper and stamps. One and two people are ひとり and ふたり.',ex:[['このクラスに学生が十人います。','この クラスに がくせいが じゅうにん います。','There are ten students in this class.'],['切手を五枚ください。','きってを ごまい ください。','Five stamps, please.']]},
{p:'～時間・～週間・～か月・～年 (lengths of time)',m:'Add these to a number for a length of time. ぐらい means "about", and どのくらい asks "how long".',ex:[['うちから駅まで歩いて十分ぐらいかかります。','うちから えきまで あるいて じゅっぷんぐらい かかります。','It takes about ten minutes on foot from home to the station.'],['どのくらい日本語を勉強しましたか。','どのくらい にほんごを べんきょう しましたか。','How long have you studied Japanese?']]},
{p:'～に～回',m:'"~ times per ~": a length of time, に, then how many times.',ex:[['一週間に三回テニスをします。','いっしゅうかんに さんかい テニスを します。','I play tennis three times a week.']]},
{p:'～だけ',m:'だけ after a number or noun means "only".',ex:[['休みは日曜日だけです。','やすみは にちようびだけです。','My only day off is Sunday.']]}],
st:{t:'郵便局で',e:'At the post office',s:[['きょう、郵便局へ行きました。','きょう、ゆうびんきょくへ いきました。','Today I went to the post office.'],['沖縄の家族に荷物を送ります。','おきなわの かぞくに にもつを おくります。','I\'m sending a parcel to my family in Okinawa.'],['ハル：すみません、これを沖縄までお願いします。','ハル：すみません、これを おきなわまで おねがいします。','Haru: Excuse me, I\'d like to send this to Okinawa.'],['田中：船便ですか、航空便ですか。','たなか：ふなびんですか、こうくうびんですか。','Tanaka: By sea mail or airmail?'],['ハル：航空便はいくらですか。','ハル：こうくうびんは いくらですか。','Haru: How much is airmail?'],['田中：千五百円です。','たなか：せん ごひゃくえんです。','Tanaka: 1,500 yen.'],['ハル：船便はどのくらいかかりますか。','ハル：ふなびんは どのくらい かかりますか。','Haru: How long does sea mail take?'],['田中：一週間ぐらいかかります。','たなか：いっしゅうかんぐらい かかります。','Tanaka: About a week.'],['ハル：じゃ、航空便でお願いします。','ハル：じゃ、こうくうびんで おねがいします。','Haru: Then airmail, please.'],['それから、切手を五枚ください。','それから、きってを ごまい ください。','And five stamps, please.']],q:[['Where is the parcel going?','Okinawa','Kyoto','Korea'],['How long does sea mail take?','About a week','About a month','Three days'],['How many stamps does Haru ask for?','Five','Three','Ten']]},
pq:[['りんごを＿＿かいました。(3)','みっつ',['みっつ','さんにん','さんだい'],'I bought three apples.'],['がくせいが＿＿います。(5)','ごにん',['ごにん','いつつ','ごまい'],'There are five students.'],['いっしゅうかん＿＿さんかい テニスを します。','に',['に','を','が'],'I play tennis three times a week.'],['うちから えきまで じゅっぷん＿＿かかります。','ぐらい',['ぐらい','に','を'],'It takes about ten minutes from home to the station.']]},
12:{v:`かんたん［な］|簡単［な］|easy, simple
ちかい|近い|near
とおい|遠い|far
はやい|速い|fast
はやい|早い|early
おそい|遅い|slow, late
おおい|多い|many, a lot (ひとが～)
すくない|少ない|few, a little
あたたかい|暖かい|warm
すずしい|涼しい|cool
あまい|甘い|sweet
からい|辛い|hot, spicy
おもい|重い|heavy
かるい|軽い|light (in weight)
いい||prefer (コーヒーが～)
きせつ|季節|season
はる|春|spring
なつ|夏|summer
あき|秋|autumn
ふゆ|冬|winter
てんき|天気|weather
あめ|雨|rain
ゆき|雪|snow
くもり|曇り|cloudy
ホテル||hotel
くうこう|空港|airport
うみ|海|sea
せかい|世界|world
パーティー||party
おまつり|お祭り|festival
すきやき|すき焼き|sukiyaki
さしみ|刺身|sashimi
すし||sushi
てんぷら||tempura
ぶたにく|豚肉|pork
とりにく|とり肉|chicken (meat)
ぎゅうにく|牛肉|beef
レモン||lemon
いけばな|生け花|flower arranging
もみじ|紅葉|autumn leaves
どちら||which (of two)
どちらも||both
いちばん||the most, number one
ずっと||by far
はじめて|初めて|for the first time
ただいま||I'm home
おかえりなさい|お帰りなさい|welcome home
つかれました|疲れました|I'm tired`,
g:[{p:'N・な-adj でした／じゃありませんでした',m:'The past of です is でした. Its negative is じゃありませんでした.',ex:[['きのうは雨でした。','きのうは あめでした。','It rained yesterday.'],['試験は簡単じゃありませんでした。','しけんは かんたんじゃ ありませんでした。','The exam wasn\'t easy.']]},
{p:'い-adj かったです／くなかったです',m:'For い-adjectives, change い to かったです for the past, and to くなかったです for the past negative. いい becomes よかったです.',ex:[['旅行は楽しかったです。','りょこうは たのしかったです。','The trip was fun.'],['天気はあまりよくなかったです。','てんきは あまり よくなかったです。','The weather wasn\'t very good.']]},
{p:'N1 は N2 より adj です',m:'"N1 is more adj than N2".',ex:[['電車はバスより速いです。','でんしゃは バスより はやいです。','The train is faster than the bus.']]},
{p:'N1 と N2 と どちらが adj ですか',m:'Ask which of two is more so. Answer with N の ほうが or どちらも.',ex:[['サッカーと野球とどちらが好きですか。','サッカーと やきゅうと どちらが すきですか。','Which do you like more, football or baseball?'],['サッカーのほうが好きです。','サッカーの ほうが すきです。','I like football more.']]},
{p:'N［の中］で 何・どこ・だれ・いつ が いちばん adj ですか',m:'Ask which one in a group is the most so.',ex:[['日本料理で何がいちばん好きですか。','にほんりょうりで なにが いちばん すきですか。','What Japanese dish do you like best?'],['てんぷらがいちばん好きです。','てんぷらが いちばん すきです。','I like tempura best.']]}],
st:{t:'北海道の 旅行',e:'A trip to Hokkaido',s:[['先週、友達と北海道へ行きました。','せんしゅう、ともだちと ほっかいどうへ いきました。','Last week I went to Hokkaido with a friend.'],['飛行機で行きました。','ひこうきで いきました。','We went by plane.'],['北海道は東京よりずっと寒かったです。','ほっかいどうは とうきょうより ずっと さむかったです。','Hokkaido was much colder than Tokyo.'],['雪がたくさんありました。','ゆきが たくさん ありました。','There was a lot of snow.'],['ホテルは古かったですが、とてもきれいでした。','ホテルは ふるかったですが、とても きれいでした。','The hotel was old, but very clean.'],['刺身がいちばんおいしかったです。','さしみが いちばん おいしかったです。','The sashimi was the tastiest.'],['天気はあまりよくなかったです。','てんきは あまり よくなかったです。','The weather wasn\'t very good.'],['でも、とても楽しい旅行でした。','でも、とても たのしい りょこうでした。','But it was a really fun trip.']],q:[['How was Hokkaido compared with Tokyo?','Much colder','Warmer','About the same'],['What was the hotel like?','Old but very clean','New and big','Expensive'],['What was the tastiest?','The sashimi','The tempura','The sushi']]},
pq:[['きのうは あめ＿＿。','でした',['でした','かったです','くなかったです'],'It rained yesterday.'],['りょこうは たのし＿＿です。(past)','かった',['かった','でした','いでした'],'The trip was fun.'],['でんしゃは バス＿＿はやいです。','より',['より','から','で'],'The train is faster than the bus.'],['にほんりょうりで なにが＿＿すきですか。','いちばん',['いちばん','より','どちら'],'What Japanese dish do you like best?']]},
13:{v:`あそびます|遊びます|play, have fun
およぎます|泳ぎます|swim
むかえます|迎えます|go to meet, pick up
つかれます|疲れます|get tired
けっこんします|結婚します|get married
かいものします|買い物します|go shopping
しょくじします|食事します|have a meal
さんぽします|散歩します|take a walk
たいへん［な］|大変［な］|hard, tough
ほしい|欲しい|want (something)
ひろい|広い|wide, spacious
せまい|狭い|narrow, small (room)
プール||swimming pool
かわ|川|river
びじゅつ|美術|fine art
つり|釣り|fishing
スキー||skiing
しゅうまつ|週末|weekend
おしょうがつ|お正月|New Year
～ごろ||around ~ (a time)
なにか|何か|something
どこか||somewhere
のどが かわきます||get thirsty
おなかが すきます||get hungry
そう しましょう||let's do that
ごちゅうもんは|ご注文は|what would you like to order?
ていしょく|定食|set meal
ぎゅうどん|牛どん|beef bowl
しょうしょう おまち ください|少々 お待ち ください|please wait a moment
べつべつに|別々に|separately`,
g:[{p:'N が ほしいです',m:'"I want N". The thing takes が. ほしい works like an い-adjective, so the negative is ほしくないです.',ex:[['私は新しいパソコンがほしいです。','わたしは あたらしい パソコンが ほしいです。','I want a new computer.']]},
{p:'V (ます stem) たいです',m:'"I want to do ~". Drop ます and add たいです. The object can take を or が. The negative is たくないです.',ex:[['何を食べたいですか。','なにを たべたいですか。','What do you want to eat?'],['すしを食べたいです。','すしを たべたいです。','I want to eat sushi.']]},
{p:'N (place) へ V (ます stem)・N に 行きます',m:'Says why you go somewhere: the ます stem of a verb, or a noun like 散歩 or 食事, then に 行きます.',ex:[['デパートへ靴を買いに行きます。','デパートへ くつを かいに いきます。','I\'m going to the department store to buy shoes.'],['公園へ散歩に行きます。','こうえんへ さんぽに いきます。','I\'m going to the park for a walk.']]},
{p:'何か・どこか',m:'Add か to a question word: 何か is "something", どこか is "somewhere".',ex:[['のどがかわきましたから、何か飲みたいです。','のどが かわきましたから、なにか のみたいです。','I\'m thirsty, so I want something to drink.']]}],
st:{t:'週末',e:'The weekend',s:[['私は新しい靴がほしいです。','わたしは あたらしい くつが ほしいです。','I want new shoes.'],['土曜日、デパートへ靴を買いに行きます。','どようび、デパートへ くつを かいに いきます。','On Saturday I\'ll go to the department store to buy shoes.'],['それから、山田さんと食事に行きます。','それから、やまださんと しょくじに いきます。','After that I\'ll go out for a meal with Yamada.'],['山田：ハルさん、何を食べたいですか。','やまだ：ハルさん、なにを たべたいですか。','Yamada: Haru, what do you want to eat?'],['ハル：すしが食べたいです。','ハル：すしが たべたいです。','Haru: I want to eat sushi.'],['山田：いいですね。そうしましょう。','やまだ：いいですね。そう しましょう。','Yamada: Good idea. Let\'s do that.'],['日曜日はどこも行きたくないです。','にちようびは どこも いきたくないです。','On Sunday I don\'t want to go anywhere.'],['うちで休みたいです。','うちで やすみたいです。','I want to rest at home.']],q:[['What does Haru want to buy?','New shoes','A new computer','A bag'],['What does Haru want to eat?','Sushi','Tempura','Curry'],['What will Haru do on Sunday?','Rest at home','Go fishing','Go shopping']]},
pq:[['わたしは くるま＿＿ほしいです。','が',['が','を','に'],'I want a car.'],['すしを たべ＿＿です。','たい',['たい','ほしい','ます'],'I want to eat sushi.'],['デパートへ くつを かい＿＿いきます。','に',['に','を','で'],'I\'m going to the department store to buy shoes.'],['のどが かわきましたから、＿＿のみたいです。','なにか',['なにか','なに','どこか'],'I\'m thirsty, so I want something to drink.']]},
14:{v:`つけます||turn on
けします|消します|turn off
あけます|開けます|open
しめます|閉めます|close, shut
いそぎます|急ぎます|hurry
まちます|待ちます|wait
もちます|持ちます|hold, carry
とります|取ります|take, pass
てつだいます|手伝います|help (with a task)
よびます|呼びます|call
はなします|話します|speak, talk
つかいます|使います|use
とめます|止めます|stop, park
みせます|見せます|show
すわります|座ります|sit down
たちます|立ちます|stand up
はいります|入ります|enter (きっさてんに～)
でます|出ます|go out, leave (きっさてんを～)
ふります|降ります|fall (rain: あめが～)
コピーします||copy
でんき|電気|light, electricity
エアコン||air conditioner
パスポート||passport
なまえ|名前|name
じゅうしょ|住所|address
ちず|地図|map
しお|塩|salt
さとう|砂糖|sugar
もんだい|問題|question, problem
こたえ|答え|answer
よみかた|読み方|how to read
まっすぐ||straight
ゆっくり||slowly
すぐ||right away
また||again
あとで||later
もう すこし|もう 少し|a little more
しんごう|信号|traffic light
みぎへ まがって ください|右へ 曲がって ください|please turn right
これで おねがいします|これで お願いします|here you are (paying)
おつり||change (money)`,
g:[{p:'て-form',m:'The て-form joins verbs to other words. Group 1: き→いて, ぎ→いで, み・び・に→んで, ち・り・い→って, し→して (行きます→行って). Group 2: drop ます, add て (食べて). Group 3: して, 来て.',ex:[['書きます → 書いて、飲みます → 飲んで、待ちます → 待って','かきます → かいて、のみます → のんで、まちます → まって','write, drink, wait in the て-form']]},
{p:'V て ください',m:'A polite request: "Please ~". Add すみませんが in front to be softer.',ex:[['すみませんが、塩を取ってください。','すみませんが、しおを とって ください。','Excuse me, could you pass the salt?']]},
{p:'V て います (doing now)',m:'Shows an action in progress right now.',ex:[['山田さんは今新聞を読んでいます。','やまださんは いま しんぶんを よんでいます。','Yamada is reading the paper now.'],['雨が降っています。','あめが ふっています。','It\'s raining.']]},
{p:'V ましょうか',m:'Offers help: "Shall I ~ for you?"',ex:[['荷物を持ちましょうか。','にもつを もちましょうか。','Shall I carry your bags?'],['すみません。お願いします。','すみません。おねがいします。','Thank you. Yes, please.']]}],
st:{t:'タクシーで',e:'In a taxi',s:[['きょうは雨が降っています。','きょうは あめが ふっています。','It\'s raining today.'],['ハル：さくら病院までお願いします。','ハル：さくらびょういんまで おねがいします。','Haru: To Sakura Hospital, please.'],['木村：はい。','きむら：はい。','Kimura (driver): Sure.'],['ハル：すみません、ちょっと急いでください。','ハル：すみません、ちょっと いそいで ください。','Haru: Sorry, could you hurry a little?'],['ハル：あの信号を右へ曲がってください。','ハル：あの しんごうを みぎへ まがって ください。','Haru: Please turn right at that traffic light.'],['ハル：まっすぐ行ってください。','ハル：まっすぐ いって ください。','Haru: Please go straight on.'],['ハル：あのビルの前で止めてください。','ハル：あの ビルの まえで とめて ください。','Haru: Please stop in front of that building.'],['木村：はい。千二百円です。','きむら：はい。せん にひゃくえんです。','Kimura: Here we are. That\'s 1,200 yen.'],['ハル：これでお願いします。','ハル：これで おねがいします。','Haru: Here you are.'],['木村：八百円のおつりです。ありがとうございました。','きむら：はっぴゃくえんの おつりです。ありがとう ございました。','Kimura: 800 yen change. Thank you.']],q:[['What is the weather like?','It\'s raining','It\'s snowing','It\'s sunny'],['Where does the taxi stop?','In front of a building','At the station','At a park'],['How much is the fare?','1,200 yen','800 yen','2,000 yen']]},
pq:[['まちます → ＿＿ください。','まって',['まって','まちて','まんで'],'Please wait.'],['のみます → ＿＿ください。','のんで',['のんで','のみて','のって'],'Please drink.'],['いきます → ＿＿ください。','いって',['いって','いきて','いいて'],'Please go.'],['やまださんは いま しんぶんを よんで＿＿。','います',['います','ください','ましょうか'],'Yamada is reading the paper now.'],['にもつを もち＿＿か。…すみません。おねがいします。','ましょう',['ましょう','ません','ました'],'Shall I carry your bags? Yes, please.']]},
15:{v:`おきます|置きます|put, place
つくります|作ります|make
うります|売ります|sell
しります|知ります|get to know
すみます|住みます|live (in a place)
けんきゅうします|研究します|do research
しりょう|資料|materials, documents
カタログ||catalogue
じこくひょう|時刻表|timetable
ふく|服|clothes
せいひん|製品|products
ソフト||software
でんしじしょ|電子辞書|electronic dictionary
けいざい|経済|economy
しやくしょ|市役所|city hall
こうこう|高校|high school
はいしゃ|歯医者|dentist
どくしん|独身|single, unmarried
すみません||I'm sorry
おもいだします|思い出します|remember, recall
いらっしゃいます||be (polite form of います)`,
g:[{p:'V て も いいです',m:'Gives or asks permission: "You may ~" or "May I ~?"',ex:[['写真を撮ってもいいですか。','しゃしんを とっても いいですか。','May I take a photo?'],['ええ、いいですよ。','ええ、いいですよ。','Yes, go ahead.']]},
{p:'V て は いけません',m:'Says something is not allowed: "You must not ~".',ex:[['ここでたばこを吸ってはいけません。','ここで たばこを すっては いけません。','You must not smoke here.']]},
{p:'V て います (state, habit, job)',m:'Also shows a lasting state or what someone regularly does: living somewhere, being married, a job.',ex:[['私は大阪に住んでいます。','わたしは おおさかに すんでいます。','I live in Osaka.'],['姉は結婚しています。','あねは けっこん しています。','My older sister is married.']]},
{p:'知っています・知りません',m:'"I know" is 知っています, but "I don\'t know" is 知りません, not 知っていません.',ex:[['山田さんの住所を知っていますか。','やまださんの じゅうしょを しっていますか。','Do you know Yamada\'s address?'],['いいえ、知りません。','いいえ、しりません。','No, I don\'t.']]}],
st:{t:'私の 家族',e:'My family',s:[['私の家族は五人です。','わたしの かぞくは ごにんです。','There are five people in my family.'],['父と母と兄と妹がいます。','ちちと ははと あにと いもうとが います。','I have a father, a mother, an older brother and a younger sister.'],['家族は札幌に住んでいます。','かぞくは さっぽろに すんでいます。','My family lives in Sapporo.'],['父は銀行で働いています。','ちちは ぎんこうで はたらいています。','My father works at a bank.'],['兄は結婚しています。子どもが二人います。','あには けっこん しています。こどもが ふたり います。','My brother is married. He has two children.'],['妹は高校で勉強しています。','いもうとは こうこうで べんきょう しています。','My sister is studying at high school.'],['私は今、東京の寮に住んでいます。','わたしは いま、とうきょうの りょうに すんでいます。','Now I live in a dormitory in Tokyo.'],['寮の部屋で料理をしてはいけません。','りょうの へやで りょうりを しては いけません。','We must not cook in our dorm rooms.'],['でも、友達を部屋に呼んでもいいです。','でも、ともだちを へやに よんでも いいです。','But we may invite friends to our rooms.']],q:[['How many people are in Haru\'s family?','Five','Four','Six'],['What does Haru\'s father do?','Works at a bank','Teaches','Is a doctor'],['What is not allowed in the dorm rooms?','Cooking','Inviting friends','Phoning']]},
pq:[['しゃしんを とって＿＿いいですか。','も',['も','は','を'],'May I take a photo?'],['ここで たばこを すって＿＿いけません。','は',['は','を','に'],'You must not smoke here.'],['わたしは さっぽろに すんで＿＿。','います',['います','ください','ましょう'],'I live in Sapporo.'],['やまださんの じゅうしょを しっていますか。…いいえ、＿＿。','しりません',['しりません','しっていません','しってください'],'Do you know Yamada\'s address? No, I don\'t.']]}
,
16:{v:`のります|乗ります|get on, ride
おります|降ります|get off
のりかえます|乗り換えます|change (trains)
あびます|浴びます|take (a shower)
いれます|入れます|put in
だします|出します|take out, hand in
おろします|下ろします|withdraw (money)
はいります|入ります|enter (a university)
でます|出ます|graduate from, leave
おします|押します|push, press
わかい|若い|young
ながい|長い|long
みじかい|短い|short
あかるい|明るい|bright
くらい|暗い|dark
からだ|体|body
あたま|頭|head
かみ|髪|hair
かお|顔|face
め|目|eye
みみ|耳|ear
くち|口|mouth
は|歯|tooth
あし|足|leg, foot
せが たかい|背が 高い|tall
みどり|緑|green, greenery
おてら|お寺|temple
じんじゃ|神社|shrine
～ばん|～番|number ~
どうやって||how, in what way
どの～||which ~
キャッシュカード||cash card
あんしょうばんごう|暗証番号|PIN number
きんがく|金額|amount of money
かくにん|確認|check, confirmation
ボタン||button`,
g:[{p:'V1 て、V2 て、V3',m:'Joins actions in the order they happen. Only the last verb shows the tense.',ex:[['朝、シャワーを浴びて、ご飯を食べて、会社へ行きます。','あさ、シャワーを あびて、ごはんを たべて、かいしゃへ いきます。','In the morning I take a shower, eat, and go to work.'],['駅で降りて、バスに乗り換えました。','えきで おりて、バスに のりかえました。','I got off at the station and changed to a bus.']]},
{p:'V1 て から、V2',m:'"After doing V1, V2." Stresses that V1 is finished before V2 starts.',ex:[['仕事が終わってから、銀行へ行きます。','しごとが おわってから、ぎんこうへ いきます。','After work finishes, I will go to the bank.'],['お金を入れてから、ボタンを押してください。','おかねを いれてから、ボタンを おして ください。','Please press the button after putting in the money.']]},
{p:'い-adj（～い → ～くて）、～',m:'Joins an い-adjective to what follows: drop い and add くて. いい becomes よくて.',ex:[['この部屋は広くて、明るいです。','この へやは ひろくて、あかるいです。','This room is spacious and bright.'],['ハルさんは背が高くて、髪が短いです。','ハルさんは せが たかくて、かみが みじかいです。','Haru is tall and has short hair.']]},
{p:'な-adj／N で、～',m:'Joins a な-adjective or a noun to what follows with で.',ex:[['山田さんは親切で、きれいです。','やまださんは しんせつで、きれいです。','Ms Yamada is kind and pretty.'],['ハルさんは大学生で、二十歳です。','ハルさんは だいがくせいで、はたちです。','Haru is a university student and is twenty.']]},
{p:'N1 は N2 が adj',m:'Describes one feature of someone or something: N1 is the topic, N2 is the part.',ex:[['この町は緑が多いです。','この まちは みどりが おおいです。','This town has a lot of greenery.'],['マリアさんは目が大きいです。','マリアさんは めが おおきいです。','Maria has big eyes.']]}],
st:{t:'銀行と お寺',e:'The bank and the temple',s:[['朝、六時に起きて、シャワーを浴びて、朝ご飯を食べました。','あさ、ろくじに おきて、シャワーを あびて、あさごはんを たべました。','In the morning I got up at six, took a shower and ate breakfast.'],['それから、駅で電車に乗りました。','それから、えきで でんしゃに のりました。','Then I got on a train at the station.'],['次の駅で降りて、銀行へ行きました。','つぎの えきで おりて、ぎんこうへ いきました。','I got off at the next station and went to the bank.'],['キャッシュカードを入れてから、暗証番号を押しました。','キャッシュカードを いれてから、あんしょうばんごうを おしました。','After putting in my cash card, I pressed my PIN.'],['金額を押して、確認のボタンを押しました。','きんがくを おして、かくにんの ボタンを おしました。','I pressed the amount, then the confirm button.'],['お金を下ろしてから、カードを取りました。','おかねを おろしてから、カードを とりました。','After withdrawing the money, I took my card.'],['銀行の隣にお寺があります。','ぎんこうの となりに おてらが あります。','Next to the bank there is a temple.'],['お寺は古くて、静かです。','おてらは ふるくて、しずかです。','The temple is old and quiet.'],['緑がきれいで、とても明るい所です。','みどりが きれいで、とても あかるい ところです。','The greenery is beautiful, and it is a very bright place.'],['私はお寺で少し休んでから、うちへ帰りました。','わたしは おてらで すこし やすんでから、うちへ かえりました。','I rested a little at the temple, then went home.']],q:[['What did Haru do right after putting in the card?','Pressed the PIN','Took the money','Pressed the amount'],['What is next to the bank?','A temple','A shrine','A park'],['What is the temple like?','Old and quiet','New and lively','Big and dark']]},
pq:[['あさごはんを たべ＿＿、がっこうへ いきました。','て',['て','た','に'],'I ate breakfast and went to school.'],['しごとが おわって＿＿、のみに いきます。','から',['から','まで','より'],'After work finishes, I go for a drink.'],['この へやは ひろ＿＿、あかるいです。','くて',['くて','で','いて'],'This room is spacious and bright.'],['やまださんは しんせつ＿＿、きれいです。','で',['で','くて','と'],'Ms Yamada is kind and pretty.'],['でんしゃを＿＿、バスに のりかえます。','おりて',['おりて','のって','いれて'],'I get off the train and change to a bus.']]},
17:{v:`おぼえます|覚えます|memorise
わすれます|忘れます|forget
なくします||lose
はらいます|払います|pay
かえします|返します|give back, return
でかけます|出かけます|go out
ぬぎます|脱ぎます|take off (clothes, shoes)
もって いきます|持って 行きます|take (a thing)
もって きます|持って 来ます|bring (a thing)
しんぱいします|心配します|worry
ざんぎょうします|残業します|work overtime
しゅっちょうします|出張します|go on a business trip
のみます|飲みます|take (medicine)
はいります|入ります|take (a bath)
たいせつ［な］|大切［な］|important, precious
だいじょうぶ［な］|大丈夫［な］|all right
あぶない|危ない|dangerous
きんえん|禁煙|no smoking
ほけんしょう|保険証|health insurance card
ねつ|熱|fever
びょうき|病気|illness
くすり|薬|medicine
おふろ|お風呂|bath
うわぎ|上着|jacket
したぎ|下着|underwear
～までに||by, before (a time)
ですから||so, therefore
どう しましたか||What\'s the matter?
のど||throat
いたい|痛い|painful, sore
かぜ||cold, flu
おだいじに|お大事に|Take care of yourself`,
g:[{p:'ない形 (ない form)',m:'Group I: change the last い-sound to あ and add ない (かきます → かかない; い becomes わ: かいます → かわない). Group II: drop ます, add ない (たべない). します → しない, きます → こない.',ex:[['あした、会社へ行かない。','あした、かいしゃへ いかない。','I won\'t go to work tomorrow. (plain)'],['お酒を飲まない。','おさけを のまない。','I don\'t drink alcohol. (plain)']]},
{p:'V ない で ください',m:'"Please don\'t ~." A polite request not to do something.',ex:[['ここで写真を撮らないでください。','ここで しゃしんを とらないで ください。','Please don\'t take photos here.'],['心配しないでください。','しんぱい しないで ください。','Please don\'t worry.']]},
{p:'V ない → なければ なりません',m:'"Must ~." Drop the last い of the ない form and add ければ なりません.',ex:[['薬を飲まなければなりません。','くすりを のまなければ なりません。','I must take medicine.'],['あしたは早く起きなければなりません。','あしたは はやく おきなければ なりません。','I have to get up early tomorrow.']]},
{p:'V ない → なくても いいです',m:'"Don\'t have to ~." Drop the last い of the ない form and add くても いいです.',ex:[['あしたは来なくてもいいです。','あしたは こなくても いいです。','You don\'t have to come tomorrow.'],['靴を脱がなくてもいいです。','くつを ぬがなくても いいです。','You don\'t have to take your shoes off.']]},
{p:'N（time）までに V',m:'"By ~." A deadline. Compare まで, "until": something goes on up to that time.',ex:[['金曜日までに本を返さなければなりません。','きんようびまでに ほんを かえさなければ なりません。','I have to return the book by Friday.']]}],
st:{t:'病院で',e:'At the hospital',s:[['きのうから熱があって、のどが痛いです。','きのうから ねつが あって、のどが いたいです。','Since yesterday I have had a fever and a sore throat.'],['けさ、保険証を持って、病院へ行きました。','けさ、ほけんしょうを もって、びょういんへ いきました。','This morning I took my insurance card and went to the hospital.'],['医者：どうしましたか。','いしゃ：どう しましたか。','Doctor: What\'s the matter?'],['ハル：熱があります。のども痛いです。','ハル：ねつが あります。のども いたいです。','Haru: I have a fever. My throat hurts too.'],['医者：かぜですね。心配しないでください。','いしゃ：かぜですね。しんぱい しないで ください。','Doctor: It\'s a cold. Please don\'t worry.'],['医者：この薬を一日三回飲まなければなりません。','いしゃ：この くすりを いちにち さんかい のまなければ なりません。','Doctor: You must take this medicine three times a day.'],['医者：きょうはお風呂に入らないでください。','いしゃ：きょうは おふろに はいらないで ください。','Doctor: Please don\'t take a bath today.'],['ハル：あしたまでに、レポートを出さなければなりません。','ハル：あしたまでに、レポートを ださなければ なりません。','Haru: I have to hand in a report by tomorrow.'],['医者：あしたは学校へ行かなくてもいいです。うちで休んでください。','いしゃ：あしたは がっこうへ いかなくても いいです。うちで やすんで ください。','Doctor: You don\'t have to go to school tomorrow. Please rest at home.'],['医者：お大事に。','いしゃ：おだいじに。','Doctor: Take care.']],q:[['How many times a day must Haru take the medicine?','Three','Two','Once'],['What must Haru not do today?','Take a bath','Eat','Sleep'],['What does the doctor say about school tomorrow?','Haru doesn\'t have to go','Haru must go','Haru must go early']]},
pq:[['ここで しゃしんを とら＿＿ ください。','ないで',['ないで','なくて','なければ'],'Please don\'t take photos here.'],['くすりを のま＿＿ なりません。','なければ',['なければ','ないで','なくても'],'I must take medicine.'],['あしたは こ＿＿ いいです。','なくても',['なくても','ないで','なければ'],'You don\'t have to come tomorrow.'],['きんようびまで＿＿ レポートを だして ください。','に',['に','で','を'],'Please hand in the report by Friday.'],['かいます →（ない form）＿＿','かわない',['かわない','かいない','かあない'],'not buy']]},
18:{v:`できます||can, be able to
あらいます|洗います|wash
ひきます|弾きます|play (piano, guitar)
うたいます|歌います|sing
あつめます|集めます|collect
すてます|捨てます|throw away
かえます|換えます|exchange
うんてんします|運転します|drive
よやくします|予約します|reserve, book
けんがくします|見学します|visit (to learn)
ピアノ||piano
～メートル||~ metres
げんきん|現金|cash
しゅみ|趣味|hobby
にっき|日記|diary
おいのり|お祈り|prayer
かちょう|課長|section chief
ぶちょう|部長|department head
しゃちょう|社長|company president
どうぶつ|動物|animal
うま|馬|horse
へえ||Wow, really? (surprise)
なかなか||not easily (with a negative)
ぼくじょう|牧場|farm, ranch
ほんとうですか||Really?
ぜひ||by all means, I\'d love to`,
g:[{p:'辞書形 (dictionary form)',m:'The plain form you find in a dictionary. Group I: change the い-sound before ます to う (かきます → かく, のみます → のむ). Group II: drop ます, add る (たべる). します → する, きます → くる.',ex:[['毎朝、六時に起きる。','まいあさ、ろくじに おきる。','I get up at six every morning. (plain)'],['ピアノを弾く。','ピアノを ひく。','I play the piano. (plain)']]},
{p:'N／V（辞書形）こと が できます',m:'"Can ~." For a verb, add こと to the dictionary form. It also says something is possible in a place.',ex:[['私は日本語を話すことができます。','わたしは にほんごを はなす ことが できます。','I can speak Japanese.'],['この銀行でお金を換えることができます。','この ぎんこうで おかねを かえる ことが できます。','You can exchange money at this bank.'],['ハルさんはピアノができます。','ハルさんは ピアノが できます。','Haru can play the piano.']]},
{p:'趣味 は N／V（辞書形）こと です',m:'"My hobby is ~." こと turns the verb into a thing.',ex:[['私の趣味は切手を集めることです。','わたしの しゅみは きってを あつめる ことです。','My hobby is collecting stamps.'],['趣味は音楽です。','しゅみは おんがくです。','My hobby is music.']]},
{p:'V（辞書形）／N の／time 前に、～',m:'"Before ~." The verb before 前に is always in the dictionary form, even when the sentence is past.',ex:[['寝る前に、日記を書きます。','ねる まえに、にっきを かきます。','I write my diary before going to bed.'],['食事の前に、手を洗います。','しょくじの まえに、てを あらいます。','I wash my hands before meals.'],['三年前に、日本へ来ました。','さんねん まえに、にほんへ きました。','I came to Japan three years ago.']]}],
st:{t:'山田さんの 趣味',e:'Yamada\'s hobby',s:[['私の趣味は写真を撮ることです。','わたしの しゅみは しゃしんを とる ことです。','My hobby is taking photos.'],['山田さんの趣味は馬に乗ることです。','やまださんの しゅみは うまに のる ことです。','Yamada\'s hobby is riding horses.'],['私：へえ、馬に乗ることができますか。','わたし：へえ、うまに のる ことが できますか。','Me: Wow, you can ride a horse?'],['山田さん：ええ。日曜日に、牧場へ行きます。','やまださん：ええ。にちようびに、ぼくじょうへ いきます。','Yamada: Yes. I go to a farm on Sundays.'],['山田さん：牧場へ行く前に、車を運転して、駅で友達を迎えます。','やまださん：ぼくじょうへ いく まえに、くるまを うんてん して、えきで ともだちを むかえます。','Yamada: Before going to the farm, I drive and pick up a friend at the station.'],['私：私は運転することができません。','わたし：わたしは うんてん する ことが できません。','Me: I can\'t drive.'],['山田さん：じゃ、いっしょに電車で行きましょう。牧場で動物の写真を撮ることができますよ。','やまださん：じゃ、いっしょに でんしゃで いきましょう。ぼくじょうで どうぶつの しゃしんを とる ことが できますよ。','Yamada: Then let\'s go together by train. You can take photos of the animals at the farm.'],['私：ほんとうですか。ぜひ行きたいです。','わたし：ほんとうですか。ぜひ いきたいです。','Me: Really? I\'d love to go.'],['寝る前に、日記を書きました。','ねる まえに、にっきを かきました。','Before going to bed, I wrote in my diary.']],q:[['What is Yamada\'s hobby?','Riding horses','Taking photos','Playing the piano'],['When does Yamada go to the farm?','On Sundays','Every day','On Saturdays'],['What did the writer do before going to bed?','Wrote in a diary','Took photos','Drove a car']]},
pq:[['わたしは ピアノを ひく＿＿が できます。','こと',['こと','もの','の'],'I can play the piano.'],['しゅみは えを かく＿＿です。','こと',['こと','まえ','とき'],'My hobby is drawing pictures.'],['ねる＿＿、にっきを かきます。','まえに',['まえに','あとで','から'],'I write my diary before sleeping.'],['しょくじの＿＿、てを あらいます。','まえに',['まえに','まえで','まえを'],'I wash my hands before meals.'],['のみます →（辞書形）＿＿','のむ',['のむ','のみる','のまる'],'drink']]},
19:{v:`のぼります|登ります|climb
とまります|泊まります|stay (at a hotel)
そうじします|掃除します|clean (a room)
せんたくします|洗濯します|do the laundry
なります||become
ねむい|眠い|sleepy
つよい|強い|strong
よわい|弱い|weak
れんしゅう|練習|practice
ゴルフ||golf
すもう|相撲|sumo wrestling
ひ|日|day, date
ちょうし|調子|condition
いちど|一度|once
いちども|一度も|not once, never
だんだん||gradually
もうすぐ||soon
おかげさまで||Thanks to you (I\'m fine)
でも||but
かんぱい|乾杯|Cheers!
ダイエット||diet
むり［な］|無理［な］|too much, impossible
からだに いい|体に いい|good for your health
ふじさん|富士山|Mount Fuji`,
g:[{p:'た形 (た form)',m:'Make it like the て form, with た for て and だ for で (かいて → かいた, のんで → のんだ). It is the plain past.',ex:[['きのう、映画を見た。','きのう、えいがを みた。','I saw a film yesterday. (plain)'],['お酒を飲んだ。','おさけを のんだ。','I drank alcohol. (plain)']]},
{p:'V た こと が あります',m:'"Have done ~ (before)." Talks about past experience. With 一度も ありません: "have never ~".',ex:[['私は富士山に登ったことがあります。','わたしは ふじさんに のぼった ことが あります。','I have climbed Mount Fuji.'],['相撲を見たことが一度もありません。','すもうを みた ことが いちども ありません。','I have never seen sumo.']]},
{p:'V1 たり、V2 たり します',m:'Lists a few examples of things you do, out of many: "do things like ~ and ~".',ex:[['日曜日は掃除したり、洗濯したりします。','にちようびは そうじ したり、せんたく したり します。','On Sundays I clean, do the laundry and so on.'],['週末は本を読んだり、散歩したりしました。','しゅうまつは ほんを よんだり、さんぽ したり しました。','At the weekend I read books, went for walks and so on.']]},
{p:'い-adj（～い → ～く）／な-adj・N に なります',m:'"Become ~." い-adjectives change い to く; な-adjectives and nouns take に.',ex:[['寒くなりました。','さむく なりました。','It has got cold.'],['元気になりました。','げんきに なりました。','I got well.'],['もうすぐ二十歳になります。','もうすぐ はたちに なります。','I will soon turn twenty.']]}],
st:{t:'富士山と ダイエット',e:'Mount Fuji and my diet',s:[['私は富士山に登ったことがあります。','わたしは ふじさんに のぼった ことが あります。','I have climbed Mount Fuji.'],['去年の夏、友達と登りました。','きょねんの なつ、ともだちと のぼりました。','I climbed it with a friend last summer.'],['山の上は寒くて、だんだん暗くなりました。','やまの うえは さむくて、だんだん くらく なりました。','It was cold at the top, and it gradually got dark.'],['山のホテルに泊まりました。','やまの ホテルに とまりました。','We stayed at a hotel on the mountain.'],['でも、私は相撲を見たことが一度もありません。','でも、わたしは すもうを みた ことが いちども ありません。','But I have never watched sumo.'],['週末は、部屋を掃除したり、洗濯したりします。','しゅうまつは、へやを そうじ したり、せんたく したり します。','At weekends I clean my room, do the laundry and so on.'],['今、ダイエットをしています。','いま、ダイエットを しています。','I\'m on a diet now.'],['毎朝、公園を散歩したり、プールで泳いだりします。','まいあさ、こうえんを さんぽ したり、プールで およいだり します。','Every morning I take a walk in the park, swim in the pool and so on.'],['体の調子がだんだんよくなりました。','からだの ちょうしが だんだん よく なりました。','My body has gradually got into better shape.'],['でも、無理なダイエットは体によくないです。','でも、むりな ダイエットは からだに よくないです。','But a crash diet isn\'t good for your body.']],q:[['What has the writer done?','Climbed Mount Fuji','Watched sumo','Played golf'],['Where did they stay?','At a hotel on the mountain','At a friend\'s house','At a temple'],['How is the writer\'s condition now?','Better','Worse','The same']]},
pq:[['ほっかいどうへ いった＿＿が あります。','こと',['こと','もの','とき'],'I have been to Hokkaido.'],['にちようびは そうじ したり、せんたく＿＿ します。','したり',['したり','して','した'],'On Sundays I clean, do the laundry and so on.'],['だんだん さむく＿＿ました。','なり',['なり','あり','し'],'It gradually got cold.'],['げんき＿＿ なりました。','に',['に','く','で'],'I got well.'],['すもうを みた ことが いちども＿＿。','ありません',['ありません','あります','しません'],'I have never watched sumo.']]},
20:{v:`いります|要ります|need (a visa, money)
しらべます|調べます|check, look up
しゅうりします|修理します|repair
ぼく|僕|I (men, casual)
きみ|君|you (casual)
～くん|～君|(casual name ending for boys)
うん||yeah (casual はい)
ううん||no (casual いいえ)
ことば|言葉|word, language
きもの|着物|kimono
ビザ||visa
はじめ|初め|beginning
おわり|終わり|end
こっち||this way (casual こちら)
そっち||that way (casual そちら)
あっち||over there (casual あちら)
どっち||which one (casual どちら)
みんなで||all together
～けど||but (casual が)
おなかが いっぱいです||I\'m full
よかったら||if you like
いろいろ||various things`,
g:[{p:'丁寧体 と 普通体',m:'Polite style (です・ます) is for people you don\'t know well, older people and work. Plain style is for family and close friends. It is also used in diaries, reports and notes.',ex:[['あした、東京へ行きます。','あした、とうきょうへ いきます。','I will go to Tokyo tomorrow. (polite)'],['あした、東京へ行く。','あした、とうきょうへ いく。','I\'ll go to Tokyo tomorrow. (plain)']]},
{p:'普通形 of verbs',m:'Four forms: 行く (do), 行かない (don\'t), 行った (did), 行かなかった (didn\'t). ある becomes ない in the negative.',ex:[['きのう、どこも行かなかった。','きのう、どこも いかなかった。','I didn\'t go anywhere yesterday.'],['時間がない。','じかんが ない。','I have no time.']]},
{p:'普通形 of adjectives and nouns',m:'い-adj: 高い・高くない・高かった・高くなかった. な-adj and nouns: 暇だ・暇じゃない・暇だった・暇じゃなかった.',ex:[['この本はおもしろかった。','この ほんは おもしろかった。','This book was interesting.'],['きのうは雨だった。','きのうは あめだった。','It was rainy yesterday.']]},
{p:'普通体の 会話 (casual talk)',m:'In casual talk, questions drop か and rise in tone, particles like を and は are often dropped, and だ is usually dropped too. Yes is うん, no is ううん, and が (but) is けど.',ex:[['あした、暇？','あした、ひま？','Are you free tomorrow?'],['うん、暇だけど。','うん、ひまだけど。','Yeah, I\'m free, but (why)?'],['コーヒー、飲む？','コーヒー、のむ？','Want some coffee?']]}],
st:{t:'あした、暇？',e:'Free tomorrow?',s:[['ユキ：ハル君、あした暇？','ユキ：ハルくん、あした ひま？','Yuki: Haru, are you free tomorrow?'],['ハル：うん、暇だけど、どうして？','ハル：うん、ひまだけど、どうして？','Haru: Yeah, I\'m free, but why?'],['ユキ：みんなで着物を見に行かない？','ユキ：みんなで きものを みに いかない？','Yuki: Do you want to go and see kimono with everyone?'],['ハル：いいね。どこで見る？','ハル：いいね。どこで みる？','Haru: Sounds good. Where will we see them?'],['ユキ：駅の近くの美術館。きのう、パソコンで調べた。','ユキ：えきの ちかくの びじゅつかん。きのう、パソコンで しらべた。','Yuki: The art museum near the station. I looked it up on my computer yesterday.'],['ハル：チケットは要る？','ハル：チケットは いる？','Haru: Do we need tickets?'],['ユキ：ううん、要らない。お金も要らないよ。','ユキ：ううん、いらない。おかねも いらないよ。','Yuki: No, we don\'t. It doesn\'t cost money either.'],['ハル：じゃ、何時に会う？','ハル：じゃ、なんじに あう？','Haru: So what time shall we meet?'],['ユキ：十時はどう？','ユキ：じゅうじは どう？','Yuki: How about ten?'],['ハル：うん、いいよ。じゃ、あした駅の前で。','ハル：うん、いいよ。じゃ、あした えきの まえで。','Haru: Yeah, fine. See you tomorrow in front of the station, then.']],q:[['What will they go to see?','Kimono','Cherry blossoms','A film'],['Do they need tickets?','No','Yes','They don\'t know'],['Where will they meet?','In front of the station','At the museum','At Haru\'s home']]},
pq:[['あした がっこうへ いく？…うん、＿＿。','いく',['いく','いきます','いった'],'Are you going to school tomorrow? Yeah, I am.'],['きのう、なにを した？…ほんを＿＿。','よんだ',['よんだ','よむ','よまない'],'What did you do yesterday? I read a book.'],['この かばん、たかい？…ううん、たかく＿＿。','ない',['ない','じゃない','なかった'],'Is this bag expensive? No, it isn\'t.'],['きょうは ひま？…ううん、ひま＿＿。','じゃない',['じゃない','くない','だ'],'Are you free today? No, I\'m not.'],['ビザが＿＿？…うん、いる。','いる',['いる','ある','する'],'Do you need a visa? Yes, I do.']]},
21:{v:`おもいます|思います|think
いいます|言います|say
かちます|勝ちます|win
まけます|負けます|lose (a game)
あります||(an event) take place
やくに たちます|役に 立ちます|be useful
うごきます|動きます|move, work (a machine)
きを つけます|気を つけます|be careful
りゅうがくします|留学します|study abroad
むだ［な］|無駄［な］|wasteful
ふべん［な］|不便［な］|inconvenient
すごい||amazing
ほんとう||true
うそ||lie
じどうしゃ|自動車|car, automobile
こうつう|交通|traffic, transport
ぶっか|物価|prices, cost of living
ほうそう|放送|broadcast
ニュース||news
アニメ||anime
マンガ||manga
デザイン||design
ゆめ|夢|dream
しあい|試合|match, game
いけん|意見|opinion
はなし|話|talk, story
ちきゅう|地球|the earth
つき|月|the moon
さいきん|最近|recently
たぶん||probably
きっと||surely
もちろん||of course
～に ついて||about ~
しかたが ありません||it can\'t be helped`,
g:[{p:'普通形 と 思います',m:'"I think ~." Gives a guess or an opinion. な-adjectives and nouns keep だ: 便利だと思います. Ask someone\'s opinion with N に ついて どう 思いますか.',ex:[['あしたは雨が降ると思います。','あしたは あめが ふると おもいます。','I think it will rain tomorrow.'],['この町は不便だと思います。','この まちは ふべんだと おもいます。','I think this town is inconvenient.'],['日本の物価についてどう思いますか。','にほんの ぶっかに ついて どう おもいますか。','What do you think about prices in Japan?']]},
{p:'「 」／普通形 と 言います',m:'Quotes what someone says: their exact words in 「 」, or reported in the plain form.',ex:[['寝る前に「お休みなさい」と言います。','ねる まえに「おやすみなさい」と いいます。','Before going to bed we say "Good night".'],['山田さんはあした休むと言いました。','やまださんは あした やすむと いいました。','Yamada said they would take tomorrow off.']]},
{p:'普通形 でしょう？',m:'Said with a rising tone, it checks that the listener agrees: "~, right?" な-adjectives and nouns drop だ.',ex:[['あしたパーティーに行くでしょう？','あした パーティーに いくでしょう？','You\'re going to the party tomorrow, right?'],['北海道は寒かったでしょう？','ほっかいどうは さむかったでしょう？','Hokkaido was cold, wasn\'t it?']]}],
st:{t:'アニメに ついて',e:'About anime',s:[['最近、日本のアニメについて、クラスで話しました。','さいきん、にほんの アニメに ついて、クラスで はなしました。','Recently we talked about Japanese anime in class.'],['先生：アニメについて、どう思いますか。','せんせい：アニメに ついて、どう おもいますか。','Teacher: What do you think about anime?'],['ハル：日本語の勉強に役に立つと思います。','ハル：にほんごの べんきょうに やくに たつと おもいます。','Haru: I think it\'s useful for studying Japanese.'],['ユキ：私もそう思います。言葉もたくさん覚えることができます。','ユキ：わたしも そう おもいます。ことばも たくさん おぼえる ことが できます。','Yuki: I think so too. You can learn lots of words as well.'],['先生：ハルさんの夢は何ですか。','せんせい：ハルさんの ゆめは なんですか。','Teacher: What is your dream, Haru?'],['ハル：日本でアニメのデザインをすることです。','ハル：にほんで アニメの デザインを する ことです。','Haru: To do anime design in Japan.'],['先生：すごいですね。きっとできると思いますよ。','せんせい：すごいですね。きっと できると おもいますよ。','Teacher: That\'s amazing. I\'m sure you can do it.'],['それから、ユキさんは「日本の物価は高いでしょう？」と言いました。','それから、ユキさんは「にほんの ぶっかは たかいでしょう？」と いいました。','Then Yuki said, "Prices in Japan are high, aren\'t they?"'],['ハル：ええ。でも、交通は便利だと思います。','ハル：ええ。でも、こうつうは べんりだと おもいます。','Haru: Yes. But I think transport is convenient.'],['あしたはサッカーの試合があります。たぶん勝つと思います。','あしたは サッカーの しあいが あります。たぶん かつと おもいます。','There\'s a football match tomorrow. I think we\'ll probably win.']],q:[['What did they talk about in class?','Japanese anime','Japanese food','Football'],['What is Haru\'s dream?','To do anime design in Japan','To be a teacher','To study in America'],['What does Haru think about transport in Japan?','It is convenient','It is expensive','It is inconvenient']]},
pq:[['あしたは あめが ふる＿＿ おもいます。','と',['と','を','に'],'I think it will rain tomorrow.'],['やまださんは「いってきます」と＿＿。','いいました',['いいました','おもいました','ききました'],'Yamada said, "I\'m off."'],['にほんの ぶっかは たかい＿＿？','でしょう',['でしょう','ですか','ましょう'],'Prices in Japan are high, aren\'t they?'],['この まちは ふべん＿＿ おもいます。','だと',['だと','と','なと'],'I think this town is inconvenient.'],['アニメ＿＿ どう おもいますか。','に ついて',['に ついて','が','を'],'What do you think about anime?']]},
22:{v:`きます|着ます|put on, wear (a shirt, coat)
はきます||put on, wear (shoes, trousers)
かぶります||put on, wear (a hat)
かけます||put on, wear (glasses)
うまれます|生まれます|be born
コート||coat
セーター||sweater
スーツ||suit
ぼうし|帽子|hat, cap
めがね|眼鏡|glasses
よく||often
おめでとう ございます||Congratulations
こちら||this (polite)
やちん|家賃|rent
うーん||um, let me see
ダイニングキッチン||kitchen with a dining area
わしつ|和室|Japanese-style room
おしいれ|押し入れ|built-in closet
ふとん|布団|futon
アパート||apartment
パリ||Paris
ばんりの ちょうじょう|万里の 長城|the Great Wall of China`,
g:[{p:'普通形 ＋ N (describing a noun)',m:'A whole sentence in the plain form can sit in front of a noun to describe it, like "the cake that Haru made". Put it right before the noun.',ex:[['これはハルさんが作ったケーキです。','これは ハルさんが つくった ケーキです。','This is the cake Haru made.'],['あそこにいる人は山田さんです。','あそこに いる ひとは やまださんです。','The person over there is Yamada.']]},
{p:'Describing a person: V ている 人',m:'What someone is wearing or doing is often described this way. 着ます, はきます, かぶります and かけます each go with different clothes.',ex:[['眼鏡をかけている人はだれですか。','めがねを かけて いる ひとは だれですか。','Who is the person wearing glasses?'],['帽子をかぶっている人が私の兄です。','ぼうしを かぶって いる ひとが わたしの あにです。','The person wearing a hat is my older brother.']]},
{p:'N1 が V（in a describing clause）',m:'Inside a describing clause, the doer takes が, not は.',ex:[['私が生まれた所は札幌です。','わたしが うまれた ところは さっぽろです。','The place where I was born is Sapporo.'],['父がくれた時計です。','ちちが くれた とけいです。','This is the watch my father gave me.']]},
{p:'V（辞書形）時間／約束／用事 が あります',m:'"I have time / a promise / something to do." The dictionary form describes the time or plan.',ex:[['朝ご飯を食べる時間がありません。','あさごはんを たべる じかんが ありません。','I have no time to eat breakfast.'],['きょうは友達に会う約束があります。','きょうは ともだちに あう やくそくが あります。','I have arranged to meet a friend today.']]}],
st:{t:'新しい アパート',e:'A new apartment',s:[['私は来月から新しいアパートに住みます。','わたしは らいげつから あたらしい アパートに すみます。','From next month I will live in a new apartment.'],['きのう、友達とアパートを見に行きました。','きのう、ともだちと アパートを みに いきました。','Yesterday I went to see the apartment with a friend.'],['駅から歩いて五分の所にあるアパートです。','えきから あるいて ごふんの ところに ある アパートです。','It is an apartment five minutes\' walk from the station.'],['ダイニングキッチンと和室があります。','ダイニングキッチンと わしつが あります。','It has a kitchen with a dining area and a Japanese-style room.'],['和室には大きい押し入れがあって、布団を入れることができます。','わしつには おおきい おしいれが あって、ふとんを いれる ことが できます。','The Japanese-style room has a big closet where you can put futons.'],['でも、家賃が少し高いです。','でも、やちんが すこし たかいです。','But the rent is a little high.'],['アパートの前で、帽子をかぶっている人に会いました。','アパートの まえで、ぼうしを かぶって いる ひとに あいました。','In front of the apartment I met someone wearing a hat.'],['隣の部屋に住んでいる人でした。','となりの へやに すんで いる ひとでした。','It was the person who lives next door.'],['眼鏡をかけて、セーターを着ている親切な人です。','めがねを かけて、セーターを きて いる しんせつな ひとです。','A kind person wearing glasses and a sweater.'],['私は朝ご飯を食べる時間がありませんから、駅に近いアパートがいいです。','わたしは あさごはんを たべる じかんが ありませんから、えきに ちかい アパートが いいです。','I have no time to eat breakfast, so an apartment near the station suits me.']],q:[['How far is the apartment from the station?','Five minutes on foot','Ten minutes by bus','Five minutes by bike'],['What can go in the closet?','Futons','Shoes','A desk'],['Who did the writer meet?','The person who lives next door','A teacher','Yamada']]},
pq:[['これは わたしが＿＿ しゃしんです。','とった',['とった','とって','とりましょう'],'This is a photo I took.'],['めがねを かけて いる＿＿は だれですか。','ひと',['ひと','もの','ところ'],'Who is the person wearing glasses?'],['あさごはんを たべる＿＿が ありません。','じかん',['じかん','もの','ところ'],'I have no time to eat breakfast.'],['ハルさん＿＿ つくった りょうりは おいしいです。','が',['が','を','で'],'The food Haru made is delicious.'],['ぼうしを＿＿ いる ひとは だれですか。','かぶって',['かぶって','きて','はいて'],'Who is the person wearing a hat?']]},
23:{v:`ききます|聞きます|ask (the teacher)
まわします|回します|turn
ひきます|引きます|pull
かえます|変えます|change
さわります|触ります|touch
でます|出ます|come out (change)
あるきます|歩きます|walk
わたります|渡ります|cross (a bridge, road)
まがります|曲がります|turn (right, left)
さびしい|寂しい|lonely
おゆ|お湯|hot water
おと|音|sound
サイズ||size
こしょう|故障|breakdown
みち|道|road, way
こうさてん|交差点|crossroads
かど|角|corner
はし|橋|bridge
ちゅうしゃじょう|駐車場|car park
たてもの|建物|building
～め|～目|the ~th (order)
なんかいも|何回も|many times`,
g:[{p:'～ とき、～',m:'"When ~." Before とき: a verb in the dictionary, ない or た form, an い-adjective, な-adjective + な, or noun + の.',ex:[['図書館で本を借りるとき、カードが要ります。','としょかんで ほんを かりる とき、カードが いります。','When you borrow books at the library, you need a card.'],['暇なとき、マンガを読みます。','ひまな とき、マンガを よみます。','When I\'m free, I read manga.'],['子どものとき、よく川で遊びました。','こどもの とき、よく かわで あそびました。','When I was a child, I often played in the river.']]},
{p:'V（辞書形）とき vs V（た形）とき',m:'With the dictionary form, the main action happens before or during it. With the た form, it happens after.',ex:[['国へ帰るとき、かばんを買いました。','くにへ かえる とき、かばんを かいました。','When I was going home (before leaving), I bought a bag.'],['国へ帰ったとき、かばんを買いました。','くにへ かえった とき、かばんを かいました。','When I went home (after I got there), I bought a bag.']]},
{p:'V（辞書形）と、～',m:'"If / whenever you do ~, ~ (always) happens." Used for machines, directions and natural results. It can\'t end with a request or a wish.',ex:[['このボタンを押すと、お湯が出ます。','この ボタンを おすと、おゆが でます。','If you press this button, hot water comes out.'],['右へ曲がると、駐車場があります。','みぎへ まがると、ちゅうしゃじょうが あります。','If you turn right, there is a car park.']]},
{p:'N（place）を V（motion）',m:'を marks the place you move through or across: cross a bridge, turn at a corner, walk along a road.',ex:[['橋を渡ります。','はしを わたります。','I cross the bridge.'],['次の角を左へ曲がってください。','つぎの かどを ひだりへ まがって ください。','Please turn left at the next corner.']]}],
st:{t:'図書館への 道',e:'The way to the library',s:[['ハル：すみません、図書館はどこですか。','ハル：すみません、としょかんは どこですか。','Haru: Excuse me, where is the library?'],['女の人：この道をまっすぐ歩いてください。','おんなの ひと：この みちを まっすぐ あるいて ください。','Woman: Walk straight along this road.'],['女の人：二つ目の交差点を右へ曲がると、橋があります。','おんなの ひと：ふたつめの こうさてんを みぎへ まがると、はしが あります。','Woman: Turn right at the second crossroads and there\'s a bridge.'],['女の人：橋を渡ると、左に大きい建物があります。それが図書館です。','おんなの ひと：はしを わたると、ひだりに おおきい たてものが あります。それが としょかんです。','Woman: Cross the bridge and there\'s a big building on the left. That\'s the library.'],['ハル：どうもありがとうございました。','ハル：どうも ありがとう ございました。','Haru: Thank you very much.'],['図書館で本を借りるとき、カードが要ります。','としょかんで ほんを かりる とき、カードが いります。','You need a card when you borrow books at the library.'],['カードを作ったとき、写真を撮りました。','カードを つくった とき、しゃしんを とりました。','When I made my card, they took my photo.'],['図書館のパソコンは、このボタンを押すと、動きます。','としょかんの パソコンは、この ボタンを おすと、うごきます。','The library computers start when you press this button.'],['国にいたとき、私はあまり本を読みませんでした。','くにに いた とき、わたしは あまり ほんを よみませんでした。','When I was in my country, I didn\'t read many books.'],['日本の図書館は静かで、本がたくさんあります。一人のときも寂しくないです。','にほんの としょかんは しずかで、ほんが たくさん あります。ひとりの ときも さびしくないです。','Japanese libraries are quiet and have lots of books. I don\'t feel lonely even when I\'m alone.']],q:[['Where should Haru turn right?','At the second crossroads','At the first crossroads','At the bridge'],['What do you need to borrow books?','A card','Cash','A passport'],['Where is the library?','On the left after the bridge','Next to the station','Behind the park']]},
pq:[['くにへ かえる＿＿、おみやげを かいます。','とき',['とき','と','まえ'],'When I go back to my country, I buy souvenirs.'],['この ボタンを おす＿＿、おつりが でます。','と',['と','とき','から'],'If you press this button, the change comes out.'],['はし＿＿ わたります。','を',['を','に','で'],'I cross the bridge.'],['ひま＿＿ とき、なにを しますか。','な',['な','の','だ'],'What do you do when you\'re free?'],['こども＿＿ とき、よく あそびました。','の',['の','な','が'],'When I was a child, I often played.']]},
24:{v:`くれます||give (to me)
なおします|直します|fix, repair
つれて いきます|連れて 行きます|take (a person)
つれて きます|連れて 来ます|bring (a person)
おくります|送ります|take (someone home), see off
しょうかいします|紹介します|introduce
あんないします|案内します|show around, guide
せつめいします|説明します|explain
おじいさん||grandfather, old man
おばあさん||grandmother, old woman
じゅんび|準備|preparation
ひっこし|引っ越し|moving house
おかし|お菓子|sweets, snacks
ホームステイ||homestay
ぜんぶ|全部|all
じぶんで|自分で|by oneself
ほかに||besides, anything else
べんとう|弁当|boxed lunch
ははの ひ|母の 日|Mother\'s Day`,
g:[{p:'N1 は（私に）N2 を くれます',m:'"Someone gives me N2." Use くれます when the receiver is me or my family. Use あげます when I give to someone else.',ex:[['ユキさんは私にお菓子をくれました。','ユキさんは わたしに おかしを くれました。','Yuki gave me some sweets.'],['母は妹に時計をくれました。','ははは いもうとに とけいを くれました。','My mother gave my little sister a watch.']]},
{p:'V て あげます',m:'"Do ~ for someone." Careful: saying this to someone\'s face can sound pushy, so to offer help use V ましょうか.',ex:[['私は友達に日本語を教えてあげました。','わたしは ともだちに にほんごを おしえて あげました。','I taught my friend Japanese.'],['おばあさんの荷物を持ってあげました。','おばあさんの にもつを もって あげました。','I carried an old woman\'s bag for her.']]},
{p:'V て もらいます',m:'"Have someone do ~ for me." The person who did it takes に. It shows thanks.',ex:[['私は山田さんに駅まで送ってもらいました。','わたしは やまださんに えきまで おくって もらいました。','Yamada took me to the station.'],['友達に引っ越しを手伝ってもらいました。','ともだちに ひっこしを てつだって もらいました。','My friends helped me move.']]},
{p:'N は V て くれます',m:'"Someone does ~ for me." The doer is the subject. Like もらいます, it shows you are grateful.',ex:[['山田さんが傘を貸してくれました。','やまださんが かさを かして くれました。','Yamada lent me an umbrella.'],['母が弁当を作ってくれました。','はは が べんとうを つくって くれました。','My mother made me a boxed lunch.']]}],
st:{t:'ユキさんの 引っ越し',e:'Yuki moves house',s:[['日曜日は、ユキさんの引っ越しでした。','にちようびは、ユキさんの ひっこしでした。','On Sunday, Yuki moved house.'],['私は引っ越しの準備を手伝ってあげました。','わたしは ひっこしの じゅんびを てつだって あげました。','I helped Yuki get ready for the move.'],['山田さんは車を運転して、荷物を新しいアパートへ持って行ってくれました。','やまださんは くるまを うんてん して、にもつを あたらしい アパートへ もって いって くれました。','Yamada drove and took the things to the new apartment for us.'],['ユキさんのおばあさんもアパートへ来て、お弁当を作ってくれました。','ユキさんの おばあさんも アパートへ きて、おべんとうを つくって くれました。','Yuki\'s grandmother came to the apartment too and made us boxed lunches.'],['お弁当はとてもおいしかったです。','おべんとうは とても おいしかったです。','The lunches were really good.'],['ユキさんのテレビが故障していましたから、山田さんが直してあげました。','ユキさんの テレビが こしょう して いましたから、やまださんが なおして あげました。','Yuki\'s TV was broken, so Yamada fixed it.'],['晩、ユキさんは私たちにお菓子をくれました。','ばん、ユキさんは わたしたちに おかしを くれました。','In the evening, Yuki gave us some sweets.'],['ユキさんは「町を案内しますから、また来てください」と言いました。','ユキさんは「まちを あんない しますから、また きて ください」と いいました。','Yuki said, "I\'ll show you around the town, so please come again."'],['私は山田さんに駅まで送ってもらいました。','わたしは やまださんに えきまで おくって もらいました。','Yamada took me to the station.'],['とても楽しい日曜日でした。','とても たのしい にちようびでした。','It was a really fun Sunday.']],q:[['What did Yuki\'s grandmother do?','Made boxed lunches','Drove the car','Fixed the TV'],['Who fixed the TV?','Yamada','Haru','Yuki'],['How did the writer get to the station?','Yamada took them','By bus','On foot']]},
pq:[['ユキさんは わたしに おかしを＿＿。','くれました',['くれました','あげました','もらいました'],'Yuki gave me some sweets.'],['わたしは ともだちに にほんごを おしえて＿＿。','あげました',['あげました','くれました','ください'],'I taught my friend Japanese.'],['わたしは やまださんに えきまで おくって＿＿。','もらいました',['もらいました','くれました','ください'],'Yamada took me to the station.'],['やまださんが かさを かして＿＿。','くれました',['くれました','もらいました','ください'],'Yamada lent me an umbrella.'],['はは＿＿ ひに、はなを あげました。','の',['の','が','を'],'I gave flowers on Mother\'s Day.']]},
25:{v:`かんがえます|考えます|think, consider
つきます|着きます|arrive
としを とります|年を 取ります|grow old
たります|足ります|be enough
いなか|田舎|countryside, hometown
たいしかん|大使館|embassy
グループ||group
チャンス||chance
おく|億|hundred million
もし［～たら］||if
いくら［～ても］||however much
てんきん|転勤|transfer (at work)
こと||thing, matter
いっぱい のみましょう|一杯 飲みましょう|Let\'s have a drink
おせわに なりました|お世話に なりました|Thank you for all your help
がんばります|頑張ります|do one\'s best
どうぞ おげんきで|どうぞ お元気で|Take care (goodbye)`,
g:[{p:'普通形（past）ら、～',m:'"If ~." Make it from the plain past: 行ったら, 高かったら, 暇だったら, 雨だったら. The main part can be a wish, a request or a plan.',ex:[['お金があったら、旅行したいです。','おかねが あったら、りょこう したいです。','If I had money, I\'d like to travel.'],['雨だったら、行きません。','あめだったら、いきません。','If it rains, I won\'t go.']]},
{p:'V たら、～ (when, after)',m:'With something that will surely happen, たら means "when / after ~".',ex:[['駅に着いたら、電話してください。','えきに ついたら、でんわ して ください。','Please phone me when you arrive at the station.'],['十時になったら、出かけましょう。','じゅうじに なったら、でかけましょう。','Let\'s go out when it gets to ten o\'clock.']]},
{p:'V て／い-adj くて／な-adj・N で も、～',m:'"Even if ~." The result is not what you would expect.',ex:[['雨が降っても、行きます。','あめが ふっても、いきます。','I\'ll go even if it rains.'],['安くても、買いません。','やすくても、かいません。','I won\'t buy it even if it\'s cheap.'],['日曜日でも、働きます。','にちようびでも、はたらきます。','I work even on Sundays.']]},
{p:'もし ～たら／いくら ～ても',m:'もし makes it clear that たら is "if". いくら with ても means "however much ~".',ex:[['もし1億円あったら、何をしますか。','もし いちおくえん あったら、なにを しますか。','If you had 100 million yen, what would you do?'],['いくら考えても、わかりません。','いくら かんがえても、わかりません。','However much I think about it, I don\'t understand.']]}],
st:{t:'お元気で',e:'Take care',s:[['来月、山田さんは田舎の会社へ転勤します。','らいげつ、やまださんは いなかの かいしゃへ てんきん します。','Next month Yamada is being transferred to an office in the countryside.'],['きのう、みんなで山田さんのパーティーをしました。','きのう、みんなで やまださんの パーティーを しました。','Yesterday we all had a party for Yamada.'],['山田さん：いろいろお世話になりました。','やまださん：いろいろ おせわに なりました。','Yamada: Thank you for all your help.'],['ハル：山田さんがいなくなったら、寂しくなります。','ハル：やまださんが いなく なったら、さびしく なります。','Haru: When you\'re gone, I\'ll be lonely.'],['山田さん：時間があったら、田舎へ遊びに来てください。','やまださん：じかんが あったら、いなかへ あそびに きて ください。','Yamada: If you have time, please come and visit me in the countryside.'],['山田さん：駅に着いたら、電話してください。車で迎えに行きます。','やまださん：えきに ついたら、でんわ して ください。くるまで むかえに いきます。','Yamada: Phone me when you arrive at the station. I\'ll come and pick you up by car.'],['ハル：はい。もしチャンスがあったら、ぜひ行きます。','ハル：はい。もし チャンスが あったら、ぜひ いきます。','Haru: Yes. If I get the chance, I\'ll definitely go.'],['山田さん：田舎は遠いですよ。','やまださん：いなかは とおいですよ。','Yamada: The countryside is far, you know.'],['ハル：いくら遠くても、大丈夫です。','ハル：いくら とおくても、だいじょうぶです。','Haru: However far it is, that\'s fine.'],['山田さん：ありがとう。ハルさんも勉強を頑張ってください。どうぞお元気で。','やまださん：ありがとう。ハルさんも べんきょうを がんばって ください。どうぞ おげんきで。','Yamada: Thank you. Good luck with your studies, Haru. Take care.']],q:[['Why is Yamada leaving?','A work transfer','To study abroad','To get married'],['What should Haru do on arriving at the station?','Phone Yamada','Take a taxi','Walk to the house'],['What does Haru say about the distance?','However far, it\'s fine','It\'s too far','Haru will fly there']]},
pq:[['おかねが あっ＿＿、りょこうします。','たら',['たら','ても','て'],'If I have money, I\'ll travel.'],['あめが ふっ＿＿、いきます。','ても',['ても','たら','て'],'I\'ll go even if it rains.'],['いくら かんがえ＿＿、わかりません。','ても',['ても','たら','て'],'However much I think about it, I don\'t understand.'],['＿＿ 1おくえん あったら、なにを しますか。','もし',['もし','いくら','どうして'],'If you had 100 million yen, what would you do?'],['えきに＿＿、でんわ して ください。','ついたら',['ついたら','ついても','つくと'],'Please phone when you arrive at the station.']]},
26:{v:`みます|診ます|examine (a patient)
さがします|探します|look for
おくれます|遅れます|be late
まにあいます|間に合います|be in time
やります||do (casual)
ひろいます|拾います|pick up
れんらくします|連絡します|contact
きぶんが いい|気分が いい|feel well
きぶんが わるい|気分が 悪い|feel unwell
うんどうかい|運動会|sports day
ぼんおどり|盆踊り|Bon festival dance
フリーマーケット||flea market
ばしょ|場所|place
ボランティア||volunteer
さいふ|財布|wallet
ごみ||rubbish
へいじつ|平日|weekday
～べん|～弁|~ dialect
こんど|今度|next time
ずいぶん||quite, very
ちょくせつ|直接|directly
いつでも||any time
どこでも||anywhere
だれでも||anyone
なんでも|何でも|anything
こんな～||this kind of ~
そんな～||that kind of ~
あんな～||that kind of ~ (over there)
もえる ごみ|燃える ごみ|burnable rubbish
おきば|置き場|place to put things
よこ|横|side, beside
びん||bottle
かん|缶|can
だしかた|出し方|way of putting out`,
g:[{p:'普通形 ん です',m:'Explains a reason or asks for one. It sounds more involved than plain です／ます. な-adjectives and nouns use な: 暇なんです. Don\'t overuse it.',ex:[['どうしたんですか。…頭が痛いんです。','どう したんですか。…あたまが いたいんです。','What\'s the matter? I have a headache.'],['いい靴ですね。どこで買ったんですか。','いい くつですね。どこで かったんですか。','Nice shoes. Where did you buy them?'],['あしたは用事があるんです。','あしたは ようじが あるんです。','I have something to do tomorrow, you see.']]},
{p:'～ん です が、V て いただけませんか',m:'んですが sets up the situation, then ていただけませんか makes a very polite request.',ex:[['日本語で手紙を書いたんですが、見ていただけませんか。','にほんごで てがみを かいたんですが、みて いただけませんか。','I wrote a letter in Japanese. Could you look at it for me?'],['道がわからないんですが、教えていただけませんか。','みちが わからないんですが、おしえて いただけませんか。','I don\'t know the way. Could you tell me?']]},
{p:'～ん です が、疑問詞 V たら いいですか',m:'Asks for advice: "What / where / how should I ~?"',ex:[['ごみを出したいんですが、どこに出したらいいですか。','ごみを だしたいんですが、どこに だしたら いいですか。','I want to put out my rubbish. Where should I put it?'],['財布をなくしたんですが、どうしたらいいですか。','さいふを なくしたんですが、どう したら いいですか。','I lost my wallet. What should I do?']]}],
st:{t:'ごみの 出し方',e:'How to put out rubbish',s:[['ハル：すみません。ごみを出したいんですが、どこに出したらいいですか。','ハル：すみません。ごみを だしたいんですが、どこに だしたら いいですか。','Haru: Excuse me. I want to put out my rubbish. Where should I put it?'],['隣の人：アパートの横にごみ置き場がありますよ。','となりの ひと：アパートの よこに ごみおきばが ありますよ。','Neighbour: There\'s a rubbish area beside the apartment.'],['ハル：燃えるごみはいつ出したらいいですか。','ハル：もえる ごみは いつ だしたら いいですか。','Haru: When should I put out burnable rubbish?'],['隣の人：月曜日と木曜日です。朝八時までに出してください。','となりの ひと：げつようびと もくようびです。あさ はちじまでに だして ください。','Neighbour: On Mondays and Thursdays. Put it out by eight in the morning.'],['ハル：びんや缶はどうしたらいいですか。','ハル：びんや かんは どう したら いいですか。','Haru: What should I do with bottles and cans?'],['隣の人：びんと缶は土曜日です。','となりの ひと：びんと かんは どようびです。','Neighbour: Bottles and cans go out on Saturdays.'],['ハル：ごみの出し方がよくわからないんです。この紙を説明していただけませんか。','ハル：ごみの だしかたが よく わからないんです。この かみを せつめい して いただけませんか。','Haru: I don\'t really understand how to put out rubbish. Could you explain this paper to me?'],['隣の人：いいですよ。いつでも聞いてください。','となりの ひと：いいですよ。いつでも きいて ください。','Neighbour: Sure. Ask me any time.'],['隣の人はとても親切です。','となりの ひとは とても しんせつです。','My neighbour is very kind.']],q:[['Where is the rubbish area?','Beside the apartment','In front of the station','Behind the park'],['When does burnable rubbish go out?','Monday and Thursday','Saturday','Every day'],['By what time must it be out?','8 a.m.','10 a.m.','8 p.m.']]},
pq:[['どう した＿＿ですか。','ん',['ん','こと','もの'],'What\'s the matter?'],['にほんごで てがみを かいたんですが、みて＿＿。','いただけませんか',['いただけませんか','もらいませんか','ありませんか'],'I wrote a letter in Japanese. Could you look at it?'],['ごみは どこに だし＿＿ いいですか。','たら',['たら','ても','て'],'Where should I put out the rubbish?'],['いい とけいですね。どこで かった＿＿か。','んです',['んです','ます','でした'],'Nice watch. Where did you buy it?'],['ずいぶん おくれましたね。…でんしゃが こなかった＿＿。','んです',['んです','でした','ましょう'],'You\'re very late. The train didn\'t come, you see.']]},
27:{v:`かいます|飼います|keep (a pet)
はしります|走ります|run
みえます|見えます|can be seen
きこえます|聞こえます|can be heard
できます||be built, be made
ひらきます|開きます|open, hold (a class)
しんぱい［な］|心配［な］|worried
ペット||pet
とり|鳥|bird
こえ|声|voice
なみ|波|wave
はなび|花火|fireworks
けしき|景色|scenery, view
ひるま|昼間|daytime
むかし|昔|the old days
どうぐ|道具|tool
マンション||block of flats
だいどころ|台所|kitchen
～きょうしつ|～教室|~ class
～しか||only (with a negative)
ほかの||other
はっきり||clearly
ほとんど||almost all
いつか||someday
いえ|家|house
すばらしい||wonderful`,
g:[{p:'可能形 (can-form)',m:'Group I: change the い-sound before ます to え (かきます → かけます). Group II: drop ます, add られます (たべられます). きます → こられます, します → できます. The new verb works like a Group II verb.',ex:[['私は漢字が少し書けます。','わたしは かんじが すこし かけます。','I can write a few kanji.'],['あした、来られますか。','あした、こられますか。','Can you come tomorrow?']]},
{p:'N が 可能形',m:'The thing you can do usually takes が, not を.',ex:[['ハルさんは日本語が話せます。','ハルさんは にほんごが はなせます。','Haru can speak Japanese.'],['このマンションではペットが飼えません。','この マンションでは ペットが かえません。','You can\'t keep pets in this block of flats.']]},
{p:'見えます／聞こえます',m:'Things come into view or into earshot by themselves. 見られます and 聞けます mean you have the chance to see or hear something.',ex:[['部屋から海が見えます。','へやから うみが みえます。','You can see the sea from the room.'],['鳥の声が聞こえます。','とりの こえが きこえます。','I can hear birds singing.'],['駅の前で花火が見られます。','えきの まえで はなびが みられます。','You can watch fireworks in front of the station.']]},
{p:'できます (be built, be ready)',m:'Also means something is built, opened or finished.',ex:[['駅の前に大きいスーパーができました。','えきの まえに おおきい スーパーが できました。','A big supermarket has been built in front of the station.']]},
{p:'N しか V（ない）',m:'"Only ~." It always goes with a negative verb and stresses how little there is. だけ also means only, but with a positive verb.',ex:[['お金が百円しかありません。','おかねが ひゃくえんしか ありません。','I only have 100 yen.'],['ひらがなしか書けません。','ひらがなしか かけません。','I can only write hiragana.']]}],
st:{t:'窓から 見える 海',e:'The sea from my window',s:[['私のアパートの窓から、海が見えます。','わたしの アパートの まどから、うみが みえます。','I can see the sea from the window of my apartment.'],['夜は波の音が聞こえます。','よるは なみの おとが きこえます。','At night I can hear the sound of the waves.'],['日本へ来たとき、私はひらがなしか書けませんでした。','にほんへ きた とき、わたしは ひらがなしか かけませんでした。','When I came to Japan, I could only write hiragana.'],['今は漢字も少し書けます。','いまは かんじも すこし かけます。','Now I can write a few kanji too.'],['日本語で電話もかけられます。','にほんごで でんわも かけられます。','I can also make phone calls in Japanese.'],['でも、まだ速く話せません。','でも、まだ はやく はなせません。','But I still can\'t speak fast.'],['アパートではペットが飼えません。','アパートでは ペットが かえません。','You can\'t keep pets in the apartment.'],['私は犬が好きですから、いつか犬が飼える家に住みたいです。','わたしは いぬが すきですから、いつか いぬが かえる いえに すみたいです。','I like dogs, so someday I want to live in a house where I can keep one.'],['駅の前に新しいスーパーができました。','えきの まえに あたらしい スーパーが できました。','A new supermarket has opened in front of the station.'],['夜十一時まで買い物ができますから、とても便利です。','よる じゅういちじまで かいものが できますから、とても べんりです。','You can shop there until 11 at night, so it\'s very convenient.']],q:[['What can be seen from the window?','The sea','Mount Fuji','A park'],['What could Haru write on arriving in Japan?','Only hiragana','Kanji','Nothing'],['Why can\'t Haru keep a dog now?','The apartment doesn\'t allow pets','There is no time','Haru doesn\'t like dogs']]},
pq:[['わたしは にほんごが＿＿。','はなせます',['はなせます','はなします','はなされます'],'I can speak Japanese.'],['この へやから やまが＿＿。','みえます',['みえます','みせます','みます'],'You can see the mountains from this room.'],['となりの へやから ピアノの おとが＿＿。','きこえます',['きこえます','ききます','きけます'],'I can hear a piano from the next room.'],['おかねが 100えん＿＿ ありません。','しか',['しか','だけ','も'],'I only have 100 yen.'],['たべます →（可能形）＿＿','たべられます',['たべられます','たべさせます','たべます'],'can eat']]},
28:{v:`うれます|売れます|sell well
おどります|踊ります|dance
かみます||chew
えらびます|選びます|choose
かよいます|通います|go to and from, attend
メモします||take notes
まじめ［な］||serious, hard-working
ねっしん［な］|熱心［な］|keen, eager
えらい|偉い|great, admirable
ちょうど いい||just right
しゅうかん|習慣|custom, habit
けいけん|経験|experience
ちから|力|strength, power
にんき|人気|popularity
かたち|形|shape
いろ|色|colour
あじ|味|taste
ガム||chewing gum
しなもの|品物|goods
ねだん|値段|price
きゅうりょう|給料|salary
ボーナス||bonus
ばんぐみ|番組|programme
ドラマ||drama
かしゅ|歌手|singer
しょうせつ|小説|novel
しょうせつか|小説家|novelist
むすこ|息子|(my) son
むすめ|娘|(my) daughter
しょうらい|将来|future
しばらく||for a while
たいてい||usually
それに||besides
それで||so, that\'s why`,
g:[{p:'V1（ます-stem）ながら V2',m:'"Do V2 while doing V1." The main action is V2, at the end.',ex:[['音楽を聞きながら、勉強します。','おんがくを ききながら、べんきょう します。','I study while listening to music.'],['働きながら、日本語学校に通っています。','はたらきながら、にほんご がっこうに かよって います。','I go to a Japanese school while working.']]},
{p:'V て います (habit)',m:'Something you do regularly over a period of time.',ex:[['毎朝、ジョギングをしています。','まいあさ、ジョギングを して います。','I go jogging every morning.'],['子どものとき、毎晩八時に寝ていました。','こどもの とき、まいばん はちじに ねて いました。','When I was a child, I went to bed at eight every night.']]},
{p:'普通形 し、普通形 し、～',m:'Gives two or more reasons, or lists good or bad points. It hints there could be more.',ex:[['この店は安いし、おいしいし、よく来ます。','この みせは やすいし、おいしいし、よく きます。','This place is cheap and tasty, so I come often.'],['あしたは雨だし、用事もあるし、出かけません。','あしたは あめだし、ようじも あるし、でかけません。','It\'ll rain tomorrow and I have things to do, so I won\'t go out.']]},
{p:'それに／それで',m:'それに adds another point: "besides". それで gives the result: "so, that\'s why".',ex:[['この部屋は広いです。それに、駅に近いです。','この へやは ひろいです。それに、えきに ちかいです。','This room is spacious. Besides, it\'s near the station.'],['雨が降りました。それで、試合はありませんでした。','あめが ふりました。それで、しあいは ありませんでした。','It rained. That\'s why there was no match.']]}],
st:{t:'アルバイトと 夢',e:'Part-time work and a dream',s:[['私は毎朝、駅の近くの喫茶店でアルバイトをしています。','わたしは まいあさ、えきの ちかくの きっさてんで アルバイトを して います。','Every morning I work part-time at a coffee shop near the station.'],['喫茶店のコーヒーは値段が安いし、味もいいし、人気があります。','きっさてんの コーヒーは ねだんが やすいし、あじも いいし、にんきが あります。','The coffee there is cheap and tastes good, so it\'s popular.'],['給料はあまり高くないですが、いろいろな経験ができます。','きゅうりょうは あまり たかくないですが、いろいろな けいけんが できます。','The pay isn\'t very high, but I get all kinds of experience.'],['夜は日本語の学校に通っています。','よるは にほんごの がっこうに かよって います。','In the evenings I go to a Japanese school.'],['私はいつも音楽を聞きながら、宿題をします。','わたしは いつも おんがくを ききながら、しゅくだいを します。','I always do my homework while listening to music.'],['きのう、ユキさんが「日曜日、いっしょに踊りに行かない？」と言いました。','きのう、ユキさんが「にちようび、いっしょに おどりに いかない？」と いいました。','Yesterday Yuki said, "Want to go dancing with me on Sunday?"'],['でも、日曜日はアルバイトがあるし、宿題もたくさんあるし、行けません。','でも、にちようびは アルバイトが あるし、しゅくだいも たくさん あるし、いけません。','But on Sunday I have work and lots of homework, so I can\'t go.'],['それで、ユキさんに「残念だけど、また今度ね」と言いました。','それで、ユキさんに「ざんねんだけど、また こんどね」と いいました。','So I told Yuki, "Shame, but maybe next time."'],['将来、私は小説家になりたいです。','しょうらい、わたしは しょうせつかに なりたいです。','In the future I want to be a novelist.'],['ですから、毎晩、寝る前に日本の小説を読んでいます。','ですから、まいばん、ねる まえに にほんの しょうせつを よんで います。','So every night I read Japanese novels before bed.']],q:[['Where does the writer work part-time?','A coffee shop near the station','A supermarket','A school'],['What does the writer do while doing homework?','Listens to music','Watches TV','Eats'],['Why can\'t the writer go dancing on Sunday?','Work and lots of homework','The writer is ill','The writer doesn\'t like dancing']]},
pq:[['おんがくを きき＿＿、べんきょうします。','ながら',['ながら','て','たり'],'I study while listening to music.'],['まいあさ、ジョギングを して＿＿。','います',['います','あります','おきます'],'I go jogging every morning.'],['この みせは やすい＿＿、おいしいし、よく きます。','し',['し','て','から'],'This place is cheap and tasty, so I come often.'],['あの レストランは しずかだ＿＿、きれいだし、いいですね。','し',['し','で','が'],'That restaurant is quiet and pretty. It\'s nice.'],['じかんが ありません。＿＿、おかねも ありません。','それに',['それに','それで','でも'],'I have no time. Besides, I have no money.']]},
29:{v:`あきます|開きます|open (by itself)
しまります|閉まります|close (by itself)
つきます||come on (a light)
きえます|消えます|go off (a light)
こわれます|壊れます|break
われます|割れます|break, crack (glass)
おれます|折れます|snap (a branch)
やぶれます|破れます|tear (paper, cloth)
よごれます|汚れます|get dirty
はずれます|外れます|come off
とまります|止まります|stop
まちがえます|間違えます|make a mistake
おとします|落とします|drop, lose
かかります||be locked
かたづけます|片づけます|tidy up
おさら|お皿|plate
コップ||glass, cup
ガラス||glass (material)
ふくろ|袋|bag
しょるい|書類|documents
えだ|枝|branch
えきいん|駅員|station staff
こうばん|交番|police box
へんじ|返事|reply
わすれもの|忘れ物|thing left behind
ポケット||pocket
あみだな|網棚|luggage rack
たしか|確か|if I remember right
ああ、よかった||Oh, thank goodness`,
g:[{p:'自動詞 と 他動詞',m:'Many verbs come in pairs. With 他動詞 (transitive) someone does it: ドアを開けます. With 自動詞 (intransitive) it happens: ドアが開きます.',ex:[['窓を閉めます。','まどを しめます。','I close the window.'],['窓が閉まります。','まどが しまります。','The window closes.']]},
{p:'N が 自動詞 て います (state)',m:'Shows the state something is in now, as the result of a change: open, broken, switched on.',ex:[['窓が開いています。','まどが あいて います。','The window is open.'],['このいすは壊れています。','この いすは こわれて います。','This chair is broken.'],['電気がついています。','でんきが ついて います。','The light is on.']]},
{p:'V て しまいました (finished)',m:'Stresses that something is completely done.',ex:[['宿題は全部やってしまいました。','しゅくだいは ぜんぶ やって しまいました。','I\'ve finished all my homework.']]},
{p:'V て しまいました (regret)',m:'Also shows you are sorry or upset that it happened.',ex:[['電車に傘を忘れてしまいました。','でんしゃに かさを わすれて しまいました。','I left my umbrella on the train (oh no).'],['お皿を割ってしまいました。','おさらを わって しまいました。','I broke a plate (sorry).']]}],
st:{t:'忘れ物',e:'Left behind',s:[['けさ、電車に傘を忘れてしまいました。','けさ、でんしゃに かさを わすれて しまいました。','This morning I left my umbrella on the train.'],['私は駅員に聞きました。','わたしは えきいんに ききました。','I asked a member of station staff.'],['駅員：どんな傘ですか。','えきいん：どんな かさですか。','Staff: What kind of umbrella is it?'],['ハル：青くて、長い傘です。少し破れています。','ハル：あおくて、ながい かさです。すこし やぶれて います。','Haru: A long blue umbrella. It\'s a little torn.'],['駅員：どの電車ですか。','えきいん：どの でんしゃですか。','Staff: Which train was it?'],['ハル：九時ごろの急行です。たしか、網棚の上に置きました。','ハル：くじごろの きゅうこうです。たしか、あみだなの うえに おきました。','Haru: The express at about nine. I think I put it on the luggage rack.'],['駅員：ちょっと待ってください。…ああ、ありました。この傘ですか。','えきいん：ちょっと まって ください。…ああ、ありました。この かさですか。','Staff: Just a moment. Ah, here it is. Is this the one?'],['ハル：はい、それです。ああ、よかった。','ハル：はい、それです。ああ、よかった。','Haru: Yes, that\'s it. Oh, thank goodness.'],['うちへ帰ったとき、ドアのかぎがかかっていませんでした。','うちへ かえった とき、ドアの かぎが かかって いませんでした。','When I got home, the door wasn\'t locked.'],['部屋の電気もついていました。私はよく忘れてしまいます。','へやの でんきも ついて いました。わたしは よく わすれて しまいます。','The light in my room was on too. I forget things a lot.']],q:[['What did Haru leave on the train?','An umbrella','A wallet','A bag'],['Where did Haru put it?','On the luggage rack','On the seat','On the floor'],['What was wrong at home?','The door wasn\'t locked','The window was broken','The TV was on']]},
pq:[['まどが あいて＿＿。','います',['います','あります','おきます'],'The window is open.'],['ドア＿＿ しまりました。','が',['が','を','に'],'The door closed.'],['しゅくだいを ぜんぶ やって＿＿。','しまいました',['しまいました','います','ください'],'I\'ve finished all my homework.'],['さいふを なくして＿＿。','しまいました',['しまいました','ありました','あげました'],'I lost my wallet (oh no).'],['この いすは こわれて＿＿。','います',['います','あります','しまいます'],'This chair is broken.']]},
30:{v:`はります|貼ります|stick, put up
かけます|掛けます|hang
かざります|飾ります|decorate
ならべます|並べます|line up
うえます|植えます|plant
もどします|戻します|put back
まとめます||put together
しまいます||put away
きめます|決めます|decide
しらせます|知らせます|let someone know
そうだんします|相談します|consult
よしゅうします|予習します|prepare for a lesson
ふくしゅうします|復習します|review a lesson
そのままに します||leave as it is
じゅぎょう|授業|class, lesson
よてい|予定|plan
おしらせ|お知らせ|notice
カレンダー||calendar
ポスター||poster
にんぎょう|人形|doll
かびん|花瓶|vase
かがみ|鏡|mirror
げんかん|玄関|entrance hall
かべ|壁|wall
いけ|池|pond
もとの ところ|元の 所|where it was before
まわり|周り|around
まんなか|真ん中|middle
すみ|隅|corner (inside)
まだ||still
ひじょうぶくろ|非常袋|emergency bag
かいちゅうでんとう|懐中電灯|torch, flashlight
～とか、～とか||~, ~ and so on
まるい|丸い|round
ゆめを みます|夢を 見ます|have a dream
うれしい||glad, happy`,
g:[{p:'N が 他動詞 て あります',m:'Shows a state that someone set up on purpose: "~ has been done (and is still that way)". Compare N が 自動詞 て います, which just describes the state.',ex:[['壁に地図が貼ってあります。','かべに ちずが はって あります。','A map has been put up on the wall.'],['机の上にメモが置いてあります。','つくえの うえに メモが おいて あります。','A note has been left on the desk.']]},
{p:'N は 他動詞 て あります',m:'With は, the thing becomes the topic: you are saying what has been done to it.',ex:[['ビールは冷蔵庫に入れてあります。','ビールは れいぞうこに いれて あります。','The beer has been put in the fridge.']]},
{p:'V て おきます (in advance)',m:'Do something now to be ready for later.',ex:[['旅行の前に、ホテルを予約しておきます。','りょこうの まえに、ホテルを よやく して おきます。','I book the hotel before the trip.'],['授業の前に、予習しておきます。','じゅぎょうの まえに、よしゅう して おきます。','I prepare before class.']]},
{p:'V て おきます (put back, leave)',m:'Also means putting something back in order, or leaving it as it is for later.',ex:[['使ったら、元の所に戻しておいてください。','つかったら、もとの ところに もどして おいて ください。','After using it, please put it back where it was.'],['あとで使いますから、そのままにしておいてください。','あとで つかいますから、そのままに して おいて ください。','I\'ll use it later, so please leave it as it is.']]},
{p:'まだ V て います',m:'"Still ~": the action or state is still going on.',ex:[['まだ雨が降っています。','まだ あめが ふって います。','It\'s still raining.']]}],
st:{t:'非常袋',e:'The emergency bag',s:[['私の部屋の玄関に、非常袋が置いてあります。','わたしの へやの げんかんに、ひじょうぶくろが おいて あります。','There\'s an emergency bag ready in my entrance hall.'],['非常袋の中には、水とか懐中電灯とかが入れてあります。','ひじょうぶくろの なかには、みずとか かいちゅうでんとうとかが いれて あります。','Inside it I\'ve put water, a torch and so on.'],['壁には地図が貼ってあります。','かべには ちずが はって あります。','A map is up on the wall.'],['カレンダーには、ごみを出す日が書いてあります。','カレンダーには、ごみを だす ひが かいて あります。','The rubbish days are written on the calendar.'],['来週、友達がうちに来ますから、部屋を片づけておきます。','らいしゅう、ともだちが うちに きますから、へやを かたづけて おきます。','Friends are coming next week, so I\'ll tidy my room beforehand.'],['飲み物も買っておきます。','のみものも かって おきます。','I\'ll buy drinks ahead of time too.'],['花瓶に花を飾っておきます。','かびんに はなを かざって おきます。','I\'ll put flowers in a vase.'],['授業の前に、いつも予習しておきます。','じゅぎょうの まえに、いつも よしゅう して おきます。','I always prepare before class.'],['先生：はさみを使ったら、元の所に戻しておいてください。','せんせい：はさみを つかったら、もとの ところに もどして おいて ください。','Teacher: After using the scissors, please put them back where they were.'],['先生：窓はそのままにしておいてください。','せんせい：まどは そのままに して おいて ください。','Teacher: Please leave the windows as they are.']],q:[['Where is the emergency bag?','In the entrance hall','Under the bed','In the kitchen'],['What is written on the calendar?','The rubbish days','Friends\' birthdays','Class times'],['What will the writer do before friends come?','Tidy the room','Buy new clothes','Clean the car']]},
pq:[['かべに ちずが はって＿＿。','あります',['あります','います','おきます'],'A map has been put up on the wall.'],['パーティーの まえに、のみものを かって＿＿。','おきます',['おきます','あります','います'],'I buy drinks before the party.'],['つかったら、もとの ところに もどして＿＿ ください。','おいて',['おいて','あって','いて'],'After using it, please put it back.'],['まど＿＿ しめて あります。','が',['が','を','に'],'The window has been shut.'],['あとで つかいますから、そのままに して おいて＿＿。','ください',['ください','あります','います'],'I\'ll use it later, so please leave it as it is.']]},
31:{v:`つづけます|続けます|continue
みつけます|見つけます|find
とります|取ります|take (a holiday)
うけます|受けます|take (an exam)
もうしこみます|申し込みます|apply, sign up
きゅうけいします|休憩します|take a break
そつぎょうします|卒業します|graduate
のこります|残ります|remain, stay
れんきゅう|連休|run of holidays
さくぶん|作文|essay
はっぴょう|発表|presentation
てんらんかい|展覧会|exhibition
けっこんしき|結婚式|wedding
ほんしゃ|本社|head office
してん|支店|branch office
きょうかい|教会|church
だいがくいん|大学院|graduate school
どうぶつえん|動物園|zoo
おんせん|温泉|hot spring
にゅうがく しけん|入学 試験|entrance exam
かえり|帰り|the way back
むら|村|village
そら|空|sky
えいがかん|映画館|cinema
とかい|都会|city
じゆうに|自由に|freely
ずっと||all the time
～ごう|～号|number ~ (train, room)`,
g:[{p:'意向形 (let\'s-form)',m:'Group I: change the い-sound before ます to お and add う (かきます → かこう). Group II: drop ます, add よう (たべよう). きます → こよう, します → しよう. In casual talk it means "let\'s ~".',ex:[['ちょっと休憩しよう。','ちょっと きゅうけい しよう。','Let\'s take a short break.'],['いっしょに帰ろう。','いっしょに かえろう。','Let\'s go home together.']]},
{p:'V（意向形）と 思って います',m:'"I\'m thinking of ~." A plan you have been considering for a while.',ex:[['週末は海へ行こうと思っています。','しゅうまつは うみへ いこうと おもって います。','I\'m thinking of going to the sea this weekend.'],['来年、大学院を受けようと思っています。','らいねん、だいがくいんを うけようと おもって います。','I\'m thinking of applying to graduate school next year.']]},
{p:'V（辞書形／ない）つもりです',m:'"I intend to ~ / I don\'t intend to ~." A firm intention.',ex:[['国へ帰ったら、日本語の先生になるつもりです。','くにへ かえったら、にほんごの せんせいに なる つもりです。','When I go home, I intend to become a Japanese teacher.'],['あしたからたばこを吸わないつもりです。','あしたから たばこを すわない つもりです。','From tomorrow I don\'t intend to smoke.']]},
{p:'V（辞書形）／N の 予定です',m:'"~ is scheduled / planned." Used for fixed plans, including other people\'s.',ex:[['会議は三時に終わる予定です。','かいぎは さんじに おわる よていです。','The meeting is due to finish at three.'],['来週は出張の予定です。','らいしゅうは しゅっちょうの よていです。','I\'m scheduled to go on a business trip next week.']]},
{p:'まだ V て いません',m:'"Not yet." Something that hasn\'t happened, but will.',ex:[['レポートはまだ書いていません。','レポートは まだ かいて いません。','I haven\'t written the report yet.']]}],
st:{t:'連休の 予定',e:'Holiday plans',s:[['来月、五日間の連休があります。','らいげつ、いつかかんの れんきゅうが あります。','Next month there is a five-day holiday.'],['連休に、友達と温泉へ行こうと思っています。','れんきゅうに、ともだちと おんせんへ いこうと おもって います。','I\'m thinking of going to a hot spring with a friend over the holiday.'],['温泉の近くには小さい村があります。','おんせんの ちかくには ちいさい むらが あります。','There is a small village near the hot spring.'],['でも、まだホテルを予約していません。','でも、まだ ホテルを よやく して いません。','But I haven\'t booked a hotel yet.'],['今晩、予約するつもりです。','こんばん、よやく する つもりです。','I intend to book it tonight.'],['来年の三月に、日本語学校を卒業する予定です。','らいねんの さんがつに、にほんご がっこうを そつぎょう する よていです。','I\'m due to graduate from the Japanese school next March.'],['それから、大学院の入学試験を受けるつもりです。','それから、だいがくいんの にゅうがく しけんを うける つもりです。','After that, I plan to take the graduate school entrance exam.'],['大学院で経済を研究しようと思っています。','だいがくいんで けいざいを けんきゅう しようと おもって います。','I\'m thinking of doing research on economics at graduate school.'],['国へは帰らないつもりです。','くにへは かえらない つもりです。','I don\'t intend to go back to my country.'],['先生：じゃ、毎日勉強を続けてくださいね。','せんせい：じゃ、まいにち べんきょうを つづけて くださいね。','Teacher: Then keep studying every day.']],q:[['Where will the writer go during the holiday?','A hot spring','Hokkaido','Home'],['What hasn\'t the writer done yet?','Booked the hotel','Bought tickets','Packed'],['What does the writer want to research?','Economics','Japanese','Design']]},
pq:[['あした、いっしょに えいがを みに いこ＿＿。','う',['う','よう','ろう'],'Let\'s go and see a film tomorrow.'],['らいねん、にほんへ りゅうがく しようと＿＿ います。','おもって',['おもって','いって','して'],'I\'m thinking of studying in Japan next year.'],['なつやすみに くにへ かえる＿＿です。','つもり',['つもり','よう','たい'],'I intend to go home in the summer holidays.'],['かいぎは 3じに おわる＿＿です。','よてい',['よてい','つもり','たい'],'The meeting is scheduled to end at 3.'],['レポートは もう かきましたか。…いいえ、まだ かいて＿＿。','いません',['いません','いました','しません'],'Have you written the report? No, not yet.']]},
32:{v:`うんどうします|運動します|exercise
せいこうします|成功します|succeed
しっぱいします|失敗します|fail
ごうかくします|合格します|pass (an exam)
やみます||stop (rain)
はれます|晴れます|clear up
くもります|曇ります|get cloudy
つづきます|続きます|continue, go on
かぜを ひきます|風邪を 引きます|catch a cold
ひやします|冷やします|cool down
こみます|込みます|get crowded
すきます||get empty
でます|出ます|take part (in a match)
むりを します|無理を します|overdo it
じゅうぶん［な］|十分［な］|enough
おかしい||strange, funny
うるさい||noisy
やけど||burn
けが||injury
せき||cough
インフルエンザ||flu
たいよう|太陽|the sun
ほし|星|star
かぜ|風|wind
ひがし|東|east
にし|西|west
みなみ|南|south
きた|北|north
こくさい|国際|international
チーム||team
こんや|今夜|tonight
ゆうがた|夕方|evening
おそく|遅く|late
もしかしたら||perhaps
それは いけませんね||That\'s too bad
ストレス||stress`,
g:[{p:'V（た形／ない形）ほうが いいです',m:'Advice: "You\'d better ~ / better not ~." With the た form it sounds stronger.',ex:[['毎日運動したほうがいいですよ。','まいにち うんどう した ほうが いいですよ。','You\'d better exercise every day.'],['無理をしないほうがいいです。','むりを しない ほうが いいです。','You\'d better not overdo it.']]},
{p:'普通形 でしょう (probably)',m:'A guess about the future or something you can\'t see: "will probably ~". な-adjectives and nouns drop だ.',ex:[['あしたは雨が降るでしょう。','あしたは あめが ふるでしょう。','It will probably rain tomorrow.'],['試験は難しいでしょう。','しけんは むずかしいでしょう。','The exam will probably be hard.']]},
{p:'普通形 かも しれません',m:'"Might ~." Less sure than でしょう. な-adjectives and nouns drop だ.',ex:[['約束の時間に間に合わないかもしれません。','やくそくの じかんに まにあわない かもしれません。','I might not make it on time.'],['インフルエンザかもしれません。','インフルエンザかも しれません。','It might be flu.']]}],
st:{t:'お医者さんの アドバイス',e:'The doctor\'s advice',s:[['ハル：先生、きのうからせきが出るんです。','ハル：せんせい、きのうから せきが でるんです。','Haru: Doctor, I\'ve had a cough since yesterday.'],['医者：ちょっと見ましょう。…インフルエンザかもしれませんね。','いしゃ：ちょっと みましょう。…インフルエンザかも しれませんね。','Doctor: Let me have a look. It might be flu.'],['医者：熱もありますから、きょうはお風呂に入らないほうがいいですよ。','いしゃ：ねつも ありますから、きょうは おふろに はいらない ほうが いいですよ。','Doctor: You have a fever too, so better not take a bath today.'],['医者：薬を飲んで、十分寝たほうがいいです。','いしゃ：くすりを のんで、じゅうぶん ねた ほうが いいです。','Doctor: Take the medicine and get plenty of sleep.'],['ハル：あした、サッカーの試合に出るんですが…。','ハル：あした、サッカーの しあいに でるんですが…。','Haru: I\'m playing in a football match tomorrow, though...'],['医者：無理をしないほうがいいですよ。','いしゃ：むりを しない ほうが いいですよ。','Doctor: You\'d better not overdo it.'],['医者：二、三日休んだら、よくなるでしょう。','いしゃ：に、さんにち やすんだら、よく なるでしょう。','Doctor: If you rest for two or three days, you\'ll probably get better.'],['夕方、空が曇って、風が強くなりました。','ゆうがた、そらが くもって、かぜが つよく なりました。','In the evening the sky clouded over and the wind got stronger.'],['今夜は雨が降るでしょう。','こんやは あめが ふるでしょう。','It will probably rain tonight.'],['あしたの試合はないかもしれません。','あしたの しあいは ない かもしれません。','There might be no match tomorrow.']],q:[['What might Haru have?','Flu','A burn','An injury'],['What does the doctor say about the match?','Better not overdo it','Haru must play','Haru should run'],['What will the weather probably be tonight?','Rain','Snow','Clear skies']]},
pq:[['まいにち うんどう した＿＿が いいですよ。','ほう',['ほう','こと','もの'],'You\'d better exercise every day.'],['ねつが ありますから、おふろに はいら＿＿ ほうが いいです。','ない',['ない','なくて','ないで'],'You have a fever, so better not take a bath.'],['あしたは あめが ふる＿＿。','でしょう',['でしょう','ましょう','ください'],'It will probably rain tomorrow.'],['やくそくの じかんに まにあわない＿＿ しれません。','かも',['かも','か','でも'],'I might not make it on time.'],['あしたは たぶん はれる＿＿。','でしょう',['でしょう','つもりです','ほうが いいです'],'It will probably be sunny tomorrow.']]},
33:{v:`にげます|逃げます|run away
さわぎます|騒ぎます|make a noise
あきらめます||give up
なげます|投げます|throw
まもります|守ります|keep, follow (a rule)
はじまります|始まります|begin
しゅっせきします|出席します|attend
つたえます|伝えます|pass on (a message)
ちゅういします|注意します|be careful
もどります|戻ります|come back
だめ［な］||no good, not allowed
おなじ|同じ|the same
けいさつ|警察|police
せき|席|seat
マーク||mark, sign
ボール||ball
しめきり|締め切り|deadline
きそく|規則|rule
きけん|危険|danger
たちいりきんし|立入禁止|keep out
いりぐち|入口|entrance
でぐち|出口|exit
ひじょうぐち|非常口|emergency exit
わりびき|割引|discount
のみほうだい|飲み放題|all you can drink
しようちゅう|使用中|in use
～ちゅう|～中|during, in the middle of
どういう～||what kind of ~
あと～||~ more, ~ left
いみ|意味|meaning
ちゅうしゃいはん|駐車違反|parking violation
ばっきん|罰金|fine`,
g:[{p:'命令形 (command form)',m:'Group I: change the い-sound before ます to え (かきます → かけ). Group II: drop ます, add ろ (たべろ). きます → こい, します → しろ. It is rough: used by men, in sport, on signs, or when there\'s no time to be polite.',ex:[['頑張れ！','がんばれ！','Go for it!'],['逃げろ！','にげろ！','Run!']]},
{p:'禁止形 (don\'t-form): V（辞書形）な',m:'"Don\'t ~!" A strong ban, seen on signs and heard in emergencies.',ex:[['ここに車を止めるな。','ここに くるまを とめるな。','Don\'t park here.'],['あきらめるな！','あきらめるな！','Don\'t give up!']]},
{p:'X は Y と いう 意味です',m:'Explains what a word or sign means. Ask with どういう 意味ですか, or 何と 読みますか to ask how to read it.',ex:[['「立入禁止」は入るなという意味です。','「たちいりきんし」は はいるなと いう いみです。','"Tachiiri kinshi" means don\'t go in.'],['あの漢字は何と読みますか。','あの かんじは なんと よみますか。','How do you read that kanji?']]},
{p:'「 」と 書いて あります／～と 言って いました',m:'Reports what is written somewhere, or what someone said.',ex:[['紙に「使用中」と書いてあります。','かみに「しようちゅう」と かいて あります。','The paper says "In use".'],['ユキさんはあした休むと言っていました。','ユキさんは あした やすむと いって いました。','Yuki said they would take tomorrow off.']]},
{p:'～と 伝えて いただけませんか',m:'Politely asks someone to pass on a message.',ex:[['会議は十時からだと伝えていただけませんか。','かいぎは じゅうじからだと つたえて いただけませんか。','Could you tell them the meeting starts at ten?']]}],
st:{t:'どういう 意味ですか',e:'What does it mean?',s:[['駅の近くで、ハルさんは「立入禁止」と書いてある紙を見ました。','えきの ちかくで、ハルさんは「たちいりきんし」と かいて ある かみを みました。','Near the station, Haru saw a paper that said "立入禁止".'],['ハル：すみません。あれは何と読むんですか。','ハル：すみません。あれは なんと よむんですか。','Haru: Excuse me. How do you read that?'],['ユキ：「たちいりきんし」です。入るなという意味です。','ユキ：「たちいりきんし」です。はいるなと いう いみです。','Yuki: "Tachiiri kinshi." It means keep out.'],['ハル：じゃ、あの「割引」は？','ハル：じゃ、あの「わりびき」は？','Haru: Then what about that "割引"?'],['ユキ：安くするという意味です。','ユキ：やすく すると いう いみです。','Yuki: It means they make things cheaper.'],['車に紙が貼ってありました。「駐車違反」と書いてあります。','くるまに かみが はって ありました。「ちゅうしゃいはん」と かいて あります。','There was a paper stuck on a car. It said "駐車違反".'],['ユキ：ここに車を止めてはいけないという意味です。罰金を払わなければなりません。','ユキ：ここに くるまを とめては いけないと いう いみです。ばっきんを はらわなければ なりません。','Yuki: It means you mustn\'t park here. The driver has to pay a fine.'],['試合の場所で、みんなが「頑張れ！」と言っていました。','しあいの ばしょで、みんなが「がんばれ！」と いって いました。','At the match, everyone was shouting "Go for it!"'],['夕方、先生から電話がありました。','ゆうがた、せんせいから でんわが ありました。','In the evening, the teacher phoned.'],['先生：あしたの授業は十時に始まると、クラスのみんなに伝えていただけませんか。','せんせい：あしたの じゅぎょうは じゅうじに はじまると、クラスの みんなに つたえて いただけませんか。','Teacher: Could you tell everyone in the class that tomorrow\'s lesson starts at ten?']],q:[['What does 立入禁止 mean?','Keep out','Discount','Free'],['What did the paper on the car say?','Parking violation','Do not use','In use'],['What did the teacher ask Haru to do?','Tell the class the start time','Come early','Bring a book']]},
pq:[['ここに はいる＿＿。','な',['な','ろ','よう'],'Don\'t come in here!'],['がんばれ。まけ＿＿！','るな',['るな','ます','た'],'Go for it! Don\'t lose!'],['「わりびき」は やすく する と いう＿＿です。','いみ',['いみ','ため','ほう'],'"Waribiki" means making it cheaper.'],['これは なん＿＿ よみますか。','と',['と','を','に'],'How do you read this?'],['あしたの かいぎは 10じからだと つたえて＿＿。','いただけませんか',['いただけませんか','いただきませんか','あげませんか'],'Could you tell them tomorrow\'s meeting starts at 10?']]},
34:{v:`みがきます|磨きます|brush, polish
くみたてます|組み立てます|put together
おります|折ります|fold
きが つきます|気が つきます|notice
つけます||dip in (soy sauce)
みつかります|見つかります|be found
しつもんします|質問します|ask a question
さします||open (an umbrella)
せつめいしょ|説明書|instructions
ず|図|diagram
せん|線|line
やじるし|矢印|arrow
くろ|黒|black
しろ|白|white
きいろ|黄色|yellow
ちゃいろ|茶色|brown
しょうゆ||soy sauce
おきゃくさん|お客さん|guest, customer
ゆうべ||last night
さっき||a little while ago
さどう|茶道|tea ceremony
おちゃを たてます|お茶を たてます|make tea (in tea ceremony)
さきに|先に|first, beforehand
にがい|苦い|bitter
おやこどんぶり|親子どんぶり|chicken and egg rice bowl
ざいりょう|材料|ingredients
とりにく|鳥肉|chicken (meat)
たまねぎ||onion
なべ||pan, pot
ひ|火|fire, heat
ひに かけます|火に かけます|put on the heat
にます|煮ます|simmer, boil`,
g:[{p:'V（た形）／N の とおりに、V',m:'"Do it the same way as ~ / as ~ says."',ex:[['私がやったとおりに、やってください。','わたしが やった とおりに、やって ください。','Please do it just as I did.'],['説明書のとおりに、組み立てました。','せつめいしょの とおりに、くみたてました。','I put it together following the instructions.']]},
{p:'V（た形）／N の あとで、V',m:'"After ~." Stresses the order. Compare V て から (lesson 16).',ex:[['仕事が終わったあとで、飲みに行きましょう。','しごとが おわった あとで、のみに いきましょう。','Let\'s go for a drink after work.'],['食事のあとで、散歩します。','しょくじの あとで、さんぽ します。','I take a walk after meals.']]},
{p:'V1 て／V1 ないで V2 (how you do it)',m:'Says the state you are in while you do V2: with or without something.',ex:[['傘を持って出かけました。','かさを もって でかけました。','I went out taking an umbrella.'],['しょうゆをつけないで食べます。','しょうゆを つけないで たべます。','I eat it without soy sauce.']]},
{p:'V1 ないで V2 (instead of)',m:'"Instead of doing V1, do V2."',ex:[['日曜日は出かけないで、うちで休みました。','にちようびは でかけないで、うちで やすみました。','On Sunday, instead of going out, I rested at home.']]}],
st:{t:'茶道と 親子どんぶり',e:'Tea ceremony and a rice bowl',s:[['週末、ユキさんと茶道の教室へ行きました。','しゅうまつ、ユキさんと さどうの きょうしつへ いきました。','At the weekend I went to a tea ceremony class with Yuki.'],['先生：私がやったとおりに、やってください。','せんせい：わたしが やった とおりに、やって ください。','Teacher: Please do it just as I did.'],['私たちは先生の説明を聞いたあとで、お茶をたてました。','わたしたちは せんせいの せつめいを きいた あとで、おちゃを たてました。','After listening to the teacher\'s explanation, we made tea.'],['先生：お菓子を先に食べて、それからお茶を飲みます。','せんせい：おかしを さきに たべて、それから おちゃを のみます。','Teacher: Eat the sweet first, then drink the tea.'],['お茶は少し苦かったですが、おいしかったです。','おちゃは すこし にがかったですが、おいしかったです。','The tea was a little bitter, but good.'],['茶道の教室のあとで、ユキさんのうちで親子どんぶりを作りました。','さどうの きょうしつの あとで、ユキさんの うちで おやこどんぶりを つくりました。','After the class, we made oyakodon at Yuki\'s house.'],['本に書いてあるとおりに、材料を切りました。','ほんに かいて ある とおりに、ざいりょうを きりました。','We cut the ingredients just as the book said.'],['鳥肉とたまねぎをなべに入れて、火にかけました。','とりにくと たまねぎを なべに いれて、ひに かけました。','We put the chicken and onion in a pan and put it on the heat.'],['私はさっき、傘をささないで、雨の中を来ましたから、少し寒かったです。','わたしは さっき、かさを ささないで、あめの なかを きましたから、すこし さむかったです。','Earlier I had come through the rain without opening my umbrella, so I was a bit cold.'],['温かい親子どんぶりを食べたあとで、元気になりました。','あたたかい おやこどんぶりを たべた あとで、げんきに なりました。','After eating the warm oyakodon, I felt better.']],q:[['Where did they go at the weekend?','A tea ceremony class','A cooking class','A castle'],['How did the tea taste?','A little bitter','Very sweet','Salty'],['How had the writer come through the rain?','Without opening an umbrella','By taxi','With a raincoat']]},
pq:[['わたしが いった＿＿ かいて ください。','とおりに',['とおりに','あとで','まえに'],'Please write it as I said.'],['しごとが おわった＿＿、のみに いきましょう。','あとで',['あとで','とおりに','まえに'],'Let\'s go for a drink after work.'],['しょくじの＿＿、さんぽ します。','あとで',['あとで','まえで','ごろ'],'I take a walk after meals.'],['かさを＿＿ でかけました。','もって',['もって','もった','もつ'],'I went out with an umbrella.'],['あさごはんを たべ＿＿ がっこうへ いきました。','ないで',['ないで','なくて','なければ'],'I went to school without eating breakfast.']]},
35:{v:`さきます|咲きます|bloom
かわります|変わります|change
こまります|困ります|be in trouble
つけます||draw (a circle)
なおります|治ります|get better
クリックします||click
にゅうりょくします|入力します|type in
ただしい|正しい|correct
むこう|向こう|over there, the other side
しま|島|island
みなと|港|port
きんじょ|近所|neighbourhood
おくじょう|屋上|rooftop
かいがい|海外|overseas
やまのぼり|山登り|mountain climbing
れきし|歴史|history
きかい|機会|chance, opportunity
きょか|許可|permission
まる|丸|circle
ふりがな||furigana
せつび|設備|facilities
カーテン||curtain
は|葉|leaf
もっと||more
それなら||in that case
やこうバス|夜行バス|night bus
りょこうしゃ|旅行社|travel agency
くわしい|詳しい|detailed
スキーじょう|スキー場|ski resort
ふゆやすみ|冬休み|winter holiday`,
g:[{p:'条件形 (ば-form)',m:'Group I: change the い-sound before ます to え and add ば (かきます → かけば). Group II: drop ます, add れば (たべれば). きます → くれば, します → すれば. ない → なければ. い-adj: 高い → 高ければ. な-adj and nouns: 暇なら, 雨なら.',ex:[['この薬を飲めば、治ります。','この くすりを のめば、なおります。','If you take this medicine, you\'ll get better.'],['天気がよければ、富士山が見えます。','てんきが よければ、ふじさんが みえます。','If the weather is good, you can see Mount Fuji.']]},
{p:'～ば、～',m:'"If ~, then ~." The first part is the condition that is needed. When the first part is an action, the end can\'t be a request or wish (use たら then).',ex:[['ボタンを押せば、窓が開きます。','ボタンを おせば、まどが あきます。','If you press the button, the window opens.'],['雨が降らなければ、行きます。','あめが ふらなければ、いきます。','If it doesn\'t rain, I\'ll go.']]},
{p:'N なら、～',m:'Picks up what the other person mentioned: "If it\'s ~ (you\'re talking about), then ~."',ex:[['スキーなら、北海道がいいですよ。','スキーなら、ほっかいどうが いいですよ。','If it\'s skiing, Hokkaido is good.'],['温泉なら、白浜がいいです。','おんせんなら、しらはまが いいです。','For hot springs, Shirahama is good.']]},
{p:'疑問詞 V ば いいですか',m:'Asks for advice, like たら いいですか: "What / how should I ~?"',ex:[['どうすればいいですか。','どう すれば いいですか。','What should I do?'],['どこで切符を買えばいいですか。','どこで きっぷを かえば いいですか。','Where should I buy a ticket?']]}],
st:{t:'スキー旅行',e:'A ski trip',s:[['ハル：冬休みにスキーに行きたいんですが、どこがいいですか。','ハル：ふゆやすみに スキーに いきたいんですが、どこが いいですか。','Haru: I want to go skiing in the winter holiday. Where\'s good?'],['ユキ：スキーなら、北海道がいいですよ。','ユキ：スキーなら、ほっかいどうが いいですよ。','Yuki: For skiing, Hokkaido is good.'],['ユキ：でも、遠いですから、飛行機で行かなければなりません。','ユキ：でも、とおいですから、ひこうきで いかなければ なりません。','Yuki: But it\'s far, so you have to fly.'],['ハル：安く行きたいんです。どうすればいいですか。','ハル：やすく いきたいんです。どう すれば いいですか。','Haru: I want to go cheaply. What should I do?'],['ユキ：夜行バスを使えば、安く行けますよ。','ユキ：やこうバスを つかえば、やすく いけますよ。','Yuki: If you take a night bus, you can go cheaply.'],['ユキ：旅行社へ行けば、詳しい説明が聞けます。','ユキ：りょこうしゃへ いけば、くわしい せつめいが きけます。','Yuki: If you go to a travel agency, they can explain it in detail.'],['ハル：スキーをしたことがないんですが、大丈夫ですか。','ハル：スキーを した ことが ないんですが、だいじょうぶですか。','Haru: I\'ve never skied. Is that OK?'],['ユキ：大丈夫。スキー場の教室に入れば、すぐ上手になりますよ。','ユキ：だいじょうぶ。スキーじょうの きょうしつに はいれば、すぐ じょうずに なりますよ。','Yuki: It\'s fine. If you join a class at the ski resort, you\'ll soon get good.'],['ハル：天気がよければ、山の上から海が見えますか。','ハル：てんきが よければ、やまの うえから うみが みえますか。','Haru: If the weather is good, can you see the sea from the top of the mountain?'],['ユキ：ええ、晴れれば見えますよ。','ユキ：ええ、はれれば みえますよ。','Yuki: Yes, if it\'s clear you can.']],q:[['Where does Yuki recommend for skiing?','Hokkaido','Okinawa','Mount Fuji'],['How can Haru go cheaply?','By night bus','By plane','By car'],['When can you see the sea from the mountain?','When it\'s clear','In the evening','Never']]},
pq:[['この ボタンを おせ＿＿、きっぷが でます。','ば',['ば','て','る'],'If you press this button, a ticket comes out.'],['てんきが よけれ＿＿、ふじさんが みえます。','ば',['ば','ど','て'],'If the weather is good, you can see Mount Fuji.'],['スキー＿＿、ほっかいどうが いいですよ。','なら',['なら','から','より'],'If it\'s skiing, Hokkaido is good.'],['どう＿＿ いいですか。','すれば',['すれば','しれば','されば'],'What should I do?'],['あした あめが ふら＿＿、いきます。','なければ',['なければ','なくて','ないで'],'If it doesn\'t rain tomorrow, I\'ll go.']]},
36:{v:`あいます|遭います|have (an accident)
ちょきんします|貯金します|save money
すぎます|過ぎます|pass (time)
なれます|慣れます|get used to
くさります|腐ります|go bad
ふとります|太ります|put on weight
やせます||lose weight
けんどう|剣道|kendo
じゅうどう|柔道|judo
ラッシュ||rush hour
うちゅう|宇宙|space, the universe
きょく|曲|piece of music
まいしゅう|毎週|every week
まいつき|毎月|every month
まいとし|毎年|every year
このごろ||these days
やっと||at last
かなり||quite, fairly
かならず|必ず|without fail
ぜったいに|絶対に|absolutely
できるだけ||as much as possible
ほとんど||almost all, hardly
とくべつ［な］|特別［な］|special
すいえい|水泳|swimming
きもち|気持ち|feeling
じこ|事故|accident
けんこう|健康|health`,
g:[{p:'V1（辞書形／ない形）ように、V2',m:'"Do V2 so that V1 (happens)." V1 is usually a can-form, a verb you don\'t control (見える, なる), or a ない form.',ex:[['早く泳げるように、毎日練習しています。','はやく およげる ように、まいにち れんしゅう して います。','I practise every day so that I can swim fast.'],['忘れないように、メモしてください。','わすれない ように、メモ して ください。','Please make a note so you don\'t forget.']]},
{p:'V（辞書形）ように なります',m:'"Come to ~": a change in ability or habit. With can-forms it means you can now do something you couldn\'t.',ex:[['日本語が話せるようになりました。','にほんごが はなせる ように なりました。','I can speak Japanese now.'],['毎朝、新聞を読むようになりました。','まいあさ、しんぶんを よむ ように なりました。','I\'ve started reading the paper every morning.']]},
{p:'V（ない形）なく なります',m:'"No longer ~": something you used to do, or could do, has stopped.',ex:[['このごろ、早く起きられなくなりました。','このごろ、はやく おきられなく なりました。','These days I can\'t get up early any more.']]},
{p:'V（辞書形／ない形）ように して います',m:'"Make a point of ~": an effort you keep up.',ex:[['毎日野菜を食べるようにしています。','まいにち やさいを たべる ように して います。','I make a point of eating vegetables every day.'],['夜、甘い物を食べないようにしています。','よる、あまい ものを たべない ように して います。','I try not to eat sweet things at night.']]},
{p:'V ように して ください',m:'A softer request to keep doing something, or to be careful about it.',ex:[['授業に遅れないようにしてください。','じゅぎょうに おくれない ように して ください。','Please make sure you aren\'t late for class.']]}],
st:{t:'健康の ために できること',e:'Keeping healthy',s:[['日本へ来たとき、私は日本の生活に慣れていませんでした。','にほんへ きた とき、わたしは にほんの せいかつに なれて いませんでした。','When I came to Japan, I wasn\'t used to life here.'],['今はやっと慣れて、日本語も話せるようになりました。','いまは やっと なれて、にほんごも はなせる ように なりました。','Now I\'m finally used to it, and I can speak Japanese too.'],['漢字の新聞も少し読めるようになりました。','かんじの しんぶんも すこし よめる ように なりました。','I can even read a little of the newspaper in kanji.'],['でも、このごろ少し太りました。','でも、このごろ すこし ふとりました。','But I\'ve put on a little weight lately.'],['それで、毎日三十分歩くようにしています。','それで、まいにち さんじゅっぷん あるく ように して います。','So I make a point of walking for thirty minutes every day.'],['夜、甘い物を食べないようにしています。','よる、あまい ものを たべない ように して います。','I try not to eat sweet things at night.'],['毎週、水泳教室にも通っています。','まいしゅう、すいえい きょうしつにも かよって います。','I also go to a swimming class every week.'],['前は全然泳げませんでしたが、今は百メートル泳げるようになりました。','まえは ぜんぜん およげませんでしたが、いまは ひゃくメートル およげる ように なりました。','Before I couldn\'t swim at all, but now I can swim 100 metres.'],['毎月、お金を貯金しています。','まいつき、おかねを ちょきん して います。','I save money every month.'],['先生は「風邪を引かないように、よく寝てください」と言いました。','せんせいは「かぜを ひかない ように、よく ねて ください」と いいました。','The teacher said, "Sleep well so you don\'t catch a cold."']],q:[['What can the writer do now?','Speak Japanese','Drive','Ski'],['What does the writer try not to do?','Eat sweet things at night','Sleep late','Drink coffee'],['How far can the writer swim now?','100 metres','10 metres','Not at all']]},
pq:[['わすれない＿＿、メモします。','ように',['ように','ために','ことに'],'I take notes so I won\'t forget.'],['にほんごが はなせる＿＿ なりました。','ように',['ように','ために','ので'],'I\'ve become able to speak Japanese.'],['まいにち やさいを たべる ように＿＿ います。','して',['して','あって','いって'],'I make a point of eating vegetables every day.'],['じゅぎょうに おくれない ように して＿＿。','ください',['ください','あります','おきます'],'Please make sure you aren\'t late for class.'],['このごろ、あさ はやく おきられなく＿＿。','なりました',['なりました','しました','ありました'],'These days I can\'t get up early any more.']]},
37:{v:`ほめます|褒めます|praise
しかります||scold
さそいます|誘います|invite, ask out
おこします|起こします|wake (someone)
しょうたいします|招待します|invite (formally)
たのみます|頼みます|ask (a favour)
とります|取ります|steal
ふみます|踏みます|step on
こわします|壊します|break
よごします|汚します|make dirty
おこないます|行います|hold, carry out
ゆしゅつします|輸出します|export
ゆにゅうします|輸入します|import
ほんやくします|翻訳します|translate
はつめいします|発明します|invent
はっけんします|発見します|discover
せっけいします|設計します|design (a building)
こめ|米|rice
むぎ|麦|wheat, barley
せきゆ|石油|oil
げんりょう|原料|raw materials
どろぼう|泥棒|thief
けいかん|警官|police officer
けんちくか|建築家|architect
かがくしゃ|科学者|scientist
せかいじゅう|世界中|all over the world
～によって||by ~
～せいき|～世紀|~ century
きんかくじ|金閣寺|Kinkakuji (Golden Pavilion)
きょうと|京都|Kyoto`,
g:[{p:'受身形 (passive form)',m:'Group I: change the い-sound before ます to あ and add れます (かきます → かかれます; い becomes わ: いいます → いわれます). Group II: drop ます, add られます. きます → こられます, します → されます.',ex:[['先生にほめられました。','せんせいに ほめられました。','I was praised by the teacher.'],['母にしかられました。','ははに しかられました。','I was told off by my mother.']]},
{p:'N1（人）は N2（人）に V（受身）',m:'Tells it from the point of view of the person something happened to. The doer takes に.',ex:[['私は友達に誘われました。','わたしは ともだちに さそわれました。','I was asked out by a friend.'],['私は知らない人に足を踏まれました。','わたしは しらない ひとに あしを ふまれました。','A stranger stepped on my foot.']]},
{p:'N1 は N2 に N3 を V（受身）',m:'Something of yours had something done to it, often something unwelcome.',ex:[['私は弟にパソコンを壊されました。','わたしは おとうとに パソコンを こわされました。','My little brother broke my computer.'],['電車で財布を取られました。','でんしゃで さいふを とられました。','My wallet was stolen on the train.']]},
{p:'N が／は V（受身）',m:'When who did it doesn\'t matter, the thing becomes the subject.',ex:[['会議は東京で行われます。','かいぎは とうきょうで おこなわれます。','The meeting will be held in Tokyo.'],['この車は世界中に輸出されています。','この くるまは せかいじゅうに ゆしゅつ されて います。','This car is exported all over the world.']]},
{p:'N1 は N2 に よって V（受身）',m:'For things people create or discover (books, buildings, inventions), the maker takes によって.',ex:[['電話はベルによって発明されました。','でんわは ベルに よって はつめい されました。','The telephone was invented by Bell.']]},
{p:'N から／で つくられます',m:'から for raw materials that change; で for materials you can still see.',ex:[['ビールは麦から作られます。','ビールは むぎから つくられます。','Beer is made from barley.'],['この家は木で作られています。','この いえは きで つくられて います。','This house is made of wood.']]}],
st:{t:'京都の 旅行',e:'A trip to Kyoto',s:[['先週、私たちは京都へ行って、金閣寺を見学しました。','せんしゅう、わたしたちは きょうとへ いって、きんかくじを けんがく しました。','Last week we went to Kyoto and visited Kinkakuji.'],['金閣寺は十四世紀の終わりに建てられました。','きんかくじは じゅうよん せいきの おわりに たてられました。','Kinkakuji was built at the end of the 14th century.'],['金閣寺は世界中の人に知られています。','きんかくじは せかいじゅうの ひとに しられて います。','Kinkakuji is known to people all over the world.'],['お寺の中で、私は知らない人に足を踏まれました。','おてらの なかで、わたしは しらない ひとに あしを ふまれました。','Inside the temple, a stranger stepped on my foot.'],['帰りの電車で、ユキさんは財布を取られました。','かえりの でんしゃで、ユキさんは さいふを とられました。','On the train home, Yuki\'s wallet was stolen.'],['ユキさんはすぐ警察に連絡しました。','ユキさんは すぐ けいさつに れんらく しました。','Yuki contacted the police straight away.'],['次の日、財布は駅で見つかりました。','つぎの ひ、さいふは えきで みつかりました。','The next day, the wallet was found at the station.'],['先生：京都の旅行はどうでしたか。','せんせい：きょうとの りょこうは どうでしたか。','Teacher: How was the trip to Kyoto?'],['私は旅行について作文を書きました。先生にほめられました。','わたしは りょこうに ついて さくぶんを かきました。せんせいに ほめられました。','I wrote an essay about the trip. The teacher praised it.'],['この作文はユキさんによって英語に翻訳されました。','この さくぶんは ユキさんに よって えいごに ほんやく されました。','This essay was translated into English by Yuki.']],q:[['When was Kinkakuji built?','End of the 14th century','The 20th century','Last year'],['What happened to the writer in the temple?','A stranger stepped on their foot','They lost a bag','They were told off'],['Where was Yuki\'s wallet found?','At the station','At the temple','On the train']]},
pq:[['わたしは せんせいに ほめ＿＿。','られました',['られました','ました','させました'],'I was praised by the teacher.'],['わたしは おとうとに パソコンを こわ＿＿。','されました',['されました','しました','させました'],'My little brother broke my computer.'],['かいぎは とうきょうで おこなわ＿＿。','れます',['れます','せます','ります'],'The meeting will be held in Tokyo.'],['この え は ピカソ＿＿ かかれました。','に よって',['に よって','から','で'],'This picture was painted by Picasso.'],['ビールは むぎ＿＿ つくられます。','から',['から','に','を'],'Beer is made from barley.']]},
38:{v:`そだてます|育てます|raise, grow
はこびます|運びます|carry
なくなります|亡くなります|pass away
にゅういんします|入院します|go into hospital
たいいんします|退院します|leave hospital
いれます|入れます|switch on
きります|切ります|switch off
かけます||lock (a key)
うそを つきます||tell a lie
きもちが いい|気持ちが いい|pleasant
きもちが わるい|気持ちが 悪い|unpleasant
おおきな|大きな|big
ちいさな|小さな|small
あかちゃん|赤ちゃん|baby
しょうがっこう|小学校|primary school
ちゅうがっこう|中学校|junior high school
えきまえ|駅前|area in front of the station
かいがん|海岸|seaside, coast
こうじょう|工場|factory
ふた||lid
でんげん|電源|power switch
かたづきます|片づきます|be tidied up
しゅるい|種類|kind, type
いつまでも||for ever`,
g:[{p:'V（普通形）の は adj です',m:'の turns a verb phrase into a noun, so you can comment on the activity: "~ing is ~".',ex:[['写真を撮るのは楽しいです。','しゃしんを とるのは たのしいです。','Taking photos is fun.'],['海岸を散歩するのは気持ちがいいです。','かいがんを さんぽ するのは きもちが いいです。','Walking along the shore is pleasant.']]},
{p:'V（普通形）の が 好きです／上手です',m:'With likes, skills and senses, the activity takes の が.',ex:[['私は料理を作るのが好きです。','わたしは りょうりを つくるのが すきです。','I like cooking.'],['ユキさんは絵をかくのが上手です。','ユキさんは えを かくのが じょうずです。','Yuki is good at drawing.']]},
{p:'V（辞書形）の を 忘れました',m:'"I forgot to ~."',ex:[['かぎをかけるのを忘れました。','かぎを かけるのを わすれました。','I forgot to lock the door.']]},
{p:'V（普通形）の を 知って いますか',m:'"Do you know that ~?"',ex:[['あした試験があるのを知っていますか。','あした しけんが あるのを しって いますか。','Do you know there\'s an exam tomorrow?']]},
{p:'V（普通形）の は N です',m:'Puts the focus on N: "The one who / the place where ~ is N."',ex:[['私が生まれたのは、札幌です。','わたしが うまれたのは、さっぽろです。','Where I was born is Sapporo.'],['いちばん好きなのは、すしです。','いちばん すきなのは、すしです。','What I like best is sushi.']]}],
st:{t:'好きな こと',e:'Things I like',s:[['私は料理を作るのが好きです。','わたしは りょうりを つくるのが すきです。','I like cooking.'],['ユキさんは絵をかくのが上手です。','ユキさんは えを かくのが じょうずです。','Yuki is good at drawing.'],['海岸を散歩するのは気持ちがいいです。','かいがんを さんぽ するのは きもちが いいです。','Walking along the shore feels good.'],['私が生まれたのは、海の近くの小さな村です。','わたしが うまれたのは、うみの ちかくの ちいさな むらです。','Where I was born is a small village by the sea.'],['先週、隣のおばあさんが入院しました。','せんしゅう、となりの おばあさんが にゅういん しました。','Last week the old lady next door went into hospital.'],['ハル：おばあさんが入院したのを知っていますか。','ハル：おばあさんが にゅういん したのを しって いますか。','Haru: Do you know the old lady went into hospital?'],['ユキ：ええ。でも、もうすぐ退院するでしょう。','ユキ：ええ。でも、もうすぐ たいいん するでしょう。','Yuki: Yes. But she\'ll probably come home soon.'],['けさ、私はうちを出るとき、かぎをかけるのを忘れました。','けさ、わたしは うちを でる とき、かぎを かけるのを わすれました。','This morning, when I left home, I forgot to lock the door.'],['それに、エアコンを切るのも忘れました。','それに、エアコンを きるのも わすれました。','On top of that, I forgot to switch off the air conditioner.'],['私はよく忘れますから、出かける前にメモを見るのが大切です。','わたしは よく わすれますから、でかける まえに メモを みるのが たいせつです。','I forget things a lot, so looking at a note before I go out is important.']],q:[['What does the writer like doing?','Cooking','Drawing','Swimming'],['Where was the writer born?','A small village by the sea','A big city','In the mountains'],['What did the writer forget this morning?','To lock the door','Breakfast','A bag']]},
pq:[['しゃしんを とる＿＿は たのしいです。','の',['の','ので','もの'],'Taking photos is fun.'],['わたしは えを かく＿＿が すきです。','の',['の','ので','に'],'I like drawing.'],['かぎを かける＿＿を わすれました。','の',['の','に','ので'],'I forgot to lock the door.'],['あした しけんが ある＿＿を しって いますか。','の',['の','が','に'],'Do you know there\'s an exam tomorrow?'],['わたしが うまれた＿＿は さっぽろです。','の',['の','が','に'],'Where I was born is Sapporo.']]},
39:{v:`こたえます|答えます|answer
たおれます|倒れます|fall down
とおります|通ります|pass, go through
しにます|死にます|die
びっくりします||be surprised
がっかりします||be disappointed
あんしんします|安心します|be relieved
けんかします||quarrel, fight
りこんします|離婚します|divorce
ぶつかります||crash into
ならびます|並びます|line up
ふくざつ［な］|複雑［な］|complicated
じゃま［な］|邪魔［な］|in the way
かたい|硬い|hard
やわらかい|軟らかい|soft
きたない|汚い|dirty
かなしい|悲しい|sad
はずかしい|恥ずかしい|embarrassed
じしん|地震|earthquake
たいふう|台風|typhoon
かじ|火事|fire (in a building)
トラック||lorry, truck
あせ|汗|sweat
タオル||towel
おおぜい|大勢|lots of people
とちゅうで|途中で|on the way
おつかれさまでした|お疲れさまでした|Thanks for your hard work
～だい|～代|charge, fee`,
g:[{p:'V て／V なくて／い-adj くて／な-adj で、～ (cause)',m:'The first part is the cause, and the second part is a feeling or a state, not something you choose to do.',ex:[['ニュースを聞いて、びっくりしました。','ニュースを きいて、びっくり しました。','I was surprised to hear the news.'],['家族に会えなくて、寂しいです。','かぞくに あえなくて、さびしいです。','I miss my family because I can\'t see them.'],['問題が複雑で、わかりません。','もんだいが ふくざつで、わかりません。','The question is complicated, so I don\'t understand it.']]},
{p:'N で (cause)',m:'Natural events and accidents as the cause: earthquakes, typhoons, illness.',ex:[['地震でビルが倒れました。','じしんで ビルが たおれました。','The building fell down in the earthquake.'],['病気で会社を休みました。','びょうきで かいしゃを やすみました。','I stayed off work because I was ill.']]},
{p:'普通形 ので、～',m:'"Because ~." Softer and more polite than から, good for excuses and requests. な-adjectives and nouns use な: 暇なので.',ex:[['用事があるので、お先に失礼します。','ようじが あるので、おさきに しつれい します。','I have something to do, so I\'ll leave first.'],['この部屋は静かなので、よく寝られます。','この へやは しずかなので、よく ねられます。','This room is quiet, so I can sleep well.']]},
{p:'途中で',m:'"On the way (to) ~." Goes after a dictionary form or N の.',ex:[['学校へ行く途中で、友達に会いました。','がっこうへ いく とちゅうで、ともだちに あいました。','I met a friend on the way to school.']]}],
st:{t:'遅れて すみません',e:'Sorry I\'m late',s:[['けさ、学校へ行く途中で、事故がありました。','けさ、がっこうへ いく とちゅうで、じこが ありました。','This morning, on my way to school, there was an accident.'],['トラックと車がぶつかって、道が込んでいました。','トラックと くるまが ぶつかって、みちが こんで いました。','A lorry and a car had crashed, and the road was jammed.'],['事故でバスが遅れて、授業に間に合いませんでした。','じこで バスが おくれて、じゅぎょうに まにあいませんでした。','Because of the accident the bus was late, and I didn\'t make it to class in time.'],['ハル：先生、遅れて、すみません。','ハル：せんせい、おくれて、すみません。','Haru: I\'m sorry I\'m late.'],['ハル：事故があったので、バスが動かなかったんです。','ハル：じこが あったので、バスが うごかなかったんです。','Haru: There was an accident, so the bus couldn\'t move.'],['先生：そうですか。けががなくて、安心しました。','せんせい：そうですか。けがが なくて、あんしん しました。','Teacher: I see. I\'m relieved you weren\'t hurt.'],['授業のあとで、試験が返されました。','じゅぎょうの あとで、しけんが かえされました。','After class, our tests were handed back.'],['問題が複雑で、よくわかりませんでした。点が悪くて、がっかりしました。','もんだいが ふくざつで、よく わかりませんでした。てんが わるくて、がっかり しました。','The questions were complicated and I didn\'t really understand them. My score was bad and I was disappointed.'],['でも、ユキさんが「次は頑張ろう」と言ってくれて、うれしかったです。','でも、ユキさんが「つぎは がんばろう」と いって くれて、うれしかったです。','But Yuki said, "Let\'s do better next time," and that made me happy.'],['夜、台風のニュースを聞いて、びっくりしました。あしたは学校が休みかもしれません。','よる、たいふうの ニュースを きいて、びっくり しました。あしたは がっこうが やすみかも しれません。','At night I was surprised to hear the typhoon news. School might be closed tomorrow.']],q:[['Why was the bus late?','There was an accident','It was snowing','The driver was ill'],['How did the teacher feel?','Relieved Haru wasn\'t hurt','Angry','Sad'],['Why was Haru disappointed?','The test score was bad','Yuki was angry','Class was cancelled']]},
pq:[['ニュースを きい＿＿、びっくり しました。','て',['て','たら','ても'],'I was surprised to hear the news.'],['じしん＿＿ ビルが たおれました。','で',['で','を','に'],'The building fell down in the earthquake.'],['ようじが ある＿＿、おさきに しつれいします。','ので',['ので','のに','のは'],'I have something to do, so I\'ll leave first.'],['かぞくに あえ＿＿、さびしいです。','なくて',['なくて','ないで','なければ'],'I can\'t see my family, so I feel lonely.'],['この へやは しずか＿＿ので、よく ねられます。','な',['な','だ','の'],'This room is quiet, so I can sleep well.']]},
40:{v:`かぞえます|数えます|count
はかります|測ります|measure
たしかめます|確かめます|check
あいます|合います|fit (size)
しゅっぱつします|出発します|depart
とうちゃくします|到着します|arrive
よいます|酔います|get drunk
うまく いきます||go well
ひつよう［な］|必要［な］|necessary
てんきよほう|天気予報|weather forecast
ぼうねんかい|忘年会|end-of-year party
たいかい|大会|competition, tournament
マラソン||marathon
コンテスト||contest
おもて|表|front
うら|裏|back
まちがい|間違い|mistake
きず|傷|wound, scratch
ズボン||trousers
おとしより|お年寄り|elderly person
ながさ|長さ|length
おもさ|重さ|weight
たかさ|高さ|height
おおきさ|大きさ|size
～キロ||~ kilometres, ~ kilograms
～センチ||~ centimetres
～グラム||~ grams
～いじょう|～以上|~ or more
～いか|～以下|~ or less
せいせき|成績|grades, results
ところで||by the way
ようす|様子|how things are`,
g:[{p:'疑問詞 普通形 か、～',m:'Puts a question with a question word inside a sentence: "I don\'t know when ~". な-adjectives and nouns drop だ.',ex:[['会議が何時に終わるか、わかりません。','かいぎが なんじに おわるか、わかりません。','I don\'t know what time the meeting will end.'],['だれが来るか、教えてください。','だれが くるか、おしえて ください。','Please tell me who is coming.']]},
{p:'普通形 か どうか、～',m:'A yes-or-no question inside a sentence: "whether or not ~".',ex:[['間違いがないかどうか、確かめてください。','まちがいが ないか どうか、たしかめて ください。','Please check whether there are any mistakes.'],['パーティーに行くかどうか、まだ決めていません。','パーティーに いくか どうか、まだ きめて いません。','I haven\'t decided yet whether I\'ll go to the party.']]},
{p:'V て みます',m:'"Try ~ (and see what it\'s like)."',ex:[['この靴をはいてみてもいいですか。','この くつを はいて みても いいですか。','May I try these shoes on?'],['日本の料理を作ってみました。','にほんの りょうりを つくって みました。','I tried making Japanese food.']]},
{p:'い-adj（～い → ～さ）',m:'Turns an い-adjective into a noun for size and measure: 長い → 長さ (length), 重い → 重さ (weight).',ex:[['この橋の長さは百メートルです。','この はしの ながさは ひゃくメートルです。','This bridge is 100 metres long.'],['荷物の重さを測ってください。','にもつの おもさを はかって ください。','Please weigh the luggage.']]}],
st:{t:'マラソン大会',e:'The marathon',s:[['来月、町のマラソン大会があります。','らいげつ、まちの マラソン たいかいが あります。','Next month there\'s a town marathon.'],['私は出るかどうか、まだ決めていません。','わたしは でるか どうか、まだ きめて いません。','I haven\'t decided yet whether to take part.'],['マラソンの長さがどのくらいか、ユキさんに聞きました。','マラソンの ながさが どのくらいか、ユキさんに ききました。','I asked Yuki how long the race is.'],['ユキ：いちばん短いのは五キロです。','ユキ：いちばん みじかいのは ごキロです。','Yuki: The shortest one is five kilometres.'],['ハル：じゃ、大会の前に、一度走ってみます。','ハル：じゃ、たいかいの まえに、いちど はしって みます。','Haru: Then I\'ll try running it once before the race.'],['きのう、公園を五キロ走ってみました。','きのう、こうえんを ごキロ はしって みました。','Yesterday I tried running five kilometres in the park.'],['大変でしたが、全部走ることができました。','たいへんでしたが、ぜんぶ はしる ことが できました。','It was hard, but I managed to run the whole way.'],['大会に申し込む前に、必要な物を確かめておきます。','たいかいに もうしこむ まえに、ひつような ものを たしかめて おきます。','Before I sign up, I\'ll check what I need.'],['新しい靴のサイズが合うかどうか、はいてみました。','あたらしい くつの サイズが あうか どうか、はいて みました。','I tried on my new shoes to see whether they fit.'],['大会の日、晴れるかどうか心配です。','たいかいの ひ、はれるか どうか しんぱいです。','I\'m worried about whether it will be sunny on the day.']],q:[['What hasn\'t Haru decided?','Whether to take part','Which shoes to buy','When to go home'],['How long is the shortest race?','5 km','10 km','3 km'],['What is Haru worried about?','Whether it will be sunny','The shoes','The cost']]},
pq:[['かいぎが なんじに おわる＿＿、わかりません。','か',['か','か どうか','と'],'I don\'t know what time the meeting will end.'],['まちがいが ない＿＿、たしかめて ください。','か どうか',['か どうか','のに','と'],'Please check whether there are any mistakes.'],['この くつを はいて＿＿ いいですか。','みても',['みても','おいても','しまっても'],'May I try these shoes on?'],['にほんの りょうりを つくって＿＿。','みました',['みました','ください','いきました'],'I tried making Japanese food.'],['この はしの なが＿＿は 100メートルです。','さ',['さ','い','く'],'This bridge is 100 metres long.']]},
41:{v:`いただきます||receive (humble)
くださいます||give (to me, respectful)
やります||give (to a junior, an animal or a plant)
あげます|上げます|raise
さげます|下げます|lower
しんせつに します|親切に します|be kind to
かわいい||cute
めずらしい|珍しい|rare, unusual
おいわい|お祝い|celebration, gift
おとしだま|お年玉|New Year money gift
［お］みまい|［お］見舞い|get-well visit or gift
きょうみ|興味|interest
じょうほう|情報|information
ぶんぽう|文法|grammar
はつおん|発音|pronunciation
えさ||animal food
おもちゃ||toy
えほん|絵本|picture book
えはがき|絵はがき|picture postcard
ドライバー||screwdriver
ハンカチ||handkerchief
くつした|靴下|socks
てぶくろ|手袋|gloves
ゆびわ|指輪|ring
バッグ||bag
そふ|祖父|(my) grandfather
そぼ|祖母|(my) grandmother
まご|孫|grandchild
おじ||(my) uncle
おば||(my) aunt
かんりにん|管理人|building manager
けっこんしき|結婚式|wedding
おめでとう ございます||congratulations
ぜひ||by all means`,
g:[{p:'N1 に N2 を いただきます',m:'A humble もらいます, used when the giver is above you (a teacher, a boss, a stranger).',ex:[['私は先生に本をいただきました。','わたしは せんせいに ほんを いただきました。','I received a book from my teacher.']]},
{p:'N1 は 私に N2 を くださいます',m:'A respectful くれます: someone above you gives something to you or your family.',ex:[['社長が私にお土産をくださいました。','しゃちょうが わたしに おみやげを くださいました。','The company president gave me a souvenir.']]},
{p:'N1 に N2 を やります',m:'Giving to someone below you, an animal or a plant. あげます is also fine and sounds gentler.',ex:[['毎朝、犬にえさをやります。','まいあさ、いぬに えさを やります。','I feed the dog every morning.'],['花に水をやりました。','はなに みずを やりました。','I watered the flowers.']]},
{p:'V て いただきます／V て くださいます',m:'Someone above you does something for you. ていただきます: from your side ("I had them ~"). てくださいます: from their side ("they kindly ~").',ex:[['先生に日本語の作文を直していただきました。','せんせいに にほんごの さくぶんを なおして いただきました。','I had my Japanese essay corrected by my teacher.'],['部長が駅まで送ってくださいました。','ぶちょうが えきまで おくって くださいました。','The department head kindly drove me to the station.']]},
{p:'V て やります',m:'You do something for someone below you (a younger sibling, a child, a pet).',ex:[['弟に絵本を読んでやりました。','おとうとに えほんを よんで やりました。','I read a picture book to my little brother.']]},
{p:'V て くださいませんか',m:'A very polite request, politer than てください.',ex:[['この漢字の読み方を教えてくださいませんか。','この かんじの よみかたを おしえて くださいませんか。','Could you kindly tell me how to read this kanji?']]}],
st:{t:'結婚式の お祝い',e:'A wedding gift',s:[['来月、ユキさんのお姉さんの結婚式があります。','らいげつ、ユキさんの おねえさんの けっこんしきが あります。','Next month is the wedding of Yuki\'s older sister.'],['私も結婚式に招待していただきました。','わたしも けっこんしきに しょうたい して いただきました。','I was kindly invited to the wedding too.'],['お祝いに何をあげたらいいか、山田さんに聞きました。','おいわいに なにを あげたら いいか、やまださんに ききました。','I asked Yamada-san what I should give as a wedding gift.'],['山田さんは日本の結婚式について教えてくださいました。','やまださんは にほんの けっこんしきに ついて おしえて くださいました。','Yamada-san kindly told me about Japanese weddings.'],['日本では、お祝いにお金をあげることが多いそうです。','にほんでは、おいわいに おかねを あげる ことが おおいそうです。','In Japan, it seems people often give money as a wedding gift.'],['私は北海道のきれいな絵はがきもあげることにしました。','わたしは ほっかいどうの きれいな えはがきも あげる ことに しました。','I decided to give a pretty postcard from Hokkaido as well.'],['先生に手紙の日本語を直していただきました。','せんせいに てがみの にほんごを なおして いただきました。','I had my teacher correct the Japanese in my letter.'],['結婚式の日、お姉さんは「来てくださって、ありがとう」と言いました。','けっこんしきの ひ、おねえさんは「きて くださって、ありがとう」と いいました。','On the wedding day, the sister said, "Thank you for coming."'],['私は「ご結婚、おめでとうございます」と言いました。','わたしは「ごけっこん、おめでとう ございます」と いいました。','I said, "Congratulations on your marriage."'],['帰りに、お姉さんにかわいいお菓子をいただきました。','かえりに、おねえさんに かわいい おかしを いただきました。','On the way out, I was given some cute sweets by the sister.']],q:[['Whose wedding is it?','Yuki\'s older sister','Yamada-san','Haru\'s brother'],['What do people in Japan often give?','Money','Flowers','Plates'],['Who corrected Haru\'s letter?','The teacher','Yuki','Yamada-san']]},
pq:[['わたしは せんせいに ほんを＿＿。','いただきました',['いただきました','くださいました','やりました'],'I received a book from my teacher.'],['しゃちょうが わたしに おみやげを＿＿。','くださいました',['くださいました','いただきました','やりました'],'The president gave me a souvenir.'],['まいあさ、いぬに えさを＿＿。','やります',['やります','くださいます','いただきます'],'I feed the dog every morning.'],['せんせいに さくぶんを なおして＿＿。','いただきました',['いただきました','くださいました','やりました'],'I had my essay corrected by the teacher.'],['おとうとに えほんを よんで＿＿。','やりました',['やりました','いただきました','くださいました'],'I read a picture book to my little brother.']]},
42:{v:`つつみます|包みます|wrap
わかします|沸かします|boil (water)
まぜます|混ぜます|mix
けいさんします|計算します|calculate
ならびます|並びます|stand in a line
じょうぶ［な］|丈夫［な］|strong, durable
アパート||flat, apartment
べんごし|弁護士|lawyer
おんがくか|音楽家|musician
こどもたち|子どもたち|children
しぜん|自然|nature
きょういく|教育|education
ぶんか|文化|culture
しゃかい|社会|society
せいじ|政治|politics
ほうりつ|法律|law
せんそう|戦争|war
へいわ|平和|peace
もくてき|目的|purpose
ろんぶん|論文|thesis, paper
たのしみ|楽しみ|pleasure, something to look forward to
ミキサー||blender
やかん||kettle
ふた||lid
せんぬき|栓抜き|bottle opener
かんきり|缶切り|can opener
かんづめ|缶詰|tinned food
のしぶくろ|のし袋|gift-money envelope
ふろしき||wrapping cloth
そろばん||abacus
たいおんけい|体温計|thermometer
ざいりょう|材料|ingredients, materials
ある～||a certain ~
いっしょうけんめい|一生懸命|as hard as one can
なぜ||why
どのくらい||how much, how long
ボーナス||bonus
はんぶん|半分|half`,
g:[{p:'V（辞書形）／N の ために、～',m:'"In order to ~" (a goal you aim at on purpose), or "for the sake of N".',ex:[['自分の店を持つために、貯金しています。','じぶんの みせを もつ ために、ちょきん して います。','I\'m saving money to have my own shop.'],['健康のために、毎朝走っています。','けんこうの ために、まいあさ はしって います。','I run every morning for my health.']]},
{p:'V（辞書形）の に／N に 使います',m:'"Use it for ~": what a thing is for.',ex:[['このはさみは花を切るのに使います。','この はさみは はなを きるのに つかいます。','These scissors are for cutting flowers.']]},
{p:'V（辞書形）の に／N に かかります',m:'How much time or money something takes.',ex:[['うちを建てるのに四千万円かかります。','うちを たてるのに よんせんまんえん かかります。','It costs 40 million yen to build a house.'],['このレポートを書くのに三日かかりました。','この レポートを かくのに みっか かかりました。','It took three days to write this report.']]},
{p:'V（辞書形）の に 便利です／いいです',m:'"Handy / good for ~".',ex:[['このかばんは旅行に行くのに便利です。','この かばんは りょこうに いくのに べんりです。','This bag is handy for travelling.']]},
{p:'～ように vs ～ために',m:'ために follows a verb you can control (買う, 行く). ように follows can-forms, ない-forms and verbs you don\'t control (なる, 見える).',ex:[['日本語が話せるように、毎日練習します。','にほんごが はなせる ように、まいにち れんしゅう します。','I practise every day so that I can speak Japanese.'],['日本の会社で働くために、日本語を勉強します。','にほんの かいしゃで はたらく ために、にほんごを べんきょう します。','I study Japanese in order to work at a Japanese company.']]}],
st:{t:'ボーナスの 使い方',e:'How to spend a bonus',s:[['ユキさんは十二月にボーナスをもらいました。','ユキさんは じゅうにがつに ボーナスを もらいました。','Yuki got a bonus in December.'],['ユキ：半分は貯金するつもりです。','ユキ：はんぶんは ちょきん する つもりです。','Yuki: I\'m going to save half of it.'],['ユキ：自分のアパートを買うために、お金をためているんです。','ユキ：じぶんの アパートを かう ために、おかねを ためて いるんです。','Yuki: I\'m putting money aside to buy my own flat.'],['ハル：アパートを買うのに、どのくらいかかりますか。','ハル：アパートを かうのに、どのくらい かかりますか。','Haru: How much does it cost to buy a flat?'],['ユキ：東京だと、三千万円ぐらいかかります。','ユキ：とうきょうだと、さんぜんまんえん ぐらい かかります。','Yuki: In Tokyo, about 30 million yen.'],['ユキ：残りのお金で、新しいミキサーを買いました。','ユキ：のこりの おかねで、あたらしい ミキサーを かいました。','Yuki: With the rest I bought a new blender.'],['ユキ：これは毎朝ジュースを作るのに使います。健康のためです。','ユキ：これは まいあさ ジュースを つくるのに つかいます。けんこうの ためです。','Yuki: I use it to make juice every morning. It\'s for my health.'],['私はアルバイトをしていますが、ボーナスはありません。','わたしは アルバイトを して いますが、ボーナスは ありません。','I have a part-time job, but no bonus.'],['でも、大学院に入るために、一生懸命貯金しています。','でも、だいがくいんに はいる ために、いっしょうけんめい ちょきん して います。','But I\'m saving as hard as I can so I can go to graduate school.'],['いつか自分の国の教育のために働きたいです。','いつか じぶんの くにの きょういくの ために はたらきたいです。','One day I want to work for education in my own country.']],q:[['Why is Yuki saving money?','To buy a flat','To travel','To buy a car'],['What does Yuki use the blender for?','Making juice','Making soup','Making bread'],['Why is Haru saving?','To go to graduate school','To buy a flat','To go home']]},
pq:[['じぶんの みせを もつ＿＿、ちょきん して います。','ために',['ために','ように','のに'],'I\'m saving to have my own shop.'],['この はさみは はなを きる＿＿ つかいます。','のに',['のに','ために','ので'],'These scissors are for cutting flowers.'],['うちを たてる＿＿ 4000まんえん かかります。','のに',['のに','ので','ために'],'It costs 40 million yen to build a house.'],['けんこう＿＿ ために、はしって います。','の',['の','な','に'],'I run for my health.'],['にほんごが はなせる＿＿、れんしゅう します。','ように',['ように','ために','のに'],'I practise so I can speak Japanese.']]},
43:{v:`ふえます|増えます|increase
へります|減ります|decrease
あがります|上がります|go up
さがります|下がります|go down
きれます|切れます|break (string)
とれます||come off (a button)
おちます|落ちます|fall, drop
なくなります||run out
へん［な］|変［な］|strange
しあわせ［な］|幸せ［な］|happy
らく［な］|楽［な］|easy, comfortable
うまい||tasty, good at
まずい||bad-tasting
つまらない||boring
やさしい|優しい|gentle, kind
ガソリン||petrol
ひ|火|fire
パンフレット||brochure
いまにも|今にも|any moment now
わあ||wow
ばら||rose
ドライブ||drive
りゆう|理由|reason
ちょっと ～てきます||go and ~ (and come back)
すぐ||right away
しゃしん|写真|photo
かぞく|家族|family`,
g:[{p:'V（ます形）そうです (様態)',m:'"Looks like it\'s about to ~": a guess from what you can see.',ex:[['今にも雨が降りそうです。','いまにも あめが ふりそうです。','It looks like it\'s going to rain any minute.'],['ボタンが取れそうです。','ボタンが とれそうです。','The button looks like it\'s about to come off.']]},
{p:'い-adj（～い）／な-adj そうです',m:'"Looks ~": your impression from appearance. いい becomes よさそう; ない becomes なさそう.',ex:[['このケーキはおいしそうです。','この ケーキは おいしそうです。','This cake looks delicious.'],['ユキさんはうれしそうです。','ユキさんは うれしそうです。','Yuki looks happy.'],['この机は丈夫そうです。','この つくえは じょうぶそうです。','This desk looks sturdy.']]},
{p:'そうな N／そうに V',m:'Use そうな before a noun and そうに before a verb.',ex:[['おいしそうなりんごですね。','おいしそうな りんごですね。','What delicious-looking apples.'],['子どもたちが楽しそうに遊んでいます。','こどもたちが たのしそうに あそんで います。','The children are playing happily.']]},
{p:'V て きます',m:'"Go and do ~ (and come back)."',ex:[['ちょっとたばこを買ってきます。','ちょっと たばこを かって きます。','I\'ll just go and buy some cigarettes.'],['ちょっと郵便局へ行ってきます。','ちょっと ゆうびんきょくへ いって きます。','I\'ll just pop to the post office.']]},
{p:'N（場所）へ 行って きます',m:'Said when leaving home: いってきます. The person staying says いってらっしゃい.',ex:[['スーパーへ行ってきます。','スーパーへ いって きます。','I\'m off to the supermarket (and will be back).']]}],
st:{t:'写真で 見る 家族',e:'A family in photos',s:[['ユキさんが家族の写真を見せてくれました。','ユキさんが かぞくの しゃしんを みせて くれました。','Yuki showed me some family photos.'],['ハル：この人はお父さんですか。優しそうですね。','ハル：この ひとは おとうさんですか。やさしそうですね。','Haru: Is this your father? He looks kind.'],['ユキ：ええ。父は料理がうまいんですよ。','ユキ：ええ。ちちは りょうりが うまいんですよ。','Yuki: Yes. My father is a great cook.'],['写真のテーブルには、おいしそうな料理がたくさんありました。','しゃしんの テーブルには、おいしそうな りょうりが たくさん ありました。','In the photo, the table was full of delicious-looking food.'],['ハル：この子はだれですか。楽しそうに遊んでいますね。','ハル：この こは だれですか。たのしそうに あそんで いますね。','Haru: Who is this child? They look like they\'re having fun.'],['ユキ：小学生の私です。このころはとても元気でした。','ユキ：しょうがくせいの わたしです。この ころは とても げんきでした。','Yuki: It\'s me in primary school. I was very lively back then.'],['ハル：みんな幸せそうですね。','ハル：みんな しあわせそうですね。','Haru: Everyone looks happy.'],['そのとき、窓の外が暗くなってきました。','その とき、まどの そとが くらく なって きました。','Just then, it got dark outside the window.'],['ユキ：今にも雨が降りそうですね。ちょっと洗濯物を取ってきます。','ユキ：いまにも あめが ふりそうですね。ちょっと せんたくものを とって きます。','Yuki: It looks like it\'s going to rain any minute. I\'ll just go and bring in the washing.'],['私も家族の写真を送ってもらうつもりです。','わたしも かぞくの しゃしんを おくって もらう つもりです。','I\'m going to have my family send me some photos too.']],q:[['What is Yuki\'s father good at?','Cooking','Singing','Sport'],['Who is the child in the photo?','Yuki','Yuki\'s brother','Haru'],['Why does Yuki leave?','To bring in the washing','To buy food','To answer the phone']]},
pq:[['いまにも あめが ふり＿＿です。','そう',['そう','よう','らしい'],'It looks like it\'s going to rain.'],['この ケーキは おいし＿＿です。','そう',['そう','い そう','く そう'],'This cake looks delicious.'],['こどもたちが たのし＿＿ あそんで います。','そうに',['そうに','そうな','そうで'],'The children are playing happily.'],['おいし＿＿ りんごですね。','そうな',['そうな','そうに','そうだ'],'What delicious-looking apples.'],['ちょっと ゆうびんきょくへ いって＿＿。','きます',['きます','みます','おきます'],'I\'ll just pop to the post office.']]},
44:{v:`なきます|泣きます|cry
わらいます|笑います|laugh, smile
ねむります|眠ります|sleep
かわきます|乾きます|dry
ぬれます||get wet
すべります|滑ります|slip
おきます|起きます|happen
ちょうせつします|調節します|adjust
にあいます|似合います|suit (someone)
あんぜん［な］|安全［な］|safe
きけん［な］|危険［な］|dangerous
こい|濃い|strong, dark (taste, colour)
うすい|薄い|weak, thin, light
あつい|厚い|thick
ふとい|太い|fat (thing)
ほそい|細い|thin, slim
くうき|空気|air
なみだ|涙|tears
わしょく|和食|Japanese food
ようしょく|洋食|Western food
おかず||side dish
りょう|量|quantity
～ばい|～倍|~ times
シングル||single room
ツイン||twin room
せんたくもの|洗濯物|laundry
ＤＶＤ||DVD
びよういん|美容院|hair salon
かみ|髪|hair
みじかく します|短く します|cut short
そろえます||even up
このくらい||about this much
いかがですか||how would you like it?`,
g:[{p:'V（ます形）／adj（語幹）すぎます',m:'"Too ~", "too much". Drop ます or the い/な ending and add すぎます.',ex:[['ゆうべお酒を飲みすぎました。','ゆうべ おさけを のみすぎました。','I drank too much last night.'],['このセーターは大きすぎます。','この セーターは おおきすぎます。','This jumper is too big.'],['この問題は複雑すぎます。','この もんだいは ふくざつすぎます。','This question is too complicated.']]},
{p:'V（ます形）やすいです／にくいです',m:'"Easy to ~ / hard to ~." They work like い-adjectives.',ex:[['このパソコンは使いやすいです。','この パソコンは つかいやすいです。','This computer is easy to use.'],['この薬は飲みにくいです。','この くすりは のみにくいです。','This medicine is hard to swallow.'],['白いシャツは汚れやすいです。','しろい シャツは よごれやすいです。','White shirts get dirty easily.']]},
{p:'N を い-adj（～く）／な-adj（～に）／N に します',m:'"Make N ~": you change something on purpose.',ex:[['音を小さくしてください。','おとを ちいさく して ください。','Please turn the sound down.'],['部屋をきれいにしました。','へやを きれいに しました。','I tidied the room.'],['髪を短くしてください。','かみを みじかく して ください。','Please cut my hair short.']]},
{p:'N に します (選択)',m:'"I\'ll go with N": choosing.',ex:[['部屋はシングルにします。','へやは シングルに します。','I\'ll take a single room.']]}],
st:{t:'美容院で',e:'At the hair salon',s:[['このごろ髪が長すぎて、とても暑いです。','このごろ かみが ながすぎて、とても あついです。','My hair has got too long lately, and it\'s really hot.'],['それで、きのう、駅前の美容院へ行きました。','それで、きのう、えきまえの びよういんへ いきました。','So yesterday I went to the hair salon in front of the station.'],['美容院の人：きょうはどうなさいますか。','びよういんの ひと：きょうは どう なさいますか。','Stylist: What would you like today?'],['ハル：短くしてください。洗いやすい髪にしたいんです。','ハル：みじかく して ください。あらいやすい かみに したいんです。','Haru: Please make it short. I want hair that\'s easy to wash.'],['美容院の人：このくらいでいかがですか。','びよういんの ひと：この くらいで いかがですか。','Stylist: How about about this much?'],['ハル：もう少し短くしてください。','ハル：もう すこし みじかく して ください。','Haru: A little shorter, please.'],['美容院の人は話しやすくて、楽しかったです。','びよういんの ひとは はなしやすくて、たのしかったです。','The stylist was easy to talk to, and it was fun.'],['でも、短くしすぎて、鏡を見てびっくりしました。','でも、みじかく しすぎて、かがみを みて びっくり しました。','But they cut it too short, and I got a shock when I looked in the mirror.'],['ユキさんは私の髪を見て、笑いました。','ユキさんは わたしの かみを みて、わらいました。','Yuki laughed when they saw my hair.'],['ユキ：でも、よく似合っていますよ。夏は乾きやすくて、いいですね。','ユキ：でも、よく にあって いますよ。なつは かわきやすくて、いいですね。','Yuki: But it really suits you. It\'s good in summer because it dries quickly.']],q:[['Why did Haru go to the salon?','The hair was too long','For a wedding','For a photo'],['What kind of hair did Haru want?','Easy to wash','Long','Coloured'],['What did Yuki say?','It suits Haru','It\'s too long','It\'s too dark']]},
pq:[['ゆうべ おさけを のみ＿＿。','すぎました',['すぎました','やすいです','にくいです'],'I drank too much last night.'],['この パソコンは つかい＿＿です。','やすい',['やすい','すぎ','そう'],'This computer is easy to use.'],['この くすりは のみ＿＿です。','にくい',['にくい','すぎ','たい'],'This medicine is hard to swallow.'],['おとを ちいさ＿＿ して ください。','く',['く','に','な'],'Please turn the sound down.'],['へやを きれい＿＿ しました。','に',['に','く','な'],'I tidied the room.']]},
45:{v:`しんじます|信じます|believe
キャンセルします||cancel
しらせます|知らせます|let (someone) know
ほしょうしょ|保証書|guarantee
りょうしゅうしょ|領収書|receipt
キャンプ||camp
ちゅうし|中止|cancellation
てん|点|point, score
うめ|梅|plum
１１０ばん|１１０番|police (phone 110)
１１９ばん|１１９番|fire and ambulance (phone 119)
きゅうに|急に|suddenly
むりに|無理に|by force
たのしみに して います|楽しみに して います|be looking forward to
いじょうです|以上です|that\'s all
かかりいん|係員|staff member
コース||course
スタート||start
ゴール||goal, finish line
～い|～位|~ place (ranking)
ゆうしょうします|優勝します|win (first place)
なやみ|悩み|worry
めざましどけい|目覚まし時計|alarm clock
めが さめます|目が 覚めます|wake up
ていしゅつします|提出します|hand in`,
g:[{p:'V（辞書形／ない形／た形）／い-adj／な-adj な／N の 場合は、～',m:'"In case ~", "if ~ happens": used for situations that may or may not arise, often in notices and rules.',ex:[['会議に間に合わない場合は、連絡してください。','かいぎに まにあわない ばあいは、れんらく して ください。','If you can\'t make the meeting in time, please let us know.'],['火事の場合は、119番に電話してください。','かじの ばあいは、ひゃくじゅうきゅうばんに でんわ して ください。','In case of fire, call 119.'],['領収書が必要な場合は、言ってください。','りょうしゅうしょが ひつような ばあいは、いって ください。','If you need a receipt, please say so.']]},
{p:'普通形 のに、～',m:'"Even though ~": the result is not what you expected, usually with surprise or disappointment. な-adjectives and nouns use な: 暇なのに.',ex:[['約束したのに、ユキさんは来ませんでした。','やくそく したのに、ユキさんは きませんでした。','Even though we\'d agreed, Yuki didn\'t come.'],['きょうは日曜日なのに、働かなければなりません。','きょうは にちようびなのに、はたらかなければ なりません。','Even though it\'s Sunday, I have to work.']]},
{p:'～のに vs ～が／～けど',m:'が and けど are neutral "but". のに carries a feeling (surprise, regret, complaint), so you can\'t follow it with a request or a plan.',ex:[['一生懸命練習したのに、負けました。','いっしょうけんめい れんしゅう したのに、まけました。','I practised so hard, and still lost.']]}],
st:{t:'マラソンの 日',e:'Race day',s:[['きょうはマラソン大会の日です。','きょうは マラソン たいかいの ひです。','Today is the day of the marathon.'],['目覚まし時計をかけたのに、目が覚めませんでした。','めざましどけいを かけたのに、めが さめませんでした。','Even though I set my alarm clock, I didn\'t wake up.'],['ユキさんが電話してくれて、急いで出かけました。','ユキさんが でんわ して くれて、いそいで でかけました。','Yuki phoned me, and I hurried out.'],['係員：気分が悪くなった場合は、すぐ近くの係員に知らせてください。','かかりいん：きぶんが わるく なった ばあいは、すぐ ちかくの かかりいんに しらせて ください。','Staff: If you start to feel ill, tell a nearby staff member straight away.'],['係員：雨が強い場合は、大会は中止です。','かかりいん：あめが つよい ばあいは、たいかいは ちゅうしです。','Staff: If the rain is heavy, the race will be cancelled.'],['空は暗かったのに、雨は降りませんでした。','そらは くらかったのに、あめは ふりませんでした。','The sky was dark, but it didn\'t rain after all.'],['スタートして、二キロのところで足が痛くなりました。','スタート して、にキロの ところで あしが いたく なりました。','Two kilometres after the start, my leg began to hurt.'],['でも、無理に止まらないで、ゆっくり走りました。','でも、むりに とまらないで、ゆっくり はしりました。','But I didn\'t force myself to stop, and ran slowly.'],['毎日練習したのに、結果は百位でした。','まいにち れんしゅう したのに、けっかは ひゃくいでした。','Even though I practised every day, I came 100th.'],['でも、ゴールでユキさんが待っていてくれて、うれしかったです。','でも、ゴールで ユキさんが まって いて くれて、うれしかったです。','But Yuki was waiting for me at the finish, and I was happy.']],q:[['Why was Haru late waking up?','The alarm didn\'t wake Haru','There was no alarm','Haru was ill'],['When will the race be cancelled?','If the rain is heavy','If it\'s hot','If few people come'],['What place did Haru come?','100th','1st','10th']]},
pq:[['かじの＿＿は、119ばんに でんわして ください。','ばあい',['ばあい','とき','ために'],'In case of fire, call 119.'],['りょうしゅうしょが ひつよう＿＿ ばあいは、いって ください。','な',['な','の','だ'],'If you need a receipt, please say so.'],['やくそく した＿＿、ユキさんは きませんでした。','のに',['のに','ので','のは'],'Even though we\'d agreed, Yuki didn\'t come.'],['きょうは にちようび＿＿のに、はたらきます。','な',['な','だ','の'],'Even though it\'s Sunday, I\'m working.'],['かいぎに まにあわない＿＿は、れんらく して ください。','ばあい',['ばあい','のに','ので'],'If you can\'t make the meeting, let us know.']]},
46:{v:`わたします|渡します|hand over
かえって きます|帰って 来ます|come back
でます|出ます|(a bus) leave
とどきます|届きます|be delivered, arrive
にゅうがくします|入学します|enter a school
そつぎょうします|卒業します|graduate
やきます|焼きます|bake, grill
やけます|焼けます|be baked, be grilled
るす|留守|being out, not at home
たくはいびん|宅配便|home delivery service
げんいん|原因|cause
こちら||my side, here
～の ところ|～の 所|around ~, the place of ~
はんとし|半年|half a year
ちょうど||just, exactly
たったいま|たった今|just now
ぐあい|具合|condition
どちらさまでしょうか|どちら様でしょうか|who is calling, please?
むかいます|向かいます|head for
おまたせしました|お待たせしました|sorry to keep you waiting`,
g:[{p:"V辞書形／Vて いる／Vた ところです",m:"Shows which stage an action is at. 辞書形 + ところ: just about to. ている + ところ: right in the middle of it. た + ところ: has only just finished.",ex:[["これから昼ごはんを食べるところです。","これから ひるごはんを たべる ところです。","I'm just about to have lunch."],["いま、レポートを書いているところです。","いま、レポートを かいて いる ところです。","I'm in the middle of writing a report."],["たった今、駅に着いたところです。","たったいま、えきに ついた ところです。","I've just this moment arrived at the station."]]},
{p:"Vた ばかりです",m:"\"Only just did ~\", from the speaker's feeling. The time can be minutes or months: what matters is that it still feels recent. ～たところ is only for a moment ago.",ex:[["先月、大学に入学したばかりです。","せんげつ、だいがくに にゅうがく した ばかりです。","I only started university last month."],["買ったばかりのカメラが壊れました。","かった ばかりの カメラが こわれました。","The camera I'd only just bought broke."]]},
{p:"普通形 はずです",m:"\"Should be ~\", \"is supposed to ~\": the speaker is sure because of a reason they know. な-adjectives use な, nouns use の.",ex:[["荷物はきょう届くはずです。","にもつは きょう とどく はずです。","The parcel should arrive today."],["ユキさんは来週、休みのはずです。","ユキさんは らいしゅう、やすみの はずです。","Yuki is supposed to be off next week."]]}],
st:{t:"とどかない にもつ",e:"The parcel that didn't come",s:[["ハルさんは半年前に大学を卒業したばかりです。","ハルさんは はんとし まえに だいがくを そつぎょう した ばかりです。","Haru graduated from university only half a year ago."],["きのう、ネットでくつを買いました。","きのう、ネットで くつを かいました。","Yesterday Haru bought shoes online."],["お店のメールによると、荷物はきょう届くはずです。","おみせの メールに よると、にもつは きょう とどく はずです。","The shop's email said the parcel should arrive today."],["でも、ハルさんは昼ごはんを食べに出かけるところでした。","でも、ハルさんは ひるごはんを たべに でかける ところでした。","But Haru was just about to go out for lunch."],["帰って来ると、ドアに宅配便の紙がありました。","かえって くると、ドアに たくはいびんの かみが ありました。","When Haru came back, there was a delivery note on the door."],["「留守でしたので、また来ます」と書いてありました。","「るすでしたので、また きます」と かいて ありました。","It said, \"You were out, so we'll come again.\""],["ハルさんはすぐ電話をかけました。","ハルさんは すぐ でんわを かけました。","Haru phoned straight away."],["係員：いま、そちらに向かっているところです。","かかりいん：いま、そちらに むかって いる ところです。","Staff: We're on our way to you right now."],["十分後、ちょうどパンが焼けたところで、ベルがなりました。","じゅっぷん ご、ちょうど パンが やけた ところで、ベルが なりました。","Ten minutes later, just as the bread finished baking, the bell rang."],["係員：お待たせしました。","かかりいん：おまたせしました。","Staff: Sorry to keep you waiting."]],q:[["When did Haru graduate?","Half a year ago","Last week","Five years ago"],["Why didn't Haru get the parcel at first?","Haru was out","The shop forgot","The address was wrong"],["What was ready when the bell rang?","The bread","The rice","The coffee"]]},
pq:[["いま、レポートを かいて いる＿＿です。","ところ",["ところ","ばかり","はず"],"I'm in the middle of writing a report."],["せんげつ、にゅうがく した＿＿です。","ばかり",["ばかり","ところ","はず"],"I only started school last month."],["にもつは きょう とどく＿＿です。","はず",["はず","ばかり","ところ"],"The parcel should arrive today."],["ユキさんは らいしゅう やすみ＿＿ はずです。","の",["の","な","だ"],"Yuki should be off next week."],["これから でかける＿＿です。","ところ",["ところ","ばかり","の"],"I'm just about to go out."]]},
47:{v:`ふきます|吹きます|(the wind) blow
もえます|燃えます|burn
なくなります|亡くなります|pass away
あつまります|集まります|gather
わかれます|別れます|part, break up
します||(a sound, smell, taste) be noticed
きびしい|厳しい|strict, severe
ひどい||terrible
こわい|怖い|frightening
じっけん|実験|experiment
データ||data
じんこう|人口|population
におい||smell
かがく|科学|science
いがく|医学|medical science
ぶんがく|文学|literature
パトカー||police car
きゅうきゅうしゃ|救急車|ambulance
さんせい|賛成|agreement
はんたい|反対|opposition
だんせい|男性|man
じょせい|女性|woman
どうも||it seems, somehow
～に よると||according to ~
こいびと|恋人|boyfriend, girlfriend
こんやくします|婚約します|get engaged
あいて|相手|partner
しりあいます|知り合います|get to know`,
g:[{p:"普通形 そうです（伝聞）",m:"\"I hear that ~\": passing on what you heard or read. It joins the plain form (雨が降るそうです), unlike the そうです of lesson 43, which joins the ます-stem and means \"looks like\".",ex:[["天気予報によると、あしたは雪が降るそうです。","てんきよほうに よると、あしたは ゆきが ふる そうです。","According to the forecast, it'll snow tomorrow."],["ユキさんは、来月結婚するそうです。","ユキさんは、らいげつ けっこん する そうです。","I hear Yuki is getting married next month."]]},
{p:"N に よると",m:"Names the source of the news, and is usually followed by ～そうです.",ex:[["新聞によると、人口が減っているそうです。","しんぶんに よると、じんこうが へって いる そうです。","According to the paper, the population is falling."]]},
{p:"普通形 ようです",m:"\"It seems ~\": the speaker's own guess from what they can see, hear or smell. な-adjectives use な, nouns use の. どうも often comes before it.",ex:[["人がたくさん集まっていますね。事故のようです。","ひとが たくさん あつまって いますね。じこの ようです。","Lots of people have gathered. It looks like an accident."],["どうもかぜをひいたようです。","どうも かぜを ひいた ようです。","I think I've caught a cold."]]},
{p:"音／声／におい／味 が します",m:"\"I can hear / smell / taste ~\": something reaches your senses by itself.",ex:[["いいにおいがしますね。","いい においが しますね。","Something smells good."]]}],
st:{t:"へんな におい",e:"A strange smell",s:[["夜、ハルさんの部屋で変なにおいがしました。","よる、ハルさんの へやで へんな においが しました。","One night, Haru noticed a strange smell in the room."],["外を見ると、人がたくさん集まっていました。","そとを みると、ひとが たくさん あつまって いました。","Looking outside, Haru saw a lot of people gathered."],["パトカーと救急車の音もしました。","パトカーと きゅうきゅうしゃの おとも しました。","There was the sound of police cars and ambulances too."],["どうも近くの店が燃えているようです。","どうも ちかくの みせが もえて いる ようです。","It seemed a nearby shop was on fire."],["風が強く吹いていて、怖かったです。","かぜが つよく ふいて いて、こわかったです。","The wind was blowing hard, and it was frightening."],["つぎの日、ユキさんから電話がありました。","つぎの ひ、ユキさんから でんわが ありました。","The next day, Yuki phoned."],["ユキ：ニュースによると、けがをした人はいないそうですよ。","ユキ：ニュースに よると、けがを した ひとは いない そうですよ。","Yuki: According to the news, nobody was hurt."],["ユキ：原因はまだわからないそうです。","ユキ：げんいんは まだ わからない そうです。","Yuki: They say the cause isn't known yet."],["ハルさんは安心しました。","ハルさんは あんしん しました。","Haru felt relieved."],["でも、その店のパンが大好きだったので、ひどいと思いました。","でも、その みせの パンが だいすきだったので、ひどいと おもいました。","But Haru had loved that shop's bread, so it felt terrible."]],q:[["What did Haru notice first?","A strange smell","A loud voice","A phone call"],["Where did Yuki's news come from?","The news","A neighbour","The shop owner"],["Was anyone hurt?","No, nobody","Yes, two people","Yes, the owner"]]},
pq:[["てんきよほうに よると、あしたは ゆきが ふる＿＿です。","そう",["そう","よう","はず"],"According to the forecast, it'll snow tomorrow."],["ひとが あつまって いますね。じこ＿＿ ようです。","の",["の","な","だ"],"It looks like an accident."],["しんぶん＿＿ よると、じんこうが へって いる そうです。","に",["に","で","を"],"According to the paper, the population is falling."],["いい においが＿＿ね。","します",["します","あります","なります"],"Something smells good."],["どうも かぜを ひいた＿＿です。","よう",["よう","そう","ばかり"],"I seem to have caught a cold."]]},
48:{v:`おろします|降ろします|drop off, let down
とどけます|届けます|deliver, hand in
せわを します|世話を します|look after
いやがります|嫌がります|be unwilling, dislike
じゅく|塾|cram school
せいと|生徒|pupil
ファイル||file
じゆうに|自由に|freely
～かん|～間|for ~ (a length of time)
おいそがしいですか|お忙しいですか|are you busy?
えいぎょう|営業|sales
それまでに||by then
かまいません|構いません|that's fine
たのしみます|楽しみます|enjoy
もともと||originally
～せいき|～世紀|~ century
かわりを します|代わりを します|take the place of
スピード||speed
きょうそうします|競争します|compete
サーカス||circus
げい|芸|trick, performance
うつくしい|美しい|beautiful
すがた|姿|figure, appearance
こころ|心|heart, mind
～に とって||for ~, to ~`,
g:[{p:"使役（させます）",m:"Causative: \"make or let someone do\". Group I: ない-form あ-sound + せます (行かせます). Group II: る → させます (食べさせます). します → させます, 来ます → 来させます.",ex:[["母は子どもに野菜を食べさせます。","ははは こどもに やさいを たべさせます。","The mother makes her child eat vegetables."],["先生は生徒を早く帰らせました。","せんせいは せいとを はやく かえらせました。","The teacher let the pupils go home early."]]},
{p:"N を Vさせます／N に N を Vさせます",m:"With a verb that has no object (行く, 帰る), the person takes を. With a verb that already has an object, the person takes に.",ex:[["娘を塾に行かせます。","むすめを じゅくに いかせます。","I send my daughter to cram school."],["息子に部屋を掃除させました。","むすこに へやを そうじ させました。","I had my son clean his room."]]},
{p:"Vさせて いただけませんか",m:"A polite way to ask for permission to do something yourself: \"Could you let me ~?\"",ex:[["きょうは早く帰らせていただけませんか。","きょうは はやく かえらせて いただけませんか。","Could you let me go home early today?"],["この写真を使わせていただけませんか。","この しゃしんを つかわせて いただけませんか。","Would you let me use this photo?"]]}],
st:{t:"はやく かえりたい",e:"Leaving early",s:[["ハルさんは営業の仕事をしています。","ハルさんは えいぎょうの しごとを して います。","Haru works in sales."],["きょうは、ユキさんの犬の世話をする約束がありました。","きょうは、ユキさんの いぬの せわを する やくそくが ありました。","Today Haru had promised to look after Yuki's dog."],["ハル：部長、お忙しいですか。","ハル：ぶちょう、おいそがしいですか。","Haru: Boss, are you busy?"],["ハル：きょうは四時に帰らせていただけませんか。","ハル：きょうは よじに かえらせて いただけませんか。","Haru: Could you let me leave at four today?"],["部長：このファイルを届けてくれれば、構いませんよ。","ぶちょう：この ファイルを とどけて くれれば、かまいませんよ。","Boss: That's fine, as long as you deliver this file."],["部長：それまでに、お願いします。","ぶちょう：それまでに、おねがい します。","Boss: Please do it before then."],["ハルさんはファイルを届けて、四時に会社を出ました。","ハルさんは ファイルを とどけて、よじに かいしゃを でました。","Haru delivered the file and left the office at four."],["ユキさんの犬は、散歩を嫌がりませんでした。","ユキさんの いぬは、さんぽを いやがりませんでした。","Yuki's dog didn't mind the walk at all."],["公園で犬を自由に走らせました。","こうえんで いぬを じゆうに はしらせました。","In the park, Haru let the dog run freely."],["ハルさんにとって、楽しい一時間でした。","ハルさんに とって、たのしい いちじかんでした。","For Haru, it was a fun hour."]],q:[["Why did Haru want to leave early?","To look after Yuki's dog","To go to the doctor","To meet a friend"],["What did the boss ask Haru to do first?","Deliver a file","Call a client","Write a report"],["What did Haru let the dog do?","Run freely in the park","Sleep at home","Eat a cake"]]},
pq:[["ははは こどもに やさいを たべ＿＿ます。","させ",["させ","られ","て"],"The mother makes her child eat vegetables."],["むすめ＿＿ じゅくに いかせます。","を",["を","に","が"],"I send my daughter to cram school."],["むすこ＿＿ へやを そうじ させました。","に",["に","を","で"],"I had my son clean his room."],["きょうは はやく かえらせて＿＿。","いただけませんか",["いただけませんか","くださいました","あげませんか"],"Could you let me go home early today?"],["いぬを じゆうに はしら＿＿ました。","せ",["せ","れ","させ"],"I let the dog run freely."]]},
49:{v:`りようします|利用します|use
つとめます|勤めます|work for
かけます||sit (on a chair)
すごします|過ごします|spend (time)
いらっしゃいます||be, go, come (respectful)
めしあがります|召し上がります|eat, drink (respectful)
おっしゃいます||say (respectful)
なさいます||do (respectful)
ごらんに なります|ご覧に なります|see (respectful)
ごぞんじです|ご存じです|know (respectful)
あいさつ||greeting, speech
りょかん|旅館|Japanese inn
バスてい|バス停|bus stop
おくさま|奥様|(someone's) wife
～さま|～様|Mr. or Ms. ~ (respectful)
たまに||once in a while
どなたでも||anyone
～と いいます||be called ~
こうし|講師|lecturer
さくひん|作品|work (of art)
じゅしょうします|受賞します|win a prize
せかいてきに|世界的に|worldwide
さっか|作家|writer
ちょうなん|長男|eldest son`,
g:[{p:"尊敬語：お Vます-stem に なります",m:"Respectful language raises the person doing the action (a teacher, a guest, a customer). The everyday pattern is お + ます-stem + に なります: お帰りになります.",ex:[["社長はもうお帰りになりました。","しゃちょうは もう おかえりに なりました。","The president has already gone home."],["先生は何時にお着きになりますか。","せんせいは なんじに おつきに なりますか。","What time will you arrive, sir?"]]},
{p:"尊敬語：受身形と同じ形（～れます／～られます）",m:"The passive form can also show respect: 読まれます, 来られます. It is a little lighter than お～に なります.",ex:[["部長はあしたから出張されます。","ぶちょうは あしたから しゅっちょう されます。","The manager goes on a business trip from tomorrow."]]},
{p:"特別な尊敬語",m:"Some verbs have their own respectful word: いらっしゃいます (いる、行く、来る), 召し上がります (食べる、飲む), おっしゃいます (言う), なさいます (する), ご覧に なります (見る), ご存じです (知って いる).",ex:[["先生、何を召し上がりますか。","せんせい、なにを めしあがりますか。","Sensei, what would you like to eat?"],["この本をご覧になりましたか。","この ほんを ごらんに なりましたか。","Have you seen this book?"]]},
{p:"お Vます-stem ください",m:"A polite request to a customer or a superior: お待ちください, お掛けください.",ex:[["こちらにお掛けください。","こちらに おかけ ください。","Please have a seat here."]]}],
st:{t:"さっかの こうえん",e:"The writer's talk",s:[["きょうは、世界的に有名な作家の話を聞く日です。","きょうは、せかいてきに ゆうめいな さっかの はなしを きく ひです。","Today Haru will hear a talk by a world-famous writer."],["係員：みなさま、こちらにお掛けください。","かかりいん：みなさま、こちらに おかけ ください。","Staff: Everyone, please take a seat here."],["係員：先生はもうすぐいらっしゃいます。","かかりいん：せんせいは もうすぐ いらっしゃいます。","Staff: The writer will be here shortly."],["先生は去年、大きい賞を受賞されました。","せんせいは きょねん、おおきい しょうを じゅしょう されました。","Last year the writer won a big prize."],["先生は京都の旅館で長男とお過ごしになったそうです。","せんせいは きょうとの りょかんで ちょうなんと おすごしに なった そうです。","They say the writer spent time with their eldest son at an inn in Kyoto."],["先生：たまに、旅館で作品を書きます。","せんせい：たまに、りょかんで さくひんを かきます。","Writer: Now and then, I write at an inn."],["先生：ご存じですか。静かな場所は、心を自由にします。","せんせい：ごぞんじですか。しずかな ばしょは、こころを じゆうに します。","Writer: Did you know? A quiet place sets the mind free."],["話のあと、先生はお茶を召し上がりました。","はなしの あと、せんせいは おちゃを めしあがりました。","After the talk, the writer had some tea."],["ハル：先生、写真を撮らせていただけませんか。","ハル：せんせい、しゃしんを とらせて いただけませんか。","Haru: Sensei, may I take a photo?"],["先生：どうぞ。どなたでも構いませんよ。","せんせい：どうぞ。どなたでも かまいませんよ。","Writer: Go ahead. Anyone is welcome to."]],q:[["What did the writer win last year?","A big prize","A trip","A house"],["Where does the writer sometimes write?","At an inn","At a café","At school"],["What did Haru ask to do?","Take a photo","Ask a question","Buy a book"]]},
pq:[["しゃちょうは もう お かえり＿＿ なりました。","に",["に","を","が"],"The president has already gone home."],["せんせい、なにを＿＿か。","めしあがります",["めしあがります","いただきます","まいります"],"Sensei, what would you like to eat?"],["この ほんを＿＿に なりましたか。","ごらん",["ごらん","はいけん","ごぞんじ"],"Have you seen this book?"],["こちらに おかけ＿＿。","ください",["ください","します","いたします"],"Please have a seat here."],["ぶちょうは あしたから しゅっちょう＿＿。","されます",["されます","いたします","させます"],"The manager goes on a business trip from tomorrow."]]},
50:{v:`まいります|参ります|go, come (humble)
おります||be (humble)
いただきます||eat, drink, receive (humble)
もうします|申します|say, be called (humble)
いたします||do (humble)
はいけんします|拝見します|see (humble)
ぞんじます|存じます|know (humble)
うかがいます|伺います|ask, visit (humble)
おめに かかります|お目に かかります|meet (humble)
いれます||make (coffee, tea)
よういします|用意します|prepare
わたくし|私|I (formal)
ガイド||guide
メールアドレス||email address
スケジュール||schedule
さらいしゅう|再来週|the week after next
さらいげつ|再来月|the month after next
さらいねん|再来年|the year after next
はじめに|初めに|first of all
きんちょうします|緊張します|get nervous
しょうきん|賞金|prize money
きりん||giraffe
ころ||time, days (when ~)
かないます||(a dream) come true
おうえんします|応援します|cheer on, support
こころから|心から|from the bottom of my heart
かんしゃします|感謝します|be grateful`,
g:[{p:"謙譲語：お Vます-stem します／ご N します",m:"Humble language lowers your own action toward the other person. お + ます-stem + します (お持ちします), or ご + a する-noun + します (ご案内します).",ex:[["荷物をお持ちしましょうか。","にもつを おもち しましょうか。","Shall I carry your bags?"],["会議室へご案内します。","かいぎしつへ ごあんない します。","I'll show you to the meeting room."]]},
{p:"特別な謙譲語",m:"Some verbs have their own humble word: 参ります (行く、来る), おります (いる), いただきます (食べる、飲む、もらう), 申します (言う), いたします (する), 拝見します (見る), 存じます (知る), 伺います (聞く、訪ねる), お目に かかります (会う).",ex:[["わたくしはハルと申します。","わたくしは ハルと もうします。","My name is Haru."],["あした、そちらに伺います。","あした、そちらに うかがいます。","I'll visit you tomorrow."],["お手紙を拝見しました。","おてがみを はいけん しました。","I read your letter."]]},
{p:"丁寧語：ございます／でございます",m:"ございます is a polite あります, and でございます a polite です. Shops and hotels use them all the time.",ex:[["お手洗いはあちらでございます。","おてあらいは あちらで ございます。","The toilets are over there."]]}],
st:{t:"スピーチ",e:"The speech",s:[["ハルさんは日本語のスピーチ大会で一位になりました。","ハルさんは にほんごの スピーチ たいかいで いちいに なりました。","Haru came first in a Japanese speech contest."],["きょうは、その賞金をいただく日です。","きょうは、その しょうきんを いただく ひです。","Today is the day Haru receives the prize money."],["ハルさんは朝から緊張していました。","ハルさんは あさから きんちょう して いました。","Haru had been nervous since morning."],["ハル：みなさま、初めまして。ハルと申します。","ハル：みなさま、はじめまして。ハルと もうします。","Haru: Hello, everyone. My name is Haru."],["ハル：子どものころから、この日を夢に見ておりました。","ハル：こどもの ころから、この ひを ゆめに みて おりました。","Haru: I've dreamed of this day since I was a child."],["ハル：きょう、その夢がかないました。","ハル：きょう、その ゆめが かないました。","Haru: Today, that dream came true."],["ハル：いつも応援してくださったみなさまに、心から感謝いたします。","ハル：いつも おうえん して くださった みなさまに、こころから かんしゃ いたします。","Haru: I'm truly grateful to everyone who always supported me."],["ハル：再来年は、もっと上手になって、また参ります。","ハル：さらいねんは、もっと じょうずに なって、また まいります。","Haru: The year after next, I'll come back even better."],["スピーチのあと、ユキさんが花をくれました。","スピーチの あと、ユキさんが はなを くれました。","After the speech, Yuki gave Haru some flowers."],["ユキ：おめでとうございます。すばらしかったですよ。","ユキ：おめでとう ございます。すばらしかったですよ。","Yuki: Congratulations. That was wonderful."]],q:[["What place did Haru get?","First","Second","Tenth"],["How did Haru feel in the morning?","Nervous","Sleepy","Angry"],["When will Haru come back?","The year after next","Next week","Next month"]]},
pq:[["わたくしは ハルと＿＿。","もうします",["もうします","おっしゃいます","いいます"],"My name is Haru."],["あした、そちらに＿＿。","うかがいます",["うかがいます","いらっしゃいます","めしあがります"],"I'll visit you tomorrow."],["にもつを お もち＿＿か。","しましょう",["しましょう","なりましょう","くださいましょう"],"Shall I carry your bags?"],["おてがみを＿＿ しました。","はいけん",["はいけん","ごらん","ごぞんじ"],"I read your letter."],["おてあらいは あちら＿＿ ございます。","で",["で","に","が"],"The toilets are over there."]]},
51:{v:`まよいます|迷います|get lost; be unsure (which to pick)
せんぱい|先輩|senior (at school or work)
まるで||just like, as if
あかるい|明るい|cheerful (personality)
みずうみ|湖|lake
めざします|目指します|aim for
いのち|命|life
たたみ|畳|tatami mat
ざぶとん|座布団|floor cushion
ゆか|床|floor
せいざ|正座|sitting formally on your knees
おじぎ||bow
けってん|欠点|fault, weak point
にあいます|似合います|suit, look good on
ないよう|内容|content
ひょうげん|表現|expression
でんとうてき［な］|伝統的［な］|traditional
じっさいに|実際に|actually, in practice
ふだん||usually
なんとか|何とか|somehow
しょうがくきん|奨学金|scholarship
すいせんじょう|推薦状|letter of recommendation
こうりゅう|交流|exchange, mixing with people
ことわります|断ります|refuse, turn down
ひきうけます|引き受けます|take on (a job or request)
いんしょう|印象|impression
すまい|住まい|home, where you live
かさねます|重ねます|stack, pile up
すあし|素足|bare feet
こきゅうします|呼吸します|breathe
しっけ|湿気|humidity, damp
かいてき［な］|快適［な］|comfortable
せいけつ［な］|清潔［な］|clean, hygienic
いま|居間|living room
にちじょうせいかつ|日常生活|daily life`,
g:[{p:"～ていただけないでしょうか／～てもらえないでしょうか",m:"Very polite ways to ask a favour. From plain to most polite: ～てもらえませんか, ～ていただけませんか, ～てもらえないでしょうか, ～ていただけないでしょうか. Use the last ones with a teacher, a boss or someone you don't know well.",ex:[["推薦状を書いていただけないでしょうか。","すいせんじょうを かいて いただけないでしょうか。","Would you possibly be able to write me a letter of recommendation?"],["ちょっと手伝ってもらえませんか。","ちょっと てつだって もらえませんか。","Could you help me a little?"]]},
{p:"～のようだ／～のような N／～のように V",m:"Compares one thing to another: \"like ~\". It often comes with まるで (\"just like\"). のような goes before a noun, のように before a verb or adjective.",ex:[["あの湖はまるで海のようだ。","あの みずうみは まるで うみの ようだ。","That lake is just like a sea."],["先輩のような人になりたいです。","せんぱいの ような ひとに なりたいです。","I want to become someone like my senior."],["子どものように笑いました。","こどもの ように わらいました。","Laughed like a child."]]},
{p:"V 辞書形 ＋ こと は／が／を",m:"こと turns a verb phrase into a noun, so it can take は, が or を like any noun.",ex:[["畳の上で正座することは、むずかしいです。","たたみの うえで せいざ する ことは、むずかしいです。","Sitting formally on tatami is hard."],["人と話すことが好きです。","ひとと はなす ことが すきです。","I like talking with people."]]},
{p:"A を B と言う",m:"\"A is called B\". Use it to give the name of something.",ex:[["日本の伝統的な床を畳と言います。","にほんの でんとうてきな ゆかを たたみと いいます。","Japan's traditional floor is called tatami."],["一月一日に神社へ行くことを初詣でと言います。","いちがつ ついたちに じんじゃへ いく ことを はつもうでと いいます。","Going to a shrine on January 1 is called hatsumode."]]},
{p:"N1 という N2",m:"\"An N2 called N1\". Use it when the listener may not know the name.",ex:[["「タタミゼ」という言葉を知っていますか。","「タタミゼ」という ことばを しって いますか。","Do you know the word \"tatamise\"?"],["さくら町という所に住んでいます。","さくらまちと いう ところに すんで います。","I live in a place called Sakura-machi."]]},
{p:"いつ／どこ／何／だれ／どんなに ～ても",m:"Question word + ても means \"no matter when / where / what / who / how much\". The result doesn't change.",ex:[["どんなに練習しても、正座はできません。","どんなに れんしゅう しても、せいざは できません。","No matter how much I practise, I can't sit formally."],["何を着ても似合いますね。","なにを きても にあいますね。","Whatever you wear suits you."]]},
{p:"N1 じゃなくて、N2",m:"\"Not N1 but N2\". It corrects or makes clear which one you mean.",ex:[["ベッドじゃなくて、ふとんで寝ています。","ベッドじゃ なくて、ふとんで ねて います。","I sleep on a futon, not a bed."]]},
{p:"…のだ／…のではない",m:"のだ (んです when speaking) explains a reason or the real situation. のではない says \"it isn't that ~\".",ex:[["遅れてすみません。道に迷ったんです。","おくれて すみません。みちに まよったんです。","Sorry I'm late. I got lost."],["きらいなのではない。少しこわいのだ。","きらいなのでは ない。すこし こわいのだ。","It's not that I dislike it. I'm a little scared."]]},
{p:"何＋助数詞＋も／何＋助数詞＋でも",m:"何枚も, 何回も, 何人も mean \"many sheets / many times / many people\". With でも it means \"any number\": 何回でも = \"as many times as you like\".",ex:[["座布団を何枚も重ねました。","ざぶとんを なんまいも かさねました。","I stacked up lots of floor cushions."],["分からなかったら、何回でも聞いてください。","わからなかったら、なんかいでも きいて ください。","If you don't understand, ask as many times as you like."]]}],
st:{t:"たたみの いえ",e:"The tatami house",s:[["ハルさんは四月から、古い日本の家に住んでいます。","ハルさんは しがつから、ふるい にほんの いえに すんで います。","Since April, Haru has been living in an old Japanese house."],["居間の床には、畳が何枚もしいてあります。","いまの ゆかには、たたみが なんまいも しいて あります。","Lots of tatami mats are laid on the living room floor."],["先輩のユキさんが言いました。","せんぱいの ユキさんが いいました。","Haru's senior, Yuki, said:"],["ユキ：畳はまるで呼吸している床のようなんだよ。","ユキ：たたみは まるで こきゅう して いる ゆかの ようなんだよ。","Yuki: Tatami is like a floor that breathes."],["ユキ：湿気を取ってくれるから、夏も快適なんだ。","ユキ：しっけを とって くれるから、なつも かいてきなんだ。","Yuki: It takes the damp out of the air, so it's comfortable even in summer."],["ハルさんは素足で畳の上を歩くことが好きになりました。","ハルさんは すあしで たたみの うえを あるく ことが すきに なりました。","Haru came to love walking on the tatami in bare feet."],["でも、正座はどんなに練習しても、五分で足がいたくなります。","でも、せいざは どんなに れんしゅう しても、ごふんで あしが いたく なります。","But however much Haru practises, sitting formally makes Haru's legs hurt in five minutes."],["ある日、ハルさんは奨学金にもうしこむことにしました。","あるひ、ハルさんは しょうがくきんに もうしこむ ことに しました。","One day, Haru decided to apply for a scholarship."],["ハル：先輩、推薦状を書いていただけないでしょうか。","ハル：せんぱい、すいせんじょうを かいて いただけないでしょうか。","Haru: Yuki, would you possibly be able to write me a letter of recommendation?"],["ユキ：いいよ。わたしでよければ、引き受けるよ。","ユキ：いいよ。わたしで よければ、ひきうけるよ。","Yuki: Sure. If I'll do, I'll take it on."],["ユキ：ハルさんは明るくて、まじめな人という印象だからね。","ユキ：ハルさんは あかるくて、まじめな ひとと いう いんしょうだからね。","Yuki: You give the impression of a cheerful, serious person, after all."],["ハル：ありがとうございます。じつは、大学院を目指しているんです。","ハル：ありがとう ございます。じつは、だいがくいんを めざして いるんです。","Haru: Thank you. The truth is, I'm aiming for graduate school."]],q:[["What is on the living room floor?","Tatami mats","A carpet","Wooden boards"],["What does Haru find hard?","Sitting formally","Walking in bare feet","Sleeping on a futon"],["What does Haru ask Yuki to write?","A letter of recommendation","A New Year card","A speech"]]},
pq:[["すいせんじょうを かいて いただけない＿＿か。","でしょう",["でしょう","ます","です"],"Would you possibly be able to write a letter of recommendation?"],["あの みずうみは まるで うみの＿＿だ。","よう",["よう","そう","らしい"],"That lake is just like a sea."],["にほんの でんとうてきな ゆかを たたみ＿＿ いいます。","と",["と","を","が"],"Japan's traditional floor is called tatami."],["どんなに れんしゅう し＿＿、せいざは できません。","ても",["ても","たら","ので"],"No matter how much I practise, I can't sit formally."],["ベッド＿＿、ふとんで ねて います。","じゃ なくて",["じゃ なくて","だから","でも"],"I sleep on a futon, not a bed."]]},
52:{v:`ふきます||wipe (glass)
けっか|結果|result
がいらいご|外来語|loanword (word from another language)
まもります|守ります|protect
ゆうびん|郵便|post, mail
えいよう|栄養|nutrition
カロリー||calories
かんきょう|環境|environment
アポ||appointment (short for アポイントメント)
しょうエネ|省エネ|energy saving
がくしゅうします|学習します|learn, study
きじ|記事|article
わけます|分けます|sort, separate (rubbish)
うわさ||rumour
あたり|辺り|area, around here
じけん|事件|incident, crime
ほします|干します|hang out to dry
いがい|以外|except, other than
ほんもの|本物|the real thing
とびます|飛びます|fly
しかくい|四角い|square
うで|腕|arm
ふるさと||hometown
はなしかけます|話しかけます|talk to, speak to
こうじ|工事|construction work
きゅうじつ|休日|day off, holiday
だんすい|断水|water cut-off
にがて［な］|苦手［な］|not good at
まぎらわしい|紛らわしい|confusing, easy to mix up
せいかく［な］|正確［な］|accurate
ひっしゃ|筆者|writer (of a text)
うちゅうじん|宇宙人|alien
まったく|全く|completely, (not) at all
ゆうじん|友人|friend
たとえば|例えば|for example
ばあい|場合|case, situation
ぶんしょう|文章|text, writing
くらべます|比べます|compare`,
g:[{p:"V たら、～た",m:"\"When I did A, I found B\" or \"when I did A, B happened\". The second part is something the speaker found out or did not expect, so it is in the past.",ex:[["辞書で調べたら、意味が分かりました。","じしょで しらべたら、いみが わかりました。","When I looked it up in the dictionary, I understood the meaning."],["窓を開けたら、雪がふっていた。","まどを あけたら、ゆきが ふって いた。","When I opened the window, it was snowing."]]},
{p:"～というのは ～のことだ／～ということだ",m:"Explains what a word or a statement means. Use のことだ after a noun, ということだ after a sentence.",ex:[["アポというのは、会う約束のことです。","アポと いうのは、あう やくそくの ことです。","\"Apo\" means an appointment to meet."],["「断水」というのは、水が出ないということです。","「だんすい」と いうのは、みずが でないと いう ことです。","\"Dansui\" means the water won't come out."]]},
{p:"文 という N",m:"Puts a whole sentence in front of a noun such as 話, うわさ, 記事 or 意見 to say what it is about.",ex:[["駅の近くで事件があったといううわさを聞きました。","えきの ちかくで じけんが あったと いう うわさを ききました。","I heard a rumour that there was an incident near the station."],["来月工事が始まるという知らせが来ました。","らいげつ こうじが はじまると いう しらせが きました。","A notice came saying the construction work starts next month."]]},
{p:"V ように 言う／注意する／伝える／頼む",m:"Reports an order or a request without quoting it word for word: \"told / warned / asked someone to ~\". Use ないように for \"not to ~\".",ex:[["先生は学生に、毎日漢字を書くように言いました。","せんせいは がくせいに、まいにち かんじを かくように いいました。","The teacher told the students to write kanji every day."],["弟に、遅れないように注意しました。","おとうとに、おくれないように ちゅうい しました。","I warned my younger brother not to be late."],["田中さんに、あした電話するように伝えてください。","たなかさんに、あした でんわ するように つたえて ください。","Please tell Tanaka to call tomorrow."]]},
{p:"～みたいだ／～みたいな N／～みたいに V",m:"The casual form of ようだ. It means \"looks like ~\" or \"just like ~\". It comes straight after a noun (no の).",ex:[["あの人は宇宙人みたいだ。","あの ひとは うちゅうじん みたいだ。","That person is like an alien."],["本物みたいなロボットですね。","ほんもの みたいな ロボットですね。","It's a robot that looks like the real thing."],["鳥みたいに空を飛びたい。","とり みたいに そらを とびたい。","I want to fly in the sky like a bird."]]},
{p:"～ところ（お忙しいところ）",m:"ところ can mean \"at a time when ~\". お忙しいところ、すみません is a polite way to start when you interrupt a busy person.",ex:[["お忙しいところ、すみません。少しよろしいですか。","おいそがしい ところ、すみません。すこし よろしいですか。","Sorry to bother you when you're busy. Do you have a moment?"]]}],
st:{t:"アポって なに？",e:"What does \"apo\" mean?",s:[["ハルさんは会社でアルバイトを始めました。","ハルさんは かいしゃで アルバイトを はじめました。","Haru started a part-time job at a company."],["ある朝、先輩が言いました。","あるあさ、せんぱいが いいました。","One morning, a senior colleague said:"],["先輩：あしたの十時にアポがあるから、準備しておいてね。","せんぱい：あしたの じゅうじに アポが あるから、じゅんび して おいてね。","Senior: There's an apo at ten tomorrow, so get ready for it."],["ハルさんは「アポ」という言葉が分かりませんでした。","ハルさんは「アポ」と いう ことばが わかりませんでした。","Haru didn't know the word \"apo\"."],["先輩に聞いたら、「アポというのは、会う約束のことだよ」と教えてくれました。","せんぱいに きいたら、「アポと いうのは、あう やくそくの ことだよ」と おしえて くれました。","When Haru asked, the senior explained, \"Apo means an appointment to meet.\""],["先輩は、分からない言葉はメモするように言いました。","せんぱいは、わからない ことばは メモ するように いいました。","The senior told Haru to write down any words Haru didn't know."],["家に帰ってメモを見たら、外来語が二十もありました。","いえに かえって メモを みたら、がいらいごが にじゅうも ありました。","When Haru got home and looked at the notes, there were twenty loanwords."],["「省エネ」「エコ」「プレゼン」……まるで宇宙人の言葉みたいです。","「しょうエネ」「エコ」「プレゼン」……まるで うちゅうじんの ことばみたいです。","\"Shou-ene\", \"eko\", \"purezen\"... they sound like words from outer space."],["ハルさんは外来語が苦手です。","ハルさんは がいらいごが にがてです。","Haru is not good with loanwords."],["でも、例えばアポは短くて便利だと思いました。","でも、たとえば アポは みじかくて べんりだと おもいました。","But Haru thought a word like \"apo\" was short and handy."],["次の日、ハルさんは「アポの準備ができました」と言いました。","つぎの ひ、ハルさんは「アポの じゅんびが できました」と いいました。","The next day, Haru said, \"I'm ready for the apo.\""],["先輩：ハルさん、本物の会社員みたいだね。","せんぱい：ハルさん、ほんものの かいしゃいん みたいだね。","Senior: Haru, you sound like a real office worker."]],q:[["What does \"apo\" mean?","An appointment","A report","A lunch break"],["How many loanwords were in Haru's notes?","Twenty","Two","Twelve"],["What did the senior tell Haru to do?","Write down unknown words","Buy a dictionary","Go home early"]]},
pq:[["じしょで しらべ＿＿、いみが わかりました。","たら",["たら","ても","ながら"],"When I looked it up, I understood the meaning."],["アポと いうのは、あう やくそくの＿＿です。","こと",["こと","もの","ところ"],"\"Apo\" means an appointment to meet."],["せんせいは まいにち かんじを かく＿＿ いいました。","ように",["ように","ために","ことに"],"The teacher told us to write kanji every day."],["あの ひとは うちゅうじん＿＿だ。","みたい",["みたい","そう","らしく"],"That person is like an alien."],["じけんが あった＿＿ うわさを ききました。","という",["という","ように","ことは"],"I heard a rumour that there was an incident."]]},
53:{v:`たんとうします|担当します|be in charge of
アルバイトさき|アルバイト先|part-time workplace
てんちょう|店長|store manager
けんしゅう|研修|training
はなしあいます|話し合います|discuss
つうきんします|通勤します|commute
へらします|減らします|reduce
ひっこします|引っ越します|move (house)
かてい|家庭|household, family
じじょう|事情|circumstances
ようちえん|幼稚園|kindergarten
ひるねします|昼寝します|take a nap
きこくします|帰国します|return to one's country
しんせいひん|新製品|new product
はっぴょうかい|発表会|recital, presentation
けいき|景気|economic conditions
もり|森|forest
ようぼう|要望|request, demand
おとなしい||quiet, gentle
しゃべります||talk, chat
ひしょ|秘書|secretary
きょうじゅ|教授|professor
わざわざ||go out of one's way, deliberately
できれば||if possible
へんこうします|変更します|change, modify
きゅうよう|急用|urgent matter
きにします|気にします|worry about, mind
とりひきさき|取引先|client, business partner
じゅうたい|渋滞|traffic jam
しゅんかん|瞬間|moment, instant
いしき|意識|consciousness, awareness
ちょうさ|調査|survey, investigation
けいこう|傾向|tendency, trend
さけます|避けます|avoid
ひかんてき［な］|悲観的［な］|pessimistic
しあわせ［な］|幸せ［な］|happy, happiness
かんじます|感じます|feel
ねぼうします|寝坊します|oversleep
きけん［な］|危険［な］|dangerous, danger
ねがお|寝顔|sleeping face`,
g:[{p:"V させて もらえませんか／いただけませんか／いただけないでしょうか",m:"A polite way to ask permission for yourself: \"Could you let me ~?\" The causative form (させて) shows that you are the one who wants to do it.",ex:[["来週の研修、休ませていただけないでしょうか。","らいしゅうの けんしゅう、やすませて いただけないでしょうか。","Could you let me miss next week's training?"],["この資料、少し見させてもらえませんか。","この しりょう、すこし みさせて もらえませんか。","Could you let me look at this document for a moment?"]]},
{p:"～ことにする／～ことにしている",m:"ことにする: you decide to do something. ことにしている: a rule or habit you made for yourself.",ex:[["渋滞を避けて、電車で通勤することにしました。","じゅうたいを さけて、でんしゃで つうきん する ことに しました。","I decided to avoid the traffic and commute by train."],["毎晩十一時に寝ることにしています。","まいばん じゅういちじに ねる ことに して います。","I make it a rule to go to bed at eleven every night."]]},
{p:"～ことになる／～ことになっている",m:"ことになる: something was decided, not by you alone (by the company, by circumstances). ことになっている: a rule or a plan that is already set.",ex:[["来月、大阪に引っ越すことになりました。","らいげつ、おおさかに ひっこす ことに なりました。","It has been decided that I'll move to Osaka next month."],["この部屋ではしゃべらないことになっています。","この へやでは しゃべらない ことに なって います。","The rule is that you don't talk in this room."]]},
{p:"～てほしい／～ないでほしい",m:"Says what you want someone else to do (or not do). The person you want it from takes に.",ex:[["店長に、もっと休みを取ってほしいです。","てんちょうに、もっと やすみを とって ほしいです。","I want the manager to take more time off."],["そんなに気にしないでほしい。","そんなに きに しないで ほしい。","I don't want you to worry about it so much."]]},
{p:"～そうな N／～そうに V",m:"そう (looks like) can act as a na-adjective: そうな before a noun, そうに before a verb.",ex:[["幸せそうな寝顔ですね。","しあわせそうな ねがおですね。","What a happy-looking sleeping face."],["子どもたちは楽しそうに遊んでいます。","こどもたちは たのしそうに あそんで います。","The children are playing happily."]]},
{p:"～なさそう",m:"\"Doesn't look ~\". Use なさそう after the ない form of adjectives (よくない → よくなさそう) and after ない itself.",ex:[["あの人はあまり元気がなさそうです。","あの ひとは あまり げんきが なさそうです。","That person doesn't look very well."],["この仕事は難しくなさそうだ。","この しごとは むずかしく なさそうだ。","This job doesn't look difficult."]]},
{p:"V ます形＋そうもない",m:"\"There's no sign it will ~\" or \"It doesn't look like it will happen\".",ex:[["雨はやみそうもない。","あめは やみそうも ない。","The rain doesn't look like it will stop."],["今日中に終わりそうもありません。","きょうじゅうに おわりそうも ありません。","It doesn't look like I'll finish today."]]},
{p:"V たあと、…",m:"\"After ~, ...\". The second part happens after the first one.",ex:[["昼ご飯を食べたあと、少し昼寝します。","ひるごはんを たべた あと、すこし ひるね します。","After lunch, I take a short nap."]]}],
st:{t:"てんちょうへの おねがい",e:"A request to the manager",s:[["ハルさんのアルバイト先は駅の近くの店です。","ハルさんの アルバイトさきは えきの ちかくの みせです。","Haru's part-time job is at a shop near the station."],["来週、大学で発表会があることになりました。","らいしゅう、だいがくで はっぴょうかいが ある ことに なりました。","It turned out that there will be a presentation at the university next week."],["でも、その日はアルバイトの日です。","でも、その ひは アルバイトの ひです。","But that day is a work day."],["ハルさんは店長と話し合うことにしました。","ハルさんは てんちょうと はなしあう ことに しました。","Haru decided to talk it over with the manager."],["ハル：すみません。できれば、来週の火曜日を休ませていただけないでしょうか。","ハル：すみません。できれば、らいしゅうの かようびを やすませて いただけないでしょうか。","Haru: Excuse me. If possible, could you let me take next Tuesday off?"],["店長は少し困ったような顔をしました。","てんちょうは すこし こまったような かおを しました。","The manager looked a little troubled."],["その日は新製品の研修があることになっているからです。","その ひは しんせいひんの けんしゅうが ある ことに なって いるからです。","That's because a training session on a new product is already planned for that day."],["でも、店長はやさしく言いました。","でも、てんちょうは やさしく いいました。","But the manager said kindly:"],["店長：大学の事情なら、しかたないね。気にしないでほしい。","てんちょう：だいがくの じじょうなら、しかたないね。きに しないで ほしい。","Manager: If it's for university, it can't be helped. Don't worry about it."],["研修のあと、ユキさんが内容を教えてくれることになりました。","けんしゅうの あと、ユキさんが ないようを おしえて くれる ことに なりました。","It was arranged that Yuki would tell Haru what was covered after the training."],["ハルさんはとても幸せそうに「ありがとうございます」と言いました。","ハルさんは とても しあわせそうに「ありがとう ございます」と いいました。","Haru said \"thank you very much\" looking very happy."],["発表会の準備は、今週中に終わりそうもありませんが……がんばります！","はっぴょうかいの じゅんびは、こんしゅうじゅうに おわりそうも ありませんが……がんばります！","The presentation prep doesn't look like it will be done this week... but Haru will do their best!"]],q:[["Why did Haru want a day off?","A presentation at university","A family trip","Moving house"],["What was planned at the shop that day?","Training on a new product","A sale","A party"],["Who will tell Haru about the training?","Yuki","The manager","The professor"]]},
pq:[["らいしゅう、やすま＿＿ いただけないでしょうか。","せて",["せて","れて","って"],"Could you let me take next week off?"],["でんしゃで つうきん する ことに＿＿。","しました",["しました","なりました","いました"],"I decided to commute by train."],["きに しないで＿＿。","ほしい",["ほしい","ください","みたい"],"I don't want you to worry about it."],["あめは やみ＿＿ ない。","そうも",["そうも","ようも","らしく"],"The rain doesn't look like it will stop."],["あの ひとは げんきが＿＿です。","なさそう",["なさそう","ないそう","なそう"],"That person doesn't look well."]]},
54:{v:`けんさします|検査します|inspect, examine
のうりょく|能力|ability
めが さめます|目が覚めます|wake up
ちょうれい|朝礼|morning meeting
けいご|敬語|polite (honorific) language
かんそうぶん|感想文|written impressions, essay
うんどうじょう|運動場|sports ground
いたずら||mischief, prank
うつくしい|美しい|beautiful
せいき|世紀|century
へいわ［な］|平和［な］|peaceful, peace
ひとびと|人々|people
ねがいます|願います|wish, hope
かきかえます|書き換えます|rewrite
もともと||originally
わかもの|若者|young people
ふかい|深い|deep
さまざま［な］||various
くるしい|苦しい|hard, painful
せいかく|性格|personality
にんきもの|人気者|popular person
ふあん［な］|不安［な］|anxious, uneasy
かみなり|雷|thunder
ざんねん［な］|残念［な］|disappointing, a pity
みとめます|認めます|admit, recognise
げんじつ|現実|reality
しゅと|首都|capital city
でんごん|伝言|message (passed on)
るすばんでんわ|留守番電話|answering machine, voicemail
とりけします|取り消します|cancel
うりきれ|売り切れ|sold out
あんないじょう|案内状|notice, invitation letter
じだい|時代|era, period
しつれい［な］|失礼［な］|rude
すすめます|勧めます|recommend
はらを たてます|腹を立てます|get angry
あじわいます|味わいます|taste, savour
つなぎます||connect
だいきらい［な］|大嫌い［な］|hate, really dislike
しつこい||persistent, pushy
ぜんいん|全員|everyone
しんせき|親せき|relatives
もうしでます|申し出ます|offer, propose
けっきょく|結局|in the end
さっそく|早速|right away
りょうきん|料金|fee, charge`,
g:[{p:"…ということだ（伝聞）",m:"Passes on what you heard or read: \"I hear that ~\" or \"they say ~\". It is a little formal.",ex:[["天気予報によると、午後は雷が鳴るということです。","てんきよほうに よると、ごごは かみなりが なると いう ことです。","According to the forecast, there will be thunder in the afternoon."],["田中さんから伝言です。会議は取り消しになったということです。","たなかさんから でんごんです。かいぎは とりけしに なったと いう ことです。","A message from Tanaka: the meeting has been cancelled."]]},
{p:"…の／…の？",m:"Casual speech. の at the end makes a gentle statement or, with rising tone, a question. It is the casual form of のです／のですか.",ex:[["どうしたの？元気がないね。","どう したの？げんきが ないね。","What's wrong? You look down."],["あした、試験があるの。","あした、しけんが あるの。","I have a test tomorrow, you see."]]},
{p:"～ちゃう／～とく／～てる",m:"Spoken short forms: てしまう → ちゃう (でしまう → じゃう), ておく → とく, ている → てる.",ex:[["ケーキ、全部食べちゃった。","ケーキ、ぜんぶ たべちゃった。","I ate the whole cake (oops)."],["飲み物、買っとくね。","のみもの、かっとくね。","I'll buy the drinks in advance."],["ユキさん、今何してるの？","ユキさん、いま なに してるの？","Yuki, what are you doing now?"]]},
{p:"V（さ）せられる／V される（使役受身）",m:"Causative passive: someone makes you do something you didn't want to do. Group 1 verbs often shorten せられる to される (書かせられる → 書かされる).",ex:[["子どものころ、毎日ピアノを練習させられました。","こどもの ころ、まいにち ピアノを れんしゅう させられました。","As a child, I was made to practise the piano every day."],["朝礼で全員、校歌を歌わされた。","ちょうれいで ぜんいん、こうかを うたわされた。","At the morning meeting, everyone was made to sing the school song."]]},
{p:"～である",m:"The written form of だ／です, used in essays, articles and reports.",ex:[["東京は日本の首都である。","とうきょうは にほんの しゅとである。","Tokyo is the capital of Japan."],["平和は人々の願いである。","へいわは ひとびとの ねがいである。","Peace is what people wish for."]]},
{p:"V ます、…／～く、…（中止形）",m:"In writing, the ます stem of a verb (or the く form of an i-adjective) joins two sentences, like て形.",ex:[["朝六時に起き、七時に家を出る。","あさ ろくじに おき、しちじに いえを でる。","I get up at six and leave home at seven."],["この湖は深く、美しい。","この みずうみは ふかく、うつくしい。","This lake is deep and beautiful."]]},
{p:"～（た）がる／～（た）がっている",m:"Describes what someone else wants or feels, from the outside: ほしがる, 行きたがる, 不安がる. Use it for other people, not yourself.",ex:[["弟は新しいゲームをほしがっています。","おとうとは あたらしい ゲームを ほしがって います。","My younger brother wants a new game."],["子どもは雷を怖がる。","こどもは かみなりを こわがる。","Children are scared of thunder."]]},
{p:"…こと／…ということ",m:"Turns a sentence into a noun so it can be the object of verbs such as 知る, 認める, 分かる.",ex:[["自分が間違っていたことを認めました。","じぶんが まちがって いた ことを みとめました。","I admitted that I had been wrong."],["料金が変わるということを知りませんでした。","りょうきんが かわると いう ことを しりませんでした。","I didn't know that the fee was changing."]]},
{p:"N の N（同格）",m:"の can join two nouns that name the same thing: \"my friend, Yuki\".",ex:[["友人のユキさんに相談しました。","ゆうじんの ユキさんに そうだん しました。","I talked it over with my friend Yuki."]]},
{p:"～ましたら／～まして",m:"Very polite forms of たら and て, used in business talk and on the phone.",ex:[["何かございましたら、お電話ください。","なにか ございましたら、おでんわ ください。","If there is anything, please call us."],["急用ができまして、今日は休ませていただきます。","きゅうようが できまして、きょうは やすませて いただきます。","An urgent matter has come up, so I'll be taking today off."]]}],
st:{t:"るすばんでんわの でんごん",e:"A voicemail message",s:[["日曜日の朝、ハルさんは電話の音で目が覚めました。","にちようびの あさ、ハルさんは でんわの おとで めが さめました。","On Sunday morning, Haru was woken up by the phone."],["出られなかったので、留守番電話に伝言が入っていました。","でられなかったので、るすばんでんわに でんごんが はいって いました。","Haru couldn't answer, so there was a voicemail."],["「ユキです。来週の旅行、雨で取り消しになったということです。」","「ユキです。らいしゅうの りょこう、あめで とりけしに なったと いう ことです。」","\"It's Yuki. I heard next week's trip was cancelled because of the rain.\""],["ハルさんはとても残念でした。","ハルさんは とても ざんねんでした。","Haru was very disappointed."],["すぐにユキさんに電話しました。","すぐに ユキさんに でんわ しました。","Haru called Yuki right away."],["ハル：もう、旅行のおかし、買っちゃったよ。","ハル：もう、りょこうの おかし、かっちゃったよ。","Haru: I've already bought snacks for the trip!"],["ユキ：え、本当？じゃあ、うちで食べようか。","ユキ：え、ほんとう？じゃあ、うちで たべようか。","Yuki: Really? Then shall we eat them at my place?"],["ユキ：私、映画を借りとくね。","ユキ：わたし、えいがを かりとくね。","Yuki: I'll rent a movie in advance."],["ユキさんの弟も来たがっているということでした。","ユキさんの おとうとも きたがって いると いう ことでした。","Yuki said that Yuki's little brother wanted to come too."],["結局、三人で映画を見て、おかしを味わいました。","けっきょく、さんにんで えいがを みて、おかしを あじわいました。","In the end, the three of them watched a movie and enjoyed the snacks."],["旅行には行けませんでしたが、楽しい一日でした。","りょこうには いけませんでしたが、たのしい いちにちでした。","They couldn't go on the trip, but it was a fun day."]],q:[["Why was the trip cancelled?","Because of rain","Because of work","Because of a fee"],["What did Haru already buy?","Snacks","A suitcase","Tickets"],["Who else wanted to come?","Yuki's little brother","Haru's relatives","The manager"]]},
pq:[["ごごは かみなりが なると いう＿＿です。","こと",["こと","もの","はず"],"I hear there will be thunder in the afternoon."],["ケーキ、ぜんぶ たべ＿＿た。","ちゃっ",["ちゃっ","とい","てい"],"I ate the whole cake."],["まいにち ピアノを れんしゅう＿＿ました。","させられ",["させられ","させ","され"],"I was made to practise the piano every day."],["とうきょうは にほんの しゅと＿＿。","である",["である","にある","でいる"],"Tokyo is the capital of Japan."],["おとうとは ゲームを ほし＿＿ います。","がって",["がって","そうで","たくて"],"My brother wants a game."]]},
55:{v:`きょうかしょ|教科書|textbook
いざかや|居酒屋|Japanese-style pub
がめん|画面|screen
はいゆう|俳優|actor
そっくり||exactly alike
かいさつぐち|改札口|ticket gate
うんてんしゅ|運転手|driver
みらい|未来|future
ふしぎ［な］|不思議［な］|strange, mysterious
ふやします|増やします|increase
いまごろ|今ごろ|around now, by now
かんこうきゃく|観光客|tourist
そいます|沿います|run along (a river)
おおどおり|大通り|main street
おうだんほどう|横断歩道|pedestrian crossing
つきあたり|突き当たり|end of the road
せんろ|線路|railway tracks
むこうがわ|向こう側|the other side
ふみきり|踏切|railway crossing
わかれます|分かれます|split, branch (road)
げいじゅつ|芸術|art
みちじゅん|道順|route, directions
つうこうにん|通行人|passer-by
かわぞい|川沿い|along the river
ながれます|流れます|flow
なんぼく|南北|north and south
ぎゃく|逆|opposite, reverse
じょうしき|常識|common sense
さべつ|差別|discrimination
びょうどう［な］|平等［な］|equal
いち|位置|position, location
にんげん|人間|human being
かんさつします|観察します|observe
ちゅうおう|中央|centre
どりょくします|努力します|make an effort
そこで||so, therefore
むいしきに|無意識に|unconsciously
じょうげ|上下|up and down
さゆう|左右|left and right
すくなくとも|少なくとも|at least
もんく|文句|complaint
わざと||on purpose
しようします|使用します|use
とうざい|東西|east and west`,
g:[{p:"あ～／そ～（話の中の指示語）",m:"In conversation, あ (あれ, あの, あそこ) points to something both speakers know. そ (それ, その) points to something only one of them knows, or something just mentioned.",ex:[["「駅の前の居酒屋、覚えてる？」「ああ、あの店ね。」","「えきの まえの いざかや、おぼえてる？」「ああ、あの みせね。」","\"Remember the pub in front of the station?\" \"Oh, that place.\""],["「『ハル』という店を知っていますか。」「いいえ、その店は知りません。」","「『ハル』と いう みせを しって いますか。」「いいえ、その みせは しりません。」","\"Do you know a shop called Haru?\" \"No, I don't know that shop.\""]]},
{p:"…んじゃない？",m:"A casual way to give your opinion softly: \"Isn't it ~?\" or \"I think ~\".",ex:[["その道、逆なんじゃない？","その みち、ぎゃくなんじゃない？","Isn't that road the wrong way?"],["ユキさんなら、今ごろもう着いてるんじゃない？","ユキさんなら、いまごろ もう ついてるんじゃない？","Yuki has probably arrived by now, don't you think?"]]},
{p:"V たところに／で",m:"Gives a place by an action: \"at the spot you reach after doing ~\". Common in directions.",ex:[["踏切を渡ったところに、コンビニがあります。","ふみきりを わたった ところに、コンビニが あります。","There's a convenience store just past the railway crossing."],["大通りに出たところで待っていてください。","おおどおりに でた ところで まって いて ください。","Please wait where you come out onto the main street."]]},
{p:"V（よ）うとする／V（よ）うとしない",m:"うとする: try to do something, or be just about to. うとしない: someone won't even try (said of other people).",ex:[["電話に出ようとしたら、切れてしまった。","でんわに でようと したら、きれて しまった。","Just as I tried to answer the phone, it cut off."],["弟は教科書を開こうとしない。","おとうとは きょうかしょを ひらこうと しない。","My little brother won't even open his textbook."]]},
{p:"…のだろうか",m:"A question you ask yourself, or a doubt: \"I wonder if ~\". Often used in essays.",ex:[["人間はなぜ左右を間違えるのだろうか。","にんげんは なぜ さゆうを まちがえるのだろうか。","I wonder why people mix up left and right."],["この努力は本当に未来につながるのだろうか。","この どりょくは ほんとうに みらいに つながるのだろうか。","I wonder if this effort really leads to the future."]]},
{p:"N との／での／からの／までの／への N",m:"A particle plus の joins a noun to another noun: 友だちとの約束, 駅までの道.",ex:[["駅までの道順を教えてください。","えきまでの みちじゅんを おしえて ください。","Please tell me the way to the station."],["母からの手紙を読みました。","ははからの てがみを よみました。","I read the letter from my mother."]]},
{p:"…だろう／…だろうと思う",m:"だろう is the plain form of でしょう: \"probably ~\". だろうと思う softens it: \"I think it will probably ~\".",ex:[["あしたは雨だろう。","あしたは あめだろう。","It will probably rain tomorrow."],["少なくとも三十分はかかるだろうと思います。","すくなくとも さんじゅっぷんは かかるだろうと おもいます。","I think it will take at least thirty minutes."]]},
{p:"…から、～てください",m:"In directions: \"from (a place), please do ~\".",ex:[["改札口を出てから、右に曲がってください。","かいさつぐちを でてから、みぎに まがって ください。","After you go out of the ticket gate, please turn right."]]},
{p:"N が／の（名詞修飾の中の主語）",m:"Inside a clause that describes a noun, the subject can take の instead of が.",ex:[["川の流れる町に住みたい。","かわの ながれる まちに すみたい。","I want to live in a town with a river running through it."],["友だちの住んでいる町は函館です。","ともだちの すんで いる まちは はこだてです。","The town where my friend lives is Hakodate."]]}],
st:{t:"かわぞいの みちじゅん",e:"The way along the river",s:[["ある日、ハルさんは駅の改札口で観光客に声をかけられました。","ある ひ、ハルさんは えきの かいさつぐちで かんこうきゃくに こえを かけられました。","One day, a tourist spoke to Haru at the station's ticket gate."],["観光客：すみません、芸術の館までの道順を教えていただけませんか。","かんこうきゃく：すみません、げいじゅつの やかたまでの みちじゅんを おしえて いただけませんか。","Tourist: Excuse me, could you tell me the way to the art museum?"],["ハル：はい。ここから大通りに出てください。","ハル：はい。ここから おおどおりに でて ください。","Haru: Sure. From here, go out onto the main street."],["ハル：横断歩道を渡ったところに、川が流れています。","ハル：おうだんほどうを わたった ところに、かわが ながれて います。","Haru: There's a river just across the pedestrian crossing."],["ハル：川沿いを少し歩くと、道が二つに分かれます。","ハル：かわぞいを すこし あるくと、みちが ふたつに わかれます。","Haru: Walk a little along the river and the road splits in two."],["ハル：左の道を行って、踏切の向こう側です。","ハル：ひだりの みちを いって、ふみきりの むこうがわです。","Haru: Take the left one, and it's on the other side of the railway crossing."],["観光客はお礼を言って、歩いていきました。","かんこうきゃくは おれいを いって、あるいて いきました。","The tourist said thank you and walked off."],["でも、そのあとハルさんは不思議な顔をしました。","でも、その あと ハルさんは ふしぎな かおを しました。","But afterwards, Haru made a puzzled face."],["ハル：あれ？左じゃなくて、右だったんじゃない？","ハル：あれ？ひだりじゃなくて、みぎだったんじゃない？","Haru: Huh? Wasn't it right, not left?"],["ハルさんは急いで観光客をおいかけようとしました。","ハルさんは いそいで かんこうきゃくを おいかけようと しました。","Haru hurried to run after the tourist."],["でも、もう見えませんでした。今ごろどこにいるのだろうか。","でも、もう みえませんでした。いまごろ どこに いるのだろうか。","But the tourist was already out of sight. Where could they be now?"],["次の日、ユキさんが言いました。「人間はよく左右を間違えるんだよ。」","つぎの ひ、ユキさんが いいました。「にんげんは よく さゆうを まちがえるんだよ。」","The next day, Yuki said, \"People often mix up left and right.\""]],q:[["Where did the tourist want to go?","The art museum","A pub","The station"],["What does the road do along the river?","It splits in two","It ends","It crosses the tracks"],["What mistake did Haru think they made?","Left instead of right","The wrong river","The wrong station"]]},
pq:[["ふみきりを わたった＿＿に、コンビニが あります。","ところ",["ところ","まえ","ばしょ"],"There's a convenience store just past the crossing."],["その みち、ぎゃくなんじゃ＿＿？","ない",["ない","ある","いる"],"Isn't that road the wrong way?"],["でんわに でよう＿＿ したら、きれた。","と",["と","に","を"],"Just as I tried to answer the phone, it cut off."],["えき＿＿ みちじゅんを おしえて ください。","までの",["までの","までに","まで"],"Please tell me the way to the station."],["かわ＿＿ ながれる まちに すみたい。","の",["の","を","で"],"I want to live in a town with a river."]]},
56:{v:`いちごいちえ|一期一会|once-in-a-lifetime meeting
まなびます|学びます|learn
いっしょう|一生|a whole life
てんいん|店員|shop clerk
しゅうしょくします|就職します|get a job
とおく|遠く|far away
たいこ|太鼓|drum
けいこ||practice, lessons
ちゃくりくします|着陸します|land (plane)
ふります|振ります|wave (one's hand)
ようこそ||welcome
セミナー||seminar
ひよう|費用|cost, expenses
こうしょうします|交渉します|negotiate
じょうけん|条件|condition, terms
せいど|制度|system
とりいれます|取り入れます|take in, adopt
ぜんがく|全額|full amount
はんがく|半額|half price
きかん|期間|period (of time)
にちじ|日時|date and time
じゅぎょうりょう|授業料|tuition fee
たんとうしゃ|担当者|person in charge
えんきします|延期します|postpone
かいかえます|買い換えます|buy a replacement
こうえんかい|講演会|lecture
じょうし|上司|boss
つかみます||grasp, grab
そうぞうします|想像します|imagine
ぐたいてき［な］|具体的［な］|concrete, specific
りそう|理想|ideal
ちかづきます|近づきます|get closer
さします|指します|point to
きしゃかいけん|記者会見|press conference
よのなか|世の中|the world, society
とじます|閉じます|close
つまり||in other words
かこ|過去|the past
むきあいます|向き合います|face, confront
げんざい|現在|the present
かいけつします|解決します|solve
じゅんばん|順番|order, turn`,
g:[{p:"…って（引用）",m:"Casual form of と (言う／思う). It quotes what someone said or what you heard.",ex:[["ユキさん、あした来られないって。","ユキさん、あした こられないって。","Yuki says they can't come tomorrow."],["店長が「早く来て」って言ってたよ。","てんちょうが「はやく きて」って いってたよ。","The manager said \"come early\"."]]},
{p:"～って（話題）",m:"Casual form of というのは or は, to bring up a topic: \"About ~ / This thing called ~\".",ex:[["一期一会って、どういう意味？","いちごいちえって、どう いう いみ？","What does \"ichigo ichie\" mean?"],["太鼓のけいこって、楽しい？","たいこの けいこって、たのしい？","Are drum lessons fun?"]]},
{p:"～つもりはない",m:"Strongly says you have no intention of doing something.",ex:[["会社をやめるつもりはありません。","かいしゃを やめる つもりは ありません。","I have no intention of quitting the company."]]},
{p:"～つもりだった",m:"\"I meant to ~ (but didn't)\".",ex:[["きのう電話するつもりだったけど、忘れてしまった。","きのう でんわ する つもりだったけど、わすれて しまった。","I meant to call yesterday, but I forgot."]]},
{p:"V たつもり／V ているつもり",m:"\"I thought I had ~ / I believe I am ~\" (but maybe it isn't true). It shows what someone believes about themselves.",ex:[["ドアを閉じたつもりだったが、開いていた。","ドアを とじた つもりだったが、あいて いた。","I thought I had closed the door, but it was open."],["自分では元気なつもりです。","じぶんでは げんきな つもりです。","I myself feel I'm fine."]]},
{p:"～てばかりいる／～ばかり～ている",m:"\"Do nothing but ~\" or \"always ~\". It often sounds like a complaint.",ex:[["弟はゲームばかりしている。","おとうとは ゲーム ばかり して いる。","My little brother does nothing but play games."],["あの人は文句を言ってばかりいる。","あの ひとは もんくを いって ばかり いる。","That person is always complaining."]]},
{p:"…とか…",m:"Gives examples in a casual way: \"things like ~\". It can also soften what you heard: \"they said something like ~\".",ex:[["休みの日は、映画とか買い物とかに行きます。","やすみの ひは、えいがとか かいものとかに いきます。","On days off I go to movies, shopping and so on."],["田中さん、きょうは休むとか言ってたよ。","たなかさん、きょうは やすむとか いってたよ。","Tanaka said something like they'd be off today."]]},
{p:"～てくる（出現）",m:"Something appears or comes into view, sound or feeling: 見えてくる, 聞こえてくる.",ex:[["遠くから太鼓の音が聞こえてきた。","とおくから たいこの おとが きこえて きた。","The sound of drums came from far away."]]},
{p:"～てくる／～ていく（変化）",m:"てくる: a change up to now. ていく: a change from now on.",ex:[["日本語が少しずつ分かってきました。","にほんごが すこしずつ わかって きました。","I've gradually come to understand Japanese."],["これから寒くなっていくでしょう。","これから さむく なって いくでしょう。","It will probably keep getting colder from now on."]]},
{p:"こ～（文章の指示語）",m:"In writing, これ／この can point to what you are about to say, or to something you have just explained in detail.",ex:[["理想を具体的に想像する。これがメンタルトレーニングだ。","りそうを ぐたいてきに そうぞう する。これが メンタルトレーニングだ。","Imagine your ideal in detail. This is mental training."]]}],
st:{t:"セミナーの ひよう",e:"The cost of a seminar",s:[["ハルさんは就職して、会社で働き始めました。","ハルさんは しゅうしょく して、かいしゃで はたらき はじめました。","Haru got a job and started working at a company."],["ある日、ビジネスマナーのセミナーの案内が来ました。","ある ひ、ビジネスマナーの セミナーの あんないが きました。","One day, a notice came about a business manners seminar."],["ハルさんは行きたいと思いました。でも、費用が高いです。","ハルさんは いきたいと おもいました。でも、ひようが たかいです。","Haru wanted to go. But it was expensive."],["そこで、上司と交渉することにしました。","そこで、じょうしと こうしょう する ことに しました。","So Haru decided to negotiate with the boss."],["ハル：今ちょっとよろしいでしょうか。実はセミナーのことなんですが……。","ハル：いま ちょっと よろしいでしょうか。じつは セミナーの ことなんですが……。","Haru: Do you have a moment? Actually, it's about the seminar..."],["上司：ああ、あのセミナーね。会社には、費用を半額出す制度があるよ。","じょうし：ああ、あの セミナーね。かいしゃには、ひようを はんがく だす せいどが あるよ。","Boss: Oh, that seminar. The company has a system that pays half the cost."],["ハルさんは全額出してもらうつもりでした。","ハルさんは ぜんがく だして もらう つもりでした。","Haru had hoped to have the full amount paid."],["でも、文句を言うつもりはありません。","でも、もんくを いう つもりは ありません。","But Haru had no intention of complaining."],["セミナーの日、講師は言いました。「理想を具体的に想像してください。」","セミナーの ひ、こうしは いいました。「りそうを ぐたいてきに そうぞう して ください。」","On the day, the lecturer said, \"Imagine your ideal in detail.\""],["ハルさんは目を閉じて、未来の自分を想像しました。","ハルさんは めを とじて、みらいの じぶんを そうぞう しました。","Haru closed their eyes and imagined their future self."],["すると、やりたいことが少しずつ見えてきました。","すると、やりたい ことが すこしずつ みえて きました。","Then, little by little, what Haru wanted to do came into view."],["ハル：一期一会って、こういうことかな。いい人たちに会えてよかった。","ハル：いちごいちえって、こう いう ことかな。いい ひとたちに あえて よかった。","Haru: Maybe this is what \"ichigo ichie\" means. I'm glad I met such good people."]],q:[["How much of the cost does the company pay?","Half","All of it","None"],["What did the lecturer ask people to do?","Imagine their ideal in detail","Write an essay","Practise the drums"],["What did Haru do during the exercise?","Closed their eyes","Took notes","Called the boss"]]},
pq:[["ユキさん、あした こられない＿＿。","って",["って","とか","ばかり"],"Yuki says they can't come tomorrow."],["かいしゃを やめる つもりは＿＿。","ありません",["ありません","いません","しません"],"I have no intention of quitting."],["おとうとは ゲーム＿＿ して いる。","ばかり",["ばかり","だけに","しか"],"My brother does nothing but play games."],["とおくから たいこの おとが きこえて＿＿。","きた",["きた","いった","みた"],"Drum sounds came from far away."],["これから さむく なって＿＿でしょう。","いく",["いく","くる","おく"],"It will keep getting colder from now on."]]},
57:{v:`かんげいかい|歓迎会|welcome party
しょうたいじょう|招待状|invitation letter
おりがみ|折り紙|origami
そうべつかい|送別会|farewell party
かいちょう|会長|chairperson
てんすう|点数|score, points
たいした||great, serious (with negative: not much)
わるぐち|悪口|saying bad things about someone
ふうふ|夫婦|married couple
いがくぶ|医学部|faculty of medicine
よろこびます|喜びます|be glad
じょうだん|冗談|joke
おばけ|お化け|ghost
かんしんします|感心します|be impressed
おや|親|parent
あらためて||again, anew
いっしゅう|一周|one lap, once around
しばい|芝居|play, drama
せりふ||lines (in a play)
なきます|泣きます|cry
かんどうします|感動します|be moved
こうえん|講演|lecture, talk
ゆずります|譲ります|give up (a seat), hand over
きつい||tight, hard (schedule)
えんりょします|遠慮します|hold back, politely decline
あらわします|表します|express, show
あきます|空きます|become free (time)
こうりゅうかい|交流会|social gathering
せっかく||specially, with much trouble
こんかい|今回|this time
どうりょう|同僚|colleague
とざん|登山|mountain climbing
こうよう|紅葉|autumn leaves
けんぶつ|見物|sightseeing
ふるえます|震えます|tremble
すると||then, and then
まるい|丸い|round
たすけます|助けます|help, save
つぎつぎに|次々に|one after another
めのまえ|目の前|right in front of you
わらいばなし|笑い話|funny story
らくご|落語|comic storytelling`,
g:[{p:"～なくてはならない／いけない・～なくてもかまわない",m:"なくてはならない／いけない: must do. なくてもかまわない: don't have to do (it's fine not to).",ex:[["あしたまでに招待状を出さなくてはならない。","あしたまでに しょうたいじょうを ださなくては ならない。","I have to send the invitations by tomorrow."],["来なくてもかまいませんよ。","こなくても かまいませんよ。","You don't have to come."]]},
{p:"～なくちゃ／～なきゃ［いけない］",m:"Spoken short forms of なくては and なければ. They often end the sentence on their own.",ex:[["もう行かなくちゃ。","もう いかなくちゃ。","I have to go now."],["宿題、やらなきゃ。","しゅくだい、やらなきゃ。","I've got to do my homework."]]},
{p:"…だけだ／［ただ］…だけでいい",m:"だけだ: \"it's only ~\". だけでいい: \"all you need to do is ~\".",ex:[["たいしたことじゃない。少し疲れただけです。","たいした ことじゃ ない。すこし つかれた だけです。","It's nothing much. I'm just a little tired."],["ただ名前を書くだけでいいです。","ただ なまえを かく だけで いいです。","All you have to do is write your name."]]},
{p:"…かな",m:"A casual \"I wonder ~\", said to yourself or softly to someone.",ex:[["あした、晴れるかな。","あした、はれるかな。","I wonder if it'll be sunny tomorrow."],["手伝ってもらえないかな。","てつだって もらえないかな。","I wonder if you could help me."]]},
{p:"～なんか…",m:"なんか after a noun is a casual など: it gives an example, or makes the thing sound unimportant.",ex:[["お化けなんか怖くない。","おばけなんか こわくない。","I'm not scared of ghosts or anything."],["お茶なんかどうですか。","おちゃなんか どうですか。","How about some tea or something?"]]},
{p:"…なんて…",m:"なんて shows surprise or that you take something lightly: \"something like ~\".",ex:[["一日で山を一周するなんて、すごいですね。","いちにちで やまを いっしゅう するなんて、すごいですね。","Going all the way round the mountain in a day is amazing."],["冗談なんて言っていません。","じょうだんなんて いって いません。","I'm not joking or anything."]]},
{p:"～（さ）せる（感情）",m:"With verbs of feeling, させる means \"make someone feel ~\": 喜ばせる, 泣かせる, 心配させる.",ex:[["子どもを喜ばせたい。","こどもを よろこばせたい。","I want to make the children happy."],["親を心配させてはいけない。","おやを しんぱい させては いけない。","You shouldn't make your parents worry."]]},
{p:"～（さ）せられる／～させる（感情）",m:"感心させられる, 考えさせられる: \"I was made to feel (impressed, thoughtful)\". It shows a strong feeling that came over you.",ex:[["その講演には考えさせられた。","その こうえんには かんがえさせられた。","That talk really made me think."],["子どもたちのせりふに感心させられました。","こどもたちの せりふに かんしん させられました。","I was really impressed by the children's lines."]]},
{p:"…なら、…",m:"Picks up what the other person said: \"If it's ~ (that you mean), then ...\". It gives advice or information about that topic.",ex:[["紅葉なら、京都がいいですよ。","こうようなら、きょうとが いいですよ。","If it's autumn leaves you want, Kyoto is good."],["時間が空いているなら、一緒に行きませんか。","じかんが あいて いるなら、いっしょに いきませんか。","If you're free, why not come with me?"]]},
{p:"～てくれ",m:"A rough, plain command, usually said by men: \"Do ~ (for me)!\"",ex:[["助けてくれ！","たすけて くれ！","Help me!"]]}],
st:{t:"せっかくの さそい",e:"A kind invitation",s:[["金曜日、同僚の山田さんがハルさんに声をかけました。","きんようび、どうりょうの やまださんが ハルさんに こえを かけました。","On Friday, Haru's colleague Yamada spoke to Haru."],["山田：日曜日、登山に行くんだけど、いっしょにどう？紅葉がきれいだよ。","やまだ：にちようび、とざんに いくんだけど、いっしょに どう？こうようが きれいだよ。","Yamada: I'm going mountain climbing on Sunday. Want to come? The autumn leaves are beautiful."],["ハルさんは行きたいと思いました。でも、スケジュールがきついです。","ハルさんは いきたいと おもいました。でも、スケジュールが きついです。","Haru wanted to go. But Haru's schedule was tight."],["月曜日までにレポートを出さなくてはなりません。","げつようびまでに レポートを ださなくては なりません。","Haru had to hand in a report by Monday."],["ハル：せっかく誘っていただいたのに、申し訳ありません。今回は遠慮させてください。","ハル：せっかく さそって いただいたのに、もうしわけ ありません。こんかいは えんりょ させて ください。","Haru: Thank you so much for asking, and I'm sorry. I'll have to pass this time."],["山田：いいよ、いいよ。また今度ね。","やまだ：いいよ、いいよ。また こんどね。","Yamada: That's fine. Next time, then."],["日曜日、ハルさんは一日中レポートを書きました。","にちようび、ハルさんは いちにちじゅう レポートを かきました。","On Sunday, Haru wrote the report all day."],["夜、山田さんから紅葉の写真が次々に送られてきました。","よる、やまださんから こうようの しゃしんが つぎつぎに おくられて きました。","In the evening, Yamada sent photo after photo of the autumn leaves."],["ハル：きれいだなあ。行きたかったなあ。","ハル：きれいだなあ。いきたかったなあ。","Haru: So pretty. I wish I'd gone."],["月曜日、山田さんは丸いおまんじゅうをくれました。","げつようび、やまださんは まるい おまんじゅうを くれました。","On Monday, Yamada gave Haru a round sweet bun."],["山田：おみやげ。レポート、終わった？","やまだ：おみやげ。レポート、おわった？","Yamada: A souvenir. Did you finish the report?"],["ハルさんは山田さんのやさしさに感動させられました。","ハルさんは やまださんの やさしさに かんどう させられました。","Haru was really moved by Yamada's kindness."]],q:[["Where did Yamada invite Haru?","Mountain climbing","A welcome party","A rakugo show"],["Why did Haru say no?","A report was due Monday","Haru was sick","Haru doesn't like mountains"],["What did Yamada give Haru?","A sweet bun","Origami","An invitation"]]},
pq:[["あしたまでに ださなくては＿＿。","ならない",["ならない","いい","かまわない"],"I have to send it by tomorrow."],["もう いか＿＿。","なくちゃ",["なくちゃ","なくて","ないで"],"I have to go now."],["あした、はれる＿＿。","かな",["かな","なら","だけ"],"I wonder if it'll be sunny tomorrow."],["こうよう＿＿、きょうとが いいですよ。","なら",["なら","なんか","だけ"],"If it's autumn leaves, Kyoto is good."],["こどもを よろこば＿＿たい。","せ",["せ","れ","され"],"I want to make the children happy."]]},
58:{v:`ねむります|眠ります|sleep
だまります|黙ります|be silent
ぬすみます|盗みます|steal
こげます|焦げます|get burnt
かれます|枯れます|wither, die (plant)
へいぼん［な］|平凡［な］|ordinary
じんせい|人生|life
めんきょ|免許|licence
たいしょくします|退職します|retire, leave a job
もったいない||wasteful, what a waste
なべ|鍋|pot, hot pot
ことばづかい|ことば遣い|way of speaking
なま|生|raw, live
せんもんてき［な］|専門的［な］|specialised
こうこうせい|高校生|high school student
はながら|花柄|flower pattern
むじ|無地|plain (one colour)
みずたま|水玉|polka dots
せおいます|背負います|carry on one's back
めい|姪|niece
とくちょう|特徴|feature, characteristic
しんちょう|身長|height
かみがた|髪型|hairstyle
かた|肩|shoulder
もちもの|持ち物|belongings
みずいろ|水色|light blue
おりたたみ|折りたたみ|folding
とじょうこく|途上国|developing country
せんしんこく|先進国|developed country
きょうつう|共通|common, shared
かんしん|関心|interest
はんたいに|反対に|on the contrary
たいしょう|対象|target, subject
しょうじょ|少女|girl
かがやきます|輝きます|shine
しょうねん|少年|boy
のびます|伸びます|grow, stretch
はってんします|発展します|develop
みりょく|魅力|charm, appeal
ゆたか［な］|豊か［な］|rich, abundant
のべます|述べます|state, express`,
g:[{p:"～あいだ、…／～あいだに、…",m:"あいだ: something goes on the whole time. あいだに: something happens at one point during that time.",ex:[["子どもが眠っているあいだ、本を読んでいました。","こどもが ねむって いる あいだ、ほんを よんで いました。","I read a book the whole time the child was asleep."],["子どもが眠っているあいだに、晩ご飯を作りました。","こどもが ねむって いる あいだに、ばんごはんを つくりました。","While the child was asleep, I made dinner."]]},
{p:"～まで、…／～までに、…",m:"まで: a state or action continues until then. までに: something happens once, by then (deadline).",ex:[["五時まで会社にいます。","ごじまで かいしゃに います。","I'll be at the office until five."],["五時までにレポートを出してください。","ごじまでに レポートを だして ください。","Please hand in the report by five."]]},
{p:"V た＋N（状態）",m:"The た form before a noun can describe how someone looks or what they have on: めがねをかけた人, しまのシャツを着た人.",ex:[["水色のリュックを背負った女の子を探しています。","みずいろの リュックを せおった おんなのこを さがして います。","I'm looking for a girl carrying a light blue backpack."],["花柄のスカートをはいた人が姪です。","はながらの スカートを はいた ひとが めいです。","The one in the flowery skirt is my niece."]]},
{p:"～によって…",m:"\"Depending on ~\" (things differ), or \"by ~\" (the doer in a passive sentence, the means).",ex:[["国によって、ことば遣いが違います。","くにに よって、ことばづかいが ちがいます。","The way people speak differs from country to country."],["この絵は有名な画家によってかかれた。","この えは ゆうめいな がかに よって かかれた。","This picture was painted by a famous artist."]]},
{p:"～たまま、…／～のまま、…",m:"\"Leaving it as it is\": something stays in that state while the next thing happens.",ex:[["電気をつけたまま寝てしまった。","でんきを つけた まま ねて しまった。","I fell asleep with the light on."],["野菜を生のまま食べる。","やさいを なまの まま たべる。","I eat the vegetables raw."]]},
{p:"…からだ",m:"Gives the reason after the result: \"That's because ~\".",ex:[["鍋が焦げたのは、火が強すぎたからだ。","なべが こげたのは、ひが つよすぎたからだ。","The pot got burnt because the heat was too high."]]},
{p:"髪／目／形を している",m:"Describes looks: 長い髪をしている, 大きい目をしている, 丸い形をしている.",ex:[["姪は短い髪をしていて、目が大きいです。","めいは みじかい かみを して いて、めが おおきいです。","My niece has short hair and big eyes."],["このかばんは四角い形をしている。","この かばんは しかくい かたちを して いる。","This bag is square in shape."]]}],
st:{t:"まいごの めい",e:"The lost niece",s:[["日曜日、ユキさんは姪のハナちゃんとデパートに来ました。","にちようび、ユキさんは めいの ハナちゃんと デパートに きました。","On Sunday, Yuki came to a department store with Yuki's niece Hana."],["ユキさんが服を見ているあいだに、ハナちゃんがいなくなりました。","ユキさんが ふくを みて いる あいだに、ハナちゃんが いなく なりました。","While Yuki was looking at clothes, Hana disappeared."],["ユキさんはサービスカウンターへ走りました。","ユキさんは サービスカウンターへ はしりました。","Yuki ran to the service counter."],["店員：お子さんの特徴を教えていただけますか。","てんいん：おこさんの とくちょうを おしえて いただけますか。","Clerk: Could you tell me what the child looks like?"],["ユキ：五さいで、身長は百十センチぐらいです。","ユキ：ごさいで、しんちょうは ひゃくじゅっセンチ ぐらいです。","Yuki: She's five, about 110 centimetres tall."],["ユキ：短い髪をしていて、花柄のスカートをはいています。","ユキ：みじかい かみを して いて、はながらの スカートを はいて います。","Yuki: She has short hair and is wearing a flowery skirt."],["ユキ：水色のリュックを背負っています。","ユキ：みずいろの リュックを せおって います。","Yuki: She's carrying a light blue backpack."],["店内に放送が流れました。","てんないに ほうそうが ながれました。","An announcement went out in the store."],["十分後、ハナちゃんが店員さんといっしょに来ました。","じゅっぷんご、ハナちゃんが てんいんさんと いっしょに きました。","Ten minutes later, Hana came with a clerk."],["ハナちゃんはおもちゃ売り場で、リュックを背負ったまま眠っていたそうです。","ハナちゃんは おもちゃうりばで、リュックを せおった まま ねむって いた そうです。","Apparently Hana had been asleep in the toy section with the backpack still on."],["ユキ：もう、心配したよ！","ユキ：もう、しんぱい したよ！","Yuki: Oh, you had me so worried!"],["ハナちゃんは黙ったまま、ユキさんの肩に顔をうずめました。","ハナちゃんは だまった まま、ユキさんの かたに かおを うずめました。","Without a word, Hana buried her face in Yuki's shoulder."]],q:[["When did Hana disappear?","While Yuki looked at clothes","At lunch","On the train"],["What was Hana carrying?","A light blue backpack","A folding umbrella","A pot"],["Where was Hana found?","Asleep in the toy section","At the service counter","Outside"]]},
pq:[["こどもが ねむって いる あいだ＿＿、ばんごはんを つくりました。","に",["に","で","を"],"While the child slept, I made dinner."],["ごじ＿＿ レポートを だして ください。","までに",["までに","まで","までで"],"Please hand in the report by five."],["でんきを つけた＿＿ ねて しまった。","まま",["まま","あいだ","ながら"],"I fell asleep with the light on."],["くに＿＿、ことばづかいが ちがいます。","によって",["によって","について","にとって"],"The way of speaking differs by country."],["めいは みじかい かみを＿＿ います。","して",["して","なって","きて"],"My niece has short hair."]]},
59:{v:`まいご|迷子|lost child
きまります|決まります|be decided
すみます|済みます|be finished
いんかん|印鑑|personal seal, stamp
せいのう|性能|performance (of a machine)
きのう|機能|function, feature
へいじつ|平日|weekday
しょうぎ|将棋|shogi (Japanese chess)
じまんします|自慢します|boast
きおん|気温|temperature (air)
へいきん|平均|average
とし|都市|city
しげん|資源|resources
おおゆき|大雪|heavy snow
かんそうします|乾燥します|dry out
どうろ|道路|road
さいご|最後|last, final
いきます|生きます|live
たんじょう|誕生|birth
じつげんします|実現します|make come true
せんしゅ|選手|athlete, player
けんさく|検索|search
れいぶん|例文|example sentence
しょうひん|商品|product, goods
わえいじしょ|和英辞書|Japanese-English dictionary
のります|載ります|appear (in a book)
つけくわえます|付け加えます|add
へんしゅうします|編集します|edit
しっかり||firmly, properly
えんそう|演奏|musical performance
とっきょ|特許|patent
とうさん|倒産|bankruptcy
ほこります|誇ります|be proud of
えいきょう|影響|influence
ゆうめいじん|有名人|famous person
ろくおんします|録音します|record (sound)
きょうそう|競争|competition
ちいき|地域|region, area
ごらく|娯楽|entertainment
としより|年寄り|elderly person
なかま|仲間|friends, companions
なおします|治します|cure, heal
たんなる|単なる|mere
きっかけ||trigger, chance
くらし|暮らし|daily life
やくだちます|役立ちます|be useful
さんかしゃ|参加者|participant`,
g:[{p:"お＋V ます＋です",m:"A polite (honorific) way to describe what a customer or superior is doing or has: お待ちです, お持ちですか.",ex:[["印鑑をお持ちですか。","いんかんを おもちですか。","Do you have your seal with you?"],["社長がお待ちです。","しゃちょうが おまちです。","The company president is waiting for you."]]},
{p:"～てもかまわない",m:"\"It's all right to ~\", \"I don't mind if ~\". A little more formal than てもいい.",ex:[["サインでもかまいません。","サインでも かまいません。","A signature is fine too."],["高くてもかまわないので、性能のいいものがほしいです。","たかくても かまわないので、せいのうの いい ものが ほしいです。","I don't mind if it's expensive; I want one that works well."]]},
{p:"…ほど～ない／…ほどではない",m:"\"Not as ~ as ...\". It compares, saying the first thing is less than the second.",ex:[["今年の冬は去年ほど寒くない。","ことしの ふゆは きょねんほど さむくない。","This winter isn't as cold as last year."],["将棋は得意ですが、自慢するほどではありません。","しょうぎは とくいですが、じまん する ほどでは ありません。","I'm good at shogi, but not good enough to boast about."]]},
{p:"～ほど～はない／いない",m:"\"There is nothing / nobody as ~ as ...\" = it's the most ~.",ex:[["仲間と過ごす時間ほど楽しいものはない。","なかまと すごす じかんほど たのしい ものは ない。","Nothing is as fun as time spent with friends."],["あの選手ほど練習する人はいない。","あの せんしゅほど れんしゅう する ひとは いない。","Nobody practises as much as that player."]]},
{p:"…ため［に］、…／…ためだ",m:"Gives a cause, in a formal way: \"because of ~\". It often appears in news and notices.",ex:[["大雪のため、道路が使えません。","おおゆきの ため、どうろが つかえません。","The road is closed because of heavy snow."],["電車が遅れたのは、事故があったためだ。","でんしゃが おくれたのは、じこが あった ためだ。","The train was late because there was an accident."]]},
{p:"～たら／～ば、…た（反事実）",m:"\"If ~ had happened, ... would have happened (but it didn't)\". Often ends with のに or だろう.",ex:[["もっと早く出れば、間に合ったのに。","もっと はやく でれば、まに あったのに。","If I'd left earlier, I would have made it."],["この辞書がなかったら、困っただろう。","この じしょが なかったら、こまっただろう。","If I hadn't had this dictionary, I'd have been in trouble."]]}],
st:{t:"でんしじしょを かう",e:"Buying an electronic dictionary",s:[["平日の夕方、ハルさんは電気屋さんに行きました。","へいじつの ゆうがた、ハルさんは でんきやさんに いきました。","On a weekday evening, Haru went to an electronics shop."],["新しい電子辞書を買うためです。","あたらしい でんしじしょを かう ためです。","Haru wanted to buy a new electronic dictionary."],["店員：いらっしゃいませ。何かお探しですか。","てんいん：いらっしゃいませ。なにか おさがしですか。","Clerk: Welcome. Are you looking for something?"],["ハル：和英辞書だけじゃなくて、例文がたくさん載っているのがいいんですが……。","ハル：わえいじしょ だけじゃ なくて、れいぶんが たくさん のって いるのが いいんですが……。","Haru: I'd like one with lots of example sentences, not just a Japanese-English dictionary..."],["店員：それでしたら、こちらがよろしいんじゃないでしょうか。検索の機能もいいですよ。","てんいん：それでしたら、こちらが よろしいんじゃ ないでしょうか。けんさくの きのうも いいですよ。","Clerk: In that case, wouldn't this one be good? Its search function is good too."],["ハルさんは二つの商品を比べてみました。","ハルさんは ふたつの しょうひんを くらべて みました。","Haru compared two products."],["ハル：性能はほとんど変わりませんね。","ハル：せいのうは ほとんど かわりませんね。","Haru: There's hardly any difference in how they work."],["ハル：でも、こちらはあちらほど重くないです。","ハル：でも、こちらは あちらほど おもく ないです。","Haru: But this one isn't as heavy as that one."],["ハル：少し高くてもかまいません。これにします。","ハル：すこし たかくても かまいません。これに します。","Haru: I don't mind if it's a bit more expensive. I'll take this one."],["家に帰って、ハルさんはさっそく使ってみました。","いえに かえって、ハルさんは さっそく つかって みました。","Back home, Haru tried it out right away."],["ハル：一年前にこの辞書があったら、勉強がもっと楽だったのに。","ハル：いちねんまえに この じしょが あったら、べんきょうが もっと らくだったのに。","Haru: If I'd had this dictionary a year ago, studying would have been much easier."],["ハル：これほど役立つものはないなあ。","ハル：これほど やくだつ ものは ないなあ。","Haru: Nothing is as useful as this."]],q:[["What did Haru want in a dictionary?","Lots of example sentences","A camera","A cheap price"],["How was the chosen one better?","It was lighter","It was cheaper","It was bigger"],["What does Haru wish?","Having had it a year ago","Buying two","Returning it"]]},
pq:[["いんかんを お＿＿ですか。","もち",["もち","もって","もつ"],"Do you have your seal?"],["サインでも かまい＿＿。","ません",["ません","ます","ないで"],"A signature is fine too."],["ことしの ふゆは きょねん＿＿ さむくない。","ほど",["ほど","より","だけ"],"This winter isn't as cold as last year."],["おおゆきの＿＿、どうろが つかえません。","ため",["ため","ほど","まま"],"The road is closed because of heavy snow."],["もっと はやく でれば、まに あった＿＿。","のに",["のに","ので","から"],"If I'd left earlier, I'd have made it."]]},
60:{v:`もうけます||make (money), earn
みかけます|見かけます|happen to see
ひていします|否定します|deny
たからくじ|宝くじ|lottery
あたります|当たります|win (a lottery)
けいかく|計画|plan
じっさい|実際|actually, in reality
めったに||rarely (with negative)
つうじます|通じます|get through (phone)
じかんどおりに|時間通りに|on time
おに|鬼|ogre, demon
おこります|怒ります|get angry
ちゅうせん|抽選|drawing lots
いっとう|一等|first prize
とうひょう|投票|vote
おたがいに|お互いに|each other
ききかえします|聞き返します|ask again
てっきり||surely (I was sure, but wrong)
そうこ|倉庫|storeroom, warehouse
したしい|親しい|close, friendly
おどろきます|驚きます|be surprised
ごかい|誤解|misunderstanding
きおく|記憶|memory
おとしもの|落とし物|lost item
ころびます|転びます|fall over
きすう|奇数|odd number
ぐうすう|偶数|even number
ぼんやりします||be absent-minded
あわてもの|あわて者|hasty person
しゅじゅつ|手術|surgery
かんじゃ|患者|patient
しんりがくしゃ|心理学者|psychologist
うっかり||carelessly
てがかり|手がかり|clue
いっぽう|一方|on the other hand
ゆび|指|finger
かんせいします|完成します|be completed
できごと|出来事|event, happening
ふちゅうい|不注意|carelessness
ひきおこします|引き起こします|cause, bring about`,
g:[{p:"…はずだ",m:"\"It should be ~\" / \"I'm sure that ~\". You expect it from what you know.",ex:[["ユキさんは十時の電車に乗ったから、もうすぐ着くはずだ。","ユキさんは じゅうじの でんしゃに のったから、もうすぐ つく はずだ。","Yuki took the ten o'clock train, so they should arrive soon."],["マニュアルに書いてあるはずです。","マニュアルに かいて ある はずです。","It should be written in the manual."]]},
{p:"…はずがない／…はずはない",m:"\"There's no way ~\", \"It can't be ~\". Strong denial from what you know.",ex:[["あの人がうそをつくはずがない。","あの ひとが うそを つく はずが ない。","There's no way that person would lie."],["そんなはずはありません。","そんな はずは ありません。","That can't be right."]]},
{p:"…はずだった",m:"\"It was supposed to ~ (but it didn't)\".",ex:[["計画では、きのう完成するはずだった。","けいかくでは、きのう かんせい する はずだった。","According to the plan, it was supposed to be finished yesterday."]]},
{p:"…ことが／もある",m:"\"Sometimes ~ happens\" / \"There are times when ~\".",ex:[["この電車は時間通りに来ないこともある。","この でんしゃは じかんどおりに こない ことも ある。","This train sometimes doesn't come on time."],["忙しいときは、昼ご飯を食べないことがある。","いそがしい ときは、ひるごはんを たべない ことが ある。","When I'm busy, I sometimes skip lunch."]]},
{p:"～た結果、…／～の結果、…",m:"\"As a result of ~, ...\".",ex:[["調査の結果、原因が分かった。","ちょうさの けっか、げんいんが わかった。","As a result of the investigation, the cause was found."],["話し合った結果、計画を延期することにした。","はなしあった けっか、けいかくを えんき する ことに した。","After discussing it, we decided to postpone the plan."]]},
{p:"V ます＋出す",m:"Something suddenly starts: 降り出す, 泣き出す, 笑い出す.",ex:[["急に雨が降り出した。","きゅうに あめが ふりだした。","It suddenly started to rain."],["子どもが泣き出した。","こどもが なきだした。","The child burst into tears."]]},
{p:"V ます＋始める／終わる／続ける",m:"Start / finish / keep on doing something.",ex:[["この本は読み始めたら、止まらない。","この ほんは よみはじめたら、とまらない。","Once you start reading this book, you can't stop."],["一時間歩き続けた。","いちじかん あるき つづけた。","I kept walking for an hour."]]},
{p:"V ます＋忘れる／合う／換える",m:"忘れる: forget to do. 合う: do to each other. 換える: change (to another).",ex:[["かぎをかけ忘れた。","かぎを かけ わすれた。","I forgot to lock the door."],["お互いに助け合いましょう。","おたがいに たすけ あいましょう。","Let's help each other."],["新宿で電車を乗り換えます。","しんじゅくで でんしゃを のりかえます。","I change trains at Shinjuku."]]},
{p:"…ということになる",m:"Draws a conclusion: \"That means ~\" / \"So it turns out ~\".",ex:[["三人とも来られないなら、会議は中止ということになりますね。","さんにんとも こられないなら、かいぎは ちゅうしと いう ことに なりますね。","If none of the three can come, that means the meeting is cancelled."]]}],
st:{t:"うごかない プリンター",e:"The printer that wouldn't work",s:[["月曜日の朝、ハルさんは倉庫のプリンターを使おうとしました。","げつようびの あさ、ハルさんは そうこの プリンターを つかおうと しました。","On Monday morning, Haru tried to use the printer in the storeroom."],["でも、電源が入りません。","でも、でんげんが はいりません。","But it wouldn't turn on."],["ハル：おかしいな。先週は使えたはずなのに。","ハル：おかしいな。せんしゅうは つかえた はずなのに。","Haru: That's strange. It was working last week."],["ハルさんはてっきりこわれたと思って、修理を頼もうとしました。","ハルさんは てっきり こわれたと おもって、しゅうりを たのもうと しました。","Haru was sure it was broken and was about to ask for a repair."],["そこへ、先輩のユキさんが来ました。","そこへ、せんぱいの ユキさんが きました。","Just then, Yuki came in."],["ユキ：マニュアルは見た？プリンターがこわれるはずがないよ。新しいんだから。","ユキ：マニュアルは みた？プリンターが こわれる はずが ないよ。あたらしいんだから。","Yuki: Did you look at the manual? It can't be broken. It's new."],["二人で調べた結果、原因が分かりました。","ふたりで しらべた けっか、げんいんが わかりました。","After checking together, they found the cause."],["コンセントが抜けていたのです！","コンセントが ぬけて いたのです！","It was unplugged!"],["金曜日にそうじをした人が、さし忘れたようです。","きんようびに そうじを した ひとが、さしわすれたようです。","The person who cleaned on Friday seems to have forgotten to plug it back in."],["ハルさんとユキさんは、顔を見合わせて笑い出しました。","ハルさんと ユキさんは、かおを みあわせて わらいだしました。","Haru and Yuki looked at each other and burst out laughing."],["ユキ：こういううっかりミスは、だれにでもあることだよ。","ユキ：こう いう うっかりミスは、だれにでも ある ことだよ。","Yuki: Careless mistakes like this happen to everyone."],["それからハルさんは、まずチェックリストを見ることにしました。","それから ハルさんは、まず チェックリストを みる ことに しました。","From then on, Haru decided to check the checklist first."]],q:[["What was wrong with the printer?","It was unplugged","It was broken","It had no paper"],["Why did Yuki think it couldn't be broken?","It was new","It was cheap","Yuki had fixed it"],["What did Haru decide to do from then on?","Check the checklist first","Buy a new printer","Call for repair"]]},
pq:[["ユキさんは もうすぐ つく＿＿だ。","はず",["はず","わけ","こと"],"Yuki should arrive soon."],["あの ひとが うそを つく はずが＿＿。","ない",["ない","ある","いる"],"There's no way that person would lie."],["きゅうに あめが ふり＿＿。","だした",["だした","おわった","わすれた"],"It suddenly started to rain."],["かぎを かけ＿＿。","わすれた",["わすれた","あった","かえた"],"I forgot to lock the door."],["しらべた＿＿、げんいんが わかった。","けっか",["けっか","はず","ため"],"As a result of checking, the cause was found."]]},
61:{v:`ますます||increasingly, more and more
きぎょう|企業|company, enterprise
こんご|今後|from now on
ほうげん|方言|dialect
ふきゅうします|普及します|spread, become common
たちます|建ちます|be built, stand
だいかぞく|大家族|large family
こじん|個人|individual, personal
いかにも||truly, really (looks just like)
にゅうがくしき|入学式|school entrance ceremony
はで［な］|派手［な］|flashy, showy
こうこく|広告|advertisement
びよういん|美容院|hair salon
くるまいす|車いす|wheelchair
きふします|寄付します|donate
じみ［な］|地味［な］|plain, quiet (colour, style)
じたく|自宅|one's home
あわてます||panic, be flustered
おちつきます|落ち着きます|calm down
こうどうします|行動します|act, take action
のんびりします||relax, take it easy
つながります||be connected (phone)
いせき|遺跡|ruins
はっくつ|発掘|excavation
これまでに||until now, so far
なんきょく|南極|Antarctica
たんけん|探検|exploration
せかいいさん|世界遺産|World Heritage site
かち|価値|value, worth
やっぱり||after all, as expected
じゆうこうどう|自由行動|free time (on a tour)
ていあんします|提案します|suggest, propose
のりもの|乗り物|vehicle, ride
よいます|酔います|get motion sick
さらに||furthermore, even more
そめます|染めます|dye
でんせつ|伝説|legend
やね|屋根|roof
しろ|城|castle
きえます|消えます|disappear
きこう|気候|climate
かんこうち|観光地|tourist spot
きたいします|期待します|expect, hope for`,
g:[{p:"～てくる／～ていく (change)",m:"てくる: a change that has come up to now. ていく: a change that will go on from now.",ex:[["最近、外国人の観光客が増えてきた。","さいきん、がいこくじんの かんこうきゃくが ふえて きた。","Recently, foreign tourists have been increasing."],["これから、ますます寒くなっていくでしょう。","これから、ますます さむく なって いくでしょう。","From now on it will get colder and colder."]]},
{p:"～たら［どう］？",m:"A casual suggestion: \"Why don't you ~?\"",ex:[["疲れているなら、少し休んだらどう？","つかれて いるなら、すこし やすんだら どう？","If you're tired, why don't you rest a little?"],["先生に聞いてみたら？","せんせいに きいて みたら？","Why not try asking the teacher?"]]},
{p:"…より…ほうが…",m:"\"Rather than A, B is more ~\". Used for a choice or an opinion.",ex:[["バスで行くより電車で行くほうが早い。","バスで いくより でんしゃで いく ほうが はやい。","Going by train is faster than going by bus."],["派手な服より地味な服のほうが好きです。","はでな ふくより じみな ふくの ほうが すきです。","I like plain clothes more than flashy ones."]]},
{p:"N らしい (typical of)",m:"\"Just like a real N\", \"typical of N\".",ex:[["きょうは春らしい天気ですね。","きょうは はるらしい てんきですね。","Today is real spring weather."],["それはいかにもユキさんらしい考えだ。","それは いかにも ユキさんらしい かんがえだ。","That idea is just like Yuki."]]},
{p:"…らしい (it seems)",m:"\"I hear that ~\" / \"It seems ~\". Based on what you heard or saw.",ex:[["あの城には古い伝説があるらしい。","あの しろには ふるい でんせつが あるらしい。","I hear that castle has an old legend."],["あしたは雨らしいよ。","あしたは あめらしいよ。","It seems it will rain tomorrow."]]},
{p:"N として",m:"\"As N\", in the role or position of N.",ex:[["この村は世界遺産として知られている。","この むらは せかいいさんと して しられて いる。","This village is known as a World Heritage site."],["わたしは通訳として会議に出た。","わたしは つうやくと して かいぎに でた。","I attended the meeting as an interpreter."]]},
{p:"～ず［に］…",m:"\"Without doing ~\". Same as ないで, a bit more formal. する becomes せず.",ex:[["朝ご飯を食べずに出かけた。","あさごはんを たべずに でかけた。","I went out without eating breakfast."],["あわてずに行動してください。","あわてずに こうどう して ください。","Please act without panicking."]]},
{p:"～ず、…",m:"Joins two clauses: \"didn't ~, and ...\" / \"couldn't ~, so ...\".",ex:[["電話がつながらず、困った。","でんわが つながらず、こまった。","The phone wouldn't connect, and I was in trouble."]]},
{p:"～ている (record, experience)",m:"Shows a past fact that is still on record, like history or what someone has done.",ex:[["この遺跡では、これまでに多くの物が発掘されている。","この いせきでは、これまでに おおくの ものが はっくつ されて いる。","Many things have been dug up at these ruins so far."],["その人は南極を三回探検している。","その ひとは なんきょくを さんかい たんけん して いる。","That person has explored Antarctica three times."]]},
{p:"～なんかどう？",m:"A casual way to offer an idea: \"How about ~?\"",ex:[["お昼はラーメンなんかどう？","おひるは ラーメン なんか どう？","How about ramen for lunch?"]]}],
st:{t:"しらかわごうの じゆうこうどう",e:"Free time in Shirakawa-go",s:[["ハルさんとユキさんは、パックツアーでぎふのしらかわごうへ来ました。","ハルさんと ユキさんは、パックツアーで ぎふの しらかわごうへ きました。","Haru and Yuki came to Shirakawa-go in Gifu on a package tour."],["しらかわごうは、世界遺産として知られている村です。","しらかわごうは、せかいいさんと して しられて いる むらです。","Shirakawa-go is a village known as a World Heritage site."],["バスの中で、ハルさんは乗り物に酔ってしまいました。","バスの なかで、ハルさんは のりものに よって しまいました。","On the bus, Haru got motion sick."],["ユキ：少し外を歩いたらどう？空気がおいしいよ。","ユキ：すこし そとを あるいたら どう？くうきが おいしいよ。","Yuki: Why don't you walk outside a little? The air is fresh."],["歩いているうちに、ハルさんは落ち着いてきました。","あるいて いるうちに、ハルさんは おちついて きました。","As they walked, Haru gradually felt better."],["午後は自由行動です。","ごごは じゆうこうどうです。","The afternoon was free time."],["ハル：お城の跡を見に行くっていうのはどう？古い伝説があるらしいよ。","ハル：おしろの あとを みに いくって いうのは どう？ふるい でんせつが あるらしいよ。","Haru: How about going to see the old castle site? I hear there's an old legend."],["ユキ：それも悪くないけど、わたしは屋根の大きい家を見るほうがいいな。","ユキ：それも わるくないけど、わたしは やねの おおきい いえを みる ほうが いいな。","Yuki: That's not bad either, but I'd rather see the houses with big roofs."],["二人は話し合った結果、まず古い家を見ることにしました。","ふたりは はなしあった けっか、まず ふるい いえを みる ことに しました。","After talking it over, they decided to see the old houses first."],["家の中は、いかにも昔の日本らしいふんいきでした。","いえの なかは、いかにも むかしの にほんらしい ふんいきでした。","Inside, the house felt truly like old Japan."],["ガイド：この村の人は、昔から大家族で暮らしているんですよ。","ガイド：この むらの ひとは、むかしから だいかぞくで くらして いるんですよ。","Guide: People in this village have lived in large families since long ago."],["帰りのバスで、ハルさんは酔わずに、のんびり景色を見ていました。","かえりの バスで、ハルさんは よわずに、のんびり けしきを みて いました。","On the bus home, Haru didn't get sick and relaxed, watching the scenery."]],q:[["Why did Yuki suggest walking outside?","Haru felt sick on the bus","It was raining","They were late"],["What did they see first in their free time?","The old houses with big roofs","The castle site","A museum"],["How did Haru feel on the bus home?","Fine, not sick","Sick again","Asleep the whole way"]]},
pq:[["つかれて いるなら、すこし やすんだら＿＿？","どう",["どう","なに","どこ"],"If you're tired, why don't you rest a little?"],["きょうは はる＿＿ てんきですね。","らしい",["らしい","ような","そうな"],"Today is real spring weather."],["あさごはんを たべ＿＿ でかけた。","ずに",["ずに","なくて","ないに"],"I went out without eating breakfast."],["この むらは せかいいさん＿＿ しられて いる。","として",["として","にとって","について"],"This village is known as a World Heritage site."],["これから、ますます さむく なって＿＿でしょう。","いく",["いく","くる","おく"],"It will get colder and colder from now on."]]},
62:{v:`えんそうかい|演奏会|concert
ほうこくしょ|報告書|report
あくび||yawn
はんにん|犯人|culprit
おいかけます|追いかけます|chase
さぎょう|作業|work, task
こぼします||spill
らくがきします|落書きします|scribble, graffiti
よなか|夜中|middle of the night
くらします|暮らします|live
しょどう|書道|calligraphy
めざましどけい|目覚まし時計|alarm clock
なります|鳴ります|ring, sound
おんだん［な］|温暖［な］|warm, mild
かじ|家事|housework
ぐっすり||(sleep) soundly
めいわく|迷惑|trouble, nuisance
かぜぐすり|風邪薬|cold medicine
のりおくれます|乗り遅れます|miss (a train)
くじょう|苦情|complaint
どうしても||no matter what
じちかい|自治会|residents' association
やくいん|役員|officer, board member
ざだんかい|座談会|round-table talk
カルチャーショック||culture shock
それまで||until then
そうぞうしい|騒々しい|noisy
アナウンス||announcement
くろう|苦労|hardship
おかしな||strange, odd
たまらない||unbearable
とかい|都会|city
じゅうたくち|住宅地|residential area
むし|虫|insect
しゃない|車内|inside the train
ホーム||platform
じょうきゃく|乗客|passenger
はいりょします|配慮します|take into account, be considerate
ふくみます|含みます|include
はっしゃベル|発車ベル|departure bell
かならずしも|必ずしも|not necessarily (with negative)
きんじょづきあい|近所づきあい|relations with neighbours`,
g:[{p:"…もの／もんだから",m:"Gives a reason as an excuse: \"Because ~, you see\". もんだから is more casual.",ex:[["目覚まし時計が鳴らなかったものですから、遅れてしまいました。","めざましどけいが ならなかった ものですから、おくれて しまいました。","My alarm clock didn't ring, you see, so I was late."],["道がこんでいたもんだから、乗り遅れちゃった。","みちが こんで いた もんだから、のりおくれちゃった。","The road was crowded, so I missed it."]]},
{p:"～（ら）れる (indirect passive)",m:"Something someone did that caused you trouble: \"I had ~ done (to me)\".",ex:[["夜中にとなりの人に騒がれて、眠れなかった。","よなかに となりの ひとに さわがれて、ねむれなかった。","The neighbours made noise in the middle of the night, and I couldn't sleep."],["帰る途中で雨に降られた。","かえる とちゅうで あめに ふられた。","I got caught in the rain on the way home."]]},
{p:"～（ら）れる (passive of one's things)",m:"Someone does something to your body or belongings: \"XはYにZを～られる\".",ex:[["電車の中で足をふまれた。","でんしゃの なかで あしを ふまれた。","Someone stepped on my foot on the train."],["弟に報告書に落書きされた。","おとうとに ほうこくしょに らくがき された。","My little brother scribbled on my report."]]},
{p:"～たり～たり",m:"Shows things that keep changing back and forth: \"sometimes ~, sometimes ~\".",ex:[["このごろは暑かったり寒かったりする。","このごろは あつかったり さむかったり する。","Lately it's been hot one day and cold the next."],["電気がついたり消えたりしている。","でんきが ついたり きえたり して いる。","The light keeps going on and off."]]},
{p:"V ます＋っぱなし",m:"Something is left as it is, often in a bad way: \"left ~ing\".",ex:[["テレビをつけっぱなしで寝てしまった。","テレビを つけっぱなしで ねて しまった。","I fell asleep with the TV left on."],["目覚まし時計が鳴りっぱなしだった。","めざましどけいが なりっぱなしだった。","The alarm clock kept ringing."]]},
{p:"…おかげで／おかげだ",m:"\"Thanks to ~\". A good result.",ex:[["先生のおかげで、試験に合格できました。","せんせいの おかげで、しけんに ごうかく できました。","Thanks to my teacher, I passed the exam."],["風邪薬を飲んだおかげで、ぐっすり眠れた。","かぜぐすりを のんだ おかげで、ぐっすり ねむれた。","Thanks to the cold medicine, I slept soundly."]]},
{p:"…せいで／せいだ",m:"\"Because of ~\". Blames the cause of a bad result.",ex:[["雪のせいで、電車が止まった。","ゆきの せいで、でんしゃが とまった。","The trains stopped because of the snow."],["寝坊したのは、目覚まし時計のせいだ。","ねぼう したのは、めざましどけいの せいだ。","Oversleeping was the alarm clock's fault."]]},
{p:"…みたいです",m:"A casual way to say \"it seems ~\" or \"like ~\". Same as ようです.",ex:[["となりの人は留守みたいです。","となりの ひとは るすみたいです。","It seems the neighbour is out."]]},
{p:"どちらかと言えば、～ほうだ",m:"\"If anything, I'm more ~\". A soft way to say which side you are on.",ex:[["わたしはどちらかと言えば、都会より田舎のほうが好きだ。","わたしは どちらかと いえば、とかいより いなかの ほうが すきだ。","If anything, I prefer the country to the city."]]},
{p:"～ます／ませんように",m:"A wish or prayer: \"I hope ~\".",ex:[["あしたは雨が降りませんように。","あしたは あめが ふりませんように。","I hope it doesn't rain tomorrow."],["試験に合格できますように。","しけんに ごうかく できますように。","I hope I pass the exam."]]}],
st:{t:"となりの へやの おと",e:"The sound from next door",s:[["ハルさんは都会から静かな住宅地へ引っ越しました。","ハルさんは とかいから しずかな じゅうたくちへ ひっこしました。","Haru moved from the city to a quiet residential area."],["でも、引っ越してから一週間、毎晩夜中にとなりの人に騒がれました。","でも、ひっこして から いっしゅうかん、まいばん よなかに となりの ひとに さわがれました。","But for a week after moving, the neighbour made noise every night in the middle of the night."],["音が大きくなったり小さくなったりして、眠れません。","おとが おおきく なったり ちいさく なったり して、ねむれません。","The sound kept getting louder and softer, and Haru couldn't sleep."],["ある朝、ハルさんは寝坊して、電車に乗り遅れてしまいました。","ある あさ、ハルさんは ねぼう して、でんしゃに のりおくれて しまいました。","One morning, Haru overslept and missed the train."],["上司：ハルさん、どうしたんですか。","じょうし：ハルさん、どう したんですか。","Boss: Haru, what happened?"],["ハル：すみません。夜、あまり眠れなかったものですから。","ハル：すみません。よる、あまり ねむれなかった ものですから。","Haru: I'm sorry. I couldn't sleep much at night, you see."],["その夜、ハルさんはユキさんに相談しました。","その よる、ハルさんは ユキさんに そうだん しました。","That night, Haru talked it over with Yuki."],["ユキ：苦情を言う前に、一度あいさつに行ったらどう？","ユキ：くじょうを いう まえに、いちど あいさつに いったら どう？","Yuki: Before complaining, why not go and say hello once?"],["次の日、ハルさんがとなりへ行くと、若い男の人が出てきました。","つぎの ひ、ハルさんが となりへ いくと、わかい おとこの ひとが でて きました。","The next day, when Haru went next door, a young man came out."],["男の人：音楽の練習をしているんです。迷惑をかけて、すみません。","おとこの ひと：おんがくの れんしゅうを して いるんです。めいわくを かけて、すみません。","Man: I'm practising music. I'm sorry for the trouble."],["来週、演奏会があるので、夜もピアノを弾きっぱなしだったそうです。","らいしゅう、えんそうかいが あるので、よるも ピアノを ひきっぱなしだった そうです。","He had a concert next week, so he'd been playing the piano non-stop even at night."],["話したおかげで、それから夜はとても静かになりました。","はなした おかげで、それから よるは とても しずかに なりました。","Thanks to talking, it was very quiet at night after that."],["ハル：演奏会がうまくいきますように。","ハル：えんそうかいが うまく いきますように。","Haru: I hope the concert goes well."]],q:[["Why was Haru late one morning?","Haru couldn't sleep because of the noise","The train stopped","Haru was sick"],["What was the neighbour doing at night?","Practising the piano","Having a party","Watching TV"],["What did Yuki suggest?","Go and say hello first","Call the police","Move again"]]},
pq:[["めざましどけいが ならなかった＿＿ですから、おくれました。","もの",["もの","こと","はず"],"My alarm didn't ring, you see, so I was late."],["かえる とちゅうで あめに＿＿。","ふられた",["ふられた","ふった","ふらせた"],"I got caught in the rain on the way home."],["テレビを つけ＿＿で ねて しまった。","っぱなし",["っぱなし","ながら","たまま"],"I fell asleep with the TV left on."],["ゆきの＿＿、でんしゃが とまった。","せいで",["せいで","おかげで","ために"],"The trains stopped because of the snow."],["あしたは あめが ふりません＿＿。","ように",["ように","ために","みたい"],"I hope it doesn't rain tomorrow."]]},
63:{v:`ずいひつ|随筆|essay
へんかします|変化します|change
かんちがいします|勘違いします|misunderstand, be mistaken
にちじょう|日常|everyday life
ざつだんします|雑談します|chat, make small talk
にゅうえんりょう|入園料|admission fee (park, zoo)
おとな|大人|adult
そのうち||before long, sooner or later
ちゅうもくします|注目します|pay attention to
いらい|以来|since, ever since
いったい|一体|what on earth
じゅくご|熟語|compound word, idiom
てきせつ［な］|適切［な］|appropriate
しこうさくご|試行錯誤|trial and error
うかびます|浮かびます|come to mind, float
つきぎめ|月極|monthly (contract)
らいにちします|来日します|come to Japan
かんばん|看板|signboard
でくわします|出くわします|come across, run into
わえいじてん|和英辞典|Japanese-English dictionary
ひょっとして||perhaps, by any chance
みょうじ|苗字|family name
なんとなく||somehow, vaguely
はんい|範囲|range, scope
ひろがります|広がります|spread, widen
どうやら||apparently, it seems
けいやくします|契約します|sign a contract
いっしゅん|一瞬|a moment, an instant
よみちがえます|読み違えます|misread
かきとめます|書き留めます|write down, note
ことわざ||proverb
おこのみやき|お好み焼き|okonomiyaki (savoury pancake)
わだい|話題|topic
おもいちがい|思い違い|wrong idea, misunderstanding
ホームパーティ||home party
しったかぶり|知ったかぶり|pretending to know
はじ|恥|shame
きょうかんします|共感します|sympathize
さかさま［な］|逆さま［な］|upside down, reversed
いいかえます|言い換えます|say in other words
しりあい|知り合い|acquaintance
がまんします|我慢します|put up with
ふたご|双子|twins
きゅうか|休暇|vacation, leave
いいわけします|言い訳します|make excuses
てみやげ|手土産|gift for a host
きがおけない|気が置けない|easy to be with, close
きをつかいます|気を使います|be considerate, be careful with
しんようします|信用します|trust
してきします|指摘します|point out
きずつきます|傷つきます|be hurt
なにげない|何気ない|casual, offhand`,
g:[{p:"V ます＋たて",m:"\"Freshly ~ed, just ~ed\". Used for things that were made or done a moment ago.",ex:[["焼きたてのパンは本当においしい。","やきたての パンは ほんとうに おいしい。","Freshly baked bread is really tasty."],["来日したてのころは、看板が全然読めなかった。","らいにち したての ころは、かんばんが ぜんぜん よめなかった。","When I had just come to Japan, I couldn't read the signs at all."]]},
{p:"たとえ～ても／でも",m:"\"Even if ~\". The result does not change, whatever happens.",ex:[["たとえ雨が降っても、試合は行います。","たとえ あめが ふっても、しあいは おこないます。","Even if it rains, the match will be held."],["たとえ子どもでも、まちがいは指摘したほうがいい。","たとえ こどもでも、まちがいは してき した ほうが いい。","Even if it's a child, it's better to point out a mistake."]]},
{p:"～たりしない",m:"A soft \"won't do something like ~\". たり makes it sound less direct.",ex:[["そんなことで怒ったりしないよ。","そんな ことで おこったり しないよ。","I won't get angry over something like that."],["大切な本を人にあげたりしません。","たいせつな ほんを ひとに あげたり しません。","I wouldn't give an important book away."]]},
{p:"N ほど～はない",m:"\"Nothing is as ~ as N\". N is the most ~.",ex:[["気が置けない友達ほど大切なものはない。","きが おけない ともだちほど たいせつな ものは ない。","Nothing is as precious as a friend you can relax with."],["今年の夏ほど暑い夏はなかった。","ことしの なつほど あつい なつは なかった。","There has never been a summer as hot as this one."]]},
{p:"…んだって？",m:"Casual question about something you heard: \"I heard ~, is that right?\"",ex:[["来月、引っ越すんだって？","らいげつ、ひっこすんだって？","I heard you're moving next month?"],["山田さん、双子なんだって？","やまださん、ふたごなんだって？","I heard Yamada is a twin, right?"]]},
{p:"V ます／い-adj／N ＋ながら、～",m:"\"Although ~\". The second part is not what you would expect from the first.",ex:[["日本に十年住んでいながら、漢字があまり読めない。","にほんに じゅうねん すんで いながら、かんじが あまり よめない。","Although I've lived in Japan for ten years, I can't read kanji very well."],["この店はせまいながら、いつも客でいっぱいだ。","この みせは せまいながら、いつも きゃくで いっぱいだ。","Although this shop is small, it's always full of customers."]]},
{p:"…という／ってことだ",m:"Explains or sums up what something means: \"That means ~\". ってこと is casual.",ex:[["「月極」は、月ごとに契約するということです。","「つきぎめ」は、つきごとに けいやく する と いう ことです。","\"Tsukigime\" means you sign a contract month by month."],["つまり、あしたは休みってことだね。","つまり、あしたは やすみって ことだね。","So that means tomorrow is a day off, right?"]]},
{p:"…よね",m:"Checks that the listener agrees, or asks for agreement: \"~, right?\"",ex:[["この話、前にも聞いたよね。","この はなし、まえにも きいたよね。","I've heard this story before, right?"],["会議は三時からですよね。","かいぎは さんじから ですよね。","The meeting starts at three, doesn't it?"]]}],
st:{t:"きが おけない ともだち",e:"A friend you can relax with",s:[["休暇の日、ハルさんは山田さんのホームパーティに行きました。","きゅうかの ひ、ハルさんは やまださんの ホームパーティに いきました。","On a day off, Haru went to Yamada's home party."],["テーブルには焼きたてのお好み焼きがありました。","テーブルには やきたての おこのみやきが ありました。","There was freshly cooked okonomiyaki on the table."],["山田：ユキさんは、わたしの気が置けない友達なんです。","やまだ：ユキさんは、わたしの きが おけない ともだち なんです。","Yamada: Yuki is a friend I can be completely relaxed with."],["それを聞いて、ハルさんは一瞬、心配になりました。","それを きいて、ハルさんは いっしゅん、しんぱいに なりました。","Hearing that, Haru felt worried for a moment."],["「気が置けない」は「信用できない」ということだと思ったからです。","「きが おけない」は「しんよう できない」と いう ことだと おもった からです。","Haru thought \"ki ga okenai\" meant \"can't be trusted\"."],["ハル：ユキさん、山田さんとけんかしたんだって？","ハル：ユキさん、やまださんと けんか したんだって？","Haru: Yuki, I heard you had a fight with Yamada?"],["ユキ：えっ？してないよ。どうして？","ユキ：えっ？ して ないよ。どうして？","Yuki: What? No, we haven't. Why?"],["ハルさんが話すと、ユキさんはわらいました。","ハルさんが はなすと、ユキさんは わらいました。","When Haru explained, Yuki laughed."],["ユキ：気を使わなくてもいい、つまり、とても仲がいいってことだよ。","ユキ：きを つかわなくても いい、つまり、とても なかが いいって ことだよ。","Yuki: It means you don't have to be careful around each other. In other words, you're very close."],["ハルさんは日本に何年も住んでいながら、ずっと逆さまの意味で覚えていたのです。","ハルさんは にほんに なんねんも すんで いながら、ずっと さかさまの いみで おぼえて いたのです。","Although Haru had lived in Japan for years, Haru had remembered it with the opposite meaning all along."],["ハル：恥ずかしい！知ったかぶりをしないで、和英辞典を見ればよかった。","ハル：はずかしい！ しったかぶりを しないで、わえいじてんを みれば よかった。","Haru: How embarrassing! I should have checked the dictionary instead of pretending to know."],["ユキ：こういう思い違いって、よくあるよね。","ユキ：こういう おもいちがいって、よく あるよね。","Yuki: This kind of mix-up happens a lot, doesn't it?"],["山田：たとえまちがえても、言い訳したりしないところがハルさんのいいところですよ。","やまだ：たとえ まちがえても、いいわけ したり しない ところが ハルさんの いい ところですよ。","Yamada: Even when you get it wrong, you don't make excuses. That's what's good about you, Haru."],["ハル：気が置けない友達ほど、うれしいものはありませんね。","ハル：きが おけない ともだちほど、うれしい ものは ありませんね。","Haru: Nothing makes me happier than friends I can relax with."],["その日以来、ハルさんは新しい言葉を聞くと、すぐに書き留めるようになりました。","その ひ いらい、ハルさんは あたらしい ことばを きくと、すぐに かきとめる ように なりました。","Since that day, Haru writes down new words as soon as Haru hears them."]],q:[["What did Haru think \"ki ga okenai\" meant?","Can't be trusted","Very close","Very busy"],["What does it really mean?","Close enough not to be careful","Hard to talk to","Always late"],["What does Haru do since that day?","Writes down new words right away","Stops going to parties","Asks Yamada every day"]]},
pq:[["やき＿＿の パンは おいしい。","たて",["たて","ながら","ほど"],"Freshly baked bread is tasty."],["＿＿ あめが ふっても、しあいは おこないます。","たとえ",["たとえ","もし","いくら"],"Even if it rains, the match will be held."],["らいげつ、ひっこすんだ＿＿？","って",["って","よね","ほど"],"I heard you're moving next month?"],["ことしの なつ＿＿ あつい なつは なかった。","ほど",["ほど","より","まで"],"There has never been a summer as hot as this one."],["にほんに じゅうねん すんで い＿＿、かんじが よめない。","ながら",["ながら","たて","ので"],"Although I've lived in Japan for ten years, I can't read kanji."]]},
64:{v:`テレビアニメ||TV anime
かいせつします|解説します|explain, comment on
ものごと|物事|things, matters
なぞ|謎|mystery, puzzle
たび|旅|journey, trip
かんそう|感想|impression, thoughts
ほうえいします|放映します|broadcast, air
シリーズ||series
ばんぐみ|番組|programme, show
～さい|～際|when, on the occasion of
そんざいします|存在します|exist
むしします|無視します|ignore
かたります|語ります|tell, talk about
さくひん|作品|work (of art)
げんさく|原作|original work
ささえます|支えます|support
マンガか|マンガ家|manga artist
はつばいします|発売します|put on sale
しゅうかんし|週刊誌|weekly magazine
しゅるい|種類|kind, type
しんさく|新作|new work
ヒットします||be a hit
きょだい［な］|巨大［な］|huge
うみだします|生み出します|create, produce
ほしょうします|保証します|guarantee
シーン||scene
しゅじんこう|主人公|main character
えがきます|描きます|depict, draw
まいかい|毎回|every time
ちょくぜん|直前|just before
おこります|起こります|happen, occur
じしゅう|次週|next week
きたいします|期待します|expect, look forward to
むちゅう|夢中|absorbed, crazy about
はげしい|激しい|intense, fierce
おおげさ［な］|大げさ［な］|exaggerated
むかしばなし|昔話|folk tale
ぎんが|銀河|galaxy
てつどう|鉄道|railway
えいえん|永遠|eternity
けつまつ|結末|ending
えいぞう|映像|picture, footage
はまります||get hooked on
れっしゃ|列車|train
ちえ|知恵|wisdom
あらすじ||outline, summary
ばめん|場面|scene
がいしゅつします|外出します|go out
こうかんします|交換します|exchange
じゅうよう［な］|重要［な］|important
たちば|立場|position, standpoint
ぎろんします|議論します|discuss, argue
ひがい|被害|damage
せんでんします|宣伝します|advertise
はやおき|早起き|getting up early
かつどう|活動|activity
かいぜんします|改善します|improve`,
g:[{p:"V た／N の＋際（は）",m:"A formal way to say \"when ~\". Often used in notices and announcements.",ex:[["外出の際は、かぎをかけてください。","がいしゅつの さいは、かぎを かけて ください。","When you go out, please lock the door."],["チェックインする際に、名前を書いてください。","チェックイン する さいに、なまえを かいて ください。","Please write your name when you check in."]]},
{p:"N1、N2 といった N",m:"Gives examples: \"N such as N1 and N2\".",ex:[["アニメやマンガといった作品は、外国でも人気がある。","アニメや マンガと いった さくひんは、がいこくでも にんきが ある。","Works such as anime and manga are popular abroad too."],["ちまきやかしわもちといった食べ物を、五月に食べる。","ちまきや かしわもちと いった たべものを、ごがつに たべる。","In May, people eat foods such as chimaki and kashiwa-mochi."]]},
{p:"N に（も）わたって",m:"Covers a whole period or area: \"over ~, for (as long as) ~\".",ex:[["その番組は十年にわたって放映された。","その ばんぐみは じゅうねんに わたって ほうえい された。","The programme was broadcast over ten years."],["会議は三日にわたって行われた。","かいぎは みっかに わたって おこなわれた。","The meeting went on for three days."]]},
{p:"V ている／V ない／A うちに",m:"(1) \"While ~, before you know it\". (2) \"Before ~ changes\": do it while you still can.",ex:[["見ているうちに、夢中になってしまった。","みて いる うちに、むちゅうに なって しまった。","While I was watching, I got completely hooked."],["料理が冷めないうちに、どうぞ。","りょうりが さめない うちに、どうぞ。","Please eat it before it gets cold."]]},
{p:"N にとって",m:"\"For N, from N's point of view\". Followed by a judgement.",ex:[["わたしにとって、家族はいちばん重要だ。","わたしに とって、かぞくは いちばん じゅうようだ。","For me, family is the most important thing."],["子どもにとって、この本は少しむずかしい。","こどもに とって、この ほんは すこし むずかしい。","For children, this book is a little difficult."]]},
{p:"N とは",m:"Used to define a word or explain what something is: \"~ is / means\".",ex:[["「あいづち」とは、話を聞きながら打つ短い返事のことだ。","「あいづち」とは、はなしを ききながら うつ みじかい へんじの ことだ。","\"Aizuchi\" are short replies you give while listening."],["「早起きは三文の得」とは、早く起きるといいことがあるという意味だ。","「はやおきは さんもんの とく」とは、はやく おきると いい ことが ある と いう いみだ。","\"Hayaoki wa sanmon no toku\" means good things happen if you get up early."]]},
{p:"N において",m:"A formal \"in, at\". Shows the place, time or field.",ex:[["会議は大会議室において行われます。","かいぎは だいかいぎしつに おいて おこなわれます。","The meeting will be held in the large meeting room."],["日本において、マンガは大人も読むものだ。","にほんに おいて、マンガは おとなも よむ ものだ。","In Japan, manga are something adults read too."]]},
{p:"…わけだ／わけである",m:"\"That's why ~, no wonder ~\". A natural result of what was said before.",ex:[["毎回いいところで終わる。だから次も見たくなるわけだ。","まいかい いい ところで おわる。だから つぎも みたく なる わけだ。","It always ends at a good part. That's why you want to see the next one."],["十年も住んでいたのか。日本語が上手なわけだ。","じゅうねんも すんで いたのか。にほんごが じょうずな わけだ。","You lived here for ten years? No wonder your Japanese is good."]]},
{p:"…のではないだろうか",m:"A soft way to give your opinion: \"Isn't it that ~? I think ~\".",ex:[["この問題は、もっと議論したほうがいいのではないだろうか。","この もんだいは、もっと ぎろん した ほうが いい のでは ない だろうか。","Wouldn't it be better to discuss this problem more?"],["その計画は少し大げさなのではないだろうか。","その けいかくは すこし おおげさな のでは ない だろうか。","Isn't that plan a little exaggerated?"]]},
{p:"…っけ",m:"Casual: checking something you've forgotten or aren't sure of: \"What was ~ again?\"",ex:[["あのアニメ、何曜日だっけ？","あの アニメ、なんようびだっけ？","What day is that anime on again?"],["会議は何時からだったっけ？","かいぎは なんじから だったっけ？","What time did the meeting start again?"]]},
{p:"A い（～い）／A な＋げ",m:"\"Looking ~, seeming ~\". Describes how someone looks from outside.",ex:[["子どもたちは楽しげに遊んでいる。","こどもたちは たのしげに あそんで いる。","The children are playing happily."],["彼は何か言いたげな顔をしていた。","かれは なにか いいたげな かおを して いた。","He had a look as if he wanted to say something."]]}],
st:{t:"ぎんがを はしる れっしゃ",e:"The train across the galaxy",s:[["最近、ハルさんはあるテレビアニメにはまっています。","さいきん、ハルさんは ある テレビアニメに はまって います。","Lately, Haru has been hooked on a TV anime."],["銀河を走る列車で旅をする主人公の話です。","ぎんがを はしる れっしゃで たびを する しゅじんこうの はなしです。","It's about a main character who travels on a train across the galaxy."],["原作は週刊誌のマンガで、十年にわたって続いている人気の作品です。","げんさくは しゅうかんしの マンガで、じゅうねんに わたって つづいて いる にんきの さくひんです。","The original is a manga in a weekly magazine, a popular work that has run for ten years."],["最初はなんとなく見ていましたが、見ているうちに夢中になりました。","さいしょは なんとなく みて いましたが、みて いる うちに むちゅうに なりました。","At first Haru watched without much interest, but while watching, Haru got hooked."],["ハル：ユキさん、あのアニメ、何曜日の何時だっけ？","ハル：ユキさん、あの アニメ、なんようびの なんじだっけ？","Haru: Yuki, what day and time is that anime on again?"],["ユキ：土曜日の夜七時だよ。ハルさん、楽しげだね。","ユキ：どようびの よる しちじだよ。ハルさん、たのしげだね。","Yuki: Saturday at seven in the evening. Haru, you look happy."],["ハル：毎回、何かが起こる直前で終わるから、次週が待てないんだ。","ハル：まいかい、なにかが おこる ちょくぜんで おわるから、じしゅうが まてないんだ。","Haru: Every time, it ends right before something happens, so I can't wait for next week."],["ユキ：それは見る人に期待させるための手法なんだよ。だから人気があるわけ。","ユキ：それは みる ひとに きたい させる ための しゅほう なんだよ。だから にんきが ある わけ。","Yuki: That's a technique to make the viewers look forward to it. That's why it's popular."],["ハル：なるほど。わたしにとって、土曜日がいちばん楽しみな日になったわけだ。","ハル：なるほど。わたしに とって、どようびが いちばん たのしみな ひに なった わけだ。","Haru: I see. So for me, Saturday has become the day I look forward to most."],["ユキ：日本において、アニメやマンガといった作品は、子どもだけのものじゃないからね。","ユキ：にほんに おいて、アニメや マンガと いった さくひんは、こどもだけの ものじゃ ないからね。","Yuki: In Japan, works such as anime and manga aren't just for children, you know."],["ハル：アニメとは、大人も夢中になれるものなんだね。","ハル：アニメとは、おとなも むちゅうに なれる ものなんだね。","Haru: So anime is something adults can get hooked on too."],["その夜、二人は結末について議論しました。","その よる、ふたりは けつまつに ついて ぎろん しました。","That night, the two of them argued about the ending."],["ユキ：主人公は最後に家に帰るのではないだろうか。","ユキ：しゅじんこうは さいごに いえに かえる のでは ない だろうか。","Yuki: Don't you think the main character goes home in the end?"],["ハル：どうかな。でも、最終回を見る際は、いっしょに見ようね。","ハル：どうかな。でも、さいしゅうかいを みる さいは、いっしょに みようね。","Haru: Who knows. But when we watch the last episode, let's watch it together."]],q:[["What is the anime about?","A main character travelling by train across the galaxy","A soccer team","A family restaurant"],["Why can't Haru wait for next week?","Each episode ends just before something happens","The episodes are very short","Yuki tells the ending"],["What does Haru suggest for the last episode?","Watching it together","Reading the manga first","Not watching it"]]},
pq:[["がいしゅつの＿＿は、かぎを かけて ください。","さい",["さい","うち","とき"],"When you go out, please lock the door."],["みて いる＿＿、むちゅうに なった。","うちに",["うちに","あいだ","までに"],"While I was watching, I got hooked."],["わたしに＿＿、かぞくは いちばん じゅうようだ。","とって",["とって","ついて","よって"],"For me, family is the most important."],["その ばんぐみは じゅうねんに＿＿ ほうえい された。","わたって",["わたって","とって","おいて"],"The programme was broadcast over ten years."],["あの アニメ、なんようびだ＿＿？","っけ",["っけ","って","よね"],"What day is that anime on again?"]]},
65:{v:`みぎにでる|右に出る|be better than
けんそんします|謙遜します|be modest
そこで||so, then
ぎょうれつ|行列|queue, line
いっけん|一見|at first glance
わりあい|割合|proportion; relatively
こうせいします|構成します|make up, compose
そしき|組織|organization
しゅうだん|集団|group
ぶんたんします|分担します|share (work)
さすがに||as you'd expect
のうりつ|能率|efficiency
とうじょうします|登場します|appear
じんざい|人材|talented people
ほうそく|法則|law, rule
わきやく|脇役|supporting role
きゃくほん|脚本|script
じょじょに|徐々に|gradually
りそうてき［な］|理想的［な］|ideal
げんしょう|現象|phenomenon
しにせ|老舗|long-established shop
すぐれます|優れます|be excellent
たいこ|太鼓|drum
うで|腕|skill; arm
じもと|地元|local area, home town
とりひきさき|取引先|client, business partner
かいたくします|開拓します|open up, develop
なにしろ|何しろ|anyway, after all
ちしき|知識|knowledge
せいか|成果|result, achievement
みをむすびます|実を結びます|bear fruit
みがきます|磨きます|polish, improve (a skill)
とくい［な］|得意［な］|good at
さいのう|才能|talent
こうい|好意|kindness, goodwill
だいだい|代々|for generations
しんこうします|進行します|move forward, run (an event)
ぶか|部下|staff (under you)
こうはい|後輩|junior
じゅみょう|寿命|lifespan
もちいます|用います|use
てんしょくします|転職します|change jobs
かんきょうもんだい|環境問題|environmental problem
けいえいします|経営します|run (a business)
ろんぶん|論文|paper, thesis
だいめい|題名|title
こんらんします|混乱します|be confused
ちょうせいします|調整します|adjust, arrange
とうばん|当番|(person) on duty
こうたいします|交代します|take turns
きよう［な］|器用［な］|skilful, good with hands
しんらいします|信頼します|trust
ていきょうします|提供します|provide
あっというま|あっという間|in no time
きんきゅう|緊急|emergency
りえき|利益|profit
ぶんや|分野|field
のりこえます|乗り越えます|overcome
まじめ［な］|真面目［な］|serious, hard-working
かしこい|賢い|clever`,
g:[{p:"N という N",m:"Names something the listener may not know: \"a N called ~\".",ex:[["山田という後輩が手伝ってくれた。","やまだと いう こうはいが てつだって くれた。","A junior called Yamada helped me."],["「老舗」という言葉を知っていますか。","「しにせ」と いう ことばを しって いますか。","Do you know the word \"shinise\"?"]]},
{p:"V る／N の＋たびに",m:"\"Every time ~\". Each time A happens, B happens too.",ex:[["この写真を見るたびに、地元を思い出す。","この しゃしんを みる たびに、じもとを おもいだす。","Every time I see this photo, I think of my home town."],["旅行のたびに、おみやげを買いすぎてしまう。","りょこうの たびに、おみやげを かいすぎて しまう。","Every time I travel, I buy too many souvenirs."]]},
{p:"N に関する N／N に関して",m:"\"About, related to ~\". A more formal について.",ex:[["環境問題に関する論文を書いている。","かんきょうもんだいに かんする ろんぶんを かいて いる。","I'm writing a paper on environmental problems."],["その件に関して、何か知っていますか。","その けんに かんして、なにか しって いますか。","Do you know anything about that matter?"]]},
{p:"…わけではない",m:"\"It's not that ~, it doesn't mean ~\". Corrects what people might think.",ex:[["料理がきらいなわけではない。時間がないだけだ。","りょうりが きらいな わけでは ない。じかんが ない だけだ。","It's not that I dislike cooking. I just don't have time."],["日本人がみんな器用なわけではない。","にほんじんが みんな きような わけでは ない。","Not all Japanese people are good with their hands."]]},
{p:"…のではないか",m:"A guess or worry said softly: \"Maybe ~, I'm afraid ~\".",ex:[["このままでは間に合わないのではないか。","この ままでは まにあわない のでは ないか。","At this rate, I'm afraid we won't make it."],["彼はもう帰ったのではないか。","かれは もう かえった のでは ないか。","Maybe he has already gone home."]]},
{p:"…のだ／んです",m:"Gives the real reason or the explanation behind something.",ex:[["実は、資料は後輩が作ってくれたのだ。","じつは、しりょうは こうはいが つくって くれたのだ。","Actually, my junior made the materials."],["遅れてすみません。電車が止まったんです。","おくれて すみません。でんしゃが とまったんです。","Sorry I'm late. The train stopped."]]},
{p:"～ほどのもの／ことではない",m:"\"It's not something worth ~, not a big enough deal to ~\".",ex:[["ほめられるほどのものではありません。","ほめられる ほどの ものでは ありません。","It's not worth praising."],["医者に行くほどのことではない。","いしゃに いく ほどの ことでは ない。","It's not serious enough to see a doctor."]]},
{p:"～だけじゃなく／だけでなく",m:"\"Not only ~ but also ~\".",ex:[["彼は料理だけじゃなく、太鼓も上手だ。","かれは りょうりだけじゃ なく、たいこも じょうずだ。","He's good not only at cooking but also at taiko."],["この店は味だけでなく、サービスもいい。","この みせは あじだけで なく、サービスも いい。","This shop is good not only in taste but in service too."]]},
{p:"N といえば",m:"\"Speaking of ~, when it comes to ~\". Brings up what comes to mind first.",ex:[["京都といえば、古いお寺が有名だ。","きょうとと いえば、ふるい おてらが ゆうめいだ。","When it comes to Kyoto, old temples are famous."],["器用といえば、山田さんだね。","きようと いえば、やまださんだね。","Speaking of skilful people, it's Yamada."]]}],
st:{t:"みぎに でる ひと",e:"No one does it better",s:[["ハルさんのチームは、来月、環境問題に関する発表をすることになりました。","ハルさんの チームは、らいげつ、かんきょうもんだいに かんする はっぴょうを する ことに なりました。","Haru's team was to give a presentation on environmental problems next month."],["メンバーは四人で、仕事を分担して準備を始めました。","メンバーは よにんで、しごとを ぶんたん して じゅんびを はじめました。","There were four members, and they shared the work and started preparing."],["でも、ハルさんはパソコンの作業が得意なわけではありません。","でも、ハルさんは パソコンの さぎょうが とくいな わけでは ありません。","But Haru isn't exactly good at computer work."],["資料を作るたびに、どこかをまちがえてしまいます。","しりょうを つくる たびに、どこかを まちがえて しまいます。","Every time Haru made the materials, something went wrong."],["ハル：このままでは、発表に間に合わないのではないか。","ハル：この ままでは、はっぴょうに まにあわない のでは ないか。","Haru: At this rate, I'm afraid we won't be ready in time."],["そこで、山田という後輩が手伝ってくれることになりました。","そこで、やまだと いう こうはいが てつだって くれる ことに なりました。","So a junior called Yamada offered to help."],["山田さんは一見おとなしいですが、とても器用な人です。","やまださんは いっけん おとなしい ですが、とても きような ひとです。","Yamada seems quiet at first glance, but is very skilful."],["資料だけじゃなく、グラフや写真もあっという間に作ってくれました。","しりょうだけじゃ なく、グラフや しゃしんも あっと いう まに つくって くれました。","Yamada made not only the materials but the graphs and photos too, in no time."],["発表の日、上司がハルさんをほめました。","はっぴょうの ひ、じょうしが ハルさんを ほめました。","On the day of the presentation, the boss praised Haru."],["上司：すばらしい発表だった。資料作りでハルさんの右に出る人はいないね。","じょうし：すばらしい はっぴょうだった。しりょうづくりで ハルさんの みぎに でる ひとは いないね。","Boss: A wonderful presentation. Nobody makes materials better than you, Haru."],["ハル：いえ、ほめられるほどのものではありません。","ハル：いえ、ほめられる ほどの ものでは ありません。","Haru: Oh no, it's not worth praising."],["ハル：実は、資料はほとんど山田さんが作ってくれたのです。","ハル：じつは、しりょうは ほとんど やまださんが つくって くれたのです。","Haru: Actually, Yamada made most of the materials."],["上司：そうか。器用といえば、やっぱり山田さんだな。","じょうし：そうか。きようと いえば、やっぱり やまださんだな。","Boss: I see. When it comes to skilful people, it's Yamada after all."],["上司：二人とも、よくがんばった。努力が実を結んだね。","じょうし：ふたりとも、よく がんばった。どりょくが みを むすんだね。","Boss: You both worked hard. Your effort has paid off."],["その日以来、ハルさんは山田さんを心から信頼するようになりました。","その ひ いらい、ハルさんは やまださんを こころから しんらい する ように なりました。","Since that day, Haru has trusted Yamada from the heart."]],q:[["What was the presentation about?","Environmental problems","A new product","A trip to Kyoto"],["Who made most of the materials?","Yamada","Haru","The boss"],["How did Haru answer the boss's praise?","Modestly, saying it wasn't worth praising","By asking for a raise","By saying nothing"]]},
pq:[["この しゃしんを みる＿＿、じもとを おもいだす。","たびに",["たびに","うちに","ために"],"Every time I see this photo, I think of my home town."],["かんきょうもんだいに＿＿ ろんぶんを かいて いる。","かんする",["かんする","とって","よる"],"I'm writing a paper on environmental problems."],["りょうりが きらいな＿＿ではない。","わけ",["わけ","はず","もの"],"It's not that I dislike cooking."],["ほめられる＿＿ものでは ありません。","ほどの",["ほどの","だけの","ための"],"It's not worth praising."],["きょうとと＿＿、ふるい おてらが ゆうめいだ。","いえば",["いえば","いって","いうと"],"When it comes to Kyoto, old temples are famous."]]},
66:{v:`こじんじょうほう|個人情報|personal information
りゅうしゅつします|流出します|leak out, flow out
しんぶんきじ|新聞記事|newspaper article
がいよう|概要|outline, summary
すばやい||quick
ふこう［な］|不幸［な］|unhappy, unfortunate
さいわい|幸い|luckily
なぐさめます|慰めます|comfort
もれます|漏れます|leak
はんばいします|販売します|sell
かのうせい|可能性|possibility
しめい|氏名|full name
しょくぎょう|職業|occupation
せいねんがっぴ|生年月日|date of birth
およびます|及びます|reach, extend to
せいきゅうしょ|請求書|bill, invoice
はんめいします|判明します|become clear
すでに|既に|already
おうじて|応じて|according to
しはらい|支払い|payment
かんりします|管理します|manage
じたい|事態|situation
ないぶ|内部|inside
もとめます|求めます|ask for, request
こうしんします|更新します|renew, update
ふりこみます|振り込みます|transfer (money)
だまします||deceive, trick
げんこう|原稿|manuscript, draft
みだし|見出し|headline
すべらせます|滑らせます|let slip
ねんざします|捻挫します|sprain
こうかいします|後悔します|regret
おちこみます|落ち込みます|feel down
てんとうします|転倒します|fall over
はげまします|励まします|encourage
ハンドル||steering wheel, handlebar
じんしんじこ|人身事故|accident with injury
あやうく|危うく|nearly, almost
させつします|左折します|turn left
とびだします|飛び出します|run out, jump out
スリップします||skid, slip
くよくよします||worry, brood
おごります||treat (someone)
しめきり|締切|deadline
よそみ|よそ見|looking away
にゅうりょくします|入力します|input, enter
こっせつします|骨折します|break a bone
かいはつします|開発します|develop
ようきゅうします|要求します|demand
あらためます|改めます|change, revise
したがいます|従います|follow, obey
きゅうげき［な］|急激［な］|sudden, rapid
こうれいか|高齢化|ageing (of society)
じゅよう|需要|demand
ちょうせんします|挑戦します|challenge, try
そなえます|備えます|prepare for
よそくします|予測します|predict
ひなんします|避難します|take shelter, evacuate
とつぜん|突然|suddenly
かんげいします|歓迎します|welcome
とうぜん|当然|naturally, of course
よびかけます|呼びかけます|call on, appeal to
まんせき|満席|full (seats)
ていしゅつします|提出します|hand in, submit
おもわず|思わず|without thinking`,
g:[{p:"N に応じて",m:"\"According to ~, depending on ~\". The amount or way changes to fit N.",ex:[["予算に応じて、旅行のプランを選べます。","よさんに おうじて、りょこうの プランを えらべます。","You can choose a travel plan according to your budget."],["体の調子に応じて、練習の量を変えている。","からだの ちょうしに おうじて、れんしゅうの りょうを かえて いる。","I change how much I practise depending on how I feel."]]},
{p:"N によって",m:"(1) \"Depending on N\" (it differs). (2) Shows the cause or the means.",ex:[["国によって、習慣がちがう。","くにに よって、しゅうかんが ちがう。","Customs differ from country to country."],["大雨によって、電車が止まった。","おおあめに よって、でんしゃが とまった。","The trains stopped because of heavy rain."]]},
{p:"…とみられる",m:"News style: \"It is believed that ~, ~ is thought to be\".",ex:[["事故の原因は、スピードの出しすぎとみられる。","じこの げんいんは、スピードの だしすぎと みられる。","The cause of the accident is believed to be speeding."],["個人情報が流出したとみられる。","こじんじょうほうが りゅうしゅつ したと みられる。","Personal information is believed to have leaked."]]},
{p:"…としている",m:"News style: reports someone's official view: \"(X) says that ~\".",ex:[["会社は「早急に調査する」としている。","かいしゃは「さっきゅうに ちょうさ する」と して いる。","The company says it will investigate quickly."],["警察は事故の原因を調べているとしている。","けいさつは じこの げんいんを しらべて いると して いる。","The police say they are looking into the cause of the accident."]]},
{p:"…にもかかわらず",m:"\"Despite ~, even though ~\". The result is surprising.",ex:[["雨にもかかわらず、たくさんの人が集まった。","あめにも かかわらず、たくさんの ひとが あつまった。","Despite the rain, a lot of people gathered."],["注意したにもかかわらず、また同じまちがいをした。","ちゅうい したにも かかわらず、また おなじ まちがいを した。","Even though I was warned, I made the same mistake again."]]},
{p:"N／V る＋とともに",m:"(1) \"Together with ~\". (2) \"As ~ changes, ... changes too\".",ex:[["時間とともに、痛みがなくなった。","じかんと ともに、いたみが なくなった。","The pain went away with time."],["高齢化が進むとともに、介護の需要が増えている。","こうれいかが すすむと ともに、かいごの じゅようが ふえて いる。","As society ages, the demand for care is growing."]]},
{p:"V た＋ところ",m:"\"When I did ~, (I found that) ~\". The result of trying something.",ex:[["病院で見てもらったところ、骨折ではなかった。","びょういんで みて もらった ところ、こっせつでは なかった。","When I had it checked at the hospital, it wasn't broken."],["問い合わせたところ、もう満席だった。","といあわせた ところ、もう まんせきだった。","When I asked, it was already full."]]},
{p:"あんまり／あまり～から／ので",m:"\"Because it was so ~\". The degree is the reason.",ex:[["あまり急いでいたから、よそ見をしてしまった。","あまり いそいで いたから、よそみを して しまった。","I was in such a hurry that I looked away."],["あんまりおいしかったので、全部食べてしまった。","あんまり おいしかったので、ぜんぶ たべて しまった。","It was so delicious that I ate it all."]]},
{p:"V る＋ところだった",m:"\"Almost ~, nearly ~\". Something bad nearly happened. Often with 危うく or もう少しで.",ex:[["危うく人とぶつかるところだった。","あやうく ひとと ぶつかる ところだった。","I almost ran into someone."],["もう少しで締切を忘れるところだった。","もう すこしで しめきりを わすれる ところだった。","I nearly forgot the deadline."]]},
{p:"N に限って",m:"\"Just when ~, of all times ~\" (something bad happens). Or \"N, of all people, wouldn't ~\".",ex:[["急いでいる日に限って、雨が降る。","いそいで いる ひに かぎって、あめが ふる。","It always rains on the very day I'm in a hurry."],["うちの子に限って、うそをつくはずがない。","うちの こに かぎって、うそを つく はずが ない。","My child, of all children, would never lie."]]}],
st:{t:"あぶなかった あさ",e:"A close call one morning",s:[["ある朝、テレビでニュースが流れていました。","ある あさ、テレビで ニュースが ながれて いました。","One morning, the news was on TV."],["「けさの事故の原因は、雨によるスリップとみられます。」","「けさの じこの げんいんは、あめに よる スリップと みられます。」","\"The cause of this morning's accident is believed to be skidding in the rain.\""],["「警察は、雨の日は特にスピードに気をつけてほしいとしています。」","「けいさつは、あめの ひは とくに スピードに きを つけて ほしいと して います。」","\"The police say they want people to be especially careful about speed on rainy days.\""],["その日、ハルさんは寝坊してしまいました。急いでいる日にかぎって、雨が降っています。","その ひ、ハルさんは ねぼう して しまいました。いそいで いる ひに かぎって、あめが ふって います。","That day, Haru overslept. Just when Haru was in a hurry, it was raining."],["雨にもかかわらず、ハルさんは自転車で会社へ向かいました。","あめにも かかわらず、ハルさんは じてんしゃで かいしゃへ むかいました。","Despite the rain, Haru headed to work by bike."],["あまり急いでいたから、ついよそ見をしてしまいました。","あまり いそいで いたから、つい よそみを して しまいました。","Haru was in such a hurry that Haru looked away for a moment."],["角を左折した時、突然子どもが飛び出してきました。","かどを させつ した とき、とつぜん こどもが とびだして きました。","As Haru turned left at the corner, a child suddenly ran out."],["ハルさんは思わずハンドルを切りました。危うく子どもとぶつかるところでした。","ハルさんは おもわず ハンドルを きりました。あやうく こどもと ぶつかる ところでした。","Haru turned the handlebars without thinking. Haru almost hit the child."],["幸い子どもは無事でしたが、ハルさんは転倒して、足を捻挫しました。","さいわい こどもは ぶじでしたが、ハルさんは てんとう して、あしを ねんざ しました。","Luckily the child was fine, but Haru fell and sprained a foot."],["病院で見てもらったところ、骨折ではありませんでした。","びょういんで みて もらった ところ、こっせつでは ありませんでした。","When Haru had it checked at the hospital, it wasn't broken."],["ハルさんは、よそ見をしたことを後悔して、落ち込みました。","ハルさんは、よそみを した ことを こうかい して、おちこみました。","Haru regretted looking away and felt down."],["ユキ：くよくよしないで。子どもがけがをしなくて、本当によかったよ。","ユキ：くよくよ しないで。こどもが けがを しなくて、ほんとうに よかったよ。","Yuki: Don't brood about it. It's really good that the child wasn't hurt."],["上司は、ハルさんの足の具合に応じて、仕事の時間を短くしてくれました。","じょうしは、ハルさんの あしの ぐあいに おうじて、しごとの じかんを みじかく して くれました。","The boss shortened Haru's working hours according to how the foot was doing."],["時間とともに、足の痛みもなくなりました。","じかんと ともに、あしの いたみも なくなりました。","With time, the pain in the foot went away too."],["今では、雨の日はバスで会社へ行くことにしています。","いまでは、あめの ひは バスで かいしゃへ いく ことに して います。","Now Haru makes a point of taking the bus to work on rainy days."]],q:[["Why did Haru look away?","Haru was in a great hurry","Haru was reading the news","Haru saw a friend"],["What happened to Haru's foot?","It was sprained, not broken","It was broken","Nothing happened"],["What does Haru do now on rainy days?","Takes the bus","Rides slowly","Stays home"]]},
pq:[["よさんに＿＿、プランを えらべます。","おうじて",["おうじて","よって","とって"],"You can choose a plan according to your budget."],["あめにも＿＿、たくさんの ひとが あつまった。","かかわらず",["かかわらず","かぎらず","かんして"],"Despite the rain, many people gathered."],["といあわせた＿＿、もう まんせきだった。","ところ",["ところ","ばかり","たびに"],"When I asked, it was already full."],["あやうく ひとと ぶつかる＿＿だった。","ところ",["ところ","はず","わけ"],"I almost ran into someone."],["いそいで いる ひに＿＿、あめが ふる。","かぎって",["かぎって","とって","わたって"],"It always rains on the very day I'm in a hurry."]]},
67:{v:`こよみ|暦|calendar, almanac
おにいちゃん|お兄ちゃん|big brother
ほんらい|本来|originally
ふび|不備|defect, something missing
おぎないます|補います|make up for
よびな|呼び名|name, what something is called
ずれます||shift, be off
しんれき|新暦|new (solar) calendar
きゅうれき|旧暦|old (lunar) calendar
なづけます|名づけます|name
しょじゅん|初旬|early part of the month
しょうじます|生じます|arise, occur
ながねん|長年|many years
きりかえます|切り替えます|switch
たいせい|体制|system
かかえます|抱えます|have (a problem); hold
かいけい|会計|accounting; the bill
ねんど|年度|fiscal or school year
せいよう|西洋|the West
いってい|一定|fixed, certain
じっしします|実施します|carry out
とまどいます|戸惑います|be confused
とうじ|当時|at that time
しめます|占めます|take up, account for
ふそくします|不足します|be short of
どうにゅうします|導入します|introduce
よくじつ|翌日|the next day
けつだんします|決断します|decide
かいひします|回避します|avoid
さくせいします|作成します|make, draw up
せつぶん|節分|Setsubun (bean-throwing day)
ぎょうじ|行事|event
リビングルーム||living room
ごぶさた|ご無沙汰|not being in touch for a long time
くちにあいます|口に合います|suit one's taste
じゃまします|邪魔します|disturb
おめん|お面|mask
いまどき|今どき|these days
しき|四季|four seasons
ひなまつり|ひな祭り|Doll Festival
ひなにんぎょう|ひな人形|hina dolls
みぢか［な］|身近［な］|familiar, close
とくさんひん|特産品|local speciality
さかん［な］|盛ん［な］|thriving, popular
ふくすう|複数|several
ちょうじょう|頂上|summit
ひきかえします|引き返します|turn back
よそうします|予想します|expect
なっとくします|納得します|be convinced
ほうしん|方針|policy, plan
かせぎます|稼ぎます|earn
しろうと|素人|amateur
そうとう［な］|相当［な］|considerable
どくがくします|独学します|teach oneself
きじゅん|基準|standard
まけずぎらい|負けず嫌い|hating to lose
きがえます|着替えます|change clothes
でんせつ|伝説|legend
たき|滝|waterfall
さからいます|逆らいます|go against`,
g:[{p:"N からなる",m:"\"Made up of ~, consists of ~\".",ex:[["日本は四つの大きな島からなる。","にほんは よっつの おおきな しまから なる。","Japan is made up of four large islands."],["この委員会は十人のメンバーからなる。","この いいんかいは じゅうにんの メンバーから なる。","This committee consists of ten members."]]},
{p:"N としては",m:"\"As N, for N\". Speaks from that position or compared with others of that kind.",ex:[["わたしとしては、この案に賛成です。","わたしと しては、この あんに さんせいです。","As for me, I agree with this plan."],["外国人としては、日本語がとても上手だ。","がいこくじんと しては、にほんごが とても じょうずだ。","For a foreigner, their Japanese is very good."]]},
{p:"N 上（じょう）",m:"\"From the point of view of N, in terms of N\".",ex:[["暦の上では、もう春だ。","こよみの うえでは、もう はるだ。","According to the calendar, it's already spring."],["健康上の理由で、仕事を休んだ。","けんこうじょうの りゆうで、しごとを やすんだ。","I took time off for health reasons."]]},
{p:"N により／による",m:"Formal \"by, because of, depending on N\".",ex:[["地方により、行事のやり方がちがう。","ちほうに より、ぎょうじの やりかたが ちがう。","The way the event is held differs from region to region."],["台風による被害が出ている。","たいふうに よる ひがいが でて いる。","There is damage caused by the typhoon."]]},
{p:"…ことから",m:"\"Because ~, from the fact that ~\". Explains where a name or idea came from.",ex:[["この町は温泉が多いことから、「湯の町」と呼ばれている。","この まちは おんせんが おおい ことから、「ゆの まち」と よばれて いる。","This town is called \"the hot-spring town\" because it has many hot springs."],["足跡があったことから、だれかが来たと分かった。","あしあとが あった ことから、だれかが きたと わかった。","Because there were footprints, we knew someone had come."]]},
{p:"V ない＋ざるを得ない",m:"\"Have no choice but to ~\". You don't want to, but must. (する → せざるを得ない)",ex:[["電車が止まったので、タクシーで行かざるを得なかった。","でんしゃが とまったので、タクシーで いかざるを えなかった。","The trains stopped, so I had no choice but to take a taxi."],["予算が足りないので、計画を変更せざるを得ない。","よさんが たりないので、けいかくを へんこう せざるを えない。","The budget is short, so we have to change the plan."]]},
{p:"V て＋初めて",m:"\"Only after ~ (did I realise)\".",ex:[["病気になって初めて、健康の大切さが分かった。","びょうきに なって はじめて、けんこうの たいせつさが わかった。","Only after getting sick did I understand how important health is."],["実際に見て初めて、その大きさにおどろいた。","じっさいに みて はじめて、その おおきさに おどろいた。","Only when I actually saw it was I surprised by its size."]]},
{p:"N ったら",m:"Casual. Talks about someone with surprise, fondness or a little annoyance.",ex:[["お兄ちゃんったら、また寝坊してる。","おにいちゃんったら、また ねぼう してる。","Oh, my brother is oversleeping again."],["うちの犬ったら、何でも食べちゃうの。","うちの いぬったら、なんでも たべちゃうの。","Honestly, our dog eats anything."]]},
{p:"…にしては",m:"\"For ~, considering ~\". The result is different from what you'd expect.",ex:[["五才にしては、話がとても上手だ。","ごさいに しては、はなしが とても じょうずだ。","For a five-year-old, she talks very well."],["独学にしては、相当上手だね。","どくがくに しては、そうとう じょうずだね。","For someone who taught themselves, you're really good."]]},
{p:"…からには",m:"\"Now that ~, since ~\" (you should/must). Shows strong resolve.",ex:[["引き受けたからには、最後までやるつもりだ。","ひきうけた からには、さいごまで やる つもりだ。","Now that I've taken it on, I intend to see it through."],["日本に来たからには、日本語をしっかり勉強したい。","にほんに きた からには、にほんごを しっかり べんきょう したい。","Since I've come to Japan, I want to study Japanese properly."]]},
{p:"…でしょ（う）？",m:"Casual, rising tone: \"~, right? See?\" Asks the listener to agree.",ex:[["この人形、きれいでしょ？","この にんぎょう、きれいでしょ？","This doll is pretty, isn't it?"],["だから言ったでしょ？","だから いったでしょ？","See, I told you so!"]]}],
st:{t:"ハナちゃんの ひなまつり",e:"Hana's Doll Festival",s:[["三月三日、ハルさんはハナちゃんの家のひな祭りに招待されました。","さんがつ みっか、ハルさんは ハナちゃんの いえの ひなまつりに しょうたい されました。","On March 3rd, Haru was invited to the Doll Festival at Hana's house."],["招待されたからには、何か手土産を持っていきたいと思いました。","しょうたい された からには、なにか てみやげを もって いきたいと おもいました。","Since Haru had been invited, Haru wanted to bring a small gift."],["そこで、ハルさんは地方の特産品のお菓子を買っていきました。","そこで、ハルさんは ちほうの とくさんひんの おかしを かって いきました。","So Haru bought some sweets that were a local speciality."],["リビングルームには、りっぱなひな人形がかざってありました。","リビングルームには、りっぱな ひなにんぎょうが かざって ありました。","Splendid hina dolls were on display in the living room."],["ハナ：ハルさん、きれいでしょ？","ハナ：ハルさん、きれいでしょ？","Hana: Haru, aren't they pretty?"],["お母さんによると、このひな人形は十五の人形からなるそうです。","おかあさんに よると、この ひなにんぎょうは じゅうごの にんぎょうから なる そうです。","According to Hana's mother, this set is made up of fifteen dolls."],["写真では見たことがありましたが、実際に見て初めて、その美しさが分かりました。","しゃしんでは みた ことが ありましたが、じっさいに みて はじめて、その うつくしさが わかりました。","Haru had seen them in photos, but only after seeing them for real did Haru understand how beautiful they were."],["母：ももの花がさくころであることから、「ももの節句」とも呼ばれるんですよ。","はは：ももの はなが さく ころで ある ことから、「ももの せっく」とも よばれるんですよ。","Mother: Because it's the time when peach trees bloom, it's also called the Peach Festival."],["母：でも本来は旧暦の行事なので、暦の上ではもう少し後なんです。","はは：でも ほんらいは きゅうれきの ぎょうじ なので、こよみの うえでは もう すこし あとなんです。","Mother: But it was originally an event on the old calendar, so by that calendar it comes a little later."],["母：地方により、四月にお祝いするところもあるんですよ。","はは：ちほうに より、しがつに おいわい する ところも あるんですよ。","Mother: Depending on the region, some places celebrate it in April."],["ハル：外国人としては、こういう話を聞くのがとても楽しいです。","ハル：がいこくじんと しては、こういう はなしを きくのが とても たのしいです。","Haru: As a foreigner, I really enjoy hearing stories like this."],["母：ハナったら、今日はずっとハルさんのそばを離れないのね。","はは：ハナったら、きょうは ずっと ハルさんの そばを はなれないのね。","Mother: Oh, Hana, you haven't left Haru's side all day."],["ハル：ハナちゃんは五さいにしては、話がとても上手ですね。","ハル：ハナちゃんは ごさいに しては、はなしが とても じょうずですね。","Haru: For a five-year-old, Hana talks very well."],["母：ひな人形は、お祭りが終わったら、すぐに片付けざるを得ないんです。","はは：ひなにんぎょうは、おまつりが おわったら、すぐに かたづけざるを えないんです。","Mother: We have to put the dolls away as soon as the festival is over."],["片付けるのがおそいと、結婚もおそくなるという伝説があるからです。","かたづけるのが おそいと、けっこんも おそく なると いう でんせつが ある からです。","That's because there's a legend that if you're late putting them away, marriage comes late too."]],q:[["What did Haru bring?","Local speciality sweets","Flowers","A doll"],["How many dolls are in the set?","Fifteen","Five","Three"],["Why must the dolls be put away quickly?","A legend says marriage will come late otherwise","They get dusty","Hana wants to play outside"]]},
pq:[["にほんは よっつの おおきな しまから＿＿。","なる",["なる","する","ある"],"Japan is made up of four large islands."],["でんしゃが とまったので、タクシーで いかざるを＿＿。","えなかった",["えなかった","しなかった","なかった"],"I had no choice but to take a taxi."],["びょうきに なって＿＿、けんこうの たいせつさが わかった。","はじめて",["はじめて","から","まで"],"Only after getting sick did I understand how important health is."],["ごさいに＿＿、はなしが じょうずだ。","しては",["しては","とっては","よっては"],"For a five-year-old, she talks very well."],["ひきうけた＿＿、さいごまで やる つもりだ。","からには",["からには","ことから","からして"],"Now that I've taken it on, I'll see it through."]]},
68:{v:`えんぴつけずり|鉛筆削り|pencil sharpener
こううん|幸運|good luck
とうじょうじんぶつ|登場人物|characters (in a story)
かいしゃくします|解釈します|interpret
いいかえします|言い返します|talk back
しゅうふくします|修復します|repair, restore
おそらく||probably
うすぎたない|薄汚い|grubby, dirty
ぴかぴか［な］||shiny
しんぴん|新品|brand-new item
てにいれます|手に入れます|obtain, get
ざらに||commonly, often
めを とめます|目をとめます|notice
しょくえん|食塩|table salt
ながしだい|流し台|kitchen sink
しゅうりや|修理屋|repair shop
マニアック||niche, geeky
コレクター||collector
しるよしもない|知る由もない|have no way of knowing
するどい|鋭い|sharp
しせん|視線|gaze
けんとうが つきます|見当がつきます|can guess
ちらばります||be scattered
てに とります|手に取ります|pick up
ごく||very, extremely
あたりまえ||obvious, natural
しゅどうしき|手動式|manual, hand-operated
きんぞく|金属|metal
さびます|錆びます|rust
てっぺん||top
シール||sticker
ようするに|要するに|in short
さいしんしき|最新式|latest model
もちあるきます|持ち歩きます|carry around
たんぺんしょうせつ|短編小説|short story
いがい［な］|意外［な］|unexpected
まんぞくします|満足します|be satisfied
かちかん|価値観|values
ことなります|異なります|differ
かくど|角度|angle
うらやましい||envious
じっと||intently, still
みつめます|見つめます|stare at
いらいらします||be irritated
きに いります|気に入ります|like
なかなおりします|仲直りします|make up (after a quarrel)
ふまん|不満|dissatisfaction
ひにく|皮肉|sarcasm
さがしもの|捜し物|thing one is looking for
しょっちゅう||often
かけます|欠けます|be chipped
しまいこみます|しまい込みます|put away (and forget)
おもいで|思い出|memory
そもそも||in the first place
へいき［な］|平気［な］|not bothered
おまけに||on top of that
のぞきます||peek
シェアハウス||share house
ちらかします|散らかします|mess up
もちぬし|持ち主|owner
すいそくします|推測します|guess, infer
かないます||come true
かつやくします|活躍します|be active
すなお［な］|素直［な］|honest, straightforward
くせ|癖|habit
ためします|試します|try
くちぐせ|口癖|pet phrase
みかた|味方|ally`,
g:[{p:"N／V（普通形） に違いない",m:"\"Must be ~, surely ~\". The speaker is very sure, based on some reason.",ex:[["電気がついているから、山田さんは部屋にいるに違いない。","でんきが ついて いるから、やまださんは へやに いるに ちがいない。","The light is on, so Yamada must be in his room."],["あの店はいつも人が多い。おいしいに違いない。","あの みせは いつも ひとが おおい。おいしいに ちがいない。","That shop is always crowded. It must be good."]]},
{p:"N に比べて",m:"\"Compared with N\".",ex:[["今年は去年に比べて、雨が少ない。","ことしは きょねんに くらべて、あめが すくない。","This year there is less rain compared with last year."],["新品に比べて、この古いカメラは重い。","しんぴんに くらべて、この ふるい カメラは おもい。","Compared with a new one, this old camera is heavy."]]},
{p:"V（た形／辞書形） ものだ",m:"\"Used to ~\" (looking back fondly) with the た form; \"that's how it naturally is\" with the dictionary form.",ex:[["子どものころは、毎日この川で遊んだものだ。","こどもの ころは、まいにち この かわで あそんだ ものだ。","When I was a child, I used to play in this river every day."],["人は年をとると、昔の話をしたくなるものだ。","ひとは としを とると、むかしの はなしを したく なる ものだ。","As people get older, they naturally want to talk about the old days."]]},
{p:"V／Aい／N た (discovery, remembering)",m:"The た form used for something you just found or just remembered, even when it is about now or the future.",ex:[["あ、かぎ、ここにあった！","あ、かぎ、ここに あった！","Oh, here's the key!"],["そうだ、明日はテストだった。","そうだ、あしたは テストだった。","Oh right, there's a test tomorrow."]]},
{p:"だって、～もの／もん",m:"\"Because ~\". A casual excuse or reason, often said a little like a child. もん is softer.",ex:[["A：どうして食べないの？B：だって、からいんだもん。","A：どうして たべないの？　B：だって、からいんだ もん。","A: Why aren't you eating? B: Because it's spicy."],["A：もう寝るの？B：だって、ねむいんだもの。","A：もう ねるの？　B：だって、ねむいんだ もの。","A: Going to bed already? B: Well, I'm sleepy."]]},
{p:"V た形 ところで",m:"\"Even if you ~ (it's no use)\". The result after it is negative or small.",ex:[["今から走ったところで、電車には間に合わない。","いまから はしった ところで、でんしゃには まにあわない。","Even if we run now, we won't make the train."],["いくら片付けたところで、あの部屋はすぐ散らかる。","いくら かたづけた ところで、あの へやは すぐ ちらかる。","However much you tidy it, that room gets messy again right away."]]},
{p:"N だって",m:"\"Even N\" (casual of でも). Also \"N too\".",ex:[["こんな問題、子どもだってわかるよ。","こんな もんだい、こどもだって わかるよ。","Even a child understands a problem like this."],["先生だって、まちがえることはある。","せんせいだって、まちがえる ことは ある。","Even teachers make mistakes sometimes."]]},
{p:"N こそ",m:"\"This very N, N and nothing else\". Puts strong focus on one thing.",ex:[["A：ありがとう。B：こちらこそ、ありがとう。","A：ありがとう。　B：こちらこそ、ありがとう。","A: Thank you. B: No, thank you."],["今年こそ、ゆめをかなえたい。","ことしこそ、ゆめを かなえたい。","This year, for sure, I want to make my dream come true."]]}],
st:{t:"さびた ロボット",e:"The rusty robot",s:[["ハルは、山田さんと同じシェアハウスに住んでいる。","ハルは、やまださんと おなじ シェアハウスに すんで いる。","Haru lives in the same share house as Yamada."],["ある日、山田さんの部屋をのぞくと、物がたくさんちらばっていた。","あるひ、やまださんの へやを のぞくと、ものが たくさん ちらばって いた。","One day, when Haru peeked into Yamada's room, things were scattered everywhere."],["ハル：山田さん、またこんなに散らかして。","ハル：やまださん、また こんなに ちらかして。","Haru: Yamada, you've made a mess again."],["山田：だって、どこに何があるか、ぼくにはわかるんだもん。","やまだ：だって、どこに なにが あるか、ぼくには わかるんだ もん。","Yamada: But I know where everything is."],["ハル：片付けたところで、また一週間で元通りですよね。","ハル：かたづけた ところで、また いっしゅうかんで もとどおりですよね。","Haru: Even if we tidy up, it'll be back to the same in a week, right?"],["二人で片付けていると、ハルは古い金属のロボットに目をとめた。","ふたりで かたづけて いると、ハルは ふるい きんぞくの ロボットに めを とめた。","While the two were tidying up, Haru noticed an old metal robot."],["あちこちさびていて、てっぺんのシールも半分なかった。","あちこち さびて いて、てっぺんの シールも はんぶん なかった。","It was rusty here and there, and half the sticker on top was gone."],["山田：あ、こんなところにあった！ずっと捜し物だったんだ。","やまだ：あ、こんな ところに あった！　ずっと さがしものだったんだ。","Yamada: Oh, so that's where it was! I've been looking for it for ages."],["山田：子どものころ、毎日これで遊んだものだよ。","やまだ：こどもの ころ、まいにち これで あそんだ ものだよ。","Yamada: When I was a kid, I used to play with this every day."],["ハル：今のおもちゃに比べて、ずいぶん重いですね。","ハル：いまの おもちゃに くらべて、ずいぶん おもいですね。","Haru: It's a lot heavier than toys these days."],["ハル：これ、コレクターなら、きっとほしがるに違いないですよ。","ハル：これ、コレクターなら、きっと ほしがるに ちがいないですよ。","Haru: A collector would surely want this."],["山田：だれにだって売らないよ。これこそ、ぼくの一番の思い出なんだ。","やまだ：だれにだって うらないよ。これこそ、ぼくの いちばんの おもいでなんだ。","Yamada: I won't sell it to anyone. This, more than anything, is my favorite memory."],["次の週、山田さんはロボットを修理屋に持っていった。","つぎの しゅう、やまださんは ロボットを しゅうりやに もって いった。","The next week, Yamada took the robot to a repair shop."],["もどってきたロボットは、新品のようにぴかぴかだった。","もどって きた ロボットは、しんぴんの ように ぴかぴかだった。","The robot came back shiny, like a new one."],["でも、部屋はやっぱり、また散らかっていた。","でも、へやは やっぱり、また ちらかって いた。","But, as expected, the room was messy again."]],q:[["What did Haru notice while tidying?","An old metal robot","A pencil sharpener","A new camera"],["Why won't Yamada sell the robot?","It is his favorite memory","It is broken","Nobody wants it"],["How was the room the next week?","Messy again","Very clean","Empty"]]},
pq:[["でんきが ついて いるから、かれは へやに いるに＿＿。","ちがいない",["ちがいない","すぎない","かぎらない"],"The light is on, so he must be in his room."],["ことしは きょねんに＿＿、あめが すくない。","くらべて",["くらべて","とって","ついて"],"This year there's less rain compared with last year."],["こどもの ころは、よく この こうえんで あそんだ＿＿。","ものだ",["ものだ","ことだ","わけだ"],"When I was a child, I often used to play in this park."],["いまから はしった＿＿、まにあわない。","ところで",["ところで","ところに","ところを"],"Even if we run now, we won't make it."],["こんな もんだい、こども＿＿ わかるよ。","だって",["だって","なんか","しか"],"Even a child understands a problem like this."],["ことし＿＿、ゆめを かなえたい。","こそ",["こそ","さえ","ほど"],"This year for sure, I want to make my dream come true."]]},
69:{v:`ひょうかします|評価します|evaluate
はあくします|把握します|grasp, understand
じまんばなし|自慢話|bragging
まとまります||come together, be settled
あつまり|集まり|gathering
とりくみます|取り組みます|work on, tackle
やりとげます||carry through to the end
こうか|効果|effect
せんとう|先頭|front, head
むすびつきます|結びつきます|be linked
ふきゅう|普及|spread
つとめます|努めます|strive
かだい|課題|task, issue
たっせいします|達成します|achieve
こうじょうします|向上します|improve
たんに||simply, merely
けずります|削ります|shave, cut down
そうぞうします|創造します|create
たんじゅん［な］|単純［な］|simple
やしないます|養います|cultivate
たっせいかん|達成感|sense of achievement
みに つきます|身につきます|be learned, be acquired
かつようします|活用します|make use of
けいひ|経費|expenses
せつやくします|節約します|save, economize
ぶんかいします|分解します|take apart
さいりようします|再利用します|reuse
ぶひん|部品|part
おだやか［な］||calm, gentle
チームワーク||teamwork
せいしんてき［な］|精神的［な］|mental
れいがい|例外|exception
ひろまります|広まります|spread
じこしょうかい|自己紹介|self-introduction
アピールします||appeal, show off
ぶかつどう|部活動|club activities
やくだてます|役立てます|put to use
ささやか［な］||modest, small
でんとう|伝統|tradition
ほこり|誇り|pride
うけつぎます|受け継ぎます|inherit, carry on
ぶたい|舞台|stage
いしょう|衣装|costume
はなやか［な］|華やか［な］|gorgeous, showy
かくごします|覚悟します|be prepared (for something hard)
ありきたり||ordinary, commonplace
きんにく|筋肉|muscle
いかします|生かします|make good use of
いわゆる||so-called
ユニーク［な］||unique
そろいます|揃います|all be there
ひきつぎます|引き継ぎます|take over
ひろうします|披露します|show, present
くうそう|空想|daydream
てばなします|手放します|let go of
ほうこうおんち|方向音痴|no sense of direction
おひとよし|お人よし|too trusting
ふせぎます|防ぎます|prevent
りゅうこうします|流行します|be popular, spread
おもに||mainly
はんこうします|反抗します|rebel
いりょう|医療|medical care
ていねん|定年|retirement age
じゅしょうします|受賞します|win an award
ぎょうぎ|行儀|manners
さほう|作法|etiquette
とりもどします|取り戻します|get back
じょうりくします|上陸します|make landfall
みこみ|見込み|expectation, prospect
ぶんぷします|分布します|be spread over an area
さくらぜんせん|桜前線|cherry blossom front
にほんれっとう|日本列島|Japanese archipelago
ほくじょうします|北上します|move north
つゆ|梅雨|rainy season
みため|見た目|looks, appearance
ひょうばん|評判|reputation
きが あいます|気が合います|get along well
あかじ|赤字|deficit, in the red
つねに|常に|always
たんにん|担任|homeroom teacher`,
g:[{p:"N を対象に（して）",m:"\"Aimed at N, for N\". Says who or what something is made for.",ex:[["この講座は、外国人を対象にしている。","この こうざは、がいこくじんを たいしょうに して いる。","This course is aimed at foreigners."],["小学生を対象にしたアンケートを行った。","しょうがくせいを たいしょうに した アンケートを おこなった。","We carried out a survey of elementary school children."]]},
{p:"～ばかりではなく／ばかりでなく",m:"\"Not only ~ but also\". Often followed by も.",ex:[["あの店は安いばかりではなく、味もいい。","あの みせは やすい ばかりではなく、あじも いい。","That shop is not only cheap, the food is good too."],["子どもばかりでなく、大人も楽しめる映画だ。","こどもばかりでなく、おとなも たのしめる えいがだ。","It's a film that adults can enjoy as well as children."]]},
{p:"N にほかならない",m:"\"Is nothing other than N, is exactly N\". Says strongly that this is the real reason or the true nature.",ex:[["合格できたのは、毎日の努力の結果にほかならない。","ごうかく できたのは、まいにちの どりょくの けっかに ほかならない。","Passing is nothing other than the result of daily effort."],["この失敗は、準備不足にほかならない。","この しっぱいは、じゅんび ぶそくに ほかならない。","This failure is purely a lack of preparation."]]},
{p:"N を通して／を通じて",m:"\"Through N, by means of N\"; with time words, \"throughout N\".",ex:[["友だちを通して、今の会社を知った。","ともだちを とおして、いまの かいしゃを しった。","I learned about my current company through a friend."],["この地方は、一年を通じて暖かい。","この ちほうは、いちねんを つうじて あたたかい。","This region is warm all year round."]]},
{p:"N から N にかけて",m:"\"From N to N\" for a rough span of time or area, not an exact start and end.",ex:[["今夜から明日の朝にかけて、雨が強くなる。","こんやから あしたの あさに かけて、あめが つよく なる。","The rain will get heavier from tonight through tomorrow morning."],["関東から東北にかけて、雪がふった。","かんとうから とうほくに かけて、ゆきが ふった。","It snowed over the area from Kanto to Tohoku."]]},
{p:"N はともかく（として）",m:"\"Leaving N aside\". N matters less right now than what comes next.",ex:[["見た目はともかく、味はいい。","みためは ともかく、あじは いい。","Never mind how it looks, it tastes good."],["値段はともかく、まずデザインを決めよう。","ねだんは ともかく、まず デザインを きめよう。","Let's leave the price aside and decide the design first."]]},
{p:"V（辞書形）／N の ためには",m:"\"In order to ~\". What follows is something needed for that goal.",ex:[["試験に合格するためには、毎日勉強しなければならない。","しけんに ごうかく する ためには、まいにち べんきょう しなければ ならない。","To pass the exam, you have to study every day."],["健康のためには、よく寝ることが大切だ。","けんこうの ためには、よく ねる ことが たいせつだ。","For your health, it's important to sleep well."]]},
{p:"決して ～ない",m:"\"Never, not at all\". A strong negative or a firm promise.",ex:[["このことは、決してだれにも言いません。","この ことは、けっして だれにも いいません。","I will never tell anyone about this."],["あきらめることは、決して悪いことではない。","あきらめる ことは、けっして わるい ことでは ない。","Giving up is by no means a bad thing."]]}],
st:{t:"さくらを おいかけて",e:"Chasing the cherry blossoms",s:[["春になると、桜前線が日本列島を北上していく。","はるに なると、さくらぜんせんが にほんれっとうを ほくじょう して いく。","When spring comes, the cherry blossom front moves north across Japan."],["ハルは、桜を追いかける旅をしてみたいと思っていた。","ハルは、さくらを おいかける たびを して みたいと おもって いた。","Haru had wanted to try a trip chasing the cherry blossoms."],["ユキ：三月から五月にかけて、南から北へ順番にさいていくんだよ。","ユキ：さんがつから ごがつに かけて、みなみから きたへ じゅんばんに さいて いくんだよ。","Yuki: From March to May they bloom in order, from south to north."],["ハル：外国人を対象にしたバスツアーもあるらしいね。","ハル：がいこくじんを たいしょうに した バスツアーも あるらしいね。","Haru: There seem to be bus tours for foreigners, too."],["ユキ：ツアーはともかく、まず休みが取れるかどうかだね。","ユキ：ツアーは ともかく、まず やすみが とれるか どうかだね。","Yuki: Tours aside, first it's whether we can get time off."],["ハル：長い旅をするためには、お金も節約しなきゃ。","ハル：ながい たびを する ためには、おかねも せつやく しなきゃ。","Haru: To go on a long trip, I have to save money too."],["二人は三月の終わり、南の町から旅を始めた。","ふたりは さんがつの おわり、みなみの まちから たびを はじめた。","At the end of March, the two began their trip from a town in the south."],["旅を通して、ハルは日本のいろいろな顔を見た。","たびを とおして、ハルは にほんの いろいろな かおを みた。","Through the trip, Haru saw many sides of Japan."],["花ばかりではなく、その町の伝統の祭りや食べ物も楽しんだ。","はなばかりではなく、その まちの でんとうの まつりや たべものも たのしんだ。","They enjoyed not only the flowers, but also each town's traditional festivals and food."],["雨の日が続いたこともあったが、ハルは決して不満を言わなかった。","あめの ひが つづいた ことも あったが、ハルは けっして ふまんを いわなかった。","There were days of rain one after another, but Haru never complained."],["五月、北の町で、二人はついに最後の桜を見た。","ごがつ、きたの まちで、ふたりは ついに さいごの さくらを みた。","In May, in a northern town, the two finally saw the last cherry blossoms."],["ユキ：ここまで来られたのは、ハルががんばったからにほかならないよ。","ユキ：ここまで こられたのは、ハルが がんばった からに ほかならないよ。","Yuki: We made it this far purely because you worked hard, Haru."],["ハル：ちがうよ。方向音痴のぼくを、ユキが助けてくれたからだよ。","ハル：ちがうよ。ほうこうおんちの ぼくを、ユキが たすけて くれた からだよ。","Haru: No, it's because you helped me, with my terrible sense of direction."],["二人は桜の下で、わらいながら写真をとった。","ふたりは さくらの したで、わらいながら しゃしんを とった。","The two took photos under the cherry trees, laughing."]],q:[["Which way does the cherry blossom front move?","From south to north","From north to south","From east to west"],["What did Haru never do on rainy days?","Complain","Take photos","Eat local food"],["Why does Haru say they made it?","Yuki helped him with directions","The bus tour was good","The weather was perfect"]]},
pq:[["この こうざは、がいこくじんを たいしょう＿＿ して いる。","に",["に","で","を"],"This course is aimed at foreigners."],["あの みせは やすい＿＿、あじも いい。","ばかりではなく",["ばかりではなく","ばかりか","だけで"],"That shop isn't only cheap, the food is good too."],["ごうかく できたのは、どりょくの けっかに＿＿。","ほかならない",["ほかならない","ちがいない","すぎない"],"Passing is nothing but the result of effort."],["ともだちを＿＿、いまの かいしゃを しった。","とおして",["とおして","めぐって","こめて"],"I learned about my current company through a friend."],["こんやから あしたの あさに＿＿、あめが つよく なる。","かけて",["かけて","わたって","そって"],"The rain will get heavier from tonight through tomorrow morning."],["みためは＿＿、あじは いい。","ともかく",["ともかく","もちろん","ともに"],"Never mind how it looks, it tastes good."],["この ことは、＿＿ だれにも いいません。","けっして",["けっして","かならず","きっと"],"I will never tell anyone about this."]]},
70:{v:`しゃくはち|尺八|shakuhachi (bamboo flute)
りかいします|理解します|understand
てじゅん|手順|steps, procedure
こと|琴|koto (Japanese harp)
しゃみせん|三味線|shamisen
そうしゃ|奏者|player (of an instrument)
さずかります|授かります|be given, be blessed with
こてん|古典|the classics
しゅぎょうします|修行します|train hard
みずから|自ら|oneself, personally
ねいろ|音色|tone, sound
しょしんしゃ|初心者|beginner
やっかい［な］|厄介［な］|troublesome
ふきます|吹きます|blow, play (a wind instrument)
あっさり||easily, simply
ありかた|在り方|the way something should be
じゅうしします|重視します|value highly
ぎもん|疑問|doubt, question
てっていてき［な］|徹底的［な］|thorough
あいこうしゃ|愛好者|fan, lover (of something)
きゅうそく［な］|急速［な］|rapid
ぞうかします|増加します|increase
いやし||healing, comfort
ふるくさい|古臭い|old-fashioned
ざんしん［な］|斬新［な］|fresh, new
せんにゅうかん|先入観|preconception
せっします|接します|come into contact with
しゅちょうします|主張します|insist, claim
ざいさん|財産|property, asset
こくせき|国籍|nationality
すんなり||smoothly
たから|宝|treasure
ふくめます|含めます|include
くふうします|工夫します|find a clever way
しゅさいします|主催します|host, organize
けいさいします|掲載します|publish (an article)
しょたいめん|初対面|first meeting
おえます|終えます|finish
ほうふ|抱負|hopes and plans
こうえい|光栄|honor
じっか|実家|parents' home
にゅうもんします|入門します|become a pupil
わずか［な］||only a little
じゅんぷうまんぱん|順風満帆|smooth sailing
しょうしんします|昇進します|be promoted
しらせ|知らせ|news
さぞ||surely, must have been
とくしゅ［な］|特殊［な］|special, unusual
わがまま［な］||selfish
ちからづよい|力強い|powerful
ひびき|響き|sound, ring
ししょう|師匠|master, teacher
うまれかわります|生まれ変わります|be reborn
むくいます|報います|repay
おうえんします|応援します|cheer on
さらなる||further
きちょう［な］|貴重［な］|valuable
すがた|姿|figure, appearance
たよります|頼ります|rely on
よりそいます|寄り添います|stay close to
よか|余暇|leisure time
きょうどう|共同|joint
ホッと します||feel relieved
はらが たちます|腹が立ちます|get angry
なやみます|悩みます|worry
いんたいします|引退します|retire
ようやく||finally
いっちします|一致します|match, agree
こうしょうします|交渉します|negotiate
とうとう||at last
にせもの|偽物|fake
わきおこります|沸き起こります|well up, burst out
はくしゅします|拍手します|clap
いちりゅう|一流|first-class
まちどおしい|待ち遠しい|can't wait for
ゆうが［な］|優雅［な］|elegant
かなでます|奏でます|play (music)
ゆらします|揺らします|sway`,
g:[{p:"N のもとで",m:"\"Under N\": under someone's guidance, or under some condition.",ex:[["有名な先生のもとで、ピアノを学んだ。","ゆうめいな せんせいの もとで、ピアノを まなんだ。","I studied piano under a famous teacher."],["きびしい条件のもとで、仕事を続けた。","きびしい じょうけんの もとで、しごとを つづけた。","I kept working under tough conditions."]]},
{p:"そう (pointing back)",m:"そう／そういう points to what the other person just said or did, \"like that, that kind of\".",ex:[["A：もう少し待ちましょう。B：そうしましょう。","A：もう すこし まちましょう。　B：そう しましょう。","A: Let's wait a little longer. B: Yes, let's do that."],["A：駅まで歩くと三十分かかります。B：そういうときは、バスが便利ですよ。","A：えきまで あるくと さんじゅっぷん かかります。　B：そういう ときは、バスが べんりですよ。","A: It takes thirty minutes to walk to the station. B: At times like that, the bus is handy."]]},
{p:"～ぞ",m:"Sentence ending used mostly by men to push or warn strongly, or to encourage oneself.",ex:[["よし、今日こそ勝つぞ！","よし、きょうこそ かつぞ！","Right, today I'm going to win!"],["おい、電車が出るぞ。","おい、でんしゃが でるぞ。","Hey, the train is leaving!"]]},
{p:"V（辞書形）／N と同時に",m:"\"At the same time as ~\", or \"while also ~\".",ex:[["ベルが鳴ると同時に、学生たちは教室を出た。","ベルが なると どうじに、がくせいたちは きょうしつを でた。","As soon as the bell rang, the students left the classroom."],["卒業と同時に、国へ帰った。","そつぎょうと どうじに、くにへ かえった。","I went back to my country right when I graduated."]]},
{p:"V（辞書形） しかない",m:"\"There is nothing to do but ~, have no choice but to ~\".",ex:[["バスがないから、歩いて帰るしかない。","バスが ないから、あるいて かえる しかない。","There's no bus, so we have no choice but to walk home."],["ここまで来たら、やるしかない。","ここまで きたら、やる しかない。","Now that we've come this far, we just have to do it."]]},
{p:"V た形／N の 末（に）",m:"\"After a long ~, in the end\". A result reached after much effort or thought.",ex:[["何度も話し合った末に、計画を変えることにした。","なんども はなしあった すえに、けいかくを かえる ことに した。","After talking it over many times, we decided to change the plan."],["長い交渉の末、ようやく値段が決まった。","ながい こうしょうの すえ、ようやく ねだんが きまった。","After long negotiations, the price was finally set."]]},
{p:"V て形 以来／N 以来",m:"\"Ever since ~\". A state that has continued from that point until now.",ex:[["日本に来て以来、毎日日本語を使っている。","にほんに きて いらい、まいにち にほんごを つかって いる。","Ever since I came to Japan, I've used Japanese every day."],["卒業以来、先生に会っていない。","そつぎょう いらい、せんせいに あって いない。","I haven't met my teacher since graduation."]]},
{p:"～くらい／ぐらい",m:"\"So much that ~, to the point of ~\". Shows how strong a feeling or state is.",ex:[["足が痛くて、歩けないくらいだ。","あしが いたくて、あるけない くらいだ。","My leg hurts so much I can barely walk."],["泣きたいくらい、うれしかった。","なきたい くらい、うれしかった。","I was so happy I wanted to cry."]]},
{p:"N をこめて",m:"\"Filled with N, with N\" (love, thanks, feeling).",ex:[["母のために、心をこめてケーキを作った。","ははの ために、こころを こめて ケーキを つくった。","I made a cake for my mother with all my heart."],["感謝をこめて、手紙を書いた。","かんしゃを こめて、てがみを かいた。","I wrote a letter full of thanks."]]},
{p:"V ば V（辞書形／た形） だけ",m:"\"The more you ~, the more ~\". Effort and result grow together.",ex:[["練習すればするだけ、上手になる。","れんしゅう すれば する だけ、じょうずに なる。","The more you practise, the better you get."],["がんばればがんばっただけ、結果が出る。","がんばれば がんばった だけ、けっかが でる。","The harder you work, the more results you get."]]},
{p:"V た形 とたん（に）",m:"\"The moment ~, just as ~\". Something unexpected happens right after.",ex:[["家を出たとたん、雨がふりだした。","いえを でた とたん、あめが ふりだした。","The moment I left the house, it started to rain."],["名前を呼ばれたとたんに、きんちょうしてきた。","なまえを よばれた とたんに、きんちょう して きた。","As soon as my name was called, I started to get nervous."]]},
{p:"普通形 からといって",m:"\"Just because ~ (doesn't mean)\". Usually followed by a negative.",ex:[["安いからといって、たくさん買ってはいけない。","やすい からと いって、たくさん かっては いけない。","Just because it's cheap doesn't mean you should buy a lot."],["日本人だからといって、敬語が上手なわけではない。","にほんじんだ からと いって、けいごが じょうずな わけでは ない。","Being Japanese doesn't mean you're good at honorific speech."]]}],
st:{t:"ユキの こと",e:"Yuki's koto",s:[["ユキは子どものころから、ある先生のもとで琴を習っている。","ユキは こどもの ころから、ある せんせいの もとで ことを ならって いる。","Since she was a child, Yuki has been learning the koto under one teacher."],["習いはじめて以来、練習を休んだ日はほとんどない。","ならいはじめて いらい、れんしゅうを やすんだ ひは ほとんど ない。","Since she started, there have hardly been any days she skipped practice."],["ユキ：琴は、練習すればしただけ、音色が変わるんだよ。","ユキ：ことは、れんしゅう すれば した だけ、ねいろが かわるんだよ。","Yuki: With the koto, the more you practise, the more the sound changes."],["今度、ユキは初めて大きな舞台でひくことになった。","こんど、ユキは はじめて おおきな ぶたいで ひく ことに なった。","This time, Yuki was going to play on a big stage for the first time."],["ハル：ユキ、がんばれよ。ぼくも応援してるぞ！","ハル：ユキ、がんばれよ。ぼくも おうえん してるぞ！","Haru: Go for it, Yuki. I'm cheering for you!"],["ユキ：ありがとう。もう、練習するしかないね。","ユキ：ありがとう。もう、れんしゅう する しかないね。","Yuki: Thanks. All I can do now is practise."],["本番の日、ユキが舞台に出たとたん、会場がしずかになった。","ほんばんの ひ、ユキが ぶたいに でた とたん、かいじょうが しずかに なった。","On the day, the moment Yuki walked on stage, the hall went quiet."],["ユキは、先生への感謝をこめて、ゆっくりと琴をかなでた。","ユキは、せんせいへの かんしゃを こめて、ゆっくりと ことを かなでた。","Yuki played the koto slowly, full of thanks to her teacher."],["曲が終わると同時に、大きな拍手が沸き起こった。","きょくが おわると どうじに、おおきな はくしゅが わきおこった。","As soon as the piece ended, loud applause broke out."],["先生：何度も失敗した末に、ここまで来たんですね。","せんせい：なんども しっぱい した すえに、ここまで きたんですね。","Teacher: You got here after failing many times, didn't you."],["先生：でも、うまくいったからといって、満足してはいけませんよ。","せんせい：でも、うまく いった からと いって、まんぞく しては いけませんよ。","Teacher: But just because it went well, you mustn't be satisfied."],["ハル：先生、きびしいね。","ハル：せんせい、きびしいね。","Haru: Your teacher is strict."],["ユキ：うん。でも、そういうところが好きなんだ。","ユキ：うん。でも、そういう ところが すきなんだ。","Yuki: Yeah. But that's what I like about her."],["ユキ：今日は、泣きたいくらいうれしかった。","ユキ：きょうは、なきたい くらい うれしかった。","Yuki: Today I was so happy I could cry."]],q:[["How long has Yuki learned the koto?","Since she was a child","For one year","Since last month"],["What happened when the piece ended?","Loud applause broke out","The hall went dark","Yuki cried on stage"],["What does the teacher warn Yuki about?","Not to be satisfied just because it went well","Not to practise too much","Not to play so slowly"]]},
pq:[["ゆうめいな せんせいの＿＿、ピアノを まなんだ。","もとで",["もとで","うえで","なかで"],"I studied piano under a famous teacher."],["ベルが なると＿＿、がくせいたちは でて いった。","どうじに",["どうじに","いらい","すえに"],"As soon as the bell rang, the students went out."],["バスが ないから、あるいて かえる＿＿。","しかない",["しかない","ことはない","わけがない"],"There's no bus, so we have no choice but to walk."],["なんども はなしあった＿＿、けいかくを かえた。","すえに",["すえに","とたんに","いらい"],"After talking it over many times, we changed the plan."],["にほんに きて＿＿、まいにち にほんごを つかって いる。","いらい",["いらい","から","まで"],"Ever since I came to Japan, I've used Japanese every day."],["こころを＿＿ ケーキを つくった。","こめて",["こめて","つめて","まぜて"],"I made a cake with all my heart."],["いえを でた＿＿、あめが ふりだした。","とたん",["とたん","ところ","うち"],"The moment I left the house, it started to rain."],["やすい からと＿＿、たくさん かっては いけない。","いって",["いって","して","みて"],"Just because it's cheap doesn't mean you should buy a lot."]]},
71:{v:`ひょうめいします|表明します|state, declare
こんきょ|根拠|basis, grounds
もとづきます|基づきます|be based on
ずひょう|図表|chart
のみみず|飲み水|drinking water
こだわり||strong preference, fussiness
ききかん|危機感|sense of crisis
つけもの|漬物|pickles
めし|飯|rice, meal
だいきん|代金|price, payment
みあたります|見当たります|be found
じょうりゅう|上流|upstream
うんちん|運賃|fare
にのくも つげない|二の句もつげない|be lost for words
しゅりゅう|主流|mainstream
めいすい|名水|famous spring water
めだちます|目立ちます|stand out
あこがれます||long for, admire
いっぽうてき［な］|一方的［な］|one-sided
きめつけます|決めつけます|jump to conclusions
かくじつ［な］|確実［な］|certain, reliable
しつ|質|quality
ゆうすう|有数|leading, one of the few
しゅしょく|主食|staple food
たきます|炊きます|cook (rice)
じたい|自体|itself
たっぷり||plenty
みそしる|ミソ汁|miso soup
たいはん|大半|most, the majority
とびきり||exceptional
ちかすい|地下水|groundwater
りょうしつ|良質|good quality
ほうふ［な］|豊富［な］|plentiful
あまみず|雨水|rainwater
ゆきどけみず|雪どけ水|snowmelt water
すぎ|杉|cedar
まつ|松|pine
しみこみます|しみ込みます|soak in
わきます|湧きます|spring up, well up
がんせき|岩石|rock
はいりこみます|入り込みます|get into
ゴルフじょう|ゴルフ場|golf course
はかいします|破壊します|destroy
やくします|訳します|translate
しゅうへん|周辺|surroundings
どくじ［な］|独自［な］|original, its own
くずれます|崩れます|collapse
きょうつうします|共通します|be common to
たんご|単語|word
げんしょうします|減少します|decrease
いちじるしい|著しい|remarkable
きょうみぶかい|興味深い|very interesting
しょくざい|食材|ingredients
てがる［な］|手軽［な］|easy, quick
ふたたび|再び|again
きんねん|近年|recent years
いぜん|依然|still, as before
さまがわり|様変わり|big change
かいとうします|回答します|answer (a survey)
じょうしょうします|上昇します|rise
すいいします|推移します|change over time
よういん|要因|factor, cause
にゅうしゅします|入手します|obtain
せたい|世帯|household
よしあし||good and bad points
けち［な］||stingy
ぶきよう［な］|不器用［な］|clumsy
はいく|俳句|haiku
せつでんします|節電します|save electricity
ほうどうします|報道します|report (news)
ひょうろんか|評論家|critic
つみかさねます|積み重ねます|pile up
それなり||in its own way
はんだんします|判断します|judge
こうにゅうします|購入します|purchase
けんとうします|検討します|consider
せきにん|責任|responsibility
いさん|遺産|heritage
きずな||bond, tie
ふかめます|深めます|deepen
ぼご|母語|mother tongue
こうけんします|貢献します|contribute`,
g:[{p:"N も せず（に）",m:"\"Without even ~\". The person doesn't do something you'd expect.",ex:[["弟は勉強もせずに、テストを受けた。","おとうとは べんきょうも せずに、テストを うけた。","My little brother took the test without even studying."],["彼は休みもせず、朝から晩まで働いた。","かれは やすみも せず、あさから ばんまで はたらいた。","He worked from morning to night without even a break."]]},
{p:"N といえども",m:"\"Even though (it is) N, even N\". Formal. What you'd expect from N doesn't hold.",ex:[["子どもといえども、ルールは守らなければならない。","こどもと いえども、ルールは まもらなければ ならない。","Even children have to follow the rules."],["プロといえども、失敗することはある。","プロと いえども、しっぱい する ことは ある。","Even professionals make mistakes."]]},
{p:"よほど ～ても／でも",m:"\"However much ~, even if very ~\". Even at an extreme, the result doesn't change.",ex:[["よほど急いでも、九時には間に合わないだろう。","よほど いそいでも、くじには まにあわないだろう。","However much we hurry, we probably won't make it by nine."],["よほど好きでも、毎日同じものは食べられない。","よほど すきでも、まいにち おなじ ものは たべられない。","However much you like it, you can't eat the same thing every day."]]},
{p:"いかに ～か",m:"\"How (very) ~\". Stresses how big or important something is.",ex:[["病気になって、いかに健康が大切かわかった。","びょうきに なって、いかに けんこうが たいせつか わかった。","When I got sick, I realized how important health is."],["この写真を見れば、いかに町が変わったかわかる。","この しゃしんを みれば、いかに まちが かわったか わかる。","Look at this photo and you'll see how much the town has changed."]]},
{p:"普通形 とか",m:"\"I hear that ~\". Passes on something you heard, without being sure.",ex:[["山田さん、来月引っ越すとか。","やまださん、らいげつ ひっこすとか。","I hear Yamada is moving next month."],["明日は雪がふるとか。寒くなりそうだね。","あしたは ゆきが ふるとか。さむく なりそうだね。","They say it'll snow tomorrow. It looks like it'll get cold."]]},
{p:"N に言わせれば",m:"\"If you ask N, in N's opinion\". Often a strong or unusual opinion.",ex:[["父に言わせれば、最近の音楽はうるさいだけだそうだ。","ちちに いわせれば、さいきんの おんがくは うるさい だけだそうだ。","According to my father, music these days is just noise."],["わたしに言わせれば、この値段は高すぎる。","わたしに いわせれば、この ねだんは たかすぎる。","If you ask me, this price is too high."]]},
{p:"N に基づいて／に基づく N",m:"\"Based on N\".",ex:[["調査の結果に基づいて、計画を立てた。","ちょうさの けっかに もとづいて、けいかくを たてた。","We made the plan based on the survey results."],["これは事実に基づいた話です。","これは じじつに もとづいた はなしです。","This is a story based on fact."]]},
{p:"普通形 と言える",m:"\"It can be said that ~\". A careful conclusion.",ex:[["この町は、とても住みやすい町と言える。","この まちは、とても すみやすい まちと いえる。","You could say this is a very easy town to live in."],["彼の成功は、毎日の努力の結果と言えるだろう。","かれの せいこうは、まいにちの どりょくの けっかと いえるだろう。","His success can be called the result of daily effort."]]},
{p:"普通形 一方（で）",m:"\"While ~, on the other hand ~\". Shows two sides, often in contrast.",ex:[["スマホは便利な一方で、使いすぎると目に悪い。","スマホは べんりな いっぽうで、つかいすぎると めに わるい。","Smartphones are handy, but using them too much is bad for your eyes."],["町の人口がへる一方、観光客はふえている。","まちの じんこうが へる いっぽう、かんこうきゃくは ふえて いる。","While the town's population is falling, tourists are increasing."]]},
{p:"N に限らず",m:"\"Not only N, not limited to N\".",ex:[["この店は、若い人に限らず、お年寄りにも人気がある。","この みせは、わかい ひとに かぎらず、おとしよりにも にんきが ある。","This shop is popular not only with young people but with older people too."],["日曜日に限らず、毎日開いています。","にちようびに かぎらず、まいにち あいて います。","We're open every day, not just on Sundays."]]}],
st:{t:"やまの わきみず",e:"The mountain spring",s:[["週末、ハルとユキと山田さんは、山へハイキングに行った。","しゅうまつ、ハルと ユキと やまださんは、やまへ ハイキングに いった。","At the weekend, Haru, Yuki and Yamada went hiking in the mountains."],["山田さんは地図を見もせずに、先頭をどんどん歩いていく。","やまださんは ちずを みも せずに、せんとうを どんどん あるいて いく。","Yamada strode on at the front without even looking at the map."],["ユキ：山田さん、山になれているといえども、地図は見たほうがいいですよ。","ユキ：やまださん、やまに なれて いると いえども、ちずは みた ほうが いいですよ。","Yuki: Yamada, even if you're used to mountains, you should look at the map."],["一時間ほど歩くと、岩の間から水が湧いているところがあった。","いちじかん ほど あるくと、いわの あいだから みずが わいて いる ところが あった。","After walking about an hour, they found a place where water welled up between the rocks."],["山田：ここの水は、有名な名水だとか。","やまだ：ここの みずは、ゆうめいな めいすいだとか。","Yamada: I hear the water here is a famous spring."],["山田：ぼくに言わせれば、日本で一番おいしい水ですね。","やまだ：ぼくに いわせれば、にほんで いちばん おいしい みずですね。","Yamada: If you ask me, it's the best-tasting water in Japan."],["ユキ：この本にも、調査に基づいて、ここの水は良質だと書いてありますよ。","ユキ：この ほんにも、ちょうさに もとづいて、ここの みずは りょうしつだと かいて ありますよ。","Yuki: This book also says, based on a survey, that the water here is good quality."],["ハル：雨水や雪どけ水が、長い時間をかけて地下にしみ込むんですよね。","ハル：あまみずや ゆきどけみずが、ながい じかんを かけて ちかに しみこむんですよね。","Haru: Rain and snowmelt soak into the ground over a long time, right?"],["ユキ：そう。いかに森が大切か、よくわかるね。","ユキ：そう。いかに もりが たいせつか、よく わかるね。","Yuki: Right. It really shows how important forests are."],["ハル：でも近年は、森がへる一方で、ゴルフ場がふえているそうですね。","ハル：でも きんねんは、もりが へる いっぽうで、ゴルフじょうが ふえて いるそうですね。","Haru: But in recent years, I hear forests are shrinking while golf courses are increasing."],["ユキ：ここの水にかぎらず、きれいな水は大切な財産と言えるね。","ユキ：ここの みずに かぎらず、きれいな みずは たいせつな ざいさんと いえるね。","Yuki: Not just the water here, you could say clean water is a precious asset."],["帰り道、山田さんはやっぱり道にまよってしまった。","かえりみち、やまださんは やっぱり みちに まよって しまった。","On the way back, Yamada got lost, as expected."],["ハル：よほど自信があっても、地図は必要ですね。","ハル：よほど じしんが あっても、ちずは ひつようですね。","Haru: However confident you are, you still need a map."],["山田さんは、二の句もつげなかった。","やまださんは、にのくも つげなかった。","Yamada was lost for words."]],q:[["What did Yamada not do at the start?","Look at the map","Drink water","Walk at the front"],["What did they find after an hour?","Water welling up between rocks","A golf course","A small shop"],["What happened on the way back?","Yamada got lost","It started to snow","Yuki lost her book"]]},
pq:[["おとうとは べんきょう＿＿ せずに、テストを うけた。","も",["も","を","が"],"My brother took the test without even studying."],["こどもと＿＿、ルールは まもらなければ ならない。","いえども",["いえども","しても","いっても"],"Even children have to follow the rules."],["びょうきに なって、＿＿ けんこうが たいせつか わかった。","いかに",["いかに","いくら","どうも"],"When I got sick, I realized how important health is."],["ちちに＿＿、さいきんの おんがくは うるさい だけだ。","いわせれば",["いわせれば","いわれれば","いったら"],"According to my father, music these days is just noise."],["ちょうさの けっかに＿＿、けいかくを たてた。","もとづいて",["もとづいて","くらべて","かぎって"],"We made the plan based on the survey results."],["スマホは べんりな＿＿、つかいすぎると めに わるい。","いっぽうで",["いっぽうで","ばかりに","うちに"],"Smartphones are handy, but too much use is bad for your eyes."],["この みせは、わかい ひとに＿＿、おとしよりにも にんきが ある。","かぎらず",["かぎらず","かかわらず","とって"],"This shop is popular not only with young people but older people too."]]},
72:{v:`しぼうきじ|死亡記事|obituary
てがみぶん|手紙文|letter writing
いらいじょう|依頼状|letter of request
しせいかん|死生観|view of life and death
ディスカッション||discussion
つうしんしゅだん|通信手段|means of communication
しゅだん|手段|means, method
はいけい|拝啓|Dear Sir or Madam (letter opening)
じか|時下|at present (letter phrase)
けんしょう|健勝|good health
しょうしゃ|小社|our company (humble)
もっか|目下|currently
るい|類|kind, type
ぶっこしゃ|物故者|the deceased
りゃくでん|略伝|short biography
たまわります||receive (humble)
しだい|次第|circumstances; as soon as
とうの|当の|the very, the said
ほんにん|本人|the person himself or herself
しっぴつします|執筆します|write (a book or article)
ぞんめいちゅう|存命中|while alive
じんぶつ|人物|person, figure
ぎょうせき|業績|achievements
ふきんしん［な］|不謹慎［な］|tactless, improper
きょうみほんい|興味本位|out of mere curiosity
すいさつします|推察します|guess, infer
さらします||expose
しゅうやくします|集約します|summarize, gather
じんめいじてん|人名辞典|biographical dictionary
きじゅつします|記述します|describe in writing
きゃっかんてき［な］|客観的［な］|objective
いだきます|抱きます|hold (a feeling)
べつもんだい|別問題|another matter
しょうちします|承知します|know, agree
いっそ||rather, might as well
へだてます|隔てます|separate
ほんしょ|本書|this book
いとします|意図します|intend
けいぐ|敬具|Yours sincerely
せいぜん|生前|during one's life
しるします|記します|write down, record
こうげんします|公言します|declare openly
ちゅうじつ［な］|忠実［な］|faithful
しょうがい|生涯|whole life
しゅうきょう|宗教|religion
まんげつ|満月|full moon
あおぎます|仰ぎます|look up at
むそうします|夢想します|daydream
はたして||really, indeed
さだか［な］|定か［な］|certain, clear
こころえ|心得|know-how, rules to keep
げんじてん|現時点|at this point
すべ||way, means
かねて||beforehand, for some time
ひとにぎり|一握り|a handful
ゆめみます|夢みます|dream of
やまあり たにあり|山あり谷あり|ups and downs
ふりかえります|振り返ります|look back
こうせき|功績|achievement, contribution
かんれき|還暦|60th birthday
むかえます|迎えます|reach, welcome
フェア||fair
かいさいします|開催します|hold (an event)
しきん|資金|funds
だんたい|団体|group, organization
おんちゅう|御中|to (a company, on letters)
じこう|時候|season, time of year
しゅし|趣旨|purpose, aim
きかくします|企画します|plan
いぎ|意義|meaning, significance
でんき|伝記|biography
えんりょがち|遠慮がち|hesitant, reserved
いし|意思|intention, will
ぎだい|議題|topic for discussion
ためらいます||hesitate
せめて||at least
きゅうしょく|給食|school lunch
むしょう|無償|free of charge
こそだて|子育て|raising children
せっきょくてき［な］|積極的［な］|active, positive
まかせます|任せます|leave (to someone)
かいしょうします|解消します|clear up, solve
こだわります||be particular about
ねあげ|値上げ|price increase
あんい［な］|安易［な］|too easy, careless
しかたが ない|仕方がない|it can't be helped
むだづかい|無駄遣い|waste (of money)
ひごろ|日頃|usually, every day
そっちょく［な］|率直［な］|frank
まとめやく|まとめ役|coordinator
きょうゆうします|共有します|share
いてんします|移転します|move (an office)
つうやくします|通訳します|interpret
さゆうします|左右します|influence, decide`,
g:[{p:"～次第です",m:"Formal: \"That is why ~\" / \"This is how it came about\". Used to explain the reason for something, often in letters and speeches.",ex:[["店長が還暦を迎えますので、お祝いのフェアを企画した次第です。","てんちょうが かんれきを むかえますので、おいわいの フェアを きかくした しだいです。","The manager is turning sixty, which is why we planned a celebration fair."],["資金が足りないため、ご協力をお願いする次第です。","しきんが たりない ため、ごきょうりょくを おねがいする しだいです。","Our funds are short, so we are asking for your help."]]},
{p:"～をもって～とする",m:"\"Take ~ as ~\" / \"By ~, treat it as ~\". A formal way to set a rule, a limit or an end point.",ex:[["七十点をもって合格とします。","ななじってんを もって ごうかくと します。","Seventy points will count as a pass."],["本日をもって、この店は移転します。","ほんじつを もって、この みせは いてんします。","As of today, this shop is moving."]]},
{p:"～においては／～におきましては",m:"Formal \"in ~\" / \"as for ~\". におきましては is the even more polite form, used in speeches and letters.",ex:[["現時点においては、くわしいことは何も決まっていない。","げんじてんに おいては、くわしい ことは なにも きまって いない。","At this point, nothing has been decided in detail."],["皆様におきましては、ますますご健勝のこととお喜び申し上げます。","みなさまに おきましては、ますます ごけんしょうの ことと およろこび もうしあげます。","We hope that all of you are in ever better health."]]},
{p:"V(ます)＋得る（うる／える）",m:"\"Can possibly happen\". Shows that something is possible. The negative is 得ない（えない）. あり得る can be read ありうる or ありえる.",ex:[["そんなことは、だれにでも起こり得る。","そんな ことは、だれにでも おこりうる。","That kind of thing can happen to anyone."],["彼がうそをつくなんて、あり得ない。","かれが うそを つくなんて、ありえない。","Him telling a lie? That's impossible."]]},
{p:"～のであろう",m:"Written style of ～のだろう: \"It is probably that ~\". The writer gives a guess about a reason or a feeling.",ex:[["彼は、せめて家族には本当のことを言いたかったのであろう。","かれは、せめて かぞくには ほんとうの ことを いいたかったので あろう。","He probably wanted to tell at least his family the truth."],["この人物は、生涯ずっと満月を仰いで夢を見ていたのであろう。","この じんぶつは、しょうがい ずっと まんげつを あおいで ゆめを みて いたので あろう。","This person probably spent their whole life looking up at the full moon and dreaming."]]},
{p:"～と思われる",m:"\"It is thought that ~\" / \"It seems that ~\". A softer, more objective way to give an opinion in writing.",ex:[["この記事は、本人が書いたものと思われる。","この きじは、ほんにんが かいた ものと おもわれる。","This article seems to have been written by the person himself."],["値上げの背景には、いろいろな問題があると思われる。","ねあげの はいけいには、いろいろな もんだいが あると おもわれる。","There seem to be various problems behind the price increase."]]},
{p:"～としても",m:"\"Even if ~\". The result does not change, even if the first part is true.",ex:[["今から出かけたとしても、もう間に合わないだろう。","いまから でかけたと しても、もう まにあわないだろう。","Even if we left now, we probably wouldn't make it."],["たとえ失敗したとしても、やってみる意義はある。","たとえ しっぱいしたと しても、やって みる いぎは ある。","Even if we fail, there is meaning in trying."]]},
{p:"V(よ)うにも V(可能形)ない",m:"\"Want to ~ but can't\". You try or want to do something, but something stops you.",ex:[["雨がひどくて、出かけようにも出かけられない。","あめが ひどくて、でかけようにも でかけられない。","The rain is so bad that I can't go out even if I want to."],["お金がなくて、買おうにも買えなかった。","おかねが なくて、かおうにも かえなかった。","I had no money, so I couldn't buy it even though I wanted to."]]},
{p:"～わりに（は）",m:"\"For ~\" / \"Considering ~\". The result is different from what you would expect.",ex:[["この店は、安いわりにおいしい。","この みせは、やすい わりに おいしい。","This place is tasty for how cheap it is."],["弟は、よく食べるわりにはやせている。","おとうとは、よく たべる わりには やせて いる。","My brother is thin considering how much he eats."]]},
{p:"V(辞書形)＋べきだ",m:"\"Should ~\" / \"Ought to ~\". A strong opinion about what is right. する can become すべき. The negative is べきではない.",ex:[["わからないことは、ためらわずに聞くべきだ。","わからない ことは、ためらわずに きくべきだ。","You should ask about things you don't understand, without hesitating."],["人の死を興味本位で話すべきではない。","ひとの しを きょうみほんいで はなすべきでは ない。","You shouldn't talk about someone's death just out of curiosity."]]},
{p:"～というより",m:"\"Rather than ~\". The speaker gives a better or more correct way to describe something.",ex:[["今日は、すずしいというより寒い。","きょうは、すずしいと いうより さむい。","Today is cold rather than cool."],["彼は先生というより、友だちのような人だ。","かれは せんせいと いうより、ともだちの ような ひとだ。","He is more like a friend than a teacher."]]}],
st:{t:"店長の かんれき",e:"The manager's 60th birthday",s:[["来月、店長は還暦を迎える。","らいげつ、てんちょうは かんれきを むかえる。","Next month, the manager turns sixty."],["ハルとユキは、お祝いのフェアを企画することにした。","ハルと ユキは、おいわいの フェアを きかくする ことに した。","Haru and Yuki decided to plan a celebration fair."],["ハル：店長本人には、当日まで言わないでおこう。","ハル：てんちょう ほんにんには、とうじつまで いわないで おこう。","Haru: Let's not tell the manager himself until the day."],["資金が足りないので、町の団体に依頼状を書いた。","しきんが たりないので、まちの だんたいに いらいじょうを かいた。","They didn't have enough funds, so they wrote a request letter to a town group."],["「拝啓、時下ますますご健勝のこととお喜び申し上げます。」","「はいけい、じか ますます ごけんしょうの ことと およろこび もうしあげます。」","\"Dear Sir or Madam, we hope this finds you in ever better health.\""],["「店長が還暦を迎えますので、フェアを開催したいと思った次第です。」","「てんちょうが かんれきを むかえますので、フェアを かいさいしたいと おもった しだいです。」","\"Our manager is turning sixty, which is why we would like to hold a fair.\""],["ユキ：手紙文って、むずかしいわりに楽しいね。","ユキ：てがみぶんって、むずかしい わりに たのしいね。","Yuki: Letter writing is fun, considering how hard it is."],["山田さんは、店長の略伝を書くことになった。","やまださんは、てんちょうの りゃくでんを かく ことに なった。","Yamada ended up writing a short biography of the manager."],["店長のこれまでの人生は、まさに山あり谷ありだった。","てんちょうの これまでの じんせいは、まさに やまあり たにありだった。","The manager's life so far has truly had its ups and downs."],["山田：店長の功績を客観的に記述するのは、むずかしいなあ。","やまだ：てんちょうの こうせきを きゃっかんてきに きじゅつするのは、むずかしいなあ。","Yamada: It's hard to describe the manager's achievements objectively."],["ユキ：記事というより、手紙にしたらどう？","ユキ：きじと いうより、てがみに したら どう？","Yuki: Why not make it a letter rather than an article?"],["フェアの日、店長はおどろいて、何か言おうにも言えなかった。","フェアの ひ、てんちょうは おどろいて、なにか いおうにも いえなかった。","On the day of the fair, the manager was so surprised he couldn't say a word, though he tried."],["店長：お礼を言うべきなのは、わたしのほうだよ。","てんちょう：おれいを いうべきなのは、わたしの ほうだよ。","Manager: I'm the one who should be saying thank you."],["ハル：店長がいなければ、この店はあり得なかったと思います。","ハル：てんちょうが いなければ、この みせは ありえなかったと おもいます。","Haru: Without you, this shop could never have existed."]],q:[["Why did Haru and Yuki write a request letter?","They didn't have enough funds","The manager asked them to","Yamada was sick"],["What did Yamada have to write?","A short biography of the manager","A news report","A haiku"],["How did the manager react at the fair?","He was too surprised to speak","He got angry","He went home early"]]},
pq:[["てんちょうが かんれきを むかえますので、フェアを きかくした＿＿です。","しだい",["しだい","ところ","ばかり"],"The manager is turning sixty, which is why we planned a fair."],["ななじってんを＿＿ ごうかくと します。","もって",["もって","とって","よって"],"Seventy points will count as a pass."],["そんな ことは、だれにでも おこり＿＿。","うる",["うる","かねる","きれる"],"That can happen to anyone."],["いまから でかけた＿＿、もう まにあわないだろう。","としても",["としても","ところに","ばかりか"],"Even if we left now, we probably wouldn't make it."],["あめが ひどくて、でかけよう＿＿ でかけられない。","にも",["にも","とも","では"],"The rain is so bad I can't go out even if I want to."],["この みせは、やすい＿＿ おいしい。","わりに",["わりに","ために","うえに"],"This place is tasty for how cheap it is."],["きょうは、すずしいと＿＿ さむい。","いうより",["いうより","いえば","いっても"],"Today is cold rather than cool."]]},
73:{v:`コモンズ||commons, shared resources
ひげき|悲劇|tragedy
ちきゅうしみん|地球市民|global citizen
オゾンそう|オゾン層|ozone layer
ねったいうりん|熱帯雨林|tropical rainforest
さんせいう|酸性雨|acid rain
せいぶつ|生物|living thing
ぜつめつします|絶滅します|become extinct
たいき|大気|atmosphere, air
おせんします|汚染します|pollute
あらわれます|現れます|appear
ぼくそう|牧草|pasture grass
ひつじ|羊|sheep
こころみます|試みます|try, attempt
こうはいします|荒廃します|be ruined
すてさります|捨て去ります|throw away completely
とうこうします|投稿します|post (online), submit
しくみ|仕組み|system, how it works
くみこみます|組み込みます|build in
ものがたり|物語|story, tale
きぼ|規模|scale
ちょっけつします|直結します|connect directly
みずしげん|水資源|water resources
さんりん|山林|mountain forest
かせん|河川|rivers
さんそ|酸素|oxygen
かいよう|海洋|ocean
しんわ|神話|myth
どうとく|道徳|morals
ささえ|支え|support
ジレンマ||dilemma
ほりさげます|掘り下げます|dig deeper into
むすうの|無数の|countless
そうごさよう|相互作用|interaction
かいけつさく|解決策|solution
きょうくん|教訓|lesson (learned)
どじょう|土壌|soil
しゅくしょうします|縮小します|shrink
しょうしつします|消失します|disappear
かぞえあげます|数え上げます|list up, count up
きりが ない||there is no end
じしょう|事象|phenomenon
めいかく［な］|明確［な］|clear, definite
かくりつ|確率|probability
あきらか［な］|明らか［な］|obvious
ふかけつ［な］|不可欠［な］|essential
だんかい|段階|stage
きごう|記号|symbol
あれます|荒れます|be rough, be ruined
しょくぶつ|植物|plant
せいいくします|生育します|grow
こうぎょう|工業|industry
おんど|温度|temperature
せっていします|設定します|set (up)
クマゲラ||black woodpecker
りんどう|林道|forest road
ちょうるい|鳥類|birds
せいそくち|生息地|habitat
けいい|経緯|how it came about
けついします|決意します|make up one's mind
すみます|棲みます|live (animals)
きつつき||woodpecker
しっぽ||tail
うもう|羽毛|feathers
スケッチします||sketch
ぐうぜん|偶然|by chance
ブナ||beech
げんせいりん|原生林|primeval forest
たしゅたよう|多種多様|many different kinds
どうしょくぶつ|動植物|plants and animals
つかいみち|使い道|use
もくざい|木材|timber
せばめます|狭めます|narrow
ほごします|保護します|protect
すづくり|巣作り|nest building
ねぐら||roost
てんねんきねんぶつ|天然記念物|natural monument
きぐします|危ぐします|worry, fear
しぜんいさん|自然遺産|natural heritage
のうち|農地|farmland
かくだいします|拡大します|expand
へんどうします|変動します|change, go up and down
からみあいます|絡み合います|be tangled together
じぞくします|持続します|continue, last
しょくりょう|食糧|food supply
すなはま|砂浜|sandy beach
げんじょう|現状|present situation
まちなみ|街並み|townscape
こきょう|故郷|hometown
たびたび||often
じれい|事例|example, case
みのり|実り|harvest
どりょくか|努力家|hard worker
ひじょうじ|非常時|emergency
へいてんします|閉店します|close (a shop)
あいじょう|愛情|love, affection
そまります|染まります|be dyed
たずねます|訪ねます|visit
かさい|火災|fire
せっちします|設置します|install
ぎむ|義務|duty
しんゆう|親友|best friend
のうか|農家|farmer
たくわえます|蓄えます|store up
じょうはつします|蒸発します|evaporate
こうずい|洪水|flood
りょうし|漁師|fisherman
じゅんかんします|循環します|circulate
みまもります|見守ります|watch over
しょうひします|消費します|consume`,
g:[{p:"～に及ぶ",m:"\"Reach ~\" / \"Extend to ~\". Shows that a number, time or area becomes very large.",ex:[["話し合いは、五時間に及んだ。","はなしあいは、ごじかんに およんだ。","The discussion went on for as long as five hours."],["火災の消失面積は、東京ドーム十個分に及ぶ。","かさいの しょうしつ めんせきは、とうきょう ドーム じっこぶんに およぶ。","The area lost in the fire comes to ten Tokyo Domes."]]},
{p:"～可能性がある",m:"\"There is a chance that ~\". Shows that something may happen. 可能性が高い = very likely.",ex:[["このままでは、クマゲラは絶滅する可能性がある。","この ままでは、クマゲラは ぜつめつする かのうせいが ある。","At this rate, the black woodpecker may become extinct."],["明日は雪になる可能性が高い。","あしたは ゆきに なる かのうせいが たかい。","It will very likely snow tomorrow."]]},
{p:"この～ (pointing back)",m:"この points back to something just mentioned in the text, to talk about it again. It ties the sentences together.",ex:[["森で黒い大きな鳥を見た。この鳥こそクマゲラだった。","もりで くろい おおきな とりを みた。この とりこそ クマゲラだった。","I saw a big black bird in the forest. That bird was the black woodpecker."],["町の人が川をきれいにし始めた。この活動は今も続いている。","まちの ひとが かわを きれいに しはじめた。この かつどうは いまも つづいて いる。","The town's people started cleaning the river. That activity still goes on today."]]},
{p:"V(た)上で／V(辞書形)上で",m:"Vた上で = \"after doing ~ (carefully), then ~\". V辞書形＋上で = \"in doing ~\" / \"for ~\", shows what is needed for a goal.",ex:[["よく考えた上で、返事をします。","よく かんがえた うえで、へんじを します。","I'll give my answer after thinking it over carefully."],["森を守る上で、町の人の支えは不可欠だ。","もりを まもる うえで、まちの ひとの ささえは ふかけつだ。","In protecting the forest, the support of the town's people is essential."]]},
{p:"～につれて",m:"\"As ~, ~\". When one thing changes, another thing changes with it.",ex:[["時間がたつにつれて、森は小さくなっていった。","じかんが たつに つれて、もりは ちいさく なって いった。","As time passed, the forest grew smaller."],["山を上るにつれて、温度が下がってきた。","やまを のぼるに つれて、おんどが さがって きた。","As we climbed the mountain, the temperature dropped."]]},
{p:"い／な形容詞・Vた＋ことに",m:"\"To my ~\" / \"What is ~ is that ~\". The speaker first gives their feeling, then the fact. Often with おどろいた, 残念な, うれしい.",ex:[["おどろいたことに、その鳥は木に穴をあけていた。","おどろいた ことに、その とりは きに あなを あけて いた。","To my surprise, the bird was making a hole in the tree."],["残念なことに、その店は閉店してしまった。","ざんねんな ことに、その みせは へいてんして しまった。","Sadly, that shop has closed down."]]},
{p:"～おそれがある",m:"\"There is a danger that ~\". Used for something bad that may happen, often in news and warnings.",ex:[["大雨で、川があふれるおそれがある。","おおあめで、かわが あふれる おそれが ある。","There is a risk that the river will overflow because of the heavy rain."],["この植物は、絶滅のおそれがある。","この しょくぶつは、ぜつめつの おそれが ある。","This plant is in danger of extinction."]]},
{p:"V(辞書形)＋までもない",m:"\"There is no need to ~\" because it is obvious. 言うまでもなく = \"needless to say\".",ex:[["言うまでもなく、水は生物に不可欠だ。","いうまでも なく、みずは せいぶつに ふかけつだ。","Needless to say, water is essential for living things."],["近いので、車で行くまでもない。","ちかいので、くるまで いくまでも ない。","It's close, so there's no need to go by car."]]},
{p:"～をきっかけに（して）",m:"\"Taking ~ as a chance\" / \"Because of ~ (as a start)\". Something becomes the starting point for a change.",ex:[["旅行をきっかけに、自然保護に興味を持った。","りょこうを きっかけに、しぜん ほごに きょうみを もった。","The trip got me interested in protecting nature."],["けがをきっかけにして、毎日歩くようになった。","けがを きっかけに して、まいにち あるく ように なった。","Getting hurt was what started me walking every day."]]},
{p:"～をはじめ（として）",m:"\"Starting with ~\" / \"~ and others\". Gives one main example, then the rest of the group.",ex:[["この森には、クマゲラをはじめ、多くの鳥類がすんでいる。","この もりには、クマゲラを はじめ、おおくの ちょうるいが すんで いる。","Many birds, starting with the black woodpecker, live in this forest."],["店長をはじめとして、店の人はみんな親切だ。","てんちょうを はじめと して、みせの ひとは みんな しんせつだ。","Everyone at the shop, starting with the manager, is kind."]]}],
st:{t:"クマゲラを さがして",e:"Looking for the black woodpecker",s:[["ハルとユキは、山田さんの故郷をたびたび訪ねている。","ハルと ユキは、やまださんの こきょうを たびたび たずねて いる。","Haru and Yuki often visit Yamada's hometown."],["今回は、ブナの原生林でクマゲラをさがすことにした。","こんかいは、ブナの げんせいりんで クマゲラを さがす ことに した。","This time they decided to look for black woodpeckers in the beech forest."],["山田：クマゲラは天然記念物で、絶滅のおそれがあるんだ。","やまだ：クマゲラは てんねんきねんぶつで、ぜつめつの おそれが あるんだ。","Yamada: The black woodpecker is a natural monument, and it's in danger of extinction."],["林道を歩くにつれて、鳥の声が多くなった。","りんどうを あるくに つれて、とりの こえが おおく なった。","The further they walked along the forest road, the more birds they heard."],["ユキ：言うまでもないけど、大きな声は出さないでね。","ユキ：いうまでも ないけど、おおきな こえは ださないでね。","Yuki: It goes without saying, but don't talk loudly."],["山田：この森には、クマゲラをはじめ、多種多様な動植物がすんでいるよ。","やまだ：この もりには、クマゲラを はじめ、たしゅたような どうしょくぶつが すんで いるよ。","Yamada: All kinds of plants and animals live in this forest, starting with the black woodpecker."],["三時間に及ぶ山歩きのあと、ハルが木の上を見上げた。","さんじかんに およぶ やまあるきの あと、ハルが きの うえを みあげた。","After a mountain walk that lasted three hours, Haru looked up into a tree."],["おどろいたことに、黒い鳥が木にあなをあけていた。","おどろいた ことに、くろい とりが きに あなを あけて いた。","To their surprise, a black bird was making a hole in the tree."],["この鳥こそ、クマゲラだった。","この とりこそ、クマゲラだった。","That very bird was the black woodpecker."],["ユキは、羽毛としっぽの色を、ていねいにスケッチした。","ユキは、うもうと しっぽの いろを、ていねいに スケッチした。","Yuki carefully sketched the colors of its feathers and tail."],["山田：昔は、木材のために森が縮小したこともあるんだ。","やまだ：むかしは、もくざいの ために もりが しゅくしょうした ことも あるんだ。","Yamada: In the past, the forest even shrank because of the need for timber."],["ハル：このままだと、生息地がなくなる可能性もありますね。","ハル：この ままだと、せいそくちが なくなる かのうせいも ありますね。","Haru: At this rate, its habitat might disappear too."],["森を守る上で、町の人の支えは不可欠だと三人は思った。","もりを まもる うえで、まちの ひとの ささえは ふかけつだと さんにんは おもった。","The three felt that the town's support is essential to protect the forest."],["この旅をきっかけに、ハルは自然を守る団体に入ることを決意した。","この たびを きっかけに、ハルは しぜんを まもる だんたいに はいる ことを けついした。","This trip led Haru to decide to join a group that protects nature."]],q:[["What were they looking for in the forest?","A black woodpecker","A rare fish","A lost dog"],["What was the black bird doing?","Making a hole in a tree","Eating fruit","Sleeping in a nest"],["What did Haru decide after the trip?","To join a group that protects nature","To move to the forest","To sell timber"]]},
pq:[["はなしあいは、ごじかんに＿＿。","およんだ",["およんだ","かぎった","くわえた"],"The discussion went on for five hours."],["よく かんがえた＿＿、へんじを します。","うえで",["うえで","ところで","ために"],"I'll answer after thinking it over carefully."],["やまを のぼるに＿＿、おんどが さがって きた。","つれて",["つれて","とって","ついて"],"As we climbed, the temperature dropped."],["おどろいた＿＿、その とりは きに あなを あけて いた。","ことに",["ことに","ものに","ように"],"To my surprise, the bird was making a hole in the tree."],["おおあめで、かわが あふれる＿＿が ある。","おそれ",["おそれ","はず","わけ"],"There is a risk the river will overflow due to heavy rain."],["ちかいので、くるまで いく＿＿ ない。","までも",["までも","ほども","だけも"],"It's close, so there's no need to go by car."],["りょこうを＿＿、しぜん ほごに きょうみを もった。","きっかけに",["きっかけに","はじめに","もとに"],"The trip got me interested in protecting nature."]]},
74:{v:`かた|型|form, pattern
はまります||fit into (a pattern)
こうきしん|好奇心|curiosity
にんたい|忍耐|patience
しゅうしょくしけん|就職試験|job entrance exam
めんせつします|面接します|interview
やくそくごと|約束事|rules, agreements
ふくそう|服装|clothes, dress
のう|能|Noh theatre
やぶります|破ります|break
とかく||tend to, be apt to
みわたします|見渡します|look out over
いるい|衣類|clothing
たえます|絶えます|die out, stop
やまおく|山奥|deep in the mountains
めんどうくさい|面倒くさい|troublesome
いと|糸|thread
しゃかいじん|社会人|working adult
ふじゆう［な］|不自由［な］|inconvenient, limited
うらやみます||envy
てんさい|天才|genius
はなしあいて|話相手|someone to talk to
そうかと いって||but even so
まぎらわします||take one's mind off
せつじつ［な］|切実［な］|urgent, heartfelt
たより||something to rely on; news
まかせきります||leave entirely to
あいようします|愛用します|use regularly, love using
ほろびます|滅びます|perish, die out
かね|鐘|bell (of a temple)
よいん|余韻|lingering feeling
とどめます||keep, leave behind
おろか［な］||foolish
しのびます||remember fondly
ゆいいつ|唯一|only, sole
たしなみ||good taste, accomplishment
こうせい|後世|later generations
ぼんじん|凡人|ordinary person
かくとくします|獲得します|win, obtain
しぼうします|志望します|apply for, wish for
しぼうどうき|志望動機|reason for applying
つげます|告げます|tell, announce
とうしゃ|当社|our company
おんしゃ|御社|your company (spoken)
じぎょう|事業|business, project
のうさんぶつ|農産物|farm products
ちょうたつします|調達します|get, procure
かくほします|確保します|secure
かんめいします|感銘します|be deeply moved
へいしゃ|弊社|our company (humble)
カップめん|カップ麺|cup noodles
であい|出会い|meeting, encounter
かおり|香り|scent, aroma
じすいします|自炊します|cook for oneself
てに はいります|手に入ります|be obtained
ぜいたく［な］||luxurious
かがくぎじゅつ|科学技術|science and technology
たずさわります|携わります|be involved in
しょくしゅ|職種|type of job
せんもんせい|専門性|expertise
せんこうします|専攻します|major in
そつろん|卒論|graduation thesis
おうようします|応用します|apply, put to use
じっせき|実績|track record
いやくひん|医薬品|medicines
けしょうひん|化粧品|cosmetics
けんこうしょくひん|健康食品|health food
つっこみます|突っ込みます|ask pointed questions
きりかえします|切り返します|answer back cleverly
はいぞくします|配属します|assign (to a section)
たんしょ|短所|weak point
ちょうしょ|長所|strong point
てきせい|適性|aptitude
うむ|有無|whether there is or not
ひていてき［な］|否定的［な］|negative
ゆるします|許します|allow, forgive
とうてん|当店|our shop
かいてんします|開店します|open (a shop)
ひじょうよう|非常用|for emergencies
なんとか なります|何とかなります|it'll work out
りょうしょうします|了承します|acknowledge, agree
せんとう|銭湯|public bath
げた|下駄|wooden clogs
おしきります|押し切ります|push through
はげみます|励みます|work hard at
しつれんします|失恋します|be heartbroken
ねっしん［な］|熱心［な］|eager
きょうふ|恐怖|fear
ちんもく|沈黙|silence
しゅうしょくかつどう|就職活動|job hunting
ひかくします|比較します|compare
じゅうじします|従事します|engage in
すいせんします|推薦します|recommend
ぜんりょく|全力|all one's strength
うんえいします|運営します|run, manage
りれきしょ|履歴書|resume, CV
とくぎ|特技|special skill
きゅうよ|給与|salary
きろ|岐路|crossroads
もより|最寄り|nearest
とおまわり|遠回り|detour
のみかい|飲み会|drinking party
せんたくします|選択します|choose
こうりつ|効率|efficiency
ゆうせんします|優先します|give priority to
ながいめ|長い目|long view
ひとがら|人柄|personality
たびじ|旅路|journey`,
g:[{p:"V(ない形)＋ざる＋N",m:"Old written form of ～ない＋N: \"N that is not ~\". Used in set phrases like 見えざる (unseen), 知られざる (unknown), あらざる (that is not).",ex:[["ハルの見えざる努力が、やっと実った。","ハルの みえざる どりょくが、やっと みのった。","Haru's unseen effort finally paid off."],["この本は、知られざる山奥の村を紹介している。","この ほんは、しられざる やまおくの むらを しょうかいして いる。","This book introduces little-known villages deep in the mountains."]]},
{p:"～から～に至るまで",m:"\"From ~ all the way to ~\". Stresses how wide a range is.",ex:[["子どもからお年寄りに至るまで、みんなこの歌を知っている。","こどもから おとしよりに いたるまで、みんな この うたを しって いる。","Everyone from children to old people knows this song."],["服装から話し方に至るまで、先生にきびしく言われた。","ふくそうから はなしかたに いたるまで、せんせいに きびしく いわれた。","My teacher was strict about everything, from my clothes to the way I speak."]]},
{p:"V(ます)＋きる",m:"\"Do ~ completely, to the end\". きれない = cannot finish. 言いきる = say firmly.",ex:[["マラソンを最後まで走りきった。","マラソンを さいごまで はしりきった。","I ran the marathon all the way to the end."],["こんなにたくさんは、一人では食べきれない。","こんなに たくさんは、ひとりでは たべきれない。","I can't eat this much on my own."]]},
{p:"～ならぬ",m:"Old form of ～ではない. Used in set phrases: なみなみならぬ = \"extraordinary\", ほかならぬ = \"none other than\".",ex:[["社長のなみなみならぬ努力で、会社は大きくなった。","しゃちょうの なみなみならぬ どりょくで、かいしゃは おおきく なった。","The company grew through the president's extraordinary effort."],["ほかならぬ親友のたのみだから、ことわれない。","ほかならぬ しんゆうの たのみだから、ことわれない。","It's a request from my best friend of all people, so I can't refuse."]]},
{p:"～さえ～ば",m:"\"If only ~\" / \"As long as ~\". Only this one condition is needed for the result.",ex:[["時間さえあれば、もっと旅行したい。","じかんさえ あれば、もっと りょこうしたい。","If only I had the time, I'd travel more."],["この薬を飲みさえすれば、すぐよくなりますよ。","この くすりを のみさえ すれば、すぐ よく なりますよ。","As long as you take this medicine, you'll get better soon."]]},
{p:"一＋助数詞＋として～ない",m:"\"Not even one ~\". Strong denial: no one, not a single day, and so on.",ex:[["その問題に、だれ一人として答えられなかった。","その もんだいに、だれ ひとりと して こたえられなかった。","Not a single person could answer that question."],["彼は一日として練習を休んだことがない。","かれは いちにちと して れんしゅうを やすんだ ことが ない。","He has never missed practice, not even for one day."]]},
{p:"～以上（は）",m:"\"Since ~\" / \"Now that ~\". Because of this fact, you must or should do the next thing.",ex:[["約束した以上、守るべきだ。","やくそくした いじょう、まもるべきだ。","Since you promised, you should keep it."],["社会人になった以上は、自分で生活しなければならない。","しゃかいじんに なった いじょうは、じぶんで せいかつ しなければ ならない。","Now that I'm a working adult, I have to support myself."]]},
{p:"V(ない形)ないかぎり",m:"\"Unless ~\" / \"As long as ~ does not happen\". Without this condition, the result will not change.",ex:[["練習しないかぎり、上手にはならない。","れんしゅう しない かぎり、じょうずには ならない。","Unless you practice, you won't get better."],["雨が降らないかぎり、試合は行われる。","あめが ふらない かぎり、しあいは おこなわれる。","Unless it rains, the match will go ahead."]]},
{p:"～わけにはいかない",m:"\"Can't (for social or moral reasons)\". Vないわけにはいかない = \"have to, can't not do\".",ex:[["大事な面接だから、遅れるわけにはいかない。","だいじな めんせつだから、おくれる わけには いかない。","It's an important interview, so I can't be late."],["先生にたのまれたら、手伝わないわけにはいかない。","せんせいに たのまれたら、てつだわない わけには いかない。","If the teacher asks me, I can't refuse to help."]]},
{p:"～あまり（に）",m:"\"So ~ that ~\" / \"Out of too much ~\". A strong feeling or state leads to an unusual result.",ex:[["心配のあまり、夜も眠れなかった。","しんぱいの あまり、よるも ねむれなかった。","I was so worried I couldn't sleep at night."],["うれしさのあまり、泣いてしまった。","うれしさの あまり、ないて しまった。","I was so happy that I cried."]]}],
st:{t:"ハルの めんせつ",e:"Haru's job interview",s:[["ハルは今、就職活動のさいちゅうだ。","ハルは いま、しゅうしょく かつどうの さいちゅうだ。","Haru is in the middle of job hunting now."],["履歴書から服装にいたるまで、ユキが手伝ってくれた。","りれきしょから ふくそうに いたるまで、ユキが てつだって くれた。","Yuki helped with everything, from the resume to the clothes."],["ユキ：大事な面接だから、遅れるわけにはいかないよ。","ユキ：だいじな めんせつだから、おくれる わけには いかないよ。","Yuki: It's an important interview, so you can't be late."],["会社の待合室では、だれ一人として話さず、沈黙が続いた。","かいしゃの まちあいしつでは、だれ ひとりと して はなさず、ちんもくが つづいた。","In the company's waiting room, not a single person spoke, and the silence went on."],["面接では、まず志望動機を聞かれた。","めんせつでは、まず しぼう どうきを きかれた。","In the interview, Haru was first asked about the reason for applying."],["ハル：御社の健康食品に、大きな好奇心を抱いています。","ハル：おんしゃの けんこう しょくひんに、おおきな こうきしんを いだいて います。","Haru: I have a strong curiosity about your company's health foods."],["ハル：わたしの長所は、一度始めたら最後までやりきるところです。","ハル：わたしの ちょうしょは、いちど はじめたら さいごまで やりきる ところです。","Haru: My strong point is that once I start something, I see it through to the end."],["きんちょうのあまり、ハルの声は少しふるえた。","きんちょうの あまり、ハルの こえは すこし ふるえた。","Haru was so nervous that the voice shook a little."],["「短所は何ですか」と、つっこんだ質問もされた。","「たんしょは なんですか」と、つっこんだ しつもんも された。","Haru was also asked a pointed question: \"What is your weak point?\""],["ハル：とかく考えすぎるところです。でも、時間さえあれば、必ず答えを出します。","ハル：とかく かんがえすぎる ところです。でも、じかんさえ あれば、かならず こたえを だします。","Haru: I tend to think too much. But as long as I have time, I always find an answer."],["面接が終わった以上、あとは待つしかない。","めんせつが おわった いじょう、あとは まつ しか ない。","Now that the interview was over, all Haru could do was wait."],["一週間後、会社から合格の電話があった。","いっしゅうかんご、かいしゃから ごうかくの でんわが あった。","A week later, the company called to say Haru had passed."],["ハルのなみなみならぬ努力が実ったのだ。","ハルの なみなみならぬ どりょくが みのったのだ。","Haru's extraordinary effort had paid off."],["ユキ：大きな失敗をしないかぎり、ハルなら大丈夫だと思ってたよ。","ユキ：おおきな しっぱいを しない かぎり、ハルなら だいじょうぶだと おもって たよ。","Yuki: I knew you'd be fine, as long as you didn't make a big mistake."],["ユキ：見えざる努力が、ちゃんと伝わったんだね。","ユキ：みえざる どりょくが、ちゃんと つたわったんだね。","Yuki: All that unseen effort really got through to them."]],q:[["Who helped Haru get ready for the interview?","Yuki","Yamada","The manager"],["What strong point did Haru name?","Seeing things through to the end","Being a good cook","Speaking English well"],["What happened a week later?","Haru heard about passing","Haru had a second interview","Haru decided to quit"]]},
pq:[["こどもから おとしよりに＿＿まで、みんな この うたを しって いる。","いたる",["いたる","かける","わたる"],"Everyone from children to the elderly knows this song."],["マラソンを さいごまで はしり＿＿。","きった",["きった","かけた","だした"],"I ran the marathon all the way to the end."],["じかん＿＿ あれば、もっと りょこうしたい。","さえ",["さえ","まで","こそ"],"If only I had time, I'd travel more."],["その もんだいに、だれ ひとり＿＿ こたえられなかった。","として",["として","にして","でも"],"Not a single person could answer that question."],["やくそくした＿＿、まもるべきだ。","いじょう",["いじょう","わりに","うちに"],"Since you promised, you should keep it."],["だいじな めんせつだから、おくれる わけには＿＿。","いかない",["いかない","ならない","いけない"],"It's an important interview, so I can't be late."],["しんぱいの＿＿、よるも ねむれなかった。","あまり",["あまり","かわり","とおり"],"I was so worried I couldn't sleep."]]},
75:{v:`いっか|一家|the whole family, one household
わがや|我が家|my home, our family
はいぐうしゃ|配偶者|spouse
ふじん|夫人|wife, Mrs.
おやこ|親子|parent and child
しまい|姉妹|sisters
ちょうじょ|長女|eldest daughter
すえっこ|末っ子|youngest child
しんぞく|親族|relatives, kin
しんせき|親戚|relative, relatives
そせん|祖先|ancestors
しそん|子孫|descendants
しつけ||discipline, teaching manners
つぐ|継ぐ|to succeed to, to inherit
ようじ|幼児|young child, preschooler
せいねん|青年|young man, youth
せいじん|成人|adult
みせいねん|未成年|minor (under legal age)
ちゅうねん|中年|middle age
ねんぱい|年配|elderly, older
だんじょ|男女|men and women
カップル||couple
つきあう|付き合う|to go out with, to keep company
こうさい|交際|association, dating
つりあう|つり合う|to be well matched
こんやく|婚約|engagement (to marry)
けっこん|結婚|marriage
りこん|離婚|divorce
さいこん|再婚|remarriage
えん|縁|fate, connection, bond
ちゅうかい|仲介|mediation, acting as go-between
つきあい|付き合い|relationship, socializing
かんけい|関係|relationship, connection
なか|仲|relationship (between people)
ちじん|知人|acquaintance
りんじん|隣人|neighbor
きんじょづきあい|近所付き合い|relations with neighbors
どうし|同士|fellow, among each other
たにん|他人|other people, outsiders
みしらぬ|見知らぬ|unfamiliar, strange
かいぬし|飼い主|owner (of a pet)
なかよし|仲良し|close friend, on good terms
ゆうじょう|友情|friendship
あい|愛|love
きずな|絆|bond, tie
むすびつき|結びつき|connection, link
いばしょ|居場所|a place where one belongs
しんらい|信頼|trust
たのみ|頼み|request, something to rely on
いらいする|依頼する|to make a formal request
きょうりょく|協力|cooperation
そうだん|相談|consultation, asking for advice
おもいやり|思いやり|consideration for others
きくばり|気配り|attentiveness
さっする|察する|to sense, to guess (feelings)
かんしゃ|感謝|gratitude
ありがたい||grateful, welcome
そんけい|尊敬|respect, admiration
けいい|敬意|respect
そんちょう|尊重|respect, high regard
うやまう|敬う|to respect, to honor
れいぎ|礼儀|manners, etiquette
しょうかい|紹介|introduction
ニックネーム||nickname
コミュニケーション||communication
かわす|交わす|to exchange
たずねる|尋ねる|to ask (to find out)
うちあける|打ち明ける|to confide, to open up
せっとく|説得|persuasion
ちゅうこく|忠告|advice, warning
おせじ|お世辞|flattery, compliment
しめす|示す|to show, to indicate
こめる|込める|to put (feelings) into
たいど|態度|attitude
うなずく||to nod
にこにこ||smiling cheerfully
はきはき||clearly, crisply (of speech)
ささやく||to whisper
そっと||gently, softly
こっそり||secretly
しょうたい|招待|invitation
まねく|招く|to invite, to bring about
ほうもん|訪問|visit
ひさしい|久しい|long, long-standing
ごうコン|合コン|group mixer party
アプローチ||approach
プロポーズ||marriage proposal
ちかう|誓う|to swear, to vow
はなよめ|花嫁|bride
かしかり|貸し借り|lending and borrowing
さいそく|催促|urging, pressing (for payment)
あくい|悪意|malice, ill will
さぐる|探る|to probe, to search
ばらす||to reveal (a secret), to take apart
うらぎる|裏切る|to betray
こうじつ|口実|excuse, pretext
いいわけ|言い訳|excuse
そえん|疎遠|estranged, out of touch
きょひする|拒否する|to refuse firmly
きっぱり||flatly, decisively
はんろん|反論|counterargument
こうろん|口論|quarrel
もめる||to quarrel, to have a dispute
なぐる|殴る|to punch, to hit
わかれ|別れ|parting, separation
あやまる|謝る|to apologize
なかなおり|仲直り|making up, reconciliation
さいかい|再会|reunion, meeting again`,
g:[{p:"N の／V(辞書形・た形)＋際（に）",m:"\"When ~\", \"at the time of ~\". A formal way to say とき, common in notices and announcements.",ex:[["お帰りの際は、お忘れ物のないようにご注意ください。","おかえりの さいは、おわすれものの ないように ごちゅうい ください。","When you leave, please make sure you don't forget anything."],["パスポートを申し込む際に、写真が必要です。","パスポートを もうしこむ さいに、しゃしんが ひつようです。","You need a photo when you apply for a passport."]]},
{p:"N／V(辞書形)＋に際して・にあたって",m:"\"On the occasion of ~\", \"when starting ~\". Used before an important, one-time event. More formal than 際.",ex:[["結婚に際して、両親に感謝の手紙を書いた。","けっこんに さいして、りょうしんに かんしゃの てがみを かいた。","On the occasion of my wedding, I wrote my parents a thank-you letter."],["新しい店を開くにあたって、近所にあいさつをした。","あたらしい みせを ひらくに あたって、きんじょに あいさつを した。","When opening the new shop, we greeted the neighbors."]]},
{p:"V(た形)＋とたん（に）",m:"\"The moment ~\", \"just as ~\". Something sudden or unexpected happens right after. The second part is not the speaker's own plan.",ex:[["ドアを開けたとたん、ねこが飛び出した。","ドアを あけた とたん、ねこが とびだした。","The moment I opened the door, the cat ran out."],["立ち上がったとたんに、めまいがした。","たちあがった とたんに、めまいが した。","Just as I stood up, I felt dizzy."]]},
{p:"V(た形)＋（か）と思うと・（か）と思ったら",m:"\"No sooner had ~ than ~\". Two things happen one right after the other, and the speaker is a little surprised. Not used about oneself.",ex:[["空が暗くなったかと思うと、雨が降り出した。","そらが くらく なったかと おもうと、あめが ふりだした。","No sooner had the sky gone dark than it started to rain."],["弟は帰ってきたと思ったら、すぐ出かけた。","おとうとは かえって きたと おもったら、すぐ でかけた。","My little brother had only just come home when he went out again."]]},
{p:"V(辞書形・た形)＋か＋V(ない形)＋かのうちに",m:"\"Almost at the same moment as ~\", \"barely had ~ when ~\". The second action starts before the first has really finished.",ex:[["ベルが鳴るか鳴らないかのうちに、学生たちは教室を出た。","ベルが なるか ならないかの うちに、がくせいたちは きょうしつを でた。","The bell had barely rung when the students left the classroom."],["子どもは横になったかならないかのうちに、ねむってしまった。","こどもは よこに なったか ならないかの うちに、ねむって しまった。","The child fell asleep almost the moment they lay down."]]},
{p:"V(て形)＋はじめて",m:"\"Only after ~ did I ~\". You understand or notice something for the first time after an experience.",ex:[["病気になってはじめて、健康のありがたさがわかった。","びょうきに なって はじめて、けんこうの ありがたさが わかった。","Only after getting sick did I realize how precious health is."],["一人で暮らしてはじめて、親の苦労を知った。","ひとりで くらして はじめて、おやの くろうを しった。","Only after living alone did I learn how hard my parents worked."]]},
{p:"N の／V(た形)＋上（で）",m:"\"After ~\", \"on the basis of ~\". First do A properly, then do B. Common in instructions and careful decisions.",ex:[["家族と相談した上で、お返事します。","かぞくと そうだんした うえで、おへんじ します。","I'll give you my answer after talking it over with my family."],["説明書をよく読んだ上で、使ってください。","せつめいしょを よく よんだ うえで、つかって ください。","Please use it after reading the instructions carefully."]]},
{p:"V(ます形)／N＋次第",m:"\"As soon as ~\". When A happens, I will do B right away. The second part is a plan or request, not a past event.",ex:[["駅に着き次第、電話します。","えきに つき しだい、でんわ します。","I'll call you as soon as I get to the station."],["準備ができ次第、出発しましょう。","じゅんびが でき しだい、しゅっぱつ しましょう。","Let's set off as soon as we're ready."]]},
{p:"V(て形)＋以来・てこのかた",m:"\"Ever since ~\". A state that started at one point continues until now. てこのかた is more literary.",ex:[["日本に来て以来、毎日日本語の日記を書いている。","にほんに きて いらい、まいにち にほんごの にっきを かいて いる。","Ever since I came to Japan, I've written a diary in Japanese every day."],["大学を出てこのかた、ずっと同じ会社で働いている。","だいがくを でて このかた、ずっと おなじ かいしゃで はたらいて いる。","Ever since I left university, I've worked at the same company."]]},
{p:"V(て形)＋からでないと・からでなければ",m:"\"Not until ~\", \"unless ~ first\". B is impossible or not allowed until A is done. Often followed by a negative or a difficulty.",ex:[["実物を見てからでないと、買うかどうか決められない。","じつぶつを みてからで ないと、かうか どうか きめられない。","I can't decide whether to buy it until I've seen the real thing."],["宿題を終わらせてからでなければ、遊びに行ってはいけません。","しゅくだいを おわらせてからで なければ、あそびに いっては いけません。","You can't go out to play until you've finished your homework."]]}],
st:{t:"いとこの けっこんしき",e:"A cousin's wedding",s:[["春、ハルのいとこのアキラが結婚することになった。","はる、ハルの いとこの アキラが けっこんする ことに なった。","In spring, Haru's cousin Akira was getting married."],["結婚式に際して、親戚が全国から集まった。","けっこんしきに さいして、しんせきが ぜんこくから あつまった。","For the wedding, relatives gathered from all over the country."],["式場に着いたとたん、なつかしい顔が見えた。","しきじょうに ついた とたん、なつかしい かおが みえた。","The moment Haru arrived at the venue, a familiar face came into view."],["小学校の仲良しだったケンタだ。会うのは卒業して以来、十年ぶりだった。","しょうがっこうの なかよしだった ケンタだ。あうのは そつぎょうして いらい、じゅうねんぶりだった。","It was Kenta, Haru's close friend from elementary school. They hadn't met in ten years, since graduation."],["ケンタ：実は、花嫁はぼくの姉なんだ。","ケンタ：じつは、はなよめは ぼくの あねなんだ。","Kenta: Actually, the bride is my older sister."],["ハルはおどろいた。二人は、思いがけない縁で親族になるのだ。","ハルは おどろいた。ふたりは、おもいがけない えんで しんぞくに なるのだ。","Haru was surprised. Through an unexpected bond, the two of them were about to become relatives."],["式が始まったかと思うと、もう花嫁が入ってきた。","しきが はじまったかと おもうと、もう はなよめが はいって きた。","The ceremony had only just begun when the bride came in."],["二人は、家族の前で一生支え合うことを誓った。","ふたりは、かぞくの まえで いっしょう ささえあう ことを ちかった。","The couple vowed in front of their families to support each other for life."],["アキラ：結婚してはじめて、親のありがたさがわかった気がします。","アキラ：けっこんして はじめて、おやの ありがたさが わかった きが します。","Akira: I feel that only now, getting married, do I understand how much my parents did for me."],["パーティーが終わるか終わらないかのうちに、ケンタが連絡先を交わそうと言った。","パーティーが おわるか おわらないかの うちに、ケンタが れんらくさきを かわそうと いった。","The party had barely ended when Kenta suggested they swap contact details."],["ハル：今度、昔の仲間を招いて、再会パーティーをしようよ。","ハル：こんど、むかしの なかまを まねいて、さいかい パーティーを しようよ。","Haru: Let's invite our old friends and have a reunion party sometime."],["ケンタ：いいね。日にちが決まり次第、知らせるよ。","ケンタ：いいね。ひにちが きまり しだい、しらせるよ。","Kenta: Sounds good. I'll let you know as soon as the date is set."],["ハル：店を予約する上で、まず人数を知らないとね。","ハル：みせを よやくする うえで、まず にんずうを しらないとね。","Haru: To book a place, we first need to know how many people are coming."],["ケンタ：うん。みんなの都合を聞いてからでないと、何も決められないな。","ケンタ：うん。みんなの つごうを きいてからで ないと、なにも きめられないな。","Kenta: Right. We can't decide anything until we've asked everyone when they're free."]],q:[["Who was getting married?","Haru's cousin Akira","Kenta","Yuki"],["Who is Kenta?","Haru's elementary school friend","Haru's boss","Akira's teacher"],["How is Kenta connected to the bride?","She is Kenta's older sister","She is Kenta's cousin","She is Kenta's neighbor"],["What will Kenta do once the date is set?","Let Haru know","Book a hotel","Call the bride"]]},
pq:[["おかえりの＿＿は、おわすれものに ごちゅうい ください。","さい",["さい","うち","あいだ"],"When you leave, please be careful not to forget anything."],["ドアを あけた＿＿、ねこが とびだした。","とたん",["とたん","しだい","いらい"],"The moment I opened the door, the cat ran out."],["びょうきに なって＿＿、けんこうの たいせつさが わかった。","はじめて",["はじめて","から","いらい"],"Only after getting sick did I understand how important health is."],["えきに つき＿＿、でんわ します。","しだい",["しだい","とたん","さい"],"I'll call as soon as I arrive at the station."],["にほんに きて＿＿、まいにち にっきを かいて いる。","いらい",["いらい","しだい","とたん"],"Ever since coming to Japan, I've written a diary every day."],["かぞくと そうだんした＿＿、おへんじ します。","うえで",["うえで","うちに","さいちゅうに"],"I'll answer after discussing it with my family."],["じつぶつを みてからで＿＿、きめられない。","ないと",["ないと","あれば","いても"],"I can't decide until I've seen the real thing."],["ベルが なるか なら＿＿の うちに、がくせいは きょうしつを でた。","ないか",["ないか","ないで","なくて"],"The bell had barely rung when the students left the classroom."],["ははは、ぼくの しごとを ずっと＿＿ くれた。","ささえて",["ささえて","うらぎって","なぐって"],"My mother has always supported my work."],["ともだちと けんかしたが、つぎの ひに＿＿した。","なかなおり",["なかなおり","こうろん","わかれ"],"I fought with my friend, but we made up the next day."]]},
76:{v:`こせい|個性|individuality
きんべん［な］|勤勉［な］|hardworking
しんちょう［な］|慎重［な］|cautious, careful
れいせい［な］|冷静［な］|calm, level-headed
しょうじき［な］|正直［な］|honest
けんきょ［な］|謙虚［な］|humble
けんそん|謙遜|modesty
ひかえめ［な］|控えめ［な］|modest, reserved
そぼく［な］|素朴［な］|simple, unpretentious
おだやか［な］|穏やか［な］|gentle, calm
おんこう［な］|温厚［な］|mild-mannered
ほがらか［な］|朗らか［な］|cheerful
ようき［な］|陽気［な］|cheerful, lively
きさく［な］|気さく［な］|friendly, approachable
しゃこうてき［な］|社交的［な］|sociable
かっぱつ［な］|活発［な］|active, lively
りこう［な］|利口［な］|clever
むじゃき［な］|無邪気［な］|innocent
がんこ［な］|頑固［な］|stubborn
しょうきょくてき［な］|消極的［な］|passive
かって［な］|勝手［な］|selfish, doing as one pleases
らんぼう［な］|乱暴［な］|rough, violent
あらっぽい|荒っぽい|rough
むくち［な］|無口［な］|quiet, taciturn
のんき［な］||easygoing, carefree
たんき［な］|短気［な］|short-tempered
つよき［な］|強気［な］|bold, confident
よわき［な］|弱気［な］|fainthearted, timid
うちき［な］|内気［な］|shy
おくびょう［な］|臆病［な］|cowardly, timid
だいたん［な］|大胆［な］|bold, daring
ごういん［な］|強引［な］|pushy, forceful
ようち［な］|幼稚［な］|childish
おろか［な］|愚か［な］|foolish
ずるい||sly, unfair
なまいき［な］|生意気［な］|cheeky
いばる||to act bossy
ひとみしり|人見知り|shyness with strangers
びんかん［な］|敏感［な］|sensitive
どんかん［な］|鈍感［な］|insensitive, slow to notice
なれなれしい||overly familiar
あつかましい|厚かましい|shameless, brazen
おおざっぱ［な］|大ざっぱ［な］|rough, not careful about details
ルーズ［な］||sloppy, unpunctual
れいたん［な］|冷淡［な］|cold, indifferent
せけんしらず|世間知らず|naive about the world
よくぼう|欲望|desire
いよく|意欲|motivation, will
やるき|やる気|motivation, drive
ねっちゅう|熱中|being absorbed in, devotion
いきがい|生きがい|reason for living
けつい|決意|determination
まえむき［な］|前向き［な］|positive, forward-looking
ゆうき|勇気|courage
じしん|自信|confidence
じりつ|自立|independence
ねばりづよい|ねばり強い|persistent
たのもしい|頼もしい|reliable
きらく［な］|気楽［な］|relaxed, carefree
なっとく|納得|understanding and accepting
おぼえ|覚え|memory, recollection
こころあたり|心当たり|an idea, a clue (about something)
おもいこむ|思い込む|to be convinced, to assume
うんめい|運命|fate, destiny
めぐまれる|恵まれる|to be blessed with
ささい［な］||trivial
かんじょう|感情|feelings, emotion
じょうちょ|情緒|emotion, atmosphere
きげん|機嫌|mood, temper
よろこび|喜び|joy
あんしん|安心|relief, peace of mind
めでたい||happy, worth celebrating
かんどう|感動|being moved
かんげき|感激|being deeply moved
もりあがる|盛り上がる|to liven up
しみじみ||deeply, keenly (felt)
じわじわ||slowly but surely
ぐっと||much more; firmly
きぶんてんかん|気分転換|change of pace
なつかしい|懐かしい|nostalgic
こいしい|恋しい|missed, longed for
うらやましい|羨ましい|envious
しっと|嫉妬|jealousy
どうじょう|同情|sympathy
きんちょう|緊張|nervousness, tension
はらはら||on edge, anxiously
くやしい|悔しい|frustrated, bitter
おそれる|恐れる|to fear
あやしい|怪しい|suspicious
うたがう|疑う|to doubt, to suspect
かんちがい|勘違い|mistaken idea
ありえない|あり得ない|impossible, out of the question
けいべつ|軽蔑|contempt
きらう|嫌う|to dislike
にくむ|憎む|to hate
せめる|責める|to blame
いかり|怒り|anger
どなる|怒鳴る|to shout at
あきれる||to be appalled, to be fed up
ぐち||complaint, grumbling
だいなし|台無し|ruined
がっかり||disappointed
しつぼう|失望|disappointment
ぜつぼう|絶望|despair
かなしみ|悲しみ|sadness
くるしみ|苦しみ|suffering
いんき［な］|陰気［な］|gloomy
みじめ［な］||miserable
こころぼそい|心細い|uneasy, lonely
なさけない|情けない|shameful, pathetic
もうしわけない|申し訳ない|very sorry
こうかい|後悔|regret
はんせい|反省|reflecting on one's mistakes
きまずい|気まずい|awkward
しんこく［な］|深刻［な］|serious, grave`,
g:[{p:"V(て形)＋いる／N の＋最中だ",m:"\"Right in the middle of ~\". Something else happens while you are busy doing A, often interrupting it.",ex:[["会議の最中に、電話が鳴った。","かいぎの さいちゅうに、でんわが なった。","The phone rang right in the middle of the meeting."],["料理を作っている最中に、お客さんが来た。","りょうりを つくって いる さいちゅうに、おきゃくさんが きた。","A guest came while I was in the middle of cooking."]]},
{p:"V(辞書形・ない形・ている)／い形／な形／N の＋うちに",m:"\"While ~ (is still the case)\", \"before ~ changes\". Do something while you still can. With ないうちに: \"before ~ happens\".",ex:[["若いうちに、いろいろな国へ行ってみたい。","わかい うちに、いろいろな くにへ いって みたい。","I want to visit many countries while I'm young."],["暗くならないうちに、家に帰りましょう。","くらく ならない うちに、いえに かえりましょう。","Let's go home before it gets dark."]]},
{p:"V(辞書形)＋ばかりだ・一方だ",m:"\"Keeps getting more and more ~\". A change goes in one direction only, usually a bad one with ばかり. 一方 can be neutral.",ex:[["父の病気は悪くなるばかりだ。","ちちの びょうきは わるく なる ばかりだ。","My father's illness just keeps getting worse."],["この町の人口は増える一方だ。","この まちの じんこうは ふえる いっぽうだ。","The population of this town keeps on growing."]]},
{p:"V(意向形)＋としている",m:"\"Is about to ~\", \"is on the point of ~\". Something is just starting to happen.",ex:[["夏休みが終わろうとしている。","なつやすみが おわろうと して いる。","Summer vacation is about to end."],["家を出ようとしている時に、雨が降り出した。","いえを でようと して いる ときに、あめが ふりだした。","Just as I was about to leave the house, it started to rain."]]},
{p:"V(ます形)＋つつある",m:"\"Is gradually ~ing\". A change is in progress little by little. Written style.",ex:[["町の様子は少しずつ変わりつつある。","まちの ようすは すこしずつ かわりつつ ある。","The town is gradually changing."],["けがは順調に治りつつある。","けがは じゅんちょうに なおりつつ ある。","The injury is healing well."]]},
{p:"V(ます形)＋つつ",m:"\"While ~\". Two actions by the same person at the same time. A written, slightly formal ながら.",ex:[["景色を楽しみつつ、山道を歩いた。","けしきを たのしみつつ、やまみちを あるいた。","I walked the mountain path while enjoying the view."],["音楽を聞きつつ、レポートを書いた。","おんがくを ききつつ、レポートを かいた。","I wrote my report while listening to music."]]},
{p:"N／V(辞書形)＋につれて・にしたがって",m:"\"As ~, ~\". When A changes, B changes along with it. Both sides show change.",ex:[["時間がたつにつれて、悲しみは少しずつ消えていった。","じかんが たつに つれて、かなしみは すこしずつ きえて いった。","As time passed, the sadness slowly faded."],["北へ行くにしたがって、気温が下がる。","きたへ いくに したがって、きおんが さがる。","The further north you go, the lower the temperature."]]},
{p:"N／V(辞書形)＋に伴って・とともに",m:"\"Along with ~\", \"as ~\". A large change brings another change with it. Common in news and reports.",ex:[["人口の増加に伴って、住宅が足りなくなった。","じんこうの ぞうかに ともなって、じゅうたくが たりなく なった。","Along with the growth in population, housing became scarce."],["経済の発展とともに、生活が便利になった。","けいざいの はってんと ともに、せいかつが べんりに なった。","As the economy developed, life became more convenient."]]},
{p:"N＋次第だ・次第で",m:"\"Depends on ~\". The result is decided by A. Different from lesson 1's 次第 (\"as soon as\").",ex:[["合格できるかどうかは、あなたの努力次第だ。","ごうかく できるか どうかは、あなたの どりょく しだいだ。","Whether you pass depends on your effort."],["天気次第で、予定を変えるかもしれない。","てんき しだいで、よていを かえるかも しれない。","We may change our plans depending on the weather."]]},
{p:"N＋に応じて",m:"\"In accordance with ~\", \"depending on ~\". B is adjusted to fit A.",ex:[["年齢に応じて、料金が変わります。","ねんれいに おうじて、りょうきんが かわります。","The fee changes according to age."],["お客様の希望に応じて、メニューを考えます。","おきゃくさまの きぼうに おうじて、メニューを かんがえます。","We plan the menu to suit the customer's wishes."]]},
{p:"V(辞書形)／N＋につけて",m:"\"Whenever ~\", \"every time ~\". A always brings back a feeling. Set phrases: 何事につけ (in everything), 何かにつけて (at every opportunity).",ex:[["この写真を見るにつけて、ふるさとを思い出す。","この しゃしんを みるに つけて、ふるさとを おもいだす。","Every time I see this photo, I remember my hometown."],["母は何かにつけて、わたしの心配をする。","ははは なにかに つけて、わたしの しんぱいを する。","My mother worries about me at every opportunity."]]}],
st:{t:"ミナミの はっぴょう",e:"Minami's presentation",s:[["ハルの会社に、ミナミという新人が入ってきた。","ハルの かいしゃに、ミナミと いう しんじんが はいって きた。","A newcomer named Minami joined Haru's company."],["ミナミは真面目だが、内気で、人見知りもする。","ミナミは まじめだが、うちきで、ひとみしりも する。","Minami is hardworking, but shy and nervous around new people."],["会議の最中に意見を聞かれると、いつも顔が赤くなってしまう。","かいぎの さいちゅうに いけんを きかれると、いつも かおが あかく なって しまう。","Whenever she's asked for her opinion in the middle of a meeting, her face goes red."],["ある日、ミナミが大事な発表をすることになった。","あるひ、ミナミが だいじな はっぴょうを する ことに なった。","One day, Minami was given an important presentation to do."],["発表の日が近づくにつれて、ミナミの不安は大きくなる一方だった。","はっぴょうの ひが ちかづくに つれて、ミナミの ふあんは おおきく なる いっぽうだった。","As the day drew closer, Minami's worry just kept growing."],["ハル：心配なら、今のうちに一度練習してみたら？","ハル：しんぱいなら、いまの うちに いちど れんしゅうして みたら？","Haru: If you're worried, why not practice once while there's still time?"],["ミナミは、資料を見つつ、何度も練習した。","ミナミは、しりょうを みつつ、なんども れんしゅうした。","Minami practiced again and again while looking over the notes."],["ハル：聞く人の様子に応じて、話す速さを変えるといいよ。","ハル：きく ひとの ようすに おうじて、はなす はやさを かえると いいよ。","Haru: It helps to change your speed to suit how the listeners are reacting."],["練習を重ねるとともに、ミナミの声はだんだん大きくなっていった。","れんしゅうを かさねると ともに、ミナミの こえは だんだん おおきく なって いった。","As she kept practicing, Minami's voice grew louder little by little."],["当日、ミナミが話し始めようとしている時、部長が入ってきた。","とうじつ、ミナミが はなしはじめようと して いる とき、ぶちょうが はいって きた。","On the day, just as Minami was about to start, the department head walked in."],["少しためらったが、ミナミは最後まで、はきはきと話した。","すこし ためらったが、ミナミは さいごまで、はきはきと はなした。","She hesitated for a moment, but spoke clearly right to the end."],["発表は大成功だった。ミナミは今、自信をつけつつある。","はっぴょうは だいせいこうだった。ミナミは いま、じしんを つけつつ ある。","The presentation was a great success. Minami is now gradually gaining confidence."],["部長：何事につけ、まずやってみることが大事だね。","ぶちょう：なにごとに つけ、まず やって みる ことが だいじだね。","Department head: In everything, the important thing is to give it a try first."],["ミナミ：うまくいくかどうかは、準備次第だと、よくわかりました。","ミナミ：うまく いくか どうかは、じゅんび しだいだと、よく わかりました。","Minami: I really learned that whether it goes well depends on preparation."]],q:[["What happens to Minami in meetings?","Her face goes red","She falls asleep","She talks too much"],["What did Haru suggest first?","Practicing while there was still time","Asking someone else to present","Cancelling the presentation"],["Who came in just as Minami was about to start?","The department head","Haru's cousin","A customer"],["What did Minami learn?","Success depends on preparation","Shy people can't present","Speed doesn't matter"]]},
pq:[["かいぎの＿＿に、でんわが なった。","さいちゅう",["さいちゅう","とたん","しだい"],"The phone rang in the middle of the meeting."],["わかい＿＿、いろいろな くにへ いきたい。","うちに",["うちに","あいだ","までに"],"I want to visit many countries while I'm young."],["ちちの びょうきは わるく なる＿＿だ。","いっぽう",["いっぽう","さいちゅう","しだい"],"My father's illness keeps getting worse."],["なつやすみが おわろうと＿＿。","して いる",["して いる","なって いる","みて いる"],"Summer vacation is about to end."],["まちの ようすは かわり＿＿ ある。","つつ",["つつ","ながら","たり"],"The town is gradually changing."],["きたへ いくに＿＿、きおんが さがる。","したがって",["したがって","くわえて","かわって"],"The further north you go, the lower the temperature."],["ごうかく できるか どうかは、どりょく＿＿だ。","しだい",["しだい","いっぽう","さいちゅう"],"Whether you pass depends on your effort."],["ねんれいに＿＿、りょうきんが かわります。","おうじて",["おうじて","つれて","つけて"],"The fee changes according to age."],["かれは＿＿で、ひとの いけんを ぜんぜん きかない。","がんこ",["がんこ","けんきょ","すなお"],"He's stubborn and never listens to other people."],["しけんに おちて、とても＿＿。","くやしい",["くやしい","めでたい","たのもしい"],"I failed the exam and I'm really frustrated."]]},
77:{v:`たいちょう|体調|physical condition
しょうか|消化|digestion
しょくよく|食欲|appetite
たいじゅう|体重|body weight
ひまん|肥満|obesity
すいみん|睡眠|sleep
ねむけ|眠気|sleepiness
きしょう|起床|getting up
こきゅう|呼吸|breathing
たいおん|体温|body temperature
けつあつ|血圧|blood pressure
つかれ|疲れ|tiredness
ひろう|疲労|fatigue, exhaustion
ふたん|負担|burden
いたみ|痛み|pain
くつう|苦痛|pain, suffering
うんどう|運動|exercise
きゅうそく|休息|rest, break
くつろぐ||to relax, to make oneself at home
リフレッシュ||refreshing oneself
よぼう|予防|prevention
わかわかしい|若々しい|youthful
こころよい|快い|pleasant, willing
ここちよい|心地よい|pleasant, soothing
すがすがしい||refreshing, fresh
すっきり||refreshed, neat
しょうじょう|症状|symptoms
はつねつ|発熱|having a fever
せき|咳|cough
けが|怪我|injury
けんしん|健診|health checkup
けんさ|検査|test, examination
しんさつ|診察|medical examination
いし|医師|doctor
しんだん|診断|diagnosis
ちりょう|治療|medical treatment
しょほう|処方|prescription
やっきょく|薬局|pharmacy
にゅういん|入院|going into hospital
たいいん|退院|leaving hospital
かいふく|回復|recovery
かんご|看護|nursing
かいご|介護|caring for someone (elderly or disabled)
ホームヘルパー||home helper, in-home caregiver
きゅうきゅう|救急|emergency care
おうきゅうしょち|応急処置|first aid
にんしん|妊娠|pregnancy
しゅっさん|出産|giving birth
うむ|産む|to give birth
えいせい|衛生|hygiene
ひとりずまい|一人住まい|living alone
みじたく|身支度|getting ready, grooming
にゅうよく|入浴|taking a bath
はみがき|歯磨き|brushing one's teeth
けしょう|化粧|makeup
いふく|衣服|clothes
わふく|和服|Japanese clothing
せんたく|洗濯|laundry
そうじ|掃除|cleaning
こうぶつ|好物|favorite food
ひとくち|一口|a bite, a mouthful
ものたりない|物足りない|not quite enough, unsatisfying
ダブる||to overlap, to be doubled
よす||to stop, to quit
あんてい|安定|stability
こもる||to shut oneself in; to be muffled
きびきび||briskly
だらだら||sluggishly, dragging on
だらしない||sloppy
ぼんやり||absent-mindedly, vaguely
さっぱり||refreshed; not at all
こころづよい|心強い|reassuring
ラッキー［な］||lucky
のり|乗り|mood, enthusiasm
はりきる|張り切る|to be eager, to be raring to go
くたくた||worn out
がまん|我慢|patience, putting up with
つらい||hard, painful
わずらわしい||troublesome
うっとうしい||irritating, gloomy
むかむか||nauseous; irritated
ぞくぞく||shivering (with cold or excitement)
ふらふら||unsteady, staggering
くらくら||dizzy
ぐるぐる||around and around
もたれる||to lean on; to sit heavy on the stomach
ずきずき||throbbing (pain)
がんがん||pounding (headache)
ひりひり||stinging (pain)
ちくちく||prickling (pain)
ぼろぼろ||worn out, falling apart
あわてる|慌てる|to panic
のがれる|逃れる|to escape
うつむく||to look down
そらす||to turn away, to divert
みならう|見習う|to follow someone's example
あまえる|甘える|to act spoiled, to depend on
あまやかす|甘やかす|to spoil, to pamper
いいだす|言い出す|to bring up, to propose
いいつける|言いつける|to tell on someone
よびとめる|呼び止める|to call out to stop someone
ほほえむ|微笑む|to smile
かまわない|構わない|it's fine, don't mind
すききらい|好き嫌い|likes and dislikes, being picky
プライド||pride
からかう||to tease
ふざける||to fool around
ほうっておく|放っておく|to leave alone
ばかにする||to make fun of
けなす||to run down, to disparage
にらむ||to glare at
でたらめ||nonsense, made-up
なまける|怠ける|to be lazy
あきる|飽きる|to get tired of
あきらめる|諦める|to give up
みっともない||shameful, unsightly
みぐるしい|見苦しい|unseemly
みにくい||ugly
あわれ［な］||pitiful
にくらしい|憎らしい|hateful, annoying
とんでもない||outrageous; not at all
くどい||long-winded; too rich (in taste)`,
g:[{p:"N＋をはじめ（として）",m:"\"Starting with ~\", \"~ and others\". Gives the main or best-known example first, then the rest of the group.",ex:[["この町には、お寺をはじめ、古い建物がたくさんある。","この まちには、おてらを はじめ、ふるい たてものが たくさん ある。","This town has many old buildings, starting with the temple."],["社長をはじめとして、社員全員が会議に出た。","しゃちょうを はじめと して、しゃいん ぜんいんが かいぎに でた。","Everyone from the president down attended the meeting."]]},
{p:"N＋からして",m:"\"Even ~ alone\", \"to begin with ~\". Pick one small, basic thing; if even that is so, everything else must be too. Often critical.",ex:[["あの店は、店員の態度からしてよくない。","あの みせは、てんいんの たいどから して よく ない。","That shop is bad, starting with the staff's attitude."],["この映画は、タイトルからしておもしろそうだ。","この えいがは、タイトルから して おもしろ そうだ。","This film looks interesting from the title alone."]]},
{p:"N＋にわたって・にわたる N",m:"\"Over (a whole period or area)\", \"for ~\". Stresses how long or how wide something extends.",ex:[["工事は三か月にわたって続いた。","こうじは さんかげつに わたって つづいた。","The construction went on for three whole months."],["台風で、広い地域にわたって停電した。","たいふうで、ひろい ちいきに わたって ていでん した。","The typhoon caused power cuts across a wide area."]]},
{p:"N＋を通じて・を通して",m:"Two uses. (1) \"Through ~\", \"by way of ~\": a means or a go-between. (2) \"Throughout ~\": all through a period.",ex:[["友人を通して、今の会社を知った。","ゆうじんを とおして、いまの かいしゃを しった。","I learned about my current company through a friend."],["この島は、一年を通じて暖かい。","この しまは、いちねんを つうじて あたたかい。","This island is warm all year round."]]},
{p:"V(辞書形・可能形)＋限り",m:"\"As much as ~\", \"to the limit of ~\". できる限り = \"as much as possible\". Also N の限り: 力の限り (with all one's strength).",ex:[["できる限り、毎日歩くようにしている。","できる かぎり、まいにち あるく ように して いる。","I try to walk every day as much as I can."],["選手たちは力の限り走った。","せんしゅたちは ちからの かぎり はしった。","The athletes ran with all their might."]]},
{p:"V(辞書形・可能形・たい)＋だけ",m:"\"As much as ~\". 好きなだけ (as much as you like), できるだけ (as much as possible), 食べたいだけ (as much as you want to eat).",ex:[["おかわりは自由ですから、好きなだけ食べてください。","おかわりは じゆうですから、すきな だけ たべて ください。","Refills are free, so eat as much as you like."],["言いたいだけ言ったら、気分がすっきりした。","いいたい だけ いったら、きぶんが すっきり した。","After saying everything I wanted to say, I felt better."]]},
{p:"N＋に限り",m:"\"Only for ~\", \"limited to ~\". Used on notices for special conditions.",ex:[["本日に限り、全品半額です。","ほんじつに かぎり、ぜんぴん はんがくです。","Today only, everything is half price."],["先着五十名様に限り、プレゼントがあります。","せんちゃく ごじゅうめいさまに かぎり、プレゼントが あります。","There's a gift for the first fifty customers only."]]},
{p:"V(辞書形・ている・ない形)／N である＋限り（は）",m:"\"As long as ~\". While condition A holds, B stays true.",ex:[["この薬を飲んでいる限り、心配はいりません。","この くすりを のんで いる かぎり、しんぱいは いりません。","As long as you keep taking this medicine, there's nothing to worry about."],["あきらめない限りは、チャンスはある。","あきらめない かぎりは、チャンスは ある。","As long as you don't give up, there's a chance."]]}],
st:{t:"山田さんの けんしん",e:"Yamada's health checkup",s:[["山田さんは、会社の健診で血圧が高いと言われた。","やまださんは、かいしゃの けんしんで けつあつが たかいと いわれた。","At the company health checkup, Yamada was told his blood pressure was high."],["医師：食事をはじめ、睡眠や運動など、毎日の暮らしを見直しましょう。","いし：しょくじを はじめ、すいみんや うんどうなど、まいにちの くらしを みなおしましょう。","Doctor: Let's look again at your daily life, starting with your meals, plus sleep, exercise and so on."],["山田さんの一日は、朝ご飯からしてよくなかった。","やまださんの いちにちは、あさごはんから して よく なかった。","Yamada's day was bad right from breakfast."],["コーヒー一杯だけで、昼まで我慢していたのだ。","コーヒー いっぱい だけで、ひるまで がまんして いたのだ。","He had been getting by on a single cup of coffee until lunch."],["その日から、山田さんはできるかぎり歩くことにした。","そのひから、やまださんは できる かぎり あるく ことに した。","From that day, Yamada decided to walk as much as possible."],["休みの日も、好きなだけ寝るのをよして、早く起きるようにした。","やすみの ひも、すきな だけ ねるのを よして、はやく おきる ように した。","Even on days off, he stopped sleeping as long as he liked and got up early."],["ハル：駅前のジムが、今月にかぎり、入会金がいらないそうですよ。","ハル：えきまえの ジムが、こんげつに かぎり、にゅうかいきんが いらない そうですよ。","Haru: I hear the gym by the station has no joining fee, this month only."],["山田さんはジムに入り、三か月にわたって、週に三回通った。","やまださんは ジムに はいり、さんかげつに わたって、しゅうに さんかい かよった。","Yamada joined the gym and went three times a week for three whole months."],["トレーナーを通して、正しい呼吸のしかたも学んだ。","トレーナーを とおして、ただしい こきゅうの しかたも まなんだ。","Through the trainer, he also learned the right way to breathe."],["次の健診で、血圧はすっかり安定していた。","つぎの けんしんで、けつあつは すっかり あんていして いた。","At the next checkup, his blood pressure was completely stable."],["医師：この生活を続けるかぎり、心配はいりませんよ。","いし：この せいかつを つづける かぎり、しんぱいは いりませんよ。","Doctor: As long as you keep living like this, there's nothing to worry about."],["山田さん：体が軽くなって、毎朝すがすがしい気分です。","やまださん：からだが かるく なって、まいあさ すがすがしい きぶんです。","Yamada: My body feels lighter, and every morning I feel refreshed."],["ハルも、山田さんを見習って、だらだら過ごすのはよそうと思った。","ハルも、やまださんを みならって、だらだら すごすのは よそうと おもった。","Following Yamada's example, Haru also decided to stop lazing around."]],q:[["What was Yamada told at the checkup?","His blood pressure was high","He needed surgery","He was too thin"],["What was special at the gym this month?","No joining fee","Free drinks","A new trainer"],["How long did Yamada go to the gym before the next checkup?","Three months","Three weeks","A year"],["What did Haru decide?","To stop lazing around","To quit the job","To join a different gym"]]},
pq:[["この まちには、おてらを＿＿、ふるい たてものが おおい。","はじめ",["はじめ","とおして","かぎり"],"This town has many old buildings, starting with the temple."],["あの みせは、てんいんの たいど＿＿ よく ない。","から して",["から して","に わたって","に かぎり"],"That shop is bad, starting with the staff's attitude."],["こうじは さんかげつに＿＿ つづいた。","わたって",["わたって","かぎって","つうじて"],"The construction went on for three months."],["ゆうじんを＿＿、いまの かいしゃを しった。","とおして",["とおして","はじめ","かぎり"],"I learned about my company through a friend."],["できる＿＿、まいにち あるく ように して いる。","かぎり",["かぎり","だけに","うちに"],"I try to walk every day as much as I can."],["ほんじつに＿＿、ぜんぴん はんがくです。","かぎり",["かぎり","わたり","つうじ"],"Today only, everything is half price."],["あきらめない＿＿、チャンスは ある。","かぎり",["かぎり","あいだ","しだい"],"As long as you don't give up, there's a chance."],["あたまが＿＿ いたくて、なにも できない。","ずきずき",["ずきずき","すっきり","きびきび"],"My head is throbbing and I can't do anything."],["ねつが あって、たつと＿＿ する。","ふらふら",["ふらふら","さっぱり","ぐっすり"],"I have a fever and feel unsteady when I stand."],["きのうは＿＿ ねむれたので、きょうは げんきだ。","ぐっすり",["ぐっすり","ぼんやり","だらだら"],"I slept soundly last night, so I feel great today."]]},
78:{v:`るすばん|留守番|looking after the house
じゅうたく|住宅|housing, a residence
しんしつ|寝室|bedroom
ろうか|廊下|hallway, corridor
てんじょう|天井|ceiling
ひあたり|日当たり|sunlight (a room gets)
ちんたい|賃貸|renting, rental
しききん|敷金|deposit (on a rental)
ローン||loan
いっこだて|一戸建て|detached house
マイホーム||one's own home
かおく|家屋|house, building
せんめんじょ|洗面所|washroom
ものおき|物置|storeroom, shed
まどり|間取り|floor plan, room layout
くうかん|空間|space
てまえ|手前|this side, nearer side
みなみむき|南向き|south-facing
しんちく|新築|newly built
スペース||space, room
おおや|大家|landlord
すいじ|炊事|cooking, kitchen work
せつやく|節約|saving, economizing
かたづけ|片付け|tidying up
しゅうり|修理|repair
かぐ|家具|furniture
かでん|家電|home appliances
れいぼう|冷房|air conditioning, cooling
だんぼう|暖房|heating
そうじき|掃除機|vacuum cleaner
せんたくき|洗濯機|washing machine
きまり|決まり|rule
がんじょう|頑丈|sturdy, solid
てんけん|点検|inspection, check
ていし|停止|stop, suspension
けいび|警備|security, guarding
しゅっぴ|出費|expenses, spending
たいきん|大金|a large sum of money
おさめる|納める|to pay (a fee or tax)
あらいもの|洗い物|washing up, dishes to wash
ごちゃごちゃ||messy, cluttered
ばらばら||scattered, all different
ずらり||in a long row
めちゃくちゃ||messy, absurd
くしゃくしゃ||crumpled, wrinkled
ぐちゃぐちゃ||messy and mushy
がいしょく|外食|eating out
じすい|自炊|cooking for oneself
しょくひん|食品|food products
しょくりょう|食料|food, foodstuffs
こんだて|献立|menu (meal plan)
ちょうり|調理|cooking, food preparation
あじつけ|味付け|seasoning
しょっき|食器|dishes, tableware
かじる||to bite, to nibble
いける||pretty good, tasty
しぶい|渋い|astringent; subdued, tasteful
ファミレス||family restaurant
フルコース||full-course meal
オーダー||order (food)
バイキング||buffet
トレイ||tray
なまもの|生もの|raw food, perishables
とくせい|特製|specially made
そまつ|粗末|plain, shabby; careless (treatment)
ししょく|試食|tasting, sampling food
フレッシュ||fresh
にゅうせいひん|乳製品|dairy product
こってり||rich, heavy
ぜいたく|贅沢|luxury, extravagance
へんさい|返済|repayment
こうにゅう|購入|purchase
てごろ|手頃|reasonable, affordable
ねびき|値引き|discount
おまけ||free gift, extra
へんぴん|返品|returning goods
へんきん|返金|refund
かかく|価格|price
こうか|高価|expensive, costly
ひんしつ|品質|quality
しょうひぜい|消費税|consumption tax
ネットオークション||online auction
めいぶつ|名物|local specialty
とりよせる|取り寄せる|to order (to be sent)
あつかう|扱う|to handle, to sell, to treat
うりだす|売り出す|to put on sale
きりとる|切り取る|to cut out, to cut off
ほうそう|包装|wrapping, packaging
しちゃく|試着|trying on clothes
じつぶつ|実物|the real thing
ぴったり||a perfect fit; exactly
しょぶんする|処分する|to dispose of
あたたかい|温かい|warm; warm-hearted
さしひく|差し引く|to deduct
たてかえる|立て替える|to pay for someone for now
こうきょうりょうきん|公共料金|utility bills
はらいこむ|払い込む|to pay in
ひきおとし|引き落とし|automatic debit
てすうりょう|手数料|fee, service charge
だしいれ|出し入れ|deposits and withdrawals
たかくつく|高くつく|to end up costing more
ざんだか|残高|balance (of an account)
さくさく||crisp and light; smoothly
ぱりぱり||crisp, crackling
ふわふわ||soft and fluffy
もちもち||soft and chewy
ねばねば||sticky, stringy
べたべた||sticky; clingy
さらさら||smooth and dry
つるつる||smooth, slippery
ざらざら||rough, gritty
ごつごつ||rugged, knobby
でこぼこ||bumpy, uneven
ふかふか||soft, plush
ぶかぶか||baggy, too big
きつきつ||tight, packed
ぎっしり||packed full
すかすか||sparse, full of gaps
びっしり||thickly covered
どっさり||in large heaps
ほんのり||faintly, slightly
とぼしい|乏しい|lacking, scarce`,
g:[{p:"V(普通形)＋限りでは",m:"\"As far as ~\", \"from what ~\". Limits a statement to what the speaker knows, saw or checked: 私が知っているかぎりでは, 調べた限りでは.",ex:[["私が知っている限りでは、この辺りに安いアパートはない。","わたしが しって いる かぎりでは、この あたりに やすい アパートは ない。","As far as I know, there are no cheap flats around here."],["地図で見た限りでは、駅から近そうだ。","ちずで みた かぎりでは、えきから ちかそうだ。","From what I saw on the map, it looks close to the station."]]},
{p:"N＋に限って",m:"Two uses. (1) \"Just when ~\", \"of all times\": something bad happens at the worst moment. (2) \"~ of all people would never\": trust in someone, as in うちの子に限って.",ex:[["急いでいる日にかぎって、電車が遅れる。","いそいで いる ひに かぎって、でんしゃが おくれる。","The train is always late on the very days I'm in a hurry."],["あの人に限って、うそをつくはずがない。","あの ひとに かぎって、うそを つく はずが ない。","He of all people would never tell a lie."]]},
{p:"ぐらい・くらい",m:"Beyond \"about\", N2 uses: (1) degree, \"so ~ that\": 泣きたいくらい. (2) \"at least ~\", the minimum: 電話ぐらいして. (3) N ぐらい～はない: \"nothing is as ~ as N\".",ex:[["足が痛くて、もう歩けないくらいだ。","あしが いたくて、もう あるけない くらいだ。","My feet hurt so much I can hardly walk."],["遅れるなら、電話ぐらいしてよ。","おくれるなら、でんわ ぐらい してよ。","If you're going to be late, at least call."],["自分の家ぐらい落ち着ける所はない。","じぶんの いえ ぐらい おちつける ところは ない。","There's no place as relaxing as your own home."]]},
{p:"など・なんか・なんて",m:"Besides listing, these play something down or show surprise or contempt: \"something like ~\", \"the likes of ~\". なんか and なんて are casual.",ex:[["ぜいたくなんかしていません。ふつうの生活です。","ぜいたく なんか して いません。ふつうの せいかつです。","I'm not living in luxury or anything. It's an ordinary life."],["一人で引っ越しなんて、無理だよ。","ひとりで ひっこし なんて、むりだよ。","Moving house alone? That's impossible."]]},
{p:"N＋まで／V＋までして・てまで",m:"\"Even ~\", \"go as far as ~\". まで adds an extreme example. までして and てまで mean \"going so far as to ~\", often with doubt about whether it's worth it.",ex:[["友達だけでなく、家族まで手伝いに来てくれた。","ともだち だけで なく、かぞく まで てつだいに きて くれた。","Not only friends but even my family came to help."],["借金してまで、高い車を買いたくない。","しゃっきん して まで、たかい くるまを かいたくない。","I don't want to go into debt just to buy an expensive car."]]},
{p:"一＋助数詞＋として～ない",m:"\"Not a single ~\". 一人として, 一つとして, 一日として + negative.",ex:[["この部屋には、同じ家具は一つとしてない。","この へやには、おなじ かぐは ひとつと して ない。","There isn't a single matching piece of furniture in this room."],["一日として休まずに働いた。","いちにちと して やすまずに はたらいた。","He worked without taking a single day off."]]},
{p:"N＋さえ／さえ～ば",m:"\"Even ~\" (an extreme case), and さえ～ば \"if only ~\", \"as long as ~\": just that one condition is enough.",ex:[["忙しくて、食事をする時間さえない。","いそがしくて、しょくじを する じかん さえ ない。","I'm so busy I don't even have time to eat."],["駅に近くさえあれば、部屋は狭くてもいい。","えきに ちかく さえ あれば、へやは せまくても いい。","As long as it's close to the station, the room can be small."]]},
{p:"V(て形)＋でも",m:"\"Even if I have to ~\", \"by any means\". Shows strong will: the speaker will do even a hard thing to reach the goal.",ex:[["徹夜してでも、この仕事を終わらせる。","てつや して でも、この しごとを おわらせる。","I'll finish this job even if I have to stay up all night."],["並んででも、あの店のパンを食べたい。","ならんで でも、あの みせの パンを たべたい。","I want to eat that shop's bread, even if I have to queue."]]}],
st:{t:"ユキの ひっこし",e:"Yuki moves house",s:[["ユキは、会社の近くに引っ越すことにした。","ユキは、かいしゃの ちかくに ひっこす ことに した。","Yuki decided to move near the office."],["ユキ：家賃が安くて日当たりさえよければ、部屋は狭くてもいいんです。","ユキ：やちんが やすくて ひあたり さえ よければ、へやは せまくても いいんです。","Yuki: As long as the rent is cheap and it gets sun, the room can be small."],["大家さん：私が知っているかぎりでは、この辺りで南向きの部屋はここだけですよ。","おおやさん：わたしが しって いる かぎりでは、この あたりで みなみむきの へやは ここ だけですよ。","Landlord: As far as I know, this is the only south-facing room around here."],["新築ではないが、天井が高くて、床もぴかぴかだった。","しんちくでは ないが、てんじょうが たかくて、ゆかも ぴかぴかだった。","It wasn't new, but the ceiling was high and the floor was shiny."],["ところが、引っ越しの日にかぎって、朝から雨が降った。","ところが、ひっこしの ひに かぎって、あさから あめが ふった。","But of all days, it rained from the morning on moving day."],["ハルだけでなく、店長まで手伝いに来てくれた。","ハル だけで なく、てんちょう まで てつだいに きて くれた。","Not only Haru but even the shop manager came to help."],["ハル：一人で引っ越しなんて、大変すぎるよ。","ハル：ひとりで ひっこし なんて、たいへん すぎるよ。","Haru: Moving house on your own? That's way too much."],["荷物が多くて、昼ご飯を食べる時間さえなかった。","にもつが おおくて、ひるごはんを たべる じかん さえ なかった。","There was so much stuff that there wasn't even time for lunch."],["夕方には、くたくたで立てないくらいだった。","ゆうがたには、くたくたで たてない くらいだった。","By evening, they were so worn out they could hardly stand."],["ユキ：家具は、ローンを組んでまで買いたくないなあ。","ユキ：かぐは、ローンを くんで まで かいたく ない なあ。","Yuki: I don't want to take out a loan just to buy furniture."],["そこで、値引きされた家電や、手頃な食器を選んだ。","そこで、ねびき された かでんや、てごろな しょっきを えらんだ。","So she picked discounted appliances and affordable dishes."],["その夜、三人はユキの台所で自炊して、なべを食べた。","その よる、さんにんは ユキの だいどころで じすい して、なべを たべた。","That night, the three cooked hotpot in Yuki's kitchen."],["店長：自分の家ぐらい落ち着ける所はないね。","てんちょう：じぶんの いえ ぐらい おちつける ところは ない ね。","Manager: There's no place as relaxing as your own home."]],q:[["What did Yuki want most in a room?","Cheap rent and sunlight","A big kitchen","A new building"],["What happened on moving day?","It rained from the morning","The landlord was late","The truck broke down"],["Why did Yuki pick discounted items?","She didn't want a loan for furniture","Her friends told her to","The shop had nothing else"],["What did they do that night?","Cooked hotpot at Yuki's place","Ate out at a family restaurant","Went home early"]]},
pq:[["わたしが しって いる＿＿、この あたりに やすい アパートは ない。","かぎりでは",["かぎりでは","かぎって","かぎり なく"],"As far as I know, there are no cheap flats around here."],["いそいで いる ひに＿＿、でんしゃが おくれる。","かぎって",["かぎって","わたって","とおして"],"The train is late on the very days I'm in a hurry."],["おくれるなら、でんわ＿＿ してよ。","ぐらい",["ぐらい","まで","として"],"If you're going to be late, at least call."],["ひとりで ひっこし＿＿、むりだよ。","なんて",["なんて","さえ","ぐらい"],"Moving house alone? That's impossible."],["しゃっきん して＿＿、たかい くるまを かいたく ない。","まで",["まで","さえ","など"],"I don't want to go into debt just to buy an expensive car."],["この へやには、おなじ かぐは ひとつ＿＿ ない。","として",["として","までも","ぐらい"],"There isn't a single matching piece of furniture in this room."],["えきに ちかく＿＿ あれば、へやは せまくても いい。","さえ",["さえ","なんか","まで"],"As long as it's close to the station, the room can be small."],["てつや して＿＿、この しごとを おわらせる。","でも",["でも","から","ほど"],"I'll finish this even if I have to stay up all night."],["かばんに ほんが＿＿ つまって いて、おもい。","ぎっしり",["ぎっしり","すかすか","ほんのり"],"The bag is packed full of books and is heavy."],["この パンは そとが＿＿ して いて、おいしい。","さくさく",["さくさく","べたべた","ざらざら"],"This bread is crisp on the outside and tasty."]]},
79:{v:`いきさき|行き先|where one is going
もくてきち|目的地|destination
たびさき|旅先|place one is visiting
こくない|国内|domestic, within the country
げんち|現地|the local area, on site
プラン||plan
おもいたつ|思い立つ|to suddenly decide to
まえもって|前もって|in advance
よやく|予約|reservation, booking
ひがえり|日帰り|day trip
しゅくはく|宿泊|staying overnight, lodging
たいざい|滞在|stay
やど|宿|inn, lodging
みんしゅく|民宿|guesthouse
ごうか|豪華|luxurious, gorgeous
さいてき|最適|most suitable, optimal
ゆそうする|輸送する|to transport
はっそうする|発送する|to ship, to dispatch
うけとる|受け取る|to receive (something handed over)
みやげ|土産|souvenir
きせい|帰省|returning to one's hometown
ユーターン|Uターン|moving back to one's hometown
あんない|案内|guidance, information
きゅうけい|休憩|break, rest
こうそくどうろ|高速道路|expressway
こうくう|航空|aviation
ていりゅうじょ|停留所|bus stop
りょかく|旅客|passenger, traveler
びん|便|flight, service
ざせき|座席|seat
くうせき|空席|empty seat
ていいん|定員|capacity
ちょうか|超過|excess, going over
まんいん|満員|full (of people)
アイシーカード|ICカード|IC card
かいさつ|改札|ticket gate
かたみち|片道|one way
おうふく|往復|round trip
じょうしゃ|乗車|boarding
げしゃ|下車|getting off
のりかえ|乗り換え|transfer, changing trains
はっしゃ|発車|departure (of a train or bus)
ていしゃ|停車|stopping (of a train or car)
おぶう||to carry on one's back
しゅっぱつ|出発|departure
けいろ|経路|route
ほうがく|方角|direction (compass)
ほうめん|方面|direction, area
ちょくせん|直線|straight line
おうだん|横断|crossing
ほこうしゃ|歩行者|pedestrian
つうこう|通行|traffic, passing through
いきき|行き来|coming and going
いきかえり|行き帰り|there and back
こんざつ|混雑|congestion, crowding
ちえん|遅延|delay
うんきゅう|運休|suspension of service
けっこう|欠航|flight cancellation
みあわせる|見合わせる|to postpone; to look at each other
みだれる|乱れる|to be disrupted
さいかい|再開|resumption, reopening
のりこす|乗り越す|to ride past one's stop
つかまる||to hold on to; to be caught
パンク||flat tire
とうちゃく|到着|arrival
ちほう|地方|region; the provinces
かくち|各地|various places
こうがい|郊外|suburbs
まち|街|town, streets
したまち|下町|old downtown
ちく|地区|district, zone
エリア||area
とち|土地|land
ふきん|付近|vicinity
ひとどおり|人通り|people passing by
さか|坂|slope, hill
なだらか||gently sloping
めいしょ|名所|famous sight
ながめ|眺め|view
ながめる|眺める|to gaze at
かすか||faint, slight
かっき|活気|liveliness
こうきょう|公共|public
になう|担う|to bear, to shoulder
おおはば|大幅|large, substantial
かいぜん|改善|improvement
かんこう|観光|sightseeing, tourism
おとずれる|訪れる|to visit
めぐる|巡る|to go around, to tour
さんぽ|散歩|walk, stroll
さんさく|散策|stroll, walking around
えんそく|遠足|school outing
けんがく|見学|study visit, tour
かんしょう|鑑賞|appreciation (of art)
こうえん|公演|performance
まつり|祭り|festival
レジャー||leisure
ボート||boat
こぐ||to row
たいけん|体験|experience
ぼうけん|冒険|adventure
みきき|見聞き|seeing and hearing
みなれる|見慣れる|to be used to seeing
ばったり||(meet) by chance; with a thud
おもいがけず|思いがけず|unexpectedly
まもなく|間もなく|soon
スムーズ||smooth
うろうろ||wandering around
のろのろ||slowly, sluggishly
ぶらぶら||strolling aimlessly
ぞろぞろ||in a stream, in droves`,
g:[{p:"N＋に限らず",m:"\"Not only ~ (but others too)\", \"not limited to ~\". The statement covers N and more.",ex:[["この温泉は、冬に限らず一年中人気がある。","この おんせんは、ふゆに かぎらず いちねんじゅう にんきが ある。","This hot spring is popular all year, not just in winter."],["若者に限らず、お年寄りもスマホを使っている。","わかものに かぎらず、おとしよりも スマホを つかって いる。","Not only young people but older people use smartphones too."]]},
{p:"N／普通形＋のみならず",m:"\"Not only ~ but also\". A formal, written version of だけでなく.",ex:[["この町は、国内のみならず海外からも観光客が来る。","この まちは、こくないの みならず かいがいからも かんこうきゃくが くる。","Tourists come to this town not only from within the country but from abroad."],["彼は勉強のみならず、スポーツも得意だ。","かれは べんきょうの みならず、スポーツも とくいだ。","He is good not only at studying but at sports too."]]},
{p:"N／普通形＋ばかりか",m:"\"Not only ~ but even\". The second part is more surprising or extreme than the first.",ex:[["道が混んでいたばかりか、電車まで止まった。","みちが こんで いた ばかりか、でんしゃ まで とまった。","Not only were the roads jammed, even the trains stopped."],["彼女は英語ばかりか、フランス語も話せる。","かのじょは えいご ばかりか、フランスごも はなせる。","She speaks not only English but French as well."]]},
{p:"N＋はもとより",m:"\"~ goes without saying, and also\". N is the obvious case; the second part adds more. Formal.",ex:[["この宿は、料理はもとより、眺めもすばらしい。","この やどは、りょうりは もとより、ながめも すばらしい。","This inn has a wonderful view, not to mention the food."],["週末はもとより、平日も混雑している。","しゅうまつは もとより、へいじつも こんざつ して いる。","It's crowded on weekdays, let alone weekends."]]},
{p:"普通形＋上（に）",m:"\"On top of ~\", \"in addition to ~\". Adds a second point of the same kind (both good or both bad). Na-adj な／である, N の／である.",ex:[["この旅館は安い上に、駅からも近い。","この りょかんは やすい うえに、えきからも ちかい。","This inn is cheap and close to the station too."],["道に迷った上に、雨まで降ってきた。","みちに まよった うえに、あめ まで ふって きた。","On top of getting lost, it started to rain as well."]]},
{p:"～やら～やら",m:"\"Things like ~ and ~\", \"what with ~ and ~\". Lists examples, often with a feeling of too many or confusion.",ex:[["引っ越しやら仕事やらで、毎日忙しい。","ひっこし やら しごと やらで、まいにち いそがしい。","What with moving and work, I'm busy every day."],["うれしいやら恥ずかしいやらで、顔が赤くなった。","うれしい やら はずかしい やらで、かおが あかく なった。","Happy and embarrassed at once, I turned red."]]},
{p:"～というか～というか",m:"\"Should I say ~ or ~\". Gives two ways to describe something when no one word fits.",ex:[["彼の行動は、大胆というか無茶というか、驚いた。","かれの こうどうは、だいたんと いうか むちゃと いうか、おどろいた。","His behavior was bold, or reckless, or something. I was shocked."],["あの店は、静かというか、さびしいというか…。","あの みせは、しずかと いうか、さびしいと いうか…。","That shop is quiet, or rather lonely, I'd say..."]]},
{p:"～にしても～にしても・～にしろ～にしろ・～にせよ～にせよ",m:"\"Whether ~ or ~\", \"both ~ and ~\". Picks two cases and says the same applies to both.",ex:[["電車にしてもバスにしても、時間がかかる。","でんしゃに しても バスに しても、じかんが かかる。","Whether by train or bus, it takes time."],["行くにせよ行かないにせよ、早く連絡してください。","いくに せよ いかないに せよ、はやく れんらく して ください。","Whether you go or not, please let me know soon."]]},
{p:"N、N といった N",m:"\"Such as ~\". Gives a few examples of a group, then names the group.",ex:[["京都や奈良といった古い町が好きだ。","きょうとや ならと いった ふるい まちが すきだ。","I like old towns such as Kyoto and Nara."],["この店では、すしや天ぷらといった和食が食べられる。","この みせでは、すしや てんぷらと いった わしょくが たべられる。","At this restaurant you can eat Japanese food like sushi and tempura."]]}],
st:{t:"アキラと ハルの 日帰り旅行",e:"Akira and Haru's day trip",s:[["ある朝、アキラは思い立って、ハルを日帰り旅行にさそった。","ある あさ、アキラは おもいたって、ハルを ひがえり りょこうに さそった。","One morning, Akira suddenly decided to invite Haru on a day trip."],["行き先は、古いお寺や坂の町といった名所があるかまくらだ。","いきさきは、ふるい おてらや さかの まちと いった めいしょが ある かまくらだ。","The destination was Kamakura, with famous sights such as old temples and hillside streets."],["アキラ：かまくらは、週末はもとより平日も観光客が多いよ。","アキラ：かまくらは、しゅうまつは もとより へいじつも かんこうきゃくが おおいよ。","Akira: Kamakura has lots of tourists on weekdays, let alone weekends."],["ところが、電車が遅れたばかりか、乗り換えの駅で運休になった。","ところが、でんしゃが おくれた ばかりか、のりかえの えきで うんきゅうに なった。","But not only was the train late, the line was suspended at the transfer station."],["バスにしてもタクシーにしても、道路は渋滞していた。","バスに しても タクシーに しても、どうろは じゅうたい して いた。","Whether by bus or taxi, the roads were jammed."],["ハル：引き返すか、待つか…。","ハル：ひきかえすか、まつか…。","Haru: Do we turn back, or wait..."],["一時間後、電車は再開して、二人はなんとか到着した。","いちじかんご、でんしゃは さいかい して、ふたりは なんとか とうちゃく した。","An hour later, the trains started again and the two somehow arrived."],["海が見える坂の上は、眺めがいい上に、風も気持ちよかった。","うみが みえる さかの うえは、ながめが いい うえに、かぜも きもちよかった。","At the top of the hill overlooking the sea, the view was great and the breeze was pleasant too."],["お寺を巡って、町をぶらぶら散策した。","おてらを めぐって、まちを ぶらぶら さんさく した。","They toured the temples and strolled around the town."],["すると、店の前でケンタにばったり会った。","すると、みせの まえで ケンタに ばったり あった。","Then, in front of a shop, they ran into Kenta by chance."],["ケンタ：ここは地元の人にかぎらず、海外の人にも人気なんだ。","ケンタ：ここは じもとの ひとに かぎらず、かいがいの ひとにも にんきなんだ。","Kenta: This place is popular not just with locals but with people from abroad."],["驚くやらうれしいやらで、三人は大笑いした。","おどろく やら うれしい やらで、さんにんは おおわらい した。","Surprised and happy at once, the three of them burst out laughing."],["ハル：今日は、大変というか、楽しいというか、忘れられない旅になったね。","ハル：きょうは、たいへんと いうか、たのしいと いうか、わすれられない たびに なった ね。","Haru: Today was tough, or fun, or something. It's a trip I won't forget."]],q:[["Where did Akira and Haru go?","Kamakura","Kyoto","Nara"],["What happened at the transfer station?","The line was suspended","They lost their tickets","They missed their stop"],["Who did they meet by chance?","Kenta","Yuki","The shop manager"],["Kenta says the place is popular with whom?","Locals and people from abroad","Only students","Only locals"]]},
pq:[["この おんせんは、ふゆに＿＿ いちねんじゅう にんきが ある。","かぎらず",["かぎらず","かぎって","かぎりでは"],"This hot spring is popular all year, not just in winter."],["こくないの＿＿ かいがいからも かんこうきゃくが くる。","みならず",["みならず","もとより","ばかりに"],"Tourists come not only from inside the country but from abroad."],["みちが こんで いた＿＿、でんしゃ まで とまった。","ばかりか",["ばかりか","からして","ところで"],"Not only were the roads jammed, even the trains stopped."],["この やどは、りょうりは＿＿、ながめも すばらしい。","もとより",["もとより","かぎり","みならず"],"This inn has a wonderful view, not to mention the food."],["この りょかんは やすい＿＿、えきからも ちかい。","うえに",["うえに","うちに","わりに"],"This inn is cheap and close to the station too."],["ひっこし＿＿ しごと やらで、まいにち いそがしい。","やら",["やら","とか","なり"],"What with moving and work, I'm busy every day."],["でんしゃに しても バス＿＿、じかんが かかる。","に しても",["に しても","と いうか","と いった"],"Whether by train or bus, it takes time."],["きょうとや ならと＿＿ ふるい まちが すきだ。","いった",["いった","いうか","しても"],"I like old towns such as Kyoto and Nara."],["えきで ともだちに＿＿ あった。","ばったり",["ばったり","のろのろ","ぞろぞろ"],"I ran into a friend at the station."],["じゅうたいで、くるまが＿＿ しか すすまない。","のろのろ",["のろのろ","すいすい","ぶらぶら"],"Because of the jam, the cars can only crawl along."]]},
80:{v:`ふうけい|風景|scenery
だいち|大地|the earth, vast land
こうだい|広大|vast
たいりく|大陸|continent
はんとう|半島|peninsula
さんみゃく|山脈|mountain range
さんちょう|山頂|summit
かざん|火山|volcano
たに|谷|valley
しんりん|森林|forest
うみべ|海辺|seashore
きし|岸|shore, bank
すな|砂|sand
さばく|砂漠|desert
しばふ|芝生|lawn
さかい|境|border, boundary
ちゅうかん|中間|middle
ななめ|斜め|diagonal, slanting
とうめい|透明|transparent
てんこう|天候|weather
おんたい|温帯|temperate zone
しょか|初夏|early summer
しつど|湿度|humidity
うりょう|雨量|rainfall
こうすいりょう|降水量|amount of rainfall
にっこう|日光|sunlight
ひざし|日差し|sunshine
ひかげ|日陰|shade
のぼる|昇る|to rise (sun)
よあけ|夜明け|dawn
ゆうやけ|夕焼け|sunset glow
ひより|日和|fine weather
ゆうだち|夕立|summer evening shower
きり|霧|fog, mist
ふぶき|吹雪|snowstorm
ひえこむ|冷え込む|to get very cold
ひんやり||cool (to the touch)
ぽかぽか||pleasantly warm
いきもの|生き物|living thing
め|芽|bud, sprout
はえる|生える|to grow (hair, plants)
ふくらむ||to swell
さいばい|栽培|growing (crops)
さくもつ|作物|crops
ぎょぎょう|漁業|fishing industry
とびまわる|飛び回る|to fly around
なく|鳴く|to cry (animals), to sing (birds)
うなる||to growl, to groan
ころがる|転がる|to roll
またぐ||to step over, to straddle
さる|去る|to leave, to go away
こうどう|行動|action, behavior
ぬくもり|温もり|warmth
しとしと||(rain) gently and steadily
ざあざあ||(rain) pouring
ぽつぽつ||drop by drop; here and there
じめじめ||damp, humid
むしむし||hot and humid, muggy
からから||bone-dry
ちらほら||here and there
きらきら||sparkling
ずぶぬれ||soaked through
びしょびしょ||soaking wet
どろどろ||muddy, sludgy
おおう|覆う|to cover
おせん|汚染|pollution
さいがい|災害|disaster
せっきん|接近|approach
けいほう|警報|warning, alert
ぼうさい|防災|disaster prevention
まんいち|万一|just in case, if by chance
ひなん|避難|evacuation
きゅうじょ|救助|rescue
ふっきゅう|復旧|restoration (after damage)
いじ|維持|maintaining
じぞく|持続|lasting, continuing
あふれる||to overflow
もたらす||to bring about
およぼす|及ぼす|to have (an effect) on
ぐらぐら||wobbling; boiling hard
がたがた||rattling; shivering
ぶるぶる||trembling
そうおん|騒音|noise
ものおと|物音|a sound, a noise
こごえる|凍える|to freeze, to be numb with cold
しずまる|静まる|to calm down
かんそく|観測|observation, measurement
ふめい|不明|unknown, unclear
ぞくする|属する|to belong to
てんけいてき|典型的|typical
すいじゅん|水準|level, standard
たっする|達する|to reach
いたる|至る|to arrive at, to lead to
うわまわる|上回る|to exceed
かたむく|傾く|to lean, to tilt
ます|増す|to increase
きゅうぞう|急増|rapid increase
かそく|加速|acceleration
ていちゃく|定着|taking root, becoming established
ばくだい|莫大|enormous
いっそう||even more
いちだんと|一段と|even more, a notch further
めっきり||noticeably
いくぶん||somewhat
よき|予期|expectation
ちょくご|直後|right after
ひとまず||for now`,
g:[{p:"N＋に関して・に関する N",m:"\"About ~\", \"concerning ~\". A formal version of について.",ex:[["台風に関して、新しい情報が入りました。","たいふうに かんして、あたらしい じょうほうが はいりました。","New information has come in about the typhoon."],["環境に関する本を読んでいる。","かんきょうに かんする ほんを よんで いる。","I'm reading a book about the environment."]]},
{p:"N＋をめぐって・をめぐる N",m:"\"Over ~\", \"surrounding ~\". Used when people argue or have different views around one issue.",ex:[["新しい道路をめぐって、住民の意見が分かれた。","あたらしい どうろを めぐって、じゅうみんの いけんが わかれた。","Residents' opinions were split over the new road."],["その土地をめぐる問題は、まだ解決していない。","その とちを めぐる もんだいは、まだ かいけつ して いない。","The problem over that land is not solved yet."]]},
{p:"N＋にかけては",m:"\"When it comes to ~\", \"in ~ (no one beats them)\". Praises someone's skill in one area.",ex:[["料理にかけては、彼にかなう人はいない。","りょうりに かけては、かれに かなう ひとは いない。","When it comes to cooking, no one can match him."],["山にかけては、祖父がいちばんくわしい。","やまに かけては、そふが いちばん くわしい。","When it comes to mountains, my grandfather knows the most."]]},
{p:"N＋に対して・に対する N",m:"(1) \"Toward ~\", \"to ~\": the target of a feeling or action. (2) \"In contrast to ~\": compares two things.",ex:[["子どもに対して、やさしく話してください。","こどもに たいして、やさしく はなして ください。","Please speak gently to children."],["兄が活発なのに対して、弟はおとなしい。","あにが かっぱつなのに たいして、おとうとは おとなしい。","The older brother is lively, whereas the younger one is quiet."]]},
{p:"N＋にこたえて・にこたえる N",m:"\"In response to ~\". Doing something because of a request, hope or expectation.",ex:[["ファンの声にこたえて、歌手はもう一曲歌った。","ファンの こえに こたえて、かしゅは もう いっきょく うたった。","In response to the fans, the singer sang one more song."],["住民の希望にこたえて、公園ができた。","じゅうみんの きぼうに こたえて、こうえんが できた。","A park was built in response to the residents' wishes."]]},
{p:"N＋をもとに（して）",m:"\"Based on ~\", \"using ~ as material\". N is the source or starting point something is made from.",ex:[["この映画は、本当の話をもとにして作られた。","この えいがは、ほんとうの はなしを もとに して つくられた。","This film was made based on a true story."],["集めたデータをもとに、地図を作った。","あつめた データを もとに、ちずを つくった。","We made a map from the data we collected."]]},
{p:"N＋に基づいて・に基づく N",m:"\"In accordance with ~\", \"on the basis of ~\". N is a rule, fact or data that a judgment or action follows.",ex:[["法律に基づいて、正しく判断する。","ほうりつに もとづいて、ただしく はんだん する。","We judge correctly in accordance with the law."],["観測に基づく予報は、かなり正確だ。","かんそくに もとづく よほうは、かなり せいかくだ。","Forecasts based on observation are quite accurate."]]},
{p:"N＋に沿って・に沿う N",m:"(1) \"Along ~\" (a road or river). (2) \"In line with ~\": following a plan, wish or policy.",ex:[["川に沿って、桜の木が並んでいる。","かわに そって、さくらの きが ならんで いる。","Cherry trees line the river."],["計画に沿って、作業を進めてください。","けいかくに そって、さぎょうを すすめて ください。","Please go ahead with the work according to the plan."]]}],
st:{t:"ケンタの ふるさとと 台風",e:"Kenta's hometown and the typhoon",s:[["ケンタの故郷は、海に面した小さな半島の町だ。","ケンタの こきょうは、うみに めんした ちいさな はんとうの まちだ。","Kenta's hometown is a small town on a peninsula facing the sea."],["ある夏、大きな台風が町に接近した。","ある なつ、おおきな たいふうが まちに せっきん した。","One summer, a big typhoon approached the town."],["テレビでは、台風に関する警報が何度も流れた。","テレビでは、たいふうに かんする けいほうが なんども ながれた。","Warnings about the typhoon were broadcast again and again on TV."],["海が荒れて、雨がざあざあ降り続いた。","うみが あれて、あめが ざあざあ ふり つづいた。","The sea was rough and the rain kept pouring down."],["ケンタの祖父は、海にかけては町でいちばんくわしい。","ケンタの そふは、うみに かけては まちで いちばん くわしい。","When it comes to the sea, Kenta's grandfather knows more than anyone in town."],["祖父：波の様子からすると、今夜は危ない。早く避難しよう。","そふ：なみの ようすから すると、こんやは あぶない。はやく ひなん しよう。","Grandfather: From the look of the waves, tonight is dangerous. Let's evacuate early."],["町の人たちは、防災計画に沿って、高い所へ移動した。","まちの ひとたちは、ぼうさい けいかくに そって、たかい ところへ いどう した。","The townspeople moved to high ground following the disaster plan."],["幸い、けが人はなく、町は間もなく復旧した。","さいわい、けがにんは なく、まちは まもなく ふっきゅう した。","Fortunately, no one was hurt, and the town was soon back to normal."],["しかし、その後、海岸に高い壁を作るかどうかをめぐって、意見が分かれた。","しかし、そのご、かいがんに たかい かべを つくるか どうかを めぐって、いけんが わかれた。","But afterward, opinions were split over whether to build a high wall along the coast."],["壁を作りたい人が多いのに対して、漁業の人たちは反対した。","かべを つくりたい ひとが おおいのに たいして、ぎょぎょうの ひとたちは はんたい した。","While many wanted the wall, the people in fishing opposed it."],["町は、昔の雨量や波の観測データをもとに、話し合いを重ねた。","まちは、むかしの うりょうや なみの かんそく データを もとに、はなしあいを かさねた。","Using old rainfall and wave data, the town held meeting after meeting."],["そして、住民の声にこたえて、低くて海が見える壁を作ることにした。","そして、じゅうみんの こえに こたえて、ひくくて うみが みえる かべを つくる ことに した。","Then, in response to the residents, they decided to build a low wall you can see the sea over."],["ケンタ：科学に基づいて、みんなで決めたんだ。いい町だろう？","ケンタ：かがくに もとづいて、みんなで きめたんだ。いい まちだろう？","Kenta: We all decided it based on science. It's a good town, right?"]],q:[["Where is Kenta's hometown?","On a peninsula by the sea","In the mountains","In a big city"],["Who knows the sea best in town?","Kenta's grandfather","Kenta","The mayor"],["What were opinions split over?","Building a high wall on the coast","Moving the town","Closing the school"],["What did the town finally build?","A low wall you can see the sea over","Nothing at all","A very high wall"]]},
pq:[["たいふうに＿＿、あたらしい じょうほうが はいりました。","かんして",["かんして","かけては","こたえて"],"New information has come in about the typhoon."],["あたらしい どうろを＿＿、じゅうみんの いけんが わかれた。","めぐって",["めぐって","そって","たいして"],"Residents' opinions were split over the new road."],["りょうりに＿＿、かれに かなう ひとは いない。","かけては",["かけては","かんしては","めぐっては"],"When it comes to cooking, no one can match him."],["あにが かっぱつなのに＿＿、おとうとは おとなしい。","たいして",["たいして","そって","もとづいて"],"The older brother is lively, whereas the younger is quiet."],["ファンの こえに＿＿、かしゅは もう いっきょく うたった。","こたえて",["こたえて","めぐって","かけて"],"In response to the fans, the singer sang one more song."],["ほんとうの はなしを＿＿ して つくられた えいがだ。","もとに",["もとに","そって","たいして"],"It's a film based on a true story."],["ほうりつに＿＿、ただしく はんだん する。","もとづいて",["もとづいて","めぐって","かけて"],"We judge correctly in accordance with the law."],["かわに＿＿、さくらの きが ならんで いる。","そって",["そって","こたえて","かんして"],"Cherry trees line the river."],["つゆの じきは、まいにち＿＿ して いて きもちが わるい。","じめじめ",["じめじめ","ぽかぽか","きらきら"],"In the rainy season, it's damp every day and unpleasant."],["かさが なくて、＿＿に なって しまった。","ずぶぬれ",["ずぶぬれ","からから","ひんやり"],"I had no umbrella and got soaked."]]},
81:{v:`せんもんがっこう|専門学校|vocational school
ごがくがっこう|語学学校|language school
がくぶ|学部|faculty (university)
がっか|学科|department, subject
ぶんけい|文系|humanities
りけい|理系|sciences
キャンパス||campus
こうしゃ|校舎|school building
きょういん|教員|teaching staff
こうちょう|校長|principal
いいん|委員|committee member
こうぎ|講義|lecture
じゅこう|受講|taking a course
きゅうこう|休講|class cancellation
うけもつ|受け持つ|to be in charge of
がっかい|学会|academic society, conference
がくもん|学問|learning, academic study
きょうよう|教養|education, culture
きそ|基礎|foundation, basics
きほん|基本|basics
ぎじゅつ|技術|technique, technology
こころざす|志す|to aim to become
ねらう|狙う|to aim at
しんがく|進学|going on to higher school
がんしょ|願書|application form
すいせん|推薦|recommendation
じゅけん|受験|taking an entrance exam
ほんばん|本番|the real thing, the actual day
さいてん|採点|marking, grading
ごうかく|合格|passing
ふごうかく|不合格|failing (an exam)
らくだい|落第|failing, repeating a year
にゅうがく|入学|entering school
せんこう|専攻|major (subject)
かいし|開始|start
りゅうがく|留学|studying abroad
うけいれる|受け入れる|to accept, to take in
なじむ||to get used to, to fit in
ゆうしゅう|優秀|excellent
がくれき|学歴|educational background
しかく|資格|qualification
しゅうりょう|修了|completing (a course)
そつぎょう|卒業|graduation
しゅうりょう|終了|ending, finish
つうじょう|通常|usual, normal
ふさわしい||suitable
がくしゅう|学習|study, learning
おそわる|教わる|to be taught
きょうざい|教材|teaching materials
さんこうしょ|参考書|reference book
よしゅう|予習|preparing for class
ふくしゅう|復習|review
てがき|手書き|handwritten
きじゅつ|記述|written description
よみとる|読み取る|to read (meaning), to grasp
あんき|暗記|memorizing
りかい|理解|understanding
しゅうとく|習得|mastering, acquiring
じょうたつ|上達|improvement (in skill)
がくりょく|学力|academic ability
すらすら||smoothly, fluently
ぺらぺら||fluent (language); thin
くんれん|訓練|training, drills
じみち|地道|steady, down-to-earth
こんき|根気|patience, perseverance
こうりつてき|効率的|efficient
てつや|徹夜|staying up all night
かんじん|肝心|essential, crucial
おろそか||neglectful, careless
じゅうじつ|充実|fulfilling, full
けんきゅう|研究|research
にんしき|認識|awareness, recognition
ちょうさする|調査する|to investigate
かん|勘|intuition, hunch
かんがえこむ|考え込む|to be lost in thought
おもいつく|思いつく|to think of, to come up with
いと|意図|intention, aim
とりあげる|取り上げる|to take up; to take away
あげる|挙げる|to give (an example)
おうよう|応用|application
せんたく|選択|choice
パターン||pattern
あてはまる|当てはまる|to apply to, to fit
こんどう|混同|mixing up
てきかく|的確|accurate, to the point
せいげん|制限|restriction, limit
かぎる|限る|to limit
のぞく|除く|to exclude
かいしゅう|回収|collection
どうき|動機|motive
いし|意志|will
もくひょう|目標|goal
こころがまえ|心構え|mental readiness
ねつい|熱意|enthusiasm
おうせい|旺盛|vigorous, keen
ちょうせん|挑戦|challenge
ひっし|必死|desperate, all-out
けいぞく|継続|continuation
けいぞくする|継続する|to keep up
こころえる|心得る|to know well, to understand
じかく|自覚|self-awareness
きょうちょう|協調|cooperation
くむ|組む|to team up; to put together
こなす||to handle skillfully
のぞましい|望ましい|desirable
このましい|好ましい|favorable, likable
じつげん|実現|making real, realization
かんせい|完成|completion
たっせい|達成|achievement
はたす|果たす|to carry out, to fulfill
やりなおす|やり直す|to redo`,
g:[{p:"N＋のもとで・のもとに",m:"\"Under ~\": under someone's guidance or care, or under a condition or rule.",ex:[["有名な教授のもとで、研究をしている。","ゆうめいな きょうじゅの もとで、けんきゅうを して いる。","I'm doing research under a famous professor."],["自由な雰囲気のもとで、子どもたちは育った。","じゆうな ふんいきの もとで、こどもたちは そだった。","The children grew up in a free atmosphere."]]},
{p:"N＋向けだ・向けの N・向けに",m:"\"For ~\", \"aimed at ~\". Made or meant for a certain group.",ex:[["これは留学生向けの教科書です。","これは りゅうがくせい むけの きょうかしょです。","This is a textbook for international students."],["子ども向けに、やさしい言葉で書いた。","こども むけに、やさしい ことばで かいた。","I wrote it in simple words for children."]]},
{p:"N／普通形＋とは",m:"(1) \"~ means\", \"what is ~\": gives a definition. (2) Surprise: \"to think that ~\" (often ～とは思わなかった).",ex:[["「専攻」とは、大学で中心に学ぶ分野のことだ。","「せんこう」とは、だいがくで ちゅうしんに まなぶ ぶんやの ことだ。","A \"major\" is the main field you study at university."],["あの人が教授になるとは、思わなかった。","あの ひとが きょうじゅに なるとは、おもわなかった。","I never thought that person would become a professor."]]},
{p:"N＋といえば・というと",m:"\"Speaking of ~\", \"when you say ~\". Picks up a topic and says what first comes to mind.",ex:[["日本の夏といえば、花火だ。","にほんの なつと いえば、はなびだ。","Speaking of summer in Japan, fireworks come to mind."],["京都というと、古いお寺を思い出す。","きょうとと いうと、ふるい おてらを おもいだす。","When I think of Kyoto, I remember the old temples."]]},
{p:"N（のこと）＋となると",m:"\"When it comes to ~\", \"once it's about ~\". The person changes or the situation becomes different on that topic.",ex:[["父は、野球のこととなると、急に元気になる。","ちちは、やきゅうの こととなると、きゅうに げんきに なる。","When it comes to baseball, my father suddenly perks up."],["留学となると、準備がたくさん必要だ。","りゅうがくと なると、じゅんびが たくさん ひつようだ。","Once it's about studying abroad, a lot of preparation is needed."]]},
{p:"N＋といったら",m:"\"Talk about ~!\", \"when it comes to ~ (it's so ~)\". Stresses a strong feeling about something: surprise, praise, or complaint.",ex:[["合格した時のうれしさといったら、言葉にできない。","ごうかく した ときの うれしさと いったら、ことばに できない。","The joy when I passed was beyond words."],["今朝の寒さといったら、手が凍えるほどだった。","けさの さむさと いったら、てが こごえる ほどだった。","Talk about cold this morning! My hands went numb."]]}],
st:{t:"ミナミの ゆめ",e:"Minami's dream",s:[["ミナミは、大学院に進学して、植物の研究をしたいと思っている。","ミナミは、だいがくいんに しんがく して、しょくぶつの けんきゅうを したいと おもって いる。","Minami wants to go on to graduate school and do research on plants."],["ミナミ：森先生のもとで、もっと学びたいんです。","ミナミ：もりせんせいの もとで、もっと まなびたいんです。","Minami: I want to learn more under Professor Mori."],["ハル：「院試」とは、何？","ハル：「いんし」とは、なに？","Haru: What does \"insi\" mean?"],["ミナミ：大学院の入学試験のことですよ。","ミナミ：だいがくいんの にゅうがく しけんの ことですよ。","Minami: It means the graduate school entrance exam."],["ミナミは、仕事のあと、社会人向けの講義を受講し始めた。","ミナミは、しごとの あと、しゃかいじん むけの こうぎを じゅこう しはじめた。","After work, Minami started taking lectures for working adults."],["ふだんはおとなしいミナミだが、植物のこととなると、目がきらきらする。","ふだんは おとなしい ミナミだが、しょくぶつの こととなると、めが きらきら する。","Minami is usually quiet, but when it comes to plants, her eyes sparkle."],["毎日、地道に復習を続け、徹夜もせず、効率的に勉強した。","まいにち、じみちに ふくしゅうを つづけ、てつやも せず、こうりつてきに べんきょう した。","Every day, she kept reviewing steadily and studied efficiently, without all-nighters."],["本番の日、試験の問題はすらすら解けた。","ほんばんの ひ、しけんの もんだいは すらすら とけた。","On the actual day, she solved the exam questions smoothly."],["一か月後、ミナミは合格した。","いっかげつご、ミナミは ごうかく した。","A month later, Minami passed."],["ミナミ：あの時のうれしさといったら、言葉にできません。","ミナミ：あの ときの うれしさと いったら、ことばに できません。","Minami: The joy at that moment was beyond words."],["店長：ミナミさんといえば、前はとても静かだったのに。","てんちょう：ミナミさんと いえば、まえは とても しずかだったのに。","Manager: Speaking of Minami, she used to be so quiet."],["店長：あの人がこんなに強い意志を持っているとは、思わなかったよ。","てんちょう：あの ひとが こんなに つよい いしを もって いるとは、おもわなかったよ。","Manager: I never thought she had such a strong will."]],q:[["What does Minami want to research?","Plants","History","Languages"],["Under whom does Minami want to study?","Professor Mori","The shop manager","Yamada"],["What lectures did Minami start taking?","Lectures for working adults","Online games","Cooking classes"],["What happened a month after the exam?","Minami passed","Minami failed","Minami gave up"]]},
pq:[["ゆうめいな きょうじゅの＿＿、けんきゅうを して いる。","もとで",["もとで","むけで","とは"],"I'm doing research under a famous professor."],["これは りゅうがくせい＿＿の きょうかしょです。","むけ",["むけ","むき","もと"],"This is a textbook for international students."],["あの ひとが きょうじゅに なる＿＿、おもわなかった。","とは",["とは","と いえば","と なると"],"I never thought that person would become a professor."],["にほんの なつと＿＿、はなびだ。","いえば",["いえば","いったら","なると"],"Speaking of summer in Japan, it's fireworks."],["ちちは、やきゅうの こと＿＿、きゅうに げんきに なる。","と なると",["と なると","と いうと","と いえども"],"When it comes to baseball, my father suddenly perks up."],["ごうかく した ときの うれしさと＿＿、ことばに できない。","いったら",["いったら","なると","すれば"],"The joy when I passed was beyond words."],["かれは にほんごが＿＿ はなせる。","ぺらぺら",["ぺらぺら","ぶらぶら","ぽかぽか"],"He speaks Japanese fluently."],["もんだいが＿＿ とけて、すぐ おわった。","すらすら",["すらすら","のろのろ","がたがた"],"I solved the questions smoothly and finished quickly."],["きそを＿＿に すると、あとで こまる。","おろそか",["おろそか","てきかく","めいかく"],"If you neglect the basics, you'll struggle later."],["その ことばは にて いて、＿＿。","まぎらわしい",["まぎらわしい","のぞましい","このましい"],"Those words look alike and are confusing."]]},
82:{v:`きゅうじん|求人|job opening
おうぼ|応募|application
エントリー||applying (for a job)
しぼう|志望|wish, first choice
きしゃ|貴社|your company (polite)
ふもん|不問|not required, regardless of
めんせつ|面接|interview
さいよう|採用|hiring; adopting
ないてい|内定|informal job offer
じたい|辞退|declining (an offer)
にゅうしゃ|入社|joining a company
しゅうしょく|就職|getting a job
つく|就く|to take up (a job)
こよう|雇用|employment
しつぎょう|失業|unemployment
てんしょく|転職|changing jobs
きゅうしょく|休職|leave of absence
たいしょく|退職|leaving a job, retirement
かいこ|解雇|dismissal
しゅっせ|出世|getting ahead in life
しょうしん|昇進|promotion
ふにん|赴任|moving to a new post
あらた|新た|new
みんかん|民間|private (sector)
オフィス||office
だいきぎょう|大企業|large company
ししゃ|支社|branch office
ぶもん|部門|department, section
けいえい|経営|management
じんじ|人事|personnel, HR
ひとで|人手|workers, hands
じゅうぎょういん|従業員|employee
しんにゅうしゃいん|新入社員|new employee
はけんしゃいん|派遣社員|agency temp worker
しょくいん|職員|staff member
しょくば|職場|workplace
ちい|地位|position, status
めうえ|目上|one's senior
じゅうやく|重役|executive
だいひょう|代表|representative
オーナー||owner
どうき|同期|same-year colleague
だいく|大工|carpenter
ガードマン||security guard
きんむ|勤務|work, duty
しゅっきん|出勤|going to work
つうきん|通勤|commuting
けっきん|欠勤|absence from work
ゆうきゅうきゅうか|有給休暇|paid leave
ざんぎょう|残業|overtime
じむ|事務|office work
ぎょうむ|業務|business, duties
しょくむ|職務|duties
たんとう|担当|being in charge
やくめ|役目|role, duty
ぎりぎり||just barely
しきゅう|至急|urgently
うちあわせ|打ち合わせ|planning meeting
アポイント||appointment
おうたい|応対|dealing with (people)
いらい|依頼|request
よびだす|呼び出す|to call out, to summon
しゅっちょう|出張|business trip
じきゅう|時給|hourly wage
てあて|手当|allowance
しょうよ|賞与|bonus
しゅうにゅう|収入|income
ビジネス||business
しじょう|市場|market
きょうきゅう|供給|supply
しょうひ|消費|consumption
さんぎょう|産業|industry
ろうどう|労働|labor
せいさん|生産|production
せいぞう|製造|manufacturing
こきゃく|顧客|customer
うれゆき|売れ行き|sales (how well something sells)
うりあげ|売り上げ|sales, revenue
ばいばい|売買|buying and selling
とりひき|取り引き|business dealings
コスト||cost
しほん|資本|capital
とうし|投資|investment
かぶしき|株式|stock, shares
リスク||risk
しゃっきん|借金|debt
ちょきん|貯金|savings
ぼうえき|貿易|trade
ゆしゅつ|輸出|export
ゆにゅう|輸入|import
じゅうし|重視|placing importance on
じゅうなん|柔軟|flexible
プロジェクト||project
かんじ|幹事|organizer
ていあん|提案|proposal
けんとう|検討|consideration
けっていする|決定する|to decide officially
はじめる|始める|to begin
かいしする|開始する|to start (officially)
すすめる|進める|to move forward
どんどん||quickly, one after another
いどう|移動|movement, moving
サポート||support
おしつける|押し付ける|to force on someone
ほりゅう|保留|putting on hold
さまたげる|妨げる|to hinder
しょりする|処理する|to handle, to process
しゅうりょうする|終了する|to end (officially)
やりがい||sense of reward
ぶなん|無難|safe, acceptable
せんれん|洗練|refinement
じょうとう|上等|first-class
みごと|見事|splendid`,
g:[{p:"普通形＋にもかかわらず",m:"\"Despite ~\", \"even though ~\". Formal. The result is different from what you would expect. Na-adj and N can take である.",ex:[["雨にもかかわらず、多くの人が面接に来た。","あめにも かかわらず、おおくの ひとが めんせつに きた。","Despite the rain, many people came to the interview."],["一生懸命練習したにもかかわらず、試合に負けた。","いっしょうけんめい れんしゅう したにも かかわらず、しあいに まけた。","Even though we practised hard, we lost the match."]]},
{p:"普通形＋ものの・とはいうものの",m:"\"Although ~\", \"it's true that ~, but\". Admits A, then says B didn't go as expected. とはいうものの often starts a new sentence.",ex:[["免許は取ったものの、まだ運転したことがない。","めんきょは とった ものの、まだ うんてん した ことが ない。","I got my licence, but I've never actually driven."],["春だ。とはいうものの、まだ寒い。","はるだ。とは いう ものの、まだ さむい。","It's spring. Even so, it's still cold."]]},
{p:"V(ます形)／い形／N＋ながら（も）",m:"\"Although ~\", \"while ~ (yet)\". Two facts that seem to clash. Often with fixed phrases: 残念ながら, 狭いながらも.",ex:[["狭いながらも、自分の家は落ち着く。","せまい ながらも、じぶんの いえは おちつく。","Though it's small, my own home is relaxing."],["悪いと知りながら、うそをついてしまった。","わるいと しり ながら、うそを ついて しまった。","I told a lie even though I knew it was wrong."]]},
{p:"V(ます形)＋つつ（も）",m:"\"While ~ (yet)\", \"even though ~\". Written style. Doing B while feeling or knowing A that goes against it.",ex:[["早く寝ようと思いつつ、毎晩遅くまで起きている。","はやく ねようと おもい つつ、まいばん おそくまで おきて いる。","Although I mean to go to bed early, I stay up late every night."],["体に悪いとわかりつつも、たばこがやめられない。","からだに わるいと わかり つつも、たばこが やめられない。","Even though I know it's bad for me, I can't quit smoking."]]},
{p:"普通形＋といっても",m:"\"Even though I say ~\", \"~, but only ~\". Corrects or lowers what the listener might expect from the first part.",ex:[["料理ができるといっても、簡単なものだけです。","りょうりが できると いっても、かんたんな もの だけです。","I can cook, but only simple things."],["社長といっても、社員は三人だけだ。","しゃちょうと いっても、しゃいんは さんにん だけだ。","I'm the company president, but there are only three employees."]]},
{p:"普通形＋からといって",m:"\"Just because ~ (doesn't mean)\". Followed by a negative: とは限らない, わけではない, ～てはいけない.",ex:[["給料が高いからといって、いい会社だとは限らない。","きゅうりょうが たかいから と いって、いい かいしゃだとは かぎらない。","Just because the salary is high doesn't mean it's a good company."],["忙しいからといって、食事をぬいてはいけない。","いそがしいから と いって、しょくじを ぬいては いけない。","Being busy is no reason to skip meals."]]}],
st:{t:"ケンタの てんしょく",e:"Kenta changes jobs",s:[["ケンタは、大企業で働いているものの、仕事にやりがいを感じていなかった。","ケンタは、だいきぎょうで はたらいて いる ものの、しごとに やりがいを かんじて いなかった。","Kenta worked at a big company, but he didn't find his work rewarding."],["給料が高いからといって、毎日が楽しいとは限らない。","きゅうりょうが たかいから と いって、まいにちが たのしいとは かぎらない。","Just because the pay is good doesn't mean every day is fun."],["ケンタ：転職したいと思いつつ、なかなか決められなくてね。","ケンタ：てんしょく したいと おもい つつ、なかなか きめられなくて ね。","Kenta: I've been wanting to change jobs, but I just can't decide."],["ある日、ケンタは小さなゲーム会社の求人を見つけた。","ある ひ、ケンタは ちいさな ゲーム がいしゃの きゅうじんを みつけた。","One day, Kenta found a job opening at a small game company."],["経験は不問と書いてあった。","けいけんは ふもんと かいて あった。","It said no experience was required."],["ケンタは、不安ながらも、履歴書を書いて応募した。","ケンタは、ふあん ながらも、りれきしょを かいて おうぼ した。","Though anxious, Kenta wrote his résumé and applied."],["面接の日は大雨だったにもかかわらず、社長が自分で玄関に迎えに来てくれた。","めんせつの ひは おおあめだったにも かかわらず、しゃちょうが じぶんで げんかんに むかえに きて くれた。","Despite heavy rain on the interview day, the president came to the entrance to meet him personally."],["社長：社長といっても、社員はまだ十人だけですよ。","しゃちょう：しゃちょうと いっても、しゃいんは まだ じゅうにん だけですよ。","President: I'm the president, but there are only ten employees so far."],["一週間後、ケンタは内定をもらった。","いっしゅうかんご、ケンタは ないていを もらった。","A week later, Kenta got a job offer."],["収入は少し下がる。とはいうものの、ケンタの顔は明るかった。","しゅうにゅうは すこし さがる。とは いう ものの、ケンタの かおは あかるかった。","His income would go down a little. Even so, Kenta's face was bright."],["上司に退職を伝えると、上司は残念ながらもケンタを応援してくれた。","じょうしに たいしょくを つたえると、じょうしは ざんねん ながらも ケンタを おうえん して くれた。","When he told his boss he was leaving, the boss, though disappointed, supported him."],["ハル：新しい職場、どう？","ハル：あたらしい しょくば、どう？","Haru: How's the new workplace?"],["ケンタ：忙しいけど、毎日がこんなに楽しいとは思わなかったよ。","ケンタ：いそがしいけど、まいにちが こんなに たのしいとは おもわなかったよ。","Kenta: It's busy, but I never thought every day could be this much fun."]],q:[["Why did Kenta want to change jobs?","He didn't find his work rewarding","His salary was too low","His office was too far"],["What kind of company did Kenta apply to?","A small game company","A big bank","A school"],["What was unusual on the interview day?","The president met him at the entrance","The interview was online","He was late"],["How does Kenta feel at the new job?","Busy but very happy","Bored","He wants to quit"]]},
pq:[["あめにも＿＿、おおくの ひとが めんせつに きた。","かかわらず",["かかわらず","かぎらず","かかわって"],"Despite the rain, many people came to the interview."],["めんきょは とった＿＿、まだ うんてん した ことが ない。","ものの",["ものの","ものか","もので"],"I got my licence, but I've never driven."],["せまい＿＿、じぶんの いえは おちつく。","ながらも",["ながらも","からには","うえに"],"Though it's small, my own home is relaxing."],["はやく ねようと おもい＿＿、まいばん おそくまで おきて いる。","つつ",["つつ","ながら して","つつある"],"Although I mean to sleep early, I stay up late every night."],["りょうりが できると＿＿、かんたんな もの だけです。","いっても",["いっても","いえば","いうと"],"I can cook, but only simple things."],["きゅうりょうが たかいから＿＿、いい かいしゃだとは かぎらない。","と いって",["と いって","と いっても","に しては"],"Just because the salary is high doesn't mean it's a good company."],["しめきり＿＿に しごとが おわった。","ぎりぎり",["ぎりぎり","どんどん","すらすら"],"The work was finished just before the deadline."],["いい アイデアは、＿＿ ていあん して ください。","どんどん",["どんどん","ぎりぎり","のろのろ"],"Please suggest good ideas one after another."],["らいしゅう、おおさかへ＿＿に いく。","しゅっちょう",["しゅっちょう","しゅっきん","けっきん"],"Next week I'm going to Osaka on a business trip."],["あの せんしゅの プレーは＿＿だった。","みごと",["みごと","ぶなん","あんい"],"That player's performance was splendid."]]},
83:{v:`メディア||media
マスコミ||mass media
ほうどうきかん|報道機関|news organization
しんぶんしゃ|新聞社|newspaper company
しゅっぱんしゃ|出版社|publisher
きしゃ|記者|reporter
しゅざい|取材|gathering news, interviewing
じょうほうげん|情報源|source of information
しゅってん|出典|source (of a quote)
ほうどう|報道|news coverage
しゃせつ|社説|editorial
ひょうろん|評論|commentary, critique
ひひょう|批評|criticism, review
よろん|世論|public opinion
うわさ|噂|rumor
ごほう|誤報|false report
そくほう|速報|news flash
ちゅうけい|中継|live relay
なまほうそう|生放送|live broadcast
さいほうそう|再放送|rerun
どくしゃ|読者|reader
しちょうしゃ|視聴者|viewer
かんきゃく|観客|audience, spectators
げんご|言語|language
もじ|文字|letter, character
ごく|語句|words and phrases
ようご|用語|term, terminology
こしょう|呼称|name, form of address
ぶんたい|文体|writing style
だんらく|段落|paragraph
かしょ|箇所|place, part
ぶんしょ|文書|document
しょめん|書面|in writing, written document
ようし|用紙|form (paper)
いんよう|引用|quotation
しょめい|署名|signature
われわれ|我々|we
ろんじる|論じる|to discuss, to argue
ようし|要旨|summary
ほんやく|翻訳|translation
つうやく|通訳|interpreting, interpreter
じまく|字幕|subtitles
つうち|通知|notice
れんらく|連絡|contact
ほうこく|報告|report
はつげん|発言|remark, statement
えんぜつ|演説|speech
けんかい|見解|view, opinion
みかた|見方|way of looking
コメント||comment
おうとう|応答|response
でんたつする|伝達する|to communicate
せんでん|宣伝|promotion, publicity
アピール||appeal, promoting oneself
チラシ||flyer
くちコミ|口コミ|word of mouth, reviews
けいさい|掲載|publishing (in print)
しゅっぱん|出版|publishing
はいふ|配布|handing out
とうろく|登録|registration
そうしん|送信|sending (data)
じゅしん|受信|receiving (mail, signals)
へんしん|返信|reply
てんそう|転送|forwarding
てんぷ|添付|attachment
きょうゆう|共有|sharing
しゅうしゅう|収集|collecting
しゅうしゅうする|収集する|to collect
たんまつ|端末|terminal, device
ほんたい|本体|main unit
ネットワーク||network
でんぱ|電波|radio waves, signal
せつぞく|接続|connection
きどう|起動|start-up
アカウント||account
パスワード||password
ログイン||login
キーボード||keyboard
ディスプレイ||display
カーソル||cursor
ダウンロード||download
にゅうりょく|入力|input
せってい|設定|setting
こうしん|更新|update
ほぞん|保存|saving
さくじょ|削除|deletion
おんせい|音声|audio
ろくおん|録音|audio recording
ろくが|録画|video recording
さつえい|撮影|filming, photographing
さくせい|作成|making, drawing up
へんしゅう|編集|editing
しゅうせい|修正|correction, revision
ていせい|訂正|correction
しゅうせいする|修正する|to revise
しょり|処理|processing
えつらん|閲覧|viewing, reading
ひょうか|評価|evaluation
いんさつ|印刷|printing
がぞう|画像|image
かきこむ|書き込む|to write in
かきとる|書き取る|to write down (what you hear)
はりつける|貼り付ける|to paste
かせん|下線|underline
きょうちょう|強調|emphasis
フォント||font
よはく|余白|margin
かいぎょう|改行|new line
くぎる|区切る|to divide, to separate
かくだい|拡大|enlargement
しょうりゃく|省略|omission
はぶく|省く|to omit
りゃくす|略す|to abbreviate
らくがき|落書き|graffiti, doodle
しょうきょ|消去|erasing
ろんりてき|論理的|logical`,
g:[{p:"普通形＋としたら・とすれば・とすると／となったら・となれば・となると",m:"\"If ~\", \"supposing ~\". としたら／とすれば／とすると imagine a case. となったら／となれば／となると mean \"if it comes to ~\", when a situation actually becomes real.",ex:[["もし宝くじが当たったとしたら、何に使いますか。","もし たからくじが あたったと したら、なにに つかいますか。","If you won the lottery, what would you spend it on?"],["引っ越すとなると、いろいろな手続きが必要だ。","ひっこすと なると、いろいろな てつづきが ひつようだ。","If it comes to moving, many procedures are needed."]]},
{p:"V(可能形)＋ものなら",m:"\"If (by some chance) I could ~\". For something that is hard or nearly impossible. The second half is often a wish: ～たい, ～てみろ.",ex:[["できるものなら、子どものころに戻りたい。","できる ものなら、こどもの ころに もどりたい。","If I could, I'd like to go back to my childhood."],["行けるものなら、今すぐ行きたい。","いける ものなら、いま すぐ いきたい。","If I could go, I'd go right now."]]},
{p:"V(意向形)＋ものなら",m:"\"If you so much as ~ (something bad will happen)\". Warns about a serious result of a small action.",ex:[["父の前でそんなことを言おうものなら、ひどくしかられる。","ちちの まえで そんな ことを いおう ものなら、ひどく しかられる。","If you so much as said that in front of my father, you'd get a real scolding."],["一日でも休もうものなら、仕事がたまってしまう。","いちにち でも やすもう ものなら、しごとが たまって しまう。","If I take even one day off, the work piles up."]]},
{p:"V(ない形)／い形くない／N でない＋ことには",m:"\"Unless ~\", \"without ~ (you can't)\". Followed by a negative: if A doesn't happen, B won't either.",ex:[["実際に使ってみないことには、良いかどうかわからない。","じっさいに つかって みない ことには、いいか どうか わからない。","Unless you actually try it, you can't tell whether it's good."],["お金がないことには、何もできない。","おかねが ない ことには、なにも できない。","Without money, you can't do anything."]]},
{p:"N＋を抜きにしては・抜きに（して）",m:"\"Without ~\", \"leaving out ~\". をぬきにしては + negative: it's impossible without N. 抜きで／抜きにして: do without N.",ex:[["彼の協力を抜きにしては、この仕事は成功しなかった。","かれの きょうりょくを ぬきに しては、この しごとは せいこう しなかった。","Without his help, this job would not have succeeded."],["冗談は抜きにして、本当の話をしよう。","じょうだんは ぬきに して、ほんとうの はなしを しよう。","Joking aside, let's talk seriously."]]},
{p:"普通形＋としても・にしても・にしろ・にせよ",m:"\"Even if ~\", \"even supposing ~\". Whatever the case, the second part stays the same. にしろ／にせよ are more formal.",ex:[["今から急いだとしても、もう間に合わない。","いまから いそいだと しても、もう まにあわない。","Even if we hurry now, we won't make it."],["忙しいにしても、返信ぐらいはしてほしい。","いそがしいに しても、へんしん ぐらいは して ほしい。","Even if you're busy, I'd like you to at least reply."]]}],
st:{t:"店が 雑誌に のった",e:"The shop in the magazine",s:[["ある日、雑誌の記者が、店長の店に取材に来た。","ある ひ、ざっしの きしゃが、てんちょうの みせに しゅざいに きた。","One day, a magazine reporter came to the manager's shop for an interview."],["記者：この店のパンを抜きにしては、この町は語れませんね。","きしゃ：この みせの パンを ぬきに しては、この まちは かたれません ね。","Reporter: You can't talk about this town without this shop's bread."],["写真の撮影も終わり、記事は翌月の雑誌に掲載された。","しゃしんの さつえいも おわり、きじは よくげつの ざっしに けいさい された。","The photo shoot was done, and the article was published in the next month's magazine."],["すると、口コミで話題になり、客がどっと増えた。","すると、くちコミで わだいに なり、きゃくが どっと ふえた。","Then it became a hot topic through word of mouth, and customers suddenly increased."],["ところが、ネットに「あの店はもうすぐ閉店する」という噂が流れた。","ところが、ネットに「あの みせは もうすぐ へいてん する」と いう うわさが ながれた。","But a rumor spread online that \"that shop is closing soon\"."],["ハル：本当だとしたら、大変ですよ！","ハル：ほんとうだと したら、たいへんですよ！","Haru: If it's true, that's terrible!"],["店長：閉店なんかしないよ。だれかの誤報だな。","てんちょう：へいてん なんか しないよ。だれかの ごほうだな。","Manager: I'm not closing or anything. Someone got it wrong."],["店長：でも、ちゃんと訂正しないことには、お客さんが不安になる。","てんちょう：でも、ちゃんと ていせい しない ことには、おきゃくさんが ふあんに なる。","Manager: But unless we correct it properly, customers will worry."],["ユキが店のアカウントで、正しい情報を発信した。","ユキが みせの アカウントで、ただしい じょうほうを はっしん した。","Yuki posted the correct information on the shop's account."],["ユキ：だれが書いたにせよ、早く気づいてよかったです。","ユキ：だれが かいたに せよ、はやく きづいて よかったです。","Yuki: Whoever wrote it, I'm glad we noticed early."],["店長：もし気づかなかったら、と思うと、こわいね。","てんちょう：もし きづかなかったら、と おもうと、こわい ね。","Manager: It's scary to think what would have happened if we hadn't noticed."],["店長：今、店を一日でも休もうものなら、また噂が広がりそうだ。","てんちょう：いま、みせを いちにち でも やすもう ものなら、また うわさが ひろがりそうだ。","Manager: If I close the shop even for a day now, the rumor might spread again."],["ハル：できるものなら、ぼくも記者になって、正しいことを伝えたいなあ。","ハル：できる ものなら、ぼくも きしゃに なって、ただしい ことを つたえたい なあ。","Haru: If I could, I'd like to be a reporter too and tell people the truth."]],q:[["Who came to the shop?","A magazine reporter","A TV star","A new employee"],["What rumor spread online?","That the shop was closing","That the bread was bad","That the manager was moving"],["How was the rumor corrected?","Yuki posted correct information on the shop's account","The manager went on TV","They ignored it"],["What does Haru wish he could do?","Become a reporter and tell the truth","Open his own shop","Quit his job"]]},
pq:[["もし たからくじが あたったと＿＿、なにに つかいますか。","したら",["したら","なると","いえば"],"If you won the lottery, what would you spend it on?"],["ひっこすと＿＿、いろいろな てつづきが ひつようだ。","なると",["なると","しても","いえば"],"If it comes to moving, many procedures are needed."],["できる＿＿、こどもの ころに もどりたい。","ものなら",["ものなら","ものの","もので"],"If I could, I'd like to go back to my childhood."],["ちちの まえで そんな ことを いおう＿＿、ひどく しかられる。","ものなら",["ものなら","ものか","ものの"],"If you said that in front of my father, you'd be scolded."],["じっさいに つかって みない＿＿、いいか どうか わからない。","ことには",["ことには","ことなく","ことだし"],"Unless you try it, you can't tell if it's good."],["かれの きょうりょくを＿＿ しては、この しごとは せいこう しなかった。","ぬきに",["ぬきに","もとに","はじめ"],"Without his help, this job would not have succeeded."],["いまから いそいだと＿＿、もう まにあわない。","しても",["しても","したら","すると"],"Even if we hurry now, we won't make it."],["メールに しゃしんを＿＿ して おくります。","てんぷ",["てんぷ","てんそう","へんしん"],"I'll attach the photo and send the email."],["その ニュースは＿＿で、ほんとうでは なかった。","ごほう",["ごほう","そくほう","ほうどう"],"That news was a false report and not true."],["ながい ことばは＿＿ して かいても いい。","りゃく",["りゃく","きょうちょう","かくだい"],"You can abbreviate long words when you write."]]},
84:{v:`こっか|国家|nation, state
せいふ|政府|government
こっかい|国会|the Diet (parliament)
ぎょうせい|行政|administration
じちたい|自治体|local government
とどうふけん|都道府県|prefectures of Japan
しちょうそん|市町村|cities, towns and villages
ちじ|知事|prefectural governor
こくみん|国民|citizens, the people
じゅうみん|住民|residents
みぶんしょうめいしょ|身分証明書|ID card
せだい|世代|generation
ねんれい|年齢|age
こうれいしゃ|高齢者|elderly person
じんるい|人類|humankind
せけん|世間|society, people in general
こっき|国旗|national flag
しせつ|施設|facility
こうい|行為|act, behavior
しはい|支配|rule, control
おさめる|治める|to govern
かかげる|掲げる|to hold up, to put forward
しほう|司法|the judiciary
さいばんしょ|裁判所|court of law
はんけつ|判決|judgment, ruling
けいばつ|刑罰|punishment
ちあん|治安|public safety
ぼうはん|防犯|crime prevention
とりしまり|取り締まり|enforcement, crackdown
かんし|監視|surveillance
はんざい|犯罪|crime
いはん|違反|violation
かしつ|過失|careless mistake
あやまる|誤る|to make a mistake
ひがいしゃ|被害者|victim
かがいしゃ|加害者|offender
ようぎしゃ|容疑者|suspect
そうさ|捜査|investigation
たいほ|逮捕|arrest
もくげき|目撃|witnessing
ゆくえ|行方|whereabouts
ぼうりょく|暴力|violence
あばれる|暴れる|to act violently
おどかす||to threaten, to scare
しんにゅう|進入|entering
ぼうし|防止|prevention
みのがす|見逃す|to miss; to overlook
みんしゅしゅぎ|民主主義|democracy
せいとう|政党|political party
ぎいん|議員|member of parliament
しゅしょう|首相|prime minister
だいじん|大臣|minister
せんきょ|選挙|election
せいさく|政策|policy
せいりつ|成立|establishment; passing (a law)
かいせい|改正|amendment
けんり|権利|right
じゆう|自由|freedom
こうへい|公平|fairness
しそう|思想|thought, ideology
しじ|支持|support
しょうにんする|承認する|to approve
さんせいする|賛成する|to agree
ひてい|否定|denial
ぎろん|議論|debate
たいりつ|対立|conflict, opposition
ひなん|非難|criticism, blame
ようきゅう|要求|demand
デモ||demonstration
がいこう|外交|diplomacy
いみん|移民|immigrant; immigration
いぶんか|異文化|different culture
ざいせい|財政|public finance
よさん|予算|budget
ぜいきん|税金|tax
きんゆう|金融|finance
インフレ||inflation
ふくし|福祉|welfare
ほけん|保険|insurance
ねんきん|年金|pension
しえん|支援|support, aid
えんじょ|援助|assistance
きふ|寄付|donation
ていきょう|提供|providing, offering
こうけん|貢献|contribution
じっし|実施|carrying out
きょうか|強化|strengthening
ふっこう|復興|reconstruction
さかえる|栄える|to prosper
きょかする|許可する|to permit
しょうぼうしゃ|消防車|fire engine
ばくはつ|爆発|explosion
けむり|煙|smoke
ロッカー||locker
たてる|建てる|to build
けんせつする|建設する|to construct
せいぞうする|製造する|to manufacture
リニューアル||renovation, renewal
はっせい|発生|occurrence, outbreak
あいつぐ|相次ぐ|to happen one after another
ぞくしゅつ|続出|appearing one after another
のびる|延びる|to be extended
ちぢまる|縮まる|to shrink
じじつ|事実|fact
かんれん|関連|relation, connection
はんえい|反映|reflection
かかわる|関わる|to be involved in
かくす|隠す|to hide
プライバシー||privacy
うったえる|訴える|to sue; to appeal
きょひ|拒否|refusal
りょうしょう|了承|consent
こたえる|応える|to respond to, to meet (hopes)
みまわる|見回る|to patrol
はねる||to splash; to jump
ちかよる|近寄る|to come near
ちかづける|近づける|to bring closer
おどろかす|驚かす|to surprise
きずく|築く|to build up
こうたい|交替|taking turns
きんもつ|禁物|something to avoid, taboo
ちゅうしする|中止する|to cancel`,
g:[{p:"N＋によって・による N",m:"Several uses: (1) cause: \"because of ~\". (2) means: \"by ~\". (3) the doer in a passive: \"by ~\". (4) \"depending on ~\": 人によって違う.",ex:[["台風によって、多くの家が被害を受けた。","たいふうに よって、おおくの いえが ひがいを うけた。","Many houses were damaged by the typhoon."],["考え方は、人によって違う。","かんがえかたは、ひとに よって ちがう。","Ways of thinking differ from person to person."]]},
{p:"普通形＋ものだから・もので・もの",m:"\"Because ~ (so I couldn't help it)\". Gives an excuse or a personal reason. もので is polite; もの (もん) is casual, often at the end.",ex:[["道が混んでいたものだから、遅れてしまいました。","みちが こんで いた もの だから、おくれて しまいました。","The road was crowded, so I ended up late."],["だって、知らなかったんだもの。","だって、しらなかったんだ もの。","Well, I didn't know!"]]},
{p:"普通形＋おかげだ・おかげで／せいだ・せいで",m:"おかげ: \"thanks to ~\" (a good result). せい: \"because of ~\", \"it's ~'s fault\" (a bad result).",ex:[["先生のおかげで、合格できました。","せんせいの おかげで、ごうかく できました。","Thanks to you, teacher, I was able to pass."],["寝不足のせいで、頭が痛い。","ねぶそくの せいで、あたまが いたい。","My head hurts because I didn't sleep enough."]]},
{p:"V／Aな＋あまり・あまりの N に",m:"\"So ~ that\", \"out of too much ~\". A strong feeling or state causes an unusual result.",ex:[["心配のあまり、夜も眠れなかった。","しんぱいの あまり、よるも ねむれなかった。","I was so worried that I couldn't sleep at night."],["あまりの暑さに、気分が悪くなった。","あまりの あつさに、きぶんが わるく なった。","It was so hot that I felt sick."]]},
{p:"N＋につき",m:"\"Due to ~\", \"because of ~\". Formal, used on notices and signs. Also \"per ~\": 一人につき.",ex:[["工事中につき、この道は通れません。","こうじちゅうに つき、この みちは とおれません。","This road is closed due to construction."],["参加費は、一人につき千円です。","さんかひは、ひとりに つき せんえんです。","The fee is 1,000 yen per person."]]},
{p:"普通形＋ことだし",m:"\"Since ~ (so let's)\". Gives one reason among others for a decision or suggestion. Casual.",ex:[["雨もやんだことだし、散歩に行こうか。","あめも やんだ ことだし、さんぽに いこうか。","The rain has stopped, so shall we go for a walk?"],["みんなそろったことだし、始めましょう。","みんな そろった ことだし、はじめましょう。","Everyone is here, so let's start."]]},
{p:"N＋のことだから",m:"\"Knowing ~\", \"since it's ~\". Judges what someone will do from what you know of their character.",ex:[["まじめな彼のことだから、約束は守るだろう。","まじめな かれの ことだから、やくそくは まもるだろう。","Knowing how serious he is, he'll keep his promise."],["あの子のことだから、また遅れてくるよ。","あの この ことだから、また おくれて くるよ。","Knowing that kid, they'll be late again."]]},
{p:"普通形＋だけに",m:"\"As might be expected from ~\", \"precisely because ~\". The result fits (or, with だけに～ない, contrasts sharply with) what you'd expect.",ex:[["プロの料理人だけに、味が違う。","プロの りょうりにん だけに、あじが ちがう。","As you'd expect from a professional cook, the taste is different."],["期待していただけに、がっかりした。","きたい して いた だけに、がっかり した。","Because I had high hopes, I was all the more disappointed."]]},
{p:"普通形＋ばかりに",m:"\"Just because ~ (something bad happened)\". One small cause led to a bad result, with regret.",ex:[["一言言ったばかりに、けんかになった。","ひとこと いった ばかりに、けんかに なった。","Just because I said one word, it turned into a fight."],["パスワードを忘れたばかりに、ログインできなかった。","パスワードを わすれた ばかりに、ログイン できなかった。","Just because I forgot my password, I couldn't log in."]]},
{p:"普通形＋からには・以上（は）・上は",m:"\"Now that ~\", \"since ~ (I must)\". Because of A, you should or must do B. 上は is formal.",ex:[["引き受けたからには、最後までやります。","ひきうけたから には、さいごまで やります。","Now that I've taken it on, I'll see it through to the end."],["約束した以上は、守らなければならない。","やくそく した いじょうは、まもらなければ ならない。","Since you promised, you have to keep it."]]}],
st:{t:"町の ぼうはん",e:"Keeping the town safe",s:[["最近、ハルの町で自転車がぬすまれる事件が相次いだ。","さいきん、ハルの まちで じてんしゃが ぬすまれる じけんが あいついだ。","Lately, there was one bicycle theft after another in Haru's town."],["被害にあった住民は、心配のあまり、夜も眠れないそうだ。","ひがいに あった じゅうみんは、しんぱいの あまり、よるも ねむれない そうだ。","The residents who were victims are so worried they can't sleep at night."],["そこで、町内会の山田さんが、防犯の見回りを呼びかけた。","そこで、ちょうないかいの やまださんが、ぼうはんの みまわりを よびかけた。","So Yamada from the neighbourhood association called for crime-prevention patrols."],["まじめな山田さんのことだから、計画もしっかりしていた。","まじめな やまださんの ことだから、けいかくも しっかり して いた。","Knowing how serious Yamada is, the plan was solid too."],["ハル：引き受けたからには、ぼくも毎週参加します。","ハル：ひきうけたから には、ぼくも まいしゅう さんか します。","Haru: Now that I've agreed, I'll take part every week too."],["住民たちは、二人ずつ交替で夜の町を見回った。","じゅうみんたちは、ふたり ずつ こうたいで よるの まちを みまわった。","The residents took turns patrolling the town at night in pairs."],["ある夜、ケンタが駅前で怪しい男を目撃した。","ある よる、ケンタが えきまえで あやしい おとこを もくげき した。","One night, Kenta saw a suspicious man in front of the station."],["ケンタがすぐ警察に連絡したおかげで、男は逮捕された。","ケンタが すぐ けいさつに れんらく した おかげで、おとこは たいほ された。","Thanks to Kenta contacting the police right away, the man was arrested."],["犯人：かぎがかかっていなかったものだから、つい…。","はんにん：かぎが かかって いなかった もの だから、つい…。","Culprit: The locks weren't on, so I just..."],["かぎをかけなかったばかりに、自転車をぬすまれた人も多かった。","かぎを かけなかった ばかりに、じてんしゃを ぬすまれた ひとも おおかった。","Many people had their bikes stolen just because they didn't lock them."],["町の掲示板には「防犯強化中につき、かぎを忘れずに」と書かれた。","まちの けいじばんには「ぼうはん きょうかちゅうに つき、かぎを わすれずに」と かかれた。","On the town noticeboard was written: \"Crime prevention in force, so don't forget to lock up.\""],["山田さん：事件も解決したことだし、みんなでお茶でも飲みましょう。","やまださん：じけんも かいけつ した ことだし、みんなで おちゃでも のみましょう。","Yamada: Now that the case is solved, let's all have some tea."],["みんなで努力しただけに、町の治安はぐっとよくなった。","みんなで どりょく した だけに、まちの ちあんは ぐっと よく なった。","Since everyone made the effort, the town's safety improved a lot."]],q:[["What kept happening in Haru's town?","Bicycle thefts","Fires","Traffic accidents"],["Who called for patrols?","Yamada","The police","Haru"],["Who saw the suspicious man?","Kenta","Yuki","Minami"],["Why were so many bikes stolen?","People didn't lock them","The station was dark","There were no police"]]},
pq:[["かんがえかたは、ひとに＿＿ ちがう。","よって",["よって","つき","ついて"],"Ways of thinking differ from person to person."],["みちが こんで いた＿＿、おくれて しまいました。","もの だから",["もの だから","ことだし","だけに"],"The road was crowded, so I was late."],["せんせいの＿＿、ごうかく できました。","おかげで",["おかげで","せいで","ばかりに"],"Thanks to you, teacher, I passed."],["しんぱいの＿＿、よるも ねむれなかった。","あまり",["あまり","おかげ","せい"],"I was so worried I couldn't sleep at night."],["こうじちゅうに＿＿、この みちは とおれません。","つき",["つき","よって","おいて"],"This road is closed due to construction."],["あめも やんだ＿＿、さんぽに いこうか。","ことだし",["ことだし","ことには","ことなく"],"The rain has stopped, so shall we go for a walk?"],["まじめな かれの＿＿、やくそくは まもるだろう。","ことだから",["ことだから","ものなら","ことには"],"Knowing how serious he is, he'll keep his promise."],["きたい して いた＿＿、がっかり した。","だけに",["だけに","ばかりか","わりに"],"Because I had high hopes, I was all the more disappointed."],["ひとこと いった＿＿、けんかに なった。","ばかりに",["ばかりに","からには","だけあって"],"Just because I said one word, it turned into a fight."],["ひきうけた＿＿、さいごまで やります。","から には",["から には","ばかりに","ものの"],"Now that I've taken it on, I'll see it through."]]},
85:{v:`りろん|理論|theory
かせつ|仮説|hypothesis
かんさつ|観察|observation
しょうめい|証明|proof; certificate
げんり|原理|principle
せいしつ|性質|nature, property
がいねん|概念|concept
ほんしつ|本質|essence
ようそ|要素|element
こうぞう|構造|structure
じょうたい|状態|state, condition
へんか|変化|change
かてい|過程|process
ほうほう|方法|method
かいはつ|開発|development
はつめい|発明|invention
かがく|化学|chemistry
ぶつり|物理|physics
ぶっしつ|物質|substance, matter
つぶ|粒|grain, drop
こたい|固体|solid
えきたい|液体|liquid
きたい|気体|gas
すいそ|水素|hydrogen
たんそ|炭素|carbon
エネルギー||energy
じゅうりょく|重力|gravity
でんし|電子|electron; electronic
でんりゅう|電流|electric current
でんあつ|電圧|voltage
でんりょく|電力|electric power
じしゃく|磁石|magnet
ひかり|光|light
あつりょく|圧力|pressure
のうど|濃度|concentration
みつど|密度|density
じゅうりょう|重量|weight
そうち|装置|device, equipment
そうさ|操作|operation
モニター||monitor
ボリューム||volume
とうけい|統計|statistics
すうち|数値|numerical value
そくてい|測定|measurement
たんい|単位|unit; credit
すうりょう|数量|quantity
ごうけい|合計|total
そうけい|総計|grand total
ばい|倍|times, -fold
みまん|未満|less than
ていど|程度|degree, extent
ほうこう|方向|direction
きょり|距離|distance
はば|幅|width
おくゆき|奥行き|depth
めんせき|面積|area
たいせき|体積|volume (of a solid)
そくど|速度|speed
かそくど|加速度|acceleration
きろく|記録|record
ぶんせき|分析|analysis
ひかく|比較|comparison
はんだん|判断|judgment
ぐたい|具体|concreteness
ちゅうしょう|抽象|abstraction
しゅかん|主観|subjectivity
きゃっかん|客観|objectivity
そうい|相違|difference
さ|差|gap, difference
いっち|一致|agreement, match
どうよう|同様|similar, the same
むじゅん|矛盾|contradiction
りょうりつ|両立|balancing two things
げんそく|原則|principle, general rule
けいしき|形式|form, format
じゅんじょ|順序|order, sequence
かんせつてき|間接的|indirect
きほんてきに|基本的に|basically
いっぱんに|一般に|generally
どうじに|同時に|at the same time
システム||system
こうせい|構成|composition, structure
ステップ||step
かくてい|確定|being settled, decided
たいおう|対応|dealing with; corresponding
かつよう|活用|making good use of
ようと|用途|use, purpose
アクセス||access
こうじょう|向上|improvement
ニーズ||needs
さんこう|参考|reference
ひっき|筆記|writing; written exam
コピー||copy
パック||pack, carton
けんちく|建築|architecture, construction
しゃりょう|車両|vehicle, railcar
ごうどう|合同|joint, combined
けん|件|matter, case
ねんだい|年代|era; age group
けんとう|見当|guess, estimate
もっとも||reasonable, understandable
けっこう|結構|quite; fine; no thank you
けっかてきに|結果的に|as a result`,
g:[{p:"V(ます形)＋がたい",m:"\"Hard to ~\", \"can hardly ~\". Used for feelings or judgments that are hard to accept or believe: 信じがたい, 理解しがたい.",ex:[["あんなに優しい人がうそをつくとは、信じがたい。","あんなに やさしい ひとが うそを つくとは、しんじがたい。","It's hard to believe such a kind person would lie."],["彼の行動は、理解しがたい。","かれの こうどうは、りかい しがたい。","His behavior is hard to understand."]]},
{p:"V(辞書形・ない形)＋わけにはいかない・わけにもいかない",m:"\"Can't (because of a social or moral reason)\". Vない＋わけにはいかない = \"have to\". わけにもいかない: \"can't do that either\".",ex:[["大事な会議だから、休むわけにはいかない。","だいじな かいぎだから、やすむ わけには いかない。","It's an important meeting, so I can't take the day off."],["先輩に誘われたら、行かないわけにはいかない。","せんぱいに さそわれたら、いかない わけには いかない。","If a senior invites me, I have to go."]]},
{p:"V(ます形)＋かねる",m:"\"Cannot ~\" (politely). Used in business to refuse softly. Note: かねない is different and means \"might ~\".",ex:[["その件については、お答えしかねます。","その けんに ついては、おこたえ しかねます。","I'm afraid I can't answer about that matter."],["急に言われても、決めかねる。","きゅうに いわれても、きめかねる。","Even if you ask suddenly, I can't decide."]]},
{p:"V(ます形)＋ようがない",m:"\"There's no way to ~\". There is no method, so it can't be done.",ex:[["連絡先がわからないので、連絡のしようがない。","れんらくさきが わからないので、れんらくの しようが ない。","I don't know their contact details, so there's no way to reach them."],["こんなに壊れていては、直しようがない。","こんなに こわれて いては、なおしようが ない。","It's so broken there's no way to fix it."]]},
{p:"V(辞書形)／N＋どころではない",m:"\"No time for ~\", \"far from being able to ~\". The situation is too serious or busy for that.",ex:[["試験の前で、遊ぶどころではない。","しけんの まえで、あそぶ どころでは ない。","It's right before the exam; I'm in no position to play."],["熱が高くて、仕事どころではなかった。","ねつが たかくて、しごと どころでは なかった。","My fever was so high that work was out of the question."]]},
{p:"V(ます形)＋得る（える・うる）／得ない（えない）",m:"\"Can ~\", \"it's possible that ~\" / \"can't possibly ~\". About possibility, not personal ability. あり得る, あり得ない are common.",ex:[["そんな事故は、だれにでも起こり得る。","そんな じこは、だれにでも おこりうる。","That kind of accident can happen to anyone."],["彼が犯人だなんて、あり得ない。","かれが はんにんだ なんて、ありえない。","It's impossible that he's the culprit."]]},
{p:"V(た形)＋ところ",m:"\"When I did ~, (I found that)\". The result of trying something, often unexpected.",ex:[["先生に相談したところ、いい方法を教えてくれた。","せんせいに そうだん した ところ、いい ほうほうを おしえて くれた。","When I talked to my teacher, they showed me a good method."],["店に電話したところ、もう閉まっていた。","みせに でんわ した ところ、もう しまって いた。","When I called the shop, it was already closed."]]},
{p:"V(た形)＋きり",m:"\"Since ~ (nothing has happened)\", \"only ~\". After one action, the expected next thing never came. Also これきり, 二人きり.",ex:[["彼とは、去年会ったきり、連絡していない。","かれとは、きょねん あった きり、れんらく して いない。","I haven't been in touch with him since I met him last year."],["朝、パンを一つ食べたきりだ。","あさ、パンを ひとつ たべた きりだ。","All I've eaten is one piece of bread this morning."]]},
{p:"V(た形)／N の＋あげく（に）",m:"\"After a lot of ~, in the end\". After a long, tiring process, a usually bad or disappointing result.",ex:[["さんざん迷ったあげく、何も買わなかった。","さんざん まよった あげく、なにも かわなかった。","After dithering for ages, I didn't buy anything."],["長い議論のあげく、計画は中止になった。","ながい ぎろんの あげく、けいかくは ちゅうしに なった。","After long debate, the plan was cancelled."]]},
{p:"V(た形)／N の＋末（に）",m:"\"After ~, finally\". After a long effort or thought, a result (good or bad). More neutral than あげく.",ex:[["何度も実験した末に、ついに成功した。","なんども じっけん した すえに、ついに せいこう した。","After experimenting many times, we finally succeeded."],["よく考えた末、留学することにした。","よく かんがえた すえ、りゅうがく する ことに した。","After thinking it over carefully, I decided to study abroad."]]},
{p:"V(辞書形)＋ところだった",m:"\"Almost ~\", \"nearly ~\". Something (usually bad) nearly happened but didn't.",ex:[["もう少しで、電車に乗り遅れるところだった。","もう すこしで、でんしゃに のりおくれる ところだった。","I almost missed the train."],["あぶない！車にひかれるところだった。","あぶない！くるまに ひかれる ところだった。","That was close! I nearly got hit by a car."]]},
{p:"V(ない形)＋ずじまいだ",m:"\"Ended up never ~\". Meant to do something, but the chance passed and it never happened, with regret. する → せずじまい.",ex:[["京都に行ったのに、金閣寺は見ずじまいだった。","きょうとに いったのに、きんかくじは みず じまいだった。","I went to Kyoto but never got to see Kinkakuji."],["彼に本当の気持ちを言わずじまいだった。","かれに ほんとうの きもちを いわず じまいだった。","I never told him how I really felt."]]}],
st:{t:"ミナミの じっけん",e:"Minami's experiment",s:[["大学院に入ったミナミは、植物と光の関係について実験をしている。","だいがくいんに はいった ミナミは、しょくぶつと ひかりの かんけいに ついて じっけんを して いる。","Now at graduate school, Minami is experimenting on the relationship between plants and light."],["ところが、何度測定しても、結果が仮説と矛盾していた。","ところが、なんど そくてい しても、けっかが かせつと むじゅん して いた。","But no matter how often she measured, the results contradicted her hypothesis."],["ミナミ：こんなデータ、信じがたいです。","ミナミ：こんな データ、しんじがたいです。","Minami: This data is hard to believe."],["忙しくて、ハルたちと遊ぶどころではなかった。","いそがしくて、ハルたちと あそぶ どころでは なかった。","She was so busy that hanging out with Haru and the others was out of the question."],["森先生に相談したところ、装置の温度に問題があるかもしれないと言われた。","もりせんせいに そうだん した ところ、そうちの おんどに もんだいが あるかも しれないと いわれた。","When she consulted Professor Mori, he said there might be a problem with the device's temperature."],["森先生：そういうことは、どんな実験でも起こり得るよ。","もりせんせい：そういう ことは、どんな じっけんでも おこりうるよ。","Professor Mori: That kind of thing can happen in any experiment."],["調べると、装置の温度が一度だけ高かった。これでは正しく測りようがない。","しらべると、そうちの おんどが いちど だけ たかかった。これでは ただしく はかりようが ない。","When she checked, the device's temperature was one degree too high. That way, there was no way to measure correctly."],["学会まで時間がない。でも、ここであきらめるわけにはいかない。","がっかいまで じかんが ない。でも、ここで あきらめる わけには いかない。","There was little time before the conference. But she couldn't give up now."],["何度もやり直した末に、ついにきれいなデータがとれた。","なんども やりなおした すえに、ついに きれいな データが とれた。","After redoing it many times, she finally got clean data."],["ミナミ：危なかった。学会に間に合わないところでした。","ミナミ：あぶなかった。がっかいに まにあわない ところでした。","Minami: That was close. I nearly didn't make it in time for the conference."],["発表のあと、ハルが聞いた。「春に約束した花見は？」","はっぴょうの あと、ハルが きいた。「はるに やくそく した はなみは？」","After the presentation, Haru asked, \"What about the cherry-blossom viewing we promised in spring?\""],["ミナミ：あ…今年は行かずじまいでしたね。来年こそ！","ミナミ：あ…ことしは いかず じまいでした ね。らいねん こそ！","Minami: Oh... we never got to go this year. Next year for sure!"]],q:[["What is Minami researching?","Plants and light","Water and soil","Animals"],["What was wrong with the experiment?","The device was one degree too hot","The plants died","The data was lost"],["What finally happened after many tries?","She got clean data","She gave up","She changed her topic"],["What did Minami never get to do this year?","Go cherry-blossom viewing","Go to the conference","Meet Professor Mori"]]},
pq:[["かれの こうどうは、りかい し＿＿。","がたい",["がたい","かねない","ようがない"],"His behavior is hard to understand."],["だいじな かいぎだから、やすむ＿＿。","わけには いかない",["わけには いかない","どころでは ない","しか ない"],"It's an important meeting, so I can't take the day off."],["その けんに ついては、おこたえ し＿＿。","かねます",["かねます","がたいです","えます"],"I'm afraid I can't answer about that matter."],["れんらくさきが わからないので、れんらくの し＿＿。","ようが ない",["ようが ない","かねない","ずじまいだ"],"I don't know their contact details, so there's no way to reach them."],["しけんの まえで、あそぶ＿＿。","どころでは ない",["どころでは ない","わけが ない","しか ない"],"It's right before the exam; playing is out of the question."],["そんな じこは、だれにでも おこり＿＿。","うる",["うる","がたい","かねる"],"That kind of accident can happen to anyone."],["かれとは、きょねん あった＿＿、れんらく して いない。","きり",["きり","すえ","あげく"],"I haven't contacted him since meeting him last year."],["さんざん まよった＿＿、なにも かわなかった。","あげく",["あげく","ところ","きり"],"After dithering for ages, I bought nothing."],["もう すこしで、でんしゃに のりおくれる＿＿。","ところだった",["ところだった","ばかりだった","ずじまいだった"],"I almost missed the train."],["きょうとに いったのに、きんかくじは みず＿＿。","じまいだった",["じまいだった","ところだった","きりだった"],"I went to Kyoto but never got to see Kinkakuji."]]},
86:{v:`あたる|当たる|to take charge of; to correspond to; to come true
あてる|当てる|to aim at; to focus on; to allocate
あう|合う|to match; to get along; to do together
あわせる|合わせる|to adjust to; to fit together
かかる|掛かる|to start (an engine); to take (time, money)
かける|掛ける|to cause (trouble); to spend (effort); to call
あがる|上がる|to produce results; to rise in level
あげる|上げる|to achieve results; to raise a level
さがる|下がる|to decline in level or rating
さげる|下げる|to lower a level; to bow (to apologize or ask)
まわる|回る|to come around (one's turn); to go around
まわす|回す|to pass on; to run (operate); to rotate
のる|乗る|to give advice (相談に乗る); to go with the momentum
のせる|乗せる|to get (something) on track; to put on
あく|開く|to open (a curtain or event); to begin a new phase
あける|開ける|to clear a way; to leave a space
きまる|決まる|to be settled (resolve)
きめる|決める|to make up one's mind; to settle firmly
とどく|届く|to reach (within sight or care)
とどける|届ける|to deliver to the right person or place
つづく|続く|to follow; to go on without a break
つづける|続ける|to keep doing without a break
かわる|変わる|to change completely into another state
かえる|変える|to change one's viewpoint or method
うつる|移る|to move on to an action or stage
うつす|移す|to put (a plan) into action
ながれる|流れる|to spread; to drift with the current
ながす|流す|to spread (news); to let (what you hear) slide
かたまる|固まる|to be settled; to become firm
かためる|固める|to consolidate; to firm up
くずれる|崩れる|to become unstable; to collapse
くずす|崩す|to disrupt; to break (a balance)
おちる|落ちる|to decline (reputation or quality)
おとす|落とす|to lower one's voice; to bring down a level
まがる|曲がる|to turn; to bend
まげる|曲げる|to distort; to twist
のびる|伸びる|to grow; to develop
のばす|伸ばす|to develop; to improve one's abilities
ちぢむ|縮む|to narrow (a gap)
ちぢめる|縮める|to shorten (a distance or lifespan)
ひろがる|広がる|to expand (possibilities or scope)
ひろげる|広げる|to broaden (horizons or connections)
たかまる|高まる|to rise (interest or expectations)
たかめる|高める|to raise (awareness or quality)
ふかまる|深まる|to deepen (understanding or a relationship)
ふかめる|深める|to deepen (a relationship or understanding)
つよまる|強まる|to intensify
つよめる|強める|to step up (vigilance or control)
よわまる|弱まる|to weaken
よわめる|弱める|to reduce (an effect or intensity)
かさなる|重なる|to overlap; to happen at the same time
かさねる|重ねる|to build up through repetition
はなれる|離れる|to leave (a position or field)
はなす|離す|to take one's eyes off; to separate from
はずれる|外れる|to fall short of expectations; to deviate
はずす|外す|to step away briefly; to remove
やぶれる|破れる|(a dream or plan) to be shattered
やぶる|破る|to break (a rule or promise)
わたる|渡る|to extend over a range
わたす|渡す|to hand directly to the right person
たつ|立つ|to get angry (腹が立つ); to be useful (役に立つ)
でる|出る|to come out (a result or conclusion)
いれる|入れる|to put effort into; to include
つく|付く|to be acquired (a skill); to come with
とおる|通る|to make sense; to be consistent
すすむ|進む|to progress; to proceed
おく|置く|to place (emphasis or value) on
とる|取る|to take (responsibility); to take in
きる|切る|to set (a limit); to cut off
ぬく|抜く|to persevere to the end (〜抜く)
ひく|引く|to attract; to look up; to withdraw
はる|張る|to insist stubbornly; to keep up appearances
こむ|込む|to sink deep into (a state)
なおす|直す|to review and redo (〜直す)
おさめる|収める|to achieve; to settle
もつ|持つ|to be valid; to have legal force
とじる|閉じる|to bring (an event or period) to a close
すぎる|過ぎる|to go beyond reasonable limits
すごす|過ごす|to spend time in a particular way
うける|受ける|to be affected; to suffer damage
あたえる|与える|to have (an influence); to make (an impression)
もとめる|求める|to demand; to ask for (an explanation)
あらわす|表す|to show (through attitude or signs)
およぶ|及ぶ|to spread to; to extend to
うつ|打つ|to take (measures) (手を打つ)
おす|押す|to give a boost; to push someone toward a decision
かかえる|抱える|to have (a problem) on one's hands
おさえる|押さえる|to grasp the key points; to hold down
つかむ||to seize (a chance); to get the knack
にぎる|握る|to hold (the initiative or a secret)
うく|浮く|to be saved (an expense)
うかぶ|浮かぶ|to come to mind
しずむ|沈む|to feel down
たおす|倒す|to overthrow; to defeat
つつむ|包む|to be enveloped (in an atmosphere)
せまる|迫る|to press; (a deadline) to draw near
ふれる|触れる|to mention; to touch on
ふる|振る|to bring up (a topic); to assign; to turn down (someone)
まとめる||to put together; to arrange to reach a result
むく|向く|to be suited (to a person or purpose)
おおきい|大きい|large (influence or scale)
ちいさい|小さい|limited; minor
ながい|長い|long (in the long run)
みじかい|短い|impatient; short-tempered (気が短い)
ひろい|広い|wide (circle of contacts); broad (scope)
せまい|狭い|narrow (outlook); feeling out of place
たかい|高い|high (ability or rating)
ひくい|低い|low (level or awareness)
おもい|重い|heavy (responsibility or consequences)
かるい|軽い|frivolous; loose-lipped
あつい|厚い|warm; kind and caring
うすい|薄い|slim (chance); faint
ふとい|太い|bold; not easily bothered
ほそい|細い|sensitive; easily bothered
かたい|堅い|solid; serious; formal
かたい|固い|firm (will or belief)
かたい|硬い|stiff; tense
やわらかい|柔らかい|soft, gentle (attitude or wording)
するどい|鋭い|sharp (remark); keen (senses)
にぶい|鈍い|slow to react; dull (pain)
つよい|強い|good at withstanding; resistant
よわい|弱い|poor at withstanding; weak in a field
ふかい|深い|deep (knowledge); close (relationship)
こい|濃い|strong, marked (a characteristic)
あまい|甘い|lenient; overly optimistic
はげしい|激しい|fierce (competition); sharp (change)
あらい|荒い|rough (temper or waves)
あらい|粗い|rough, crude; poorly finished
きびしい|厳しい|strict; tough; bleak (outlook)
きつい||hard, demanding; harsh; tight
ゆるい||lax (management); gentle (slope)
あかるい|明るい|knowledgeable about a field; bright (prospects)
くらい|暗い|unfamiliar with; gloomy (outlook)
こまかい|細かい|meticulous; fussy; detailed
ちかい|近い|close to (a state or level)
とおい|遠い|far from (a goal or reality)
はやい|早い|too soon; earlier than necessary
はやい|速い|quick (to learn or react)
おそい|遅い|slow (to respond); too late
まるい|丸い|mellow; having lost one's rough edges
しかくい|四角い|rigid; by the book
わかい|若い|young in outlook; inexperienced
あたらしい|新しい|new; opening a new stage
ふるい|古い|outdated; old-fashioned
まずい||awkward (situation); not good
おもしろい|面白い|interesting; unique
つまらない||trivial; not worth it
むずかしい|難しい|hardly feasible; hard to handle
やさしい|易しい|expressed in an accessible way
ただしい|正しい|proper; in line with standards`,
g:[{p:"普通形＋わりに（は）／Nの＋わりに（は）",m:"\"Considering ~\", \"for ~\". The result is different from what you'd expect from that point (better or worse).",ex:[["この店は、値段のわりにおいしい。","この みせは、ねだんの わりに おいしい。","This restaurant is tasty for the price."],["父は、年のわりに若く見える。","ちちは、としの わりに わかく みえる。","My father looks young for his age."]]},
{p:"普通形（Nだ→N）＋にしては",m:"\"For ~\", \"considering it's ~\". Used about one specific person or thing, often with surprise. Unlike わりに, it doesn't follow adjectives of degree.",ex:[["初めて作ったにしては、よくできている。","はじめて つくった に しては、よく できて いる。","For a first attempt, it's very well made."],["プロの選手にしては、動きが鈍い。","プロの せんしゅに しては、うごきが にぶい。","For a professional player, his movements are slow."]]},
{p:"普通形＋だけ（のことは）ある",m:"\"As expected of ~\", \"no wonder\". The good result matches the reason (effort, status, price).",ex:[["毎日練習しているだけあって、上手だね。","まいにち れんしゅう して いる だけ あって、じょうずだ ね。","No wonder you're good; you practice every day."],["さすが有名な店だけのことはある。","さすが ゆうめいな みせ だけの ことは ある。","It really lives up to being a famous shop."]]},
{p:"N＋として",m:"\"As ~\" (a role, position or category). として＋N＋ない = \"not a single ~\".",ex:[["通訳として、会議に出た。","つうやくと して、かいぎに でた。","I attended the meeting as an interpreter."],["ひとりとして、反対する人はいなかった。","ひとりと して、はんたい する ひとは いなかった。","Not a single person was against it."]]},
{p:"N＋にとって",m:"\"For ~\", \"to ~\". From the point of view of that person or thing, used with evaluations (important, difficult...).",ex:[["私にとって、家族が一番大切だ。","わたしに とって、かぞくが いちばん たいせつだ。","For me, family is the most important thing."],["この問題は、子どもにとって難しすぎる。","この もんだいは、こどもに とって むずかしすぎる。","This problem is too hard for children."]]},
{p:"N＋にしたら・にすれば・にしてみれば・にしても",m:"\"From ~'s standpoint\". Imagining how another person feels in their position.",ex:[["急に休まれて、店長にしたら困っただろう。","きゅうに やすまれて、てんちょうに したら こまった だろう。","From the manager's point of view, a sudden absence must have been a problem."],["親にしてみれば、子どものことが心配なのだ。","おやに して みれば、こどもの ことが しんぱいなのだ。","For parents, of course they worry about their children."]]},
{p:"V(辞書形)＋ものだ（一般論・規範）",m:"\"One should ~\", \"it's natural that ~\". A general truth or a social rule. ものではない = \"one shouldn't ~\".",ex:[["人の話は、最後まで聞くものだ。","ひとの はなしは、さいごまで きく ものだ。","You should listen to people until they finish."],["時間がたてば、気持ちは変わるものだ。","じかんが たてば、きもちは かわる ものだ。","Feelings naturally change with time."]]}],
st:{t:"ハルの はじめての 後輩",e:"Haru's first junior",s:[["店に新しいアルバイトのアキラが入り、ハルが教えることになった。","みせに あたらしい アルバイトの アキラが はいり、ハルが おしえる ことに なった。","Akira joined the shop as a new part-timer, and Haru was put in charge of teaching."],["アキラは若いわりに、礼儀が正しい。","アキラは わかい わりに、れいぎが ただしい。","Akira is polite for someone so young."],["でも、初日にしては、仕事を覚えるのが速かった。","でも、しょにちに しては、しごとを おぼえるのが はやかった。","And for a first day, Akira learned the work quickly."],["店長：大学で接客を勉強しているだけあって、慣れているね。","てんちょう：だいがくで せっきゃくを べんきょう して いる だけ あって、なれて いる ね。","Manager: As expected from someone studying customer service at university, you're used to it."],["ところが、忙しい時間が重なると、アキラは失敗が続いた。","ところが、いそがしい じかんが かさなると、アキラは しっぱいが つづいた。","But when the busy hours overlapped, Akira made one mistake after another."],["アキラ：ぼくはこの仕事に向いていないかもしれません。","アキラ：ぼくは この しごとに むいて いない かも しれません。","Akira: Maybe I'm not suited to this job."],["ハル：最初はだれでも失敗するものだよ。気にしすぎないで。","ハル：さいしょは だれでも しっぱい する ものだよ。きに しすぎないで。","Haru: Everyone makes mistakes at first. Don't worry too much."],["ハルは先輩として、アキラの相談に乗った。","ハルは せんぱいと して、アキラの そうだんに のった。","As a senior, Haru listened to Akira's worries and gave advice."],["アキラにしてみれば、知らない人ばかりで不安だったのだろう。","アキラに して みれば、しらない ひと ばかりで ふあんだった のだろう。","From Akira's point of view, being surrounded by strangers must have been unsettling."],["一か月後、アキラはすっかり仕事に慣れ、自信も付いた。","いっかげつご、アキラは すっかり しごとに なれ、じしんも ついた。","A month later, Akira was fully used to the work and had gained confidence."],["ハルにとって、人に教えることは自分の成長にもなった。","ハルに とって、ひとに おしえる ことは じぶんの せいちょうにも なった。","For Haru, teaching someone else also became a way to grow."]],q:[["Who taught Akira?","Haru","The manager","Yuki"],["What is Akira studying at university?","Customer service","Cooking","Science"],["When did Akira make mistakes?","When busy hours overlapped","On the first morning","When the shop was closed"],["What did teaching give Haru?","A chance to grow","A higher salary","A day off"]]},
pq:[["この みせは、ねだんの＿＿ おいしい。","わりに",["わりに","として","にとって"],"This restaurant is tasty for the price."],["はじめて つくった＿＿、よく できて いる。","に しては",["に しては","に とって","と して"],"For a first attempt, it's very well made."],["まいにち れんしゅう して いる＿＿、じょうずだ ね。","だけ あって",["だけ あって","わりに","に しては"],"No wonder you're good; you practice every day."],["つうやく＿＿、かいぎに でた。","と して",["と して","に とって","に したら"],"I attended the meeting as an interpreter."],["わたし＿＿、かぞくが いちばん たいせつだ。","に とって",["に とって","と して","の わりに"],"For me, family is the most important thing."],["おや＿＿、こどもの ことが しんぱいなのだ。","に して みれば",["に して みれば","と して","だけ あって"],"From the parents' standpoint, of course they worry about their kids."],["ひとの はなしは、さいごまで きく＿＿。","ものだ",["ものだ","わけだ","はずだ"],"You should listen to people until they finish."],["かれは きが＿＿、すぐ おこる。","みじかい",["みじかい","ながい","ひろい"],"He's short-tempered and gets angry easily."],["せんぱいが そうだんに＿＿ くれた。","のって",["のって","あたって","とって"],"My senior listened to my problem and gave me advice."],["わたしは この しごとに＿＿ いない かも しれない。","むいて",["むいて","ついて","とおって"],"I might not be suited to this job."]]},
87:{v:`あたま|頭|head; mind; leader
め|目|eye; way of looking; order (二番目)
はな|鼻|nose; pride (鼻が高い)
くち|口|mouth; speech; an opening (job lead)
は|歯|tooth; ability to cope (歯が立たない)
した|舌|tongue; sense of taste; ability to speak
こえ|声|voice; opinion
ね|音|sound (音を上げる: to give up)
おしゃべり||chatterbox; chatting
くび|首|neck; getting fired
かた|肩|shoulder; responsibility
うで|腕|arm; skill
て|手|hand; means, measure; manpower
むね|胸|chest; heart, feelings
はら|腹|belly; true feelings, intentions
せ|背|back; height
あし|足|leg, foot; means of transport
こころ|心|heart; mind; intention
き|気|mood; intention; attention
ちから|力|strength; ability; influence
けんこう|健康|health; healthy
ちょうし|調子|condition; rhythm; tone
よゆう|余裕|room to spare; composure
くせ|癖|habit; personal quirk
ようりょう|要領|knack, key point; way of handling things
じじょう|事情|circumstances; personal reasons
あいて|相手|the other party; the person you deal with
てはい|手配|making arrangements; search (for a suspect)
つうしん|通信|communication; data transmission
はいしん|配信|distribution, streaming (of content)
うえ|上|above; in terms of
もと|下|under (someone's guidance)
なか|中|inside; among
そと|外|outside; outside the scope
おもて|表|front; outward appearance
うら|裏|back; hidden side
おく|奥|the back (of a house or room), deep inside
あいだ|間|the space between; during
ば|場|place; occasion; setting
きんじょ|近所|neighborhood; neighbors
かたち|形|shape; form of expression
かた|型|mold, pattern
めん|面|surface, aspect
てん|点|point; aspect
せん|線|line, route; boundary
かど|角|corner; sharpness (of manner)
はし|端|end, edge
そこ|底|bottom; lowest level
いろ|色|color; look; sign
すじ|筋|line, fiber; plot; source (of information)
はんめん|反面|on the other hand; the other side
かべ|壁|wall; obstacle
かぎ|鍵|key; key factor
ね|根|root; true nature
えだ|枝|branch; twig
たね|種|seed; source, cause
み|実|fruit; real result, substance
せんめん|洗面|washing one's face; washbasin area
きょうしつ|教室|classroom; class
きゃくしつ|客室|guest room; passenger cabin
かこ|過去|the past
げんざい|現在|present, current
ねんげつ|年月|years, time
つきひ|月日|days, time
いぜん|以前|(suffix) before (a point); formerly
いらい|以来|(suffix) since (a point in the past)
いこう|以降|(suffix) from (a point) on, after
おき||(suffix) at intervals of, every other
ごと||(suffix) each, every (unit)
ずつ||(suffix) (an equal amount) each, at a time
ぶり||(suffix) for the first time in (a period); manner
っけ||(sentence end) was it...? (recalling something)
ていど|程度|(suffix) about (a degree or amount)
ほど||(suffix) about; to the extent that
か|下|(suffix) under (a condition or control)
ない|内|(suffix) within (a range)
がい|外|(suffix) outside the range of
せい||because of (a bad cause)
だらけ||(suffix) full of, covered in (something unwanted)
ぎみ|気味|(suffix) slightly, a touch of (something bad)
げ||(suffix) looking (a certain feeling), -ish
らしい||(suffix) typical of, true to (type)
かん|感|(suffix) feeling, sense
しん|心|(suffix) heart, mind, desire
ごこち|心地|(suffix) the feel of using or being in something
み|味|(suffix) touch, quality you can sense
にくい||(suffix) hard to (do)
やすい||(suffix) easy to (do)
かけ||(suffix) halfway through (doing)
きる||(suffix) to do completely
がた|型|(suffix) type, model
しき|式|(suffix) style, method; ceremony
せい|制|(suffix) system, scheme
せい|製|(suffix) made in, made of
さん|産|(suffix) product of, origin
ばん|版|(suffix) edition, version
なま|生|raw, fresh
そう|層|(suffix) class, segment (of people)
かい|界|(suffix) world, circles, industry
けん|圏|(suffix) area, sphere
いき|域|(suffix) region, zone, range
ち|地|(suffix) place of a certain kind
がわ|側|(suffix) side, party
もと|元|(suffix) source, sender; (prefix) former, ex-
さき|先|(suffix) destination, other party
じん|人|(suffix) person from a country or group
みん|民|(suffix) residents, people of a place
ぞく|族|(suffix) group sharing a trait, tribe
しみん|市民|city residents; citizens
ぎょう|業|(suffix) industry, business
えいぎょう|営業|sales; business
てん|店|(suffix) store, branch
しょ|所|(suffix) place, office
じょう|場|(suffix) place where an activity takes place
しつ|室|(suffix) room for a purpose
かん|館|(suffix) public building
えん|園|(suffix) grounds with a garden
おおやけ|公|public
さいばん|裁判|trial, court hearing
じけん|事件|incident, case
がく|学|(suffix) field of study
ろん|論|(suffix) theory
ほう|法|(suffix) method; law
じゅつ|術|(suffix) technique
ご|語|(suffix) language; words
かん|観|(suffix) view, outlook
ひん|品|(suffix) product, goods
ぶつ|物|(suffix) thing, substance
き|機|(suffix) machine
き|器|(suffix) tool, device
しゃ|車|(suffix) vehicle (by use or type)
しん|新|(prefix) new
きゅう|旧|(prefix) old, former
げん|現|(prefix) current, incumbent
ぜん|前|(prefix) previous, former
こう|後|(prefix) after, later
ぜん|全|(prefix) all, whole
かく|各|(prefix) each, every
しょ|諸|(prefix) various
りょう|両|(prefix) both
はん|半|(prefix) half; semi-
にちじ|日時|date and time
やくそく|約束|promise; appointment
けいやく|契約|contract
しょくじ|食事|meal; eating
けいけん|経験|experience
よきん|預金|bank deposit
しきゅう|支給|provision; payment
きょうしゅく|恐縮|feeling very sorry or obliged`,
g:[{"p": "普通形＋というものだ", "m": "\"That's what ~ is\", \"that's (truly) ~\". The speaker states a strong judgment or opinion about something.", "ex": [["人の物を勝手に使うのは、失礼というものだ。", "ひとの ものを かってに つかうのは、しつれいと いう ものだ。", "Using other people's things without asking is simply rude."], ["困った時に助け合うのが、友達というものだ。", "こまった ときに たすけあうのが、ともだちと いう ものだ。", "Helping each other in hard times is what friends are."]]}, {"p": "普通形＋にすぎない", "m": "\"Merely ~\", \"nothing more than ~\". Stresses that something is small or unimportant.", "ex": [["それはうわさにすぎない。", "それは うわさに すぎない。", "That's nothing more than a rumor."], ["私は言われたことをしたにすぎません。", "わたしは いわれた ことを した に すぎません。", "I only did what I was told."]]}, {"p": "N＋にほかならない", "m": "\"Is nothing other than ~\", \"is precisely ~\". Strongly says this is the one true reason or thing.", "ex": [["合格できたのは、毎日の努力の結果にほかならない。", "ごうかく できたのは、まいにちの どりょくの けっかに ほかならない。", "Passing was nothing other than the result of daily effort."], ["この失敗は、準備不足にほかならない。", "この しっぱいは、じゅんびぶそくに ほかならない。", "This failure is precisely due to a lack of preparation."]]}, {"p": "V(辞書形)・N＋に越したことはない", "m": "\"It's best to ~\", \"nothing is better than ~\". A common-sense recommendation.", "ex": [["健康のためには、早く寝るに越したことはない。", "けんこうの ためには、はやく ねるに こした ことは ない。", "For your health, it's best to go to bed early."], ["安いに越したことはないが、質も大切だ。", "やすいに こした ことは ないが、しつも たいせつだ。", "Cheaper is always better, but quality matters too."]]}, {"p": "V(辞書形)＋しかない・よりほか（は）ない", "m": "\"Have no choice but to ~\". There is only one option left.", "ex": [["電車が止まったので、歩いて帰るしかない。", "でんしゃが とまったので、あるいて かえる しか ない。", "The trains stopped, so I have no choice but to walk home."], ["自分で決めるよりほかはない。", "じぶんで きめる より ほかは ない。", "There's nothing to do but decide for myself."]]}, {"p": "V(辞書形)＋べきだ／べきではない", "m": "\"Should ~ / should not ~\". A strong opinion about what is right. する → すべき.", "ex": [["約束は守るべきだ。", "やくそくは まもる べきだ。", "You should keep your promises."], ["人の悪口を言うべきではない。", "ひとの わるくちを いう べきでは ない。", "You shouldn't speak badly of others."]]}, {"p": "普通形＋とみえる", "m": "\"It seems that ~\" (judging from what you see). Often with よほど.", "ex": [["彼はよほど疲れているとみえて、すぐに寝てしまった。", "かれは よほど つかれて いると みえて、すぐに ねて しまった。", "He must be very tired; he fell asleep at once."], ["子どもたちはゲームが好きだとみえる。", "こどもたちは ゲームが すきだと みえる。", "The kids seem to like the game."]]}, {"p": "V(ます形)＋かねない", "m": "\"Might ~\", \"could well ~\" (a bad result). Not the same as かねる.", "ex": [["そんなに急ぐと、事故を起こしかねない。", "そんなに いそぐと、じこを おこしかねない。", "If you rush like that, you could cause an accident."], ["このままでは、店がつぶれかねない。", "この ままでは、みせが つぶれかねない。", "At this rate, the shop could go under."]]}, {"p": "V(辞書形)・Nの＋おそれがある", "m": "\"There is a risk of ~\". Formal; used in news and warnings.", "ex": [["台風が上陸するおそれがある。", "たいふうが じょうりく する おそれが ある。", "There is a risk the typhoon will make landfall."], ["この薬は、眠くなるおそれがあります。", "この くすりは、ねむく なる おそれが あります。", "This medicine may cause drowsiness."]]}, {"p": "V(辞書形)＋まい／ではあるまいか", "m": "\"Probably won't ~\" / \"isn't it probably ~?\". Formal guess (or \"I won't ~\" as a resolution).", "ex": [["この雨では、彼は来るまい。", "この あめでは、かれは くる まい。", "In this rain, he probably won't come."], ["彼の話は本当ではあるまいか。", "かれの はなしは ほんとうでは ある まいか。", "Couldn't his story be true?"]]}, {"p": "普通形＋に違いない・に相違ない", "m": "\"Must be ~\", \"I'm sure that ~\". Strong conviction. に相違ない is more formal.", "ex": [["電気が消えている。もう寝たに違いない。", "でんきが きえて いる。もう ねたに ちがいない。", "The lights are off. They must have gone to bed."], ["これは彼の字に相違ない。", "これは かれの じに そういない。", "This is surely his handwriting."]]}, {"p": "普通形＋にきまっている", "m": "\"Must be ~\", \"of course ~\". Conversational and very sure, sometimes subjective.", "ex": [["そんな話、うそにきまっている。", "そんな はなし、うそに きまって いる。", "That story is obviously a lie."], ["一人で行くより、みんなで行くほうが楽しいにきまっている。", "ひとりで いくより、みんなで いく ほうが たのしいに きまって いる。", "Going with everyone is surely more fun than going alone."]]}],
st:{"t": "ケンタの 祖父の 腕", "e": "The skill of Kenta's grandfather", "s": [["ケンタの祖父は、ふるさとで50年以上、家具を作っている。", "ケンタの そふは、ふるさとで ごじゅうねん いじょう、かぐを つくって いる。", "Kenta's grandfather has made furniture in his hometown for more than fifty years."], ["祖父：わしは、ただの職人にすぎないよ。", "そふ：わしは、ただの しょくにんに すぎないよ。", "Grandfather: I'm nothing more than a craftsman."], ["でも、町の人は、祖父の腕は日本一に違いないと言う。", "でも、まちの ひとは、そふの うでは にほんいちに ちがいないと いう。", "But the townspeople say his skill must be the best in Japan."], ["最近、祖父はこしを痛めて、仕事を休みがちだ。", "さいきん、そふは こしを いためて、しごとを やすみがちだ。", "Lately, the grandfather has hurt his back and often takes time off."], ["ケンタ：無理をすると、もっと悪くなりかねないよ。", "ケンタ：むりを すると、もっと わるく なりかねないよ。", "Kenta: If you push yourself, it could get worse."], ["医者も、このままでは歩けなくなるおそれがあると言った。", "いしゃも、この ままでは あるけなく なる おそれが あると いった。", "The doctor also said there was a risk he might not be able to walk if this continued."], ["祖父はよほど仕事が好きだとみえて、休んでいても、道具を手から離さない。", "そふは よほど しごとが すきだと みえて、やすんで いても、どうぐを てから はなさない。", "He must really love his work; even when resting, he won't let go of his tools."], ["ケンタは、祖父の技術を自分が受け継ぐべきだと考えた。", "ケンタは、そふの ぎじゅつを じぶんが うけつぐ べきだと かんがえた。", "Kenta thought he should be the one to carry on his grandfather's skills."], ["週末ごとに、ケンタはふるさとに帰って、祖父に教わることにした。", "しゅうまつ ごとに、ケンタは ふるさとに かえって、そふに おそわる ことに した。", "He decided to go back to his hometown every weekend and learn from his grandfather."], ["祖父：急がなくていい。ていねいに作るに越したことはないからな。", "そふ：いそがなくて いい。ていねいに つくるに こした ことは ないから な。", "Grandfather: No need to hurry. Nothing beats making things carefully."], ["ケンタ：時間がかかっても、やるしかない。", "ケンタ：じかんが かかっても、やる しか ない。", "Kenta: Even if it takes time, I have no choice but to do it."], ["祖父の笑顔を見て、これこそ家族というものだと、ケンタは思った。", "そふの えがおを みて、これこそ かぞくと いう ものだと、ケンタは おもった。", "Seeing his grandfather's smile, Kenta thought, this is what family is."]], "q": [["What does Kenta's grandfather make?", "Furniture", "Pottery", "Clothes"], ["Why does the grandfather take time off?", "He hurt his back", "He moved to the city", "He retired"], ["What did Kenta decide to do?", "Learn from his grandfather every weekend", "Sell the workshop", "Take his grandfather to Tokyo"], ["What advice did the grandfather give?", "Make things carefully, without hurrying", "Work faster", "Use machines"]]},
pq:[["それは うわさに＿＿。", "すぎない", ["すぎない", "ちがいない", "かねない"], "That's nothing more than a rumor."], ["ごうかく できたのは、どりょくの けっかに＿＿。", "ほかならない", ["ほかならない", "すぎない", "こした ことは ない"], "Passing was nothing other than the result of effort."], ["けんこうの ためには、はやく ねるに＿＿。", "こした ことは ない", ["こした ことは ない", "ほかならない", "すぎない"], "For your health, it's best to go to bed early."], ["でんしゃが とまったので、あるいて かえる＿＿。", "しか ない", ["しか ない", "べきだ", "まい"], "The trains stopped, so I have no choice but to walk home."], ["やくそくは まもる＿＿。", "べきだ", ["べきだ", "しか ない", "おそれが ある"], "You should keep your promises."], ["そんなに いそぐと、じこを おこし＿＿。", "かねない", ["かねない", "かねる", "がたい"], "If you rush like that, you could cause an accident."], ["たいふうが じょうりく する＿＿。", "おそれが ある", ["おそれが ある", "に すぎない", "と いう ものだ"], "There is a risk the typhoon will make landfall."], ["でんきが きえて いる。もう ねたに＿＿。", "ちがいない", ["ちがいない", "すぎない", "こした ことは ない"], "The lights are off. They must have gone to bed."], ["そんな はなし、うそに＿＿。", "きまって いる", ["きまって いる", "ほかならない", "かねない"], "That story is obviously a lie."], ["かれは とても しごとが＿＿ので、なんでも すぐ できる。", "はやい", ["はやい", "おそい", "まずい"], "He works fast, so he can do anything right away."]]},
88:{v:`たいしょう|対照|contrast, comparison
かんしん|感心|admiration
ほしょう|保証|guarantee
ほしょう|保障|security, protection
ほしょう|補償|compensation
かいとう|回答|reply (to a question or survey)
かいとう|解答|answer, solution (to a problem)
きかい|機械|machine
さくせい|作製|making (an object)
きょうどう|協同|organized cooperation
しじ|指示|instruction
ついきゅう|追及|holding accountable
ついきゅう|追求|pursuit (of a goal)
ついきゅう|追究|thorough investigation
しりょう|史料|historical records
とくちょう|特長|strong point
けんしん|検診|screening for a specific disease
かいほう|開放|opening up for use
かいほう|解放|freeing from constraints
かいてい|改定|revising (a price or rule)
かいてい|改訂|revising (a publication)
かんり|管理|management
かんり|監理|supervision of construction work
さがす|捜す|to search for (a missing person or thing)
まぜる|交ぜる|to intersperse (different kinds)
せいてい|制定|enactment
せいさく|製作|production
しんこう|進行|progress
しんこう|振興|promotion (of an industry)
かくりつ|確立|establishment
てきよう|適用|applying (rules)
さんか|参加|participation
さんしょう|参照|referring to (a source)
はっけん|発見|discovery
しょうにん|承認|approval (by a superior)
にんしょう|認証|verification (of identity)
さいたく|採択|selecting (a proposal)
きげん|期限|deadline
しゅうえき|収益|earnings (from operations)
ししゅつ|支出|expenditure (accounting)
りし|利子|interest (on a loan or deposit)
げんだい|現代|the modern age
じょうきょう|状況|circumstances (around an event)
ほうしき|方式|system, method of operation
なかみ|中身|what is inside
たいさく|対策|preventive measure
しよう|使用|use (of an object or tool)
りよう|利用|making use of (a service)
ほかん|保管|keeping and managing (items)
かんしゅう|慣習|custom (of a community)
しんせい|申請|applying for approval
しんこく|申告|declaring (information yourself)
せつめい|説明|explaining
てきとう|適当|suitable; careless (by context)
さいせい|再生|regeneration; playback
ていしゅつ|提出|submitting
じっこう|実行|putting (a decision) into action
せいちょう|成長|growth
はってん|発展|development
しんぽ|進歩|progress (in skill or level)
しんてん|進展|progress (of work or a situation)
ふへん|普遍|universal
めいはく|明白|obvious, undeniable
こんなん|困難|difficulty
なんもん|難問|a difficult question
じゅうだい|重大|serious, with big impact
たいりょう|大量|a very large quantity
たりょう|多量|a large amount (of a substance)
しょうすう|少数|a small number
しょうりょう|少量|a small amount
ぜんたい|全体|the whole
いちぶ|一部|one part of a whole
ぶぶん|部分|a specific part
ちゅうしん|中心|the core, center (of activity)
きんぺん|近辺|the nearby area
きょうかい|境界|boundary
げんかい|限界|limit
くいき|区域|designated zone
げんば|現場|the site (where something happens)
どうさ|動作|movement; how a device runs
うんえい|運営|running (an activity)
ぶんたん|分担|sharing (responsibility)
たいがく|退学|leaving school
きたく|帰宅|going home
いてん|移転|relocation
へんこう|変更|deliberate change
こうかん|交換|exchange
こうたい|交代|taking turns, changing shifts
へんかん|変換|converting (data or energy)
ざいじゅう|在住|residing
とうたつ|到達|reaching (a level or milestone)
かんりょう|完了|completion
えんき|延期|postponement
えんちょう|延長|extension
ぞうか|増加|increase
ついか|追加|addition
げんしょう|減少|decrease
さくげん|削減|cutting back
ととのえる|整える|to put in proper order
かくにんする|確認する|to confirm officially
にんしきする|認識する|to be clearly aware of
きづく|気づく|to notice
おもいうかべる|思い浮かべる|to picture in your mind
きおくする|記憶する|to store in memory
しつねんする|失念する|to slip one's mind (formal)
きんしする|禁止する|to prohibit (by rule)
きんじる|禁じる|to strictly forbid (written)
めいれいする|命令する|to order
しじする|指示する|to instruct
ほうもんする|訪問する|to pay a visit (formal)
であう|出会う|to come across, meet for the first time
たえる|耐える|to endure
いどむ|挑む|to confront head-on
しくじる||to mess up (casual)
かいりょうする|改良する|to refine (a product)
あっかする|悪化する|to get worse
ぞうあくする|増悪する|(a disease) to worsen
ていかする|低下する|(an index or quality) to decline
しゅつげんする|出現する|to appear notably
あまる|余る|to be left over
くわえる|加える|to add (an element)
たす|足す|to add up, top up
とりのぞく|取り除く|to remove
くべつする|区別する|to tell apart
むすぶ|結ぶ|to tie; to establish (a relationship)
たつ|断つ|to sever completely
なおる|直る|to get fixed
かいふくする|回復する|to recover
うつりかわる|移り変わる|to change gradually over time
せっきんする|接近する|to approach (news, technical)
とおざかる|遠ざかる|to get farther away
くだる|下る|to go down (a route)
かたづける|片付ける|to tidy up
せいりする|整理する|to organize
じゅんびする|準備する|to prepare
しゅうごうする|集合する|to assemble
わかる|分かる|to understand`,
g:[{"p": "V(意向形)＋ではないか", "m": "\"Let's ~!\". A strong, formal call to a group to act together (speeches, meetings).", "ex": [["みんなで力を合わせて、この町を守ろうではないか。", "みんなで ちからを あわせて、この まちを まもろう では ないか。", "Let's join forces and protect this town!"], ["失敗を恐れず、挑戦しようではありませんか。", "しっぱいを おそれず、ちょうせん しよう では ありませんか。", "Let's take on the challenge without fearing failure."]]}, {"p": "V(辞書形・ない形)＋ことだ（助言）", "m": "\"You should ~\", \"the best thing is to ~\". Advice from someone in a higher position or with experience.", "ex": [["上手になりたければ、毎日練習することだ。", "じょうずに なりたければ、まいにち れんしゅう する ことだ。", "If you want to get good, practice every day."], ["疲れているなら、無理をしないことだ。", "つかれて いるなら、むりを しない ことだ。", "If you're tired, don't push yourself."]]}, {"p": "V(辞書形)＋ものだ／ものではない（忠告）", "m": "\"One should ~ / one shouldn't ~\". Advice based on common sense or manners.", "ex": [["人の話は、最後まで聞くものだ。", "ひとの はなしは、さいごまで きく ものだ。", "You should listen to people until they finish."], ["夜遅くに電話をかけるものではない。", "よる おそくに でんわを かける もの では ない。", "You shouldn't phone people late at night."]]}, {"p": "V(辞書形)＋ことはない", "m": "\"There's no need to ~\". Telling someone not to worry or bother.", "ex": [["そんなに心配することはないよ。", "そんなに しんぱい する ことは ないよ。", "There's no need to worry so much."], ["わざわざ来ることはなかったのに。", "わざわざ くる ことは なかったのに。", "You didn't need to come all this way."]]}, {"p": "V(辞書形)＋まい／V(意向形)＋か＋V(辞書形)＋まいか", "m": "\"I will never ~\" (resolution) / \"whether or not to ~\" (hesitation).", "ex": [["もう二度と、あんな失敗はするまい。", "もう にどと、あんな しっぱいは する まい。", "I'll never make that mistake again."], ["行こうか行くまいか、まだ迷っている。", "いこうか いく まいか、まだ まよって いる。", "I'm still undecided about whether to go or not."]]}, {"p": "V(辞書形)＋ものか（決意）", "m": "\"I'll never ~!\", \"no way I'll ~\". Strong determination, conversational (もんか in speech).", "ex": [["こんなことで、あきらめるものか。", "こんな ことで、あきらめる ものか。", "No way I'll give up over something like this!"], ["あんな店には、二度と行くものか。", "あんな みせには、にどと いく ものか。", "I'll never go to that shop again!"]]}, {"p": "Vて／Aくて／Naで＋しかたがない・しょうがない・たまらない", "m": "\"Extremely ~\", \"can't help feeling ~\". A strong feeling or physical sensation the speaker can't control.", "ex": [["試験の結果が気になってしかたがない。", "しけんの けっかが きに なって しかたが ない。", "I can't stop worrying about the exam results."], ["暑くてたまらない。", "あつくて たまらない。", "It's unbearably hot."]]}, {"p": "Vて／Aくて／Naで＋ならない", "m": "\"Can't help ~\", \"feel terribly ~\". A feeling that arises naturally; more formal and written than しかたがない.", "ex": [["ふるさとの母のことが心配でならない。", "ふるさとの ははの ことが しんぱいで ならない。", "I can't help worrying about my mother back home."], ["彼の話はうそのように思えてならない。", "かれの はなしは うその ように おもえて ならない。", "I can't help feeling his story is a lie."]]}, {"p": "V(ない形)＋ないではいられない・ずにはいられない", "m": "\"Can't help doing ~\", \"can't resist ~\". An action you do without being able to stop yourself. する → せずにはいられない.", "ex": [["その映画を見て、泣かずにはいられなかった。", "その えいがを みて、なかずには いられなかった。", "I couldn't help crying when I watched that film."], ["困っている人を見ると、助けないではいられない。", "こまって いる ひとを みると、たすけないでは いられない。", "When I see someone in trouble, I can't help but help."]]}],
st:{"t": "ユキの スピーチ大会", "e": "Yuki's speech contest", "s": [["ユキは、会社の代表としてスピーチ大会に出ることになった。", "ユキは、かいしゃの だいひょうと して スピーチたいかいに でる ことに なった。", "Yuki was chosen to represent the company at a speech contest."], ["大会が近づくと、ユキは緊張してしかたがなかった。", "たいかいが ちかづくと、ユキは きんちょう して しかたが なかった。", "As the contest drew near, Yuki couldn't stop feeling nervous."], ["出ようか出るまいか、ユキは一晩迷った。", "でようか でる まいか、ユキは ひとばん まよった。", "Yuki spent a whole night torn over whether to take part or not."], ["山田：そんなに心配することはないよ。いつものように話せばいい。", "やまだ：そんなに しんぱい する ことは ないよ。いつもの ように はなせば いい。", "Yamada: There's no need to worry so much. Just talk the way you always do."], ["山田：上手になりたければ、毎日声に出して練習することだ。", "やまだ：じょうずに なりたければ、まいにち こえに だして れんしゅう する ことだ。", "Yamada: If you want to get good, practice out loud every day."], ["ユキは、毎晩鏡の前で練習を続けた。", "ユキは、まいばん かがみの まえで れんしゅうを つづけた。", "Every night, Yuki kept practicing in front of the mirror."], ["当日、ユキは途中で言葉を忘れて、慌ててしまった。", "とうじつ、ユキは とちゅうで ことばを わすれて、あわてて しまった。", "On the day, Yuki forgot the words partway through and panicked."], ["ユキ：ここであきらめるものか。", "ユキ：ここで あきらめる ものか。", "Yuki: No way I'm giving up here."], ["深呼吸をして、ユキは最後まで話し続けた。", "しんこきゅうを して、ユキは さいごまで はなしつづけた。", "Taking a deep breath, Yuki kept talking to the end."], ["結果は三位だった。でも、ユキはもっと上を目指さずにはいられなかった。", "けっかは さんいだった。でも、ユキは もっと うえを めざさずには いられなかった。", "The result was third place. But Yuki couldn't help aiming higher."], ["店長：みんなで、来年もユキさんを応援しようではないか。", "てんちょう：みんなで、らいねんも ユキさんを おうえん しよう では ないか。", "Manager: Let's all cheer Yuki on again next year!"]], "q": [["Why did Yuki enter the contest?", "To represent the company", "For prize money", "Because a friend asked"], ["What advice did Yamada give?", "Practice out loud every day", "Read from a paper", "Speak quickly"], ["What happened during the speech?", "Yuki forgot the words", "The microphone broke", "Yuki fell over"], ["What place did Yuki get?", "Third place", "First place", "No place"]]},
pq:[["みんなで、この まちを まもろう＿＿。", "では ないか", ["では ないか", "ことは ない", "ものか"], "Let's protect this town together!"], ["じょうずに なりたければ、まいにち れんしゅう する＿＿。", "ことだ", ["ことだ", "ことか", "ことは ない"], "If you want to get good, practice every day."], ["そんなに しんぱい する＿＿よ。", "ことは ない", ["ことは ない", "ことだ", "ものだ"], "There's no need to worry so much."], ["よる おそくに でんわを かける＿＿。", "もの では ない", ["もの では ない", "ことは ない", "ものか"], "You shouldn't phone people late at night."], ["いこうか いく＿＿、まだ まよって いる。", "まいか", ["まいか", "ものか", "ことか"], "I'm still undecided about whether to go or not."], ["こんな ことで、あきらめる＿＿。", "ものか", ["ものか", "ことだ", "まいか"], "No way I'll give up over something like this!"], ["あつくて＿＿。", "たまらない", ["たまらない", "ならない", "いられない"], "It's unbearably hot."], ["その えいがを みて、なかずには＿＿。", "いられなかった", ["いられなかった", "たまらなかった", "ならなかった"], "I couldn't help crying when I watched that film."], ["ほんを かりたら、もちぬしに＿＿。", "かえす", ["かえす", "もどす", "のこす"], "When you borrow a book, return it to the owner."], ["ゆうがた、えきまえに＿＿ ください。", "しゅうごう して", ["しゅうごう して", "あつまって いて", "くわえて"], "Please assemble in front of the station in the evening."]]},
89:{v:`こんにち|今日|nowadays, these days
あらかじめ||in advance, beforehand
とっくに||long ago, already
いまだに|未だに|still, even now
いまさら|今さら|at this late stage
そろそろ||it's about time; slowly
いよいよ||finally (the time is near); more and more
いずれ||eventually; any one of
ひとたび||once
ただちに||immediately
いきなり||abruptly, without warning
たちまち||in an instant
ついに||finally, after a long time
しだいに|次第に|gradually
ぞくぞく|続々|in rapid succession
たえず|絶えず|constantly
しばしば||often
すべて||all, everything
あらゆる||every, all
ほぼ||almost, nearly
およそ||about, approximately
やく|約|about
おおまか|大まか|rough, approximate
せいぜい||at most, at best
たしょう|多少|more or less, somewhat
ほんの||just a little, mere
わずかに||just slightly
たった||merely, only
すこしも|少しも|(not) even a little
やや||somewhat, slightly (written)
ひかくてき|比較的|relatively
わりと||fairly, relatively
ひじょうに|非常に|extremely (formal)
きわめて|極めて|extremely (written)
おおいに|大いに|very much, greatly
じつに|実に|truly, really
もしかすると||perhaps, maybe
ひょっとすると||possibly, by any chance
まさか||surely not
はたして|果たして|whether really; just as predicted
たしかに|確かに|indeed, admittedly
まさに||exactly, precisely
さすが||just as expected
だんぜん|断然|by far
いわば||so to speak
けっして|決して|never (with a negative)
いっさい|一切|(not) at all
いまに||sooner or later
いっきに|一気に|in one go
おもに|主に|mainly
とくに|特に|especially
たんに|単に|merely, simply
べつに|別に|not particularly; separately
さまざま|様々|various
あれこれ||this and that
ぎゃくに|逆に|on the contrary
かえって||on the contrary; instead
むしろ||rather
いちおう|一応|for the time being; just to be sure
なるべく||as far as possible
せいいっぱい|精一杯|with all one's might
どうにか||somehow
あえて||daring to, deliberately
むりやり|無理やり|forcibly
つい||carelessly, unintentionally; just (a moment ago)
どうせ||in any case (often pessimistic)
あらためて|改めて|again, formally
つくづく||deeply, profoundly
どきどき||heart pounding
わくわく||excited, thrilled
そわそわ||restless, fidgety
いらいら||irritated, annoyed
びっくり||startled, surprised
ぞっと||shuddering, a chill down the spine
ほっと||relieved
うっとり||spellbound, enraptured
うんざり||fed up, sick of it
しまった||oh no, whoops
げらげら||laughing loudly
にやにや||grinning, smirking
ぐうぐう||snoring soundly; (stomach) growling
ごろごろ||lazing around; rumbling
のびのび||relaxed, carefree
ひろびろと|広々と|spacious, roomy
まごまご||confused, at a loss
こそこそ||sneakily, in whispers
ちらっと||at a glance
ぱっと||in a flash; brightly
さっと||quickly and smoothly
すっと||light, relieved
ざっと||briefly; roughly
どっと||in a rush; all at once
いっせいに||all at once, simultaneously
ぐんぐん||steadily and strongly
めきめき||improving noticeably
こつこつ||little by little, plugging away
せっせと||diligently`,
g:[{"p": "V(ない形)＋ないわけに（は）いかない", "m": "\"Have to ~\", \"can't not ~\". Because of duty, manners or the situation, you must do it even if you don't want to.", "ex": [["友達の結婚式だから、行かないわけにはいかない。", "ともだちの けっこんしきだから、いかない わけには いかない。", "It's my friend's wedding, so I have to go."], ["明日は試験なので、勉強しないわけにはいかない。", "あしたは しけんなので、べんきょう しない わけには いかない。", "The exam is tomorrow, so I have to study."]]}, {"p": "V(ない形)＋ざるを得ない", "m": "\"Have no choice but to ~\". Formal; you are forced by the situation. する → せざるを得ない.", "ex": [["台風のため、旅行は中止せざるを得ない。", "たいふうの ため、りょこうは ちゅうし せざるを えない。", "Because of the typhoon, we have no choice but to cancel the trip."], ["上司の命令なら、従わざるを得ない。", "じょうしの めいれいなら、したがわざるを えない。", "If it's my boss's order, I have to follow it."]]}, {"p": "V(ます形)＋たいものだ／Vて＋ほしいものだ", "m": "\"I really wish to ~\" / \"I really wish (someone) would ~\". A strong, heartfelt wish.", "ex": [["一度、富士山に登ってみたいものだ。", "いちど、ふじさんに のぼって みたい ものだ。", "I'd really love to climb Mt. Fuji once."], ["電車の中では、静かにしてほしいものだ。", "でんしゃの なかでは、しずかに して ほしい ものだ。", "I really wish people would be quiet on the train."]]}, {"p": "V(た形)＋ものだ（回想）／普通形＋ものだ（感慨）", "m": "\"Used to ~\" (fond memories of the past) / \"how ~!\" (deep feeling).", "ex": [["子どものころは、よくこの川で泳いだものだ。", "こどもの ころは、よく この かわで およいだ ものだ。", "When I was a kid, I often used to swim in this river."], ["時間がたつのは早いものだ。", "じかんが たつのは はやい ものだ。", "How quickly time passes!"]]}, {"p": "V(ない形)＋ないもの（だろう）か", "m": "\"Isn't there some way to ~?\", \"I wish ~ could happen\". A wish for something difficult.", "ex": [["何とか、この問題を解決できないものか。", "なんとか、この もんだいを かいけつ できない ものか。", "Isn't there some way we can solve this problem?"], ["もう少し安くならないものだろうか。", "もう すこし やすく ならない もの だろうか。", "I wonder if it couldn't be a little cheaper."]]}, {"p": "普通形（現在）＋ものがある", "m": "\"There is something ~ about it\", \"it is truly ~\". The speaker feels this quality strongly.", "ex": [["彼の歌には、人の心を動かすものがある。", "かれの うたには、ひとの こころを うごかす ものが ある。", "There's something in his songs that moves people's hearts."], ["毎日同じ仕事を続けるのは、つらいものがある。", "まいにち おなじ しごとを つづけるのは、つらい ものが ある。", "Doing the same work every day is quite hard."]]}, {"p": "A／Naな＋ことだ（感嘆）", "m": "\"How ~!\", \"what a ~ thing\". Emotion or judgment about something, often surprise or admiration.", "ex": [["みんな元気で、うれしいことだ。", "みんな げんきで、うれしい ことだ。", "How happy it is that everyone is well!"], ["こんな事故が起きるとは、残念なことだ。", "こんな じこが おきるとは、ざんねんな ことだ。", "It's truly unfortunate that such an accident happened."]]}, {"p": "普通形（Naな）＋ことだろう・ことか", "m": "\"How very ~!\", \"how much ~!\". Strong feeling. Often with どんなに, 何度, どれほど.", "ex": [["合格の知らせを聞いて、母はどんなに喜んだことだろう。", "ごうかくの しらせを きいて、ははは どんなに よろこんだ こと だろう。", "How happy my mother must have been to hear I passed!"], ["この日を何度夢に見たことか。", "この ひを なんど ゆめに みた ことか。", "How many times I dreamed of this day!"]]}],
st:{"t": "山田さんの 同窓会", "e": "Yamada's class reunion", "s": [["山田さんに、二十年ぶりの同窓会の知らせが届いた。", "やまださんに、にじゅうねん ぶりの どうそうかいの しらせが とどいた。", "Yamada received notice of a class reunion, the first in twenty years."], ["仕事は忙しいが、幹事の友達に頼まれたので、行かないわけにはいかない。", "しごとは いそがしいが、かんじの ともだちに たのまれたので、いかない わけには いかない。", "Work was busy, but the friend organizing it had asked, so Yamada had to go."], ["当日、山田さんはわくわくしながら、ふるさとの駅に降りた。", "とうじつ、やまださんは わくわく しながら、ふるさとの えきに おりた。", "On the day, Yamada got off at the hometown station, full of excitement."], ["駅前は、すっかり変わっていた。時間がたつのは早いものだ。", "えきまえは、すっかり かわって いた。じかんが たつのは はやい ものだ。", "The area in front of the station had completely changed. How quickly time passes."], ["子どものころ、この川でよく魚をとったものだ。", "こどもの ころ、この かわで よく さかなを とった ものだ。", "As a child, Yamada often used to catch fish in this river."], ["会場に入ると、昔の友達が次々に声をかけてくれた。", "かいじょうに はいると、むかしの ともだちが つぎつぎに こえを かけて くれた。", "On entering the hall, old friends came up to greet Yamada one after another."], ["みんなが元気で、本当にうれしいことだ。", "みんなが げんきで、ほんとうに うれしい ことだ。", "Everyone was well, and that was truly a happy thing."], ["でも、通っていた学校が来年なくなると聞いて、みんな黙ってしまった。", "でも、かよって いた がっこうが らいねん なくなると きいて、みんな だまって しまった。", "But on hearing that their old school would close next year, everyone fell silent."], ["友達：子どもが減ったから、閉校せざるを得ないそうだ。", "ともだち：こどもが へったから、へいこう せざるを えない そうだ。", "Friend: Apparently there are fewer children, so they have no choice but to close it."], ["山田：何とか、校舎だけでも残せないものか。", "やまだ：なんとか、こうしゃ だけでも のこせない ものか。", "Yamada: Isn't there some way to keep at least the building?"], ["古い校舎には、言葉にできないものがある。", "ふるい こうしゃには、ことばに できない ものが ある。", "There's something about the old school building that words can't express."], ["帰りの電車で、山田さんは思った。またみんなに会いたいものだ。", "かえりの でんしゃで、やまださんは おもった。また みんなに あいたい ものだ。", "On the train home, Yamada thought: I'd really love to see everyone again."]], "q": [["How long had it been since the last reunion?", "Twenty years", "Ten years", "Two years"], ["Why did Yamada have to go?", "A friend organizing it had asked", "The boss told Yamada to", "It was near Yamada's home"], ["What news surprised everyone?", "Their old school will close", "A friend is moving abroad", "The river is gone"], ["Why will the school close?", "There are fewer children", "The building is unsafe", "Teachers left"]]},
pq:[["ともだちの けっこんしきだから、いかない＿＿。", "わけには いかない", ["わけには いかない", "ものが ある", "ことだろう"], "It's my friend's wedding, so I have to go."], ["たいふうの ため、りょこうは ちゅうし＿＿。", "せざるを えない", ["せざるを えない", "しないものか", "したい ものだ"], "Because of the typhoon, we have no choice but to cancel the trip."], ["いちど、ふじさんに のぼって みたい＿＿。", "ものだ", ["ものだ", "ことか", "わけだ"], "I'd really love to climb Mt. Fuji once."], ["こどもの ころは、よく この かわで およいだ＿＿。", "ものだ", ["ものだ", "ものか", "ことだ"], "When I was a kid, I often used to swim in this river."], ["なんとか、この もんだいを かいけつ できない＿＿。", "ものか", ["ものか", "ものだ", "ことだ"], "Isn't there some way we can solve this problem?"], ["かれの うたには、ひとの こころを うごかす＿＿。", "ものが ある", ["ものが ある", "ことが ある", "わけが ある"], "There's something in his songs that moves people's hearts."], ["こんな じこが おきるとは、ざんねんな＿＿。", "ことだ", ["ことだ", "ものか", "わけだ"], "It's truly unfortunate that such an accident happened."], ["この ひを なんど ゆめに みた＿＿。", "ことか", ["ことか", "ものか", "わけか"], "How many times I dreamed of this day!"], ["しけんの まえは、＿＿ して ねむれなかった。", "どきどき", ["どきどき", "のびのび", "ごろごろ"], "Before the exam, my heart was pounding and I couldn't sleep."], ["おなじ はなしを なんども きかされて、＿＿ した。", "うんざり", ["うんざり", "うっとり", "わくわく"], "I was made to listen to the same story so many times that I got fed up."]]},
90:{v:`きがあう|気が合う|to get along, hit it off
きにいる|気に入る|to take a liking to
きになる|気になる|to bother one; to catch one's interest
きにする|気にする|to mind, worry about
きにかかる|気にかかる|to weigh on one's mind
きがつく|気がつく|to notice, realize
きをつける|気をつける|to be careful
きをくばる|気を配る|to be attentive all around
きをつかう|気を遣う|to be considerate, show concern
きがきく|気が利く|thoughtful, attentive
きがすむ|気が済む|to be satisfied, feel at peace
きがちる|気が散る|to be distracted
きをぬく|気を抜く|to let one's guard down
きがはやい|気が早い|impatient, hasty
きがおもい|気が重い|to feel heavy-hearted
きがすすまない|気が進まない|not in the mood, reluctant
きにくわない|気にくわない|displeasing
きがつよい|気が強い|strong-willed; stubborn
きがちいさい|気が小さい|timid, faint-hearted
きをうしなう|気を失う|to faint
きをとりなおす|気を取り直す|to pull oneself together
こころがかよう|心が通う|to understand each other
こころをゆるす|心を許す|to open up to, trust
こころをくばる|心を配る|to be considerate
こころがうごく|心が動く|to be moved, become interested
こころをひかれる|心を引かれる|to be drawn to
こころがせまい|心が狭い|narrow-minded, petty
むねをはる|胸を張る|to hold one's head high
むねをうつ|胸を打つ|to touch the heart
むねがいたむ|胸が痛む|to feel pained
めにはいる|目に入る|to catch one's eye, come into view
めにつく|目につく|to be noticeable
めをひく|目を引く|to catch the eye
めをむける|目を向ける|to turn one's attention to
めをはなす|目を離す|to take one's eyes off
めをとおす|目を通す|to look over, skim
めにうかぶ|目に浮かぶ|to picture, come to mind
めをうたがう|目を疑う|not to believe one's eyes
めをつぶる|目をつぶる|to turn a blind eye
めをさます|目を覚ます|to wake up; to come to one's senses
めがない|目がない|to have a weakness for
みみにはいる|耳に入る|to reach one's ears
みみにする|耳にする|to hear about
みみがはやい|耳が早い|quick to hear news
みみをかたむける|耳を傾ける|to listen attentively
みみをかす|耳を貸す|to lend an ear
みみをうたがう|耳を疑う|not to believe one's ears
みみがいたい|耳が痛い|to feel stung by fair criticism
くちにする|口にする|to say aloud; to eat or drink
くちをきく|口をきく|to talk; to put in a word for someone
くちをだす|口を出す|to butt in, meddle
くちをはさむ|口を挟む|to cut in, interrupt
くちをそろえる|口をそろえる|to say the same thing in unison
くちをすべらせる|口を滑らせる|to let slip
くちがかたい|口が堅い|tight-lipped, discreet
くちがかるい|口が軽い|unable to keep a secret
はがたたない|歯が立たない|to be no match for
はをくいしばる|歯を食いしばる|to grit one's teeth
したをまく|舌を巻く|to marvel at
したがこえる|舌が肥える|to have a discerning palate
あたまにいれる|頭に入れる|to keep in mind
あたまにうかぶ|頭に浮かぶ|to occur to one
あたまをひねる|頭をひねる|to rack one's brains
あたまをかかえる|頭を抱える|to be at a loss
あたまがいたい|頭が痛い|troubled; a headache
あたまをひやす|頭を冷やす|to calm down
あたまにくる|頭に来る|to get angry
あたまがあがらない|頭が上がらない|to be indebted to; unable to stand up to
かおをあわせる|顔を合わせる|to meet in person
かおをだす|顔を出す|to drop by, show up
かおにでる|顔に出る|to show on one's face
かおがひろい|顔が広い|well connected
かおがきく|顔が利く|to have influence
かおをたてる|顔を立てる|to save someone's face
かおからひがでる|顔から火が出る|to blush with shame
くびをながくする|首を長くする|to wait eagerly
くびをかしげる|首をかしげる|to tilt one's head in doubt
くびをつっこむ|首を突っ込む|to poke one's nose into
くびになる|首になる|to be fired
はながたかい|鼻が高い|proud
はなにかける|鼻にかける|to boast about
はなにつく|鼻につく|to be irritating (showing off)
はなをおる|鼻を折る|to take someone down a peg
めがまわる|目が回る|to feel dizzy; to be extremely busy
めにあまる|目に余る|too much to overlook
むねをなでおろす|胸をなで下ろす|to breathe a sigh of relief
むねがいっぱいになる|胸が一杯になる|to be overcome with emotion
むねをおどらせる|胸を躍らせる|to be thrilled
てをぬく|手を抜く|to cut corners
てをくむ|手を組む|to team up
てがあく|手が空く|to be free (of work)
てをかす|手を貸す|to lend a hand
てにとる|手に取る|to pick up and look at
てにいれる|手に入れる|to obtain
てをうつ|手を打つ|to take measures
てがかかる|手がかかる|to need a lot of care
てをやく|手を焼く|to struggle with
うでをみがく|腕を磨く|to hone one's skills
うでをあげる|腕を上げる|to improve one's skill
うでをふるう|腕を振るう|to show one's skill
うでがなる|腕が鳴る|to itch to show one's skill
かたのちからをぬく|肩の力を抜く|to relax, ease up
かたをもつ|肩を持つ|to side with
かたをならべる|肩を並べる|to be on a par with
かたをおとす|肩を落とす|to be dejected
あしをはこぶ|足を運ぶ|to go in person
あしをのばす|足を伸ばす|to go a little farther
あしがでる|足が出る|to go over budget
あしをひっぱる|足を引っ張る|to hold back, drag down
あしをあらう|足を洗う|to quit (a bad habit or job) for good
はらがたつ|腹が立つ|to get angry
はらをたてる|腹を立てる|to get angry (at someone)
はらをきめる|腹を決める|to make up one's mind
はらをわる|腹を割る|to talk frankly
はらがくろい|腹が黒い|scheming
みにつける|身につける|to acquire (a skill); to wear
みをまもる|身を守る|to protect oneself
みをひく|身を引く|to step down
ちからをいれる|力を入れる|to put effort into
ほねがおれる|骨が折れる|to take a lot of effort
さい|再|(prefix) re-, again
み|未|(prefix) not yet, un-
む|無|(prefix) without, non-
ひ|非|(prefix) non-; contrary to
ふ|不|(prefix) not, un-, in-
ちょう|超|(prefix) super-, ultra-
か|化|(suffix) -ization, becoming
てき|的|(suffix) -ic, -al
せい|性|(suffix) nature, quality
りょく|力|(suffix) ability, power
りつ|率|(suffix) rate
さ||(suffix) turns adjectives into nouns (degree)
み||(suffix) turns adjectives into nouns (quality felt)
しゃ|者|(suffix) person who does something
か|家|(suffix) specialist in a field
いん|員|(suffix) member, staff
むけ|向け|(suffix) aimed at
よう|用|(suffix) for (a purpose or user)
べつ|別|(suffix) by (type), classified by
ふう|風|(suffix) -style
じょう|上|(suffix) in terms of
ひ|費|(suffix) expenses
りょう|料|(suffix) fee; material
だい|代|(suffix) charge for goods or services
ちゅう|中|(suffix) in the middle of
じゅう|中|(suffix) throughout (a period)
ずみ|済み|(suffix) already done
がち||(suffix) tending to
っぽい||(suffix) -ish, -like
だす|出す|(compound verb) start to; out
ごまをする||to flatter`,
g:[{"p": "N＋を問わず", "m": "\"Regardless of ~\", \"no matter ~\". Often with pairs or ranges: 年齢, 男女, 経験の有無.", "ex": [["このイベントには、年齢を問わず、だれでも参加できます。", "この イベントには、ねんれいを とわず、だれでも さんか できます。", "Anyone can join this event, regardless of age."], ["経験の有無を問わず、応募してください。", "けいけんの うむを とわず、おうぼ して ください。", "Please apply whether or not you have experience."]]}, {"p": "N／V(辞書形)＋か＋V(ない形)＋か＋にかかわりなく・にかかわらず", "m": "\"Regardless of ~\". The result doesn't depend on that condition.", "ex": [["天気にかかわらず、試合は行われる。", "てんきに かかわらず、しあいは おこなわれる。", "The match will be held regardless of the weather."], ["参加するかしないかにかかわりなく、連絡してください。", "さんか するか しないかに かかわり なく、れんらく して ください。", "Please let us know whether or not you'll take part."]]}, {"p": "N＋もかまわず", "m": "\"Without caring about ~\", \"in spite of ~\". Someone ignores something they should care about.", "ex": [["彼は人目もかまわず、大きな声で泣いた。", "かれは ひとめも かまわず、おおきな こえで ないた。", "He cried loudly without caring who saw."], ["服が汚れるのもかまわず、子どもたちは遊んでいる。", "ふくが よごれるのも かまわず、こどもたちは あそんで いる。", "The kids are playing without caring that their clothes are getting dirty."]]}, {"p": "N＋はともかく（として）", "m": "\"Leaving ~ aside\", \"~ aside\". Puts one point aside to focus on a more important one.", "ex": [["見た目はともかく、味はとてもいい。", "みためは ともかく、あじは とても いい。", "Looks aside, the taste is very good."], ["結果はともかくとして、最後までがんばったことが大切だ。", "けっかは ともかくと して、さいごまで がんばった ことが たいせつだ。", "Whatever the result, what matters is that you tried your best to the end."]]}, {"p": "N＋はさておき", "m": "\"Setting ~ aside\". Stops talking about one thing to move on to the main topic.", "ex": [["冗談はさておき、本題に入りましょう。", "じょうだんは さておき、ほんだいに はいりましょう。", "Joking aside, let's get to the main point."], ["費用の問題はさておき、まず計画を立てよう。", "ひようの もんだいは さておき、まず けいかくを たてよう。", "Setting aside the cost issue, let's make a plan first."]]}, {"p": "普通形＋わけがない", "m": "\"There's no way ~\", \"it can't be ~\". Strong denial based on reasoning.", "ex": [["あんなに練習したんだから、負けるわけがない。", "あんなに れんしゅう したんだから、まける わけが ない。", "We practiced so hard, there's no way we'll lose."], ["こんな難しい問題、子どもにわかるわけがない。", "こんな むずかしい もんだい、こどもに わかる わけが ない。", "There's no way a child could understand such a hard problem."]]}, {"p": "普通形／N＋どころか", "m": "\"Far from ~\", \"not only not ~ but (the opposite)\". The reality is very different from expected.", "ex": [["雨はやむどころか、ますます強くなった。", "あめは やむ どころか、ますます つよく なった。", "Far from stopping, the rain got even heavier."], ["彼は英語どころか、日本語も上手に話せない。", "かれは えいご どころか、にほんごも じょうずに はなせない。", "Far from English, he can't even speak Japanese well."]]}, {"p": "普通形＋ものか（反語・否定）", "m": "\"Of course not!\", \"how could ~?\". Strong denial in the form of a question (もんか in speech).", "ex": [["あんな人の言うことなど、信じるものか。", "あんな ひとの いう ことなど、しんじる ものか。", "As if I'd believe anything that person says!"], ["こんなにまずい料理が、売れるものか。", "こんなに まずい りょうりが、うれる ものか。", "How could food this bad possibly sell?"]]}, {"p": "普通形＋わけではない・というわけではない", "m": "\"It doesn't mean that ~\", \"not necessarily ~\". Partly denies a natural conclusion.", "ex": [["肉がきらいなわけではない。今はおなかがいっぱいなだけだ。", "にくが きらいな わけでは ない。いまは おなかが いっぱいな だけだ。", "It's not that I dislike meat. I'm just full right now."], ["高い物がいつもいいというわけではない。", "たかい ものが いつも いいと いう わけでは ない。", "Expensive things aren't always good."]]}, {"p": "普通形＋というものではない・というものでもない", "m": "\"It's not (simply) the case that ~\". Rejects an overly simple idea.", "ex": [["練習すればいいというものではない。方法も大切だ。", "れんしゅう すれば いいと いう もの では ない。ほうほうも たいせつだ。", "It's not just about practicing. The method matters too."], ["お金があれば幸せというものでもない。", "おかねが あれば しあわせと いう もの でも ない。", "Having money doesn't automatically make you happy."]]}],
st:{"t": "店の 料理コンテスト", "e": "The shop's cooking contest", "s": [["町で、年齢を問わず、だれでも出られる料理コンテストが開かれることになった。", "まちで、ねんれいを とわず、だれでも でられる りょうり コンテストが ひらかれる ことに なった。", "The town decided to hold a cooking contest open to anyone, regardless of age."], ["店長は、ハルとケンタに手を組んで出てみないかと言った。", "てんちょうは、ハルと ケンタに てを くんで でて みないかと いった。", "The manager suggested that Haru and Kenta team up and enter."], ["ケンタ：ぼくたちが優勝できるわけがないよ。", "ケンタ：ぼくたちが ゆうしょう できる わけが ないよ。", "Kenta: There's no way we could win."], ["ハル：勝ち負けはともかく、やってみようよ。腕が鳴るね。", "ハル：かちまけは ともかく、やって みようよ。うでが なるね。", "Haru: Winning or losing aside, let's give it a go. I'm itching to show what I can do."], ["二人は、毎晩頭をひねって、新しいメニューを考えた。", "ふたりは、まいばん あたまを ひねって、あたらしい メニューを かんがえた。", "Every night, the two of them racked their brains for a new dish."], ["高い材料を使えばおいしくなるというものではない。", "たかい ざいりょうを つかえば おいしく なると いう もの では ない。", "Using expensive ingredients doesn't automatically make food tasty."], ["当日は雨だったが、天気にかかわらず、たくさんの人が足を運んでくれた。", "とうじつは あめ だったが、てんきに かかわらず、たくさんの ひとが あしを はこんで くれた。", "It rained on the day, but regardless of the weather, many people came in person."], ["ケンタは緊張して手が震えたが、ハルは人目もかまわず、楽しそうに料理を作った。", "ケンタは きんちょう して てが ふるえたが、ハルは ひとめも かまわず、たのしそうに りょうりを つくった。", "Kenta's hands shook with nerves, but Haru cooked happily, not caring who was watching."], ["しんさいんは、二人の料理を食べて舌を巻いた。", "しんさいんは、ふたりの りょうりを たべて したを まいた。", "The judges tasted their dish and were amazed."], ["結果は、負けるどころか、優勝だった。", "けっかは、まける どころか、ゆうしょう だった。", "Far from losing, they won."], ["店長は、自分のことのように鼻が高かった。", "てんちょうは、じぶんの ことの ように はなが たかかった。", "The manager was as proud as if it had been their own win."], ["ケンタ：もうあきらめるものか。来年も出よう！", "ケンタ：もう あきらめる ものか。らいねんも でよう！", "Kenta: I'm never giving up again. Let's enter next year too!"]], "q": [["Who could enter the contest?", "Anyone, regardless of age", "Only professional chefs", "Only students"], ["What did Kenta think at first?", "They couldn't possibly win", "They would surely win", "The contest was too easy"], ["What was the weather like on the day?", "It rained", "It snowed", "It was very hot"], ["What was the result?", "They won", "They came last", "The contest was cancelled"]]},
pq:[["この イベントには、ねんれいを＿＿、だれでも さんか できます。", "とわず", ["とわず", "かまわず", "さておき"], "Anyone can join this event, regardless of age."], ["てんきに＿＿、しあいは おこなわれる。", "かかわらず", ["かかわらず", "かまわず", "とわず"], "The match will be held regardless of the weather."], ["かれは ひとめも＿＿、おおきな こえで ないた。", "かまわず", ["かまわず", "とわず", "かかわらず"], "He cried loudly without caring who saw."], ["みためは＿＿、あじは とても いい。", "ともかく", ["ともかく", "どころか", "さておき"], "Looks aside, the taste is very good."], ["じょうだんは＿＿、ほんだいに はいりましょう。", "さておき", ["さておき", "ともかく", "とわず"], "Joking aside, let's get to the main point."], ["あんなに れんしゅう したんだから、まける＿＿。", "わけが ない", ["わけが ない", "わけでは ない", "ものでは ない"], "We practiced so hard, there's no way we'll lose."], ["あめは やむ＿＿、ますます つよく なった。", "どころか", ["どころか", "ばかりか", "ものか"], "Far from stopping, the rain got even heavier."], ["にくが きらいな＿＿。いまは おなかが いっぱいな だけだ。", "わけでは ない", ["わけでは ない", "わけが ない", "ものか"], "It's not that I dislike meat. I'm just full right now."], ["れんしゅう すれば いいと いう＿＿。ほうほうも たいせつだ。", "もの では ない", ["もの では ない", "わけが ない", "ことだ"], "It's not just about practicing. The method matters too."], ["あの ふたりは とても きが＿＿、いつも いっしょに いる。", "あって", ["あって", "ちって", "すんで"], "Those two really hit it off and are always together."]]},
91:{v:`きちょうめん［な］|几帳面［な］|neat, meticulous
きちっとした||neat, proper
ざつ［な］|雑［な］|careless, sloppy
いいかげん［な］|いい加減［な］|irresponsible, sloppy
きまじめ［な］|生真面目［な］|overly serious, earnest
ふまじめ［な］|不真面目［な］|not serious
ひんがいい|品がいい|refined, well-mannered
じょうひん［な］|上品［な］|elegant, refined
きひんがある|気品がある|to have dignity, grace
ひんがわるい|品が悪い|ill-mannered
げひん［な］|下品［な］|vulgar
ゆうずうがきく|融通が利く|flexible, adaptable
ゆうずうがきかない|融通が利かない|rigid, inflexible
クール［な］||cool, unemotional
ドライ［な］||businesslike, unemotional
れいこく［な］|冷酷［な］|cruel, ruthless
あいそがいい|愛想がいい|friendly, affable
あいそがわるい|愛想が悪い|unfriendly
ぶあいそう［な］|無愛想［な］|curt, unfriendly
ひしゃこうてき［な］|非社交的［な］|unsociable
らっかんてき［な］|楽観的［な］|optimistic
せいじつ［な］|誠実［な］|sincere
しんし［な］|真摯［な］|earnest, sincere
おんわ［な］|温和［な］|gentle, mild
かんよう［な］|寛容［な］|tolerant
にじみでる|にじみ出る|to show through, ooze out
どくとく|独特|distinctive, peculiar
きょうれつ［な］|強烈［な］|strong, intense
きわだつ|際立つ|to stand out
おもんじる|重んじる|to value, respect
かろんじる|軽んじる|to make light of
はぐくむ|育む|to nurture
なつく|懐く|to become attached to
こういてき［な］|好意的［な］|favorable, friendly
きょうかん|共感|empathy
はんぱつ|反発|rebellion, resistance
はんかん|反感|antipathy
もうはんたい|猛反対|strong opposition
きがね|気兼ね|hesitation, feeling constrained
したう|慕う|to adore, look up to
すうはい|崇拝|worship
いたわる||to be kind to, look after
きずつける|傷つける|to hurt
ちゅうしょう|中傷|slander
ぶじょく|侮辱|insult
かばう||to protect, stand up for
ねたむ||to envy
けいべつ|軽べつ|contempt
あざわらう|あざ笑う|to sneer at
ぶえんりょ［な］|無遠慮［な］|rude, unreserved
こせいてき［な］|個性的［な］|individual, distinctive
とどけでる|届け出る|to report, notify
もうべんきょう|猛勉強|intense study
もうはんせい|猛反省|deep reflection on one's mistakes
しんそこ|心底|from the bottom of one's heart
さも||as if, really (seemingly)
まさしく||exactly, surely
ねっから|根っから|by nature, through and through`,
g:[{"p": "V(辞書形／た形)＋が早いか", "m": "\"The moment ~, (someone) immediately ~\". Two actions happen almost at once. A written, narrative style about what someone else did; not used for your own plans, requests or commands.", "ex": [["彼は家に帰るが早いか、テレビをつけた。", "かれは いえに かえるが はやいか、テレビを つけた。", "The moment he got home, he turned on the TV."], ["ベルが鳴るが早いか、生徒たちは教室を飛び出した。", "ベルが なるが はやいか、せいとたちは きょうしつを とびだした。", "No sooner had the bell rung than the students rushed out of the classroom."]]}, {"p": "V(辞書形)＋や・や否や", "m": "\"As soon as ~\", \"no sooner ~ than\". Right after one thing happens, something else follows. Formal and written; the second part is a fact, not a wish or an order.", "ex": [["ドアが開くや否や、子どもたちが走り込んできた。", "ドアが ひらくや いなや、こどもたちが はしりこんで きた。", "As soon as the door opened, the children came running in."], ["その歌手が登場するや、会場は大きな拍手に包まれた。", "その かしゅが とうじょう するや、かいじょうは おおきな はくしゅに つつまれた。", "The moment the singer appeared, the hall was filled with loud applause."]]}, {"p": "V(辞書形)＋なり", "m": "\"As soon as ~\", with a sudden or unexpected action by the same person. Not used about yourself, and the second part can't be a plan, request or command.", "ex": [["父は電話を切るなり、出かけていった。", "ちちは でんわを きるなり、でかけて いった。", "As soon as my father hung up, he went out."], ["彼女は私の顔を見るなり、泣き出した。", "かのじょは わたしの かおを みるなり、なきだした。", "She burst into tears the moment she saw my face."]]}, {"p": "V(辞書形／た形)＋そばから", "m": "\"No sooner ~ than (it is undone) again\". Something you do is spoiled right away, over and over. Often a complaint about a repeated habit.", "ex": [["片付けるそばから、子どもが部屋を散らかす。", "かたづける そばから、こどもが へやを ちらかす。", "No sooner do I tidy up than the kids mess up the room again."], ["新しい単語は、覚えたそばから忘れてしまう。", "あたらしい たんごは、おぼえた そばから わすれて しまう。", "I forget new words as soon as I learn them."]]}],
st:{"t": "ケンタと 二人の 先輩", "e": "Kenta and his two senior coworkers", "s": [["ケンタの会社には、性格が全然違う二人の先輩がいる。", "ケンタの かいしゃには、せいかくが ぜんぜん ちがう ふたりの せんぱいが いる。", "At Kenta's company there are two senior coworkers with completely different personalities."], ["山田さんは几帳面で、机の上はいつもきちっとしている。", "やまださんは きちょうめんで、つくえの うえは いつも きちっと して いる。", "Mr. Yamada is meticulous, and the top of the desk is always neat."], ["でも、少し無愛想なので、新人のケンタはいつも気兼ねしていた。", "でも、すこし ぶあいそうなので、しんじんの ケンタは いつも きがね して いた。", "But Yamada is a little curt, so Kenta, the new hire, always felt hesitant around them."], ["もう一人の先輩、ミナミさんは気さくだが、大ざっぱで、書類をよくなくす。", "もう ひとりの せんぱい、ミナミさんは きさく だが、おおざっぱで、しょるいを よく なくす。", "The other senior, Minami, is easygoing but careless and often loses papers."], ["ある朝、ミナミさんは会社に着くが早いか、「今日の書類、どこ？」と大きな声で聞いた。", "ある あさ、ミナミさんは かいしゃに つくが はやいか、「きょうの しょるい、どこ？」と おおきな こえで きいた。", "One morning, the moment Minami arrived at the office, they loudly asked, \"Where are today's papers?\""], ["山田さんは何も言わずに、整理した書類を渡した。", "やまださんは なにも いわずに、せいり した しょるいを わたした。", "Without a word, Yamada handed over the sorted papers."], ["ケンタは、片付けるそばから机を散らかすミナミさんを見て、つい笑ってしまった。", "ケンタは、かたづける そばから つくえを ちらかす ミナミさんを みて、つい わらって しまった。", "Watching Minami mess up the desk the moment it was tidied, Kenta couldn't help laughing."], ["午後、ケンタは大きなミスをして、お客さんに怒られた。", "ごご、ケンタは おおきな ミスを して、おきゃくさんに おこられた。", "In the afternoon, Kenta made a big mistake and a customer got angry."], ["山田さんはそれを聞くなり、ケンタの席に来て、一緒に謝ってくれた。", "やまださんは それを きくなり、ケンタの せきに きて、いっしょに あやまって くれた。", "As soon as Yamada heard, they came to Kenta's seat and apologized together with Kenta."], ["「失敗はだれにでもある。気にするな」と、山田さんは静かに励ました。", "「しっぱいは だれにでも ある。きに するな」と、やまださんは しずかに はげました。", "\"Everyone makes mistakes. Don't worry about it,\" Yamada said quietly to encourage Kenta."], ["冷たそうに見えたが、山田さんは本当は誠実で温和な人だったのだ。", "つめたそうに みえたが、やまださんは ほんとうは せいじつで おんわな ひと だったのだ。", "Yamada had seemed cold, but was really a sincere and gentle person."], ["仕事が終わるや否や、ミナミさんは「三人で飲みに行こう！」と二人を誘った。", "しごとが おわるや いなや、ミナミさんは「さんにんで のみに いこう！」と ふたりを さそった。", "As soon as work was over, Minami invited the other two: \"Let's all go for a drink!\""], ["それ以来、ケンタは山田さんを心から慕っている。", "それ いらい、ケンタは やまださんを こころから したって いる。", "Since then, Kenta has looked up to Yamada from the heart."]], "q": [["What is Yamada's desk like?", "Always neat", "Always messy", "Covered in food"], ["What is Minami like?", "Easygoing but careless", "Strict and curt", "Shy and quiet"], ["What did Yamada do after hearing about Kenta's mistake?", "Came over and apologized with Kenta", "Got angry at Kenta", "Told the manager"], ["How does Kenta feel about Yamada now?", "Looks up to Yamada", "Avoids Yamada", "Is jealous of Yamada"]]},
pq:[["かれは いえに かえるが＿＿、テレビを つけた。", "はやいか", ["はやいか", "いなや", "そばから"], "The moment he got home, he turned on the TV."], ["ドアが ひらくや＿＿、こどもたちが はしりこんで きた。", "いなや", ["いなや", "はやいか", "なり"], "As soon as the door opened, the children came running in."], ["かのじょは わたしの かおを みる＿＿、なきだした。", "なり", ["なり", "そばから", "まで"], "She burst into tears the moment she saw my face."], ["かたづける＿＿、こどもが へやを ちらかす。", "そばから", ["そばから", "なり", "いなや"], "No sooner do I tidy up than the kids mess up the room again."], ["かれは じかんに＿＿で、いつも ちこく する。", "ルーズ", ["ルーズ", "きちょうめん", "せいじつ"], "He's lax about time and is always late."], ["やまださんは＿＿で、つくえの うえは いつも きちっと して いる。", "きちょうめん", ["きちょうめん", "おおざっぱ", "ぶあいそう"], "Yamada is meticulous, and the desk is always neat."], ["かれは ゆうずうが＿＿ので、きそくを まもる ことしか かんがえない。", "きかない", ["きかない", "きく", "ある"], "He's inflexible, so he only thinks about following the rules."], ["しっぱいした こうはいを やさしく＿＿。", "はげました", ["はげました", "ねたんだ", "あざわらった"], "I gently encouraged my junior who had made a mistake."], ["こどもたちは あたらしい せんせいに すぐ＿＿。", "なついた", ["なついた", "けいべつ した", "ちゅうしょう した"], "The children quickly became attached to the new teacher."], ["あの みせの てんいんは＿＿で、あいさつも しない。", "ぶあいそう", ["ぶあいそう", "きさく", "おんわ"], "The clerk at that shop is curt and doesn't even say hello."]]},
92:{v:`にんげんかんけい|人間関係|human relationships
にくしん|肉親|blood relatives
おやじ||dad, old man (casual)
おふくろ|お袋|mom (casual)
ぎりのふぼ|義理の父母|parents-in-law
ぎふ|義父|father-in-law
ぎぼ|義母|mother-in-law
むこ|婿|groom, son-in-law
よめ|嫁|bride, daughter-in-law
さいし|妻子|wife and children
えんまん［な］|円満［な］|harmonious, happy
なごやか［な］|和やか［な］|peaceful, warm
せんだい|先代|previous head (of a family or business)
きゅうちのなか|旧知の仲|old acquaintances
きゅうゆう|旧友|old friend
おさななじみ|幼なじみ|childhood friend
どうし|同志|comrade, like-minded person
ライバルどうし|ライバル同士|rivals
なかまどうし|仲間同士|fellow members, friends together
てきどうし|敵同士|enemies of each other
じょうげかんけい|上下関係|hierarchical relationship
してい|師弟|teacher and pupil
でし|弟子|apprentice, disciple
おんし|恩師|respected former teacher
おしえご|教え子|one's former student
だいとうりょう|大統領|president (of a country)
こくおう|国王|king
そっきん|側近|close aide
かぞくぐるみ|家族ぐるみ|involving the whole family
まちぐるみ|町ぐるみ|involving the whole town
じゅうねんらい|十年来|for the past ten years
らいひん|来賓|distinguished guest
せったい|接待|entertaining (guests, clients)
もてなす||to treat with hospitality
しきたり||tradition, established practice
ふうしゅう|風習|local custom
れんあい|恋愛|romance, love
かたおもい|片思い|one-sided love
こくはく|告白|confession (of love etc.)
うちとける|打ち解ける|to open up, become friendly
みれんがある|未練がある|to have lingering feelings
しゅうちゃく|執着|attachment, fixation
いせい|異性|the opposite sex
もてる||to be popular (with others)
うわき|浮気|cheating (on a partner)
こころがはずむ|心が弾む|one's heart leaps
かこをひきずる|過去を引きずる|to be unable to let go of the past
きりだす|切り出す|to bring up (a topic)
きりあげる|切り上げる|to wrap up, finish
きゅうきょ|急きょ|hastily, at short notice
よほど|余程|very, considerably, must be
どぎまぎ||flustered
さきごろ|先ごろ|recently, the other day
しゅうにん|就任|taking office`,
g:[{"p": "V(て形)＋からというもの（は）", "m": "\"Ever since ~\". After a turning point, a big change has continued until now. It expresses the speaker's strong feeling about the change.", "ex": [["子どもが生まれてからというもの、夜ゆっくり寝たことがない。", "こどもが うまれて からと いう もの、よる ゆっくり ねた ことが ない。", "Ever since our child was born, I haven't had a good night's sleep."], ["彼は日本に来てからというもの、毎日日本語の新聞を読んでいる。", "かれは にほんに きて からと いう もの、まいにち にほんごの しんぶんを よんで いる。", "Ever since he came to Japan, he has read a Japanese newspaper every day."]]}, {"p": "N＋を皮切りに（して）・を皮切りとして", "m": "\"Starting with ~\". The first of a series of events, after which things spread or continue one after another.", "ex": [["東京公演を皮切りに、全国ツアーが始まった。", "とうきょう こうえんを かわきりに、ぜんこく ツアーが はじまった。", "Starting with the Tokyo concert, the nationwide tour began."], ["社長のあいさつを皮切りとして、パーティーが始まった。", "しゃちょうの あいさつを かわきりと して、パーティーが はじまった。", "The party began with the president's greeting."]]}, {"p": "N＋に至るまで", "m": "\"Even down to ~\", \"all the way to ~\". Stresses how wide the range is, often ending with something surprising or small.", "ex": [["この店では、野菜から家具に至るまで、何でも売っている。", "この みせでは、やさいから かぐに いたるまで、なんでも うって いる。", "This shop sells everything, from vegetables right down to furniture."], ["子どもからお年寄りに至るまで、みんながその歌を知っている。", "こどもから おとしよりに いたるまで、みんなが その うたを しって いる。", "Everyone, from children to the elderly, knows that song."]]}, {"p": "N＋を限りに", "m": "\"With ~ as the last time\", \"as of ~\". Something that continued until now ends at that point, often an announcement or a firm decision.", "ex": [["今日を限りに、たばこをやめます。", "きょうを かぎりに、たばこを やめます。", "As of today, I'm quitting smoking."], ["この店は、今月末を限りに閉店いたします。", "この みせは、こんげつまつを かぎりに へいてん いたします。", "This shop will close at the end of this month."]]}],
st:{"t": "祖父と 幼なじみ", "e": "Grandfather and his childhood friend", "s": [["ケンタの祖父には、60年来の幼なじみがいる。", "ケンタの そふには、60ねんらいの おさななじみが いる。", "Kenta's grandfather has a childhood friend he has known for sixty years."], ["二人はライバル同士で、昔はよくけんかもしたそうだ。", "ふたりは ライバルどうしで、むかしは よく けんかも したそうだ。", "They were rivals, and apparently used to fight a lot in the old days."], ["祖父は店を開いてからというもの、ほとんど休まずに働いてきた。", "そふは みせを ひらいて からと いう もの、ほとんど やすまずに はたらいて きた。", "Ever since Grandfather opened his shop, he has worked with hardly a day off."], ["しかし、今年の三月を限りに、店を閉めることになった。", "しかし、ことしの さんがつを かぎりに、みせを しめる ことに なった。", "But he decided to close the shop at the end of March this year."], ["最後の日、幼なじみのスピーチを皮切りに、近所の人たちが次々にお礼を言いに来た。", "さいごの ひ、おさななじみの スピーチを かわきりに、きんじょの ひとたちが つぎつぎに おれいを いいに きた。", "On the last day, starting with the childhood friend's speech, neighbors came one after another to say thank you."], ["店の中は、小さな子どもからお年寄りに至るまで、人でいっぱいだった。", "みせの なかは、ちいさな こどもから おとしよりに いたるまで、ひとで いっぱい だった。", "The shop was packed with people, from small children all the way to the elderly."], ["幼なじみは「おまえとは、家族ぐるみの付き合いだったなあ」と笑った。", "おさななじみは「おまえとは、かぞくぐるみの つきあい だったなあ」と わらった。", "The friend laughed, \"Our whole families were close, weren't they?\""], ["すると祖父が、少し照れながら、昔の話を打ち明けた。", "すると そふが、すこし てれながら、むかしの はなしを うちあけた。", "Then Grandfather, a little embarrassed, shared a story from the past."], ["「若いころ、ぼくたちは二人とも同じ人に片思いしていたんだ」", "「わかい ころ、ぼくたちは ふたりとも おなじ ひとに かたおもい して いたんだ」", "\"When we were young, we both had a crush on the same person.\""], ["「その人が、今のおばあちゃんさ」と幼なじみが言うと、店の中は和やかな笑い声でいっぱいになった。", "「その ひとが、いまの おばあちゃんさ」と おさななじみが いうと、みせの なかは なごやかな わらいごえで いっぱいに なった。", "When the friend said, \"And that person is Grandma now,\" the shop filled with warm laughter."], ["ケンタは、自分もこんな旧友を持ちたいと心から思った。", "ケンタは、じぶんも こんな きゅうゆうを もちたいと こころから おもった。", "Kenta truly wished he could have an old friend like that too."]], "q": [["How long has Grandfather known his childhood friend?", "Sixty years", "Ten years", "Since last March"], ["What did Grandfather decide to do?", "Close his shop", "Open a new shop", "Move to another town"], ["What started the speeches on the last day?", "The childhood friend's speech", "Kenta's speech", "Grandma's speech"], ["Who was the person they both had a crush on?", "Grandma", "Kenta's teacher", "A famous singer"]]},
pq:[["こどもが うまれて からと いう＿＿、よる ゆっくり ねた ことが ない。", "もの", ["もの", "こと", "ところ"], "Ever since our child was born, I haven't had a good night's sleep."], ["とうきょう こうえんを＿＿、ぜんこく ツアーが はじまった。", "かわきりに", ["かわきりに", "かぎりに", "いたるまで"], "Starting with the Tokyo concert, the nationwide tour began."], ["やさいから かぐに＿＿、なんでも うって いる。", "いたるまで", ["いたるまで", "かわきりに", "かぎりに"], "They sell everything, from vegetables right down to furniture."], ["きょうを＿＿、たばこを やめます。", "かぎりに", ["かぎりに", "かわきりに", "いたるまで"], "As of today, I'm quitting smoking."], ["かれとは こどもの ころからの＿＿だ。", "おさななじみ", ["おさななじみ", "でし", "らいひん"], "He's been my childhood friend since we were kids."], ["がいこくからの おきゃくさまを ていねいに＿＿。", "もてなした", ["もてなした", "うちとけた", "きりあげた"], "We entertained our guests from abroad with great care."], ["あたらしい クラスの ともだちとも すぐに＿＿。", "うちとけた", ["うちとけた", "もてなした", "やしなった"], "I quickly became friends with my new classmates."], ["むかしの こいびとに まだ＿＿が ある。", "みれん", ["みれん", "ふうしゅう", "せったい"], "I still have lingering feelings for my old partner."], ["しっぱいは わすれて、きもちを＿＿ましょう。", "きりかえ", ["きりかえ", "きりだし", "うちあけ"], "Let's forget the mistake and change our mindset."], ["そつぎょう して 十年 たっても、＿＿の せんせいに てがみを かく。", "おんし", ["おんし", "そっきん", "はいぐうしゃ"], "Even ten years after graduating, I still write to my old teacher."]]},
93:{v:`とぐ|研ぐ|to wash (rice); to sharpen
ひたす|浸す|to soak
みずけ|水気|moisture
ふきとる|ふき取る|to wipe off
すいとる|吸い取る|to soak up, absorb
ねる|練る|to knead
しみこむ|染み込む|to soak in
にこむ|煮込む|to stew, simmer
ほうりこむ|放り込む|to toss in
そえる|添える|to add, serve alongside
こす||to strain
てぎわ|手際|skill, efficiency
こつ||knack
うでまえ|腕前|skill, ability
そざい|素材|material, ingredient
ぎんみ|吟味|careful selection
めぐみ|恵み|blessing, bounty
めいさん|名産|famous product
とくさん|特産|local specialty
ちゃくしょくりょう|着色料|food coloring
こうしんりょう|香辛料|spice
ちょうみりょう|調味料|seasoning
いんしょく|飲食|eating and drinking
なめる||to lick
しゃぶる||to suck on
かみきる|かみ切る|to bite off
のみこむ|飲み込む|to swallow
すする||to slurp
しゅん|旬|in season
みかく|味覚|sense of taste
ほんかくてき［な］|本格的［な］|authentic, full-scale
ほんば|本場|home (of something), genuine place
あまくち|甘口|mild, sweet
からくち|辛口|hot, dry
あまずっぱい|甘酸っぱい|sweet and sour
なまぐさい|生臭い|smelling of raw fish or meat
こうばしい||fragrant, toasty
こげくさい|焦げ臭い|smelling of something burning
じゅうきょ|住居|residence, housing
やしき|屋敷|mansion
がいかん|外観|exterior, appearance
しょうめい|照明|lighting
こる|凝る|to be particular about
きしむ||to creak
さいけん|再建|rebuilding
ほきょう|補強|reinforcement
かいしゅう|改修|repair, renovation
しゅとけん|首都圏|Tokyo metropolitan area
せいかつけん|生活圏|area of daily life
えいごけん|英語圏|English-speaking world
えんせん|沿線|along a train line
とほ|徒歩|on foot
かまえる|構える|to set up (a home, shop)
とじまり|戸締まり|locking up
きょじゅうしゃ|居住者|resident
くみあい|組合|association, union
けっせい|結成|formation (of a group)
いくじ|育児|childcare
まちのぞむ|待ち望む|to look forward to
しつける||to discipline, teach manners
おむつ||diaper
すこやか［な］|健やか［な］|healthy
そだちざかり|育ち盛り|growing age
たべざかり|食べ盛り|age with a big appetite
はたらきざかり|働き盛り|prime of one's working life
あたまをなやます|頭を悩ます|to rack one's brains, worry
ほうき|放棄|abandonment`,
g:[{"p": "N／V(辞書形)＋といったところだ", "m": "\"It's about ~ at most\", \"roughly ~\". Gives a modest level or amount, saying it's no more than that. Used in speech and essays.", "ex": [["休みといっても、せいぜい二、三日といったところだ。", "やすみと いっても、せいぜい に、さんにちと いった ところだ。", "Even if I get time off, it'll be two or three days at most."], ["ぼくの料理の腕前は、目玉焼きが作れるといったところだ。", "ぼくの りょうりの うでまえは、めだまやきが つくれると いった ところだ。", "My cooking skills go about as far as making a fried egg."]]}, {"p": "V(ない形)＋んばかりだ／んばかりに／んばかりの N", "m": "\"As if about to ~\", \"almost ~\". Something hasn't actually happened, but it looks like it's just about to. A written expression for a strong state.", "ex": [["彼女は今にも泣き出さんばかりの顔をしていた。", "かのじょは いまにも なきださん ばかりの かおを して いた。", "She looked as if she were about to burst into tears."], ["優勝が決まると、観客は会場が割れんばかりの拍手を送った。", "ゆうしょうが きまると、かんきゃくは かいじょうが われん ばかりの はくしゅを おくった。", "When the win was decided, the crowd gave applause loud enough to split the hall."]]}, {"p": "「〜」とばかり（に）", "m": "\"As if to say ~\". Someone doesn't actually say it, but their actions or face show that feeling clearly. Describes another person, not yourself.", "ex": [["子どもは「早く行こう」とばかりに、母の手を引っぱった。", "こどもは「はやく いこう」と ばかりに、ははの てを ひっぱった。", "The child pulled their mother's hand as if to say \"Let's go, quick.\""], ["チャンスとばかりに、彼は自分の意見を話し始めた。", "チャンスと ばかりに、かれは じぶんの いけんを はなしはじめた。", "Seizing it as his chance, he started giving his opinion."]]}, {"p": "V(辞書形)＋ともなく・ともなしに", "m": "\"Without really meaning to ~\", \"absent-mindedly\". You do something without a clear aim. Often the same verb repeats: 見るともなく見る. With a question word, it means \"someone/somewhere, not sure who/where\".", "ex": [["テレビを見るともなく見ていたら、友達が映っていた。", "テレビを みるとも なく みて いたら、ともだちが うつって いた。", "As I was idly watching TV, my friend appeared on screen."], ["どこからともなく、いい匂いがしてきた。", "どこからとも なく、いい においが して きた。", "A nice smell came from somewhere."]]}],
st:{"t": "ユキの 新しい 部屋", "e": "Yuki's new apartment", "s": [["ユキは先月、駅から徒歩5分の部屋に引っ越した。", "ユキは せんげつ、えきから とほ 5ふんの へやに ひっこした。", "Last month Yuki moved into an apartment a five-minute walk from the station."], ["治安のいい静かな町で、ユキはとても気に入っている。", "ちあんの いい しずかな まちで、ユキは とても きに いって いる。", "It's a quiet, safe town, and Yuki likes it very much."], ["日曜日、ハルが引っ越しのお祝いに、旬の野菜を持って遊びに来た。", "にちようび、ハルが ひっこしの おいわいに、しゅんの やさいを もって あそびに きた。", "On Sunday, Haru came over with seasonal vegetables to celebrate the move."], ["「今日は本場の味のカレーを作るよ」とハルは言った。", "「きょうは ほんばの あじの カレーを つくるよ」と ハルは いった。", "\"Today I'll make curry with an authentic taste,\" said Haru."], ["ハルの手際のよさに、ユキはただ見ているだけだった。", "ハルの てぎわの よさに、ユキは ただ みて いる だけ だった。", "Haru worked so skillfully that Yuki could only watch."], ["肉と野菜をじっくり煮込むと、部屋中にこうばしいにおいが広がった。", "にくと やさいを じっくり にこむと、へやじゅうに こうばしい においが ひろがった。", "As the meat and vegetables simmered slowly, a toasty smell filled the room."], ["ユキのおなかは、今にも鳴らんばかりだった。", "ユキの おなかは、いまにも ならん ばかり だった。", "Yuki's stomach was about to growl at any moment."], ["「まだ？」と聞くと、ハルは「もう少し待って」とばかりに笑った。", "「まだ？」と きくと、ハルは「もう すこし まって」と ばかりに わらった。", "When Yuki asked, \"Not yet?\", Haru smiled as if to say \"Wait a little longer.\""], ["窓の外を見るともなく見ていると、雨が降り始めた。", "まどの そとを みるとも なく みて いると、あめが ふりはじめた。", "As Yuki gazed idly out the window, it started to rain."], ["やっとできたカレーは、味がよく染み込んでいて、とてもおいしかった。", "やっと できた カレーは、あじが よく しみこんで いて、とても おいしかった。", "When the curry was finally ready, the flavor had soaked in well and it was delicious."], ["「どうしたらこんなに上手になれるの？」「こつは、急がないことかな」", "「どう したら こんなに じょうずに なれるの？」「こつは、いそがない ことかな」", "\"How can I get this good?\" \"I guess the knack is not to rush.\""], ["ユキの料理の腕前は、まだカップラーメンといったところだ。", "ユキの りょうりの うでまえは、まだ カップラーメンと いった ところだ。", "Yuki's cooking skills are still at about the instant noodle level."], ["「来週は、ユキが作ってね」とハルは楽しそうに言った。", "「らいしゅうは、ユキが つくってね」と ハルは たのしそうに いった。", "\"Next week, you cook, Yuki,\" Haru said cheerfully."]], "q": [["How far is Yuki's apartment from the station?", "Five minutes on foot", "Thirty minutes by bus", "Next to the station"], ["What did Haru bring?", "Seasonal vegetables", "A cake", "Flowers"], ["What did Haru cook?", "Curry", "Udon", "Instant noodles"], ["What does Haru say is the knack of cooking?", "Not rushing", "Using expensive ingredients", "Cooking on high heat"]]},
pq:[["やすみと いっても、せいぜい 二、三日と いった＿＿だ。", "ところ", ["ところ", "もの", "こと"], "Even if I get time off, it'll be two or three days at most."], ["かのじょは いまにも なきださん＿＿の かおを して いた。", "ばかり", ["ばかり", "ところ", "だけ"], "She looked as if she were about to burst into tears."], ["こどもは「はやく いこう」と＿＿、ははの てを ひっぱった。", "ばかりに", ["ばかりに", "ともなく", "いえども"], "The child pulled their mother's hand as if to say \"Let's go, quick.\""], ["テレビを みる＿＿ みて いたら、ともだちが うつって いた。", "ともなく", ["ともなく", "ばかりに", "なり"], "As I was idly watching TV, my friend appeared on screen."], ["ごはんを たく まえに、こめを＿＿。", "とぐ", ["とぐ", "ねる", "こす"], "Wash the rice before cooking it."], ["だいこんに あじが よく＿＿で いる。", "しみこん", ["しみこん", "のみこん", "ほうりこん"], "The flavor has soaked well into the daikon."], ["かのじょは りょうりの＿＿が いいので、すぐに できあがる。", "てぎわ", ["てぎわ", "みかく", "しゅん"], "She cooks efficiently, so the food is ready quickly."], ["この みせの ラーメンは あぶらが すくなくて、＿＿して いる。", "あっさり", ["あっさり", "こってり", "なまぐさく"], "This shop's ramen has little oil and is light."], ["ねる まえに、かならず＿＿を する。", "とじまり", ["とじまり", "ほきょう", "けっせい"], "I always lock up before going to bed."], ["ふうふで かじを＿＿して いる。", "ぶんたん", ["ぶんたん", "ほうき", "ぎんみ"], "The couple shares the housework."]]},
94:{v:`かんせん|感染|infection
たちむかう|立ち向かう|to face, fight against
たちよる|立ち寄る|to stop by
ちょうこう|兆候|sign, symptom
ぜんかい|全快|full recovery
かろう|過労|overwork
はつびょう|発病|onset of illness
じびょう|持病|chronic illness
ふちょう|不調|poor condition
えいようしっちょう|栄養失調|malnutrition
せんてんてき［な］|先天的［な］|congenital
まんせい|慢性|chronic
きゅうせい|急性|acute
かたがこる|肩が凝る|to have stiff shoulders
かんせつ|関節|joint
まぶた||eyelid
こうねつ|高熱|high fever
びねつ|微熱|slight fever
べんぴ|便秘|constipation
じかくしょうじょう|自覚症状|noticeable symptoms
さむけ|寒気|chill
ふくつう|腹痛|stomachache
けいれん||convulsion, cramp
ほっさ|発作|attack, fit
つういん|通院|going to hospital regularly
おうしん|往診|doctor's house call
ちょうしんき|聴診器|stethoscope
てんてき|点滴|IV drip
ちゅうしゃ|注射|injection
しょち|処置|measures, treatment
かいほう|介抱|nursing, care
やわらげる|和らげる|to ease, soften
めんかいしゃぜつ|面会謝絶|no visitors allowed
あんせい|安静|rest, quiet
たもつ|保つ|to keep, maintain
いちょうやく|胃腸薬|stomach medicine
かんぶ|患部|affected area
ぬる|塗る|to apply, paint
ききめ|効き目|effect, efficacy
むすびめ|結び目|knot
きれめ|切れ目|gap, break
ふくさよう|副作用|side effect
ふくしゃちょう|副社長|vice president
こころがける|心掛ける|to make a point of
はやねはやおき|早寝早起き|early to bed, early to rise
すいぶん|水分|water, fluids
ほきゅう|補給|supply, replenishment
しょくせいかつ|食生活|eating habits, diet
がいする|害する|to harm
そこなう|損なう|to damage, harm
ぞうしん|増進|improvement, promotion
とりかえす|取り返す|to get back
ふせっせい|不摂生|unhealthy living
ふけんこう［な］|不健康［な］|unhealthy
からだつき|体つき|build, physique
かおつき|顔つき|facial expression, looks
たいりょく|体力|physical strength
おとろえる|衰える|to weaken, decline
さいぼう|細胞|cell
ろうか|老化|aging`,
g:[{"p": "N／V(ます形)＋ながらに（して）・ながらの N", "m": "\"While still ~\", \"just as it is\", \"from birth\". A state stays the same while something else happens. Set phrases: 生まれながらに, 涙ながらに, 昔ながらの, いながらにして.", "ex": [["この町には、昔ながらの店がたくさん残っている。", "この まちには、むかしながらの みせが たくさん のこって いる。", "Many old-fashioned shops remain in this town."], ["インターネットで、家にいながらにして世界中の人と話せる。", "インターネットで、いえに いながらに して せかいじゅうの ひとと はなせる。", "With the internet, you can talk to people all over the world without leaving home."]]}, {"p": "N の／V(辞書形・ない形)＋きらいがある", "m": "\"Tends to ~\", \"has a bad habit of ~\". Points out an undesirable tendency, often as criticism. Used about others or people in general.", "ex": [["彼は人の話を最後まで聞かないきらいがある。", "かれは ひとの はなしを さいごまで きかない きらいが ある。", "He tends not to listen to people until they finish."], ["最近の若者は、何でもインターネットで調べるきらいがある。", "さいきんの わかものは、なんでも インターネットで しらべる きらいが ある。", "Young people these days tend to look everything up online."]]}, {"p": "N(する動詞)／V(ます形)＋がてら", "m": "\"While doing ~, also ~\". You do one thing and use the chance to do another, like going for a walk and also shopping. The second action is the main purpose.", "ex": [["散歩がてら、パンを買いに行った。", "さんぽがてら、パンを かいに いった。", "I went to buy bread while out for a walk."], ["駅まで友達を送りがてら、本屋に寄った。", "えきまで ともだちを おくりがてら、ほんやに よった。", "While walking my friend to the station, I stopped by a bookshop."]]}, {"p": "N(する動詞)＋かたがた", "m": "\"While also ~\", \"as well as ~\". Formal; often in letters and business, with nouns like お礼, ご報告, ごあいさつ, お見舞い.", "ex": [["先日のお礼かたがた、ごあいさつに伺いました。", "せんじつの おれいかたがた、ごあいさつに うかがいました。", "I came to greet you and also to thank you for the other day."], ["ご報告かたがた、お手紙を差し上げます。", "ごほうこくかたがた、おてがみを さしあげます。", "I'm writing to you to report, and also to send my regards."]]}],
st:{"t": "店長の 入院", "e": "The manager in the hospital", "s": [["店長は、何でも一人でやろうとするきらいがある。", "てんちょうは、なんでも ひとりで やろうと する きらいが ある。", "The manager tends to try to do everything alone."], ["「わたしは生まれながらに体が頑丈なんだ」と言って、毎日夜遅くまで働いていた。", "「わたしは うまれながらに からだが がんじょうなんだ」と いって、まいにち よる おそくまで はたらいて いた。", "Saying, \"I've been sturdy since the day I was born,\" the manager worked late every night."], ["ある日、店長は店で急に具合が悪くなって、病院に運ばれた。", "ある ひ、てんちょうは みせで きゅうに ぐあいが わるく なって、びょういんに はこばれた。", "One day, the manager suddenly fell ill at the shop and was taken to the hospital."], ["医者の話では、過労が原因で、しばらく安静を保つ必要があるそうだ。", "いしゃの はなしでは、かろうが げんいんで、しばらく あんせいを たもつ ひつようが あるそうだ。", "According to the doctor, it was caused by overwork, and the manager needs to rest for a while."], ["ハルは、買い物がてら、病院に立ち寄った。", "ハルは、かいものがてら、びょういんに たちよった。", "Haru stopped by the hospital while out shopping."], ["店長は点滴をしながら、少し疲れた顔つきで寝ていた。", "てんちょうは てんてきを しながら、すこし つかれた かおつきで ねて いた。", "The manager was lying on an IV drip, looking a little tired."], ["「店のことは心配しないでください。みんなで分担していますから」とハルは言った。", "「みせの ことは しんぱい しないで ください。みんなで ぶんたん して いますから」と ハルは いった。", "\"Don't worry about the shop. We're all sharing the work,\" said Haru."], ["店長は「みんなに迷惑をかけて、申し訳ない」と小さな声で言った。", "てんちょうは「みんなに めいわくを かけて、もうしわけない」と ちいさな こえで いった。", "\"I'm sorry for causing everyone trouble,\" the manager said in a small voice."], ["一週間後、ケンタはお見舞いのお礼かたがた、店長の家を訪ねた。", "いっしゅうかんご、ケンタは おみまいの おれいかたがた、てんちょうの いえを たずねた。", "A week later, Kenta visited the manager's home, also to return thanks for a get-well gift."], ["店長は「これからは早寝早起きを心掛けて、無理はしないよ」と笑った。", "てんちょうは「これからは はやねはやおきを こころがけて、むりは しないよ」と わらった。", "The manager laughed, \"From now on I'll keep early hours and not overdo it.\""], ["体力を取り戻した店長は、また元気に店に立っている。", "たいりょくを とりもどした てんちょうは、また げんきに みせに たって いる。", "Having regained their strength, the manager is back at the shop, full of energy."], ["でも、ときどきまた一人で全部やろうとするので、ハルはいつも気をつけて見ている。", "でも、ときどき また ひとりで ぜんぶ やろうと するので、ハルは いつも きを つけて みて いる。", "But the manager still sometimes tries to do everything alone, so Haru always keeps an eye on them."]], "q": [["What bad habit does the manager have?", "Trying to do everything alone", "Arriving late", "Forgetting things"], ["Why did the manager get sick?", "Overwork", "Bad food", "A cold from the rain"], ["When did Haru go to the hospital?", "While out shopping", "After closing the shop", "Early in the morning"], ["What does the manager promise to do?", "Keep early hours and not overdo it", "Close the shop", "Hire a new cook"]]},
pq:[["この まちには、むかし＿＿の みせが たくさん のこって いる。", "ながら", ["ながら", "がてら", "かたがた"], "Many old-fashioned shops remain in this town."], ["かれは ひとの はなしを さいごまで きかない＿＿が ある。", "きらい", ["きらい", "ところ", "おそれ"], "He tends not to listen to people until they finish."], ["さんぽ＿＿、パンを かいに いった。", "がてら", ["がてら", "かたがた", "ながら"], "I went to buy bread while out for a walk."], ["せんじつの おれい＿＿、ごあいさつに うかがいました。", "かたがた", ["かたがた", "がてら", "ながら"], "I came to greet you and also to thank you for the other day."], ["いしゃに しばらく＿＿に するように いわれた。", "あんせい", ["あんせい", "かろう", "ほっさ"], "The doctor told me to rest quietly for a while."], ["この くすりは＿＿が つよいので、のみすぎに ちゅうい して ください。", "ふくさよう", ["ふくさよう", "ききめ", "ちょうこう"], "This medicine has strong side effects, so be careful not to take too much."], ["けんこうの ために、はやねはやおきを＿＿いる。", "こころがけて", ["こころがけて", "うったえて", "おとろえて"], "I make a point of keeping early hours for my health."], ["としを とって、たいりょくが＿＿きた。", "おとろえて", ["おとろえて", "とりもどして", "たもって"], "As I've gotten older, my strength has declined."], ["かんぶに くすりを＿＿ください。", "ぬって", ["ぬって", "さすって", "たもって"], "Please apply the medicine to the affected area."], ["ねぶそくや ふせっせいは けんこうを＿＿。", "そこなう", ["そこなう", "ぞうしん する", "いじ する"], "Lack of sleep and unhealthy habits damage your health."]]},
95:{v:`ぶんげい|文芸|literature and the arts
ちょしょ|著書|book (written by someone)
どくそうてき［な］|独創的［な］|original, creative
げんぶん|原文|original text
やく|訳|translation
し|詩|poem
ろうどく|朗読|reading aloud, recitation
しょひょう|書評|book review
かんこう|刊行|publication
ちょうへんしょうせつ|長編小説|novel (long)
ぎきょく|戯曲|play, drama script
ぶんこぼん|文庫本|pocket paperback
しんしょ|新書|small-format nonfiction paperback
しょはん|初版|first edition
かいていばん|改訂版|revised edition
だいさんぱん|第三版|third edition
たいぼう|待望|long-awaited
しんかん|新刊|new book, new publication
じゅうこう［な］|重厚［な］|deep and stately, profound
けいかい［な］|軽快［な］|light and lively
ひとすじ|一筋|single-minded devotion
うちこむ|打ち込む|to devote oneself to
いきごむ|意気込む|to be eager, be fired up
ひびく|響く|to ring out, resound
はんきょう|反響|echo; response
がくふ|楽譜|sheet music, score
いっせつ|一節|passage, verse
くちずさむ|口ずさむ|to hum
せいだい［な］|盛大［な］|grand, magnificent
はくしゅ|拍手|applause
わきあがる|沸き上がる|to well up, surge
さくふう|作風|artistic style
せんさい［な］|繊細［な］|delicate, sensitive
びょうしゃ|描写|depiction, description
そうだい［な］|壮大［な］|magnificent, grand
けんちくぶつ|建築物|building, structure
がろう|画廊|art gallery
こてん|個展|solo exhibition
しゅげい|手芸|handicrafts
おりもの|織物|textile, woven fabric
ししゅう|刺しゅう|embroidery
とうげい|陶芸|ceramic art, pottery
せいこう［な］|精巧［な］|exquisite, elaborate
ちょうこく|彫刻|sculpture
さくしゃ|作者|author, artist
くみとる|くみ取る|to understand, take into account
たしなむ||to practice (as a hobby or accomplishment)
いける|生ける|to arrange (flowers)
オペラ||opera
かんせん|観戦|watching a game
かんきゃくせき|観客席|spectators' seats, stands
きゃくせき|客席|seats (for the audience)
せいえん|声援|cheering
きやく|規約|rules, terms
きてい|規定|regulation
せんじゅつ|戦術|tactics
たくみ［な］|巧み［な］|skillful
こうみょう［な］|巧妙［な］|ingenious, clever
さくせん|作戦|strategy, plan of action
せいする|制する|to win, gain control of
けっそく|結束|unity
れんたい|連帯|solidarity
ふしん|不振|slump, poor results
ゆうぼう［な］|有望［な］|promising
いくせい|育成|training, fostering
ようせい|養成|training, cultivation
あっしょう|圧勝|overwhelming victory
かんぱい|完敗|complete defeat
はんげき|反撃|counterattack
きょうごう|強豪|powerful opponent, strong team
けんとう|健闘|putting up a good fight
ふんとう|奮闘|hard struggle, fighting all out
まかす|負かす|to defeat
あっとう|圧倒|overwhelming
びじゅつてん|美術展|art exhibition
しゅってん|出展|exhibiting (at a show)
そうさく|創作|creation, creative work
いっしんに|一心に|wholeheartedly
がらんと||empty, deserted
ぱらぱら||flipping (pages); sprinkling`,
g:[{"p": "N の／V(辞書形)＋かたわら", "m": "\"Alongside ~\", \"while also ~\". Someone has a main job or role and does something else on the side over a long period. Not used for one short moment (use ながら for that).", "ex": [["彼は会社で働くかたわら、小説を書いている。", "かれは かいしゃで はたらく かたわら、しょうせつを かいて いる。", "Alongside his office job, he writes novels."], ["母は子育てのかたわら、陶芸を続けてきた。", "ははは こそだての かたわら、とうげいを つづけて きた。", "My mother kept doing pottery alongside raising children."]]}, {"p": "N＋をおいて（ほかに〜ない）", "m": "\"Apart from ~, there is no one/nothing else\". Strong praise: N is the only suitable choice. Usually followed by ほかに〜ない or いない.", "ex": [["このチームをまとめられるのは、彼をおいてほかにいない。", "この チームを まとめられるのは、かれを おいて ほかに いない。", "Apart from him, there is no one who can pull this team together."], ["日本の伝統的な織物を学ぶなら、この町をおいてほかにない。", "にほんの でんとうてきな おりものを まなぶなら、この まちを おいて ほかに ない。", "If you want to learn traditional Japanese textiles, there is no place but this town."]]}, {"p": "N＋ならでは（の N）", "m": "\"Unique to ~\", \"that only ~ could do\". Praises something special that only that person, place or thing has. Often ならではの N or N ならではだ.", "ex": [["この繊細な描写は、あの作者ならではだ。", "この せんさいな びょうしゃは、あの さくしゃ ならではだ。", "This delicate depiction is something only that artist could do."], ["京都ならではの景色を楽しんだ。", "きょうと ならではの けしきを たのしんだ。", "I enjoyed scenery that you can only see in Kyoto."]]}],
st:{"t": "ユキの 個展", "e": "Yuki's solo exhibition", "s": [["ユキは会社で働くかたわら、10年間陶芸に打ち込んできた。", "ユキは かいしゃで はたらく かたわら、10ねんかん とうげいに うちこんで きた。", "Alongside her office job, Yuki has devoted herself to pottery for 10 years."], ["今月、町の小さな画廊で、初めての個展を開くことになった。", "こんげつ、まちの ちいさな がろうで、はじめての こてんを ひらく ことに なった。", "This month, she decided to hold her first solo exhibition at a small gallery in town."], ["初日の朝、画廊はがらんとしていて、ユキは少し落ち込んでいた。", "しょにちの あさ、がろうは がらんと して いて、ユキは すこし おちこんで いた。", "On the morning of the first day, the gallery was empty, and Yuki felt a little down."], ["そこへハルが、山田さんと森先生を連れて来た。", "そこへ ハルが、やまださんと もりせんせいを つれて きた。", "Just then, Haru came, bringing Yamada and Professor Mori."], ["森先生は作品を一つ一つ手に取って、ゆっくり鑑賞した。", "もりせんせいは さくひんを ひとつ ひとつ てに とって、ゆっくり かんしょうした。", "Professor Mori picked up each piece one by one and looked at it slowly."], ["「この温かい色は、手作りならではだね」と先生は言った。", "「この あたたかい いろは、てづくり ならではだね」と せんせいは いった。", "\"This warm color is something only handmade work has,\" the professor said."], ["山田さんは、大胆な作風の大きな皿が気に入ったようだ。", "やまださんは、だいたんな さくふうの おおきな さらが きに いった ようだ。", "Yamada seemed to like a large plate in a bold style."], ["ハルは、小さな茶わんの繊細な形から、ユキの意図を読み取ろうとした。", "ハルは、ちいさな ちゃわんの せんさいな かたちから、ユキの いとを よみとろうと した。", "Haru tried to read Yuki's intention from the delicate shape of a small tea bowl."], ["「茶道をたしなむ人に使ってほしくて作ったの」とユキは説明した。", "「さどうを たしなむ ひとに つかって ほしくて つくったの」と ユキは せつめいした。", "\"I made it hoping someone who practices the tea ceremony would use it,\" Yuki explained."], ["午後になると、客が次々に来て、画廊はにぎやかになった。", "ごごに なると、きゃくが つぎつぎに きて、がろうは にぎやかに なった。", "In the afternoon, visitors came one after another, and the gallery became lively."], ["「こんなやさしい作品が作れるのは、ユキをおいてほかにいないよ」とハルは言った。", "「こんな やさしい さくひんが つくれるのは、ユキを おいて ほかに いないよ」と ハルは いった。", "\"No one but Yuki could make such gentle work,\" Haru said."], ["ユキは、次の個展に向けて、もう新しい作品に意気込んでいる。", "ユキは、つぎの こてんに むけて、もう あたらしい さくひんに いきごんで いる。", "Yuki is already fired up about new work for her next exhibition."]], "q": [["What does Yuki do besides her office job?", "Pottery", "Painting", "Embroidery"], ["How did Yuki feel on the first morning?", "A little down, because the gallery was empty", "Excited, because many people came", "Tired, because she worked late"], ["What did Professor Mori say about the warm color?", "Only handmade work has it", "It was too dark", "It looked like a famous artist's work"], ["Who did Yuki hope would use the small tea bowl?", "People who practice the tea ceremony", "Children", "Restaurant owners"]]},
pq:[["かれは かいしゃで はたらく＿＿、しょうせつを かいて いる。", "かたわら", ["かたわら", "をおいて", "ならでは"], "Alongside his office job, he writes novels."], ["この チームを まとめられるのは、かれ＿＿ ほかに いない。", "をおいて", ["をおいて", "ならでは", "かたわら"], "Apart from him, there is no one who can pull this team together."], ["この せんさいな びょうしゃは、あの さくしゃ＿＿だ。", "ならでは", ["ならでは", "をおいて", "かたわら"], "This delicate depiction is something only that artist could do."], ["ははは こそだての＿＿、とうげいを つづけて きた。", "かたわら", ["かたわら", "ならでは", "をおいて"], "My mother kept doing pottery alongside raising children."], ["きょうと＿＿の けしきを たのしんだ。", "ならでは", ["ならでは", "かたわら", "をおいて"], "I enjoyed scenery that you can only see in Kyoto."], ["この しごとを たのめるのは、あなたを＿＿ ほかに いません。", "おいて", ["おいて", "かぎり", "よそに"], "There is no one but you I can ask to do this job."], ["かのじょは だいがくで おしえる＿＿、オペラを うたって いる。", "かたわら", ["かたわら", "ならでは", "しだい"], "Alongside teaching at a university, she sings opera."], ["てづくり＿＿の あたたかさが ある。", "ならでは", ["ならでは", "をおいて", "かたわら"], "It has a warmth only handmade things have."], ["かいぎの ばしょは、この ホテルを＿＿ ほかに ない。", "おいて", ["おいて", "ならでは", "かたわら"], "There is no place but this hotel for the meeting."], ["ちちは しごとの＿＿、こどもたちに サッカーを おしえて いる。", "かたわら", ["かたわら", "をおいて", "ならでは"], "Alongside his work, my father teaches kids soccer."]]},
96:{v:`ちゅうとうきょういく|中等教育|secondary education
ちゅうこういっかん|中高一貫|combined junior and senior high
ちゅうこういっかんこう|中高一貫校|combined junior and senior high school
だんしこう|男子校|boys' school
じょしこう|女子校|girls' school
だんじょきょうがく|男女共学|coeducation
こうとうきょういく|高等教育|higher education
よねんせいだいがく|四年制大学|four-year university
よねんせい|四年制|four-year system
かいいんせい|会員制|membership system
よやくせい|予約制|reservation system
たんきだいがく|短期大学|junior college
たんだい|短大|junior college (short form)
よびこう|予備校|college prep school
こうふう|校風|school culture, ethos
ほしゅてき［な］|保守的［な］|conservative
かくしんてき［な］|革新的［な］|progressive, innovative
げんかく［な］|厳格［な］|strict
リベラル［な］||liberal
ゼミ||seminar
ちょうこう|聴講|auditing (a class)
ひっしゅうかもく|必修科目|required subject
せんたくかもく|選択科目|elective subject
ぶんけん|文献|literature, documents
こうどく|講読|reading and studying (texts)
しつぎおうとう|質疑応答|questions and answers
かてい|課程|course, program
がくし|学士|bachelor's degree
しゅうし|修士|master's degree
はくし|博士|doctorate
ひっきしけん|筆記試験|written exam
こうじゅつしけん|口述試験|oral exam
じつぎしけん|実技試験|practical exam
がっこうせいかつ|学校生活|school life
がくせいせいかつ|学生生活|student life
もはんてき［な］|模範的［な］|model, exemplary
じゅよ|授与|awarding, conferring
にゅうがくきん|入学金|enrollment fee
めんじょ|免除|exemption
がくひ|学費|school expenses
きゅうがく|休学|leave of absence from school
ひこう|非行|delinquency
せんこうけんきゅう|先行研究|previous studies
せんもんようご|専門用語|technical term
ていぎ|定義|definition
じっせんてき［な］|実践的［な］|practical
るいすい|類推|inference by analogy
けんい|権威|authority
がくせつ|学説|theory
プレゼンテーション||presentation
かじょうがき|箇条書き|itemized list, bullet points
まえがき|前書き|preface
たてがき|縦書き|vertical writing
よこがき|横書き|horizontal writing
まごつく||to get flustered
かんけつ［な］|簡潔［な］|concise
ゆうえき［な］|有益［な］|useful, beneficial
してき|指摘|pointing out
どうきゅうせい|同級生|classmate
かがいかつどう|課外活動|extracurricular activities
ボランティアかつどう|ボランティア活動|volunteer activities
クラブかつどう|クラブ活動|club activities
しゅうがくりょこう|修学旅行|school trip
きゅうゆう|級友|classmate
ざつだん|雑談|chat, small talk
どうそうかい|同窓会|alumni reunion
えんえん|延々|on and on`,
g:[{"p": "N／普通形（N・なである）＋にとどまらず", "m": "\"Not only ~ but (it goes further)\". Something does not stay within a limit and spreads wider. Often used with ～まで, ～にも.", "ex": [["その問題は国内にとどまらず、世界中で話題になった。", "その もんだいは こくないに とどまらず、せかいじゅうで わだいに なった。", "That problem became a topic not only in Japan but all over the world."], ["森先生の講義は、学生にとどまらず、町の人にも人気がある。", "もりせんせいの こうぎは、がくせいに とどまらず、まちの ひとにも にんきが ある。", "Professor Mori's lectures are popular not only with students but with people in town too."]]}, {"p": "N＋はおろか", "m": "\"Let alone ~\", \"not to mention ~\". The first thing is obviously true (usually in a negative sense), and even the second, more basic thing is true. Often with も・さえ・まで. Has a feeling of surprise or complaint.", "ex": [["忙しくて、旅行はおろか、休みの日もない。", "いそがしくて、りょこうは おろか、やすみの ひも ない。", "I'm so busy I don't even have a day off, let alone a trip."], ["彼は英語はおろか、日本語の文献さえ読まない。", "かれは えいごは おろか、にほんごの ぶんけんさえ よまない。", "He doesn't even read Japanese literature, let alone English."]]}, {"p": "N＋もさることながら", "m": "\"~ is of course (important/good), but ~ even more\". Admits the first point and adds a second point that matters more. Formal, often in praise.", "ex": [["この学校は、授業もさることながら、課外活動が充実している。", "この がっこうは、じゅぎょうも さることながら、かがいかつどうが じゅうじつして いる。", "This school's classes are good of course, but its extracurricular activities are even richer."], ["発表は、内容もさることながら、話し方が大切だ。", "はっぴょうは、ないようも さることながら、はなしかたが たいせつだ。", "In a presentation, content matters of course, but the way you speak matters even more."]]}],
st:{"t": "ケンタの ゼミ発表", "e": "Kenta's seminar presentation", "s": [["ケンタは大学院の修士課程で、森先生のゼミにいる。", "ケンタは だいがくいんの しゅうし かていで、もりせんせいの ゼミに いる。", "Kenta is in a master's program at graduate school, in Professor Mori's seminar."], ["来週、ゼミで初めての発表をすることになった。", "らいしゅう、ゼミで はじめての はっぴょうを する ことに なった。", "Next week, he is giving his first presentation in the seminar."], ["ケンタは先行研究を参照しながら、発表の手順を箇条書きにした。", "ケンタは せんこう けんきゅうを さんしょう しながら、はっぴょうの てじゅんを かじょうがきに した。", "Referring to previous studies, Kenta listed the steps of his presentation as bullet points."], ["でも、忙しくて、練習はおろか、寝る時間もなかった。", "でも、いそがしくて、れんしゅうは おろか、ねる じかんも なかった。", "But he was so busy he didn't even have time to sleep, let alone practice."], ["本番の日、ケンタは緊張してまごついてしまった。", "ほんばんの ひ、ケンタは きんちょうして まごついて しまった。", "On the day itself, Kenta got nervous and flustered."], ["専門用語の定義を忘れて、言葉が出てこなかった。", "せんもん ようごの ていぎを わすれて、ことばが でて こなかった。", "He forgot the definition of a technical term, and the words wouldn't come out."], ["それでも、質疑応答では同級生のミナミが助けてくれた。", "それでも、しつぎ おうとうでは どうきゅうせいの ミナミが たすけて くれた。", "Even so, his classmate Minami helped him during the Q&A."], ["森先生は「内容もさることながら、話し方をもっと簡潔にしよう」と指摘した。", "もりせんせいは「ないようも さることながら、はなしかたを もっと かんけつに しよう」と してきした。", "Professor Mori pointed out, \"The content matters of course, but let's make the way you speak more concise.\""], ["ケンタは「せっかくの準備が台無しだ」と落ち込んだ。", "ケンタは「せっかくの じゅんびが だいなしだ」と おちこんだ。", "Kenta felt down, saying, \"All my preparation went to waste.\""], ["でも先生は「君の研究はゼミにとどまらず、学会でも発表できる」と言ってくれた。", "でも せんせいは「きみの けんきゅうは ゼミに とどまらず、がっかいでも はっぴょう できる」と いって くれた。", "But the professor said, \"Your research could be presented not only in the seminar but at an academic conference too.\""], ["その言葉に、ケンタはつくづく学問の楽しさを感じた。", "その ことばに、ケンタは つくづく がくもんの たのしさを かんじた。", "At those words, Kenta deeply felt the joy of scholarship."], ["次の発表に向けて、ケンタはもう練習を始めている。", "つぎの はっぴょうに むけて、ケンタは もう れんしゅうを はじめて いる。", "Kenta has already started practicing for his next presentation."]], "q": [["What program is Kenta in?", "A master's program at graduate school", "A four-year university program", "A vocational school"], ["Why couldn't Kenta practice?", "He was too busy to even sleep", "He was sick", "He lost his notes"], ["Who helped Kenta during the Q&A?", "Minami", "Akira", "Yamada"], ["What did Professor Mori say about Kenta's research?", "It could be presented at an academic conference too", "It needed to be started again", "It was too short"]]},
pq:[["その もんだいは こくないに＿＿、せかいじゅうで わだいに なった。", "とどまらず", ["とどまらず", "おろか", "さることながら"], "That problem became a topic not only in Japan but all over the world."], ["いそがしくて、りょこうは＿＿、やすみの ひも ない。", "おろか", ["おろか", "とどまらず", "さることながら"], "I don't even have a day off, let alone a trip."], ["この がっこうは、じゅぎょうも＿＿、かがいかつどうが じゅうじつして いる。", "さることながら", ["さることながら", "おろか", "とどまらず"], "This school's classes are good of course, but its extracurricular activities are even richer."], ["かれは えいごは＿＿、にほんごの ぶんけんさえ よまない。", "おろか", ["おろか", "ながら", "かぎり"], "He doesn't even read Japanese literature, let alone English."], ["はっぴょうは、ないようも＿＿、はなしかたが たいせつだ。", "さることながら", ["さることながら", "とどまらず", "おろか"], "In a presentation, content matters of course, but the way you speak matters even more."], ["もりせんせいの こうぎは、がくせいに＿＿、まちの ひとにも にんきが ある。", "とどまらず", ["とどまらず", "おろか", "さることながら"], "Professor Mori's lectures are popular not only with students but with people in town too."], ["かぜで、がっこうは＿＿、トイレに いくのも たいへんだった。", "おろか", ["おろか", "とどまらず", "かたわら"], "With a cold, even going to the toilet was hard, let alone school."], ["この みせは、あじも＿＿、ねだんの やすさが うれしい。", "さることながら", ["さることながら", "おろか", "をおいて"], "This shop's taste is good of course, but its low prices are even nicer."], ["かれの かつどうは スポーツに＿＿、げいじゅつにも ひろがって いる。", "とどまらず", ["とどまらず", "おろか", "ならでは"], "His activities are not limited to sports but extend to the arts too."], ["わたしは かんじは＿＿、ひらがなも まだ かけない。", "おろか", ["おろか", "さることながら", "とどまらず"], "I can't even write hiragana yet, let alone kanji."]]},
97:{v:`てがける|手掛ける|to handle, take on
いたく|委託|entrusting, outsourcing
はかどる||to make progress
じゅんちょう［な］|順調［な］|smooth, going well
とりかかる|取り掛かる|to get started on
やくしょく|役職|managerial position
しゅにん|主任|chief, person in charge
かかりちょう|係長|subsection chief
じちょう|次長|deputy department head
とりしまりやく|取締役|board director
じょうきん|常勤|full-time
ひじょうきん|非常勤|part-time, non-permanent
せいき|正規|regular
ひせいき|非正規|non-regular
ぶしょ|部署|department, section
セクション||section
きかく|企画|planning
こうほう|広報|public relations
けいり|経理|accounting
おもむく|赴く|to go (to a place)
こうほうぶ|広報部|PR department
きかくぶ|企画部|planning department
てんにん|転任|transfer (to a new post)
ほうしゅう|報酬|fee, remuneration
たぼう［な］|多忙［な］|very busy
きわめる|極める|to reach the extreme of
しょうてん|商店|shop, store
いとなむ|営む|to run (a business)
きんぞく|勤続|continuous service
ふけいき|不景気|slow economy
ふきょう|不況|recession
けんじ|検事|public prosecutor
さいばんかん|裁判官|judge
けいさつかん|警察官|police officer
がいこうかん|外交官|diplomat
しかい|歯科医|dentist
じょさんし|助産師|midwife
かんごし|看護師|nurse
かいごふくしし|介護福祉士|certified care worker
かいごし|介護士|care worker
どぼく|土木|civil engineering
けんちくし|建築士|architect
ぎし|技師|engineer
そうりょ|僧侶|Buddhist monk
かんぬし|神主|Shinto priest
しんぷ|神父|Catholic priest
ぼくし|牧師|pastor
かいけいし|会計士|accountant
ぜいりし|税理士|tax accountant
しょうぼうし|消防士|firefighter
じつぎょうか|実業家|businessperson
とうしか|投資家|investor
しほんか|資本家|capitalist
コンサルタント||consultant
うらないし|占い師|fortune-teller
たんてい|探偵|detective
かせいふ|家政婦|housekeeper
いたまえ|板前|Japanese-cuisine chef
こうぼ|公募|open recruitment
きゅうじんこうこく|求人広告|job ad
そうふ|送付|sending
さいようしけん|採用試験|employment exam
とっぱ|突破|breaking through, passing
やとう|雇う|to hire
せいしゃいん|正社員|regular employee
けいやくしゃいん|契約社員|contract employee
ちゃくちゃくと|着々と|steadily
まっしぐら||headlong, straight ahead
ふせい|不正|fraud, wrongdoing
そっこく|即刻|immediately`,
g:[{"p": "V(辞書形)／N＋なり、V(辞書形)／N＋なり", "m": "\"Either ~ or ~ (or something like that)\". Gives two examples as possible choices, often in advice or a request. Not used about the past.", "ex": [["分からないことがあったら、先輩に聞くなり、本で調べるなりしなさい。", "わからない ことが あったら、せんぱいに きくなり、ほんで しらべるなり しなさい。", "If there's something you don't understand, ask a senior or look it up in a book."], ["休みの日は、映画なり買い物なり、好きなことをしたらいい。", "やすみの ひは、えいがなり かいものなり、すきな ことを したら いい。", "On your day off, you should do what you like, a movie or shopping, say."]]}, {"p": "N＋であれ、N＋であれ／N＋であろうと、N＋であろうと", "m": "\"Whether it's ~ or ~\". Whichever of the two (or any case), the result is the same. Formal. Also N であれ alone = \"even if it's N\".", "ex": [["正社員であれ、契約社員であれ、仕事の責任は同じだ。", "せいしゃいん であれ、けいやく しゃいん であれ、しごとの せきにんは おなじだ。", "Whether you're a regular employee or a contract employee, the responsibility of the job is the same."], ["社長であろうと、新人であろうと、ルールは守らなければならない。", "しゃちょう であろうと、しんじん であろうと、ルールは まもらなければ ならない。", "Whether you're the company president or a new hire, you must follow the rules."]]}, {"p": "N＋といい、N＋といい", "m": "\"Both in ~ and in ~\", \"whether you look at ~ or ~\". Picks two points as examples to give an overall judgment (praise or criticism) about one thing.", "ex": [["この店は、味といい、値段といい、文句なしだ。", "この みせは、あじと いい、ねだんと いい、もんく なしだ。", "This restaurant is perfect, both in taste and in price."], ["今日は、天気といい、景色といい、最高の一日だった。", "きょうは、てんきと いい、けしきと いい、さいこうの いちにち だった。", "Today was the best day, both the weather and the scenery."]]}],
st:{"t": "アキラの 採用試験", "e": "Akira's employment exam", "s": [["アキラは、ある会社で契約社員として働いている。", "アキラは、ある かいしゃで けいやく しゃいん として はたらいて いる。", "Akira works at a company as a contract employee."], ["仕事は多忙を極めているが、着々とこなしている。", "しごとは たぼうを きわめて いるが、ちゃくちゃくと こなして いる。", "The work is extremely busy, but Akira is handling it steadily."], ["ある日、会社が正社員を公募しているという話を聞いた。", "ある ひ、かいしゃが せいしゃいんを こうぼして いると いう はなしを きいた。", "One day, Akira heard that the company was openly recruiting regular employees."], ["「契約社員であれ正社員であれ、仕事は同じだよ」と言う人もいた。", "「けいやく しゃいん であれ せいしゃいん であれ、しごとは おなじだよ」と いう ひとも いた。", "Some people said, \"Whether you're a contract employee or a regular one, the work is the same.\""], ["でも、アキラはもっと大きな企画を手掛けたかった。", "でも、アキラは もっと おおきな きかくを てがけたかった。", "But Akira wanted to take on bigger projects."], ["課長に相談すると、「先輩に聞くなり、本を読むなりして準備しなさい」と言われた。", "かちょうに そうだんすると、「せんぱいに きくなり、ほんを よむなり して じゅんび しなさい」と いわれた。", "When Akira asked the section chief, the answer was, \"Prepare by asking a senior or reading some books.\""], ["アキラはすぐに履歴書を送付して、試験の準備に取り掛かった。", "アキラは すぐに りれきしょを そうふして、しけんの じゅんびに とりかかった。", "Akira sent a résumé right away and got started on preparing for the exam."], ["仕事をおろそかにしないように、毎朝早く起きて勉強した。", "しごとを おろそかに しない ように、まいあさ はやく おきて べんきょうした。", "So as not to neglect work, Akira got up early every morning to study."], ["勉強は思ったよりはかどって、面接にも自信が持てた。", "べんきょうは おもった より はかどって、めんせつにも じしんが もてた。", "The studying went better than expected, and Akira felt confident about the interview too."], ["そして、アキラは見事に採用試験を突破した。", "そして、アキラは みごとに さいよう しけんを とっぱした。", "And Akira splendidly passed the employment exam."], ["部長は「君の仕事は、速さといい、正確さといい、文句なしだ」とほめた。", "ぶちょうは「きみの しごとは、はやさと いい、せいかくさと いい、もんく なしだ」と ほめた。", "The department head praised Akira: \"Your work is perfect, both in speed and accuracy.\""], ["来月から、アキラは企画部の正社員として働く。", "らいげつ から、アキラは きかくぶの せいしゃいん として はたらく。", "From next month, Akira will work as a regular employee in the planning department."]], "q": [["What was Akira's job at first?", "A contract employee", "A temp agency worker", "A part-time cook"], ["What advice did the section chief give?", "Prepare by asking a senior or reading books", "Quit the company", "Wait until next year"], ["Why did Akira get up early every morning?", "To study without neglecting work", "To go running", "To clean the office"], ["Which department will Akira join?", "The planning department", "The sales department", "The accounting department"]]},
pq:[["わからない ことが あったら、せんぱいに きく＿＿、ほんで しらべる＿＿ しなさい。", "なり", ["なり", "であれ", "といい"], "If there's something you don't understand, ask a senior or look it up in a book."], ["せいしゃいん＿＿、けいやく しゃいん＿＿、しごとの せきにんは おなじだ。", "であれ", ["であれ", "なり", "といい"], "Whether a regular or a contract employee, the responsibility is the same."], ["この みせは、あじ＿＿、ねだん＿＿、もんく なしだ。", "といい", ["といい", "であれ", "なり"], "This restaurant is perfect, both in taste and in price."], ["しゃちょう＿＿、しんじん＿＿、ルールは まもらなければ ならない。", "であろうと", ["であろうと", "といい", "なり"], "Whether president or new hire, you must follow the rules."], ["きょうは、てんき＿＿、けしき＿＿、さいこうの いちにち だった。", "といい", ["といい", "なり", "であれ"], "Today was the best day, both the weather and the scenery."], ["やすみの ひは、えいが＿＿ かいもの＿＿、すきな ことを したら いい。", "なり", ["なり", "といい", "であろうと"], "On your day off, do what you like, a movie or shopping, say."], ["こども＿＿ おとな＿＿、ルールは おなじです。", "であれ", ["であれ", "といい", "なり"], "Whether child or adult, the rules are the same."], ["かれは、かお＿＿、せいかく＿＿、ちちおやに そっくりだ。", "といい", ["といい", "であれ", "なり"], "He is just like his father, both in looks and in personality."], ["いそがしいなら、でんわする＿＿ メールする＿＿ して ください。", "なり", ["なり", "であれ", "といい"], "If you're busy, please call or email."], ["どんな しごと＿＿、ぜんりょくで とりくむ べきだ。", "であれ", ["であれ", "といい", "なり"], "Whatever the job, you should tackle it with all your strength."]]},
98:{v:`インターネット||Internet
どうが|動画|video
ウェブサイト||website
ホームページ||homepage, website
ブログ||blog
けいじばん|掲示板|bulletin board
でんしけいじばん|電子掲示板|online bulletin board
かきこみ|書き込み|posted comment
とうこう|投稿|posting, contribution
こうどく|購読|subscription
そうかん|創刊|launch (of a publication)
はんばいぶすう|販売部数|copies sold, circulation
いんさつぶすう|印刷部数|print run
げっかんし|月刊誌|monthly magazine
せんもんし|専門誌|specialist magazine
きゅうじんらん|求人欄|job ads section
とうこうらん|投稿欄|readers' column
コラムらん|コラム欄|column section
こんげつごう|今月号|this month's issue
そうかんごう|創刊号|first issue
さいしんごう|最新号|latest issue
とくしゅう|特集|special feature
こうひょう|好評|good reception
はくす|博す|to win (acclaim)
ふひょう|不評|bad reception
ほうじる|報じる|to report
じしんそくほう|地震速報|earthquake alert
したび|下火|dying down
ドキュメンタリー||documentary
クイズばんぐみ|クイズ番組|quiz show
りょうりばんぐみ|料理番組|cooking show
せいさく|制作|production
ほうえい|放映|broadcasting (on TV)
えいせいほうそう|衛星放送|satellite broadcasting
オーバー［な］||exaggerated
こちょう|誇張|exaggeration
ほうそうきょく|放送局|broadcasting station
テレビきょく|テレビ局|TV station
ラジオきょく|ラジオ局|radio station
ニュースキャスター||newscaster
だいだいてき［な］|大々的［な］|large-scale, extensive
ひんぱん［な］|頻繁［な］|frequent
ぞくぞくと|続々と|one after another`,
g:[{"p": "N＋といわず、N＋といわず", "m": "\"Both ~ and ~ (everywhere, all the time)\". Names two parts or times and means \"without exception, all of it\". Often about something negative or extreme.", "ex": [["子どもは、顔といわず手といわず、どろだらけだった。", "こどもは、かおと いわず てと いわず、どろだらけ だった。", "The child was covered in mud, face, hands and all."], ["彼は昼といわず夜といわず、ブログを更新している。", "かれは ひると いわず よると いわず、ブログを こうしんして いる。", "He updates his blog day and night."]]}, {"p": "N＋にあって", "m": "\"In (a special situation/time/position)\". Because of, or in spite of, being in that situation. Formal, written style.", "ex": [["インターネットの時代にあって、新聞の販売部数は減少している。", "インターネットの じだいに あって、しんぶんの はんばい ぶすうは げんしょうして いる。", "In the internet age, newspaper circulation is falling."], ["部長という立場にあって、彼は部下の意見をよく聞く。", "ぶちょうと いう たちばに あって、かれは ぶかの いけんを よく きく。", "In his position as department head, he listens well to his staff's opinions."]]}, {"p": "N＋をもって（期限・区切り）", "m": "\"As of ~\", \"with ~ (as the end)\". Marks the time when something ends or starts. Formal, used in announcements.", "ex": [["この番組は、今月をもって終了いたします。", "この ばんぐみは、こんげつを もって しゅうりょう いたします。", "This program will end as of this month."], ["本日をもって、受付を締め切ります。", "ほんじつを もって、うけつけを しめきります。", "Applications close as of today."]]}],
st:{"t": "ミナミの 料理ブログ", "e": "Minami's cooking blog", "s": [["ミナミは、仕事のかたわら料理のブログを書いている。", "ミナミは、しごとの かたわら りょうりの ブログを かいて いる。", "Alongside her job, Minami writes a cooking blog."], ["朝といわず夜といわず、新しいレシピを考えては、頻繁に更新している。", "あさと いわず よると いわず、あたらしい レシピを かんがえては、ひんぱんに こうしんして いる。", "Morning and night alike, she thinks up new recipes and updates the blog often."], ["読者の書き込みも続々と増えて、ブログは好評を博した。", "どくしゃの かきこみも ぞくぞくと ふえて、ブログは こうひょうを はくした。", "Readers' comments grew one after another, and the blog won wide acclaim."], ["ある日、テレビ局から「料理番組に出ませんか」という連絡が来た。", "ある ひ、テレビきょく から「りょうり ばんぐみに でませんか」と いう れんらくが きた。", "One day, a TV station contacted her: \"Would you like to appear on a cooking show?\""], ["番組は生放送で、ミナミはとても緊張した。", "ばんぐみは なまほうそうで、ミナミは とても きんちょうした。", "The show was a live broadcast, and Minami was very nervous."], ["でも、ハルとユキがテレビの前から声援を送ってくれた。", "でも、ハルと ユキが テレビの まえ から せいえんを おくって くれた。", "But Haru and Yuki cheered for her from in front of the TV."], ["放送のあと、ミナミの名前を検索する人が一気に増えた。", "ほうそうの あと、ミナミの なまえを けんさくする ひとが いっきに ふえた。", "After the broadcast, the number of people searching her name shot up."], ["週刊誌も、ミナミのことを記事で取り上げた。", "しゅうかんしも、ミナミの ことを きじで とりあげた。", "A weekly magazine also featured Minami in an article."], ["しかし、ある記事は誇張した表現が多く、ミナミは困ってしまった。", "しかし、ある きじは こちょうした ひょうげんが おおく、ミナミは こまって しまった。", "However, one article had a lot of exaggerated expressions, and Minami was troubled."], ["情報があふれる時代にあって、正しく伝えることは難しい。", "じょうほうが あふれる じだいに あって、ただしく つたえる ことは むずかしい。", "In an age overflowing with information, it is hard to tell things correctly."], ["その後、テレビ局から「この番組は今月をもって終わります」と知らせが来た。", "その ご、テレビきょく から「この ばんぐみは こんげつを もって おわります」と しらせが きた。", "After that, the TV station announced, \"This show will end as of this month.\""], ["それでもミナミは、自分のブログで料理を伝え続けている。", "それでも ミナミは、じぶんの ブログで りょうりを つたえ つづけて いる。", "Even so, Minami keeps sharing cooking on her own blog."]], "q": [["How often does Minami update her blog?", "Often, morning and night", "Once a month", "Only on weekends"], ["What kind of show did Minami appear on?", "A live cooking show", "A quiz show", "A documentary"], ["Why was Minami troubled by one article?", "It had many exaggerated expressions", "It used the wrong photo", "It was too short"], ["What happened to the TV show?", "It ended that month", "It moved to the radio", "It became a weekly magazine"]]},
pq:[["こどもは、かおと＿＿ てと＿＿、どろだらけ だった。", "いわず", ["いわず", "あって", "もって"], "The child was covered in mud, face, hands and all."], ["インターネットの じだいに＿＿、しんぶんの はんばい ぶすうは げんしょうして いる。", "あって", ["あって", "もって", "いわず"], "In the internet age, newspaper circulation is falling."], ["この ばんぐみは、こんげつを＿＿ しゅうりょう いたします。", "もって", ["もって", "あって", "いわず"], "This program will end as of this month."], ["かれは ひると＿＿ よると＿＿、ブログを こうしんして いる。", "いわず", ["いわず", "もって", "あって"], "He updates his blog day and night."], ["ほんじつを＿＿、うけつけを しめきります。", "もって", ["もって", "いわず", "あって"], "Applications close as of today."], ["ぶちょうと いう たちばに＿＿、かれは ぶかの いけんを よく きく。", "あって", ["あって", "いわず", "もって"], "In his position as department head, he listens well to his staff."], ["へやの なかは、つくえと＿＿ ゆかと＿＿、ほんで いっぱいだ。", "いわず", ["いわず", "あって", "もって"], "Inside the room, desk and floor alike are covered in books."], ["3がつ 31にちを＿＿、この みせを しめる ことに なった。", "もって", ["もって", "いわず", "あって"], "It was decided this shop will close as of March 31."], ["きびしい ふきょうに＿＿、この かいしゃは せいちょうを つづけて いる。", "あって", ["あって", "もって", "いわず"], "Even in a severe recession, this company keeps growing."], ["これを＿＿、かいぎを おわります。", "もって", ["もって", "あって", "いわず"], "With this, the meeting is closed."]]},
99:{v:`ざいせいはたん|財政破たん|fiscal bankruptcy
はたん|破たん|collapse, bankruptcy
おちいる|陥る|to fall into
ざいせいあかじ|財政赤字|fiscal deficit
てんらく|転落|fall, drop
ていめい|低迷|slump, stagnation
どうこう|動向|trend
かいにゅう|介入|intervention
ぜいりつ|税率|tax rate
ひきさげる|引き下げる|to lower, reduce
ちょうしゅう|徴収|collection (of taxes, fees)
のうにゅう|納入|payment
うんよう|運用|management, investment
ひきあげる|引き上げる|to raise
デフレ||deflation
さいさん|採算|profitability
しゅうし|収支|income and expenditure
きんこう|均衡|balance
はかる|図る|to plan, try to achieve
うちわけ|内訳|breakdown, details
たがく|多額|large amount
ふさい|負債|debt
けいえいふしん|経営不振|business slump
ぎょうせきふしん|業績不振|poor business results
ていけい|提携|partnership, tie-up
じょうほ|譲歩|concession
ひきだす|引き出す|to draw out
こうしょう|交渉|negotiation
だけつ|妥結|agreement, settlement
かんげん|還元|return, giving back
りんぎょう|林業|forestry
じゅうじ|従事|engaging in (work)
ぎょせん|漁船|fishing boat
ていはく|停泊|anchoring, mooring
けんせつ|建設|construction
ちゃっこう|着工|start of construction
かし|菓子|sweets, confectionery
かもつせん|貨物船|cargo ship
ゆうらんせん|遊覧船|sightseeing boat
ゆそうせん|輸送船|transport ship
ゆそう|輸送|transport
こうぎょうちたい|工業地帯|industrial zone
さばくちたい|砂漠地帯|desert area
こうぎょうちいき|工業地域|industrial area
のうぎょう|農業|agriculture
すいさんぎょう|水産業|fisheries
こうぎょう|鉱業|mining
けんせつぎょう|建設業|construction industry
せいぞうぎょう|製造業|manufacturing industry
じょうほうつうしんぎょう|情報通信業|information and communications industry
うんゆぎょう|運輸業|transportation industry
こうりぎょう|小売業|retail industry
ほけんぎょう|保険業|insurance industry
ふどうさんぎょう|不動産業|real estate industry
がくしゅうしえんぎょう|学習支援業|learning support industry
サービスぎょう|サービス業|service industry
じゅうこうぎょう|重工業|heavy industry
てっこうぎょう|鉄鋼業|steel industry
きかいこうぎょう|機械工業|machinery industry
ぞうせんぎょう|造船業|shipbuilding
けいこうぎょう|軽工業|light industry
せんいこうぎょう|繊維工業|textile industry
しょくひんこうぎょう|食品工業|food industry
いんさつぎょう|印刷業|printing industry
ほうじんぜい|法人税|corporate tax
だんかいてき［な］|段階的［な］|step by step, gradual
かぶか|株価|share price
ねさがり|値下がり|fall in price
ねばりづよい|粘り強い|persistent, tenacious`,
g:[{"p": "N（の）＋いかんだ／いかんで／いかんによっては", "m": "\"Depends on ~\", \"according to ~\". The result is decided by N (how it turns out). Formal. いかんによっては = \"depending on ~, it may even ...\".", "ex": [["交渉が妥結するかどうかは、相手の態度いかんだ。", "こうしょうが だけつするか どうかは、あいての たいど いかんだ。", "Whether the negotiations reach agreement depends on the other side's attitude."], ["今年の売り上げいかんで、来年の計画を決める。", "ことしの うりあげ いかんで、らいねんの けいかくを きめる。", "We will decide next year's plan depending on this year's sales."]]}, {"p": "N（の）＋いかんにかかわらず／いかんによらず／いかんを問わず", "m": "\"Regardless of ~\", \"whatever ~ may be\". N has no effect on the result. Formal, used in rules and notices.", "ex": [["理由のいかんにかかわらず、一度払った料金は返せません。", "りゆうの いかんに かかわらず、いちど はらった りょうきんは かえせません。", "Regardless of the reason, fees once paid cannot be refunded."], ["結果のいかんを問わず、全力で取り組んだことが大切だ。", "けっかの いかんを とわず、ぜんりょくで とりくんだ ことが たいせつだ。", "Whatever the result, what matters is that you gave it everything."]]}, {"p": "N＋をものともせず（に）", "m": "\"Undaunted by ~\", \"in defiance of ~\". Someone bravely goes ahead without being beaten by a difficulty. Used to praise others, not about oneself.", "ex": [["彼は足のけがをものともせず、最後まで走り抜いた。", "かれは あしの けがを ものとも せず、さいごまで はしりぬいた。", "Undaunted by his leg injury, he ran all the way to the end."], ["その会社は不景気をものともせずに、利益を伸ばしている。", "その かいしゃは ふけいきを ものとも せずに、りえきを のばして いる。", "That company is increasing its profits in defiance of the slow economy."]]}],
st:{"t": "祖父の 菓子工場", "e": "Grandfather's sweets factory", "s": [["ケンタの祖父は、小さな菓子工場を経営している。", "ケンタの そふは、ちいさな かし こうじょうを けいえいして いる。", "Kenta's grandfather runs a small sweets factory."], ["しかし、景気の低迷が続いて、工場は赤字に転落してしまった。", "しかし、けいきの ていめいが つづいて、こうじょうは あかじに てんらく して しまった。", "However, the economic slump continued, and the factory fell into the red."], ["負債も多額になり、経営不振に陥った。", "ふさいも たがくに なり、けいえい ふしんに おちいった。", "Its debts also grew large, and it fell into a business slump."], ["そんなとき、外国の企業から提携の話が来た。", "そんな とき、がいこくの きぎょう から ていけいの はなしが きた。", "At that point, a foreign company proposed a partnership."], ["「工場が続けられるかどうかは、この交渉いかんだ」と祖父は言った。", "「こうじょうが つづけられるか どうかは、この こうしょう いかんだ」と そふは いった。", "\"Whether the factory can continue depends on these negotiations,\" Grandfather said."], ["相手は、値段を引き下げるように強く譲歩を迫ってきた。", "あいては、ねだんを ひきさげる ように つよく じょうほを せまって きた。", "The other side strongly pressed for a concession to lower prices."], ["祖父は高い年齢をものともせず、粘り強く交渉を続けた。", "そふは たかい ねんれいを ものとも せず、ねばりづよく こうしょうを つづけた。", "Undaunted by his age, Grandfather kept negotiating persistently."], ["ケンタも、費用の内訳を調べて、収支の均衡を図る計画を作った。", "ケンタも、ひようの うちわけを しらべて、しゅうしの きんこうを はかる けいかくを つくった。", "Kenta also looked into the cost breakdown and made a plan to balance income and spending."], ["その計画のおかげで、相手からも譲歩を引き出すことができた。", "その けいかくの おかげで、あいて からも じょうほを ひきだす ことが できた。", "Thanks to that plan, they were also able to draw concessions from the other side."], ["そして、ついに交渉が妥結した。", "そして、ついに こうしょうが だけつした。", "And at last, the negotiations reached an agreement."], ["祖父は「結果のいかんにかかわらず、最後までやると決めていたんだ」と笑った。", "そふは「けっかの いかんに かかわらず、さいごまで やると きめて いたんだ」と わらった。", "Grandfather laughed, \"Whatever the result, I had decided to see it through.\""], ["工場は、利益の一部を町に還元することにした。", "こうじょうは、りえきの いちぶを まちに かんげんする ことに した。", "The factory decided to give part of its profits back to the town."]], "q": [["What problem did the factory have?", "It fell into the red and into a business slump", "It had too many workers", "A fire damaged it"], ["What did the foreign company propose?", "A partnership", "Buying the land", "A new shop in town"], ["What did Kenta make?", "A plan to balance income and spending", "A new sweet", "An advertisement"], ["What did the factory decide to do with some of its profits?", "Give them back to the town", "Build a new factory abroad", "Pay the workers a bonus"]]},
pq:[["こうしょうが だけつするか どうかは、あいての たいど＿＿だ。", "いかん", ["いかん", "ものとも", "かぎり"], "Whether negotiations reach agreement depends on the other side's attitude."], ["りゆうの いかんに＿＿、いちど はらった りょうきんは かえせません。", "かかわらず", ["かかわらず", "とわず", "よって"], "Regardless of the reason, fees once paid cannot be refunded."], ["かれは あしの けがを＿＿ せず、さいごまで はしりぬいた。", "ものとも", ["ものとも", "いかん", "ならでは"], "Undaunted by his leg injury, he ran to the end."], ["けっかの いかんを＿＿、ぜんりょくで とりくんだ ことが たいせつだ。", "とわず", ["とわず", "かかわらず", "よらず"], "Whatever the result, what matters is that you gave it everything."], ["ことしの うりあげ＿＿で、らいねんの けいかくを きめる。", "いかん", ["いかん", "ものとも", "おろか"], "We'll decide next year's plan depending on this year's sales."], ["その かいしゃは ふけいきを＿＿ せずに、りえきを のばして いる。", "ものとも", ["ものとも", "いかん", "さることながら"], "That company is increasing profits in defiance of the slow economy."], ["しけんの けっか＿＿ では、そつぎょう できない かもしれない。", "いかん", ["いかん", "ものとも", "なり"], "Depending on the exam results, you might not be able to graduate."], ["ねんれいの いかんに＿＿、だれでも さんか できます。", "よらず", ["よらず", "とわず", "もって"], "Anyone can take part regardless of age."], ["かのじょは まわりの はんたいを＿＿ せず、ゆめを おいつづけた。", "ものとも", ["ものとも", "いかん", "といい"], "Undaunted by those around her opposing it, she kept chasing her dream."], ["ほうほうの いかんを＿＿、けっかが だいじだ。", "とわず", ["とわず", "よらず", "かかわらず"], "Whatever the method, the result is what matters."]]},
100:{v:`りっぽう|立法|legislature, legislation
てんかん|転換|change, shift
うながす|促す|to urge, to prompt
しつぎ|質疑|questions (and answers)
いろん|異論|objection, different view
となえる|唱える|to advocate, to voice
ふまえる|踏まえる|to build on, to take into account
ぎちょう|議長|chairperson
さいけつ|採決|vote
ほうあん|法案|bill (proposed law)
しんぎ|審議|deliberation
かいかく|改革|reform
せいび|整備|putting in place, maintenance
ほうせいび|法整備|developing the legal framework
しこう|施行|enforcement, putting into effect
きせい|規制|regulation
かんわ|緩和|easing, relaxation
せいめい|声明|statement, declaration
そち|措置|measure, step
ばんぜん|万全|thorough, perfect
いれい|異例|exceptional, unprecedented
かんだい|寛大|lenient, generous
じょうやく|条約|treaty
ちょういん|調印|signing (of a treaty)
かくりょう|閣僚|cabinet minister
きょうぎ|協議|talks, consultation
ふはい|腐敗|corruption, decay
はっきゅう|発給|issuing (a document)
そしょう|訴訟|lawsuit
そんがい|損害|damage, loss
ばいしょう|賠償|compensation
けんさつ|検察|prosecution
きそ|起訴|indictment
きほんてきじんけん|基本的人権|fundamental human rights
しけい|死刑|death penalty
ちょうえき|懲役|imprisonment (with labor)
けいせい|形成|formation
いみんぞく|異民族|foreign people, other ethnic group
しんりゃく|侵略|invasion
こだいぶんめい|古代文明|ancient civilization
はんえい|繁栄|prosperity
すいたい|衰退|decline
ないせん|内戦|civil war
ふんそう|紛争|conflict, dispute
ぶんだん|分断|division, splitting
じゅうきょあと|住居跡|remains of dwellings
ぐんじりょく|軍事力|military strength
ぞうきょう|増強|build-up, reinforcement
みんぞく|民族|ethnic group, people
かんみんぞく|漢民族|Han Chinese
ゆうぼくみんぞく|遊牧民族|nomadic people
きずあと|傷跡|scar
あしあと|足跡|footprint
ぶんめい|文明|civilization
よんだいぶんめい|四大文明|the four great ancient civilizations
さいさん|再三|again and again
いっこうに|一向に|(not) at all
けはい|気配|sign, indication
ばっぽんてき|抜本的|fundamental, drastic`,
g:[{"p": "N＋をよそに", "m": "\"Ignoring ~\", \"in disregard of ~\". Someone acts without caring about other people's worry, criticism or expectations (N). Often a little critical.", "ex": [["親の心配をよそに、息子は一人で海外へ旅立った。", "おやの しんぱいを よそに、むすこは ひとりで かいがいへ たびだった。", "Ignoring his parents' worries, the son set off abroad on his own."], ["住民の反対をよそに、工事が始まった。", "じゅうみんの はんたいを よそに、こうじが はじまった。", "Construction began in disregard of the residents' opposition."]]}, {"p": "N＋ならいざしらず", "m": "\"I don't know about N, but ~\", \"N might be another matter, but ~\". N is an exception where it could be OK; the speaker says the real case is different and stricter.", "ex": [["子供ならいざしらず、大人がこんなミスをするとは。", "こどもなら いざしらず、おとなが こんな ミスを するとは。", "A child might be excused, but for an adult to make this kind of mistake..."], ["昔ならいざしらず、今は誰でも簡単に情報を手に入れられる。", "むかしなら いざしらず、いまは だれでも かんたんに じょうほうを てに いれられる。", "It may have been different in the past, but now anyone can easily get information."]]}, {"p": "V（普通形）／Aい／Aな＋な／Nの＋ところを", "m": "\"Although (you are) ~\", \"when (you are) ~\". A polite set phrase that recognises the listener's situation before asking or thanking: お忙しいところを, お休みのところを.", "ex": [["お忙しいところを、来ていただいてありがとうございます。", "おいそがしい ところを、きて いただいて ありがとう ございます。", "Thank you for coming when you are so busy."], ["お休みのところを申し訳ありませんが、少しお話しできますか。", "おやすみの ところを もうしわけ ありませんが、すこし おはなし できますか。", "I'm sorry to bother you on your day off, but could we talk for a moment?"]]}],
st:{"t": "遺跡の 発掘", "e": "The excavation of the ruins", "s": [["森先生のクラスは、町の近くの遺跡を見学に行った。", "もり せんせいの クラスは、まちの ちかくの いせきを けんがくに いった。", "Mori-sensei's class went to visit the ruins near the town."], ["そこでは、古い住居跡の発掘が行われていた。", "そこでは、ふるい じゅうきょあとの はっくつが おこなわれて いた。", "An excavation of old dwelling remains was being carried out there."], ["案内の人は「お忙しいところを、来てくれてありがとう」と言った。", "あんないの ひとは「おいそがしい ところを、きて くれて ありがとう」と いった。", "The guide said, \"Thank you for coming when you're so busy.\""], ["この地には、昔、小さな国家が形成されていたそうだ。", "この ちには、むかし、ちいさな こっかが けいせい されて いたそうだ。", "Apparently a small state was formed in this area long ago."], ["その国は繁栄したが、紛争が起きて衰退していった。", "その くには はんえいしたが、ふんそうが おきて すいたいして いった。", "That state prospered, but conflict broke out and it went into decline."], ["ハルは先生の注意をよそに、立ち入り禁止の所に近づいた。", "ハルは せんせいの ちゅういを よそに、たちいり きんしの ところに ちかづいた。", "Ignoring the teacher's warning, Haru went near a no-entry area."], ["先生は「子供ならいざしらず、大学生がそんなことをしてはいけない」と言った。", "せんせいは「こどもなら いざしらず、だいがくせいが そんな ことを しては いけない」と いった。", "The teacher said, \"A child might be excused, but a university student mustn't do that.\""], ["ハルは謝って、ミナミと一緒に説明を聞いた。", "ハルは あやまって、ミナミと いっしょに せつめいを きいた。", "Haru apologised and listened to the explanation together with Minami."], ["遺跡の保存には、法整備と国の承認が必要だという。", "いせきの ほぞんには、ほうせいびと くにの しょうにんが ひつようだ という。", "They said preserving the ruins needs a legal framework and national approval."], ["今、新しい法案が国会で審議されているそうだ。", "いま、あたらしい ほうあんが こっかいで しんぎ されて いるそうだ。", "Apparently a new bill is now being deliberated in the Diet."], ["ミナミは「昔の人の足跡を守りたい」と思った。", "ミナミは「むかしの ひとの あしあとを まもりたい」と おもった。", "Minami thought, \"I want to protect the footprints of people from long ago.\""], ["帰り道、二人は歴史の話で盛り上がった。", "かえりみち、ふたりは れきしの はなしで もりあがった。", "On the way home, the two got excited talking about history."]], "q": [["Where did the class go?", "To ruins near the town", "To the Diet", "To a museum abroad"], ["What happened to the old state?", "It prospered, then declined after a conflict", "It was never formed", "It became a big empire"], ["What did Haru do?", "Went near a no-entry area, ignoring the warning", "Found an old coin", "Left the class early"], ["What is being deliberated in the Diet?", "A new bill", "A treaty", "A tax increase"]]},
pq:[["おやの しんぱいを＿＿、むすこは ひとりで かいがいへ たびだった。", "よそに", ["よそに", "ところを", "ならでは"], "Ignoring his parents' worries, the son set off abroad alone."], ["こどもなら＿＿、おとなが こんな ミスを するとは。", "いざしらず", ["いざしらず", "よそに", "ものとも"], "A child might be excused, but for an adult to make this mistake..."], ["おいそがしい＿＿、きて いただいて ありがとう ございます。", "ところを", ["ところを", "よそに", "いかんで"], "Thank you for coming when you are so busy."], ["じゅうみんの はんたいを＿＿、こうじが はじまった。", "よそに", ["よそに", "いざしらず", "ところを"], "Construction began in disregard of the residents' opposition."], ["むかしなら＿＿、いまは だれでも かんたんに じょうほうを てに いれられる。", "いざしらず", ["いざしらず", "ところを", "かかわらず"], "It may have been different in the past, but now anyone can easily get information."], ["おやすみの＿＿ もうしわけ ありませんが、すこし おはなし できますか。", "ところを", ["ところを", "よそに", "ものともせず"], "Sorry to bother you on your day off, but could we talk?"], ["せんせいの ちゅういを＿＿、かれは けいたいを つかいつづけた。", "よそに", ["よそに", "いざしらず", "いかんで"], "Ignoring the teacher's warning, he kept using his phone."], ["しろうとなら＿＿、プロが こんな まちがいを しては いけない。", "いざしらず", ["いざしらず", "よそに", "ところを"], "An amateur might be excused, but a professional mustn't make such a mistake."], ["おつかれの＿＿、すみませんが、もう ひとつ おねがいが あります。", "ところを", ["ところを", "いざしらず", "よそに"], "Sorry when you're tired, but I have one more request."], ["まわりの きたいを＿＿、かれは しあいに でなかった。", "よそに", ["よそに", "ところを", "いかん"], "In disregard of everyone's expectations, he didn't play in the match."]]},
101:{v:`かくさしゃかい|格差社会|unequal society
かくさ|格差|gap, disparity
ひんこんそう|貧困層|the poor
ふゆうそう|富裕層|the wealthy
けんこうほけん|健康保険|health insurance
かにゅう|加入|joining, enrollment
しゅうぎょう|就業|employment, working
そくしん|促進|promotion, encouragement
すいしん|推進|pushing forward, advancing
じゅきゅう|受給|receiving (a payment)
しょうしこうれいか|少子高齢化|low birthrate and aging population
しょうしか|少子化|declining birthrate
しゅっしょうりつ|出生率|birthrate
ていか|低下|fall, decline
みこんりつ|未婚率|rate of unmarried people
じょうしょう|上昇|rise
へいきんじゅみょう|平均寿命|average life expectancy
せかいいち|世界一|best in the world
ちょうじゅこく|長寿国|country of long life
じんこうこうぞう|人口構造|population structure
ふぼ|父母|father and mother, parents
おいる|老いる|to grow old
ふける|老ける|to age, to look older
わかがえる|若返る|to grow young again
ろうご|老後|old age
にゅうようじ|乳幼児|infants and small children
しぼうりつ|死亡率|death rate, mortality rate
げきげん|激減|sharp drop
げきぞう|激増|sharp rise
さんきゅう|産休|maternity leave
さんぜんさんごきゅうか|産前産後休暇|prenatal and postnatal leave
いくきゅう|育休|childcare leave
いくじきゅうか|育児休暇|childcare leave
ふくりこうせい|福利厚生|employee benefits
けいし|軽視|making light of
じゃくねんそう|若年層|young people
ちゅうこうねんそう|中高年層|middle-aged and older people
しつぎょうりつ|失業率|unemployment rate
はってんとじょうこく|発展途上国|developing country
へいきんねんれい|平均年齢|average age
さんぎょうこうぞう|産業構造|industrial structure
ほいくし|保育士|nursery teacher
しつぎょうしゃ|失業者|unemployed person
しょうがいしゃ|障害者|person with a disability
ちょうききゅうか|長期休暇|long holiday
てきぱき||briskly, efficiently
ふけこむ|老け込む|to age noticeably`,
g:[{"p": "V（普通形）／Aい／Aな＋な＋ものを", "m": "\"If only ~ (but)\", \"when one could have ~\". Shows regret, dissatisfaction or reproach that something better didn't happen. Often after ば／たら: 言えばいいものを.", "ex": [["言ってくれれば手伝ったものを、どうして黙っていたの。", "いって くれれば てつだった ものを、どうして だまって いたの。", "I would have helped if you'd told me, so why did you keep quiet?"], ["早く医者に行けばすぐ治ったものを、我慢して悪化させてしまった。", "はやく いしゃに いけば すぐ なおった ものを、がまんして あっかさせて しまった。", "If you'd gone to the doctor early it would have healed quickly, but you put up with it and made it worse."]]}, {"p": "普通形（Nだ・Aなだ）＋とはいえ", "m": "\"Although ~\", \"even though ~ (it's true that)\". Admits a fact, then says the reality differs from what you'd expect. Formal.", "ex": [["春とはいえ、朝晩はまだ寒い。", "はるとは いえ、あさばんは まだ さむい。", "Although it's spring, mornings and evenings are still cold."], ["育休制度があるとはいえ、実際に取る男性はまだ少ない。", "いくきゅう せいどが あるとは いえ、じっさいに とる だんせいは まだ すくない。", "Even though there's a childcare leave system, few men actually take it yet."]]}, {"p": "N／普通形＋といえども", "m": "\"Even ~\", \"though ~\". Even someone or something with a special position is no exception. Very formal, often with たとえ／いかに.", "ex": [["子供といえども、ルールは守らなければならない。", "こどもと いえども、ルールは まもらなければ ならない。", "Even a child must follow the rules."], ["いかに先進国といえども、少子高齢化の問題は避けられない。", "いかに せんしんこくと いえども、しょうし こうれいかの もんだいは さけられない。", "However developed a country may be, it cannot avoid the problem of a low birthrate and aging population."]]}],
st:{"t": "山田さんの 育休", "e": "Yamada's childcare leave", "s": [["山田さんに、先月赤ちゃんが生まれた。", "やまださんに、せんげつ あかちゃんが うまれた。", "Yamada had a baby last month."], ["山田さんは育休を取りたいと思ったが、店長に言えずにいた。", "やまださんは いくきゅうを とりたいと おもったが、てんちょうに いえずに いた。", "Yamada wanted to take childcare leave but couldn't bring it up with the manager."], ["店が忙しいとはいえ、育児も大切だ。", "みせが いそがしいとは いえ、いくじも たいせつだ。", "Even though the shop is busy, raising a child matters too."], ["ある日、ユキが「早く相談すればいいものを」と言った。", "あるひ、ユキが「はやく そうだんすれば いい ものを」と いった。", "One day Yuki said, \"You should have talked to the manager sooner.\""], ["山田さんは勇気を出して、店長に話した。", "やまださんは ゆうきを だして、てんちょうに はなした。", "Yamada found the courage and talked to the manager."], ["店長は「もっと早く言ってくれれば準備したものを」と笑った。", "てんちょうは「もっと はやく いって くれれば じゅんび した ものを」と わらった。", "The manager laughed, \"If you'd told me earlier, I'd have got ready for it.\""], ["店長は、福利厚生を充実させることを前から考えていたのだ。", "てんちょうは、ふくり こうせいを じゅうじつ させる ことを まえから かんがえて いたのだ。", "The manager had been thinking for a while about improving staff benefits."], ["「少子化が進む今、仕事と育児の両立は社会全体の問題だ」と店長は言った。", "「しょうしかが すすむ いま、しごとと いくじの りょうりつは しゃかい ぜんたいの もんだいだ」と てんちょうは いった。", "\"Now the birthrate is falling, balancing work and childcare is a problem for all of society,\" the manager said."], ["「店長といえども、一人で店を回すのは大変ですよ」とハルが言った。", "「てんちょうと いえども、ひとりで みせを まわすのは たいへん ですよ」と ハルが いった。", "\"Even a manager would find it hard to run the shop alone,\" Haru said."], ["そこで、みんなで山田さんの仕事を分けることにした。", "そこで、みんなで やまださんの しごとを わける ことに した。", "So everyone decided to share Yamada's work."], ["ハルは、てきぱき仕事をこなすようになった。", "ハルは、てきぱき しごとを こなす ように なった。", "Haru started handling the work briskly."], ["山田さんは安心して、育休を取ることができた。", "やまださんは あんしん して、いくきゅうを とる ことが できた。", "Yamada was able to take childcare leave without worry."]], "q": [["Why didn't Yamada take leave at first?", "Yamada couldn't bring it up with the manager", "The shop had no leave system", "Yamada didn't want to"], ["How did the manager react?", "Laughed and said they'd have prepared if told earlier", "Got angry", "Refused the leave"], ["What had the manager been thinking about?", "Improving staff benefits", "Closing the shop", "Hiring a new manager"], ["How did the staff help?", "Everyone shared Yamada's work", "They hired a part-timer", "They shortened opening hours"]]},
pq:[["いって くれれば てつだった＿＿、どうして だまって いたの。", "ものを", ["ものを", "とはいえ", "といえども"], "I'd have helped if you'd told me, so why did you keep quiet?"], ["はるとは＿＿、あさばんは まだ さむい。", "いえ", ["いえ", "いえども", "ものを"], "Although it's spring, mornings and evenings are still cold."], ["こどもと＿＿、ルールは まもらなければ ならない。", "いえども", ["いえども", "いえ", "ものを"], "Even a child must follow the rules."], ["いくきゅう せいどが あるとは＿＿、じっさいに とる だんせいは まだ すくない。", "いえ", ["いえ", "いえども", "ものを"], "Even though there's a childcare leave system, few men actually take it."], ["はやく いしゃに いけば すぐ なおった＿＿、がまんして しまった。", "ものを", ["ものを", "とはいえ", "よそに"], "If you'd gone to the doctor early it would have healed quickly, but you put up with it."], ["いかに せんしんこくと＿＿、もんだいは さけられない。", "いえども", ["いえども", "いえ", "ところを"], "However developed a country may be, the problem can't be avoided."], ["れんしゅう すれば かてた＿＿、なまけて しまった。", "ものを", ["ものを", "とはいえ", "いざしらず"], "I could have won if I'd practised, but I slacked off."], ["しけんに ごうかく したとは＿＿、まだ あんしん できない。", "いえ", ["いえ", "いえども", "ものを"], "Although I passed the exam, I can't relax yet."], ["プロと＿＿、ミスを する ことは ある。", "いえども", ["いえども", "いえ", "ものを"], "Even professionals make mistakes."], ["すなおに あやまれば よかった＿＿、いいわけ ばかり して いた。", "ものを", ["ものを", "いえども", "よそに"], "You should have just apologised, but you kept making excuses."]]},
102:{v:`きしょう|気象|weather
しゅうちゅうごうう|集中豪雨|localized torrential rain
どしゃぶり|土砂降り|pouring rain
ふきあれる|吹き荒れる|to blow violently
きょうふう|強風|strong wind
とっぷう|突風|gust of wind
ぼうふうう|暴風雨|rainstorm
たちこめる|立ち込める|to hang over (fog, smoke)
ふりつもる|降り積もる|to fall and pile up
ちゅういほう|注意報|advisory
おおあめ|大雨|heavy rain
つなみ|津波|tsunami
こうおんたしつ|高温多湿|hot and humid
ちけい|地形|landforms, topography
かいきょう|海峡|strait
かいてい|海底|sea bottom
うちよせる|打ち寄せる|to wash up (waves)
ぞい|沿い|along
へいや|平野|plain
きふく|起伏|ups and downs (of terrain)
さんち|山地|mountainous area
ゆるやか|緩やか|gentle
けいしゃ|傾斜|slope, incline
しゃめん|斜面|slope, hillside
おか|丘|hill
ちゅうふく|中腹|mountainside, halfway up
みなみはんきゅう|南半球|Southern Hemisphere
きたはんきゅう|北半球|Northern Hemisphere
てんたい|天体|celestial body
ひので|日の出|sunrise
ひのいり|日の入り|sunset
にちぼつ|日没|sundown
きんせい|金星|Venus
かせい|火星|Mars
もくせい|木星|Jupiter
すいせい|水星|Mercury
どせい|土星|Saturn
わくせい|惑星|planet
えいせい|衛星|satellite
せいざ|星座|constellation
てんたいかんそく|天体観測|stargazing, astronomical observation
みかづき|三日月|crescent moon
しゅうちゅうごうせつ|集中豪雪|localized heavy snowfall
ふきぬける|吹き抜ける|to blow through
ふきよせる|吹き寄せる|to blow toward, to drift
うちつける|打ち付ける|to beat against
こぶり|小降り|light rain
おおぶり|大降り|heavy rain
たちのぼる|立ち上る|to rise up (smoke, steam)
ふりつづく|降り続く|to keep raining
ひっそり||quietly, still
はてしない|果てしない|endless
よぞら|夜空|night sky
こうこうと||brightly (shining)
ぽっかり||floating alone, gaping
どんより||dull, overcast
ごうごう||roaring, howling`,
g:[{"p": "普通形＋と思いきや", "m": "\"I thought ~, but (actually)\". The result was the opposite of what one expected. Mostly written or a bit literary.", "ex": [["晴れると思いきや、午後から土砂降りになった。", "はれると おもいきや、ごごから どしゃぶりに なった。", "I thought it would be sunny, but from the afternoon it poured with rain."], ["簡単な試験かと思いきや、最後の問題がとても難しかった。", "かんたんな しけんかと おもいきや、さいごの もんだいが とても むずかしかった。", "I thought it would be an easy exam, but the last question was very hard."]]}, {"p": "N／普通形＋とあれば", "m": "\"If it's (for) ~, then (I'll do anything)\". Because of this special reason or condition, someone is ready to act. Often 〜のためとあれば.", "ex": [["子供のためとあれば、親はどんなことでもする。", "こどもの ためと あれば、おやは どんな ことでも する。", "If it's for their children, parents will do anything."], ["先生の頼みとあれば、断れない。", "せんせいの たのみと あれば、ことわれない。", "If it's a request from my teacher, I can't refuse."]]}, {"p": "Vた＋ら最後／が最後", "m": "\"Once ~, (something bad) is certain\". After this one action, the result can't be stopped. Often a bad or troublesome result.", "ex": [["この山は霧が立ち込めたら最後、道が全く見えなくなる。", "この やまは きりが たちこめたら さいご、みちが まったく みえなく なる。", "On this mountain, once the fog sets in, you can't see the path at all."], ["父は話し始めたが最後、二時間は止まらない。", "ちちは はなし はじめたが さいご、にじかんは とまらない。", "Once my father starts talking, he won't stop for two hours."]]}],
st:{"t": "山頂の 天体観測", "e": "Stargazing on the summit", "s": [["アキラは天体観測が好きで、ハルを山に誘った。", "アキラは てんたい かんそくが すきで、ハルを やまに さそった。", "Akira loves stargazing and invited Haru to the mountains."], ["ハルは寒いのが苦手だが、アキラの頼みとあれば断れない。", "ハルは さむいのが にがてだが、アキラの たのみと あれば ことわれない。", "Haru doesn't like the cold, but can't refuse a request from Akira."], ["二人は日没の前に、山の中腹まで登った。", "ふたりは にちぼつの まえに、やまの ちゅうふくまで のぼった。", "The two climbed halfway up the mountain before sundown."], ["この山は起伏が激しくて、斜面も急だった。", "この やまは きふくが はげしくて、しゃめんも きゅうだった。", "This mountain had rugged terrain, and the slopes were steep too."], ["アキラは「ここで霧が立ち込めたら最後、何も見えなくなる」と言った。", "アキラは「ここで きりが たちこめたら さいご、なにも みえなく なる」と いった。", "Akira said, \"Once the fog sets in here, you can't see anything.\""], ["空がどんより曇っていたので、今夜はだめかと思った。", "そらが どんより くもって いたので、こんやは だめかと おもった。", "The sky was dull and overcast, so they thought tonight was no good."], ["ところが、雨になると思いきや、山頂に着くと空が晴れた。", "ところが、あめに なると おもいきや、さんちょうに つくと そらが はれた。", "But just when they thought it would rain, the sky cleared when they reached the summit."], ["夜空には、星がきらきら輝いていた。", "よぞらには、ほしが きらきら かがやいて いた。", "Stars were twinkling in the night sky."], ["満月ではなく、細い三日月が出ていた。", "まんげつでは なく、ほそい みかづきが でて いた。", "It wasn't a full moon; a thin crescent moon was out."], ["アキラは星座や惑星の名前を教えてくれた。", "アキラは せいざや わくせいの なまえを おしえて くれた。", "Akira taught Haru the names of constellations and planets."], ["「あれが金星で、こっちが木星だよ」", "「あれが きんせいで、こっちが もくせいだよ」", "\"That's Venus, and this one's Jupiter.\""], ["ハルは寒さを忘れて、果てしない空を見上げていた。", "ハルは さむさを わすれて、はてしない そらを みあげて いた。", "Haru forgot the cold and kept gazing up at the endless sky."]], "q": [["Why did Haru go even though it was cold?", "It was Akira's request", "Haru loves cold weather", "It was for school"], ["What did Akira warn about?", "Once fog sets in, you can't see anything", "Bears on the mountain", "The path being closed"], ["What happened at the summit?", "The sky cleared", "It started to snow", "They got lost"], ["What moon was out?", "A thin crescent moon", "A full moon", "No moon"]]},
pq:[["はれると おもい＿＿、ごごから どしゃぶりに なった。", "きや", ["きや", "きって", "きれ"], "I thought it would be sunny, but it poured from the afternoon."], ["こどもの ためと＿＿、おやは どんな ことでも する。", "あれば", ["あれば", "あって", "あろうと"], "If it's for their children, parents will do anything."], ["きりが たちこめたら＿＿、みちが まったく みえなく なる。", "さいご", ["さいご", "いかん", "ものを"], "Once the fog sets in, you can't see the path at all."], ["かんたんな しけんかと おもい＿＿、とても むずかしかった。", "きや", ["きや", "きって", "ながら"], "I thought it would be an easy exam, but it was very hard."], ["せんせいの たのみと＿＿、ことわれない。", "あれば", ["あれば", "いえども", "いえ"], "If it's a request from my teacher, I can't refuse."], ["ちちは はなし はじめたが＿＿、にじかんは とまらない。", "さいご", ["さいご", "いかん", "あれば"], "Once my father starts talking, he won't stop for two hours."], ["だれも こないと おもい＿＿、たくさんの ひとが あつまった。", "きや", ["きや", "きれず", "きって"], "I thought no one would come, but lots of people gathered."], ["かぞくを まもる ためと＿＿、どんな くろうも いとわない。", "あれば", ["あれば", "いえ", "いえども"], "If it's to protect my family, I don't mind any hardship."], ["この ゲームは はじめたら＿＿、やめられなく なる。", "さいご", ["さいご", "ものを", "とはいえ"], "Once you start this game, you can't stop."], ["しっぱい するかと おもい＿＿、みごとに せいこう した。", "きや", ["きや", "きって", "きれ"], "I thought it would fail, but it was a brilliant success."]]},
103:{v:`いだい|偉大|great
かっきてき|画期的|groundbreaking, epoch-making
しさく|試作|prototype, trial production
たいようでんち|太陽電池|solar cell
ソーラーパネル||solar panel
エネルギーげん|エネルギー源|energy source
たようか|多様化|diversification
げんしりょくはつでん|原子力発電|nuclear power generation
しゅつりょく|出力|output
ほっそく|発足|launch, inauguration
せいみつ|精密|precise, precision
でんきせいひん|電気製品|electrical appliance
かていようでんきせいひん|家庭用電気製品|electrical products for home use
しょうエネかでん|省エネ家電|energy-saving home appliances
りりく|離陸|takeoff
ちゃくりく|着陸|landing
かこう|加工|processing
とそう|塗装|painting, coating
てつ|鉄|iron
どう|銅|copper
じんこうえいせい|人工衛星|artificial satellite
うちあげる|打ち上げる|to launch
ハードウェア||hardware
ソフトウェア||software
アナログ||analog
デジタル||digital
かいろ|回路|circuit
せっけい|設計|design
しゅとく|取得|acquisition
かくめいてき|革命的|revolutionary
はっせいげん|発生源|source (of occurrence)
デジタルか|デジタル化|digitization
でんしか|電子化|computerization, going digital
かりょくはつでん|火力発電|thermal power generation
すいりょくはつでん|水力発電|hydroelectric power
たいようこうはつでん|太陽光発電|solar power generation
しょうでんりょく|省電力|power saving
じんこうちのう|人工知能|artificial intelligence
しゅぎ|主義|principle
つらぬく|貫く|to stick to, to carry through
しんとう|浸透|permeation, becoming widespread`,
g:[{"p": "V（普通形）／Vない＋ようでは", "m": "\"If (someone) is like this, (the result will be bad)\". Points out a bad attitude or situation and warns that the result won't be good. The second half is negative.", "ex": [["こんな簡単なミスをするようでは、この仕事は任せられない。", "こんな かんたんな ミスを する ようでは、この しごとは まかせられない。", "If you make easy mistakes like this, I can't trust you with this job."], ["朝起きられないようでは、社会人としてやっていけないよ。", "あさ おきられない ようでは、しゃかいじんと して やって いけないよ。", "If you can't get up in the morning, you won't make it as a working adult."]]}, {"p": "N／Vこと＋なしに（は）・なしでは・なくして（は）", "m": "\"Without ~ (one cannot ~)\". Without this necessary thing, something is impossible. なくしては is the most formal. A bare なしに can also mean simply \"without doing ~\".", "ex": [["みんなの協力なしには、このプロジェクトは成功しなかった。", "みんなの きょうりょく なしには、この プロジェクトは せいこう しなかった。", "Without everyone's cooperation, this project wouldn't have succeeded."], ["努力なくして成功はない。", "どりょく なくして せいこうは ない。", "There is no success without effort."]]}, {"p": "V（辞書形）＋くらいなら／ぐらいなら", "m": "\"Rather than ~, (I'd prefer to ~)\". The speaker strongly dislikes the first option, so they would choose the second (often 〜ほうがいい／〜ほうがましだ).", "ex": [["あんな人に頼むくらいなら、自分でやったほうがいい。", "あんな ひとに たのむ くらいなら、じぶんで やった ほうが いい。", "I'd rather do it myself than ask that person."], ["途中でやめるくらいなら、最初からやらないほうがましだ。", "とちゅうで やめる くらいなら、さいしょから やらない ほうが ましだ。", "If you're going to quit halfway, it's better not to start at all."]]}],
st:{"t": "アキラの 新製品", "e": "Akira's new product", "s": [["アキラは、電気メーカーで省エネ家電の開発に携わっている。", "アキラは、でんき メーカーで しょうエネ かでんの かいはつに たずさわって いる。", "Akira works on developing energy-saving home appliances at an electronics maker."], ["今、電力の消費が少ない新しい冷蔵庫を試作している。", "いま、でんりょくの しょうひが すくない あたらしい れいぞうこを しさく して いる。", "Right now Akira is making a prototype of a new fridge that uses little power."], ["しかし、検査でなかなか良い結果が出なかった。", "しかし、けんさで なかなか よい けっかが でなかった。", "But the inspections kept giving poor results."], ["上司は「同じところで何度も失敗するようでは、発売は無理だ」と言った。", "じょうしは「おなじ ところで なんども しっぱい する ようでは、はつばいは むりだ」と いった。", "The boss said, \"If you keep failing at the same point, there's no way we can release it.\""], ["アキラは落ち込んだが、「ここでやめるくらいなら、最初から始めなかった」と思った。", "アキラは おちこんだが、「ここで やめる くらいなら、さいしょから はじめなかった」と おもった。", "Akira felt down, but thought, \"If I were going to quit now, I wouldn't have started at all.\""], ["そこで、回路の設計を一から見直すことにした。", "そこで、かいろの せっけいを いちから みなおす ことに した。", "So Akira decided to rethink the circuit design from scratch."], ["チームのみんなも、夜遅くまでデータの処理を手伝ってくれた。", "チームの みんなも、よる おそくまで データの しょりを てつだって くれた。", "Everyone on the team also helped process the data until late at night."], ["一か月後、ついに精密な検査に合格した。", "いっかげつご、ついに せいみつな けんさに ごうかく した。", "A month later, it finally passed the precise inspection."], ["この冷蔵庫は、前の製品の半分の電力で動く画期的なものだった。", "この れいぞうこは、まえの せいひんの はんぶんの でんりょくで うごく かっきてきな ものだった。", "This fridge was groundbreaking: it ran on half the power of the previous product."], ["会社は、すぐに特許を申請した。", "かいしゃは、すぐに とっきょを しんせい した。", "The company applied for a patent right away."], ["アキラは「みんなの協力なしには、できませんでした」と言った。", "アキラは「みんなの きょうりょく なしには、できませんでした」と いった。", "Akira said, \"I couldn't have done it without everyone's help.\""], ["その冷蔵庫は、すぐに多くの家庭に浸透した。", "その れいぞうこは、すぐに おおくの かていに しんとう した。", "The fridge quickly became common in many homes."]], "q": [["What is Akira developing?", "An energy-saving fridge", "A smartphone", "A solar car"], ["What did the boss warn about?", "Failing again and again at the same point", "Spending too much money", "Working too late"], ["What did Akira decide to do?", "Rethink the circuit design from scratch", "Quit the project", "Buy a new machine"], ["What did the company do after the fridge passed?", "Applied for a patent", "Closed the factory", "Lowered the price"]]},
pq:[["こんな かんたんな ミスを する＿＿、この しごとは まかせられない。", "ようでは", ["ようでは", "くらいなら", "なしに"], "If you make easy mistakes like this, I can't trust you with this job."], ["みんなの きょうりょく＿＿、この プロジェクトは せいこう しなかった。", "なしには", ["なしには", "ようでは", "くらいなら"], "Without everyone's cooperation, this project wouldn't have succeeded."], ["あんな ひとに たのむ＿＿、じぶんで やった ほうが いい。", "くらいなら", ["くらいなら", "ようでは", "なしでは"], "I'd rather do it myself than ask that person."], ["どりょく＿＿ せいこうは ない。", "なくして", ["なくして", "くらいなら", "ようでは"], "There is no success without effort."], ["あさ おきられない＿＿、しゃかいじんと して やって いけないよ。", "ようでは", ["ようでは", "なしに", "くらいなら"], "If you can't get up in the morning, you won't make it as a working adult."], ["とちゅうで やめる＿＿、さいしょから やらない ほうが ましだ。", "くらいなら", ["くらいなら", "なしでは", "ようでは"], "If you're going to quit halfway, better not to start at all."], ["スマホ＿＿ いきて いけない ひとが ふえて いる。", "なしでは", ["なしでは", "くらいなら", "ようでは"], "More and more people can't live without a smartphone."], ["しめきりを まもれない＿＿、プロとは いえない。", "ようでは", ["ようでは", "なしに", "くらいなら"], "If you can't keep deadlines, you can't call yourself a professional."], ["まずい ものを たべる＿＿、なにも たべない ほうが いい。", "くらいなら", ["くらいなら", "ようでは", "なしに"], "I'd rather eat nothing than eat something awful."], ["かれは ことわり＿＿ へやに はいって きた。", "なしに", ["なしに", "ようでは", "くらいなら"], "He came into the room without asking."]]},
104:{v:`へる|経る|to pass (time), to go through
ふける|更ける|to grow late (night)
あける|明ける|to dawn, to break (day)
ひどり|日取り|date (for an event)
ぜんと|前途|future, prospects
ぜんとようよう|前途洋々|having a bright future
ぜんとたなん|前途多難|many hardships ahead
さい|際|occasion, time
おり|折|occasion, time
じゅうねんぶり|十年振り|for the first time in ten years
かくげつ|隔月|every other month
とうえき|当駅|this station
しゅうじつ|終日|all day
いのる|祈る|to pray
ほうこうてんかん|方向転換|change of direction
めんする|面する|to face
ぜんぽう|前方|front, ahead
こうほう|後方|behind, rear
つきすすむ|突き進む|to push ahead
ふみだす|踏み出す|to step forward
さゆうたいしょう|左右対称|left-right symmetry
むかい|向かい|opposite, across
しょうめん|正面|front
しょうとつ|衝突|collision
はいご|背後|behind, back
こうぶ|後部|rear part
うらがわ|裏側|back side
うらおもて|裏表|both sides; two-faced
ちてん|地点|point, spot
くかくせいり|区画整理|land readjustment
よち|余地|room, space
りょうど|領土|territory
いったい|一帯|the whole area
ぜんいき|全域|the entire area
こうつうもう|交通網|transport network
はったつ|発達|development
ごうかくけん|合格圏|passing range
ごうかくけんない|合格圏内|within passing range
ごうかくけんがい|合格圏外|outside passing range
いっかげつぶり|一か月振り|for the first time in a month
つきぬける|突き抜ける|to go through, to pierce
ふみこむ|踏み込む|to step into
さゆうひたいしょう|左右非対称|asymmetry
スタートちてん|スタート地点|starting point
ゴールちてん|ゴール地点|finish point
こうつうせいり|交通整理|traffic control
つうしんもう|通信網|communications network
ぶんかけん|文化圏|cultural sphere
ときおり|時折|from time to time
かくしゅう|隔週|every other week
にわかに||suddenly
いぜんとして|依然として|still, as before
さんぶんのいち|三分の一|one third`,
g:[{"p": "V（意向形）／Aい→かろう／N・Aな→だろう＋と（も）・が", "m": "\"No matter how/what ~\", \"even if ~\". Whatever happens, the result or the speaker's will does not change. Often with 何を／どんなに／いくら.", "ex": [["誰に何と言われようと、私はこの道を突き進む。", "だれに なんと いわれようと、わたしは この みちを つきすすむ。", "No matter what anyone says to me, I'll push ahead on this path."], ["どんなに遠かろうが、毎年故郷に帰省するつもりだ。", "どんなに とおかろうが、まいとし こきょうに きせい する つもりだ。", "However far it is, I plan to go home to my hometown every year."]]}, {"p": "V（意向形）＋と＋Vまいと／V（意向形）＋が＋Vまいが", "m": "\"Whether (someone) does ~ or not\". Doing or not doing makes no difference to the result. The same verb is repeated: 行こうと行くまいと.", "ex": [["君が参加しようとしまいと、計画は変わらない。", "きみが さんか しようと しまいと、けいかくは かわらない。", "Whether you join or not, the plan won't change."], ["雨が降ろうが降るまいが、試合は行われる。", "あめが ふろうが ふるまいが、しあいは おこなわれる。", "Whether it rains or not, the match will be held."]]}, {"p": "N＋であれ／であろうと", "m": "\"Even if it is N\", \"whoever/whatever it is\". Even for N, the same rule or judgement applies. Often with たとえ or a question word.", "ex": [["たとえ社長であれ、ルールは守らなければならない。", "たとえ しゃちょうで あれ、ルールは まもらなければ ならない。", "Even the company president must follow the rules."], ["理由が何であろうと、遅刻は遅刻だ。", "りゆうが なんで あろうと、ちこくは ちこくだ。", "Whatever the reason, being late is being late."]]}],
st:{"t": "十年振りの 再会", "e": "A reunion after ten years", "s": [["夏休みに、ユキは一年振りに故郷へ帰省した。", "なつやすみに、ユキは いちねんぶりに こきょうへ きせい した。", "In the summer holidays, Yuki went back to the hometown for the first time in a year."], ["駅前は区画整理されて、すっかり変わっていた。", "えきまえは くかく せいり されて、すっかり かわって いた。", "The area in front of the station had been replanned and was completely different."], ["ユキは、かねてから会いたかった旧友のミナミと会う日取りを決めた。", "ユキは、かねてから あいたかった きゅうゆうの ミナミと あう ひどりを きめた。", "Yuki set a date to meet Minami, an old friend Yuki had long wanted to see."], ["二人は、十年振りの再会を果たした。", "ふたりは、じゅうねんぶりの さいかいを はたした。", "The two were finally reunited after ten years."], ["海に面したカフェで、夜が更けるまで話した。", "うみに めんした カフェで、よるが ふけるまで はなした。", "They talked at a café facing the sea until late at night."], ["ミナミは「だれに何と言われようと、料理の道を進む」と話した。", "ミナミは「だれに なんと いわれようと、りょうりの みちを すすむ」と はなした。", "Minami said, \"No matter what anyone says, I'll follow the path of cooking.\""], ["「店を出すのは大変だよ」と言う人もいたが、気にしなかった。", "「みせを だすのは たいへんだよ」と いう ひとも いたが、き に しなかった。", "Some people said, \"Opening a restaurant is hard,\" but Minami didn't mind."], ["「お客さんが来ようと来るまいと、毎日おいしいものを作るだけ」", "「おきゃくさんが こようと くるまいと、まいにち おいしい ものを つくる だけ」", "\"Whether customers come or not, I'll just make something tasty every day.\""], ["ユキは、ミナミの前途は明るいと思った。", "ユキは、ミナミの ぜんとは あかるいと おもった。", "Yuki thought Minami had a bright future ahead."], ["ユキも「相手がだれであれ、自分の絵を見てもらいたい」と話した。", "ユキも「あいてが だれで あれ、じぶんの えを みて もらいたい」と はなした。", "Yuki also said, \"Whoever it is, I want people to see my paintings.\""], ["二人は、時折連絡を取り合うことを約束した。", "ふたりは、ときおり れんらくを とりあう ことを やくそく した。", "The two promised to keep in touch from time to time."], ["帰りの電車で、ユキは新しい一歩を踏み出す勇気をもらった気がした。", "かえりの でんしゃで、ユキは あたらしい いっぽを ふみだす ゆうきを もらった きが した。", "On the train home, Yuki felt they had been given the courage to take a new step forward."]], "q": [["What had changed in front of the station?", "It had been replanned", "A new school was built", "It was closed"], ["How long since Yuki and Minami last met?", "Ten years", "One year", "One month"], ["What did Minami say about customers?", "Whether they come or not, Minami will just cook well every day", "Minami needs a lot of customers", "Minami will close the shop"], ["What did the two promise?", "To keep in touch from time to time", "To open a shop together", "To travel abroad together"]]},
pq:[["だれに なんと いわれ＿＿、わたしは この みちを つきすすむ。", "ようと", ["ようと", "まいと", "であれ"], "No matter what anyone says, I'll push ahead on this path."], ["きみが さんか しようと＿＿、けいかくは かわらない。", "しまいと", ["しまいと", "しようと", "であれ"], "Whether you join or not, the plan won't change."], ["たとえ しゃちょうで＿＿、ルールは まもらなければ ならない。", "あれ", ["あれ", "あろうが", "いようと"], "Even the company president must follow the rules."], ["どんなに とお＿＿、まいとし こきょうに かえる つもりだ。", "かろうが", ["かろうが", "くても", "いようと"], "However far it is, I plan to go home every year."], ["あめが ふろうが ふる＿＿、しあいは おこなわれる。", "まいが", ["まいが", "ようが", "であれ"], "Whether it rains or not, the match will be held."], ["りゆうが なんで＿＿、ちこくは ちこくだ。", "あろうと", ["あろうと", "あれば", "いようと"], "Whatever the reason, being late is being late."], ["まわりが どう おもおう＿＿、きに しない。", "と", ["と", "が", "まいと"], "Whatever people around me think, I don't care."], ["いこうと いく＿＿、あなたの じゆうです。", "まいと", ["まいと", "ようと", "であれ"], "Whether you go or not is up to you."], ["こどもで＿＿ おとなで あれ、ひとの いのちの おもさは おなじだ。", "あれ", ["あれ", "あろう", "いよう"], "Whether child or adult, the value of a life is the same."], ["どんなに くるしかろう＿＿、さいごまで やりぬく。", "と", ["と", "まいと", "であれ"], "However hard it is, I'll see it through to the end."]]},
105:{v:`ぜんてい|前提|premise, assumption
ととのう|整う|to be in place, to be ready
みたす|満たす|to meet, to satisfy
ゆうり|有利|favorable, advantageous
ふり|不利|unfavorable, disadvantageous
ていじ|提示|presenting, offering
けんしょう|検証|verification, testing
かさなりあう|重なり合う|to overlap, to pile up together
けっかろん|結果論|hindsight
しょせん||after all, ultimately
けんきゅうせいか|研究成果|research results
めど|目途|prospect, outlook (in sight)
ゆいしょ|由緒|history, pedigree
ゆらい|由来|origin
ちめい|地名|place name
そうほう|双方|both sides
おもわく|思惑|intention, expectation
おいこむ|追い込む|to corner, to drive into
ごうい|合意|agreement, consent
だきょう|妥協|compromise
たいとう|対等|equal (footing)
ふびょうどう|不平等|inequality
たいじんかんけい|対人関係|interpersonal relationships
あいだがら|間柄|relationship (between people)
しんこう|親交|friendship, friendly relations
こくさいこうりゅう|国際交流|international exchange
いへん|異変|unusual event, abnormality
ようだい|容体|condition (of a patient)
きゅうへん|急変|sudden change
あっか|悪化|getting worse
いっぺん|一変|complete change
げきてき|劇的|dramatic
げきへん|激変|sudden, drastic change
すいい|推移|shift, transition over time
へんせん|変遷|changes over time
へんどう|変動|fluctuation
てんしん|転身|career change
はなしこむ|話し込む|to be deep in conversation
りそうろん|理想論|idealistic argument
れんしゅうせいか|練習成果|results of practice
かかわりあう|関わり合う|to be involved with each other
ぶんかこうりゅう|文化交流|cultural exchange
おもわくどおり|思惑通り|as intended, as planned
しぶしぶ|渋々|reluctantly
しょうだく|承諾|consent, agreement`,
g:[{"p": "V（た形）＋ところで", "m": "\"Even if ~ (it would be no use)\". Even if you do something, the result you hope for will not come. The second half is negative or shows it is pointless. Often with いくら／どんなに.", "ex": [["今から急いだところで、間に合わないだろう。", "いまから いそいだ ところで、まにあわないだろう。", "Even if we hurry now, we probably won't make it."], ["いくら謝ったところで、許してもらえないだろう。", "いくら あやまった ところで、ゆるして もらえないだろう。", "However much I apologise, I probably won't be forgiven."]]}, {"p": "Vば＋Vた＋で／Aい-ければ＋Aい＋で／N・Aななら＋N・Aな＋で／Vたら＋Vた＋で", "m": "\"If ~, then (that brings its own problem)\". Whether or not something happens, there is some trouble either way. The same word is repeated: あればあったで.", "ex": [["お金はなければ困るが、あればあったで心配が増える。", "おかねは なければ こまるが、あれば あったで しんぱいが ふえる。", "Without money you're in trouble, but if you have it, that brings more worries."], ["子どもが小さいうちは大変だが、大きくなったらなったで別の悩みがある。", "こどもが ちいさい うちは たいへんだが、おおきく なったら なったで べつの なやみが ある。", "Small children are hard work, but once they grow up, there are other worries."]]}, {"p": "V（辞書形）＋べく（する→すべく）", "m": "\"In order to ~\", \"with the aim of ~\". A formal way to show purpose, used in writing and speeches. The second half is an action taken for that purpose.", "ex": [["夢を実現すべく、毎日努力している。", "ゆめを じつげん すべく、まいにち どりょく して いる。", "I work hard every day in order to make my dream come true."], ["新製品を開発すべく、研究チームが作られた。", "しんせいひんを かいはつ すべく、けんきゅう チームが つくられた。", "A research team was formed to develop a new product."]]}],
st:{"t": "店長の 交渉", "e": "The manager's negotiation", "s": [["店長は、店でパンを出すべく、近所のパン屋と交渉を始めた。", "てんちょうは、みせで パンを だすべく、きんじょの パンやと こうしょうを はじめた。", "In order to serve bread at the shop, the manager began negotiating with a nearby bakery."], ["しかし、双方の思惑は一致しなかった。", "しかし、そうほうの おもわくは いっち しなかった。", "However, the intentions of the two sides did not match."], ["パン屋は高い値段を、店長は安い値段を考えていた。", "パンやは たかい ねだんを、てんちょうは やすい ねだんを かんがえて いた。", "The bakery had a high price in mind, and the manager a low one."], ["ハルは「今さら話し合ったところで、合意できないでしょう」と言った。", "ハルは「いまさら はなしあった ところで、ごうい できないでしょう」と いった。", "Haru said, \"Even if you talk it over now, you won't reach an agreement.\""], ["店長は「話し合わなければ何も変わらない」と答えた。", "てんちょうは「はなしあわなければ なにも かわらない」と こたえた。", "The manager answered, \"If we don't talk, nothing will change.\""], ["店長は、毎晩パン屋の主人と話し込んだ。", "てんちょうは、まいばん パンやの しゅじんと はなしこんだ。", "Every evening, the manager was deep in conversation with the bakery owner."], ["やがて、二人の間柄は少しずつ変わっていった。", "やがて、ふたりの あいだがらは すこしずつ かわって いった。", "Before long, the relationship between the two gradually changed."], ["結局、双方が少しずつ妥協して、対等な条件で合意した。", "けっきょく、そうほうが すこしずつ だきょう して、たいとうな じょうけんで ごうい した。", "In the end, both sides compromised a little and agreed on equal terms."], ["パン屋の主人は、渋々値段を下げることを承諾した。", "パンやの しゅじんは、しぶしぶ ねだんを さげる ことを しょうだく した。", "The bakery owner reluctantly agreed to lower the price."], ["パンを出し始めると、店の様子は一変した。", "パンを だしはじめると、みせの ようすは いっぺん した。", "Once the shop started serving bread, it changed completely."], ["お客さんが増えれば増えたで、ハルの仕事も忙しくなった。", "おきゃくさんが ふえれば ふえたで、ハルの しごとも いそがしく なった。", "With more customers, Haru's work got busier too."], ["それでも、ハルは「いい結果をもたらしましたね」と笑った。", "それでも、ハルは「いい けっかを もたらしましたね」と わらった。", "Even so, Haru smiled and said, \"It brought good results.\""]], "q": [["Why did the manager start negotiating?", "To serve bread at the shop", "To sell the shop", "To hire a new worker"], ["What did Haru think at first?", "Talking more would not lead to an agreement", "It would be easy to agree", "The bread was too cheap"], ["How did they finally agree?", "Both sides compromised a little", "The manager gave up", "The bakery closed"], ["What happened when customers increased?", "Haru's work got busier", "The shop closed early", "The bread ran out"]]},
pq:[["いまから いそいだ＿＿、まにあわないだろう。", "ところで", ["ところで", "ところに", "ところを"], "Even if we hurry now, we probably won't make it."], ["いくら あやまった＿＿、ゆるして もらえない。", "ところで", ["ところで", "ばかりに", "うえで"], "However much I apologise, I won't be forgiven."], ["おかねは なければ こまるが、あれば あった＿＿ しんぱいが ふえる。", "で", ["で", "ので", "のに"], "Without money you're in trouble, but having it brings more worries."], ["こどもが おおきく なったら なった＿＿ べつの なやみが ある。", "で", ["で", "から", "まで"], "Once children grow up, there are other worries."], ["ゆめを じつげん す＿＿、まいにち どりょく して いる。", "べく", ["べく", "べき", "べし"], "I work hard every day to make my dream come true."], ["しんせいひんを かいはつ す＿＿、けんきゅう チームが つくられた。", "べく", ["べく", "べき", "べからず"], "A research team was formed to develop a new product."], ["ひまなら ひま＿＿、たいくつで こまる。", "で", ["で", "に", "と"], "If I'm free, then I get bored."], ["いまさら はなしあった＿＿、ごういは できないでしょう。", "ところで", ["ところで", "ところへ", "ところだ"], "Even if you talk it over now, you won't reach an agreement."], ["しけんに ごうかく す＿＿、よる おそくまで べんきょう した。", "べく", ["べく", "べき", "べし"], "I studied until late at night in order to pass the exam."], ["くるまが あれば あった＿＿ おかねが かかる。", "で", ["で", "も", "が"], "If you have a car, it costs money."]]},
106:{v:`あて||aim; something to rely on, expectation
ひょうし|拍子|beat, rhythm; the moment (something happens)
てびょうし|手拍子|clapping in time
ふし|節|joint, node; melody; a point that suggests something
せいふすじ|政府筋|government sources
もよう|模様|pattern; state of things; it seems that
みずたまもよう|水玉模様|polka-dot pattern
はなもよう|花模様|floral pattern
さま|様|appearance, look; to look the part (様になる)
がら|柄|pattern; character, nature; air, look
じく|軸|axis, shaft; core, pillar
しん|芯|core, lead (of a pencil); deep inside; inner strength
すき|隙|gap; unguarded moment, opening
ひび||crack; rift
みぞ|溝|ditch; groove; gap, rift
わく|枠|frame; limit, scope
ふち|縁|edge, rim`,
g:[{"p": "V（ない形）＋んがため（に）／んがための（する→せんがため）", "m": "\"In order to ~\", \"for the sake of ~\". A formal, old-style way to show a strong purpose. The second half is an effort made for it.", "ex": [["試合に勝たんがため、厳しい練習に耐えた。", "しあいに かたんがため、きびしい れんしゅうに たえた。", "In order to win the match, I put up with hard training."], ["生きんがために、必死で働いた。", "いきんがために、ひっしで はたらいた。", "I worked desperately just to stay alive."]]}, {"p": "N＋をもって（手段）", "m": "\"By means of N\", \"with N\". A formal way to show the means or method. Also をもってすれば: \"if you use N\".", "ex": [["結果は書面をもってお知らせします。", "けっかは しょめんを もって おしらせ します。", "We will inform you of the results in writing."], ["彼の実力をもってすれば、合格は間違いない。", "かれの じつりょくを もって すれば、ごうかくは まちがいない。", "With his ability, he is sure to pass."]]}, {"p": "Vば／Aい-ければ／N・Aなであれば＋こそ", "m": "\"Precisely because ~\", \"only because ~\". Stresses that this reason, and no other, leads to the result. The end is often のだ／のです.", "ex": [["家族を愛していればこそ、厳しいことも言うのだ。", "かぞくを あいして いれば こそ、きびしい ことも いうのだ。", "It is precisely because I love my family that I say hard things."], ["健康であればこそ、好きな仕事ができる。", "けんこうで あれば こそ、すきな しごとが できる。", "Only because you are healthy can you do the work you love."]]}],
st:{"t": "ケンタの ダンス大会", "e": "Kenta's dance contest", "s": [["ケンタは、ダンス大会で勝たんがため、毎日厳しい練習を続けていた。", "ケンタは、ダンス たいかいで かたんがため、まいにち きびしい れんしゅうを つづけて いた。", "To win the dance contest, Kenta kept training hard every day."], ["森先生は「ケンタは筋がいい」とほめてくれた。", "もりせんせいは「ケンタは すじが いい」と ほめて くれた。", "Mori-sensei praised Kenta, saying, \"Kenta has a natural talent.\""], ["しかし、チームのアキラとの間には、小さな溝ができていた。", "しかし、チームの アキラとの あいだには、ちいさな みぞが できて いた。", "However, a small rift had formed between Kenta and Akira on the team."], ["練習の時、二人の拍子がなかなか合わなかったのだ。", "れんしゅうの とき、ふたりの ひょうしが なかなか あわなかったのだ。", "At practice, the two just couldn't get their beat to match."], ["ある日、ケンタは練習の隙を見て、アキラと話し込んだ。", "あるひ、ケンタは れんしゅうの すきを みて、アキラと はなしこんだ。", "One day, Kenta found a gap in practice and had a long talk with Akira."], ["アキラは「ケンタは上手だけど、一人で踊っているみたいだ」と言った。", "アキラは「ケンタは じょうずだけど、ひとりで おどって いる みたいだ」と いった。", "Akira said, \"You're good, Kenta, but it's like you're dancing alone.\""], ["ケンタは「チームが大切であればこそ、もっと上手になりたかったんだ」と答えた。", "ケンタは「チームが たいせつで あれば こそ、もっと じょうずに なりたかったんだ」と こたえた。", "Kenta answered, \"It's precisely because the team matters to me that I wanted to get better.\""], ["その日から、二人は手拍子をもって、毎日リズムを合わせた。", "そのひから、ふたりは てびょうしを もって、まいにち リズムを あわせた。", "From that day, the two matched their rhythm every day by clapping in time."], ["やがて、二人の踊る姿が様になってきた。", "やがて、ふたりの おどる すがたが さまに なって きた。", "Before long, the two of them dancing together started to look the part."], ["大会の日、会場の模様はテレビでも放送された。", "たいかいの ひ、かいじょうの もようは テレビでも ほうそう された。", "On the day of the contest, the scene at the venue was even shown on TV."], ["観客は手拍子を打って、チームを応援した。", "かんきゃくは てびょうしを うって、チームを おうえん した。", "The audience clapped along and cheered for the team."], ["結果は二位だったが、二人の間にもう溝はなかった。", "けっかは にいだったが、ふたりの あいだに もう みぞは なかった。", "They came second, but there was no longer any rift between the two."]], "q": [["Why was Kenta training hard every day?", "To win the dance contest", "To appear on TV", "To become a teacher"], ["What was the problem between Kenta and Akira?", "Their beats didn't match", "Akira quit the team", "Akira was injured"], ["Why did Kenta want to get better?", "Because the team mattered to Kenta", "To beat Akira", "To win money"], ["What was the result of the contest?", "Second place", "First place", "They didn't take part"]]},
pq:[["しあいに かた＿＿、きびしい れんしゅうに たえた。", "んがため", ["んがため", "ないため", "ようため"], "In order to win the match, I put up with hard training."], ["いき＿＿ために、ひっしで はたらいた。", "んが", ["んが", "ない", "よう"], "I worked desperately just to stay alive."], ["けっかは しょめん＿＿ おしらせ します。", "をもって", ["をもって", "にもって", "をめぐって"], "We will inform you of the results in writing."], ["かれの じつりょく＿＿ すれば、ごうかくは まちがいない。", "をもって", ["をもって", "をめぐって", "にとって"], "With his ability, he is sure to pass."], ["かぞくを あいして いれば＿＿、きびしい ことも いうのだ。", "こそ", ["こそ", "さえ", "まで"], "It's precisely because I love my family that I say hard things."], ["けんこうで あれば＿＿、すきな しごとが できる。", "こそ", ["こそ", "しか", "ほど"], "Only because you are healthy can you do the work you love."], ["ちちは あなたを しんぱい すれ＿＿、おこったのだ。", "ばこそ", ["ばこそ", "ばかり", "ばさえ"], "Your father got angry precisely because he worries about you."], ["ふたりは てびょうし＿＿、リズムを あわせた。", "をもって", ["をもって", "にかけて", "をこめて"], "The two matched their rhythm by clapping in time."], ["ゆめを かなえ＿＿、くにを でた。", "んがため", ["んがため", "ないため", "るため"], "To make the dream come true, I left my country."], ["しんらい して いれば＿＿、しごとを まかせるのだ。", "こそ", ["こそ", "だけ", "さえ"], "It's precisely because I trust you that I leave the work to you."]]},
107:{v:`うえる|飢える|to starve; to hunger for
うるおう|潤う|to be moist; to prosper
おかす|犯す|to commit (a crime, a mistake)
おかす|侵す|to violate (rights); to attack (of an illness)
おかす|冒す|to brave, to risk
かえりみる|顧みる|to look back on; to care about
かえりみる|省みる|to reflect on oneself
かすむ||to become hazy; to blur; to be overshadowed
からむ|絡む|to get tangled; to be involved; to pester
くだく|砕く|to crush; to shatter (a dream); to explain simply
くれる|暮れる|to get dark; to be lost (in grief); to be at a loss
さらう||to kidnap; to steal (the show); to dredge
しきる|仕切る|to partition; to run, to manage
しのぐ||to get through, to endure; to surpass
たつ|絶つ|to cut off (contact, hope); to end (a life)
つのる|募る|to grow stronger (a feeling); to recruit
ねばる|粘る|to be sticky; to persevere; to stay a long time
はかる|謀る|to plot
はかる|諮る|to refer (to a meeting) for discussion
はじく||to flick; to repel (water); to reject
はずむ|弾む|to bounce; to pant; to be excited; to be lively; to give generously
ひかえる|控える|to wait in readiness; to be coming up; to cut down on; to note down
ふるまう||to behave; to treat (someone to food or drink)
まぎれる|紛れる|to get mixed in; to be distracted; to take one's mind off
もがく||to struggle; to flounder
もむ||to massage; to be jostled; to be toughened
もよおす|催す|to hold (an event); to feel (an urge)`,
g:[{"p": "N／普通形＋とあって", "m": "\"Because (it is a special situation), naturally ~\". The first half is an unusual situation; the second half is the result you would expect. Used for what the speaker observes, not for their own wishes.", "ex": [["連休とあって、観光地はどこも人でいっぱいだ。", "れんきゅうと あって、かんこうちは どこも ひとで いっぱいだ。", "Since it is a long holiday, every tourist spot is packed with people."], ["人気歌手が来るとあって、会場には大勢のファンが集まった。", "にんき かしゅが くると あって、かいじょうには おおぜいの ファンが あつまった。", "Because a popular singer was coming, a big crowd of fans gathered at the venue."]]}, {"p": "N／普通形（わけ）＋ではあるまいし（じゃあるまいし）", "m": "\"It's not as if ~, so ...\". The speaker points out that something is not the case, then criticises, advises or tells someone off. Casual form: じゃあるまいし.", "ex": [["子供ではあるまいし、一人で起きられるでしょう。", "こどもでは あるまいし、ひとりで おきられるでしょう。", "You're not a child, so surely you can get up by yourself."], ["一生会えないわけではあるまいし、そんなに泣かないで。", "いっしょう あえない わけでは あるまいし、そんなに なかないで。", "It's not as if we'll never meet again, so don't cry so much."]]}, {"p": "Nの／Vる・Vた＋手前", "m": "\"Since I have (said/done) ~ (I can't lose face)\". Because of what you said or did, or because others are watching, you have to act a certain way.", "ex": [["絶対に合格すると言った手前、今さら諦められない。", "ぜったいに ごうかく すると いった てまえ、いまさら あきらめられない。", "Since I said I would definitely pass, I can't give up now."], ["子供の手前、親が約束を破るわけにはいかない。", "こどもの てまえ、おやが やくそくを やぶる わけには いかない。", "With the children watching, parents can't break a promise."]]}],
st:{"t": "商店街の 夏祭り", "e": "The shopping street's summer festival", "s": [["夏休みとあって、駅前の商店街では夏祭りが催された。", "なつやすみと あって、えきまえの しょうてんがいでは なつまつりが もよおされた。", "Since it was the summer holidays, a summer festival was held on the shopping street by the station."], ["祭りを仕切るのは、店長だった。", "まつりを しきるのは、てんちょう だった。", "The person running the festival was the manager."], ["店長は、手伝ってくれる人を募った。", "てんちょうは、てつだって くれる ひとを つのった。", "The manager asked for people to help."], ["ハルとケンタは「手伝います」と言った手前、朝から準備をした。", "ハルと ケンタは「てつだいます」と いった てまえ、あさから じゅんびを した。", "Having said \"We'll help,\" Haru and Kenta got things ready from the morning."], ["二人は飾り付けに凝って、夜まで粘った。", "ふたりは かざりつけに こって、よるまで ねばった。", "The two put a lot of care into the decorations and kept at it until night."], ["当日は朝から暑く、冷たい飲み物で暑さをしのいだ。", "とうじつは あさから あつく、つめたい のみもので あつさを しのいだ。", "On the day it was hot from the morning, and they got through the heat with cold drinks."], ["太鼓の音が商店街に響いて、子どもたちの声が弾んだ。", "たいこの おとが しょうてんがいに ひびいて、こどもたちの こえが はずんだ。", "The sound of drums echoed down the street, and the children's voices were full of excitement."], ["人が多くて、ケンタは人ごみに紛れて見えなくなった。", "ひとが おおくて、ケンタは ひとごみに まぎれて みえなく なった。", "There were so many people that Kenta got lost in the crowd and disappeared from view."], ["ハルがとほうに暮れていると、ケンタが笑って戻ってきた。", "ハルが とほうに くれて いると、ケンタが わらって もどって きた。", "While Haru was at a loss, Kenta came back laughing."], ["「子どもではあるまいし、迷子になんかならないよ」とケンタは言った。", "「こどもでは あるまいし、まいごに なんか ならないよ」と ケンタは いった。", "\"I'm not a kid, I won't get lost,\" said Kenta."], ["祭りのおかげで、商店街の店はどこも潤った。", "まつりの おかげで、しょうてんがいの みせは どこも うるおった。", "Thanks to the festival, every shop on the street did good business."], ["夜空に花火が上がると、みんなの口からため息が漏れた。", "よぞらに はなびが あがると、みんなの くちから ためいきが もれた。", "When fireworks rose into the night sky, a sigh escaped from everyone."]], "q": [["Who ran the festival?", "The manager", "Haru", "Kenta"], ["Why did Haru and Kenta start getting ready in the morning?", "Because they had said they would help", "Because they were paid", "Because it was raining"], ["What happened to Kenta in the crowd?", "Kenta got lost from view", "Kenta fell over", "Kenta went home"], ["What did the festival do for the shops?", "Every shop did good business", "The shops closed early", "The shops lost money"]]},
pq:[["れんきゅう＿＿、かんこうちは どこも ひとで いっぱいだ。", "とあって", ["とあって", "としても", "とはいえ"], "Since it is a long holiday, every tourist spot is packed."], ["にんき かしゅが くる＿＿、かいじょうには おおぜいの ファンが あつまった。", "とあって", ["とあって", "にしては", "ものの"], "Because a popular singer was coming, many fans gathered."], ["こども＿＿、ひとりで おきられるでしょう。", "ではあるまいし", ["ではあるまいし", "だからこそ", "であっても"], "You're not a child, so surely you can get up by yourself."], ["いっしょう あえない わけ＿＿、そんなに なかないで。", "ではあるまいし", ["ではあるまいし", "でなければ", "だとしたら"], "It's not as if we'll never meet again, so don't cry so much."], ["ぜったいに ごうかく すると いった＿＿、いまさら あきらめられない。", "てまえ", ["てまえ", "うえで", "あげく"], "Since I said I would definitely pass, I can't give up now."], ["こどもの＿＿、おやが やくそくを やぶる わけには いかない。", "てまえ", ["てまえ", "ために", "おかげ"], "With the children watching, parents can't break a promise."], ["てつだうと いった＿＿、あさから じゅんびを した。", "てまえ", ["てまえ", "くせに", "ばかりか"], "Having said I'd help, I got ready from the morning."], ["なつやすみ＿＿、こうえんは こどもで にぎやかだ。", "とあって", ["とあって", "にもかかわらず", "をよそに"], "Since it's the summer holidays, the park is lively with children."], ["かみさま＿＿、みらいの ことなんか わからない。", "じゃあるまいし", ["じゃあるまいし", "だからこそ", "にしても"], "I'm not God, so I can't know the future."], ["みんなに じまん した＿＿、まける わけには いかない。", "てまえ", ["てまえ", "とたん", "すえ"], "Since I boasted to everyone, I can't lose."]]},
108:{v:`おろそかにする||to neglect; to be careless about
やんわり||gently; softly (turn down, say)
とおまわしに|遠回しに|indirectly; in a roundabout way
それとなく||casually; by hinting
そっけなく||curtly; coldly
ぶっきらぼうに||bluntly; brusquely
もんだいなく|問題なく|without any problem
えんかつに|円滑に|smoothly (run, proceed)
あざやかに|鮮やかに|vividly; brilliantly
せんめいに|鮮明に|clearly; sharply
けむたい|煙たい|smoky; (person) awkward to be around
わずらわしい|煩わしい|troublesome; bothersome
いやに||strangely; awfully
みょうに|妙に|curiously; strangely
かわるがわる|代わる代わる|by turns; one after another
こうごに|交互に|alternately
とっさに||instantly; on the spur of the moment
はんしゃてきに|反射的に|reflexively
ふいに|不意に|suddenly; unexpectedly
とつじょ|突如|suddenly; all of a sudden
しゅうし|終始|from beginning to end; throughout
じぜんに|事前に|in advance; before the event
かろうじて|辛うじて|barely; narrowly
ことごとく||all; without exception
のこらず|残らず|all; without leaving any
まるごと|丸ごと|whole; in its entirety
もっぱら||mostly; exclusively
めんどうな|面倒な|troublesome; tedious
まるっきり||(not) at all; completely
ろくに||(not) properly; (not) well enough
まんぞくに|満足に|properly; satisfactorily
やけに||awfully; terribly
しいて|強いて|forcibly; if I had to
エレガントな||elegant
たくましい||tough; sturdy; resilient
タフな||tough
みどころがある|見所がある|promising; worth watching
しょうらいせいがある|将来性がある|having a future; with potential
きたいできる|期待できる|promising; can be counted on
ぞんざいな||rough; careless; rude
ぶれいな|無礼な|rude; impolite
つれない||cold; unfriendly
あやふやな||vague; uncertain
あいまいな||ambiguous; vague
はっきりしない||unclear; not definite
さえない|冴えない|dull; gloomy; not feeling well
すっきりしない||not refreshed; not clear
さわやかな||refreshing; pleasant
きもちのいい|気持ちのいい|pleasant; feeling good
ばかばかしい||ridiculous; absurd
ばからしい||foolish; silly
くだらない||worthless; trivial; silly
かんそな|簡素な|simple; plain
シンプルな||simple
しっそな|質素な|frugal; modest
ややこしい||complicated; confusing
まちがえやすい|間違えやすい|easy to mistake
めざましい|目覚ましい|remarkable; spectacular
おどろくべき|驚くべき|astonishing; surprising`,
g:[{"p": "N（である）／普通形＋ゆえ（に）、Nゆえの N", "m": "\"Because of ~; due to ~\". A formal, written way to give a reason. Nゆえの N describes something that comes from that reason (若さゆえの失敗 = a mistake that comes from being young).", "ex": [["若さゆえに、失敗することもある。", "わかさ ゆえに、しっぱい する ことも ある。", "Because of youth, people sometimes fail."], ["貧しさゆえに、学校に行けない子どもがいる。", "まずしさ ゆえに、がっこうに いけない こどもが いる。", "There are children who can't go to school because of poverty."]]}, {"p": "N／Vる＋にかたくない", "m": "\"It is not hard to ~; one can easily ~\". Used with a few words of imagining or understanding: 想像、理解、察する. Written, formal style.", "ex": [["子どもを心配する親の気持ちは、想像にかたくない。", "こどもを しんぱい する おやの きもちは、そうぞうに かたくない。", "It is easy to imagine how worried parents feel about their children."], ["彼女がどれほど悲しんだかは、察するにかたくない。", "かのじょが どれほど かなしんだかは、さっするに かたくない。", "It's not hard to guess how sad she was."]]}, {"p": "Vる＋に＋Vない（可能形）、Vよう＋にも＋Vない（可能形）", "m": "\"Want to ~ but can't\". The same verb is said twice: first the wish, then the negative potential form. Shows that some reason makes the action impossible.", "ex": [["言うに言えない事情があって、会に出られなかった。", "いうに いえない じじょうが あって、かいに でられなかった。", "There were reasons I couldn't bring myself to talk about, so I couldn't attend the meeting."], ["雨がひどくて、出かけようにも出かけられない。", "あめが ひどくて、でかけようにも でかけられない。", "The rain is so heavy that I can't go out even if I want to."]]}],
st:{"t": "ミナミの 面接", "e": "Minami's job interview", "s": [["ミナミは、事前に面接の準備をした。", "ミナミは、じぜんに めんせつの じゅんびを した。", "Minami got ready for the interview in advance."], ["でも前の夜は緊張して、ろくに眠れなかった。", "でも まえの よるは きんちょう して、ろくに ねむれなかった。", "But the night before, Minami was nervous and barely slept."], ["朝はすがすがしい天気で、少し気分が晴れた。", "あさは すがすがしい てんきで、すこし きぶんが はれた。", "The morning weather was fresh and clear, and Minami felt a little better."], ["会社に着くと、受付の人はそっけなく「お待ちください」と言った。", "かいしゃに つくと、うけつけの ひとは そっけなく「おまちください」と いった。", "At the company, the person at reception said \"Please wait\" in a curt voice."], ["面接をした部長は、終始きびしい顔をしていた。", "めんせつを した ぶちょうは、しゅうし きびしい かおを して いた。", "The department head who did the interview kept a stern face from start to finish."], ["不意にややこしい質問をされて、ミナミはとっさに答えた。", "ふいに ややこしい しつもんを されて、ミナミは とっさに こたえた。", "Suddenly asked a complicated question, Minami answered on the spot."], ["その答えは自分でもあやふやで、言うに言えない不安が残った。", "その こたえは じぶんでも あやふやで、いうに いえない ふあんが のこった。", "Even to Minami the answer felt vague, and an uneasy feeling that was hard to put into words stayed."], ["その日のミナミの気持ちは、想像にかたくない。", "その ひの ミナミの きもちは、そうぞうに かたくない。", "It's easy to imagine how Minami felt that day."], ["帰り道、ハルに電話しようにも、電池が切れていてできなかった。", "かえりみち、ハルに でんわ しようにも、でんちが きれて いて できなかった。", "On the way home Minami wanted to call Haru but couldn't, because the battery had run out."], ["一週間後、会社から連絡が来た。", "いっしゅうかんご、かいしゃから れんらくが きた。", "A week later, the company got in touch."], ["結果は合格だったが、点数は辛うじて足りたそうだ。", "けっかは ごうかく だったが、てんすうは かろうじて たりたそうだ。", "The result was a pass, but apparently the score was only just enough."], ["部長は「若さゆえの元気がうちには必要だ」と言ったそうだ。", "ぶちょうは「わかさ ゆえの げんきが うちには ひつようだ」と いったそうだ。", "The department head reportedly said, \"We need the energy that comes with youth.\""]], "q": [["Why did Minami barely sleep the night before?", "Minami was nervous", "It was too hot", "There was a party"], ["How did the department head look during the interview?", "Stern from start to finish", "Smiling the whole time", "Sleepy"], ["Why couldn't Minami call Haru?", "The battery had run out", "Haru was busy", "Minami forgot the number"], ["What was the result?", "Minami passed, but only just", "Minami failed", "Minami got the top score"]]},
pq:[["わかさ＿＿、しっぱい する ことも ある。", "ゆえに", ["ゆえに", "ことに", "わりに"], "Because of youth, people sometimes fail."], ["まずしさ＿＿、がっこうに いけない こどもが いる。", "ゆえに", ["ゆえに", "ほどに", "うちに"], "There are children who can't go to school because of poverty."], ["わかさ＿＿ げんきが ひつようだ。", "ゆえの", ["ゆえの", "ための", "ような"], "We need the energy that comes with youth."], ["おやの きもちは、そうぞうに＿＿。", "かたくない", ["かたくない", "たえない", "すぎない"], "It's easy to imagine how the parents feel."], ["かのじょの かなしみは、さっするに＿＿。", "かたくない", ["かたくない", "かぎらない", "ちがいない"], "It's not hard to guess her sadness."], ["かれが どれほど くろう したかは、りかいに＿＿。", "かたくない", ["かたくない", "おうじない", "こたえない"], "It's easy to understand how much he struggled."], ["いうに＿＿ じじょうが ある。", "いえない", ["いえない", "いわない", "いいたい"], "There are reasons I can't bring myself to say."], ["あめが ひどくて、でかけようにも＿＿。", "でかけられない", ["でかけられない", "でかけない", "でかけたい"], "The rain is so heavy I can't go out even if I want to."], ["でんちが きれて いて、でんわ しようにも＿＿。", "できなかった", ["できなかった", "しなかった", "したかった"], "The battery was dead, so I couldn't call even though I wanted to."], ["あしが いたくて、あるこうにも＿＿。", "あるけない", ["あるけない", "あるかない", "あるきたい"], "My leg hurts so much I can't walk even if I try."]]},
109:{v:`うっとうしくおもう|うっとうしく思う|to find annoying
いやになる|嫌になる|to get sick of; to come to hate
あんじる|案じる|to worry about; to be anxious about
おだてる||to flatter; to butter up
おもいかえす|思い返す|to think back on
かいこする|回顧する|to look back on; to reminisce
つくす|尽くす|to exhaust; to do all one can
かたむける|傾ける|to devote; to pour (one's energy)
そそぐ|注ぐ|to pour; to devote
しゅうちゅうする|集中する|to concentrate
やりとげる|やり遂げる|to see through; to accomplish
なげだす|投げ出す|to give up; to abandon
ほうりだす|放り出す|to throw out; to abandon (a task)
やめる||to quit; to stop
はりあう|張り合う|to vie with; to compete
きそう|競う|to compete
きそいあう|競い合う|to compete with each other
おおめにみる|大目に見る|to overlook; to turn a blind eye
みなかったことにする|見なかったことにする|to pretend not to have seen
フォローする||to back up; to follow up
とけこむ|溶け込む|to blend in; to fit in
こじれる||to get complicated; to go sour
ぎくしゃくする||to be awkward; to be strained
もつれる||to get tangled
ばてる||to be worn out
くたびれる||to get tired; to wear out
こみあげる|込み上げる|to well up
とだえる|途絶える|to be cut off; to stop
いどう|異動|personnel reassignment; transfer
がいとうする|該当する|to correspond to; to apply to
ほそくする|補足する|to supplement; to add
てきする|適する|to be suitable
さだめる|定める|to set; to establish
ながつづき|長続き|lasting long
キープする||to keep
せっち|設置|installation
そなえつける|備え付ける|to equip; to install
とりつける|取り付ける|to install; to fit
つける|付ける|to attach; to install
かいそう|改装|remodeling; refurbishing
リフォーム||renovation; remodeling
かいちく|改築|rebuilding
しゅうぜん|修繕|repair; mending
けいれき|経歴|career; background
キャリア||career
いきさつ||circumstances; the whole story
こうそう|構想|plan; concept
りてん|利点|advantage
メリット||merit; advantage
よいてん|よい点|good point
ろうほう|朗報|good news
よろこばしいしらせ|喜ばしい知らせ|happy news
よいしらせ|よい知らせ|good news
さいぜん|最善|the best
ベスト||best
あやまち|過ち|fault; wrongdoing
ミス||mistake
あやまり|誤り|error
よそく|予測|prediction; forecast
むいみ|無意味|meaningless
ナンセンス||nonsense
いみがない|意味がない|pointless
あべこべ||reverse; opposite; topsy-turvy
まちまち||various; differing
それぞれ||each; respectively
みとおし|見通し|outlook; prospects
ゆくさき|行く先|the future; destination`,
g:[{"p": "Vて＋（は）いられない", "m": "\"Can't keep ~ing; can't afford to just ~\". The situation is urgent or bad, so the speaker cannot stay in that state any longer. Often with のんびり、じっと、落ち込む、黙る.", "ex": [["試験まであと一週間だ。のんびりしてはいられない。", "しけんまで あと いっしゅうかんだ。のんびり しては いられない。", "The exam is only a week away. I can't just take it easy."], ["子どもが泣いているのを見て、じっとしていられなかった。", "こどもが ないて いるのを みて、じっと して いられなかった。", "Seeing the child crying, I couldn't just stand still."]]}, {"p": "Vる＋べくもない", "m": "\"There is no way ~; ~ is out of the question\". Used with a few verbs such as 望む、知る、比べる. Formal, written style. する becomes すべくもない.", "ex": [["こんな小さな店では、大きな利益など望むべくもない。", "こんな ちいさな みせでは、おおきな りえきなど のぞむべくも ない。", "A small shop like this can't possibly hope for a big profit."], ["当時の私には、親の苦労など知るべくもなかった。", "とうじの わたしには、おやの くろうなど しるべくも なかった。", "Back then I had no way of knowing how hard my parents worked."]]}, {"p": "Vる＋べからず、Vる＋べからざる＋N", "m": "\"Must not ~\". べからず is a strict ban, seen on signs and in rules. べからざる＋N means \"a ~ that must not / cannot be ~\" (欠くべからざる = indispensable). する becomes すべからず. Old, formal style.", "ex": [["芝生に入るべからず。", "しばふに はいる べからず。", "Keep off the grass."], ["水は人が生きるのに欠くべからざるものだ。", "みずは ひとが いきるのに かくべからざる ものだ。", "Water is something people cannot do without to live."]]}],
st:{"t": "アキラの 異動", "e": "Akira's transfer", "s": [["アキラは来月、北の町の支店へ異動することになった。", "アキラは らいげつ、きたの まちの してんへ いどう する ことに なった。", "Akira was going to be transferred to a branch in a northern town next month."], ["森先生にそのことを打ち明けると、先生はアキラの体を案じてくれた。", "もりせんせいに その ことを うちあけると、せんせいは アキラの からだを あんじて くれた。", "When Akira told Mori-sensei about it, the teacher worried about Akira's health."], ["新しい職場では、はじめは気兼ねして、なかなか溶け込めなかった。", "あたらしい しょくばでは、はじめは きがね して、なかなか とけこめなかった。", "At the new workplace, Akira held back at first and found it hard to fit in."], ["でも、いつまでも落ち込んではいられないと思った。", "でも、いつまでも おちこんでは いられないと おもった。", "But Akira thought, \"I can't stay down forever.\""], ["アキラは毎日最善を尽くして、仕事を覚えた。", "アキラは まいにち さいぜんを つくして、しごとを おぼえた。", "Akira did their best every day and learned the job."], ["同じ年の同僚とは、何でも張り合った。", "おなじ としの どうりょうとは、なんでも はりあった。", "Akira competed with a colleague of the same age over everything."], ["寒さと忙しさで、週末にはすっかりばててしまった。", "さむさと いそがしさで、しゅうまつには すっかり ばてて しまった。", "With the cold and the workload, Akira was completely worn out by the weekend."], ["事務所の前には「ごみを捨てるべからず」という古い看板があった。", "じむしょの まえには「ごみを すてる べからず」と いう ふるい かんばんが あった。", "In front of the office there was an old sign that said \"No dumping rubbish.\""], ["ある日、ハルから朗報が届いた。ユキが大会で優勝したという。", "あるひ、ハルから ろうほうが とどいた。ユキが たいかいで ゆうしょう したと いう。", "One day good news came from Haru: Yuki had won the tournament."], ["アキラは胸に何かが込み上げるのを感じた。", "アキラは むねに なにかが こみあげるのを かんじた。", "Akira felt something well up in their chest."], ["その夜、東京では望むべくもない星空を見上げた。", "その よる、とうきょうでは のぞむべくも ない ほしぞらを みあげた。", "That night Akira looked up at a starry sky that you could never hope to see in Tokyo."], ["アキラは、自分の前途は明るいと思った。", "アキラは、じぶんの ぜんとは あかるいと おもった。", "Akira felt that the road ahead was bright."]], "q": [["Where was Akira transferred to?", "A branch in a northern town", "The Tokyo head office", "A school"], ["How was Akira at the new workplace at first?", "Akira held back and found it hard to fit in", "Akira made friends at once", "Akira didn't go to work"], ["What did the old sign say?", "No dumping rubbish", "Keep off the grass", "No entry"], ["What was the good news from Haru?", "Yuki had won the tournament", "Haru got a new job", "Akira could go back to Tokyo"]]},
pq:[["しけんまで あと いっしゅうかんだ。のんびり しては＿＿。", "いられない", ["いられない", "いけない", "たまらない"], "The exam is a week away. I can't just take it easy."], ["こどもが ないて いるのを みて、じっと して＿＿。", "いられなかった", ["いられなかった", "おかなかった", "みなかった"], "Seeing the child crying, I couldn't just stand still."], ["いつまでも おちこんでは＿＿。", "いられない", ["いられない", "すまない", "かぎらない"], "I can't stay down forever."], ["こんな ちいさな みせでは、おおきな りえきなど のぞむ＿＿。", "べくもない", ["べくもない", "べきだ", "べくして"], "A small shop like this can't hope for a big profit."], ["とうじの わたしには、おやの くろうなど しる＿＿。", "べくもなかった", ["べくもなかった", "べきだった", "ほかなかった"], "Back then I had no way of knowing my parents' hardship."], ["とうきょうでは のぞむ＿＿ ほしぞら。", "べくもない", ["べくもない", "べからず", "べく"], "A starry sky you could never hope for in Tokyo."], ["しばふに はいる＿＿。", "べからず", ["べからず", "べくもない", "べきだ"], "Keep off the grass."], ["ごみを すてる＿＿。", "べからず", ["べからず", "まい", "べし"], "No dumping rubbish."], ["みずは いきるのに かく＿＿ ものだ。", "べからざる", ["べからざる", "べき", "べくもない"], "Water is indispensable for living."], ["それは ゆるす＿＿ こういだ。", "べからざる", ["べからざる", "べからず", "べく"], "That is an unforgivable act."]]},
110:{v:`かじょう|過剰|excessive; surplus (more than needed)
かた|過多|too much; excess
かみつ|過密|overcrowded; too dense
かそ|過疎|depopulation; sparsely populated
かんい|簡易|simple; easy to use
かんべん|簡便|simple and convenient
かんりゃく|簡略|simplified; abbreviated
めいろう|明朗|cheerful; open (nothing hidden)
めいかい|明快|clear; lucid
めいりょう|明瞭|clear; distinct
ぼうだい|膨大|enormous; vast (amount)
かだい|過大|excessive; too great
ぜつだい|絶大|immense; tremendous
きはん|規範|norm; standard of behavior
きりつ|規律|discipline; order
きかく|規格|standard; specification (products)
はっかく|発覚|coming to light; being discovered
はっさん|発散|releasing; venting (stress)
ほじゅう|補充|refilling; filling (a vacancy)
ほかん|補完|complementing; making complete
あぜん|唖然|dumbfounded; speechless
ぼうぜん|呆然|stunned; dazed
ばくぜん|漠然|vague; obscure
きぜん|毅然|resolute; firm
べんめい|弁明|explanation; justification
しゃくめい|釈明|explanation (after criticism)
べんご|弁護|defense; standing up for
べんかい|弁解|excuse; making excuses
そんぞく|存続|survival; continued existence
ぞっこう|続行|continuation; carrying on
さんどう|賛同|approval; endorsement
どうちょう|同調|siding with; falling in line
どうかん|同感|the same feeling; agreement
きょうめい|共鳴|resonance; being in sympathy with`,
g:[{"p": "N（として）／Vる＋まじき＋N", "m": "\"A ~ that must never be done (by someone in that position)\". Strongly criticises behaviour that does not fit a role: 教師にあるまじき行為 (conduct unworthy of a teacher). Mostly with ある, 許す, 言う. Formal.", "ex": [["生徒をたたくなんて、教師にあるまじき行為だ。", "せいとを たたくなんて、きょうしに あるまじき こういだ。", "Hitting a student is conduct unworthy of a teacher."], ["それは客に対して言うまじき言葉だ。", "それは きゃくに たいして いうまじき ことばだ。", "Those are words you must never say to a customer."]]}, {"p": "N＋ときたら", "m": "\"When it comes to ~ (I'm fed up)\". Brings up a person or thing close to the speaker and then complains or criticises. Casual, spoken.", "ex": [["うちの子ときたら、毎日ゲームばかりしている。", "うちの こときたら、まいにち ゲームばかり して いる。", "As for my kid, all they do every day is play games."], ["このパソコンときたら、すぐに止まってしまう。", "この パソコンときたら、すぐに とまって しまう。", "This computer, honestly, it freezes right away."]]}, {"p": "N＋ともなると、N＋ともなれば", "m": "\"Once it gets to (the level of) ~, naturally ...\". When something reaches a special stage, age or position, a matching result follows.", "ex": [["年末ともなると、どの店も混んでくる。", "ねんまつ ともなると、どの みせも こんで くる。", "Once it gets to the end of the year, every shop gets crowded."], ["社長ともなれば、休みはほとんどないだろう。", "しゃちょう ともなれば、やすみは ほとんど ないだろう。", "Once you're the company president, you probably hardly get any days off."]]}],
st:{"t": "パン屋の ピンチ", "e": "The bakery in a pinch", "s": [["年末ともなると、店長のパン屋はとても忙しくなる。", "ねんまつ ともなると、てんちょうの パンやは とても いそがしく なる。", "Once it gets to the end of the year, the manager's bakery gets very busy."], ["ある日、注文の数が一けた多く入力されていたことが発覚した。", "あるひ、ちゅうもんの かずが ひとけた おおく にゅうりょく されて いた ことが はっかく した。", "One day it came to light that an order had been entered with one zero too many."], ["店には膨大な量の材料が届いた。", "みせには ぼうだいな りょうの ざいりょうが とどいた。", "An enormous amount of ingredients arrived at the shop."], ["店長はそれを見て唖然とした。", "てんちょうは それを みて あぜんと した。", "The manager was speechless at the sight."], ["入力したのはケンタで、「パソコンが悪いんです」と弁解した。", "にゅうりょく したのは ケンタで、「パソコンが わるいんです」と べんかい した。", "It was Kenta who had entered it, and Kenta made the excuse, \"It's the computer's fault.\""], ["店長は毅然とした態度で「店員にあるまじき言い訳だ」と言った。", "てんちょうは きぜんと した たいどで「てんいんに あるまじき いいわけだ」と いった。", "The manager said firmly, \"That's an excuse no shop worker should ever make.\""], ["ケンタは反省して、事情を簡潔に説明する紙を店の前にはった。", "ケンタは はんせい して、じじょうを かんけつに せつめい する かみを みせの まえに はった。", "Kenta thought it over and put up a notice in front of the shop briefly explaining what had happened."], ["「材料が過剰なので、今週はパンを半額にします」と書いた。", "「ざいりょうが かじょうなので、こんしゅうは パンを はんがくに します」と かいた。", "It said, \"We have too many ingredients, so bread is half price this week.\""], ["それを読んだ町の人たちは共感して、次々とパンを買いに来た。", "それを よんだ まちの ひとたちは きょうかん して、つぎつぎと パンを かいに きた。", "The townspeople who read it felt for the shop and came one after another to buy bread."], ["ハルときたら、毎日十個も買っていった。", "ハルと きたら、まいにち じゅっこも かって いった。", "As for Haru, Haru bought ten every single day."], ["店の存続を心配していた店長も、やっとほっとした。", "みせの そんぞくを しんぱい して いた てんちょうも、やっと ほっと した。", "The manager, who had been worried about whether the shop would survive, was finally relieved."], ["「ピンチはチャンスですね」とケンタが言うと、店長も「同感だ」と笑った。", "「ピンチは チャンスですね」と ケンタが いうと、てんちょうも「どうかんだ」と わらった。", "When Kenta said, \"A pinch is a chance,\" the manager laughed and said, \"I agree.\""]], "q": [["What came to light one day?", "An order had one zero too many", "The oven was broken", "Kenta was late every day"], ["What excuse did Kenta give?", "It was the computer's fault", "The manager told Kenta to", "A customer asked for it"], ["What did the notice in front of the shop say?", "Bread was half price that week", "The shop was closing", "They needed new staff"], ["How did the manager feel at the end?", "Relieved", "Angry", "Sad"]]},
pq:[["せいとを たたくなんて、きょうしに ある＿＿ こういだ。", "まじき", ["まじき", "べき", "らしい"], "Hitting a student is conduct unworthy of a teacher."], ["てんいんに ある＿＿ いいわけだ。", "まじき", ["まじき", "ような", "ための"], "That's an excuse no shop worker should make."], ["それは きゃくに たいして いう＿＿ ことばだ。", "まじき", ["まじき", "べく", "はず"], "Those are words you must never say to a customer."], ["うちの こ＿＿、まいにち ゲームばかり して いる。", "ときたら", ["ときたら", "にしては", "ともなると"], "As for my kid, all they do is play games."], ["この パソコン＿＿、すぐに とまって しまう。", "ときたら", ["ときたら", "とあって", "ならでは"], "This computer, honestly, freezes right away."], ["ハル＿＿、まいにち じゅっこも かって いった。", "ときたら", ["ときたら", "ゆえに", "をもって"], "As for Haru, Haru bought ten every day."], ["ねんまつ＿＿、どの みせも こんで くる。", "ともなると", ["ともなると", "ときたら", "にかかわらず"], "Once it gets to the end of the year, every shop gets crowded."], ["しゃちょう＿＿、やすみは ほとんど ないだろう。", "ともなれば", ["ともなれば", "ときたら", "ながらも"], "Once you're president, you hardly get days off."], ["だいがくせい＿＿、じぶんの ことは じぶんで しなければ ならない。", "ともなれば", ["ともなれば", "ときたら", "まじき"], "Once you're a university student, you have to look after yourself."], ["ふゆ＿＿、この やまは ゆきで まっしろに なる。", "ともなると", ["ともなると", "ときたら", "をよそに"], "Once winter comes, this mountain turns white with snow."]]},
111:{v:`はなはだしい||extreme; gross (to an unusual degree)
はなばなしい||brilliant; spectacular
はかばかしい||going well (used with a negative)
あさましい||mean; shameful
いさましい||brave; gallant
いたましい||tragic; heartbreaking
いまわしい||abominable; hateful
なめらか||smooth
あざとい||sly; crafty
めざとい||sharp-eyed; quick to notice
あくどい||vicious; wicked (way of doing things)
おごそか||solemn; dignified
ねだる||to pester for; to coax
はてる||to end; to die
はける||to drain away; to sell out
うるむ||to be moist with tears
くるむ||to wrap (by rolling around)
ひるむ||to flinch; to falter
ほつれる||to fray; to come unstitched
ほどける||to come untied
ほぐれる||to loosen up; to relax
ほころびる||to come apart (seam); to open slightly
とぎれる||to be interrupted; to break off
ちぎれる||to tear off; to be torn
ちぢれる||to be curly; to frizz
なにかと|何かと|in many ways; whenever the occasion arises
なにやら|何やら|something; somehow
なにぶん|何分|after all; please
いわく||according to (someone says)
こころくばり|心配り|thoughtfulness; consideration
こころのこり|心残り|regret; something left undone
てわけ|手分け|splitting up the work
ていれ|手入れ|care; maintenance
てまわし|手回し|arranging in advance
てかげん|手加減|going easy; adjusting to the other person`,
g:[{"p": "N＋ともあろう＋N", "m": "\"Someone/something of the standing of ~ (should not ...)\". Points out that a person in a respected position did something that does not fit it. Usually followed by criticism or surprise.", "ex": [["警察官ともあろう人が、信号を無視するなんて。", "けいさつかん ともあろう ひとが、しんごうを むし するなんて。", "Imagine a police officer, of all people, ignoring a traffic light."], ["一流ホテルともあろうところが、予約を忘れるとは。", "いちりゅう ホテル ともあろう ところが、よやくを わすれるとは。", "To think that a top hotel would forget a reservation."]]}, {"p": "N＋たるもの（は）", "m": "\"Anyone who is a ~ (must / should ...)\". States what a person in a given role ought to do. Stiff, formal, often in advice or rules.", "ex": [["教師たるもの、生徒の前でうそをついてはいけない。", "きょうし たるもの、せいとの まえで うそを ついては いけない。", "Anyone who is a teacher must not lie in front of students."], ["社会人たるものは、時間を守るべきだ。", "しゃかいじん たるものは、じかんを まもる べきだ。", "A working adult ought to be on time."]]}, {"p": "N／普通形＋なりに・なりの", "m": "\"In one's own way, as far as ~ allows\". Accepts that something has limits but still does what fits it: 子供なりに考えた (thought about it in a child's own way).", "ex": [["子供は子供なりに、親のことを心配している。", "こどもは こども なりに、おやの ことを しんぱい して いる。", "Children worry about their parents in their own way."], ["お金がないなら、ないなりの楽しみ方がある。", "おかねが ないなら、ない なりの たのしみかたが ある。", "If you have no money, there are ways to enjoy yourself that suit that."]]}],
st:{"t": "祭りの 店", "e": "The festival stall", "s": [["夏祭りで、ユキとケンタはやきそばの店を出すことになった。", "なつまつりで、ユキと ケンタは やきそばの みせを だす ことに なった。", "At the summer festival, Yuki and Kenta were going to run a yakisoba stall."], ["二人は手分けして、ユキは材料を、ケンタは道具を用意した。", "ふたりは てわけ して、ユキは ざいりょうを、ケンタは どうぐを ようい した。", "The two split up the work: Yuki got the ingredients and Kenta got the equipment."], ["ケンタは古い鉄板を、前の日にきれいに手入れした。", "ケンタは ふるい てっぱんを、まえの ひに きれいに ていれ した。", "The day before, Kenta cleaned up the old iron griddle."], ["ところが当日、店長が「手伝いに来た」と言ってやって来た。", "ところが とうじつ、てんちょうが「てつだいに きた」と いって やって きた。", "On the day, though, the manager showed up saying, \"I came to help.\""], ["店長の手際はすばらしく、やきそばは一時間で百個はけた。", "てんちょうの てぎわは すばらしく、やきそばは いちじかんで ひゃっこ はけた。", "The manager's skill was amazing, and a hundred servings of yakisoba sold out in an hour."], ["しかし暑さで、ケンタはすっかりばててしまった。", "しかし あつさで、ケンタは すっかり ばてて しまった。", "But in the heat, Kenta got completely worn out."], ["店長は「店員たるもの、客の前で休むな」と笑いながら言った。", "てんちょうは「てんいん たるもの、きゃくの まえで やすむな」と わらいながら いった。", "The manager laughed and said, \"Anyone who works a shop doesn't rest in front of customers.\""], ["それでもケンタは、ケンタなりにねばって最後まで働いた。", "それでも ケンタは、ケンタ なりに ねばって さいごまで はたらいた。", "Even so, Kenta held on in Kenta's own way and worked to the end."], ["夜になると、お客さんの列がとぎれた。", "よるに なると、おきゃくさんの れつが とぎれた。", "When night came, the line of customers finally broke off."], ["ユキが冷たいお茶を出すと、店の中はなごやかな空気になった。", "ユキが つめたい おちゃを だすと、みせの なかは なごやかな くうきに なった。", "When Yuki brought out cold tea, the stall took on a friendly mood."], ["店長は「何かと大変だったけど、いい一日だった」と言った。", "てんちょうは「なにかと たいへん だったけど、いい いちにち だった」と いった。", "The manager said, \"It was hard in lots of ways, but it was a good day.\""], ["ケンタは心残りがないように、片付けも手を抜かなかった。", "ケンタは こころのこりが ない ように、かたづけも てを ぬかなかった。", "So as to leave nothing undone, Kenta didn't cut corners on the cleanup either."]], "q": [["How did Yuki and Kenta split the work?", "Yuki got ingredients, Kenta got equipment", "Kenta cooked, Yuki sold", "They both cooked"], ["What happened when the manager cooked?", "A hundred servings sold out in an hour", "The griddle broke", "No customers came"], ["Why was Kenta worn out?", "Because of the heat", "Because of a cold", "Because the manager left"], ["What did Yuki do at night?", "Served cold tea", "Went home early", "Cleaned the griddle"]]},
pq:[["けいさつかん＿＿ ひとが、しんごうを むし するなんて。", "ともあろう", ["ともあろう", "なりに", "たるもの"], "Imagine a police officer ignoring a traffic light."], ["いちりゅう ホテル＿＿ ところが、よやくを わすれるとは。", "ともあろう", ["ともあろう", "なりの", "ときたら"], "To think a top hotel would forget a reservation."], ["ぶちょう＿＿ ひとが、そんな ミスを する はずが ない。", "ともあろう", ["ともあろう", "なりに", "ゆえに"], "Someone at the level of department head would never make that mistake."], ["きょうし＿＿、せいとの まえで うそを ついては いけない。", "たるもの", ["たるもの", "なりに", "ときたら"], "Anyone who is a teacher must not lie in front of students."], ["しゃかいじん＿＿は、じかんを まもる べきだ。", "たるもの", ["たるもの", "ともあろう", "なりの"], "A working adult ought to be on time."], ["てんいん＿＿、きゃくの まえで やすむな。", "たるもの", ["たるもの", "なりに", "ともなると"], "Anyone who works a shop doesn't rest in front of customers."], ["こどもは こども＿＿、おやの ことを しんぱい して いる。", "なりに", ["なりに", "たるもの", "ともあろう"], "Children worry about their parents in their own way."], ["おかねが ないなら、ない＿＿ たのしみかたが ある。", "なりの", ["なりの", "たる", "ともあろう"], "Without money, there are ways to enjoy yourself that suit it."], ["ケンタは ケンタ＿＿ ねばって さいごまで はたらいた。", "なりに", ["なりに", "たるもの", "ときたら"], "Kenta held on in Kenta's own way to the end."], ["へたは へた＿＿、いっしょうけんめい うたった。", "なりに", ["なりに", "ともあろう", "たるもの"], "Bad as I was, I sang as hard as I could in my own way."]]},
112:{v:`はなはだ||extremely (mainly for bad things)
すこぶる||exceedingly (mainly for good things)
いたって|至って|extremely; most (beyond the usual level)
むやみに||recklessly; excessively
やたら||excessively; awfully (without limit)
うんと||a lot; hard
むちゃくちゃ||ridiculously; insanely
ことに||especially
ことのほか||unexpectedly; unusually
ひときわ||conspicuously; standing out
とりわけ||above all; especially
かくべつ|格別|exceptionally; particularly
いささか||a little; somewhat (mainly for bad things)
そくざに|即座に|immediately; on the spot
すかさず||without missing a beat
せんだって|先だって|the other day
ひところ||at one time (in the past)
おって|追って|later; in due course
ぼつぼつ||gradually; it's about time
じき||soon; before long
かねがね||for a long time; all along
しばし||for a moment; a short while
ながらく|長らく|for a long time
ねんじゅう|年中|all year round
ねんがらねんじゅう|年がら年中|all year long; always
しじゅう|始終|constantly; nonstop
しろくじちゅう|四六時中|day and night; all the time
さいさんさいし|再三再四|again and again
ちょくちょく||often; frequently
ちょいちょい||often; now and then`,
g:[{"p": "N／普通形（なのに／な＋の）＋にひきかえ", "m": "\"In contrast to ~, (by comparison)\". Sets two things side by side and stresses how different they are, often with a feeling of praise or blame.", "ex": [["兄が真面目なのにひきかえ、弟はいつも遊んでいる。", "あにが まじめなのに ひきかえ、おとうとは いつも あそんで いる。", "In contrast to the older brother, who is serious, the younger one is always playing."], ["去年にひきかえ、今年の夏はすずしい。", "きょねんに ひきかえ、ことしの なつは すずしい。", "Compared with last year, this summer is cool."]]}, {"p": "N＋にもまして", "m": "\"Even more than ~\". Says that something is greater than another thing that was already high. いつにもまして = more than ever.", "ex": [["今日はいつにもまして人が多い。", "きょうは いつにも まして ひとが おおい。", "There are more people today than ever."], ["合格したことにもまして、先生が喜んでくれたのがうれしかった。", "ごうかく した ことにも まして、せんせいが よろこんで くれたのが うれしかった。", "Even more than passing, I was happy that my teacher was pleased."]]}, {"p": "Vない＋までも", "m": "\"Even if not ~, at least ...\". Gives up the higher level and asks for or states a lower one: 毎日とは言わないまでも = if not every day, at least ....", "ex": [["毎日とは言わないまでも、週に一回は運動したほうがいい。", "まいにち とは いわない までも、しゅうに いっかいは うんどう した ほうが いい。", "If not every day, you should at least exercise once a week."], ["優勝できないまでも、三位には入りたい。", "ゆうしょう できない までも、さんいには はいりたい。", "Even if we can't win, I want to at least make third place."]]}],
st:{"t": "山田さんの 大きな 声", "e": "Yamada's loud voice", "s": [["ハルの会社の山田は、声がむちゃくちゃ大きい。", "ハルの かいしゃの やまだは、こえが むちゃくちゃ おおきい。", "Yamada at Haru's company has a ridiculously loud voice."], ["静かなハルにひきかえ、山田は始終だれかと話している。", "しずかな ハルに ひきかえ、やまだは しじゅう だれかと はなして いる。", "In contrast to quiet Haru, Yamada is constantly talking with someone."], ["ある朝、山田はいつにもまして元気だった。", "あるあさ、やまだは いつにも まして げんきだった。", "One morning Yamada was more cheerful than ever."], ["「長らく待っていた新しい仕事が決まったんだ」と言う。", "「ながらく まって いた あたらしい しごとが きまったんだ」と いう。", "Yamada said, \"The new job I've been waiting for so long has been decided.\""], ["ところが、その仕事は年がら年中出張がある。", "ところが、その しごとは ねんがら ねんじゅう しゅっちょうが ある。", "However, that job involves business trips all year long."], ["ハルは「毎日とは言わないまでも、ちょくちょく連絡してね」と言った。", "ハルは「まいにち とは いわない までも、ちょくちょく れんらく してね」と いった。", "Haru said, \"If not every day, at least keep in touch often.\""], ["山田は即座に「もちろん」と答えた。", "やまだは そくざに「もちろん」と こたえた。", "Yamada answered right away, \"Of course.\""], ["最後の日、部長は「山田の声が聞けないのは、いささかさびしい」と言った。", "さいごの ひ、ぶちょうは「やまだの こえが きけないのは、いささか さびしい」と いった。", "On the last day, the department head said, \"It's a little lonely not hearing Yamada's voice.\""], ["山田がいなくなると、会社はひときわ静かになった。", "やまだが いなく なると、かいしゃは ひときわ しずかに なった。", "When Yamada left, the office became noticeably quiet."], ["しばしの間、ハルも話す相手がいなくてさびしかった。", "しばしの あいだ、ハルも はなす あいてが いなくて さびしかった。", "For a while, Haru also felt lonely with no one to talk to."], ["しかし一か月後、山田からとりわけ長いメールが届いた。", "しかし いっかげつご、やまだから とりわけ ながい メールが とどいた。", "But a month later, a particularly long email arrived from Yamada."], ["メールでも、山田の声はやたら大きく聞こえた。", "メールでも、やまだの こえは やたら おおきく きこえた。", "Even in an email, Yamada's voice seemed awfully loud."]], "q": [["How is Yamada different from Haru?", "Yamada is always talking", "Yamada is very quiet", "Yamada is always late"], ["What does Yamada's new job involve?", "Business trips all year long", "Working at night", "Teaching children"], ["What did Haru ask Yamada to do?", "Keep in touch often", "Call every day", "Come back soon"], ["What arrived a month later?", "A long email from Yamada", "A present from Yamada", "Yamada in person"]]},
pq:[["あにが まじめなのに＿＿、おとうとは いつも あそんで いる。", "ひきかえ", ["ひきかえ", "まして", "までも"], "In contrast to the serious older brother, the younger one plays."], ["きょねんに＿＿、ことしの なつは すずしい。", "ひきかえ", ["ひきかえ", "かかわらず", "まして"], "Compared with last year, this summer is cool."], ["しずかな ハルに＿＿、やまだは しじゅう はなして いる。", "ひきかえ", ["ひきかえ", "くらべて", "まして"], "In contrast to quiet Haru, Yamada talks nonstop."], ["きょうは いつにも＿＿ ひとが おおい。", "まして", ["まして", "ひきかえ", "かかわらず"], "There are more people today than ever."], ["ごうかく した ことにも＿＿、せんせいが よろこんで くれたのが うれしかった。", "まして", ["まして", "ひきかえ", "までも"], "Even more than passing, I was glad my teacher was pleased."], ["やまだは いつにも＿＿ げんきだった。", "まして", ["まして", "までも", "ひきかえ"], "Yamada was more cheerful than ever."], ["まいにち とは いわない＿＿、しゅうに いっかいは うんどう した ほうが いい。", "までも", ["までも", "まして", "ひきかえ"], "If not every day, exercise at least once a week."], ["ゆうしょう できない＿＿、さんいには はいりたい。", "までも", ["までも", "にひきかえ", "にまして"], "Even if we can't win, I want third place at least."], ["かんぺき とは いかない＿＿、だいたい できた。", "までも", ["までも", "ひきかえ", "まして"], "It's not perfect, but it's mostly done."], ["ぜんぶ とは いわない＿＿、はんぶんは てつだって ほしい。", "までも", ["までも", "まして", "ひきかえ"], "If not all of it, I'd like you to help with at least half."]]},
113:{v:`ことによると||possibly; perhaps (〜かもしれない)
さぞかし||surely; must be very (〜だろう)
あんのじょう|案の定|just as feared; sure enough
なにとぞ|何とぞ|kindly; I earnestly ask
かりに|仮に|supposing; assuming
とうてい|到底|absolutely cannot (〜できない)
いちがいに|一概に|cannot generalize (〜とは言えない)
よもや||surely not; no way (〜ないだろう)`,
g:[{"p": "N／Vる＋に至って（ようやく）／に至っても", "m": "\"Only when it reached the point of ~ (did ...)\" / \"Even at the point of ~ (still not ...)\". Shows that things had to go to an extreme stage before something happened, or that even then nothing changed.", "ex": [["けが人が出るに至って、ようやく市は道を直した。", "けがにんが でるに いたって、ようやく しは みちを なおした。", "Only when someone got hurt did the city finally fix the road."], ["試合に負けるに至っても、監督は作戦を変えなかった。", "しあいに まけるに いたっても、かんとくは さくせんを かえなかった。", "Even after losing the match, the coach didn't change the strategy."]]}, {"p": "N＋に至っては", "m": "\"As for ~ (the most extreme case)\". After listing a few examples, picks out the one that is the worst or most surprising.", "ex": [["家族はみんな料理が苦手で、父に至ってはお湯もわかせない。", "かぞくは みんな りょうりが にがてで、ちちに いたっては おゆも わかせない。", "My whole family is bad at cooking, and as for my father, he can't even boil water."], ["クラスの半分が宿題を忘れ、ケンタに至っては教科書もなかった。", "クラスの はんぶんが しゅくだいを わすれ、ケンタに いたっては きょうかしょも なかった。", "Half the class forgot their homework, and Kenta didn't even have a textbook."]]}, {"p": "Vる／Vない／この・あの＋始末だ", "m": "\"And in the end it came to ~ (a bad state)\". Describes a bad result after a series of problems, with a feeling of complaint. この始末だ = look how it turned out.", "ex": [["弟は遊んでばかりで、とうとう試験に落ちる始末だ。", "おとうとは あそんで ばかりで、とうとう しけんに おちる しまつだ。", "My younger brother did nothing but play, and in the end he failed the exam."], ["注意したのに聞かないから、この始末だ。", "ちゅうい したのに きかないから、この しまつだ。", "I warned you but you didn't listen, and look how it turned out."]]}],
st:{"t": "祖父の 古い 車", "e": "Grandfather's old car", "s": [["ケンタの祖父は、四十年前の古い車を大事にしている。", "ケンタの そふは、よんじゅうねん まえの ふるい くるまを だいじに して いる。", "Kenta's grandfather takes good care of a forty-year-old car."], ["ケンタは「仮に事故があったら、危ないよ」と何度も言った。", "ケンタは「かりに じこが あったら、あぶないよ」と なんども いった。", "Kenta said many times, \"Suppose there's an accident, it's dangerous.\""], ["しかし祖父は「よもや止まることはないだろう」と笑っていた。", "しかし そふは「よもや とまる ことは ないだろう」と わらって いた。", "But Grandfather laughed and said, \"Surely it won't break down.\""], ["ある雨の日、案の定、車は山の道で動かなくなった。", "ある あめの ひ、あんのじょう、くるまは やまの みちで うごかなく なった。", "One rainy day, sure enough, the car stopped moving on a mountain road."], ["電話もつながらず、祖父は二時間も雨の中を歩く始末だった。", "でんわも つながらず、そふは にじかんも あめの なかを あるく しまつだった。", "The phone had no signal either, and in the end Grandfather had to walk two hours in the rain."], ["家に着いたとき、祖父はさぞかし疲れていただろう。", "いえに ついた とき、そふは さぞかし つかれて いた だろう。", "When Grandfather got home, Grandfather must have been very tired."], ["かぜをひくに至って、祖父はようやく車を見てもらうことにした。", "かぜを ひくに いたって、そふは ようやく くるまを みて もらう ことに した。", "Only after catching a cold did Grandfather finally decide to get the car checked."], ["店の人は「この車を直すのは、到底むりです」と言った。", "みせの ひとは「この くるまを なおすのは、とうてい むりです」と いった。", "The person at the shop said, \"There's no way this car can be fixed.\""], ["ケンタは新しい車を勧めたが、祖父に至っては聞こうともしない。", "ケンタは あたらしい くるまを すすめたが、そふに いたっては きこうとも しない。", "Kenta suggested a new car, but Grandfather won't even listen."], ["「古いものが悪いとは、一概には言えないよ」と祖父は言う。", "「ふるい ものが わるい とは、いちがいには いえないよ」と そふは いう。", "\"You can't say across the board that old things are bad,\" says Grandfather."], ["ことによると、祖父は車に思い出がたくさんあるのかもしれない。", "ことに よると、そふは くるまに おもいでが たくさん あるのかも しれない。", "Perhaps Grandfather has a lot of memories tied to the car."], ["ケンタは車を庭に置いて、何とぞ大切にしてくださいと手紙を書いた。", "ケンタは くるまを にわに おいて、なにとぞ たいせつに して くださいと てがみを かいた。", "Kenta parked the car in the garden and wrote a note asking that it be kindly looked after."]], "q": [["What happened on the rainy day?", "The car stopped on a mountain road", "The car was stolen", "Grandfather lost the key"], ["How did Grandfather get home?", "Walked two hours in the rain", "Kenta came by car", "A taxi picked them up"], ["What did the shop say?", "The car could not be fixed", "The car was fine", "It would take one day"], ["What does Grandfather think about old things?", "You can't say they are all bad", "They should be thrown away", "They are always better"]]},
pq:[["けがにんが でるに＿＿、ようやく しは みちを なおした。", "いたって", ["いたって", "いたっては", "しまつ"], "Only when someone got hurt did the city fix the road."], ["しあいに まけるに＿＿、かんとくは さくせんを かえなかった。", "いたっても", ["いたっても", "いたっては", "かぎって"], "Even after losing, the coach didn't change the strategy."], ["かぜを ひくに＿＿、そふは ようやく くるまを みて もらった。", "いたって", ["いたって", "ひきかえ", "まして"], "Only after catching a cold did Grandfather get the car checked."], ["かぞくは みんな りょうりが にがてで、ちちに＿＿ おゆも わかせない。", "いたっては", ["いたっては", "いたって", "ひきかえ"], "As for my father, he can't even boil water."], ["クラスの はんぶんが しゅくだいを わすれ、ケンタに＿＿ きょうかしょも なかった。", "いたっては", ["いたっては", "いたっても", "かけては"], "As for Kenta, Kenta didn't even have a textbook."], ["ケンタは すすめたが、そふに＿＿ きこうとも しない。", "いたっては", ["いたっては", "いたって", "とって"], "As for Grandfather, Grandfather won't even listen."], ["おとうとは あそんで ばかりで、とうとう しけんに おちる＿＿だ。", "しまつ", ["しまつ", "いたり", "かぎり"], "He played all the time and ended up failing the exam."], ["ちゅうい したのに きかないから、この＿＿だ。", "しまつ", ["しまつ", "いたり", "ところ"], "You didn't listen, and look how it turned out."], ["そふは にじかんも あめの なかを あるく＿＿だった。", "しまつ", ["しまつ", "いたって", "ばかり"], "In the end Grandfather had to walk two hours in the rain."], ["あの ひとは ちこくが おおく、ついには かいぎを わすれる＿＿だ。", "しまつ", ["しまつ", "いたっては", "まで"], "They're often late, and now they've even forgotten a meeting."]]},
114:{v:`いっきょに|一挙に|in one go; all at once
いちやく|一躍|overnight; at a bound (fame, status)
ひととおり|一通り|roughly; once through
ちくいち|逐一|one by one; in detail
げんに|現に|actually; as a matter of fact
しんに|真に|truly
じかに|直に|directly
せつに|切に|earnestly; sincerely
てんてんと|転々と|from place to place
もくもくと|黙々と|silently; diligently
ゆうゆう|悠々|comfortably; with time to spare
きょくりょく|極力|as much as possible
ひたすら||single-mindedly
くまなく|隈なく|in every nook and cranny
のきなみ|軒並み|across the board; all alike
ねこそぎ|根こそぎ|completely; roots and all
おおかた|大方|for the most part; probably
おおむね|概ね|generally; on the whole
そうじて|総じて|on the whole; overall
おのずと|自ずと|naturally; of its own accord
おのずから|自ずから|naturally; of its own accord
ひとりでに||by itself
がんらい|元来|originally; by nature
たかが||merely; only
たかだか||at most
がぜん|俄然|suddenly; all at once
だんこ|断固|firmly; resolutely
ひとしれず|人知れず|secretly; unknown to others
とやかく||this and that (complaining)
よくも||how dare
いたずらに||in vain; uselessly
おもむろに||slowly and calmly
ひとえに||solely; entirely
ひいては||and by extension; in turn
おのおの|各々|each; every one
くれぐれも||by all means; please be sure to`,
g:[{"p": "Vます＋っぱなし", "m": "\"Leave something as it is / keep on ~ (without stopping)\". 1) Something is left in a state that should have been fixed: 出しっぱなし. 2) The same state goes on and on: 立ちっぱなし (standing the whole time). Often with a feeling of complaint.", "ex": [["水を出しっぱなしにしないでください。", "みずを だしっぱなしに しないで ください。", "Please don't leave the water running."], ["電車が混んでいて、一時間立ちっぱなしだった。", "でんしゃが こんで いて、いちじかん たちっぱなし だった。", "The train was crowded, so I stood the whole hour."]]}, {"p": "数量（一＋助数詞）＋たりとも…ない", "m": "\"Not even one ~\". Stresses that not even the smallest amount is allowed: 一日たりとも休まない (not take a single day off). Formal and strong.", "ex": [["試合まで、一日たりとも練習を休めない。", "しあいまで、いちにち たりとも れんしゅうを やすめない。", "Until the match, I can't skip practice for even a single day."], ["この水は一滴たりとも無駄にしてはいけない。", "この みずは いってき たりとも むだに しては いけない。", "You must not waste even one drop of this water."]]}, {"p": "N（助詞）＋すら", "m": "\"Even ~\". Gives an extreme example to show how far a situation goes, usually something negative: 名前すら書けない (can't even write one's name). Close to さえ, a little more written.", "ex": [["忙しくて、昼ご飯を食べる時間すらなかった。", "いそがしくて、ひるごはんを たべる じかんすら なかった。", "I was so busy I didn't even have time to eat lunch."], ["その問題は、先生ですら答えられなかった。", "その もんだいは、せんせいで すら こたえられなかった。", "Even the teacher couldn't answer that question."]]}],
st:{"t": "ミナミの ピアノ", "e": "Minami's piano", "s": [["ミナミは、来月のピアノの大会に向けて練習を始めた。", "ミナミは、らいげつの ピアノの たいかいに むけて れんしゅうを はじめた。", "Minami started practicing for next month's piano competition."], ["森先生は「本番まで、一日たりとも休んではいけない」と言った。", "もりせんせいは「ほんばんまで、いちにち たりとも やすんでは いけない」と いった。", "Mori-sensei said, \"Until the real performance, you can't rest for even a single day.\""], ["ミナミは毎日、黙々と同じ曲をひいた。", "ミナミは まいにち、もくもくと おなじ きょくを ひいた。", "Every day, Minami silently played the same piece."], ["最初は、楽譜を見ずにひくことすらできなかった。", "さいしょは、がくふを みずに ひく ことすら できなかった。", "At first, Minami couldn't even play without looking at the sheet music."], ["しかし練習は着々と進み、二週間で曲は大方ひけるようになった。", "しかし れんしゅうは ちゃくちゃくと すすみ、にしゅうかんで きょくは おおかた ひける ように なった。", "But practice moved steadily, and in two weeks Minami could play most of the piece."], ["ある晩、ミナミは窓を開けっぱなしにして寝てしまった。", "あるばん、ミナミは まどを あけっぱなしに して ねて しまった。", "One night, Minami fell asleep with the window left open."], ["次の朝、熱が出て、指すら動かなかった。", "つぎの あさ、ねつが でて、ゆびすら うごかなかった。", "The next morning Minami had a fever and couldn't even move their fingers."], ["森先生は「無理をしないで、極力休みなさい」と言った。", "もりせんせいは「むりを しないで、きょくりょく やすみなさい」と いった。", "Mori-sensei said, \"Don't push yourself. Rest as much as you can.\""], ["三日休んだが、指は自ずと曲を覚えていた。", "みっか やすんだが、ゆびは おのずと きょくを おぼえて いた。", "Minami rested three days, but the fingers naturally remembered the piece."], ["大会の日、ミナミは一心にひいた。", "たいかいの ひ、ミナミは いっしんに ひいた。", "On the day of the competition, Minami played wholeheartedly."], ["ミナミは一躍、学校で有名になった。", "ミナミは いちやく、がっこうで ゆうめいに なった。", "Minami became famous at school overnight."], ["「これは、ひとえに先生のおかげです」とミナミは言った。", "「これは、ひとえに せんせいの おかげです」と ミナミは いった。", "\"This is entirely thanks to you,\" Minami said to the teacher."]], "q": [["What did Mori-sensei say about resting?", "Not even one day off before the performance", "Rest every weekend", "Practice only on weekends"], ["Why did Minami get a fever?", "Minami slept with the window open", "Minami practiced in the rain", "Minami ate too much"], ["What happened after three days of rest?", "The fingers still remembered the piece", "Minami forgot the piece", "Minami quit piano"], ["Who did Minami thank at the end?", "Mori-sensei", "Haru", "Minami's parents"]]},
pq:[["みずを だし＿＿に しないで ください。", "っぱなし", ["っぱなし", "たりとも", "すら"], "Please don't leave the water running."], ["でんしゃが こんで いて、いちじかん たち＿＿だった。", "っぱなし", ["っぱなし", "すら", "かける"], "The train was crowded, so I stood the whole hour."], ["ミナミは まどを あけ＿＿に して ねて しまった。", "っぱなし", ["っぱなし", "たりとも", "ぎみ"], "Minami fell asleep with the window open."], ["しあいまで、いちにち＿＿ れんしゅうを やすめない。", "たりとも", ["たりとも", "すら", "っぱなし"], "Until the match, I can't skip practice even one day."], ["この みずは いってき＿＿ むだに しては いけない。", "たりとも", ["たりとも", "だけ", "っぱなし"], "You must not waste even one drop of this water."], ["いっぷん＿＿ ちこく しては いけない。", "たりとも", ["たりとも", "すら", "ほど"], "You must not be even one minute late."], ["いそがしくて、ひるごはんを たべる じかん＿＿ なかった。", "すら", ["すら", "たりとも", "っぱなし"], "I didn't even have time to eat lunch."], ["その もんだいは、せんせいで＿＿ こたえられなかった。", "すら", ["すら", "たりとも", "ばかり"], "Even the teacher couldn't answer that question."], ["ねつが でて、ゆび＿＿ うごかなかった。", "すら", ["すら", "っぱなし", "たりとも"], "With a fever, I couldn't even move my fingers."], ["その こどもは、じぶんの なまえ＿＿ かけない。", "すら", ["すら", "たりとも", "っぱなし"], "That child can't even write their own name."]]},
115:{v:`がらりと||changing greatly and suddenly
がくんと||dropping sharply and suddenly
ずんずん||vigorously, steadily on and on
じわりと||slowly, little by little
からりと||dry and pleasant (weather)
ぐっしょり||soaking wet
きらりと||flashing for an instant
きっかり||exactly, precisely (time)
まるまる||whole, entire; round and plump
しんと||completely silent
しんなり||soft, wilted
じっとり||damp, clammy
ぎゅうぎゅう||packed tight, crammed
ぱんぱん||bulging as if about to burst
ゆるゆる||too loose; too runny
ぐにゃぐにゃ||soft and easily bent out of shape
こちこち||rock-hard; frozen solid
とびとび||scattered, not continuous
とんとん||almost no difference, about even
ずかずか||barging in without restraint
ぬけぬけ||brazenly, shamelessly
のこのこ||showing up casually without regard for the situation
ばんばん||one after another, without hesitation
おずおず||timidly, hesitantly
すごすご||dejectedly
ずけずけ||bluntly, without holding back
ぶうぶう||grumbling, complaining
ぽつりと||murmuring a single remark
ぽんぽん||in rapid succession (words)
てくてく||plodding along on foot for a long way
どたどた||stomping with heavy footsteps
とぼとぼ||trudging along dejectedly
ひょいと||with a light, easy movement
ひらりと||nimbly, turning the body lightly
ふらりと||on a whim, with no particular purpose (also ふらっと)
さめざめ||weeping quietly in sorrow
しげしげ||looking closely, staring
まざまざ||all too clearly, vividly
おちおち||(cannot) at ease, in peace`,
g:[{"p": "N／Vる＋だに", "m": "\"Even just ~ (is enough)\" / \"not even ~\". 1) With verbs like 想像する, 考える, 思い出す + an emotion: just thinking of it makes you feel that way (想像するだにおそろしい). 2) In set phrases with a negative: 夢にだに思わない (not even dream of). Very formal and written.", "ex": [["地震のことは、想像するだにおそろしい。", "じしんの ことは、そうぞう するだに おそろしい。", "Just imagining an earthquake is frightening."], ["優勝できるとは、夢にだに思わなかった。", "ゆうしょう できるとは、ゆめにだに おもわなかった。", "I never even dreamed I could win."]]}, {"p": "N＋にして", "m": "1) \"Only N can ~ / only at N\": 名人にして初めてできる (only a master can do it). Often with 初めて. 2) \"At (an age or time)\": 七十歳にして初めて (for the first time at seventy). 3) \"Being N and also ~\": 医者にして作家 (a doctor and also a writer). Formal.", "ex": [["祖父は七十歳にして初めて海外に行った。", "そふは ななじゅっさいにして はじめて かいがいに いった。", "My grandfather went abroad for the first time at the age of seventy."], ["この味は、プロにして初めて出せる味だ。", "この あじは、プロにして はじめて だせる あじだ。", "This is a flavor that only a professional can create."]]}, {"p": "N1＋あっての＋N2", "m": "\"N2 exists only because of N1\" / \"without N1 there is no N2\". Shows that N1 is the necessary base for N2: お客様あっての店 (a shop exists thanks to its customers). Often used to show thanks or to stress what matters most.", "ex": [["お客様あっての店だから、サービスを大切にしている。", "おきゃくさま あっての みせ だから、サービスを たいせつに して いる。", "A shop exists only thanks to its customers, so we take service seriously."], ["健康あっての仕事だ。無理をしないでください。", "けんこう あっての しごとだ。むりを しないで ください。", "You can only work if you have your health. Please don't overdo it."]]}],
st:{"t": "雨の 日の パン屋", "e": "The bakery on a rainy day", "s": [["朝から空がどんよりしていた。", "あさから そらが どんより して いた。", "The sky had been gloomy and overcast since morning."], ["ハルは傘を持たずに出かけて、ぐっしょりぬれてしまった。", "ハルは かさを もたずに でかけて、ぐっしょり ぬれて しまった。", "Haru went out without an umbrella and got soaking wet."], ["帰り道、ハルはとぼとぼ歩いていた。", "かえりみち、ハルは とぼとぼ あるいて いた。", "On the way home, Haru was trudging along dejectedly."], ["ふらりと、いつものパン屋に入った。", "ふらりと、いつもの パンやに はいった。", "On a whim, Haru dropped into the usual bakery."], ["店の中はがらんとして、しんとしていた。", "みせの なかは がらんと して、しんと して いた。", "Inside, the shop was empty and completely silent."], ["店長は「こんな日にお客さんが来るとは、夢にだに思わなかった」と笑った。", "てんちょうは「こんな ひに おきゃくさんが くるとは、ゆめにだに おもわなかった」と わらった。", "The manager laughed and said, \"I never even dreamed a customer would come on a day like this.\""], ["ケンタがタオルをひょいと投げてくれた。", "ケンタが タオルを ひょいと なげて くれた。", "Kenta lightly tossed Haru a towel."], ["店長は「お客さんあっての店だからね」と言って、温かいパンを出してくれた。", "てんちょうは「おきゃくさん あっての みせ だからね」と いって、あたたかい パンを だして くれた。", "Saying, \"A shop exists thanks to its customers,\" the manager brought out some warm bread."], ["ハルは「この味は、店長にして初めて出せる味ですね」と言った。", "ハルは「この あじは、てんちょうにして はじめて だせる あじですね」と いった。", "Haru said, \"Only you could make bread that tastes like this.\""], ["店長はてれて、ぽつりと「ありがとう」と言った。", "てんちょうは てれて、ぽつりと「ありがとう」と いった。", "The manager, a little embarrassed, quietly said, \"Thank you.\""], ["外に出ると、空はからりと晴れていた。", "そとに でると、そらは からりと はれて いた。", "When Haru went outside, the sky had cleared up nicely."], ["夜の空に、星がきらりと光った。", "よるの そらに、ほしが きらりと ひかった。", "A star twinkled in the night sky."]], "q": [["What was the weather like in the morning?", "Gloomy and overcast", "Clear and sunny", "Snowing"], ["Why did Haru get soaking wet?", "Haru went out without an umbrella", "Haru fell into a river", "Haru was washing a car"], ["What was the bakery like when Haru came in?", "Empty and silent", "Crowded and noisy", "Closed for the day"], ["What did the manager say about the shop?", "It exists thanks to its customers", "It will close soon", "It needs more staff"]]},
pq:[["じしんの ことは、そうぞう する＿＿ おそろしい。", "だに", ["だに", "にして", "あっての"], "Just imagining an earthquake is frightening."], ["ゆうしょう できるとは、ゆめに＿＿ おもわなかった。", "だに", ["だに", "あっての", "にして"], "I never even dreamed I could win."], ["あの じこの ことは、おもいだす＿＿ こわい。", "だに", ["だに", "にして", "あっての"], "Just remembering that accident is scary."], ["そふは ななじゅっさい＿＿ はじめて かいがいに いった。", "にして", ["にして", "だに", "あっての"], "My grandfather went abroad for the first time at seventy."], ["この あじは、プロ＿＿ はじめて だせる。", "にして", ["にして", "あっての", "だに"], "Only a professional can create this flavor."], ["これは てんちょう＿＿ はじめて できる しごとだ。", "にして", ["にして", "だに", "あっての"], "This is a job only the manager can do."], ["おきゃくさま＿＿ みせだ。", "あっての", ["あっての", "にして", "だに"], "A shop exists thanks to its customers."], ["けんこう＿＿ しごとだ。むりを しないで。", "あっての", ["あっての", "だに", "にして"], "You can only work if you have your health. Don't overdo it."], ["ファン＿＿ チームだ。", "あっての", ["あっての", "にして", "だに"], "A team exists thanks to its fans."], ["かぞく＿＿ いまの じぶんだ。", "あっての", ["あっての", "だに", "にして"], "I am who I am today thanks to my family."]]},
116:{v:`がぶり||taking a big bite
ばくばく||wolfing down food
ごくごく||gulping (a drink)
ありあり||plainly, clearly visible
ひしひし||keenly, acutely (feel)
ほとほと||utterly, at one's wits' end
すいすい||smoothly, lightly
するする||nimbly, as if gliding
ころりと||easily, completely (fooled, changed)
のっそり||slowly, heavily (moving)
ぱたりと||suddenly stopping (also ぱったり)
みっちり||thoroughly, intensively
くすくす||giggling
ごしごし||scrubbing hard
どしどし||freely, without hesitation, one after another
どやどや||pouring in or out noisily (a crowd)
みすみす||letting slip right before one's eyes
うずうず||itching (to do something)
じりじり||impatient, irritated
びくびく||nervous, jittery
もんもん||anguished, tormented
やきもき||anxious, fretful
あたふた||flustered, in a hurry
どきんと||heart skipping a beat
あくせく||toiling away with no rest
いそいそ||eagerly, cheerfully
せかせか||bustling, restless
きょとんと||blank, puzzled
ぽかんと||dazed, gaping
はればれ||refreshed, relieved
ほれぼれ||in admiration, captivated
ぶすっと||sulky, sullenly silent
むっつり||sullen, glum
さばさば||frank, easygoing
ねちねち||persistent, nagging
うかうか||careless, off guard
けろりと||unfazed, as if nothing happened
すらっと||slender, tall and slim (also すらりと)
ちょこまか||scurrying, darting about
あやふや||vague, uncertain
うやむや||left unresolved
かんかん||furious, fuming
たじたじ||flustered, overwhelmed`,
g:[{"p": "数量＋からある・からする・からの", "m": "\"As much as / at least ~\". Stresses that an amount is large. からある for weight, length or size (二十キロからある荷物), からする for price (百万円からする時計), からの for a number of people or things before a noun (千人からの人).", "ex": [["二十キロからある荷物を一人で運んだ。", "にじゅっキロからある にもつを ひとりで はこんだ。", "I carried a load of at least twenty kilos by myself."], ["父は百万円からする時計を買った。", "ちちは ひゃくまんえんからする とけいを かった。", "My father bought a watch costing as much as a million yen."]]}, {"p": "Vる＋までもない", "m": "\"There is no need to ~ (it is obvious or too simple)\". いうまでもなく = \"needless to say\". Used when the action would be a waste of effort.", "ex": [["そんな簡単なことは、聞くまでもない。", "そんな かんたんな ことは、きくまでもない。", "There's no need to ask something so simple."], ["言うまでもなく、健康は何より大切だ。", "いうまでもなく、けんこうは なにより たいせつだ。", "Needless to say, health matters more than anything."]]}, {"p": "Vる＋までだ／Vた＋までだ・までのことだ", "m": "1) Vる＋までだ: \"(If there's no other way,) I'll simply ~\". Shows a calm decision: 歩いて帰るまでだ. 2) Vた＋までだ／までのことだ: \"I merely did ~, nothing more\". Used to play down an action or explain it.", "ex": [["バスがないなら、歩いて帰るまでだ。", "バスが ないなら、あるいて かえるまでだ。", "If there's no bus, I'll just walk home."], ["当然のことをしたまでのことです。", "とうぜんの ことを したまでの ことです。", "I only did what anyone should do."]]}],
st:{"t": "アキラの 大事な 発表", "e": "Akira's important presentation", "s": [["アキラは来週、部長の前で大事な発表をすることになった。", "アキラは らいしゅう、ぶちょうの まえで だいじな はっぴょうを する ことに なった。", "Akira was going to give an important presentation in front of the department head next week."], ["資料はごじゅっページからある長いものだった。", "しりょうは ごじゅっページから ある ながい ものだった。", "The materials ran to at least fifty pages."], ["アキラは一週間、みっちり準備した。", "アキラは いっしゅうかん、みっちり じゅんび した。", "Akira prepared intensively for a whole week."], ["発表の日の朝、アキラはせかせかと部屋を歩き回った。", "はっぴょうの ひの あさ、アキラは せかせかと へやを あるきまわった。", "On the morning of the presentation, Akira paced restlessly around the room."], ["ところが、パソコンが動かなくなって、アキラはあたふたした。", "ところが、パソコンが うごかなく なって、アキラは あたふた した。", "But then the computer stopped working, and Akira got flustered."], ["山田さんは「パソコンがないなら、紙で説明するまでだよ」と言った。", "やまださんは「パソコンが ないなら、かみで せつめい するまでだよ」と いった。", "Yamada said, \"If there's no computer, you'll just explain it on paper.\""], ["アキラは紙の資料を持って、会議室に入った。", "アキラは かみの しりょうを もって、かいぎしつに はいった。", "Akira went into the meeting room holding the paper materials."], ["部長はむっつりした顔で座っていた。", "ぶちょうは むっつり した かおで すわって いた。", "The department head was sitting there with a sullen face."], ["アキラの説明はあやふやなところがなく、とてもわかりやすかった。", "アキラの せつめいは あやふやな ところが なく、とても わかりやすかった。", "Akira's explanation had nothing vague in it and was very easy to follow."], ["発表が終わると、部長は「言うまでもなく、合格だ」と笑った。", "はっぴょうが おわると、ぶちょうは「いうまでもなく、ごうかくだ」と わらった。", "When it was over, the department head smiled and said, \"Needless to say, you pass.\""], ["アキラは「準備をしたまでです」と言ったが、心ははればれしていた。", "アキラは「じゅんびを したまでです」と いったが、こころは はればれ して いた。", "Akira said, \"I only prepared,\" but felt wonderfully relieved."], ["その夜、アキラはビールをごくごく飲んで、焼き鳥をばくばく食べた。", "その よる、アキラは ビールを ごくごく のんで、やきとりを ばくばく たべた。", "That night, Akira gulped down beer and wolfed down yakitori."]], "q": [["How long were the materials?", "At least fifty pages", "About five pages", "Only one page"], ["What went wrong on the day?", "The computer stopped working", "Akira arrived late", "The meeting room was locked"], ["What did Yamada suggest?", "Explain it on paper", "Cancel the presentation", "Ask for more time"], ["What did the department head say at the end?", "Needless to say, Akira passed", "Akira must do it again", "The presentation was too long"]]},
pq:[["にじゅっキロ＿＿ にもつを ひとりで はこんだ。", "からある", ["からある", "までもない", "までだ"], "I carried a load of at least twenty kilos by myself."], ["ひゃくまんえん＿＿ とけいを かった。", "からする", ["からする", "からある", "までだ"], "I bought a watch costing as much as a million yen."], ["せんにん＿＿ ひとが あつまった。", "からの", ["からの", "からする", "までもない"], "As many as a thousand people gathered."], ["ごじゅっページ＿＿ しりょうを よんだ。", "からある", ["からある", "からの", "までだ"], "I read materials of at least fifty pages."], ["そんな かんたんな ことは、きく＿＿。", "までもない", ["までもない", "までだ", "からある"], "There's no need to ask something so simple."], ["この ていどの ケガなら、びょういんに いく＿＿。", "までもない", ["までもない", "からする", "までだ"], "With an injury this small, there's no need to go to the hospital."], ["わざわざ あいに いく＿＿。でんわで いい。", "までもない", ["までもない", "からの", "までだ"], "No need to go all the way to see them. A phone call is fine."], ["バスが ないなら、あるいて かえる＿＿。", "までだ", ["までだ", "までもない", "からする"], "If there's no bus, I'll just walk home."], ["だめなら、もう いちど やりなおす＿＿。", "までだ", ["までだ", "からある", "までもない"], "If it fails, I'll simply do it over again."], ["とうぜんの ことを した＿＿の ことです。", "まで", ["まで", "から", "ほど"], "I only did what anyone should do."]]},
117:{v:`かおがうれる|顔が売れる|to become well known
あたまがさがる|頭が下がる|to take one's hat off to someone, to admire
めがくらむ|目がくらむ|to be blinded (by money, desire)
めがこえる|目が肥える|to develop a discerning eye
めがさえる|目が冴える|to be wide awake, unable to sleep
めがたかい|目が高い|to have a good eye
めがとどく|目が届く|to be able to keep an eye on
めにする|目にする|to see with one's own eyes, to come across
めもくれない|目もくれない|to not even glance at
くちがこえる|口が肥える|to have a discerning palate
くちがすべる|口が滑る|to let something slip
くちをつぐむ|口をつぐむ|to keep one's mouth shut
みみにつく|耳につく|to grate on one's ears
みみにはさむ|耳に挟む|to happen to hear, to overhear
はなをつく|鼻をつく|(a smell) to sting the nose
てにあまる|手に余る|to be beyond one's ability
てにおえない|手に負えない|to be more than one can handle
てにのる|手に乗る|to fall for a trick
てをきる|手を切る|to cut ties with
てをさしのべる|手を差し伸べる|to lend a helping hand
てをつくす|手を尽くす|to do everything one can
てをまわす|手を回す|to pull strings, to work behind the scenes
てをいれる|手を入れる|to touch up, to fix up
てをひく|手を引く|to pull out, to wash one's hands of
かたのにがおりる|肩の荷が下りる|to have a weight off one's shoulders
くびをひねる|首を捻る|to tilt one's head in doubt, to puzzle over`,
g:[{"p": "Vば／Vたら＋それまでだ", "m": "\"If ~ happens, that's the end of it / it's all for nothing\". Says that one event makes everything before it useless, or that nothing more can be done. Often with いくら～ても or どんなに～ても before it.", "ex": [["いくら準備しても、当日に寝坊すればそれまでだ。", "いくら じゅんび しても、とうじつに ねぼう すれば それまでだ。", "However well you prepare, if you oversleep on the day, it's all for nothing."], ["高い時計も、なくしてしまえばそれまでだ。", "たかい とけいも、なくして しまえば それまでだ。", "Even an expensive watch is worth nothing once you lose it."]]}, {"p": "Vる＋には当たらない", "m": "\"There is no need to ~ / it's not worth ~ing\". Used with verbs of feeling or judging such as 驚く, 責める, 悲しむ, 心配する: the situation doesn't call for that reaction.", "ex": [["子どもが失敗しても、責めるには当たらない。", "こどもが しっぱい しても、せめるには あたらない。", "Even if a child fails, there's no need to blame them."], ["あの人が優勝したのは、驚くには当たらない。毎日練習していたのだから。", "あの ひとが ゆうしょう したのは、おどろくには あたらない。まいにち れんしゅう して いたのだから。", "It's no surprise that person won. They practiced every day."]]}, {"p": "N＋でなくてなんだろう（か）", "m": "\"If this isn't N, what is it?\" A strong, emotional way to say \"this is truly N\". Usually これが～でなくてなんだろう. Written and literary.", "ex": [["十年も毎日手紙を書き続けた。これが愛でなくてなんだろう。", "じゅうねんも まいにち てがみを かきつづけた。これが あいで なくて なんだろう。", "They wrote a letter every day for ten years. If that isn't love, what is?"], ["一日も休まずに練習を続けた。これが努力でなくてなんだろうか。", "いちにちも やすまずに れんしゅうを つづけた。これが どりょくで なくて なんだろうか。", "They kept practicing without missing a single day. If that isn't hard work, what is?"]]}],
st:{"t": "パン屋の 新しい 味", "e": "The bakery's new taste", "s": [["店長は、テレビに出てから顔が売れてきた。", "てんちょうは、テレビに でてから かおが うれて きた。", "After appearing on TV, the shop manager became well known."], ["お客さんが急に増えて、店長とケンタだけでは手に負えなくなった。", "おきゃくさんが きゅうに ふえて、てんちょうと ケンタだけでは てに おえなく なった。", "Customers suddenly increased, and it was more than the manager and Kenta could handle alone."], ["そこで、ユキが手を差し伸べて、毎朝早く来てパンを焼いてくれた。", "そこで、ユキが てを さしのべて、まいあさ はやく きて パンを やいて くれた。", "So Yuki lent a helping hand, coming early every morning to bake bread."], ["店長は「ユキさんの努力には頭が下がる」と言った。", "てんちょうは「ユキさんの どりょくには あたまが さがる」と いった。", "The manager said, \"I take my hat off to Yuki's hard work.\""], ["ある日、口が肥えたお客さんが、パンを食べて首を捻った。", "あるひ、くちが こえた おきゃくさんが、パンを たべて くびを ひねった。", "One day, a customer with a discerning palate ate the bread and tilted their head in doubt."], ["ケンタはうっかり口が滑って、「新しい人が焼いています」と言ってしまった。", "ケンタは うっかり くちが すべって、「あたらしい ひとが やいて います」と いって しまった。", "Kenta carelessly let it slip: \"A new person is baking it.\""], ["店長は「ケンタを責めるには当たらない。本当のことだから」と言った。", "てんちょうは「ケンタを せめるには あたらない。ほんとうの ことだから」と いった。", "The manager said, \"There's no need to blame Kenta. It's the truth.\""], ["でも「味が落ちたと思われれば、それまでだ」とも言った。", "でも「あじが おちたと おもわれれば、それまでだ」とも いった。", "But the manager also said, \"If people think the taste has gone down, that's the end of us.\""], ["ユキと店長はレシピに手を入れて、何度も焼き直した。", "ユキと てんちょうは レシピに てを いれて、なんども やきなおした。", "Yuki and the manager reworked the recipe and baked it again many times."], ["次の週、同じお客さんが「前よりおいしい」と言った。", "つぎの しゅう、おなじ おきゃくさんが「まえより おいしい」と いった。", "The next week, the same customer said, \"It's better than before.\""], ["店長は「これがユキさんの努力でなくてなんだろう」と笑った。", "てんちょうは「これが ユキさんの どりょくで なくて なんだろう」と わらった。", "The manager smiled: \"If this isn't the result of Yuki's hard work, what is?\""], ["ユキは肩の荷が下りて、ほっとした。", "ユキは かたの にが おりて、ほっと した。", "Yuki felt a weight lift off their shoulders and relaxed."]], "q": [["Why did the bakery get so busy?", "The manager became well known after being on TV", "A new shop opened nearby", "The bread got cheaper"], ["What did Kenta let slip?", "That a new person was baking the bread", "The secret recipe", "The manager's age"], ["What did the manager say about Kenta?", "There was no need to blame Kenta", "Kenta should quit", "Kenta must apologize to the customer"], ["How did Yuki feel at the end?", "Relieved", "Angry", "Tired and sad"]]},
pq:[["いくら じゅんび しても、ねぼう すれば＿＿。", "それまでだ", ["それまでだ", "あたらない", "なんだろう"], "However well you prepare, if you oversleep, it's all for nothing."], ["たかい とけいも、なくして しまえば＿＿。", "それまでだ", ["それまでだ", "なんだろう", "あたらない"], "Even an expensive watch is worth nothing once you lose it."], ["あじが おちたと おもわれれば＿＿。", "それまでだ", ["それまでだ", "あたらない", "なんだろう"], "If people think the taste has gone down, that's the end."], ["こどもが しっぱい しても、せめるには＿＿。", "あたらない", ["あたらない", "それまでだ", "なんだろう"], "Even if a child fails, there's no need to blame them."], ["あの ひとが かったのは、おどろくには＿＿。", "あたらない", ["あたらない", "なんだろう", "それまでだ"], "It's no surprise that person won."], ["この ていどの ミスなら、しんぱい するには＿＿。", "あたらない", ["あたらない", "それまでだ", "なんだろう"], "A mistake this small is nothing to worry about."], ["これが あいで なくて＿＿。", "なんだろう", ["なんだろう", "それまでだ", "あたらない"], "If this isn't love, what is?"], ["これが どりょくで なくて＿＿か。", "なんだろう", ["なんだろう", "あたらない", "それまでだ"], "If this isn't hard work, what is?"], ["これが きせきで なくて＿＿。", "なんだろう", ["なんだろう", "それまでだ", "あたらない"], "If this isn't a miracle, what is?"], ["ユキさんが ずっと てつだって くれた。これが ゆうじょうで なくて＿＿。", "なんだろう", ["なんだろう", "あたらない", "それまでだ"], "Yuki helped the whole time. If that isn't friendship, what is?"]]},
118:{v:`はらをくくる|腹をくくる|to brace oneself, to make up one's mind
はらをよむ|腹を読む|to read someone's intentions
むねがつまる|胸が詰まる|to be choked up with emotion
むねをかす|胸を貸す|to act as a practice partner (for someone weaker)
むねをかりる|胸を借りる|to practise with a stronger partner
むねをつく|胸を突く|to strike the heart, to be deeply moved
ふところがあたたかい|懐が暖かい|to be flush with money
ふところがさむい|懐が寒い|to be short of money
ふところがふかい|懐が深い|to be broad-minded, generous
あしがはやい|足が早い|(food) to spoil quickly
みをたてる|身を立てる|to make a career for oneself
みにしみる|身にしみる|to feel keenly, to go to one's heart
きがひける|気が引ける|to feel hesitant, to feel awkward
きがはれる|気が晴れる|to feel relieved, to cheer up
きにさわる|気に障る|to offend, to get on one's nerves
きにやむ|気に病む|to fret over, to worry about
きをきかせる|気を利かせる|to be tactful, to be considerate
きをまぎらわす|気を紛らわす|to take one's mind off something
きをもたせる|気を持たせる|to raise someone's hopes
いきがつまる|息が詰まる|to feel stifled, suffocated
いきをのむ|息を呑む|to hold one's breath (in surprise)
いきをひきとる|息を引き取る|to breathe one's last, to pass away
いきをつく|息をつく|to catch one's breath, to sigh with relief
こころをうばわれる|心を奪われる|to be captivated
こころをくだく|心を砕く|to take great pains, to worry oneself
むしがいい|虫がいい|selfish, too convenient for oneself
むしがすかない|虫が好かない|to dislike for no reason, can't stand
どろをかぶる|泥をかぶる|to take the blame (for others)
かおにどろをぬる|顔に泥を塗る|to disgrace someone, to bring shame on
はながさく|花が咲く|(conversation) to come alive, to blossom
めがでる|芽が出る|to start to bear fruit, to begin to succeed
ねにもつ|根に持つ|to hold a grudge
ねこをかぶる|猫をかぶる|to play the innocent, to hide one's true nature
おをひく|尾を引く|to have lingering effects
しっぽをつかむ||to catch someone out, to find evidence`,
g:[{"p": "Vる／N＋に足る", "m": "\"Worth ~ / deserving of ~ / enough to ~\". Says something has enough value to deserve that action. Common with 信頼する, 尊敬する, 満足する, 読む. The negative is に足りない (\"not worth ~\"). Formal.", "ex": [["森先生は、信頼するに足る人だ。", "もり せんせいは、しんらい するに たる ひとだ。", "Mori-sensei is a person worth trusting."], ["この本は、一度読むに足る内容だ。", "この ほんは、いちど よむに たる ないようだ。", "This book has content worth reading at least once."]]}, {"p": "Vる／N＋に堪える・に堪えない", "m": "に堪える: \"good enough to ~ / can stand up to ~\" (worth seeing, reading, a professional's judgment). に堪えない: \"too bad to ~ / can't bear to ~\", mostly 見るに堪えない and 聞くに堪えない. Used to give a judgment about quality.", "ex": [["この絵は、プロの評価に堪える作品だ。", "この えは、プロの ひょうかに たえる さくひんだ。", "This painting is a work that can stand up to a professional's judgment."], ["その人の悪口は、聞くに堪えない。", "その ひとの わるぐちは、きくに たえない。", "That person's insults are too awful to listen to."]]}, {"p": "Aい／Aな／N＋といったらない", "m": "\"So ~ that words can't describe it / extremely ~\". Shows a very strong feeling, good or bad. Often Aさ＋といったらない (寒さといったらない). In speech it becomes ったらない.", "ex": [["試験に合格したときのうれしさといったらなかった。", "しけんに ごうかく した ときの うれしさと いったら なかった。", "The joy when I passed the exam was beyond words."], ["今朝は寒いといったらない。", "けさは さむいと いったら ない。", "It's incredibly cold this morning."]]}],
st:{"t": "ミナミの 新しい 道", "e": "Minami's new path", "s": [["ミナミは会社をやめて、料理の道で身を立てようと腹をくくった。", "ミナミは かいしゃを やめて、りょうりの みちで みを たてようと はらを くくった。", "Minami quit the company and made up their mind to build a career in cooking."], ["最初は懐が寒くて、毎日安いパンだけの日もあった。", "さいしょは ふところが さむくて、まいにち やすい パンだけの ひも あった。", "At first money was tight, and some days there was only cheap bread."], ["森先生は「あなたの料理は、人に出すに足る味だ」と言ってくれた。", "もり せんせいは「あなたの りょうりは、ひとに だすに たる あじだ」と いって くれた。", "Mori-sensei said, \"Your cooking has a taste worth serving to people.\""], ["ミナミはその言葉が身にしみて、胸が詰まった。", "ミナミは その ことばが みに しみて、むねが つまった。", "Those words went straight to Minami's heart, and Minami was choked up."], ["ある日、ミナミはアキラと料理の勝負をすることになった。", "あるひ、ミナミは アキラと りょうりの しょうぶを する ことに なった。", "One day, Minami ended up having a cooking match with Akira."], ["ミナミは「胸を借りるつもりで頑張ります」と言った。", "ミナミは「むねを かりる つもりで がんばります」と いった。", "Minami said, \"I'll do my best and learn from a stronger opponent.\""], ["アキラの料理はとてもきれいで、ミナミは思わず息を呑んだ。", "アキラの りょうりは とても きれいで、ミナミは おもわず いきを のんだ。", "Akira's dish was so beautiful that Minami caught their breath."], ["それでもミナミは気を抜かずに、最後まで心を砕いて作った。", "それでも ミナミは きを ぬかずに、さいごまで こころを くだいて つくった。", "Even so, Minami didn't let up and worked with great care until the end."], ["結果はミナミの負けだったが、アキラは「プロの評価にたえる料理だ」と言った。", "けっかは ミナミの まけだったが、アキラは「プロの ひょうかに たえる りょうりだ」と いった。", "Minami lost, but Akira said, \"This is cooking that can stand up to a professional's judgment.\""], ["ミナミのうれしさといったらなかった。", "ミナミの うれしさと いったら なかった。", "Minami's joy was beyond words."], ["二人は腹を割って話し、料理の話に花が咲いた。", "ふたりは はらを わって はなし、りょうりの はなしに はなが さいた。", "The two talked openly, and the conversation about cooking came alive."], ["半年後、ミナミの努力はやっと芽が出て、小さな店を開くことができた。", "はんとしご、ミナミの どりょくは やっと めが でて、ちいさな みせを ひらく ことが できた。", "Half a year later, Minami's efforts finally bore fruit, and Minami was able to open a small shop."]], "q": [["Why did Minami quit the company?", "To build a career in cooking", "To travel abroad", "To help at the bakery"], ["What did Mori-sensei say about Minami's cooking?", "It had a taste worth serving to people", "It was too salty", "It needed a new recipe"], ["Who won the cooking match?", "Akira", "Minami", "Nobody, it was a draw"], ["What happened half a year later?", "Minami opened a small shop", "Minami went back to the company", "Minami and Akira opened a shop together"]]},
pq:[["もり せんせいは、しんらい するに＿＿ ひとだ。", "たる", ["たる", "たえない", "いったらない"], "Mori-sensei is a person worth trusting."], ["この ほんは、いちど よむに＿＿ ないようだ。", "たる", ["たる", "いったらない", "たえない"], "This book has content worth reading once."], ["その せつめいは、なっとく するに＿＿ ものだった。", "たる", ["たる", "たえない", "いったらない"], "That explanation was convincing enough."], ["この えは、プロの ひょうかに＿＿ さくひんだ。", "たえる", ["たえる", "いったらない", "たる"], "This painting can stand up to a professional's judgment."], ["その ひとの わるぐちは、きくに＿＿。", "たえない", ["たえない", "たる", "いったらない"], "That person's insults are too awful to listen to."], ["じこの しゃしんは ざんこくで、みるに＿＿。", "たえない", ["たえない", "いったらない", "たる"], "The accident photos are so cruel I can't bear to look."], ["けさは さむいと＿＿。", "いったらない", ["いったらない", "たえない", "たる"], "It's incredibly cold this morning."], ["しけんに ごうかく した ときの うれしさと＿＿。", "いったらない", ["いったらない", "たる", "たえない"], "The joy when I passed the exam was beyond words."], ["ひとりで まつ じかんの さびしさと＿＿。", "いったらない", ["いったらない", "たえない", "たる"], "The loneliness of waiting alone was unbearable."], ["ミナミの りょうりは、ひとに だすに＿＿ あじだ。", "たる", ["たる", "いったらない", "たえない"], "Minami's cooking has a taste worth serving to people."]]},
119:{v:`いいきかせる|言い聞かせる|to tell or advise someone junior so they accept it
いいはる|言い張る|to insist, to keep asserting
うちきる|打ち切る|to discontinue, to stop partway
おいあげる|追い上げる|to catch up, to close the gap with a rival
おいつめる|追い詰める|to corner, to leave nowhere to escape
おいはらう|追い払う|to drive away, to chase off
おしかける|押し掛ける|to go to someone's place uninvited
おしよせる|押し寄せる|to surge in (waves, crowds); to hit all at once
つかいこなす|使いこなす|to master, to use skillfully
つかいこむ|使い込む|to embezzle, to spend money that isn't yours
つかいはたす|使い果たす|to use up completely
つかいわける|使い分ける|to use differently depending on person or situation
とりあつかう|取り扱う|to deal in, to handle (as business)
とりしまる|取り締まる|to crack down on, to regulate
とりしらべる|取り調べる|(police) to investigate, to question
とりたてる|取り立てる|to collect (a debt) by force
とりたてて|取り立てて|particularly, especially (with a negative)
とりつぐ|取り次ぐ|to pass on (a message), to put through
とりまく|取り巻く|to surround
とりみだす|取り乱す|to lose one's composure
ひきおとす|引き落とす|to debit (from an account)
ひきこむ|引き込む|to draw in, to captivate
ひきさがる|引き下がる|to back down, to withdraw
ひきたつ|引き立つ|to stand out more, to be set off
ひきしめる|引き締める|to brace oneself, to tighten
ひきずる|引きずる|to drag; to be weighed down by the past
みあう|見合う|to be in keeping with, to match
みおとす|見落とす|to overlook, to miss
みきわめる|見極める|to judge with certainty, to assess
みこむ|見込む|to expect, to anticipate
みすごす|見過ごす|to overlook, to let pass
みはからう|見計らう|to judge the right time
みぬく|見抜く|to see through`,
g:[{"p": "Aい／Aな＋な＋かぎりだ", "m": "\"I feel so ~ / nothing could be more ~\". Expresses the speaker's own strong feeling. Used with feeling adjectives such as うれしい, 寂しい, うらやましい, 心細い, 頼もしい. Not used for other people's feelings.", "ex": [["こんなにたくさんの人に来てもらえて、うれしいかぎりだ。", "こんなに たくさんの ひとに きて もらえて、うれしい かぎりだ。", "I'm so happy that so many people came."], ["友達がみんな国へ帰ってしまい、寂しいかぎりだ。", "ともだちが みんな くにへ かえって しまい、さびしい かぎりだ。", "All my friends have gone back home, and I feel so lonely."]]}, {"p": "Aな／N＋極まる・極まりない", "m": "\"Extremely ~ / ~ in the extreme\". Usually with negative words such as 失礼, 危険, 不快, 残念, 不安. 極まりない means the same as 極まる (\"no limit to it\"). Formal and written.", "ex": [["夜中に電話をかけてくるなんて、失礼極まりない。", "よなかに でんわを かけて くるなんて、しつれい きわまりない。", "Calling in the middle of the night is extremely rude."], ["雨の日に山を登るのは危険極まる。", "あめの ひに やまを のぼるのは きけん きわまる。", "Climbing a mountain on a rainy day is extremely dangerous."]]}, {"p": "普通形＋とは", "m": "\"To think that ~! / I never imagined ~\". Shows surprise or shock at a fact. The rest is often left out, or followed by 驚いた, 思わなかった, 信じられない.", "ex": [["あの静かな人が歌手になるとは、思わなかった。", "あの しずかな ひとが かしゅに なるとは、おもわなかった。", "I never imagined that quiet person would become a singer."], ["一年で日本語がこんなに上手になるとは。", "いちねんで にほんごが こんなに じょうずに なるとは。", "To think someone could get this good at Japanese in just one year!"]]}],
st:{"t": "ハルの 大きな 仕事", "e": "Haru's big job", "s": [["ハルは会社で、新しい商品の開発に取り組んでいた。", "ハルは かいしゃで、あたらしい しょうひんの かいはつに とりくんで いた。", "At the company, Haru was working on developing a new product."], ["ところが、ライバルの会社が急に追い上げてきて、チームは追い詰められた。", "ところが、ライバルの かいしゃが きゅうに おいあげて きて、チームは おいつめられた。", "But a rival company suddenly caught up, and the team was backed into a corner."], ["部長は「ここで引き下がるわけにはいかない」と言った。", "ぶちょうは「ここで ひきさがる わけには いかない」と いった。", "The department head said, \"We can't back down now.\""], ["ハルは「あわてるな」と自分に言い聞かせて、資料を見直した。", "ハルは「あわてるな」と じぶんに いいきかせて、しりょうを みなおした。", "Haru told themself, \"Don't panic,\" and looked over the materials again."], ["すると、みんなが見落としていた大事な問題が見つかった。", "すると、みんなが みおとして いた だいじな もんだいが みつかった。", "Then Haru found an important problem that everyone had overlooked."], ["部長は「よく見抜いたね。頼もしいかぎりだ」と言った。", "ぶちょうは「よく みぬいたね。たのもしい かぎりだ」と いった。", "The department head said, \"Well spotted. You're so reliable.\""], ["ハルは気持ちを引き締めて、計画を一から作り直した。", "ハルは きもちを ひきしめて、けいかくを いちから つくりなおした。", "Haru braced themself and rebuilt the plan from scratch."], ["発表までの一週間は、不安極まりない毎日だった。", "はっぴょうまでの いっしゅうかんは、ふあん きわまりない まいにちだった。", "The week before the presentation was full of extreme anxiety."], ["発表の日、会場にはたくさんの人が押し寄せた。", "はっぴょうの ひ、かいじょうには たくさんの ひとが おしよせた。", "On the day of the presentation, crowds of people poured into the hall."], ["説明が終わると、大きな拍手が起こった。", "せつめいが おわると、おおきな はくしゅが おこった。", "When the explanation ended, there was loud applause."], ["あの小さなチームがここまで来るとは、だれも思っていなかった。", "あの ちいさな チームが ここまで くるとは、だれも おもって いなかった。", "No one had imagined that small team would get this far."], ["帰り道、ハルは仲間と打ち解けて、遅くまで話した。", "かえりみち、ハルは なかまと うちとけて、おそくまで はなした。", "On the way home, Haru relaxed with the teammates and talked until late."]], "q": [["What happened when the rival company caught up?", "Haru's team was backed into a corner", "Haru's team won easily", "The project was discontinued"], ["What did Haru find in the materials?", "An important problem everyone had overlooked", "A mistake by the rival company", "Some lost money"], ["How did Haru feel during the week before the presentation?", "Extremely anxious", "Bored", "Very relaxed"], ["What happened on the day of the presentation?", "Crowds came and there was loud applause", "Nobody came", "The presentation was suspended"]]},
pq:[["たくさんの ひとに きて もらえて、うれしい＿＿。", "かぎりだ", ["かぎりだ", "きわまりない", "とは"], "I'm so happy so many people came."], ["ともだちが みんな かえって しまい、さびしい＿＿。", "かぎりだ", ["かぎりだ", "とは", "きわまりない"], "All my friends have gone home, and I feel so lonely."], ["ハルさんが いて くれて、たのもしい＿＿。", "かぎりだ", ["かぎりだ", "きわまりない", "とは"], "I feel so reassured having Haru here."], ["よなかに でんわを かけて くるなんて、しつれい＿＿。", "きわまりない", ["きわまりない", "かぎりだ", "とは"], "Calling in the middle of the night is extremely rude."], ["はっぴょうまでの まいにちは、ふあん＿＿ ものだった。", "きわまりない", ["きわまりない", "とは", "かぎりだ"], "Every day until the presentation was full of extreme anxiety."], ["あめの ひに やまを のぼるのは、きけん＿＿。", "きわまりない", ["きわまりない", "かぎりだ", "とは"], "Climbing a mountain on a rainy day is extremely dangerous."], ["あの しずかな ひとが かしゅに なる＿＿、おもわなかった。", "とは", ["とは", "かぎりだ", "きわまりない"], "I never imagined that quiet person would become a singer."], ["いちねんで こんなに じょうずに なる＿＿。", "とは", ["とは", "きわまりない", "かぎりだ"], "To think someone could get this good in one year!"], ["ちいさな チームが ここまで くる＿＿、だれも おもって いなかった。", "とは", ["とは", "かぎりだ", "きわまりない"], "No one imagined that small team would get this far."], ["こどもに まけてしまう＿＿、しんじられない。", "とは", ["とは", "きわまりない", "かぎりだ"], "I can't believe I lost to a child."]]},
120:{v:`かみあう|かみ合う|to mesh, (talk or opinions) to match up
つりあう|釣り合う|to be well matched, to be in balance
かけこむ|駆け込む|to rush into, to run inside
くいこむ|食い込む|to dig into; to eat into (time)
しのびこむ|忍び込む|to sneak in
つけこむ|付け込む|to take advantage of (a weakness)
のみこむ|呑み込む|to grasp, to understand
なみにのみこまれる|波に呑み込まれる|to be swallowed up by the wave of (change)
まきこむ|巻き込む|to drag into, to involve
わりこむ|割り込む|to cut in (a line or conversation)
いきわたる|行き渡る|to reach everyone, to go around
はれわたる|晴れ渡る|(sky) to clear up completely
ひびきわたる|響き渡る|to ring out, to resound
かざりたてる|飾り立てる|to decorate lavishly
さわぎたてる|騒ぎ立てる|to make a fuss
せめたてる|責め立てる|to press hard, to keep blaming
にげだす|逃げ出す|to escape, to run away
ぬけだす|抜け出す|to slip out, to sneak out
のりだす|乗り出す|to lean out; to set about, to launch into
はみだす|はみ出す|to stick out, to go beyond
くいとめる|食い止める|to check, to stop (something bad) spreading
つきとめる|突き止める|to track down, to pin down
たちなおる|立ち直る|to recover, to get back on one's feet
ひらきなおる|開き直る|to become defiant, to brazen it out
いきづまる|行き詰まる|to reach a dead end, to be stuck
おりかえす|折り返す|to turn back; to reply promptly
くいちがう|食い違う|to conflict, to not match
さしつかえる|差し支える|to interfere with, to affect
たどりつく|たどり着く|to finally reach, to arrive at last
のりきる|乗り切る|to get through, to ride out
はたらきかける|働きかける|to lobby, to urge, to work on
もてあます|持て余す|to not know what to do with (too much)
よりかかる|寄りかかる|to lean on; to depend on
わりあてる|割り当てる|to allot, to assign`,
g:[{"p": "Vて＋やまない", "m": "\"To always ~ from the bottom of one's heart / never stop ~ing\". Shows a strong feeling that lasts a long time. Used with verbs of feeling such as 願う, 祈る, 期待する, 愛する, 尊敬する. Formal, often in speeches and letters.", "ex": [["皆様のご健康を心から願ってやみません。", "みなさまの ごけんこうを こころから ねがって やみません。", "I sincerely wish you all good health."], ["森先生は、私が尊敬してやまない人だ。", "もり せんせいは、わたしが そんけい して やまない ひとだ。", "Mori-sensei is someone I deeply and always respect."]]}, {"p": "N＋に堪えない（感情）", "m": "\"I can't hold back ~ / I am filled with ~\". Used with nouns of strong feeling such as 感謝, 喜び, 悲しみ, 遺憾. Says the feeling is too strong to keep in. Very formal. (Different from 見るに堪えない in lesson 118, which judges quality.)", "ex": [["皆様に温かく迎えていただき、感謝に堪えません。", "みなさまに あたたかく むかえて いただき、かんしゃに たえません。", "I am deeply grateful for your warm welcome."], ["長年の友を失い、悲しみに堪えない。", "ながねんの ともを うしない、かなしみに たえない。", "I am overcome with grief at losing a friend of many years."]]}, {"p": "Vない＋ないではすまない／Vない＋ずにはすまない", "m": "\"Will have to ~ / can't get away without ~ing\". Because of the situation, common sense or one's duty, doing ~ can't be avoided. Often with 謝る, 払う, 説明する. する becomes せずにはすまない.", "ex": [["人の物を壊したのだから、弁償しないではすまない。", "ひとの ものを こわしたのだから、べんしょう しないでは すまない。", "You broke someone's things, so you'll have to pay for them."], ["こんなに迷惑をかけたら、謝らずにはすまないだろう。", "こんなに めいわくを かけたら、あやまらずには すまないだろう。", "After causing this much trouble, you'll surely have to apologize."]]}],
st:{"t": "ユキの 新しい 町", "e": "Yuki's new town", "s": [["ユキは仕事で新しい町に引っ越したが、なかなか町に溶け込めなかった。", "ユキは しごとで あたらしい まちに ひっこしたが、なかなか まちに とけこめなかった。", "Yuki moved to a new town for work but found it hard to fit in."], ["会社の会議でも、ユキの意見はほかの人とかみ合わなかった。", "かいしゃの かいぎでも、ユキの いけんは ほかの ひとと かみあわなかった。", "Even in company meetings, Yuki's opinions didn't mesh with the others'."], ["ある日、大きな計画が行き詰まって、部長はユキを責め立てた。", "あるひ、おおきな けいかくが いきづまって、ぶちょうは ユキを せめたてた。", "One day, a big project hit a dead end, and the department head kept blaming Yuki."], ["ユキは仕事を投げ出したくなったが、なんとか気持ちを切り替えた。", "ユキは しごとを なげだしたく なったが、なんとか きもちを きりかえた。", "Yuki wanted to give up on the work, but somehow managed to change their mindset."], ["いろいろ調べて、ついに問題の原因を突き止めた。", "いろいろ しらべて、ついに もんだいの げんいんを つきとめた。", "After checking many things, Yuki finally pinned down the cause of the problem."], ["ユキが会議でそれを切り出すと、みんなは静かになった。", "ユキが かいぎで それを きりだすと、みんなは しずかに なった。", "When Yuki brought it up in the meeting, everyone went quiet."], ["部長は「よく見つけてくれた。感謝にたえない」と言った。", "ぶちょうは「よく みつけて くれた。かんしゃに たえない」と いった。", "The department head said, \"Thank you for finding it. I'm deeply grateful.\""], ["そして「さっきは言い過ぎた。謝らずにはすまない」と頭を下げた。", "そして「さっきは いいすぎた。あやまらずには すまない」と あたまを さげた。", "Then the department head bowed: \"I went too far earlier. I have to apologize.\""], ["それから、チームの話は前よりかみ合うようになった。", "それから、チームの はなしは まえより かみあう ように なった。", "After that, the team's discussions meshed better than before."], ["忙しい時期も、みんなで力を合わせて乗り切った。", "いそがしい じきも、みんなで ちからを あわせて のりきった。", "They got through the busy season by working together."], ["計画が終わった日、会社には笑い声が響き渡った。", "けいかくが おわった ひ、かいしゃには わらいごえが ひびきわたった。", "On the day the project ended, laughter rang through the office."], ["ユキは、このチームのこれからの成功を願ってやまない。", "ユキは、この チームの これからの せいこうを ねがって やまない。", "Yuki wholeheartedly wishes for this team's future success."]], "q": [["Why was Yuki having a hard time at first?", "Yuki couldn't fit in and opinions didn't mesh", "Yuki was always late", "Yuki didn't like the town's food"], ["What did Yuki finally find?", "The cause of the problem", "A new apartment", "A better job"], ["What did the department head do after the meeting?", "Thanked Yuki and apologized", "Gave Yuki a new project alone", "Left the company"], ["What does Yuki wish for at the end?", "The team's future success", "To move back home", "A long holiday"]]},
pq:[["みなさまの ごけんこうを こころから ねがって＿＿。", "やまない", ["やまない", "たえない", "すまない"], "I sincerely wish you all good health."], ["もり せんせいは、わたしが そんけい して＿＿ ひとだ。", "やまない", ["やまない", "すまない", "たえない"], "Mori-sensei is someone I always deeply respect."], ["チームの せいこうを ねがって＿＿。", "やまない", ["やまない", "たえない", "すまない"], "I wholeheartedly wish for the team's success."], ["あたたかく むかえて いただき、かんしゃに＿＿。", "たえない", ["たえない", "やまない", "すまない"], "I am deeply grateful for your warm welcome."], ["ながねんの ともを うしない、かなしみに＿＿。", "たえない", ["たえない", "すまない", "やまない"], "I am overcome with grief at losing an old friend."], ["こんな すばらしい しょうを いただき、よろこびに＿＿。", "たえない", ["たえない", "やまない", "すまない"], "I am filled with joy at receiving such a wonderful award."], ["ひとの ものを こわしたのだから、べんしょう しないでは＿＿。", "すまない", ["すまない", "たえない", "やまない"], "You broke someone's things, so you'll have to pay for them."], ["こんなに めいわくを かけたら、あやまらずには＿＿だろう。", "すまない", ["すまない", "やまない", "たえない"], "After this much trouble, you'll have to apologize."], ["じこの げんいんを せつめい せずには＿＿。", "すまない", ["すまない", "たえない", "やまない"], "We can't get away without explaining the cause of the accident."], ["さっきは いいすぎた。あやまらずには＿＿。", "すまない", ["すまない", "やまない", "たえない"], "I went too far earlier. I have to apologize."]]},
121:{v:`おうえんだん|応援団|cheering squad
きしゃだん|記者団|press corps
しょうぼうだん|消防団|volunteer fire brigade
がっしょうだん|合唱団|choir
しょうすうは|少数派|minority (group)
たすうは|多数派|majority (group)
はんたいは|反対派|the opposition, opponents
じつりょくは|実力派|capable performer
えんぎは|演技派|skilled actor
ほしゅは|保守派|conservatives
せいとうは|正統派|orthodox school
けいかんたい|警官隊|police squad
きゅうきゅうたい|救急隊|ambulance crew
しょうぼうたい|消防隊|firefighting team
とざんたい|登山隊|climbing party
たんけんたい|探検隊|expedition team
アジアけい|アジア系|of Asian descent
りこうけい|理工系|science and engineering
がいしけい|外資系|foreign-owned (company)
たいようけい|太陽系|solar system
しんけいけい|神経系|nervous system
せいたいけい|生態系|ecosystem
きかいるい|機械類|machinery
アクセサリーるい|アクセサリー類|accessories
したぎるい|下着類|underwear
しょっきるい|食器類|tableware
アルコールるい|アルコール類|alcoholic beverages
どうろもう|道路網|road network
ほうそうもう|放送網|broadcasting network
れんらくもう|連絡網|contact network
じょうほうもう|情報網|information network
てつどうもう|鉄道網|railway network
げいのうかい|芸能界|entertainment world
けいざいかい|経済界|business world
えいがかい|映画界|film world
サッカーかい|サッカー界|soccer world
しぜんかい|自然界|natural world
じかんたい|時間帯|time slot
かざんたい|火山帯|volcanic belt
きこうたい|気候帯|climate zone
かかくたい|価格帯|price range
ほっきょくけん|北極圏|Arctic Circle
しはいけん|支配圏|sphere of control
たいきけん|大気圏|the atmosphere
せいりょくけん|勢力圏|sphere of influence
ぼうふうけん|暴風圏|storm zone
ファンそう|ファン層|fan base
どくしゃそう|読者層|readership
ねんれいそう|年齢層|age group
けんこうめん|健康面|health aspect
あんぜんめん|安全面|safety aspect
せいしんめん|精神面|mental aspect
けいざいめん|経済面|financial aspect
マイナスめん|マイナス面|negative side
プラスめん|プラス面|positive side
ぎもんし|疑問視|regarding as doubtful
もんだいし|問題視|treating as a problem
じゅうようし|重要視|considering important
ライバルし|ライバル視|seeing as a rival
きゃっかんし|客観視|viewing objectively
とくべつし|特別視|treating as special
じんせいかん|人生観|view of life
せかいかん|世界観|worldview
うちゅうかん|宇宙観|view of the universe
けっこんかん|結婚観|view of marriage
しょくぎょうかん|職業観|view of work
しはいよく|支配欲|desire for control
きんせんよく|金銭欲|desire for money
しゅっせよく|出世欲|ambition to get ahead
どくせんよく|独占欲|possessiveness
げんじつみ|現実味|sense of reality
にんげんみ|人間味|human warmth
しんじつみ|真実味|ring of truth
しんせんみ|新鮮味|freshness
にんじょうみ|人情味|human kindness
かんりか|管理下|under control, under management
しはいか|支配下|under rule
せんりょうか|占領下|under occupation
せんじか|戦時下|in wartime
しゅうしょくなん|就職難|difficulty finding a job
けいえいなん|経営難|business financial difficulties
しきんなん|資金難|lack of funds
クリームじょう|クリーム状|creamy
こなじょう|粉状|powdery
おびじょう|帯状|band-shaped
ひもじょう|ひも状|string-like
リングじょう|リング状|ring-shaped
パウダーじょう|パウダー状|in fine powder form
ひとくちだい|一口大|bite-sized
じつぶつだい|実物大|life-sized
はがきだい|はがき大|postcard-sized
めいしだい|名刺大|business-card-sized
たいおうさく|対応策|countermeasure
ぼうしさく|防止策|preventive measure
かいぜんさく|改善策|improvement measure
ぐたいさく|具体策|concrete measure
しえんさく|支援策|support measure
しょゆうけん|所有権|ownership
けっていけん|決定権|decision-making power
せんきょけん|選挙権|right to vote
えいじゅうけん|永住権|permanent residency
ちょさくけん|著作権|copyright
しゅどうけん|主導権|initiative, leadership
しんぱいしょう|心配性|worrier, worrying nature
びんぼうしょう|貧乏性|frugal to a fault
くろうしょう|苦労性|prone to taking on hardship
あきしょう|飽き性|easily bored
ひえしょう|冷え性|sensitivity to cold
てれしょう|照れ性|shy by nature
しきんげん|資金源|source of funds
しゅうにゅうげん|収入源|source of income
きょうきゅうげん|供給源|source of supply
ごさどう|誤作動|malfunction
ごじょうほう|誤情報|misinformation
ごしよう|誤使用|misuse
ごはっちゅう|誤発注|ordering by mistake
ごそうしん|誤送信|sending by mistake
とうホテル|当ホテル|this hotel
とうだいがく|当大学|our university
とうもんだい|当問題|the problem in question
とうじょうほう|当情報|this information
とうホームページ|当ホームページ|this website
とうしょうひん|当商品|this product
とうちく|当地区|this area
もうれんしゅう|猛練習|intense practice
もうスピード|猛スピード|breakneck speed
もうこうげき|猛攻撃|fierce attack
もうふぶき|猛吹雪|heavy blizzard
もうとっくん|猛特訓|grueling special training
じゅんわふう|純和風|purely Japanese style
じゅんこくさん|純国産|entirely made in Japan
じゅんぶんがく|純文学|pure literature
げんざいりょう|原材料|raw materials
げんじゅうみん|原住民|indigenous people
しせいかつ|私生活|private life
ししょうせつ|私小説|autobiographical novel (I-novel)
ようふぼ|養父母|adoptive parents
ちょくゆにゅう|直輸入|direct import
ていいち|定位置|usual place
らんかいはつ|乱開発|reckless development
みつゆにゅう|密輸入|smuggling
かっかざん|活火山|active volcano
しうんてん|試運転|trial run
しんこきゅう|深呼吸|deep breath
びちょうせい|微調整|fine-tuning
かほご|過保護|overprotection
そくせんりょく|即戦力|someone who can contribute right away
そうほうこう|双方向|two-way
こうはんい|広範囲|wide area
しんはんにん|真犯人|real culprit
ゆういぎ|有意義|meaningful
すで|素手|bare hands
すはだ|素肌|bare skin
すがお|素顔|face without makeup
すばやい|素早い|quick, nimble
まるにねん|丸二年|two full years
まるいちにち|丸一日|a whole day
まるあんき|丸暗記|learning by rote
まるおぼえ|丸覚え|memorizing word for word
まるうつし|丸写し|copying verbatim
まるみえ|丸見え|in full view
まるやき|丸焼き|roasting whole
まるだし|丸出し|fully exposed
まるあらい|丸洗い|washing whole
わかれめ|分かれ目|fork (turning point)
かわりめ|変わり目|transition
われめ|割れ目|crack
つぎめ|継ぎ目|joint, seam
とちがら|土地柄|character of a place
ばしょがら|場所柄|given the nature of the place
しごとがら|仕事柄|because of one's work
きせつがら|季節柄|given the season
いえがら|家柄|family background
おおがら|大柄|large build
こがら|小柄|small build
のびざかり|伸び盛り|period of rapid growth
いたずらざかり|いたずら盛り|mischievous age
おとこざかり|男盛り|a man's prime
はなざかり|花盛り|full bloom
まちなみ|町並み|streetscape
やまなみ|山並み|mountain range
いえなみ|家並み|row of houses
けなみ|毛並み|coat (of fur)
ひとなみ|人並み|average, like other people
しょうがくせいなみ|小学生並み|on the level of an elementary school student
プロなみ|プロ並み|professional-level
つきなみ|月並み|commonplace, cliché
まどごし|窓越し|through a window
ガラスごし|ガラス越し|through glass
かべごし|壁越し|through a wall
かたごし|肩越し|over the shoulder
カウンターごし|カウンター越し|across a counter
カーテンごし|カーテン越し|through a curtain
ちからまかせ|力任せ|using brute force
うんまかせ|運任せ|leaving it to luck
ひとまかせ|人任せ|leaving it to others
いごこち|居心地|comfortable to be in
ねごこち|寝心地|comfort when sleeping on it
すわりごこち|座り心地|comfort when sitting on it
のりごこち|乗り心地|comfort when riding in it
はたらきがい|働きがい|job satisfaction and meaning
ちいきぐるみ|地域ぐるみ|the whole community`,
g:[{"p": "Vない＋ないではおかない／Vない＋ずにはおかない", "m": "\"Will definitely ~ / can't help but cause ~\". Two uses: (1) a strong will: the speaker will surely do ~; (2) something naturally causes a feeling or action in people, as in 感動させずにはおかない. する becomes せずにはおかない. Formal, written style.", "ex": [["この映画は、見る人を感動させずにはおかない。", "この えいがは、みる ひとを かんどう させずには おかない。", "This film is bound to move everyone who sees it."], ["犯人を見つけ出さないではおかないと、刑事は言った。", "はんにんを みつけださないでは おかないと、けいじは いった。", "The detective said they would find the culprit no matter what."]]}, {"p": "N＋を禁じ得ない", "m": "\"Can't help feeling ~ / can't hold back ~\". Used with nouns of feeling such as 怒り, 同情, 涙, 驚き, 失望. The situation makes the feeling come up even though one tries to stop it. Very formal and written; not used about oneself in casual talk.", "ex": [["被害者の話を聞いて、怒りを禁じ得なかった。", "ひがいしゃの はなしを きいて、いかりを きんじえなかった。", "Hearing the victims' story, I couldn't help feeling angry."], ["突然の事故で家を失った人々には、同情を禁じ得ない。", "とつぜんの じこで いえを うしなった ひとびとには、どうじょうを きんじえない。", "I can't help feeling sympathy for the people who suddenly lost their homes in the accident."]]}, {"p": "N＋を余儀なくされる／N＋を余儀なくさせる", "m": "\"Be forced to ~ (against one's will)\" / \"force someone to ~\". The noun is usually an action noun such as 中止, 変更, 入院, 撤退. される: the subject has no choice because of circumstances. させる: something (often a bad event) forces it. Formal, common in news.", "ex": [["大雪のため、試合は中止を余儀なくされた。", "おおゆきの ため、しあいは ちゅうしを よぎなく された。", "Because of the heavy snow, the match had to be cancelled."], ["けがが、その選手に引退を余儀なくさせた。", "けがが、その せんしゅに いんたいを よぎなく させた。", "The injury forced that player to retire."]]}],
st:{"t": "ケンタの 町を まもる", "e": "Protecting Kenta's town", "s": [["ケンタの町は、古い町並みが残る静かな所だ。", "ケンタの まちは、ふるい まちなみが のこる しずかな ところだ。", "Kenta's town is a quiet place where old streetscapes remain."], ["ところが、ある会社が山を切って、大きな店を作る計画を発表した。", "ところが、ある かいしゃが やまを きって、おおきな みせを つくる けいかくを はっぴょう した。", "However, a company announced a plan to cut into the mountain and build a big store."], ["町の人々は「これは乱開発だ」と猛反対した。", "まちの ひとびとは「これは らんかいはつだ」と もうはんたい した。", "The townspeople strongly opposed it, saying \"This is reckless development.\""], ["ケンタの祖父は、窓越しに山並みを見て、ため息をついた。", "ケンタの そふは、まどごしに やまなみを みて、ためいきを ついた。", "Kenta's grandfather looked at the mountain range through the window and sighed."], ["祖父にとって、この町の景色は生きがいそのものだった。", "そふに とって、この まちの けしきは いきがい そのもの だった。", "For the grandfather, this town's scenery was their very reason for living."], ["ケンタは祖父の話を聞いて、怒りを禁じ得なかった。", "ケンタは そふの はなしを きいて、いかりを きんじえなかった。", "Hearing their grandfather's words, Kenta couldn't help feeling angry."], ["「この計画を止めずにはおかない」とケンタは決めた。", "「この けいかくを とめずには おかない」と ケンタは きめた。", "Kenta decided, \"I will stop this plan, no matter what.\""], ["人任せにしないで、地域ぐるみで話し合いを始めた。", "ひとまかせに しないで、ちいき ぐるみで はなしあいを はじめた。", "Instead of leaving it to others, the whole community started holding discussions."], ["ケンタは深呼吸をして、会社の人の前で町の思いを話した。", "ケンタは しんこきゅうを して、かいしゃの ひとの まえで まちの おもいを はなした。", "Kenta took a deep breath and spoke about the town's feelings in front of the company people."], ["その熱い話は、聞く人の心を動かさずにはおかなかった。", "その あつい はなしは、きく ひとの こころを うごかさずには おかなかった。", "That passionate speech could not fail to move the listeners."], ["多くの反対の声で、会社は計画の変更を余儀なくされた。", "おおくの はんたいの こえで、かいしゃは けいかくの へんこうを よぎなく された。", "Because of the many voices against it, the company was forced to change its plan."], ["今も町には、居心地のいい古い町並みが残っている。", "いまも まちには、いごこちの いい ふるい まちなみが のこって いる。", "Even now, the town still has its comfortable old streetscapes."]], "q": [["What did the company plan to do?", "Cut into the mountain and build a big store", "Build a new school", "Close the station"], ["How did the townspeople react?", "They strongly opposed it", "They welcomed it", "They moved away"], ["What did Kenta do instead of leaving it to others?", "Started discussions with the whole community", "Wrote to a newspaper alone", "Moved to another town"], ["What happened to the plan in the end?", "The company had to change it", "It was built as planned", "It was moved to Kenta's house"]]},
pq:[["この えいがは、みる ひとを かんどう させずには＿＿。", "おかない", ["おかない", "きんじえない", "よぎなく された"], "This film is bound to move everyone who sees it."], ["はんにんを みつけださないでは＿＿。", "おかない", ["おかない", "よぎなく させた", "きんじえない"], "I will find the culprit no matter what."], ["その はなしは、きく ひとの こころを うごかさずには＿＿。", "おかなかった", ["おかなかった", "きんじえなかった", "よぎなく された"], "That speech could not fail to move the listeners."], ["ひがいしゃの はなしを きいて、いかりを＿＿。", "きんじえなかった", ["きんじえなかった", "おかなかった", "よぎなく された"], "Hearing the victims' story, I couldn't help feeling angry."], ["いえを うしなった ひとびとには、どうじょうを＿＿。", "きんじえない", ["きんじえない", "おかない", "よぎなく させる"], "I can't help feeling sympathy for those who lost their homes."], ["その ニュースには、おどろきを＿＿。", "きんじえない", ["きんじえない", "よぎなく される", "おかない"], "I can't hold back my surprise at that news."], ["おおゆきの ため、しあいは ちゅうしを＿＿。", "よぎなく された", ["よぎなく された", "きんじえなかった", "おかなかった"], "Because of the heavy snow, the match had to be cancelled."], ["けがが、その せんしゅに いんたいを＿＿。", "よぎなく させた", ["よぎなく させた", "よぎなく された", "きんじえなかった"], "The injury forced that player to retire."], ["びょうきで、ちちは にゅういんを＿＿。", "よぎなく された", ["よぎなく された", "おかなかった", "きんじえなかった"], "Because of illness, my father had to be hospitalized."], ["かいしゃは けいかくの へんこうを＿＿。", "よぎなく された", ["よぎなく された", "きんじえなかった", "おかなかった"], "The company was forced to change its plan."]]}
};
