<a id="top"></a>

# Правила «Кровной ренты» · Blood Rent rules · חוקי ״שכר דירה בדם״ · Reglas de Renta de sangre · Règles du Loyer du sang

[Русский](#russian) · [English](#english) · [עברית](#hebrew) · [Español](#spanish) · [Français](#french)

Правила так, как их играет Cosmo Game Hub. Один файл, пять языков; слова и числа берутся из самой игры (`tests/rules.test.ts`).
The rules as Cosmo Game Hub plays them. One file, five languages; the words and the numbers come from the game itself (`tests/rules.test.ts`).

---

<a id="russian"></a>

## Русский

**Кровная рента.** Недвижимость на мёртвой станции · платите кредитами, пока они есть, потом собой

### Коротко

- Бросайте кубики, идите по кольцу, покупайте свободные клетки. Кто встал на вашу клетку, тот платит.
- Побеждает последний свободный игрок. Если вышли круги или станция рухнула — самый богатый из свободных: считаются кредиты, плазма, владения и постройки.
- Лучше всего играть вчетвером: в долгой партии впятером и вшестером первый за столом выигрывает чаще последнего.

### Три кошелька

- Кредиты: на старте 1200, за каждый проход шлюза +150. Кто ходит позже, начинает богаче: +30 за каждое место.
- Капсулы плазмы: на старте 1. Нужны для цитадели и для заражения. Чем больше больна станция, тем они дороже.
- Плоть: на старте 100 %. Каждый проход шлюза сжигает 5 %. Когда кончились деньги, 10 % плоти продают за 150 кредитов.

### Ход

- Два кубика, фишка идёт на сумму. Дубль — ещё один бросок, третий дубль подряд — в карантин.
- Свободную клетку можно купить. Не купили — её продают с торгов, если они включены.
- Строить, закладывать, выкупать и заражать можно в любой момент своего хода.

### Сектор целиком

- Собрали все клетки сектора — рента с пустых удваивается, и можно строить.
- Модули ставят ровно: разница между клетками сектора не больше одного. После четырёх модулей — цитадель, ей нужна капсула плазмы.
- Модуль продают за полцены. Клетку закладывают за полцены, пока в секторе нет построек; выкуп на десятую часть дороже.
- Рейд: не хватает одной чужой клетки без построек — встаньте на неё и заберите за 2 цены.

### Заражение

- За капсулу плазмы можно заразить свой целый сектор. Гости платят там плотью, а не кредитами.
- Довели гостя до 0 % плоти — он становится вашим трупом-должником.
- Станция заражается сама: +1 % за круг, +2 % за карту «Заражение», +4 % за заражённый сектор. На 100 % она рушится сразу; кто в этот миг должен, сначала расплачивается.

### Труп-должник

- Не смогли заплатить игроку — он забирает кредиты, капсулы и вас. Труп ходит дальше, но все его доходы уходят хозяину, и покупать он не может.
- Труп победить не может, сколько бы ни накопил: в зачёт идут только свободные.
- Хозяин и сам стал трупом? Что заработали его должники, остаётся у него: копит на выкуп.
- Выкупить себя стоит 600 кредитов; просыпаетесь с 25 % плоти. Не смогли заплатить второй раз — выбываете.

### Особые клетки

- Карантин: выйти можно по дублю, за 50 кредитов, за капсулу, за 15 % плоти или по справке.
- Биолаборатории лечат 25 % плоти. Своя берёт 40 кредитов, чужая — 10 % всех ваших доходов, пока не откупитесь за 200.
- Чёрный рынок: плазма и плоть. Суд: 10 % богатства или 15 % плоти. Крейсер: 2 капсулы или −25 % плоти. Космопорт: прыжок за 100.
- Врата прыжка: чем больше их у хозяина, тем дороже проход.

| Рента | Цена | Голая клетка | 1 модуль | 2 модуля | 3 модуля | 4 модуля | Цитадель | Модуль стоит |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Свалка: Ржавый буй | 50 | 5 | 25 | 75 | 200 | 275 | 350 | 40 |
| Свалка: Зонд-сторож | 70 | 7 | 35 | 105 | 280 | 385 | 490 | 40 |
| Криотюрьма: Морозный блок | 110 | 11 | 55 | 165 | 440 | 605 | 770 | 60 |
| Криотюрьма: Галерея капсул | 110 | 11 | 55 | 165 | 440 | 605 | 770 | 60 |
| Криотюрьма: Ледяной карцер | 130 | 13 | 65 | 195 | 520 | 715 | 910 | 60 |
| Кладбище кораблей: Корабль-призрак | 150 | 15 | 75 | 225 | 600 | 825 | 1050 | 90 |
| Кладбище кораблей: Разбитый лайнер | 150 | 15 | 75 | 225 | 600 | 825 | 1050 | 90 |
| Кладбище кораблей: Чёрный ящик | 170 | 17 | 85 | 255 | 680 | 935 | 1190 | 90 |
| Плазменный цех: Плазменная печь | 190 | 19 | 95 | 285 | 760 | 1045 | 1330 | 110 |
| Плазменный цех: Зал реактора | 190 | 19 | 95 | 285 | 760 | 1045 | 1330 | 110 |
| Плазменный цех: Градирня | 210 | 21 | 105 | 315 | 840 | 1155 | 1470 | 110 |
| Биолаборатории: Инкубатор | 230 | 23 | 115 | 345 | 920 | 1265 | 1610 | 140 |
| Биолаборатории: Сад спор | 230 | 23 | 115 | 345 | 920 | 1265 | 1610 | 140 |
| Биолаборатории: Улей паразитов | 250 | 25 | 125 | 375 | 1000 | 1375 | 1750 | 140 |
| Квартал утех: Казино «Туман» | 270 | 27 | 135 | 405 | 1080 | 1485 | 1890 | 160 |
| Квартал утех: Бар «Шлюз» | 270 | 27 | 135 | 405 | 1080 | 1485 | 1890 | 160 |
| Квартал утех: Голотеатр | 290 | 29 | 145 | 435 | 1160 | 1595 | 2030 | 160 |
| Флагман: Мостик адмирала | 340 | 34 | 170 | 510 | 1360 | 1870 | 2380 | 190 |
| Флагман: Трон флагмана | 380 | 38 | 190 | 570 | 1520 | 2090 | 2660 | 190 |

- Врата Ориона (180), Врата Кассиопеи (180), Врата Лиры (180). Врат у хозяина: 1 → 25; Врат у хозяина: 2 → 60; Врат у хозяина: 3 → 140.

### Кровавый шанс

- **Эвакуация.** Сирена. Все бегут к шлюзу, вы бежите быстрее. Вперёд, на Шлюз выживания.
- **Чужой анализ.** В вашей пробирке нашли чужую ДНК. И чужой палец. В карантин.
- **Поддельная справка.** Справка «здоров», печать настоящая, врач нет. Сохраните: выпустит из карантина.
- **Что-то шевельнулось.** Впереди что-то шевельнулось. Вы делаете вид, что забыли утюг. Три клетки назад.
- **Попутный прыжок.** До ближайших врат. Если они чужие, плата двойная: багаж слишком живой.
- **Приглашение на трон.** Трон флагмана освободился. Почему — в приглашении зачёркнуто.
- **Вас ждут на ужин.** Корабль-призрак накрыл на стол. Приборов на один больше, чем гостей. Летите.
- **Чужая удача.** Игрок рядом упал замертво. Его выигрыш — 50 кредитов — катится к вам.
- **Находка в обшивке.** В стене капсула плазмы и рука, которая её держит. Рука отпустила. +1 капсула.
- **Поминки.** Вы объявили сбор на похороны. Чьи — не уточнили. Каждый сдаёт вам по 20.

### Заражение

- **Дезинфекция.** Огнемётчики берут поштучно: 25 за каждый модуль, 100 за цитадель. Жильцы — бесплатно.
- **Счёт из медотсека.** Вас вылечили от здоровья. Заплатите 50.
- **Кашель без маски.** Штраф 15. Лёгкое, которое вы выкашляли, вернут по квитанции.
- **Патент на вакцину.** Подопытный выжил и даже поблагодарил. +100 кредитов, заражение станции −10 %.
- **Страховая выплата.** Страховая признала вас частично мёртвым. За эту часть — 40 кредитов.
- **Нулевой пациент.** Все помнят, кто чихнул первым. Заплатите каждому по 25.
- **Вспышка.** У вас сыпь. Она складывается в слова. В карантин, пока не дочитали.
- **Антидот.** Ампула без этикетки, но пахнет надеждой. Сохраните: выпустит из карантина.
- **Кожа уходит.** Не вся. Но собралась решительно. −10 % плоти.
- **Новые ноги.** Они ваши, но ходят назад. Две клетки назад.

[↑ К выбору языка](#top)

---

<a id="english"></a>

## English

**Blood Rent.** Real estate on a dead station · pay in credits while they last, then in yourself

### In short

- Roll the dice, walk round the ring, buy free squares. Whoever stands on your square pays.
- The last free player wins. If the rounds run out or the station collapses, the richest of the free wins: credits, plasma, estates and buildings count.
- Four is the best company: in a long game of five or six, the first at the table wins more often than the last.

### Three purses

- Credits: 1200 at the start, +150 for every pass of the airlock. Whoever moves later starts richer: +30 for each seat.
- Plasma capsules: 1 at the start. You need them for a citadel and for infecting. The sicker the station, the dearer they are.
- Flesh: 100% at the start. Every pass of the airlock burns 5%. When the money is gone, 10% of flesh sells for 150 credits.

### A turn

- Two dice, the token walks their sum. A double gives another roll, the third double in a row leads to quarantine.
- A free square can be bought. If you do not buy it, it is sold at auction, when auctions are on.
- You may build, pawn, redeem and infect at any moment of your own turn.

### A whole sector

- Own every square of a sector, and the bare ones take double rent, and you may build.
- Modules go up evenly: the squares of a sector never differ by more than one. After four modules comes a citadel, and it needs a plasma capsule.
- A module sells for half its price. A square is pawned for half its price while the sector has no buildings; redeeming costs a tenth more.
- A raid: when one square without buildings is all you lack, stand on it and take it for 2 prices.

### Infection

- For a plasma capsule you may infect a whole sector of yours. Guests pay there in flesh, not in credits.
- Drain a guest to 0% of flesh, and the guest becomes your debtor-corpse.
- The station sickens by itself: +1% a round, +2% for an Infection card, +4% for an infected sector. At 100% it collapses at once; whoever owes at that moment pays first.

### The debtor-corpse

- If you cannot pay a player, the player takes your credits, your capsules and you. A corpse walks on, but all its income goes to the master, and it cannot buy.
- A corpse cannot win, however much it has saved: only the free count.
- The master is a corpse too? Then whatever the debtors earn stays with the master and goes towards the ransom.
- Buying yourself back costs 600 credits; you wake up with 25% of flesh. Fail to pay a second time, and you are out.

### Special squares

- Quarantine: you get out by a double, for 50 credits, for a capsule, for 15% of flesh or with a pass.
- Biolabs heal 25% of flesh. Your own takes 40 credits; somebody else’s takes 10% of all your income until you buy yourself out for 200.
- Black Market: plasma and flesh. Court: 10% of your worth or 15% of flesh. Cruiser: 2 capsules or −25% flesh. Spaceport: a jump for 100.
- Jump gates: the more of them one player owns, the dearer the passage.

| Rent | Price | Bare square | 1 module | 2 modules | 3 modules | 4 modules | Citadel | A module costs |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Scrapyard: Rusty Buoy | 50 | 5 | 25 | 75 | 200 | 275 | 350 | 40 |
| Scrapyard: Watch Probe | 70 | 7 | 35 | 105 | 280 | 385 | 490 | 40 |
| Cryoprison: Freeze Block | 110 | 11 | 55 | 165 | 440 | 605 | 770 | 60 |
| Cryoprison: Pod Gallery | 110 | 11 | 55 | 165 | 440 | 605 | 770 | 60 |
| Cryoprison: Ice Cell | 130 | 13 | 65 | 195 | 520 | 715 | 910 | 60 |
| Ship Graveyard: Ghost Ship | 150 | 15 | 75 | 225 | 600 | 825 | 1050 | 90 |
| Ship Graveyard: Broken Liner | 150 | 15 | 75 | 225 | 600 | 825 | 1050 | 90 |
| Ship Graveyard: Black Box | 170 | 17 | 85 | 255 | 680 | 935 | 1190 | 90 |
| Plasma Works: Plasma Furnace | 190 | 19 | 95 | 285 | 760 | 1045 | 1330 | 110 |
| Plasma Works: Reactor Hall | 190 | 19 | 95 | 285 | 760 | 1045 | 1330 | 110 |
| Plasma Works: Cooling Tower | 210 | 21 | 105 | 315 | 840 | 1155 | 1470 | 110 |
| Biolabs: Incubator | 230 | 23 | 115 | 345 | 920 | 1265 | 1610 | 140 |
| Biolabs: Spore Garden | 230 | 23 | 115 | 345 | 920 | 1265 | 1610 | 140 |
| Biolabs: Parasite Hive | 250 | 25 | 125 | 375 | 1000 | 1375 | 1750 | 140 |
| Pleasure Quarter: Nebula Casino | 270 | 27 | 135 | 405 | 1080 | 1485 | 1890 | 160 |
| Pleasure Quarter: Airlock Bar | 270 | 27 | 135 | 405 | 1080 | 1485 | 1890 | 160 |
| Pleasure Quarter: Holo Theatre | 290 | 29 | 145 | 435 | 1160 | 1595 | 2030 | 160 |
| Flagship: Admiral’s Bridge | 340 | 34 | 170 | 510 | 1360 | 1870 | 2380 | 190 |
| Flagship: Flagship Throne | 380 | 38 | 190 | 570 | 1520 | 2090 | 2660 | 190 |

- Orion Gate (180), Cassiopeia Gate (180), Lyra Gate (180). Gates owned: 1 → 25; Gates owned: 2 → 60; Gates owned: 3 → 140.

### Bloody Chance

- **Evacuation.** The siren. Everybody runs for the airlock, you run faster. Forward to the Survival Airlock.
- **Somebody else’s sample.** Foreign DNA was found in your test tube. A foreign finger too. Go to quarantine.
- **Forged certificate.** It says “healthy”. The stamp is real, the doctor is not. Keep it: it opens the quarantine.
- **Something moved.** Something moved ahead. You pretend you forgot the iron. Three squares back.
- **A lift through the void.** To the nearest gate. If it is somebody else’s, you pay double: your luggage is too alive.
- **Invitation to the throne.** The Flagship Throne is vacant. The reason is crossed out in the invitation.
- **You are expected for dinner.** The Ghost Ship has laid the table. There is one plate more than there are guests. Off you go.
- **Somebody else’s luck.** The gambler next to you dropped dead. His winnings, 50 credits, roll your way.
- **Found in the wall.** There is a plasma capsule in the wall, and a hand holding it. The hand let go. +1 capsule.
- **The wake.** You collect for a funeral. You do not say whose. Everybody gives you 20.

### Infection

- **Decontamination.** The flamethrower crew charges by the piece: 25 per module, 100 per citadel. Tenants are free.
- **A bill from the medbay.** You have been cured of your health. Pay 50.
- **Coughing without a mask.** A fine of 15. The lung you coughed up will be returned against a receipt.
- **Vaccine patent.** The test subject survived and even said thank you. +100 credits, the station’s infection −10%.
- **Insurance payout.** The insurer has declared you partly dead. For that part: 40 credits.
- **Patient zero.** Everybody remembers who sneezed first. Pay each of them 25.
- **Outbreak.** You have a rash. It spells words. To quarantine, before anybody reads to the end.
- **Antidote.** An ampoule without a label, but it smells of hope. Keep it: it opens the quarantine.
- **Your skin is leaving.** Not all of it. But it has packed in earnest. −10% flesh.
- **New legs.** They are yours, but they walk backwards. Two squares back.

[↑ Languages](#top)

---

<a id="hebrew"></a>

<div dir="rtl">

## עברית

**שכר דירה בדם.** נדל״ן בתחנה מתה · משלמים בקרדיטים כל עוד יש, ואחר כך בעצמכם

### בקצרה

- הטילו קוביות, לכו לאורך הטבעת, קנו משבצות פנויות. מי שנעמד על משבצת שלכם, משלם.
- מנצח השחקן החופשי האחרון. אם נגמרו הסבבים או שהתחנה קרסה, מנצח העשיר ביותר מבין החופשיים: סופרים קרדיטים, פלזמה, נכסים ומבנים.
- הכי טוב לשחק בארבעה: במשחק ארוך של חמישה או שישה, הראשון בשולחן מנצח לעתים קרובות יותר מהאחרון.

### שלושה ארנקים

- קרדיטים: 1200 בהתחלה, ⁦+150⁩ על כל מעבר במנעל. מי שמשחק מאוחר יותר מתחיל עשיר יותר: ⁦+30⁩ על כל מקום בתור.
- קפסולות פלזמה: 1 בהתחלה. צריך אותן למצודה ולהדבקה. ככל שהתחנה חולה יותר, הן יקרות יותר.
- בשר: 100% בהתחלה. כל מעבר במנעל שורף 5%. כשנגמר הכסף, 10% בשר נמכרים ב־150 קרדיטים.

### התור

- שתי קוביות, והכלי מתקדם לפי הסכום. דאבל נותן עוד הטלה, דאבל שלישי ברצף מוביל להסגר.
- משבצת פנויה אפשר לקנות. לא קניתם? היא נמכרת במכירה פומבית, אם יש מכירות פומביות.
- לבנות, למשכן, לפדות ולהדביק אפשר בכל רגע בתור שלכם.

### מגזר שלם

- כשכל משבצות המגזר שלכם, הריקות גובות כפול ואפשר לבנות.
- מודולים בונים באופן שווה: ההפרש בין משבצות המגזר הוא לכל היותר אחד. אחרי ארבעה מודולים באה מצודה, והיא דורשת קפסולת פלזמה.
- מודול נמכר בחצי מחיר. משבצת ממשכנים בחצי מחיר כל עוד אין מבנים במגזר; הפדיון יקר בעשירית.
- פשיטה: חסרה לכם רק משבצת אחת של אחר, בלי מבנים? עמדו עליה וקחו אותה בפי 2 מהמחיר.

### הדבקה

- תמורת קפסולת פלזמה אפשר להדביק מגזר שלם שלכם. האורחים משלמים שם בבשר ולא בקרדיטים.
- הורדתם אורח ל־0% בשר? הוא הופך לגווייה חייבת שלכם.
- התחנה חולה מעצמה: ⁦+1%⁩ בכל סבב, ⁦+2%⁩ על קלף הדבקה, ⁦+4%⁩ על מגזר נגוע. ב־100% היא קורסת מיד; מי שחייב באותו רגע משלם קודם.

### גווייה חייבת

- לא הצלחתם לשלם לשחקן? הוא לוקח את הקרדיטים, את הקפסולות וגם אתכם. הגווייה ממשיכה ללכת, אבל כל ההכנסות שלה הולכות לבעלים, והיא לא יכולה לקנות.
- גווייה לא יכולה לנצח, לא משנה כמה חסכה: סופרים רק את החופשיים.
- גם הבעלים הפך לגווייה? מה שהחייבים שלו מרוויחים נשאר אצלו: הוא חוסך לפדיון.
- לפדות את עצמכם עולה 600 קרדיטים; מתעוררים עם 25% בשר. מי שלא משלם בפעם השנייה, יוצא מהמשחק.

### משבצות מיוחדות

- הסגר: יוצאים בדאבל, ב־50 קרדיטים, בקפסולה, ב־15% בשר או עם אישור.
- המעבדות מרפאות 25% בשר. שלכם גובה 40 קרדיטים; של אחר גובה 10% מכל ההכנסות שלכם, עד שתשתחררו תמורת 200.
- השוק השחור: פלזמה ובשר. בית הדין: 10% מההון או 15% בשר. הסיירת: 2 קפסולות או ⁦−25%⁩ בשר. נמל התהום: קפיצה ב־100.
- שערי קפיצה: ככל שיש יותר לבעלים אחד, המעבר יקר יותר.

| שכר דירה | מחיר | משבצת ריקה | מודול אחד | 2 מודולים | 3 מודולים | 4 מודולים | מצודה | מחיר מודול |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| מגרש הגרוטאות: המצוף החלוד | 50 | 5 | 25 | 75 | 200 | 275 | 350 | 40 |
| מגרש הגרוטאות: גשוש השמירה | 70 | 7 | 35 | 105 | 280 | 385 | 490 | 40 |
| כלא הקפאה: אגף הכפור | 110 | 11 | 55 | 165 | 440 | 605 | 770 | 60 |
| כלא הקפאה: גלריית הקפסולות | 110 | 11 | 55 | 165 | 440 | 605 | 770 | 60 |
| כלא הקפאה: צינוק הקרח | 130 | 13 | 65 | 195 | 520 | 715 | 910 | 60 |
| בית הקברות לספינות: ספינת הרפאים | 150 | 15 | 75 | 225 | 600 | 825 | 1050 | 90 |
| בית הקברות לספינות: האונייה השבורה | 150 | 15 | 75 | 225 | 600 | 825 | 1050 | 90 |
| בית הקברות לספינות: הקופסה השחורה | 170 | 17 | 85 | 255 | 680 | 935 | 1190 | 90 |
| מפעל הפלזמה: כבשן הפלזמה | 190 | 19 | 95 | 285 | 760 | 1045 | 1330 | 110 |
| מפעל הפלזמה: אולם הכור | 190 | 19 | 95 | 285 | 760 | 1045 | 1330 | 110 |
| מפעל הפלזמה: מגדל הקירור | 210 | 21 | 105 | 315 | 840 | 1155 | 1470 | 110 |
| המעבדות הביולוגיות: האינקובטור | 230 | 23 | 115 | 345 | 920 | 1265 | 1610 | 140 |
| המעבדות הביולוגיות: גן הנבגים | 230 | 23 | 115 | 345 | 920 | 1265 | 1610 | 140 |
| המעבדות הביולוגיות: קן הטפילים | 250 | 25 | 125 | 375 | 1000 | 1375 | 1750 | 140 |
| רובע התענוגות: קזינו ערפל | 270 | 27 | 135 | 405 | 1080 | 1485 | 1890 | 160 |
| רובע התענוגות: בר המנעל | 270 | 27 | 135 | 405 | 1080 | 1485 | 1890 | 160 |
| רובע התענוגות: ההולותאטרון | 290 | 29 | 145 | 435 | 1160 | 1595 | 2030 | 160 |
| ספינת הדגל: גשר האדמירל | 340 | 34 | 170 | 510 | 1360 | 1870 | 2380 | 190 |
| ספינת הדגל: כס הדגל | 380 | 38 | 190 | 570 | 1520 | 2090 | 2660 | 190 |

- שער אוריון (180), שער קסיופיאה (180), שער ליירה (180). שערים אצל הבעלים: 1 → 25; שערים אצל הבעלים: 2 → 60; שערים אצל הבעלים: 3 → 140.

### סיכוי עקוב מדם

- **פינוי.** אזעקה. כולם רצים למנעל, אתם רצים מהר יותר. קדימה, אל מנעל ההישרדות.
- **בדיקה של מישהו אחר.** במבחנה שלכם נמצא DNA זר. וגם אצבע זרה. להסגר.
- **אישור מזויף.** כתוב ״בריא״. החותמת אמיתית, הרופא לא. שמרו אותו: הוא פותח את ההסגר.
- **משהו זז.** משהו זז שם מקדימה. אתם מעמידים פנים ששכחתם מגהץ דולק. שלוש משבצות אחורה.
- **קפיצה על הדרך.** אל השער הקרוב. אם הוא של אחר, משלמים כפול: המטען שלכם חי מדי.
- **הזמנה לכס.** כס הדגל התפנה. הסיבה מחוקה בהזמנה.
- **מחכים לכם לארוחה.** בספינת הרפאים ערכו שולחן. יש צלחת אחת יותר ממספר האורחים. טוסו.
- **מזל של אחר.** המהמר לידכם נפל מת. הזכייה שלו, 50 קרדיטים, מתגלגלת אליכם.
- **מציאה בקיר.** בקיר יש קפסולת פלזמה ויד שמחזיקה בה. היד הרפתה. ⁦+1⁩ קפסולה.
- **סעודת אבלים.** אתם אוספים כסף להלוויה. של מי, לא אמרתם. כל אחד נותן לכם 20.

### הדבקה

- **חיטוי.** צוות הלהביורים גובה לפי יחידה: 25 על כל מודול, 100 על מצודה. דיירים בחינם.
- **חשבון מהמרפאה.** ריפאו אתכם מהבריאות. שלמו 50.
- **שיעול בלי מסכה.** קנס של 15. הריאה שהשתעלתם תוחזר בהצגת קבלה.
- **פטנט על החיסון.** הנבדק שרד ואפילו הודה. ⁦+100⁩ קרדיטים, הדבקת התחנה ⁦−10%⁩.
- **תשלום מהביטוח.** חברת הביטוח הכירה בכם כמתים חלקית. על החלק הזה: 40 קרדיטים.
- **חולה אפס.** כולם זוכרים מי התעטש ראשון. שלמו 25 לכל אחד.
- **התפרצות.** יש לכם פריחה. היא מצטרפת למילים. להסגר, לפני שיקראו עד הסוף.
- **נסיוב.** אמפולה בלי תווית, אבל עם ריח של תקווה. שמרו אותה: היא פותחת את ההסגר.
- **העור עוזב.** לא כולו. אבל הוא ארז ברצינות. ⁦−10%⁩ בשר.
- **רגליים חדשות.** הן שלכם, אבל הולכות אחורה. שתי משבצות אחורה.

[↑ לבחירת שפה](#top)

</div>

---

<a id="spanish"></a>

## Español

**Renta de sangre.** Inmuebles en una estación muerta · paga con créditos mientras los tengas, luego contigo

### En pocas palabras

- Tira los dados, recorre el anillo, compra casillas libres. Quien cae en tu casilla, paga.
- Gana el último jugador libre. Si se acaban las rondas o cae la estación, gana el más rico de los libres: cuentan los créditos, el plasma, las propiedades y las obras.
- Lo mejor es jugar entre cuatro: en una partida larga de cinco o seis, el primero de la mesa gana más a menudo que el último.

### Tres monederos

- Créditos: 1200 al empezar y +150 por cada paso por la esclusa. Quien juega más tarde empieza más rico: +30 por cada puesto.
- Cápsulas de plasma: 1 al empezar. Hacen falta para la ciudadela y para infectar. Cuanto más enferma está la estación, más caras son.
- Carne: 100 % al empezar. Cada paso por la esclusa quema un 5 %. Cuando no queda dinero, un 10 % de carne se vende por 150 créditos.

### El turno

- Dos dados: la ficha avanza la suma. Un doble da otra tirada; el tercer doble seguido lleva a la cuarentena.
- Una casilla libre se puede comprar. Si no la compras, se subasta, siempre que haya subastas.
- Construir, empeñar, rescatar e infectar se puede en cualquier momento de tu turno.

### Un sector entero

- Con todas las casillas del sector, las vacías cobran el doble y ya puedes construir.
- Los módulos se ponen por igual: entre las casillas de un sector no hay más de uno de diferencia. Tras cuatro módulos llega la ciudadela, que pide una cápsula de plasma.
- Un módulo se vende a mitad de precio. Una casilla se empeña a mitad de precio mientras el sector no tenga obras; rescatarla cuesta una décima parte más.
- Asalto: si solo te falta una casilla ajena sin obras, cae en ella y quédatela por 2 veces su precio.

### La infección

- Por una cápsula de plasma puedes infectar un sector entero tuyo. Allí los huéspedes pagan con carne, no con créditos.
- Si dejas a un huésped al 0 % de carne, pasa a ser tu cadáver deudor.
- La estación enferma sola: +1 % por ronda, +2 % por carta de Infección, +4 % por sector infectado. Al 100 % se derrumba en el acto; quien deba algo en ese momento paga primero.

### El cadáver deudor

- Si no puedes pagar a un jugador, se queda con tus créditos, tus cápsulas y contigo. El cadáver sigue andando, pero todo lo que gana es de su dueño, y no puede comprar.
- Un cadáver no puede ganar, por mucho que ahorre: solo cuentan los libres.
- ¿El dueño también acabó de cadáver? Lo que ganan sus deudores se queda con él: ahorra para su rescate.
- Comprar tu libertad cuesta 600 créditos; despiertas con un 25 % de carne. Si fallas por segunda vez, quedas fuera.

### Casillas especiales

- Cuarentena: se sale con un doble, por 50 créditos, por una cápsula, por un 15 % de carne o con un certificado.
- Los biolaboratorios curan un 25 % de carne. El tuyo cobra 40 créditos; el ajeno, el 10 % de todo lo que ganes, hasta que lo liquides por 200.
- Mercado negro: plasma y carne. Tribunal: 10 % de tu fortuna o 15 % de carne. Crucero: 2 cápsulas o −25 % de carne. Puerto: un salto por 100.
- Portales de salto: cuantos más tiene un dueño, más caro es el paso.

| Renta | Precio | Casilla vacía | 1 módulo | 2 módulos | 3 módulos | 4 módulos | Ciudadela | Un módulo cuesta |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chatarrería: Boya oxidada | 50 | 5 | 25 | 75 | 200 | 275 | 350 | 40 |
| Chatarrería: Sonda vigía | 70 | 7 | 35 | 105 | 280 | 385 | 490 | 40 |
| Crioprisión: Bloque helado | 110 | 11 | 55 | 165 | 440 | 605 | 770 | 60 |
| Crioprisión: Galería de cápsulas | 110 | 11 | 55 | 165 | 440 | 605 | 770 | 60 |
| Crioprisión: Celda de hielo | 130 | 13 | 65 | 195 | 520 | 715 | 910 | 60 |
| Cementerio de naves: Nave fantasma | 150 | 15 | 75 | 225 | 600 | 825 | 1050 | 90 |
| Cementerio de naves: Crucero partido | 150 | 15 | 75 | 225 | 600 | 825 | 1050 | 90 |
| Cementerio de naves: Caja negra | 170 | 17 | 85 | 255 | 680 | 935 | 1190 | 90 |
| Planta de plasma: Horno de plasma | 190 | 19 | 95 | 285 | 760 | 1045 | 1330 | 110 |
| Planta de plasma: Sala del reactor | 190 | 19 | 95 | 285 | 760 | 1045 | 1330 | 110 |
| Planta de plasma: Torre de frío | 210 | 21 | 105 | 315 | 840 | 1155 | 1470 | 110 |
| Biolaboratorios: Incubadora | 230 | 23 | 115 | 345 | 920 | 1265 | 1610 | 140 |
| Biolaboratorios: Jardín de esporas | 230 | 23 | 115 | 345 | 920 | 1265 | 1610 | 140 |
| Biolaboratorios: Nido de parásitos | 250 | 25 | 125 | 375 | 1000 | 1375 | 1750 | 140 |
| Barrio del placer: Casino Niebla | 270 | 27 | 135 | 405 | 1080 | 1485 | 1890 | 160 |
| Barrio del placer: Bar La Esclusa | 270 | 27 | 135 | 405 | 1080 | 1485 | 1890 | 160 |
| Barrio del placer: Holoteatro | 290 | 29 | 145 | 435 | 1160 | 1595 | 2030 | 160 |
| Nave insignia: Puente del almirante | 340 | 34 | 170 | 510 | 1360 | 1870 | 2380 | 190 |
| Nave insignia: Trono insignia | 380 | 38 | 190 | 570 | 1520 | 2090 | 2660 | 190 |

- Portal de Orión (180), Portal de Casiopea (180), Portal de Lira (180). Portales del dueño: 1 → 25; Portales del dueño: 2 → 60; Portales del dueño: 3 → 140.

### Azar sangriento

- **Evacuación.** La sirena. Todos corren hacia la esclusa y tú corres más. Avanza a la Esclusa vital.
- **La muestra de otro.** En tu tubo de ensayo hay ADN ajeno. Y un dedo ajeno. A la cuarentena.
- **Certificado falso.** Pone “sano”. El sello es auténtico, el médico no. Guárdalo: te saca de la cuarentena.
- **Algo se ha movido.** Algo se ha movido más adelante. Finges que te dejaste la plancha. Tres casillas atrás.
- **Un salto de paso.** Hasta el portal más cercano. Si es de otro, pagas el doble: tu equipaje está demasiado vivo.
- **Invitación al trono.** El Trono insignia ha quedado libre. El motivo viene tachado en la invitación.
- **Te esperan para cenar.** La Nave fantasma ha puesto la mesa. Hay un plato más que invitados. Vuela.
- **Suerte ajena.** El jugador de al lado ha caído muerto. Su premio, 50 créditos, rueda hacia ti.
- **Hallazgo en la pared.** En la pared hay una cápsula de plasma y una mano que la sujeta. La mano la ha soltado. +1 cápsula.
- **El velatorio.** Haces una colecta para un entierro. No dices el de quién. Cada uno te da 20.

### Infección

- **Desinfección.** Los del lanzallamas cobran por pieza: 25 por módulo, 100 por ciudadela. Los inquilinos, gratis.
- **Factura de la enfermería.** Te han curado de la salud. Paga 50.
- **Tos sin mascarilla.** Multa de 15. El pulmón que has tosido se devuelve con el recibo.
- **Patente de la vacuna.** El sujeto sobrevivió y hasta dio las gracias. +100 créditos, infección de la estación −10 %.
- **El seguro paga.** La aseguradora te declara parcialmente muerto. Por esa parte, 40 créditos.
- **Paciente cero.** Todos recuerdan quién estornudó primero. Paga 25 a cada uno.
- **Brote.** Te ha salido un sarpullido. Forma palabras. A la cuarentena, antes de que lo lean entero.
- **Antídoto.** Una ampolla sin etiqueta que huele a esperanza. Guárdala: te saca de la cuarentena.
- **La piel se va.** No toda. Pero ha hecho las maletas en serio. −10 % de carne.
- **Piernas nuevas.** Son tuyas, pero andan hacia atrás. Dos casillas atrás.

[↑ Idiomas](#top)

---

<a id="french"></a>

## Français

**Loyer du sang.** Immobilier sur une station morte · payez en crédits tant qu’il y en a, puis en vous-même

### En bref

- Lancez les dés, faites le tour de l’anneau, achetez les cases libres. Qui tombe sur votre case paie.
- Le dernier joueur libre gagne. Si les tours sont écoulés ou si la station s’effondre, c’est le plus riche des joueurs libres : on compte les crédits, le plasma, les propriétés et les bâtiments.
- L’idéal est de jouer à quatre : dans une longue partie à cinq ou à six, le premier de la table gagne plus souvent que le dernier.

### Trois bourses

- Crédits : 1200 au départ, +150 à chaque passage du sas. Qui joue plus tard commence plus riche : +30 par place.
- Capsules de plasma : 1 au départ. Il en faut pour la citadelle et pour infecter. Plus la station est malade, plus elles sont chères.
- Chair : 100 % au départ. Chaque passage du sas en brûle 5 %. Quand il n’y a plus d’argent, 10 % de chair se vendent 150 crédits.

### Le tour

- Deux dés : le pion avance de leur somme. Un double donne un autre lancer ; le troisième double de suite mène en quarantaine.
- Une case libre peut être achetée. Sinon, elle est vendue aux enchères, si les enchères sont ouvertes.
- On peut bâtir, mettre en gage, racheter et infecter à tout moment de son tour.

### Un secteur entier

- Avec toutes les cases d’un secteur, les cases nues rapportent le double et vous pouvez bâtir.
- Les modules montent également : jamais plus d’un d’écart entre les cases d’un secteur. Après quatre modules vient la citadelle, qui demande une capsule de plasma.
- Un module se vend à moitié prix. Une case se met en gage à moitié prix tant que le secteur n’a pas de bâtiments ; la racheter coûte un dixième de plus.
- Raid : s’il ne vous manque qu’une case sans bâtiments, tombez dessus et prenez-la pour 2 fois son prix.

### L’infection

- Pour une capsule de plasma, vous pouvez infecter un secteur entier à vous. Les visiteurs y paient en chair, pas en crédits.
- Un visiteur vidé jusqu’à 0 % de chair devient votre cadavre débiteur.
- La station tombe malade toute seule : +1 % par tour, +2 % par carte Infection, +4 % par secteur infecté. À 100 %, elle s’effondre aussitôt ; qui doit quelque chose à ce moment paie d’abord.

### Le cadavre débiteur

- Si vous ne pouvez pas payer un joueur, il prend vos crédits, vos capsules et vous avec. Le cadavre continue de marcher, mais tous ses revenus vont à son maître, et il ne peut rien acheter.
- Un cadavre ne peut pas gagner, même avec un gros magot : seuls les joueurs libres comptent.
- Le maître est devenu cadavre à son tour ? Ce que gagnent ses débiteurs reste chez lui : il économise pour se racheter.
- Se racheter coûte 600 crédits ; vous vous réveillez avec 25 % de chair. Au second impayé, vous êtes hors jeu.

### Cases spéciales

- Quarantaine : on sort sur un double, pour 50 crédits, contre une capsule, contre 15 % de chair ou avec un certificat.
- Les biolaboratoires rendent 25 % de chair. Le vôtre prend 40 crédits ; celui d’un autre, 10 % de tous vos revenus, jusqu’au rachat pour 200.
- Marché noir : plasma et chair. Tribunal : 10 % de votre fortune ou 15 % de chair. Croiseur : 2 capsules ou −25 % de chair. Port : un saut pour 100.
- Portes de saut : plus un joueur en possède, plus le passage est cher.

| Loyer | Prix | Case nue | 1 module | 2 modules | 3 modules | 4 modules | Citadelle | Un module coûte |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Casse: Bouée rouillée | 50 | 5 | 25 | 75 | 200 | 275 | 350 | 40 |
| Casse: Sonde de garde | 70 | 7 | 35 | 105 | 280 | 385 | 490 | 40 |
| Cryoprison: Bloc glacial | 110 | 11 | 55 | 165 | 440 | 605 | 770 | 60 |
| Cryoprison: Galerie des capsules | 110 | 11 | 55 | 165 | 440 | 605 | 770 | 60 |
| Cryoprison: Cachot de glace | 130 | 13 | 65 | 195 | 520 | 715 | 910 | 60 |
| Cimetière de vaisseaux: Vaisseau fantôme | 150 | 15 | 75 | 225 | 600 | 825 | 1050 | 90 |
| Cimetière de vaisseaux: Paquebot brisé | 150 | 15 | 75 | 225 | 600 | 825 | 1050 | 90 |
| Cimetière de vaisseaux: Boîte noire | 170 | 17 | 85 | 255 | 680 | 935 | 1190 | 90 |
| Usine à plasma: Four à plasma | 190 | 19 | 95 | 285 | 760 | 1045 | 1330 | 110 |
| Usine à plasma: Salle du réacteur | 190 | 19 | 95 | 285 | 760 | 1045 | 1330 | 110 |
| Usine à plasma: Tour de froid | 210 | 21 | 105 | 315 | 840 | 1155 | 1470 | 110 |
| Biolaboratoires: Incubateur | 230 | 23 | 115 | 345 | 920 | 1265 | 1610 | 140 |
| Biolaboratoires: Jardin de spores | 230 | 23 | 115 | 345 | 920 | 1265 | 1610 | 140 |
| Biolaboratoires: Nid de parasites | 250 | 25 | 125 | 375 | 1000 | 1375 | 1750 | 140 |
| Quartier des plaisirs: Casino Brume | 270 | 27 | 135 | 405 | 1080 | 1485 | 1890 | 160 |
| Quartier des plaisirs: Bar Le Sas | 270 | 27 | 135 | 405 | 1080 | 1485 | 1890 | 160 |
| Quartier des plaisirs: Holothéâtre | 290 | 29 | 145 | 435 | 1160 | 1595 | 2030 | 160 |
| Vaisseau amiral: Pont de l’amiral | 340 | 34 | 170 | 510 | 1360 | 1870 | 2380 | 190 |
| Vaisseau amiral: Trône amiral | 380 | 38 | 190 | 570 | 1520 | 2090 | 2660 | 190 |

- Porte d’Orion (180), Porte de Cassiopée (180), Porte de la Lyre (180). Portes du propriétaire : 1 → 25; Portes du propriétaire : 2 → 60; Portes du propriétaire : 3 → 140.

### Hasard sanglant

- **Évacuation.** La sirène. Tous courent vers le sas, vous courez plus vite. Avancez jusqu’au Sas de survie.
- **L’échantillon d’un autre.** On a trouvé l’ADN d’un autre dans votre éprouvette. Et le doigt d’un autre. En quarantaine.
- **Faux certificat.** Il dit « en bonne santé ». Le cachet est vrai, le médecin non. Gardez-le : il ouvre la quarantaine.
- **Quelque chose a bougé.** Quelque chose a bougé devant. Vous faites semblant d’avoir oublié le fer. Reculez de trois cases.
- **Un saut en passant.** Jusqu’à la porte la plus proche. Si elle est à un autre, vous payez double : vos bagages sont trop vivants.
- **Invitation au trône.** Le Trône amiral s’est libéré. La raison est barrée sur l’invitation.
- **On vous attend à dîner.** Le Vaisseau fantôme a mis la table. Il y a un couvert de plus que d’invités. Volez.
- **La chance d’un autre.** Le joueur d’à côté est tombé raide mort. Son gain, 50 crédits, roule vers vous.
- **Trouvaille dans la cloison.** Dans la cloison, une capsule de plasma et une main qui la tient. La main a lâché. +1 capsule.
- **La veillée.** Vous faites une collecte pour un enterrement. Vous ne dites pas lequel. Chacun vous donne 20.

### Infection

- **Décontamination.** Les lance-flammes facturent à la pièce : 25 par module, 100 par citadelle. Les locataires, c’est gratuit.
- **Facture de l’infirmerie.** On vous a guéri de la santé. Payez 50.
- **Toux sans masque.** Amende de 15. Le poumon que vous avez craché est rendu sur présentation du reçu.
- **Brevet du vaccin.** Le cobaye a survécu et il a même dit merci. +100 crédits, infection de la station −10 %.
- **L’assurance paie.** L’assureur vous déclare partiellement mort. Pour cette partie : 40 crédits.
- **Patient zéro.** Tout le monde se souvient de qui a éternué le premier. Payez 25 à chacun.
- **Flambée.** Vous avez une éruption. Elle forme des mots. En quarantaine, avant qu’on ait tout lu.
- **Antidote.** Une ampoule sans étiquette, mais elle sent l’espoir. Gardez-la : elle ouvre la quarantaine.
- **La peau s’en va.** Pas toute. Mais elle a fait ses valises pour de bon. −10 % de chair.
- **Nouvelles jambes.** Elles sont à vous, mais elles marchent à reculons. Reculez de deux cases.

[↑ Langues](#top)
