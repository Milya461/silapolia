const DECKS = {
priv:[
["Золотой пропуск","Выбери игрока: следующий денежный платёж за тебя он оплачивает из своих средств."],
["Тайный инвестор","Получи 300 ₽ из банка при следующем прохождении стартовой клетки."],
["Удачный торг","Один раз, остановившись на клетке со свободным объектом, можешь купить его на 100 ₽ дешевле обычной стоимости."],
["Удачный торг","Брось два кубика: банк выплачивает тебе сумму, равную результату × 10 ₽."],
["Страховой полис","Отмени первый денежный штраф от санкции. После применения сбрось карту."],
["Второй шанс","Перебрось один свой бросок кубика. Второй результат обязателен."],
["Покровитель города","Получи 100 ₽ за каждого участника игры, максимум 400 ₽."],
["Покровитель города","Получи 400 ₽, если у тебя меньше всех предприятий."],
["Покровитель города","Получи 150 ₽, если у тебя меньше всех объектов."],
["Быстрый маршрут","Переместись вперёд на 2 клетки. Эффект новой клетки выполни."],
["Дипломатический иммунитет","Выбери игрока: он не может отказаться от следующего твоего предложения обмена."],
["Премия за активность","Получи 200 ₽, если за последний круг ты не покупал ничего."],
["Счастливый билет","Брось кубик: 1–2 — получи 100 ₽; 3–4 — 300 ₽; 5–6 — 500 ₽."],
["Защита собственности","Выбери один свой объект: он защищён от следующей карты или эффекта, который заставляет его потерять или передать. Аренда и обычные платежи сохраняются."],
["Сделка века","Предложи любому игроку обмен объектами. Если он согласится, каждый получает из банка по 200 ₽; если откажется — ты получаешь 200 ₽."],
["Каникулы от налогов","Следующий доход от стартовой клетки увеличь на 150 ₽."],
["Каникулы от налогов","Получи 500 ₽, если твои наличные меньше 600 ₽."],
["Репутационный капитал","Получи 50 ₽ за каждое своё предприятие, максимум 500 ₽."],
["Вне очереди","Сразу после текущего хода сделай дополнительный ход. Эффект клетки выполни как обычно."],
["Право на покупку","Один раз за игру можешь купить любое свободное предприятие у банка по полной стоимости, даже если не остановился на его клетке."],
["Выгодная страховка","Получи 300 ₽, если до следующего своего хода не получишь арендный доход."],
["Контрольный шаг","Один раз за игру после броска кубика можешь изменить выпавшее число на +1 или −1. Новый результат обязателен."],
["Секретный покупатель","Выбери один свободный объект. До конца круга только ты можешь его купить. Остальные игроки не могут приобрести его, даже если остановятся на этой клетке."],
["Щедрый партнёр","Получи 300 ₽. Затем можешь подарить любому игроку 100 ₽ и получить от банка ещё 200 ₽."],
["Удачная оценка","Выбери один свой объект. При следующей уплате аренды за него получи дополнительно 300 ₽ из банка."],
["Большая удача","Получи 300 ₽ и передвинься на 3 клетки вперёд."],
["Распечатанная привилегия","Возьми одну карту из распечатанной колоды привилегий."],
["Распечатанная привилегия","Возьми одну карту из распечатанной колоды привилегий."],
["Распечатанная привилегия","Возьми одну карту из распечатанной колоды привилегий."],
["Распечатанная привилегия","Возьми одну карту из распечатанной колоды привилегий."],
["Распечатанная привилегия","Возьми одну карту из распечатанной колоды привилегий."],
["Распечатанная привилегия","Возьми одну карту из распечатанной колоды привилегий."]
,["Тайный сундук","Выбери один из трёх сундуков. Внутри — 50 ₽, 200 ₽ или 350 ₽."],
["Двойная ставка","Выбери ставку 100, 200 или 300 ₽. При выигрыше получи двойную сумму ставки, при проигрыше потеряй ставку. Шанс выигрыша — 50%."],
["Рискованный капитал","Выбери: гарантированно получить 200 ₽ или рискнуть ради 600 ₽. При риске шанс получить 600 ₽ — 40%, шанс не получить ничего — 60%."],
["Наследство","Выбери одну из трёх папок. В наследстве — 100 ₽, 300 ₽ или 600 ₽."]],
sanc:[
["Внеплановая проверка","Заплати в банк 300 ₽. Если у тебя больше всех наличных — 500 ₽."],
["Чужая помощь","Игрок слева выбирает: ты отдаёшь ему 300 ₽ или бесплатно передаёшь право получить свободный объект."],
["Неудачная оценка","Выбери одно своё предприятие. Если в течение следующего круга кто-то захочет его купить, ты обязан продать его за полную стоимость."],
["Конкурентное давление","Игрок с наибольшим количеством предприятий получает от тебя 200 ₽. При равенстве выбери одного из таких игроков."],
["Вынужденная пауза","Пропусти следующую возможность купить предприятие. Остальные действия выполняй как обычно."],
["Чужое решение","До следующего своего хода игрок справа принимает за тебя решение о покупке предприятия, на котором ты остановился. Если он решит, что ты покупаешь предприятие, ты обязан приобрести его по полной стоимости, даже если у тебя недостаточно наличных."],
["Принудительный торг","Игрок справа может один раз потребовать от тебя продать ему одно предприятие по полной стоимости."],
["Опасный выбор","Выбери одно из трёх последствий: потерять 200 ₽, отдать 100 ₽ выбранному игроку или пропустить следующую возможность купить предприятие."],
["Чужая выгода","Выбери одного игрока. Когда ты в следующий раз пройдёшь клетку старта, банк перечислит ему твою выплату за прохождение старта вместо тебя. Сам ты выплату не получаешь."],
["Принудительный выкуп","Выбери своё предприятие. В течение следующих трёх кругов первый игрок, который остановится на его клетке, может выкупить его у тебя за половину полной стоимости. Ты не можешь отказаться. Если за это время никто не остановится на его клетке, эффект прекращается."],
["Чёрная полоса","Только при первом ближайшем денежном платеже, который ты должен получить от другого игрока, сумма уменьшается на 50 ₽, но не может стать меньше 0 ₽. После этого санкция прекращается."],
["Чужая собственность","Заплати игроку с наибольшим количеством предприятий 100 ₽ за каждое своё предприятие, но не более 400 ₽."],
["Неудачная инвестиция","Выбери одно своё предприятие. До следующего своего хода оно не приносит тебе дохода."],
["Аукцион неудачника","Выставь одно своё предприятие на аукцион среди остальных игроков. Начальная цена — полная стоимость предприятия. Если никто не покупает, оно остаётся у тебя."],
["Аукцион наоборот","Выбери одно своё предприятие. Остальные игроки тайно предлагают за него сумму со своих телефонов. Когда все отправят ставки, они одновременно откроются. Ты обязан продать предприятие игроку с наибольшей ставкой; победитель передаёт тебе сумму своей ставки."],
["Чужой приоритет","Следующий свободный объект, который ты захочешь купить, сначала предложи игроку справа по стандартной цене. Если он откажется, можешь купить сам."],
["Плохой договор","Выбери один из трёх закрытых договоров и выполни открывшееся условие: заплати 300 ₽ в банк; заплати выбранному сопернику 200 ₽; или выбери одно своё предприятие — следующий доход от него полностью перечисляется банку."],
["Неудачная стратегия","В следующий свой ход вместо движения вперёд передвинься назад на количество клеток, выпавшее на кубике. Покупать предприятия в этот ход нельзя, но аренду при остановке на чужом предприятии ты обязан заплатить."],
["Перераспределение","Выбери одного игрока. Он забирает у тебя один объект на выбор, выплатив тебе 20% его стоимости."],
["Долгий расчёт","Выбери игрока. До конца следующего круга он получает 100 ₽ из банка каждый раз, когда ты получаешь арендный доход."],
["Распечатанная санкция","Возьми одну карту из распечатанной колоды санкций."],
["Распечатанная санкция","Возьми одну карту из распечатанной колоды санкций."],
["Распечатанная санкция","Возьми одну карту из распечатанной колоды санкций."],
["Распечатанная санкция","Возьми одну карту из распечатанной колоды санкций."],
["Распечатанная санкция","Возьми одну карту из распечатанной колоды санкций."],
["Распечатанная санкция","Возьми одну карту из распечатанной колоды санкций."]
],
epoch:[
["ЗОЛОТАЯ ЛИХОРАДКА","Все предприятия приносят на 50% больше дохода.\nСтоимость покупки свободных предприятий увеличивается на 30%.\nКаждый игрок, получающий доход от предприятия, дополнительно получает из банка 100 ₽ за каждое своё предприятие."],
["МИРОВОЙ ЭКОНОМИЧЕСКИЙ КРИЗИС","Доход от всех предприятий сокращается на 50%.\nВ конце каждого круга каждый игрок платит банку 100 ₽ за каждые два принадлежащих ему объекта.\nИгроки не могут продавать объекты друг другу."],
["ЭПОХА БОЛЬШИХ СДЕЛОК","Все игроки могут продавать свои предприятия банку за 75% их стоимости.\nПри покупке предприятия у другого игрока продавец получает от банка дополнительную премию 200 ₽.\nЗа каждую сделку между игроками, связанную с покупкой, продажей или обменом предприятий, банк выплачивает обоим участникам по 100 ₽."],
["НАЛОГОВАЯ РЕФОРМА","Каждый игрок платит банку налог 10% от имеющихся наличных, но не более 500 ₽.\nВладельцы трёх и более объектов дополнительно платят 100 ₽ за каждый объект сверх двух.\nИгрок, у которого меньше всего объектов, освобождается от дополнительного налога."],
["БАНКОВСКИЙ БУМ","Каждый игрок получает от банка 300 ₽.\nЕсли у игрока больше 5 предприятий, банк начисляет ему дополнительно 100 ₽ при получении дохода.\nКаждый игрок, покупающий предприятие у банка или другого игрока, получает от банка компенсацию 200 ₽."],
["ЧЁРНЫЙ РЫНОК","Каждый игрок может покупать свободные предприятия, объекты и сети у банка со скидкой 30%.\nПродажа предприятий, объектов и сетей банку запрещена.\nПри получении арендной платы владелец объекта дополнительно получает 100 ₽ от банка, если арендатор заплатил менее 200 ₽."],
["ЭПОХА МОНОПОЛИЙ","Игрок с наибольшим количеством предприятий получает 200 ₽ из банка в начале каждого круга.\nЕсли несколько игроков имеют одинаковое наибольшее количество предприятий, выплату получают все.\nВладельцы двух и более предприятий получают дополнительно по 100 ₽ при получении аренды."],
["ИНФЛЯЦИОННЫЙ ШОК","Все покупки предприятий, объектов и сетей дорожают на 50%.\nВсе арендные платежи увеличиваются на 25%.\nКаждый игрок получает от банка компенсацию 50 ₽ за каждый принадлежащий ему объект, но не более 300 ₽ за круг."],
["ПРИВАТИЗАЦИЯ","Каждый игрок может приобретать свободные предприятия, объекты и сети у банка со скидкой 30%.\nИгроки могут продавать предприятия друг другу без ограничений.\nКаждый игрок, владеющий хотя бы одним предприятием, получает от банка 100 ₽ при завершении круга."],
["НЕФТЯНОЙ БУМ","Каждый владелец предприятия получает из банка 100 ₽ в начале каждого круга.\nИгроки без предприятий получают по 150 ₽.\nПокупка предприятий у банка становится дороже на 25%."],
["ДЕФОЛТ","Каждый игрок отдаёт банку 20% своих наличных, но не более 500 ₽.\nИгроки, у которых после выплаты осталось меньше 200 ₽, получают от банка компенсацию 200 ₽.\nКаждый игрок, получающий арендную плату, обязан перечислить банку 20% полученной суммы."],
["БИРЖЕВОЙ БУМ","Каждый игрок выбирает одно своё предприятие и объявляет его инвестиционным.\nПри каждом получении аренды за это предприятие владелец получает дополнительно 300 ₽ из банка.\nЕсли предприятие продано, инвестиционный статус прекращается."],
["ЭПОХА ДЕФИЦИТА","Все покупки предприятий, объектов и сетей у банка запрещены.\nПродажа предприятий другим игрокам разрешена.\nКаждый игрок, у которого есть хотя бы один объект, получает 100 ₽ за каждый объект, но не более 400 ₽ в начале каждого круга."],
["КРИЗИС НЕДВИЖИМОСТИ","Стоимость всех объектов и сетей при покупке у банка снижается на 30%.\nДоход от аренды недвижимости сокращается на 50%.\nКаждый раз, когда игрок покупает объект или сеть у банка, он получает 50 ₽ компенсации."],
["",""],
["ГОСУДАРСТВЕННАЯ ПРОГРАММА","Каждый игрок получает 200 ₽ из банка в начале каждого круга.\nЗа покупку предприятия у банка покупателю дополнительно возвращается 20% его стоимости.\nКаждый владелец предприятия получает дополнительную выплату 100 ₽ от банка при получении аренды."],
["ПЕРЕДЕЛ СОБСТВЕННОСТИ","Игрок с наибольшим количеством объектов обязан заплатить банку 300 ₽ в конце каждого круга.\nИгрок с наименьшим количеством объектов получает 300 ₽ из банка.\nПри равенстве каждый участник с соответствующим результатом получает или платит указанную сумму."],
["НОВАЯ ЭКОНОМИЧЕСКАЯ РЕАЛЬНОСТЬ","Все игроки получают по 200 ₽ из банка в начале каждого круга.\nАрендные платежи увеличиваются на 100 ₽.\nПокупка объектов и сетей у банка становится дешевле на 20%.\nКаждый игрок получает компенсацию 100 ₽ из банка при уплате денежного штрафа."],
["Распечатанная эпоха","Возьми одну карту из распечатанной колоды эпох."],
["Распечатанная эпоха","Возьми одну карту из распечатанной колоды эпох."],
["Распечатанная эпоха","Возьми одну карту из распечатанной колоды эпох."],
["Распечатанная эпоха","Возьми одну карту из распечатанной колоды эпох."],
["Распечатанная эпоха","Возьми одну карту из распечатанной колоды эпох."],
["Распечатанная эпоха","Возьми одну карту из распечатанной колоды эпох."]
],
vip:[
["ТЕНЕВОЙ ПРАВИТЕЛЬ","Один раз за игру отменить покупку, продажу или обмен.\nОдин раз за игру потребовать 300 ₽ у любого игрока. Если у него меньше — забрать всё имеющееся."],
["КОРОЛЬ НЕДВИЖИМОСТИ","Выбрать предприятие другого игрока. В течение двух кругов половина аренды с него поступает тебе.\nОдин раз за игру забрать себе арендную плату, которую другой игрок должен получить за одно своё предприятие."],
["СЕРЫЙ КАРДИНАЛ","Один раз поменять местами двух игроков на поле.\nОдин раз заставить любого игрока пропустить следующую возможность покупки предприятия."],
["ХОЗЯИН ГОРОДА","Выбрать игрока. В течение двух кругов он платит тебе дополнительно 100 ₽ при каждой аренде.\nОдин раз переместись на любое поле. Если предприятие уже принадлежит игроку, ты освобождаешься от уплаты аренды. Если предприятие свободно, получи его бесплатно."],
["НЕПРИКОСНОВЕННЫЙ","Один раз отказаться от любого денежного штрафа.\nОдин раз заставить игрока, который должен тебе аренду, заплатить двойную сумму."],
["КОРОЛЕВСКИЙ НАСЛЕДНИК","Один раз за игру бесплатно получить от банка любое свободное предприятие стоимостью до 300 ₽.\nОдин раз за игру получать 50% дохода от всех предприятий выбранного игрока в течение двух его кругов."],
["КРИМИНАЛЬНЫЙ АВТОРИТЕТ","Один раз за игру арестовать предприятие любого игрока на два круга. Весь доход с него в этот период получаешь ты.\nОдин раз потребовать 200 ₽ за «крышу». При отказе игрок платит 400 ₽ в банк."],
["МЕДИА-МАГНАТ","Один раз объявить любого игрока должником. При следующем получении денег от банка он передаст тебе 300 ₽.\nОдин раз заставить любого игрока передать тебе право следующего хода."],
["НЕФТЯНОЙ МАГНАТ","Выбрать игрока. В течение двух кругов он передаёт тебе 100 ₽ каждый раз, когда получает арендный доход.\nОдин раз получить 500 ₽ от банка."],
["ВЕРХОВНЫЙ СУДЬЯ","Один раз отменить активную карту другого игрока, кроме карты «Очень важная персона».\nОдин раз за игру заставить любого игрока вернуть в банк предприятие, купленное им в течение последнего круга."],
["МАСТЕР ПЕРЕГОВОРОВ","Право торга. Один раз за игру потребовать от любого игрока снизить цену продажи своего предприятия тебе на 30%.\nОдин раз за игру получить 300 ₽ из банка, если любой игрок откажется от предложенной тобой сделки."],
["ХОЗЯИН АУКЦИОНА","Один раз выставить любое предприятие другого игрока на аукцион. Владелец получает деньги от продажи, покупатель — объект.\nОдин раз купить любое свободное предприятие со скидкой 50%."],
["КОРОЛЬ МАНИПУЛЯЦИЙ","Смена владельца. Один раз за игру забрать без оплаты у любого игрока предприятие.\nОдин раз заставить любого игрока повторно бросить кубик. Новый результат обязателен, даже если он уже сходил по результату первого броска."],
["НАСЛЕДНИК ИМПЕРИИ","Выбрать своё предприятие. В течение двух кругов получать двойной доход от аренды.\nОдин раз передать себе предприятие другого игрока, выплатив ему половину стоимости."],
["ПОЛИТИЧЕСКИЙ ЛИДЕР","Один раз изменить направление движения любого игрока на один ход.\nОдин раз назначить любого игрока ответственным за выплату твоего следующего штрафа банку на сумму до 250 ₽."],
["ВЛАДЕЛЕЦ МОНОПОЛИИ","Выбрать игрока. В течение двух кругов он не может покупать предприятия.\nОдин раз получить от банка 100 ₽ за каждое своё предприятие, но не более 1000 ₽."],
["КРЁСТНЫЙ ОТЕЦ","Один раз потребовать от каждого игрока передать тебе по 300 ₽.\nОдин раз защитить любого игрока от одной санкции, но он обязан передать тебе 200 ₽."],
["ЛЕГЕНДА БИЗНЕСА","Один раз бесплатно получить любое свободное предприятие стоимостью до 300 ₽.\nОдин раз удвоить доход от аренды всех своих предприятий на один круг."],
["СЕРЫЙ МИЛЛИОНЕР","Один раз за игру потребовать от любого игрока 20% его наличных, но не более 500 ₽.\nОдин раз за игру получить 700 ₽ из банка, если у тебя меньше наличных, чем у любого другого игрока."],
["МАСТЕР ВЛИЯНИЯ","Один раз выбрать игрока, который передаст тебе все деньги, полученные от банка при следующем доходе.\nОдин раз заставить любого игрока отказаться от покупки предприятия."],
["ФИНАНСОВЫЙ ГЕНИЙ","Выбери одного игрока. Вы оба тайно выбираете число от 1 до 6. Если твоё число больше, получи 500 ₽ из банка. При проигрыше или ничьей ничего не теряешь."],
["ПОВЕЛИТЕЛЬ СДЕЛОК","Выбери двух игроков. Каждый тайно предлагает тебе одно своё предприятие со скидкой от 10 до 40%. Ты можешь выбрать одно предложение и купить предприятие по предложенной цене или отказаться от обоих."],
["КОРОЛЬ БАНКОВ","Выбери одну из трёх закрытых банковских карт. На них находятся суммы 300, 400 и 500 ₽. Выбранная сумма достаётся тебе."],
["МАСТЕР ПРОГНОЗОВ","Выбери одного игрока и предскажи результат его следующего броска кубика: чётное или нечётное число. Если угадаешь, получишь 500 ₽ из банка. Если нет — получишь 200 ₽."],
["ОХОТНИК ЗА СОКРОВИЩАМИ","На экране появляются пять закрытых сундуков. В двух лежат по 300 ₽, в двух — по 500 ₽, в одном — 1000 ₽. Выбери один сундук и забери его содержимое."],
["ГЕНИЙ ТОРГА","Выбери любое свободное предприятие. Приложение случайным образом назначает скидку 20%, 30%, 40% или 50%. Ты можешь купить его по сниженной цене или отказаться от покупки."]
]
};
// Синхронная актуальная редакция колоды эпох для всех комнат.
// Сохраняем исходные индексы карт, чтобы уже созданные комнаты не перепутали выданные карты.
// События эпохи синхронизируются через room_events и room_event_entries.
function setEpochLines(title, lines){const c=DECKS.epoch.find(x=>x[0]===title);if(c)c[1]=lines.join("\n");}
setEpochLines("ЭПОХА БОЛЬШИХ СДЕЛОК",[
"Все игроки могут продавать свои предприятия банку за 75% их стоимости.",
"При покупке предприятия у другого игрока покупатель один раз за эпоху может разделить оплату: 80% стоимости передать продавцу, а 20% перечислить банку.",
"За каждую сделку между игроками, связанную с покупкой, продажей или обменом предприятий, банк выплачивает обоим участникам по 100 ₽."
]);
setEpochLines("ЧЁРНЫЙ РЫНОК",[
"Каждый игрок может покупать свободные предприятия, объекты и сети у банка со скидкой 30%.",
"Продажа предприятий, объектов и сетей банку запрещена.",
"Банк выбирает любое предприятие и выставляет его на закрытый аукцион. Каждый игрок предлагает свою ставку, не показывая её остальным. Предприятие получает участник с наибольшей ставкой. При равенстве проводится повторный выбор между претендентами. Выигравшая ставка полностью перечисляется в банк."
]);
setEpochLines("ЭПОХА МОНОПОЛИЙ",[
"Игрок с наибольшим количеством предприятий получает 200 ₽ из банка в начале каждого круга.",
"Если несколько игроков имеют одинаковое наибольшее количество предприятий, выплату получают все.",
"Если игрок владеет пятью и более предприятиями, при получении арендной платы за любое из них он дополнительно получает из банка 50 ₽."
]);
setEpochLines("ИНФЛЯЦИОННЫЙ ШОК",[
"Все покупки предприятий, объектов и сетей дорожают на 50%.",
"Все арендные платежи увеличиваются на 25%.",
"Каждый игрок бросает кубик. Игрок с наибольшим результатом получает от банка 500 ₽, игрок с наименьшим результатом платит банку 200 ₽. При равенстве соответствующий результат учитывается у всех игроков с ним."
]);
setEpochLines("ПЕРЕДЕЛ СОБСТВЕННОСТИ",[
"Игрок с наибольшим количеством объектов обязан заплатить банку 200 ₽ в конце каждого круга.",
"Игрок с наименьшим количеством объектов получает 300 ₽ из банка.",
"При наступлении эпохи игрок с наибольшим количеством наличных перечисляет 300 ₽ игроку с наименьшим количеством объектов. Если один и тот же игрок подходит под оба условия, платит следующий по количеству наличных участник."
]);
DECKS.epoch.push(
["Тайное голосование","Каждый тайно выбирает одного другого участника. За себя голосовать нельзя. Игрок с наибольшим числом голосов получает 400 ₽ из банка. При равенстве награду получают все лидеры."],
["Тайный союз","Каждый тайно выбирает одного другого участника. Если два игрока выбрали друг друга, каждый получает 250 ₽ из банка."],
["Банковская тайна","Каждый выбирает одну из пяти закрытых ячеек; одну ячейку может выбрать только один игрок. Три ячейки содержат выигрыш, две — потерю. Содержимое и суммы меняются при каждом новом розыгрыше. После выбора всех участников ячейки открываются."],
["Экономический рейтинг","Каждый тайно прогнозирует, кто из остальных участников окажется самым богатым по наличным. В конце эпохи все вместе сверяют наличные: верный прогноз приносит 400 ₽ из банка, неверный — плати 100 ₽ в банк."],
["Колесо экономики","Каждый игрок один раз запускает колесо. Возможные результаты: +500 ₽, +300 ₽, +100 ₽, −100 ₽, −300 ₽ или −500 ₽."],
["Тайный рейтинг","Каждый тайно распределяет остальных участников по местам. За первое место начисляется 2 балла, за второе — 1 балл, за остальные — 0. Игрок с наибольшим количеством баллов получает 500 ₽, с наименьшим платит 200 ₽."]
);

const CATEGORIES = new Set(["priv", "sanc", "epoch", "vip"]);
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Host-Token",
  "Access-Control-Max-Age": "86400"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...cors, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}
function fail(message, status = 400) { return json({ error: message }, status); }
function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
}
function randomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return Array.from(bytes, b => chars[b % chars.length]).join("");
}
async function hash(value) {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}
async function body(request) {
  try { return await request.json(); } catch { return null; }
}
function shuffle(items) {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
async function playerAuth(request, env) {
  const token = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "").trim();
  if (!token) return null;
  const tokenHash = await hash(token);
  return await env.DB.prepare(
    "SELECT id, room_code, name FROM players WHERE token_hash = ?"
  ).bind(tokenHash).first();
}
async function hostAuth(request, env, code) {
  const token = (request.headers.get("X-Host-Token") || "").trim();
  if (!token) return false;
  const room = await env.DB.prepare("SELECT host_token_hash FROM rooms WHERE code = ?").bind(code).first();
  return !!room && room.host_token_hash === await hash(token);
}
async function seedDecks(db, code) {
  const statements = [];
  for (const category of Object.keys(DECKS)) {
    const ids = shuffle(DECKS[category].map((card, i) => card && card[0] && !(category === "epoch" && (card[0] === "ПРИВАТИЗАЦИЯ" || card[0] === "БИРЖЕВОЙ БУМ")) ? i : -1).filter(i => i >= 0));
    ids.forEach((cardId, position) => {
      statements.push(db.prepare(
        "INSERT INTO room_decks (room_code, category, card_id, position) VALUES (?, ?, ?, ?)"
      ).bind(code, category, cardId, position));
    });
  }
  for (let i = 0; i < statements.length; i += 90) {
    await db.batch(statements.slice(i, i + 90));
  }
}
async function createRoom(env) {
  let code = "";
  for (let i = 0; i < 8; i++) {
    code = randomCode();
    const exists = await env.DB.prepare("SELECT code FROM rooms WHERE code = ?").bind(code).first();
    if (!exists) break;
    code = "";
  }
  if (!code) return fail("Не удалось создать код комнаты. Попробуй ещё раз.", 503);
  const hostToken = randomToken();
  await env.DB.prepare(
    "INSERT INTO rooms (code, host_token_hash, status, game_number, created_at) VALUES (?, ?, 'waiting', 0, ?)"
  ).bind(code, await hash(hostToken), Date.now()).run();
  await seedDecks(env.DB, code);
  return json({ code, hostToken, status: "waiting" }, 201);
}
async function joinRoom(request, env) {
  const data = await body(request);
  if (!data || !data.code || !data.name) return fail("Укажи код комнаты и имя.");
  const code = String(data.code).trim().toUpperCase();
  const name = String(data.name).trim().slice(0, 32);
  if (name.length < 1) return fail("Имя не может быть пустым.");
  const room = await env.DB.prepare("SELECT code, status FROM rooms WHERE code = ?").bind(code).first();
  if (!room) return fail("Комната не найдена. Проверь код.", 404);
  if (room.status === "finished") return fail("Игра завершена. Организатор должен начать новую игру.", 409);
  const existing = await env.DB.prepare(
    "SELECT id FROM players WHERE room_code = ? AND name = ? COLLATE NOCASE"
  ).bind(code, name).first();
  if (existing) return fail("Это имя уже занято в комнате. Выбери другое.", 409);
  const id = crypto.randomUUID();
  const token = randomToken();
  try {
    await env.DB.prepare(
      "INSERT INTO players (id, room_code, name, token_hash, joined_at) VALUES (?, ?, ?, ?, ?)"
    ).bind(id, code, name, await hash(token), Date.now()).run();
  } catch {
    return fail("Не удалось присоединиться. Возможно, имя уже занято.", 409);
  }
  return json({ playerId: id, playerToken: token, code, name }, 201);
}
async function recoverPlayer(request, env, code) {
  if (!await hostAuth(request, env, code)) return fail("Только организатор может восстановить доступ игрока.", 403);
  const data = await body(request);
  const name = data && String(data.name || "").trim();
  if (!name) return fail("Укажи имя игрока.");
  const player = await env.DB.prepare(
    "SELECT id, name FROM players WHERE room_code = ? AND name = ? COLLATE NOCASE"
  ).bind(code, name).first();
  if (!player) return fail("Игрок с таким именем не найден.", 404);
  const playerToken = randomToken();
  await env.DB.prepare("UPDATE players SET token_hash = ? WHERE id = ? AND room_code = ?")
    .bind(await hash(playerToken), player.id, code).run();
  return json({ ok: true, playerId: player.id, name: player.name, playerToken });
}
async function startGame(request, env, code) {
  if (!await hostAuth(request, env, code)) return fail("Только организатор может начать игру.", 403);
  const room = await env.DB.prepare("SELECT code FROM rooms WHERE code = ?").bind(code).first();
  if (!room) return fail("Комната не найдена.", 404);
  await env.DB.prepare("DELETE FROM draws WHERE room_code = ?").bind(code).run();
  await env.DB.prepare("DELETE FROM room_decks WHERE room_code = ?").bind(code).run();
  await seedDecks(env.DB, code);
  await env.DB.prepare(
    "UPDATE rooms SET status = 'active', game_number = game_number + 1 WHERE code = ?"
  ).bind(code).run();
  return json({ ok: true, status: "active" });
}
async function endGame(request, env, code) {
  if (!await hostAuth(request, env, code)) return fail("Только организатор может завершить игру.", 403);
  const room = await env.DB.prepare("SELECT code FROM rooms WHERE code = ?").bind(code).first();
  if (!room) return fail("Комната не найдена.", 404);

  // Полностью очищаем состояние партии, сохраняя комнату и список участников.
  // Следующий запуск создаст новые перемешанные колоды через seedDecks().
  await ensureEventTables(env.DB);
  await env.DB.prepare("DELETE FROM room_events WHERE room_code = ?").bind(code).run();
  await env.DB.prepare("DELETE FROM draws WHERE room_code = ?").bind(code).run();
  await env.DB.prepare("DELETE FROM room_decks WHERE room_code = ?").bind(code).run();
  await env.DB.prepare("UPDATE rooms SET status = 'finished' WHERE code = ?").bind(code).run();

  return json({ ok: true, status: "finished", cleared: true });
}
async function drawCard(request, env, code) {
  const player = await playerAuth(request, env);
  if (!player || player.room_code !== code) return fail("Нужно заново войти в комнату.", 401);
  const data = await body(request);
  const category = data && String(data.category || "");
  if (!CATEGORIES.has(category)) return fail("Неизвестная категория.");
  const room = await env.DB.prepare("SELECT status FROM rooms WHERE code = ?").bind(code).first();
  if (!room || room.status !== "active") return fail("Игра ещё не началась или уже завершена.", 409);

  // Одна SQL-команда выбирает и закрепляет следующую свободную карту.
  // Уникальный индекс не позволяет выдать одну карту двум участникам.
  let assigned = null;
  for (let attempt = 0; attempt < 4 && !assigned; attempt++) {
    try {
      assigned = await env.DB.prepare(`
        INSERT INTO draws (room_code, category, card_id, player_id, is_active, is_completed, created_at)
        SELECT ?, ?, d.card_id, ?, 0, 0, ?
        FROM room_decks d
        WHERE d.room_code = ? AND d.category = ?
          AND NOT (d.category = 'epoch' AND d.card_id IN (8, 11))
          AND NOT EXISTS (
            SELECT 1 FROM draws x
            WHERE x.room_code = d.room_code
              AND x.category = d.category
              AND x.card_id = d.card_id
          )
        ORDER BY d.position
        LIMIT 1
        RETURNING id, card_id
      `).bind(code, category, player.id, Date.now(), code, category).first();
    } catch (e) {
      // При одновременном запросе повторяем выбор после конфликта уникальности.
      if (attempt === 3) throw e;
    }
  }
  if (!assigned) return fail("В этой колоде больше нет невыданных карточек.", 409);
  const card = DECKS[category][assigned.card_id];
  return json({
    id: assigned.id,
    category,
    playerId: player.id,
    cardId: assigned.card_id,
    title: card[0],
    effect: card[1],
    active: false,
    completed: false
  }, 201);
}
async function getState(request, env, code) {
  const player = await playerAuth(request, env);
  if (!player || player.room_code !== code) return fail("Нужно заново войти в комнату.", 401);
  const room = await env.DB.prepare(
    "SELECT code, status, game_number, created_at FROM rooms WHERE code = ?"
  ).bind(code).first();
  if (!room) return fail("Комната не найдена.", 404);
  const players = await env.DB.prepare(
    "SELECT id, name FROM players WHERE room_code = ? ORDER BY joined_at"
  ).bind(code).all();
  const rows = await env.DB.prepare(
    "SELECT id, category, card_id, is_active, is_completed, created_at FROM draws WHERE room_code = ? AND player_id = ? ORDER BY id DESC"
  ).bind(code, player.id).all();
  const myCards = (rows.results || []).map(row => {
    const card = DECKS[row.category][row.card_id];
    return {
      id: row.id,
      category: row.category,
      playerId: player.id,
      title: card[0],
      effect: card[1],
      active: !!row.is_active,
      completed: !!row.is_completed,
      createdAt: row.created_at
    };
  });
  // Обычные карты видны всем участникам; VIP-карты остаются только у владельца.
  const sharedRows = await env.DB.prepare(
    "SELECT d.id, d.category, d.card_id, d.player_id, p.name AS player_name, d.is_active, d.is_completed, d.created_at FROM draws d JOIN players p ON p.id = d.player_id WHERE d.room_code = ? AND d.category != 'vip' ORDER BY d.id DESC"
  ).bind(code).all();
  const sharedCards = (sharedRows.results || []).map(row => {
    const card = DECKS[row.category][row.card_id];
    return {
      id: row.id,
      category: row.category,
      title: card[0],
      effect: card[1],
      playerId: row.player_id,
      playerName: row.player_name,
      active: !!row.is_active,
      completed: !!row.is_completed,
      createdAt: row.created_at
    };
  });
  return json({
    room: { code: room.code, status: room.status, gameNumber: room.game_number },
    players: players.results || [],
    myCards,
    sharedCards
  });
}

const EVENT_TITLES = new Set(["ЧЁРНЫЙ РЫНОК","Тайное голосование","Тайный союз","Банковская тайна","Экономический рейтинг","Колесо экономики","Тайный рейтинг"]);
const SANCTION_EVENT_TITLES = new Set(["Опасный выбор","Аукцион наоборот","Плохой договор"]);
// Все названия предприятий для аукциона хранятся в верхнем регистре.
const AUCTION_ENTERPRISES = [
  "ТВ КАНАЛ «ПОД ЗВЕЗДАМИ КРЕМЛЯ»",
  "МАЙНИНГ ФЕРМА",
  "ЗА РОССИЮ FM",
  "КОСМОДРОМ",
  "ЕВРАЗИЙСКИЙ КАРГО",
  "ЖЕЛЕЗНЫЙ ПОТОК",
  "АЭРОТРАНС",
  "ФИРМА ОДНОДНЕВКА",
  "НАЦ. РИТЕЙЛ",
  "АГРОПРОМ",
  "СИЛА СИБИРИ",
  "РОССТРОЙ",
  "ГАЗИМПЕРИЯ",
  "РОСДОБЫЧА",
  "АТОМЭНЕРГО",
  "НАЦ ХОЛДИНГ",
  "РОССБЕР",
  "СЕВЕРНЫЙ ПОТОК",
  "ЦБ РОССИИ",
  "РУССКИЙ КРИПТО-ОФФШОР",
  "МВД",
  "ФСБ",
  "МИНОБОРОНЫ",
  "АДМИНИСТРАЦИЯ ПРЕЗИДЕНТА",
  "СОВЕТ ФЕДЕРАЦИИ",
  "КРЫМСКИЙ МОСТ",
  "ГОСДУМА",
  "КРЕМЛЬ",
  "ОРЕШНИК"
];
async function ensureEventTables(db) {
  await db.prepare(`CREATE TABLE IF NOT EXISTS room_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    room_code TEXT NOT NULL REFERENCES rooms(code) ON DELETE CASCADE,
    draw_id INTEGER NOT NULL UNIQUE,
    event_type TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open',
    payload TEXT NOT NULL DEFAULT '{}',
    results TEXT,
    created_at INTEGER NOT NULL
  )`).run();
  await db.prepare(`CREATE TABLE IF NOT EXISTS room_event_entries (
    event_id INTEGER NOT NULL REFERENCES room_events(id) ON DELETE CASCADE,
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    payload TEXT NOT NULL,
    submitted_at INTEGER NOT NULL,
    PRIMARY KEY (event_id, player_id)
  )`).run();
}
function shuffledMystery() {
  const values = [100, 200, 300, -100, -200];
  return shuffle(values).map((amount, i) => ({ cell: i + 1, amount }));
}
async function startEvent(request, env, code, drawId) {
  const player = await playerAuth(request, env);
  if (!player || player.room_code !== code) return fail("Нужно заново войти в комнату.", 401);
  await ensureEventTables(env.DB);
  const draw = await env.DB.prepare("SELECT category, card_id, player_id FROM draws WHERE id = ? AND room_code = ?").bind(drawId, code).first();
  if (!draw || !["epoch","sanc"].includes(draw.category)) return fail("Карта события не найдена.", 404);
  const isSanction = draw.category === "sanc";
  const card = DECKS[draw.category]?.[draw.card_id];
  const allowed = isSanction ? SANCTION_EVENT_TITLES.has(card?.[0]) : EVENT_TITLES.has(card?.[0]);
  if (!card || !allowed) return fail("Для этой карты нет интерактивного события.", 400);
  if (isSanction && draw.player_id !== player.id) return fail("Запустить событие может только получатель этой санкции.", 403);
  const roomPlayers = (await env.DB.prepare("SELECT id, name FROM players WHERE room_code = ? ORDER BY joined_at").bind(code).all()).results || [];
  if (roomPlayers.length < 2) return fail("Для события нужны как минимум два участника.", 409);
  if (!isSanction && card[0] === "Банковская тайна" && roomPlayers.length > 5) return fail("В «Банковской тайне» пять ячеек — участвовать могут не более пяти игроков.", 409);
  const eventType = card[0] === "ЧЁРНЫЙ РЫНОК" ? "Закрытый аукцион" : card[0];
  let payload = card[0] === "Банковская тайна" ? { cells: shuffledMystery() } : {};
  if (eventType === "Закрытый аукцион") {
    if (!await hostAuth(request, env, code)) return fail("Закрытый аукцион запускает организатор.", 403);
    payload = { enterprise: shuffle(AUCTION_ENTERPRISES)[0], round: 1, eligible: roomPlayers.map(p=>p.id) };
  } else if (isSanction && eventType === "Аукцион наоборот") {
    const data = await body(request);
    const enterprise = String(data?.enterprise || "").trim();
    if (!enterprise) return fail("Введи название своего предприятия.");
    payload = { enterprise, ownerId:draw.player_id, ownerName:roomPlayers.find(p=>p.id===draw.player_id)?.name || "Владелец карты", round:1, eligible:roomPlayers.filter(p=>p.id!==draw.player_id).map(p=>p.id) };
  } else if (isSanction) {
    const hiddenChoices = eventType === "Опасный выбор"
      ? shuffle(["lose200","pay100","skipPurchase"])
      : eventType === "Плохой договор" ? shuffle(["bank300","pay200","lostIncome"]) : null;
    payload = { ownerId:draw.player_id, ownerName:roomPlayers.find(p=>p.id===draw.player_id)?.name || "Владелец карты", eligible:[draw.player_id], ...(hiddenChoices ? { hiddenChoices } : {}) };
  }
  payload = JSON.stringify(payload);
  await env.DB.prepare("INSERT OR IGNORE INTO room_events (room_code, draw_id, event_type, status, payload, created_at) VALUES (?, ?, ?, 'open', ?, ?)")
    .bind(code, drawId, eventType, payload, Date.now()).run();
  let event = await env.DB.prepare("SELECT id, event_type, status, payload FROM room_events WHERE draw_id = ? AND room_code = ?").bind(drawId, code).first();
  if (isSanction && event && event.status === "open" && ["Опасный выбор","Плохой договор"].includes(event.event_type)) {
    const savedPayload = JSON.parse(event.payload || "{}");
    if (!Array.isArray(savedPayload.hiddenChoices)) {
      savedPayload.hiddenChoices = event.event_type === "Опасный выбор"
        ? shuffle(["lose200","pay100","skipPurchase"])
        : shuffle(["bank300","pay200","lostIncome"]);
      await env.DB.prepare("UPDATE room_events SET payload = ? WHERE id = ?").bind(JSON.stringify(savedPayload), event.id).run();
    }
  }
  return json({ ok: true, eventId: event.id });
}
async function getEvent(request, env, code, drawId) {
  const player = await playerAuth(request, env);
  if (!player || player.room_code !== code) return fail("Нужно заново войти в комнату.", 401);
  await ensureEventTables(env.DB);
  const event = await env.DB.prepare("SELECT * FROM room_events WHERE draw_id = ? AND room_code = ?").bind(drawId, code).first();
  if (!event) return fail("Событие ещё не начато.", 404);
  const players = await env.DB.prepare("SELECT id, name FROM players WHERE room_code = ? ORDER BY joined_at").bind(code).all();
  const entries = await env.DB.prepare("SELECT player_id, payload FROM room_event_entries WHERE event_id = ?").bind(event.id).all();
  const mine = (entries.results || []).find(x => x.player_id === player.id);
  const revealed = event.status === "revealed";
  const results = revealed ? JSON.parse(event.results || "{}") : null;
  const payload = JSON.parse(event.payload || "{}");
  const eligibleIds = payload.eligible || (players.results||[]).map(p=>p.id);
  const activeEntries = (entries.results || []).filter(x=>eligibleIds.includes(x.player_id));
  const submittedNames = revealed ? (entries.results || []).map(x => ({ playerId:x.player_id, name:(players.results||[]).find(p=>p.id===x.player_id)?.name || "Игрок", value:JSON.parse(x.payload) })) : [];
  const takenCells = event.event_type === "Банковская тайна" && !revealed ? (entries.results || []).map(x=>JSON.parse(x.payload).cell) : [];
  return json({
    id:event.id, drawId:Number(drawId), type:event.event_type, status:event.status,
    players:players.results||[], submitted:activeEntries.length, total:eligibleIds.length,
    eligibleIds, enterprise:payload.enterprise||null, ownerId:payload.ownerId||null, ownerName:payload.ownerName||null, round:payload.round||1,
    mySubmission:mine ? JSON.parse(mine.payload) : null,
    takenCells, results, entries:revealed ? submittedNames : []
  });
}
async function submitEvent(request, env, code, drawId) {
  const player = await playerAuth(request, env);
  if (!player || player.room_code !== code) return fail("Нужно заново войти в комнату.", 401);
  await ensureEventTables(env.DB);
  const event = await env.DB.prepare("SELECT * FROM room_events WHERE draw_id = ? AND room_code = ?").bind(drawId, code).first();
  if (!event) return fail("Событие ещё не начато.", 404);
  if (event.status === "revealed") return fail("Результаты уже открыты.", 409);
  const data = await body(request);
  if (!data) return fail("Не удалось прочитать ответ.");
  const players = (await env.DB.prepare("SELECT id, name FROM players WHERE room_code = ? ORDER BY joined_at").bind(code).all()).results || [];
  const existing = await env.DB.prepare("SELECT player_id FROM room_event_entries WHERE event_id = ? AND player_id = ?").bind(event.id, player.id).first();
  if (existing) return fail("Ты уже отправил свой ответ.", 409);
  let value = {};
  const others = players.filter(p => p.id !== player.id);
  const eventPayload = JSON.parse(event.payload || "{}");
  const eligibleIds = eventPayload.eligible || players.map(p=>p.id);
  if (!eligibleIds.includes(player.id)) return fail("Этот раунд закрытого аукциона проводится только среди участников с одинаковой наибольшей ставкой.", 403);
  if (event.event_type === "Закрытый аукцион" || event.event_type === "Аукцион наоборот") {
    const bid = Number(data.bid);
    if (!Number.isFinite(bid) || bid < 1) return fail("Укажи ставку не меньше 1 ₽.");
    value = { bid: Math.floor(bid) };
  } else if (event.event_type === "Опасный выбор") {
    const slot = Number(data.slot);
    if (!Number.isInteger(slot) || slot < 1 || slot > 3 || !Array.isArray(eventPayload.hiddenChoices)) return fail("Выбери одну из трёх закрытых карт.");
    const choice = eventPayload.hiddenChoices[slot - 1];
    if (choice === "pay100" && !others.some(p=>p.id===data.targetId)) return fail("Для выбранного последствия укажи другого игрока.");
    value = { choice, targetId:data.targetId||null, slot };
  } else if (event.event_type === "Плохой договор") {
    const slot = Number(data.slot);
    if (!Number.isInteger(slot) || slot < 1 || slot > 3 || !Array.isArray(eventPayload.hiddenChoices)) return fail("Выбери один из трёх закрытых договоров.");
    const choice = eventPayload.hiddenChoices[slot - 1];
    if (choice === "pay200" && !others.some(p=>p.id===data.targetId)) return fail("Для выбранного договора укажи соперника для выплаты.");
    
    value = { choice, targetId:data.targetId||null, enterprise:String(data.enterprise||"").trim(), slot };
  } else if (event.event_type === "Тайное голосование" || event.event_type === "Тайный союз" || event.event_type === "Экономический рейтинг") {
    if (!others.some(p => p.id === data.targetId)) return fail("Выбери другого участника. За себя голосовать нельзя.");
    value = { targetId:data.targetId };
  } else if (event.event_type === "Банковская тайна") {
    const cell = Number(data.cell);
    if (!Number.isInteger(cell) || cell < 1 || cell > 5) return fail("Выбери конверт от 1 до 5.");
    value = { cell };
  } else if (event.event_type === "Колесо экономики") {
    value = { amount: [500,300,100,-100,-300,-500][crypto.getRandomValues(new Uint32Array(1))[0] % 6] };
  } else if (event.event_type === "Тайный рейтинг") {
    const order = Array.isArray(data.order) ? data.order : [];
    if (order.length !== others.length || new Set(order).size !== others.length || others.some(p => !order.includes(p.id))) return fail("Распредели всех остальных участников по местам.");
    value = { order };
  } else return fail("Неизвестный тип события.");
  if (event.event_type === "Банковская тайна") {
    const inserted = await env.DB.prepare(
      "INSERT INTO room_event_entries (event_id, player_id, payload, submitted_at) SELECT ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM room_event_entries WHERE event_id = ? AND json_extract(payload, '$.cell') = ?)"
    ).bind(event.id, player.id, JSON.stringify(value), Date.now(), event.id, value.cell).run();
    if (!inserted.meta.changes) return fail("Этот конверт уже выбрал другой участник. Выбери другой.", 409);
  } else {
    await env.DB.prepare("INSERT INTO room_event_entries (event_id, player_id, payload, submitted_at) VALUES (?, ?, ?, ?)")
      .bind(event.id, player.id, JSON.stringify(value), Date.now()).run();
  }
  const all = (await env.DB.prepare("SELECT player_id, payload FROM room_event_entries WHERE event_id = ?").bind(event.id).all()).results || [];
  const activeAll = all.filter(x=>eligibleIds.includes(x.player_id));
  if (activeAll.length === eligibleIds.length) {
    const parsed = activeAll.map(x => ({ playerId:x.player_id, name:players.find(p=>p.id===x.player_id)?.name || "Игрок", value:JSON.parse(x.payload) }));
    let results = {};
    if (event.event_type === "Закрытый аукцион" || event.event_type === "Аукцион наоборот") {
      const highest = Math.max(...parsed.map(x=>x.value.bid));
      const tied = parsed.filter(x=>x.value.bid===highest);
      if (tied.length > 1) {
        const nextPayload = { ...eventPayload, round:(eventPayload.round||1)+1, eligible:tied.map(x=>x.playerId) };
        await env.DB.prepare("DELETE FROM room_event_entries WHERE event_id = ?").bind(event.id).run();
        await env.DB.prepare("UPDATE room_events SET payload=?, status='open', results=NULL WHERE id=?").bind(JSON.stringify(nextPayload),event.id).run();
        return json({ ok:true, submitted:true, revealed:false, tie:true, nextRound:nextPayload.round });
      }
      results = event.event_type === "Аукцион наоборот"
        ? { enterprise:eventPayload.enterprise, ownerId:eventPayload.ownerId, ownerName:eventPayload.ownerName, winnerId:tied[0].playerId, winnerName:tied[0].name, bid:highest, round:eventPayload.round||1, payment:"Победитель передаёт владельцу предприятия сумму своей ставки. Передачу предприятия и оплату участники выполняют самостоятельно." }
        : { enterprise:eventPayload.enterprise, winnerId:tied[0].playerId, winnerName:tied[0].name, bid:highest, round:eventPayload.round||1, payment:"Вся выигравшая ставка перечисляется в банк." };
    } else if (event.event_type === "Опасный выбор") {
      const x=parsed[0], labels={lose200:"Потерять 200 ₽",pay100:"Отдать 100 ₽ игроку",skipPurchase:"Пропустить следующую возможность купить предприятие"};
      results={ownerId:x.playerId,ownerName:x.name,choice:x.value.choice,targetId:x.value.targetId,targetName:players.find(p=>p.id===x.value.targetId)?.name||null,description:labels[x.value.choice]};
    } else if (event.event_type === "Плохой договор") {
      const x=parsed[0], labels={bank300:"Заплатить 300 ₽ в банк",pay200:"Заплатить выбранному сопернику 200 ₽",lostIncome:"Выбери одно своё предприятие. Следующий доход от него полностью перечисли банку."};
      results={ownerId:x.playerId,ownerName:x.name,choice:x.value.choice,targetId:x.value.targetId,targetName:players.find(p=>p.id===x.value.targetId)?.name||null,enterprise:x.value.enterprise||null,description:labels[x.value.choice]};
    } else if (event.event_type === "Тайное голосование") {
      const counts = {}; parsed.forEach(x => counts[x.value.targetId] = (counts[x.value.targetId]||0)+1);
      const max = Math.max(...Object.values(counts));
      results = { winners:players.filter(p=>counts[p.id]===max).map(p=>p.id), reward:400, counts };
    } else if (event.event_type === "Тайный союз") {
      const choices = Object.fromEntries(parsed.map(x=>[x.playerId,x.value.targetId]));
      results = { pairs:parsed.filter(x=>x.playerId < x.value.targetId && choices[x.value.targetId]===x.playerId).map(x=>[x.playerId,x.value.targetId]), reward:250 };
    } else if (event.event_type === "Банковская тайна") {
      const cells = JSON.parse(event.payload).cells;
      results = { outcomes:parsed.map(x=>({playerId:x.playerId,cell:x.value.cell,amount:cells.find(c=>c.cell===x.value.cell)?.amount||0})) };
    } else if (event.event_type === "Экономический рейтинг") {
      results = { note:"Сверьте наличные всех участников за игровым столом. Прогнозы раскрыты; каждый верный прогноз приносит 400 ₽, каждый неверный стоит 100 ₽.", reward:400, penalty:100 };
    } else if (event.event_type === "Колесо экономики") {
      results = { outcomes:parsed.map(x=>({playerId:x.playerId,amount:x.value.amount})) };
    } else if (event.event_type === "Тайный рейтинг") {
      const scores = Object.fromEntries(players.map(p=>[p.id,0]));
      parsed.forEach(x=>{ if(x.value.order[0])scores[x.value.order[0]]+=2; if(x.value.order[1])scores[x.value.order[1]]+=1; });
      const vals=Object.values(scores), hi=Math.max(...vals), lo=Math.min(...vals);
      results = { scores, winners:players.filter(p=>scores[p.id]===hi).map(p=>p.id), losers:hi===lo?[]:players.filter(p=>scores[p.id]===lo).map(p=>p.id), reward:500, penalty:200 };
    }
    await env.DB.prepare("UPDATE room_events SET status='revealed', results=? WHERE id=?").bind(JSON.stringify(results),event.id).run();
  }
  return json({ ok:true, submitted:true, revealed:all.length===players.length });
}

async function selfTest(request, env, code) {
  if (!await hostAuth(request, env, code)) return fail("Только организатор может запустить проверку.", 403);
  let testCode = null;
  let stage = "создание временной комнаты";
  const checks = [];
  const check = (name, passed, details = "") => checks.push({ name, passed: !!passed, details });
  try {
    const created = await createRoom(env);
    const roomData = await created.json();
    if (!roomData.code || !roomData.hostToken) throw new Error(roomData.error || "Не удалось создать временную тестовую комнату.");
    testCode = roomData.code;

    stage = "добавление тестовых игроков";
    const join = async name => {
      const response = await joinRoom(new Request("https://local/api/join", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: testCode, name })
      }), env);
      const data = await response.json();
      if (!data.playerToken) throw new Error("Не удалось добавить тестового игрока " + name + ": " + (data.error || "неизвестная ошибка"));
      return data;
    };
    const p1 = await join("Тест Игрок 1");
    const p2 = await join("Тест Игрок 2");
    check("Создание комнаты и подключение двух игроков", true, "Временная комната создана.");

    stage = "запуск тестовой игры";
    const started = await startGame(new Request("https://local/api/" + testCode + "/start", {
      method: "POST", headers: { "X-Host-Token": roomData.hostToken }
    }), env, testCode);
    const startedData = await started.json();
    if (!startedData.ok) throw new Error(startedData.error || "Не удалось запустить тестовую игру.");
    check("Запуск игры", true, "Тестовая игра активна.");

    stage = "раздача карт";
    const draw = async (playerToken, category) => {
      const response = await drawCard(new Request("https://local/api/" + testCode + "/draw", {
        method: "POST",
        headers: { "Authorization": "Bearer " + playerToken, "Content-Type": "application/json" },
        body: JSON.stringify({ category })
      }), env, testCode);
      const data = await response.json();
      if (!data.id) throw new Error("Раздача " + category + ": " + (data.error || "ошибка"));
      return data;
    };
    const dealt = {};
    for (const category of ["priv", "sanc", "epoch", "vip"]) {
      const first = await draw(p1.playerToken, category);
      const second = await draw(p2.playerToken, category);
      dealt[category] = [first, second];
      check("Уникальность колоды " + category, first.cardId !== second.cardId, "Игрокам выданы разные карты.");
    }

    stage = "проверка видимости и приватности";
    const state1Response = await getState(new Request("https://local/api/" + testCode + "/state", {
      headers: { "Authorization": "Bearer " + p1.playerToken }
    }), env, testCode);
    const state2Response = await getState(new Request("https://local/api/" + testCode + "/state", {
      headers: { "Authorization": "Bearer " + p2.playerToken }
    }), env, testCode);
    const state1 = await state1Response.json();
    const state2 = await state2Response.json();
    if (!state1.myCards || !state2.myCards || !state1.sharedCards || !state2.sharedCards) {
      throw new Error("Сервер вернул неполное состояние игроков.");
    }
    const p1Vip = state1.myCards.filter(c => c.category === "vip");
    const p2Vip = state2.myCards.filter(c => c.category === "vip");
    const vipPrivate = p1Vip.length === 1 && p2Vip.length === 1 &&
      !state1.sharedCards.some(c => c.category === "vip") &&
      !state2.sharedCards.some(c => c.category === "vip") &&
      !state1.myCards.some(c => c.id === p2Vip[0].id) &&
      !state2.myCards.some(c => c.id === p1Vip[0].id);
    check("Приватность VIP", vipPrivate, "Каждый видит только свою VIP-карту.");

    const shared1 = state1.sharedCards.map(c => c.id).sort((a,b) => a-b).join(",");
    const shared2 = state2.sharedCards.map(c => c.id).sort((a,b) => a-b).join(",");
    const expectedShared = ["priv", "sanc", "epoch"].reduce((sum, category) => sum + dealt[category].length, 0);
    check("Общие карты видны обоим", shared1 === shared2 && state1.sharedCards.length === expectedShared,
      "Список обычных карт совпадает у обоих игроков.");

    stage = "проверка синхронизации статусов";
    const p1Priv = state1.myCards.find(c => c.category === "priv");
    if (!p1Priv) throw new Error("Не найдена тестовая карта привилегии игрока 1.");
    const statusResponse = await updateCard(new Request("https://local/api/" + testCode + "/cards/" + p1Priv.id + "/status", {
      method: "POST",
      headers: { "Authorization": "Bearer " + p1.playerToken, "Content-Type": "application/json" },
      body: JSON.stringify({ active: true })
    }), env, testCode, p1Priv.id);
    const statusData = await statusResponse.json();
    const state2AfterResponse = await getState(new Request("https://local/api/" + testCode + "/state", {
      headers: { "Authorization": "Bearer " + p2.playerToken }
    }), env, testCode);
    const state2After = await state2AfterResponse.json();
    const synced = statusData.ok && state2After.sharedCards.some(c => c.id === p1Priv.id && c.active === true);
    check("Синхронизация статуса", synced, "Изменение статуса Игрока 1 видно Игроку 2.");

    return json({
      ok: checks.every(c => c.passed),
      checks,
      note: "Временная тестовая комната удалена. Основная комната не изменялась."
    });
  } catch (error) {
    return json({
      ok: false,
      stage,
      checks,
      error: error && error.message ? error.message : "Ошибка проверки"
    }, 500);
  } finally {
    if (testCode) {
      try { await env.DB.prepare("DELETE FROM rooms WHERE code = ?").bind(testCode).run(); } catch {}
    }
  }
}

async function updateCard(request, env, code, id) {
  const player = await playerAuth(request, env);
  if (!player || player.room_code !== code) return fail("Нужно заново войти в комнату.", 401);
  const data = await body(request);
  if (!data || typeof data.active !== "boolean") return fail("Укажи active: true или false.");
  const result = await env.DB.prepare(
    "UPDATE draws SET is_active = ?, is_completed = ? WHERE id = ? AND room_code = ? AND player_id = ?"
  ).bind(data.active ? 1 : 0, data.active ? 0 : 1, id, code, player.id).run();
  if (!result.meta.changes) return fail("Карточка не найдена среди твоих карт.", 404);
  return json({ ok: true, active: data.active, completed: !data.active });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    const url = new URL(request.url);
    const parts = url.pathname.split("/").filter(Boolean);
    try {
      if (request.method === "POST" && url.pathname === "/api/rooms") return await createRoom(env);
      if (request.method === "POST" && url.pathname === "/api/join") return await joinRoom(request, env);
      if (parts[0] !== "api" || parts.length < 2) return fail("СИЛАПОЛИЯ API работает.", 404);
      const code = String(parts[1] || "").toUpperCase();
      if (request.method === "POST" && parts[2] === "recover-player") return await recoverPlayer(request, env, code);
      if (request.method === "POST" && parts[2] === "self-test") return await selfTest(request, env, code);
      if (request.method === "POST" && parts[2] === "start") return await startGame(request, env, code);
      if (request.method === "POST" && parts[2] === "end") return await endGame(request, env, code);

      if (parts[2] === "events" && parts[3] && parts[4] === "start" && request.method === "POST") return await startEvent(request, env, code, Number(parts[3]));
      if (parts[2] === "events" && parts[3] && parts[4] === "state" && request.method === "GET") return await getEvent(request, env, code, Number(parts[3]));
      if (parts[2] === "events" && parts[3] && parts[4] === "submit" && request.method === "POST") return await submitEvent(request, env, code, Number(parts[3]));
      if (request.method === "GET" && parts[2] === "state") return await getState(request, env, code);
      if (request.method === "POST" && parts[2] === "draw") return await drawCard(request, env, code);
      if (request.method === "POST" && parts[2] === "cards" && parts[3] && parts[4] === "status") {
        return await updateCard(request, env, code, Number(parts[3]));
      }
      return fail("Маршрут не найден.", 404);
    } catch (error) {
      return fail("Ошибка сервера. Попробуй ещё раз.", 500);
    }
  }
};
