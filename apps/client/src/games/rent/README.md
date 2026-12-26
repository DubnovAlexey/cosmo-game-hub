# Blood Rent · Кровная рента · שכר דירה בדם · Renta de sangre · Loyer du sang

[English](#english) · [Русский](#русский) · [עברית](#עברית) · [Español](#español) · [Français](#français)

## English

A trading game about real estate on a dead space station: you walk round a ring of 32 squares, buy sectors, build, infect and collect debts — in credits while people have them, then in flesh. Our own rules, names, board and jokes; it only shares the old idea of «walk, buy, collect the rent» with other trading games. The rules: [RULES.md](RULES.md).

- **Three purses.** Credits, plasma capsules and your own body. When the money is over, flesh is sold by the tenth; a guest drained to 0 % becomes the owner's Debtor-Corpse, keeps walking and earns for the master until he buys himself back.
- **The station is ill too.** Its infection grows every round, with every Infection card and every infected sector. At 100 % the station collapses and the richest of the free wins.
- **Decisions, not only dice.** Buy or send to auction, raid the last square of a sector, heal on credit, sell a capsule or a piece of yourself, choose what the court takes, fly from the spaceport. Auctions and raids can be switched off in the menu.
- **One to five opponents**, drawn from the thirty space guests of the hub. Each one trades in a manner of his own — greed, building, caution (`characters.ts`) — and sees only what you see. You play as one of them too.
- **Three lengths:** 20 rounds, 40 rounds or until the collapse.
- **Every button says what it does and what it costs.** What is impossible now is grey or is not there; the purse shows what has just come or gone; «Faster» shortens the walks and the pauses.
- **A phone is not a small computer.** On a phone the board takes the whole width with the decision right under it, names are in the deeds; on a wide screen the board is on the left, everything else beside it. The ring runs clockwise in Hebrew too. A deed also opens from your estates and from the lines of the game’s course: they are easier to hit than a narrow square.
- **Saved after every decision.** The dice of each decision come from the seed of the game and the number of the decision, so reloading the page cannot reroll them.
- **Five languages** (RU, EN, HE, ES, FR); the numbers in the texts come from the rules of the engine.

**Inside.** `engine/` is pure TypeScript without React: `rules.ts` (the board, prices, cards as data), `game.ts` (`act(state, action, random)` — a new state or an error), `ai/bot.ts`. `choices.ts` turns the moment into a sentence and buttons, `describe.ts` turns the log into sentences, `hooks/playback.ts` — a decision into steps on the board, `hooks/useRent.ts` runs the game and its save, `components/` draw it, `i18n/` holds the five languages. Tests: `tests/*.test.ts` (`npm test`): the rules, the bots, every enabled button of whole games, the playback, the languages, the rule book. In a browser: `scripts/load/rent-touch.mjs` plays a whole game by finger or by mouse and compares the saved game before and after every press.

**Left for the second version:** reactors, blood bills, cartels, an organ exchange between players, skills of the heroes.

[↑ Languages](#blood-rent--кровная-рента--שכר-דירה-בדם--renta-de-sangre--loyer-du-sang)

---

## Русский

Торговая игра о недвижимости на мёртвой космической станции: вы идёте по кольцу из 32 клеток, покупаете секторы, строите, заражаете и собираете долги — кредитами, пока они у людей есть, а потом плотью. Правила, названия, поле и шутки свои; с другими торговыми играми общая только старая мысль «иди, покупай, собирай ренту». Правила: [RULES.md](RULES.md).

- **Три кошелька.** Кредиты, капсулы плазмы и собственное тело. Кончились деньги — плоть продают десятыми долями; гость, доведённый до 0 %, становится трупом-должником: ходит дальше и зарабатывает для хозяина, пока не выкупит себя.
- **Станция тоже больна.** Заражение растёт с каждым кругом, с каждой картой «Заражение» и каждым заражённым сектором. На 100 % станция рушится, выигрывает самый богатый из свободных.
- **Решения, а не только кубики.** Купить или отправить на торги, забрать рейдом последнюю клетку сектора, лечиться в долг, продать капсулу или кусок себя, выбрать, что возьмёт суд, улететь из космопорта. Торги и рейды выключаются в меню.
- **От одного до пяти соперников** — из тридцати космических гостей хаба. У каждого своя манера: жадность, стройка, осторожность (`characters.ts`), и видит он только то, что видите вы. Вы тоже играете за одного из них.
- **Три длины партии:** 20 кругов, 40 кругов или до крушения.
- **На каждой кнопке написано, что она сделает и сколько это стоит.** Невозможное сейчас — серое, или его нет; кошелёк показывает, что только что пришло или ушло; «Быстрее» сокращает ходьбу и паузы.
- **Телефон — не маленький компьютер.** На телефоне поле во всю ширину, решение сразу под ним, названия — в карточках клеток; на широком экране поле слева, остальное рядом. Кольцо и на иврите идёт по часовой стрелке. Карточка открывается и из «Ваших владений», и из строк хода партии: в них попасть легче, чем в узкую клетку.
- **Сохранение после каждого решения.** Кубики каждого решения берутся из зерна партии и номера решения, поэтому перезагрузкой страницы их не перебросить.
- **Пять языков** (RU, EN, HE, ES, FR); числа в текстах берутся из правил движка.

**Внутри.** `engine/` — чистый TypeScript без React: `rules.ts` (поле, цены, карты как данные), `game.ts` (`act(state, action, random)` — новое состояние или ошибка), `ai/bot.ts`. `choices.ts` превращает момент в фразу и кнопки, `describe.ts` — запись хода в предложения, `hooks/playback.ts` — решение в шаги по полю, `hooks/useRent.ts` ведёт партию и её сохранение, `components/` рисуют, в `i18n/` пять языков. Тесты: `tests/*.test.ts` (`npm test`): правила, боты, каждая включённая кнопка целых партий, проигрывание, языки, книга правил. В браузере: `scripts/load/rent-touch.mjs` играет целую партию пальцем или мышью и сравнивает сохранённую партию до и после каждого нажатия.

**Оставлено на вторую версию:** реакторы, кровавые векселя, картели, торги органами между игроками, умения героев.

[↑ К выбору языка](#blood-rent--кровная-рента--שכר-דירה-בדם--renta-de-sangre--loyer-du-sang)

---

<div dir="rtl">

## עברית

משחק מסחר על נדל״ן בתחנת חלל מתה: הולכים לאורך טבעת של 32 משבצות, קונים מגזרים, בונים, מדביקים וגובים חובות — בקרדיטים כל עוד יש, ואחר כך בבשר. החוקים, השמות, הלוח והבדיחות שלנו; עם משחקי מסחר אחרים משותף רק הרעיון הישן ״לך, קנה, גבה שכר דירה״. החוקים: [RULES.md](RULES.md).

- **שלושה ארנקים.** קרדיטים, קפסולות פלזמה והגוף שלכם. כשנגמר הכסף, הבשר נמכר בעשיריות; אורח שהגיע ל־0% הופך לגווייה חייבת של הבעלים: הוא ממשיך ללכת ומרוויח בשבילו עד שיפדה את עצמו.
- **גם התחנה חולה.** ההדבקה גדלה בכל סבב, בכל קלף הדבקה ובכל מגזר נגוע. ב־100% התחנה קורסת והעשיר ביותר מנצח.
- **החלטות, לא רק קוביות.** לקנות או לשלוח למכירה פומבית, לקחת בפשיטה את המשבצת האחרונה של מגזר, להתרפא בהקפה, למכור קפסולה או נתח מעצמכם, לבחור מה ייקח בית הדין, לטוס מנמל התהום. מכירות פומביות ופשיטות אפשר לכבות בתפריט.
- **בין יריב אחד לחמישה**, מתוך שלושים אורחי החלל של האתר. לכל אחד דרך משלו לסחור — חמדנות, בנייה, זהירות (`characters.ts`) — והוא רואה רק מה שאתם רואים. גם אתם משחקים בתור אחד מהם.
- **שלושה אורכי משחק:** 20 סבבים, 40 סבבים או עד הקריסה.
- **על כל כפתור כתוב מה הוא עושה וכמה זה עולה.** מה שאי אפשר עכשיו אפור או לא מופיע; הארנק מראה מה נכנס ומה יצא זה עתה; ״מהר יותר״ מקצר את ההליכה ואת ההפסקות.
- **טלפון אינו מחשב קטן.** בטלפון הלוח ברוחב מלא וההחלטה מיד מתחתיו, השמות בכרטיסי המשבצות; במסך רחב הלוח בצד אחד וכל השאר לידו. הטבעת הולכת עם כיוון השעון גם בעברית. הכרטיס נפתח גם מרשימת הנכסים שלכם וגם משורות מהלך המשחק: קל יותר לפגוע בהן מאשר במשבצת צרה.
- **נשמר אחרי כל החלטה.** הקוביות של כל החלטה באות מהזרע של המשחק וממספר ההחלטה, ולכן טעינה מחדש לא מטילה אותן שוב.
- **חמש שפות** (RU, EN, HE, ES, FR); המספרים בטקסטים באים מחוקי המנוע.

**בפנים.** `engine/` הוא TypeScript טהור בלי React: ‏`rules.ts` (הלוח, המחירים והקלפים כנתונים), `game.ts` (‏`act(state, action, random)` — מצב חדש או שגיאה), `ai/bot.ts`. ‏`choices.ts` הופך את הרגע למשפט ולכפתורים, `describe.ts` הופך את היומן למשפטים, `hooks/playback.ts` הופך החלטה לצעדים על הלוח, `hooks/useRent.ts` מנהל את המשחק ואת השמירה, `components/` מציירים, ב־`i18n/` חמש השפות. בדיקות: `tests/*.test.ts` (`npm test`). בדפדפן: `scripts/load/rent-touch.mjs` משחק משחק שלם באצבע או בעכבר ומשווה את המשחק השמור לפני כל לחיצה ואחריה.

**נשאר לגרסה השנייה:** כורים, שטרות דם, קרטלים, מסחר באיברים בין שחקנים, כישורי הגיבורים.

[↑ לבחירת שפה](#blood-rent--кровная-рента--שכר-דירה-בדם--renta-de-sangre--loyer-du-sang)

</div>

---

## Español

Un juego de comercio sobre inmuebles en una estación espacial muerta: recorres un anillo de 32 casillas, compras sectores, construyes, infectas y cobras deudas, en créditos mientras los haya y luego en carne. Las reglas, los nombres, el tablero y las bromas son nuestros; con otros juegos de comercio solo comparte la vieja idea de «anda, compra, cobra la renta». Las reglas: [RULES.md](RULES.md).

- **Tres monederos.** Créditos, cápsulas de plasma y tu propio cuerpo. Cuando se acaba el dinero, la carne se vende por décimas partes; un huésped al 0 % pasa a ser el cadáver deudor del dueño: sigue andando y gana para él hasta que compre su libertad.
- **La estación también está enferma.** Su infección crece con cada ronda, cada carta de Infección y cada sector infectado. Al 100 % se derrumba y gana el más rico.
- **Decisiones, no solo dados.** Comprar o sacar a subasta, asaltar la última casilla de un sector, curarte a crédito, vender una cápsula o un trozo de ti, elegir qué se lleva el tribunal, volar desde el puerto. Las subastas y los asaltos se pueden quitar en el menú.
- **De uno a cinco rivales**, de entre los treinta visitantes del espacio del sitio. Cada uno comercia a su manera —codicia, obras, cautela (`characters.ts`)— y solo ve lo que ves tú. Tú también juegas como uno de ellos.
- **Tres duraciones:** 20 rondas, 40 rondas o hasta el derrumbe.
- **Cada botón dice qué hace y cuánto cuesta.** Lo que ahora es imposible está gris o no está; la bolsa muestra lo que acaba de entrar o salir; «Más rápido» acorta los paseos y las pausas.
- **Un teléfono no es un ordenador pequeño.** En el teléfono el tablero ocupa todo el ancho y la decisión está justo debajo, los nombres están en las fichas de las casillas; en pantalla ancha el tablero está a un lado y lo demás junto a él. El anillo gira como el reloj también en hebreo. La ficha también se abre desde tus propiedades y desde las líneas del curso de la partida: es más fácil acertar en ellas que en una casilla estrecha.
- **Se guarda tras cada decisión.** Los dados de cada decisión salen de la semilla de la partida y del número de la decisión: recargar la página no los vuelve a tirar.
- **Cinco idiomas** (RU, EN, HE, ES, FR); los números de los textos salen de las reglas del motor.

**Por dentro.** `engine/` es TypeScript puro sin React: `rules.ts` (el tablero, los precios y las cartas como datos), `game.ts` (`act(state, action, random)`: un estado nuevo o un error), `ai/bot.ts`. `choices.ts` convierte el momento en una frase y botones, `describe.ts` convierte el registro en frases, `hooks/playback.ts` convierte una decisión en pasos por el tablero, `hooks/useRent.ts` lleva la partida y su guardado, `components/` la dibujan, `i18n/` guarda los cinco idiomas. Pruebas: `tests/*.test.ts` (`npm test`). En el navegador: `scripts/load/rent-touch.mjs` juega una partida entera con el dedo o con el ratón y compara la partida guardada antes y después de cada pulsación.

**Queda para la segunda versión:** reactores, pagarés de sangre, cárteles, comercio de órganos entre jugadores, habilidades de los héroes.

[↑ Idiomas](#blood-rent--кровная-рента--שכר-דירה-בדם--renta-de-sangre--loyer-du-sang)

---

## Français

Un jeu de commerce sur l’immobilier d’une station spatiale morte : vous parcourez un anneau de 32 cases, achetez des secteurs, bâtissez, infectez et encaissez les dettes, en crédits tant qu’il y en a, puis en chair. Les règles, les noms, le plateau et les plaisanteries sont à nous ; avec les autres jeux de commerce, il ne partage que la vieille idée « marche, achète, encaisse le loyer ». Les règles : [RULES.md](RULES.md).

- **Trois bourses.** Des crédits, des capsules de plasma et votre propre corps. Quand il n’y a plus d’argent, la chair se vend par dixièmes ; un visiteur vidé jusqu’à 0 % devient le cadavre débiteur du propriétaire : il continue de marcher et gagne pour lui jusqu’à ce qu’il se rachète.
- **La station aussi est malade.** Son infection monte à chaque tour, à chaque carte Infection et à chaque secteur infecté. À 100 %, elle s’effondre et le plus riche gagne.
- **Des décisions, pas seulement des dés.** Acheter ou mettre aux enchères, prendre par un raid la dernière case d’un secteur, se soigner à crédit, vendre une capsule ou un morceau de soi, choisir ce que prend le tribunal, s’envoler du port. Les enchères et les raids se désactivent dans le menu.
- **De un à cinq adversaires**, parmi les trente visiteurs de l’espace du site. Chacun commerce à sa manière — avidité, chantiers, prudence (`characters.ts`) — et ne voit que ce que vous voyez. Vous jouez aussi l’un d’eux.
- **Trois durées :** 20 tours, 40 tours ou jusqu’à la chute.
- **Chaque bouton dit ce qu’il fait et ce que cela coûte.** Ce qui est impossible est gris ou absent ; la bourse montre ce qui vient d’entrer ou de sortir ; « Plus vite » raccourcit les marches et les pauses.
- **Un téléphone n’est pas un petit ordinateur.** Sur un téléphone, le plateau prend toute la largeur et la décision est juste dessous, les noms sont dans les fiches des cases ; sur un grand écran, le plateau est d’un côté et le reste à côté. L’anneau tourne dans le sens des aiguilles d’une montre, même en hébreu. La fiche s’ouvre aussi depuis vos propriétés et depuis les lignes du déroulement de la partie : elles sont plus faciles à toucher qu’une case étroite.
- **Enregistré après chaque décision.** Les dés de chaque décision viennent de la graine de la partie et du numéro de la décision : recharger la page ne les relance pas.
- **Cinq langues** (RU, EN, HE, ES, FR) ; les nombres des textes viennent des règles du moteur.

**À l’intérieur.** `engine/` est du TypeScript pur sans React : `rules.ts` (le plateau, les prix et les cartes comme données), `game.ts` (`act(state, action, random)` : un nouvel état ou une erreur), `ai/bot.ts`. `choices.ts` change le moment en une phrase et des boutons, `describe.ts` change le journal en phrases, `hooks/playback.ts` change une décision en pas sur le plateau, `hooks/useRent.ts` mène la partie et son enregistrement, `components/` la dessinent, `i18n/` contient les cinq langues. Tests : `tests/*.test.ts` (`npm test`). Dans un navigateur : `scripts/load/rent-touch.mjs` joue une partie entière au doigt ou à la souris et compare la partie enregistrée avant et après chaque appui.

**Reste pour la deuxième version :** réacteurs, traites de sang, cartels, commerce d’organes entre joueurs, talents des héros.

[↑ Langues](#blood-rent--кровная-рента--שכר-דירה-בדם--renta-de-sangre--loyer-du-sang)
