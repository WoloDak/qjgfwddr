// Общее изображение для всех карточек без индивидуальной картинки
const DEFAULT_IMAGE = "3F3F3F3F3F3F3F3F3F3F3F3F3F3F3F3F3F%3F.webp";

// База данных аномалий
const anomalies = [
    {
        id: "O-03-03",
        name: "Один грех и сотни благих деяний",
        image: "3F3F3F3F3F3F3F3F3F3F3F3F3F3F3F3F3F%3F.webp",
        danger: "ZAYIN",
        damage: "WHITE",
        desc: "Парящий череп в терновом венце, прикованный к кресту. Самая безопасная аномалия в корпорации, идеально подходит для обучения сотрудников.",
        work: "Отлично подходит для прокачки психики (Благоразумие). Работа на 'Привязанность' и 'Подавление' наиболее эффективна."
    },
    {
        id: "T-01-68",
        name: "Похороны Мёртвых Бабочек",
        image: "Funeral_of_the_Dead_Butterflies.webp",
        danger: "HE",
        damage: "WHITE",
        desc: "Человекоподобная Аномалия с пятью руками. За спиной он держит чёрный гроб, и, судя по всему, в нём находятся бабочки. Верит в то, что единственное спасение для агентов - это стать бабочками.",
        work: "Рекомендуется отправлять сотрудников с высоким уровнем Справедливости. Хорошо отзывается на Проницательность."
    },
    {
        id: "O-01-45",
        name: "Чумной Доктор",
        image: "PlagueDocPortrait.webp",
        danger: "ZAYIN",
        damage: "WHITE",
        desc: "Аномалия в виде гуманоида в маске чумного доктора. Благословляет сотрудников, но после 12-го благословения преображается...",
        work: "Будьте осторожны с частыми отправками сотрудников. Ведите строгий учет количества благословений (не более 11!)."
    },
    {
        id: "O-06-20",
        name: "Здесь ничего нет",
        image: "Untitledf.webp",
        danger: "ALEPH",
        damage: "RED",
        desc: "Это аномалия, состоящая из множества останков и кусков тел. Из прорех в теле капает чёрная жидкость. Может имитировать человеческую речь.",
        work: "Требуются агенты исключительно V уровня с максимальным Инстинктом и Мужеством. Ошибка может привести к мгновенной смерти."
    },
    {
        id: "T-01-54",
        name: "Покинутый Убийца",
        image: "images (15).jpg",
        danger: "TETH",
        damage: "RED",
        desc: "Аномалия, выглядящая как лысый человек с серой, как после удушения, кожей и сломанной шеей. Носит смирительную рубашку.",
        work: "Хорошо подходит для тренировки Мужества (работа 'Инстинкт'). Избегайте подавления при плохом настроении."
    },
    {
        id: "O-01-04",
        name: "Королева Ненависти",
        image: "The_Queen_of_Hatred.webp",
        danger: "WAW",
        damage: "BLACK",
        desc: "Бледнокожая девушка с длинными светло-голубыми волосами и крылышками. Очень нестабильна в зависимости от общей ситуации в комплексе.",
        work: "Внимательно следите за счетчиком клипота. Требует регулярного выполнения успешных работ на 'Привязанность'."
    },
    {
        id: "О-03-89",
        name: "ЗАЦЕНЗУРЕНО",
        image: "images (18).jpg",
        danger: "ALEPH",
        damage: "BLACK",
        desc: "Аномалия настолько отвратительна, что пришлось применить фильтр восприятия для Управляющего и навесить на данный объект цензуру.",
        work: "Наносит колоссальный урон рассудку при входе. Допускаются только сотрудники с V уровнем Благоразумия."
    },
    {
        id: "F-01-57",
        name: "Наёмница в Красной Шапочке",
        image: "images (22).jpg",
        danger: "WAW",
        damage: "RED",
        desc: "Одноглазая девушка в темной походной одежде и красном плаще. Желает оторвать голову Большому и Злому Волку.",
        work: "Не отправляйте её на работу, если сбежал Волк (F-02-58). Отдавайте приоритет запросам на уничтожение других объектов."
    },
    {
        id: "F-02-58",
        name: "Большой и, возможно, Злой Волк",
        danger: "WAW",
        damage: "RED",
        desc: "Аномалия-животное в форме крупного человекоподобного волка. Является давним врагом для Наёмницы.",
        work: "Избегайте плохих результатов работы. Увеличивайте уровень Мужества сотрудников перед отправкой."
    },
    {
        id: "F-01-69",
        name: "Вольный Стрелок",
        image: "Der_Freisch%3Ftz.webp",
        danger: "HE",
        damage: "BLACK",
        desc: "Гуманоидная Аномалия в длинном плаще, атакующая из мушкета. С ним можно заключить взаимовыгодный контракт.",
        work: "Используйте его способность запроса обстрела с умом. Обычная работа эффективна на 'Проницательность'."
    },
    {
        id: "T-02-43",
        name: "Паучья Матка",
        danger: "TETH",
        damage: "RED",
        desc: "Огромный паук с многочисленными красными глазами, свешивающийся с потолка камеры содержания.",
        work: "Категорически запрещено отправлять сотрудников с уровнем Благоразумия I. Работа на 'Инстинкт' в приоритете."
    },
    {
        id: "T-01-31",
        name: "Безмолвный Оркестр",
        danger: "ALEPH",
        damage: "WHITE",
        desc: "Группа белых фигур. Дирижёр в виде манекена во фраке. Устраивает разрушительный концерт при побеге.",
        work: "Требует идеального баланса. Лучше всего подходит работа 'Проницательность'. Ошибки приводят к краже энергии."
    },
    {
        id: "O-01-64",
        name: "Король жадности",
        danger: "WAW",
        damage: "RED",
        desc: "Существо в виде девушки с длинными белыми волосами, заточенной внутри золотого яйца. Очень прожорливая.",
        work: "Хорошо реагирует на работу 'Проницательность'. Не допускайте накопления плохих результатов."
    },
    {
        id: "D-03-109",
        name: "Тающая любовь",
        danger: "ALEPH",
        damage: "BLACK",
        desc: "Гуманоид-слизень багрово-розового цвета. Заражает сотрудников при прямом контакте.",
        work: "После работы сотрудник должен находиться в изоляции. Работа 'Привязанность' эффективна, но опасна распространением инфекции."
    },
    {
        id: "D-02-107",
        name: "Пиподэ",
        danger: "TETH",
        damage: "RED",
        desc: "Существо, выглядящее как белая собака. Самое коварное существо, так что не спускайте с него глаз...",
        work: "Требует постоянного контроля. Не оставляйте камеру без присмотра, отдавайте предпочтение работе 'Инстинкт'."
    },
    {
        id: "О-05-30",
        name: "Поющая машина",
        danger: "HE",
        damage: "WHITE",
        desc: "Машина, похожая на мясорубку прямоугольной формы. Воспроизводит музыку на основе биоматериалов.",
        work: "Запрещено отправлять сотрудников с высоким Мужеством или низким Благоразумием, иначе они прыгнут внутрь."
    }
];

const grid = document.getElementById('anomalyGrid');
const overlay = document.getElementById('modalOverlay');
const closeBtn = document.getElementById('closeModal');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');

// Элементы попапа
const mId = document.getElementById('modalId');
const mName = document.getElementById('modalName');
const mImage = document.getElementById('modalImage');
const mDanger = document.getElementById('modalDanger');
const mDamage = document.getElementById('modalDamage');
const mDesc = document.getElementById('modalDesc');
const mWork = document.getElementById('modalWork');

// Состояние фильтров
let currentFilter = 'ALL';
let searchQuery = '';

// Получаем корректный путь к картинке (если своей нет — берем DEFAULT_IMAGE)
function getAnomalyImage(data) {
    const fileName = data.image || DEFAULT_IMAGE;
    return encodeURIComponent(fileName);
}

// Функция фильтрации и отрисовки карточек
function updateGrid() {
    grid.innerHTML = '';

    const filteredAnomalies = anomalies.filter(data => {
        const matchesFilter = (currentFilter === 'ALL' || data.danger === currentFilter);
        
        const lowerQuery = searchQuery.toLowerCase();
        const matchesSearch = data.name.toLowerCase().includes(lowerQuery) || 
                              data.id.toLowerCase().includes(lowerQuery);

        return matchesFilter && matchesSearch;
    });

    if (filteredAnomalies.length === 0) {
        grid.innerHTML = '<div class="no-results">Аномалии с такими параметрами не найдены в базе данных.</div>';
        return;
    }

    filteredAnomalies.forEach(data => {
        const card = document.createElement('div');
        card.className = 'anomaly-card';
        const imgSrc = getAnomalyImage(data);

        card.innerHTML = `
            <div>
                <div class="card-header">
                    <span class="anomaly-id">${data.id}</span>
                    <span class="danger-badge ${data.danger}">${data.danger}</span>
                </div>
                <img class="card-image" src="${imgSrc}" alt="${data.name}">
                <div class="anomaly-title">${data.name}</div>
            </div>
            <div>
                <span class="damage-badge dmg-${data.damage}">Урон: ${data.damage}</span>
            </div>
        `;
        
        card.addEventListener('click', () => showDetails(data));
        grid.appendChild(card);
    });
}

// Показ информации в модалке
function showDetails(data) {
    mId.textContent = data.id;
    mName.textContent = data.name;
    mImage.src = getAnomalyImage(data);
    mImage.alt = data.name;
    mDesc.textContent = data.desc;
    mWork.textContent = data.work;
    
    mDanger.textContent = data.danger;
    mDanger.className = `danger-badge ${data.danger}`;
    
    mDamage.textContent = `Урон: ${data.damage}`;
    mDamage.className = `damage-badge dmg-${data.damage}`;

    overlay.classList.add('active');
}

// Слушатель ввода для поисковой строки
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    updateGrid();
});

// Слушатели клика для кнопок классов риска
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        currentFilter = btn.getAttribute('data-class');
        updateGrid();
    });
});

// Закрытие окна
closeBtn.addEventListener('click', () => overlay.classList.remove('active'));
overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('active');
});

// Первичный запуск
updateGrid();
