# Техникалық құжаттама

## Артефакттардың технологиялық негізі

### Веб-технологиялар стегі

#### Frontend негізі
```markdown
HTML5
├─ Семантикалық тегтер
├─ Canvas элементі (графика үшін)
├─ SVG (векторлық графика)
└─ Form элементтері (пайдаланушы енгізімі)

CSS3
├─ Flexbox және Grid (макеттер)
├─ Animations және Transitions
├─ Custom properties (CSS айнымалылары)
└─ Responsive design (медиа-сұраулар)

JavaScript (ES6+)
├─ Қазіргі синтаксис (arrow functions, destructuring)
├─ Модульдер (import/export)
├─ Async/await (асинхронды операциялар)
└─ DOM манипуляциясы
```

#### React framework
```markdown
Себептері:
✓ Компоненттік архитектура
✓ Реактивтілік (автоматты UI жаңарту)
✓ Виртуалды DOM (өнімділік)
✓ Үлкен экожүйе

Негізгі ұғымдар:
├─ Components (функционалдық және класстық)
├─ Props (компоненттерге деректер беру)
├─ State (ішкі күй)
├─ Hooks (useState, useEffect, т.б.)
└─ Event handling (оқиғаларды өңдеу)

Типтік құрылым:
```javascript
import React, { useState } from 'react';

function PhysicsSimulation() {
  const [velocity, setVelocity] = useState(0);
  const [time, setTime] = useState(0);

  // Есептеулер
  const distance = velocity * time;

  return (
    <div>
      <input
        type="number"
        value={velocity}
        onChange={(e) => setVelocity(e.target.value)}
      />
      {/* Басқа элементтер */}
    </div>
  );
}
```
```

### Графика және визуализация

#### Canvas API
```markdown
Қолданылуы:
- Анимациялар
- Симуляциялар
- Дина��икалық графика

Негізгі әдістер:
```javascript
// Canvas контексін алу
const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Фигураларды салу
ctx.fillRect(x, y, width, height);  // Тіктөртбұрыш
ctx.arc(x, y, radius, 0, 2*Math.PI); // Шеңбер
ctx.moveTo(x1, y1);                  // Сызық бастау
ctx.lineTo(x2, y2);                  // Сызық жалғасы
ctx.stroke();                        // Сызу

// Мәтін
ctx.fillText("text", x, y);

// Түрлендіру
ctx.translate(dx, dy);  // Жылжыту
ctx.rotate(angle);      // Айналдыру
ctx.scale(sx, sy);      // Масштабтау
```

Мысал - қозғалыс анимациясы:
```javascript
let x = 0;
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillRect(x, 100, 50, 50);
  x += 2;
  requestAnimationFrame(animate);
}
animate();
```
```

#### SVG (Scalable Vector Graphics)
```markdown
Қолданылуы:
- Графиктер
- Схемалар
- Диаграммалар
- Статикалық визуализация

Артықшылықтары:
✓ Масштабталатын (сапа жоғалмайды)
✓ CSS пен стильдеуге болады
✓ DOM бөлігі (оқиғаларды тыңдауға болады)

Мысал:
```xml
<svg width="400" height="300">
  <!-- Координаталық өстер -->
  <line x1="50" y1="250" x2="350" y2="250" stroke="black" />
  <line x1="50" y1="250" x2="50" y2="50" stroke="black" />

  <!-- График -->
  <polyline points="50,250 100,200 150,150 200,100 250,80"
            fill="none" stroke="blue" stroke-width="2" />

  <!-- Нүктелер -->
  <circle cx="100" cy="200" r="4" fill="red" />
  <circle cx="150" cy="150" r="4" fill="red" />
</svg>
```
```

### Математикалық есептеулер

#### Негізгі JavaScript математикасы
```javascript
// Math объектісі
Math.PI              // π
Math.E               // e
Math.sqrt(x)         // Квадрат түбір
Math.pow(x, y)       // x^y (немесе x**y)
Math.sin(x)          // Синус (радианда)
Math.cos(x)          // Косинус
Math.tan(x)          // Тангенс
Math.abs(x)          // Абсолютті мән
Math.round(x)        // Дөңгелектеу
Math.floor(x)        // Кіші жаққа дөңгелектеу
Math.ceil(x)         // Үлкен жаққа дөңгелектеу

// Физикалық есептеулер мысалы
function calculateVelocity(v0, a, t) {
  return v0 + a * t;
}

function calculateDistance(v0, a, t) {
  return v0 * t + 0.5 * a * t**2;
}

// Векторлық операциялар
function vectorAdd(v1, v2) {
  return {
    x: v1.x + v2.x,
    y: v1.y + v2.y
  };
}

function vectorMagnitude(v) {
  return Math.sqrt(v.x**2 + v.y**2);
}
```

#### Сандық әдістер
```javascript
// Рунге-Кутта әдісі (дифференциалдық теңдеулер)
function rungeKutta4(f, y0, t0, t1, steps) {
  const h = (t1 - t0) / steps;
  let y = y0;
  let t = t0;

  for (let i = 0; i < steps; i++) {
    const k1 = f(t, y);
    const k2 = f(t + h/2, y + h*k1/2);
    const k3 = f(t + h/2, y + h*k2/2);
    const k4 = f(t + h, y + h*k3);

    y += h * (k1 + 2*k2 + 2*k3 + k4) / 6;
    t += h;
  }

  return y;
}

// Интерполяция
function linearInterpolation(x, x0, y0, x1, y1) {
  return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
}
```

## Қолданылатын бағдарламалық кітапханалар

### Ұсынылатын кітапханалар

#### 1. Chart.js - Графиктер салу
```markdown
Мақсаты: Сызықтық, бағаналық, дөңгелек графиктер

Орнату:
```html
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
```

Мысал:
```javascript
const ctx = document.getElementById('myChart');
new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['0', '1', '2', '3', '4'],
    datasets: [{
      label: 'Жылдамдық (м/с)',
      data: [0, 2, 4, 6, 8],
      borderColor: 'rgb(75, 192, 192)',
    }]
  }
});
```

Артықшылықтары:
✓ Қарапайым қолдану
✓ Интерактивті графиктер
✓ Responsive дизайн
```

#### 2. Plotly.js - Ғылыми визуализация
```markdown
Мақсаты: Күрделі графиктер, 3D визуализация

Орнату:
```html
<script src="https://cdn.plot.ly/plotly-latest.min.js"></script>
```

Мысал:
```javascript
const trace = {
  x: [0, 1, 2, 3, 4],
  y: [0, 1, 4, 9, 16],
  type: 'scatter',
  mode: 'lines+markers'
};

Plotly.newPlot('myDiv', [trace]);
```

Артықшылықтары:
✓ Күрделі графиктер
✓ Интерактивтілік (zoom, pan)
✓ 3D графиктер
```

#### 3. Math.js - Математикалық операциялар
```markdown
Мақсаты: Күрделі математикалық есептеулер

Орнату:
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/mathjs/11.11.0/math.js"></script>
```

Мысал:
```javascript
// Матрицалармен жұмыс
const matrix = math.matrix([[1, 2], [3, 4]]);
const det = math.det(matrix);

// Теңдеулер шешу
const solution = math.solve([[2, 1], [1, -1]], [3, 0]);

// Символдық есептеулер
const expr = math.parse('x^2 + 2*x + 1');
const derivative = math.derivative(expr, 'x');
```

Артықшылықтары:
✓ Кең математикалық функционал
✓ Бірліктермен жұмыс
✓ Күрделі сандар
```

#### 4. Anime.js - Анимациялар
```markdown
Мақсаты: Тегіс анимациялар жасау

Орнату:
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js"></script>
```

Мысал:
```javascript
anime({
  targets: '.ball',
  translateX: 250,
  translateY: [
    { value: -100, duration: 500, easing: 'easeOutQuad' },
    { value: 0, duration: 500, easing: 'easeInQuad' }
  ],
  loop: true
});
```

Артықшылықтары:
✓ Қарапайым API
✓ Физикалық анимациялар
✓ Timeline бақылауы
```

### Кітапханаларсыз шешімдер

#### Canvas негізінде өз кітапханаңыз
```javascript
// Қарапайым физикалық қозғалтқыш
class PhysicsEngine {
  constructor() {
    this.objects = [];
    this.gravity = 9.8;
  }

  addObject(obj) {
    this.objects.push(obj);
  }

  update(dt) {
    this.objects.forEach(obj => {
      // Күштерді қолдану
      obj.velocity.y += this.gravity * dt;

      // Позицияны жаңарту
      obj.position.x += obj.velocity.x * dt;
      obj.position.y += obj.velocity.y * dt;

      // Соқтығысуларды тексеру
      this.checkCollisions(obj);
    });
  }

  checkCollisions(obj) {
    // Едәнмен соқтығысу
    if (obj.position.y >= canvas.height - obj.radius) {
      obj.position.y = canvas.height - obj.radius;
      obj.velocity.y *= -0.8; // Серпімділік
    }
  }
}
```

## Функционалдық мүмкіндіктер және шектеулер

### Мүмкіндіктер

#### 1. Нақты уақыттағы интерактивтілік
```markdown
✓ Слайдерлермен параметрлерді өзгерту
✓ Нақты уақыттағы есептеулер
✓ Динамикалық визуализация
✓ Анимациялар бақылауы (ойнату/пауза/қайталау)

Мысал:
- Маятник симуляциясы параметрлерді өзгерте отырып
- Графиктің нақты уақытта жаңаруы
- Векторлардың динамикалық көрсетілуі
```

#### 2. Деректерді өңдеу
```markdown
✓ Кестелік деректер
✓ График салу
✓ Статистикалық талдау
✓ Экспорт (CSV, JSON)

Мысал:
- Виртуалды зертханада өлшеулер жинау
- Автоматты график салу
- Қателікті есептеу
```

#### 3. Пайдаланушы енгізімі
```markdown
✓ Форма өрістері
✓ Слайдерлер
✓ Батырмалар
✓ Түстер таңдау
✓ Файл жүктеу (шектеулі)

Бірліктер тексеруі:
```javascript
function validateInput(value, min, max, unit) {
  const num = parseFloat(value);
  if (isNaN(num)) {
    return { valid: false, error: 'Сан енгізіңіз' };
  }
  if (num < min || num > max) {
    return {
      valid: false,
      error: `Мән ${min}-${max} ${unit} аралығында болуы керек`
    };
  }
  return { valid: true, value: num };
}
```
```

#### 4. Локальді сақтау
```markdown
✓ localStorage (шолғыш жабылғанда сақталады)
✓ sessionStorage (сессия ішінде)
✓ Прогресті сақтау
✓ Параметрлер конфигурациясы

Мысал:
```javascript
// Прогресті сақтау
function saveProgress(lessonId, score) {
  const progress = JSON.parse(localStorage.getItem('progress')) || {};
  progress[lessonId] = { score, date: new Date() };
  localStorage.setItem('progress', JSON.stringify(progress));
}

// Жүктеу
function loadProgress(lessonId) {
  const progress = JSON.parse(localStorage.getItem('progress')) || {};
  return progress[lessonId];
}
```
```

### Шектеулер

#### 1. Сыртқы ресурстарға қолжетімсіздік
```markdown
✗ API сұраныстары
✗ Сыртқы деректер базалары
✗ Нақты уақыттағы серверлік өзара әрекет
✗ Аутентификация

Айналу жолы:
- Барлық деректерді артефакт ішіне қосу
- Статикалық деректер жиынтығын қолдану
- localStorage пайдаланушы деректері үшін
```

#### 2. Мультимедиа шектеулері
```markdown
✗ Дыбыс жоқ (аудио файлдар)
✗ Бейне жоқ
✗ Күрделі 3D (WebGL шектеулі)

Альтернативалар:
- Дыбыс орнына визуалды эффектілер
- Бейне орнына анимациялар
- 3D орнына изометриялық 2D
```

#### 3. Өнімділік шектеулері
```markdown
⚠ Өте күрделі есептеулер баяулауы мүмкін
⚠ Үлкен деректер жиынтығы проблема тудыруы мүмкін
⚠ Көп бір уақытта анимациялар

Шешімдер:
- Оңтайландыру (тек қажет кезде есептеу)
- Дебаунсинг және тротлинг
- Web Workers (ауыр есептеулер үшін)
```

#### 4. Кросс-платформалық мәселелер
```markdown
⚠ Әртүрлі шолғыштарда әртүрлі жұмыс істеуі мүмкін
⚠ Мобильді құрылғыларда өнімділік төмен
⚠ Сенсорлық экрандарда басқару басқаша

Ұсыныстар:
- Заманауи шолғыштарды қолдау (Chrome, Firefox, Safari соңғы нұсқалары)
- Responsive дизайн
- Touch оқиғаларын өңдеу
```

## Енгізудің техникалық қолдауы

### Артефактты енгізу процесі

#### 1. Артефакт экспорты
```markdown
Claude.ai-дан экспорт:
1. Артефактты ашу
2. "..." менюін басу
3. "Export as HTML" таңдау
4. Файлды сақтау

Файл құрылымы:
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Артефакт атауы</title>
  <style>
    /* CSS стильдері */
  </style>
</head>
<body>
  <div id="root"></div>
  <script>
    /* JavaScript коды */
  </script>
</body>
</html>
```
```

#### 2. LMS-ке интеграция
```markdown
Google Classroom:
1. Тапсырма жасау
2. HTML файлын тіркеу
3. Оқушылар жүктеп, шолғышта ашады

Moodle:
1. "Ресурс қосу" → "Файл"
2. HTML файлын жүктеу
3. "Жаңа терезеде ашу" опциясын қосу

Canvas LMS:
1. "Беттер" → "Жаңа бет"
2. HTML редакторына код көшіру
3. Жариялау

Өз сайтыңыз:
1. Сервердің public папкасына файлды жүктеу
2. Сілтемені оқушыларға жіберу
```

#### 3. Бұлтты платформалар
```markdown
GitHub Pages (тегін хостинг):
1. GitHub репозиторийін жасау
2. HTML файлдарын жүктеу
3. Settings → Pages → Enable
4. URL: username.github.io/repo-name

Google Sites:
1. Жаңа сайт жасау
2. "Енгізу" → "Embed code"
3. HTML кодын енгізу

Netlify Drop (тегін):
1. netlify.com/drop ашу
2. HTML файлын drag & drop
3. Лезде URL алу
```

### Техникалық қолдау

#### Жиі кездесетін мәселелер

**Мәселе 1: Артефакт жүктелмейді**
```markdown
Себептері:
- JavaScript өшірілген
- Шолғыш ескірген
- Файл зақымдалған

Шешім:
1. JavaScript қосылғанын тексеру
2. Шолғышты жаңарту (Chrome 90+, Firefox 88+)
3. Файлды қайта экспорттау
```

**Мәселе 2: Графика көрсетілмейді**
```markdown
Себептері:
- Canvas қолдау жоқ
- CSS жүктелмеді
- Өлшемдер мәселелері

Шешім:
1. Заманауи шолғышты қолдану
2. Кэшті тазалау
3. Терезе өлшемін өзгерту (resize)
```

**Мәселе 3: Баяу жұмыс істейді**
```markdown
Себептері:
- Көп анимациялар
- Үлкен деректер
- Ескі құрылғы

Шешім:
1. Анимацияны тоқтату
2. Деректерді азайту
3. Қарапайым режимді қосу (егер бар болса)
```

#### Диагностика құралдары
```markdown
Шолғыш консолі (F12):
- Console: Қателерді көру
- Network: Жүктелу мәселелері
- Performance: Өнімділікті талдау

Тестілеу чек-листі:
☐ Әртүрлі шолғыштарда (Chrome, Firefox, Safari)
☐ Әртүрлі құрылғыларда (Desktop, Tablet, Phone)
☐ Әртүрлі экран өлшемдерінде
☐ JavaScript консолінде қателер жоқ
☐ Барлық функционал жұмыс істейді
☐ Өнімділік қанағаттанарлық
```

### Қауіпсіздік

#### Жалпы ұсыныстар
```markdown
✓ Сыртқы кодты тексеріңіз
✓ Пайдаланушы енгізімін санациялаңыз
✓ localStorage-ке сезімтал деректерді сақтамаңыз
✓ HTTPS қолданыңыз (өндірісте)

Қауіпсіз код мысалы:
```javascript
// Пайдаланушы енгізімін санациялау
function sanitizeInput(input) {
  return String(input)
    .replace(/[<>]/g, '') // HTML тегтерін жою
    .trim()
    .slice(0, 100); // Максималды ұзындық
}

// XSS қорғанысы
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
```
```

### Құжаттама оқушыларға

#### Пайдаланушы нұсқаулығы шаблоны
```markdown
# [Артефакт атауы] - Пайдаланушы нұсқаулығы

## Не үшін қажет?
[Артефакттың мақсаты]

## Қалай ашу керек?
1. Файлды жүктеп алыңыз
2. Шолғышта ашыңыз (Chrome, Firefox, Safari)
3. JavaScript қосылғанын тексеріңіз

## Қалай пайдалану керек?

### Қадам 1: [Бірінші әрекет]
[Скриншотпен сипаттама]

### Қадам 2: [Екінші әрекет]
[Скриншотпен сипаттама]

## Жиі қойылатын сұрақтар

**С: Жүктелмейді, не істеу керек?**
Ж: JavaScript қосылғанын тексеріңіз, шолғышты жаңартыңыз

**С: Баяу жұмыс істейді**
Ж: Басқа қосымшаларды жабыңыз, құрылғыны қайта іске қосыңыз

## Көмек керек болса
[Байланыс ақпараты]
```

---

**Келесі бөлім:** [Пәндік кітапхана](../06-library/index.md)
