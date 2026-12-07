```javascript
const cubesData = [];
const positions = [
  { col: 1, row: 1, posClass: 'cube-pos-1' },
  { col: 2, row: 1, posClass: 'cube-pos-2' },
  { col: 3, row: 1, posClass: 'cube-pos-3' },
  { col: 3, row: 2, posClass: 'cube-pos-4' },
  { col: 3, row: 3, posClass: 'cube-pos-5' },
  { col: 2, row: 3, posClass: 'cube-pos-6' },
  { col: 1, row: 3, posClass: 'cube-pos-7' },
  { col: 1, row: 2, posClass: 'cube-pos-8' }
];

for (let i = 0; i < 8; i++) {
  const num = i + 1;
  const formattedNum = num < 10 ? '0' + num : '' + num;
  const stacksList = [];

  for (let s = 1; s <= 10; s++) {
    const stackNum = s < 10 ? '0' + s : '' + s;
    stacksList.push({
      label: 'Архив ' + formattedNum + ' / Стопка ' + stackNum,
      sheets: [
        {
          title: 'Раздел ' + formattedNum + ' · Лист 01',
          text: 'Основные материалы и описание первой части из стопки ' + stackNum + '.'
        },
        {
          title: 'Раздел ' + formattedNum + ' · Лист 02',
          text: 'Центральный лист с подробной информацией и деталями.'
        },
        {
          title: 'Раздел ' + formattedNum + ' · Лист 03',
          text: 'Заключительный лист с выводами и дополнительными заметками.'
        }
      ]
    });
  }

  cubesData.push({
    title: 'Архивный блок ' + formattedNum,
    gridPos: positions[i],
    stacks: stacksList
  });
}

const gridStage = document.getElementById('gridStage');
const centerSlot = document.getElementById('centerSlot');
const boxStage = document.getElementById('boxStage');
const heroCube = document.getElementById('heroCube');
const boxInterior = document.getElementById('boxInterior');
const sheetsStage = document.getElementById('sheetsStage');
const btnToCubes = document.getElementById('btnToCubes');
const btnToStacks = document.getElementById('btnToStacks');
const hoverCaption = document.getElementById('hoverCaption');

function showCaption(text) {
  hoverCaption.textContent = text;
  hoverCaption.classList.add('visible');
}

function hideCaption() {
  hoverCaption.classList.remove('visible');
}

cubesData.forEach(function(cube) {
  const el = document.createElement('div');
  el.className = 'cube-item ' + cube.gridPos.posClass;
  el.style.gridColumn = cube.gridPos.col;
  el.style.gridRow = cube.gridPos.row;

  el.addEventListener('mouseenter', function() {
    showCaption(cube.title);
  });
  el.addEventListener('mouseleave', hideCaption);
  el.addEventListener('click', function() {
    hideCaption();
    selectCube(cube, el);
  });

  gridStage.appendChild(el);
});

function selectCube(cube, el) {
  const allCubes = document.querySelectorAll('.cube-item');
  const cubeRect = el.getBoundingClientRect();
  const centerRect = centerSlot.getBoundingClientRect();
  const dx = (centerRect.left + centerRect.width / 2) - (cubeRect.left + cubeRect.width / 2);
  const dy = (centerRect.top + centerRect.height / 2) - (cubeRect.top + cubeRect.height / 2);

  allCubes.forEach(function(item) {
    if (item !== el) item.classList.add('dimmed');
  });

  el.classList.add('moving-to-center');
  el.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';

  renderStacks(cube.stacks);

  setTimeout(function() {
    gridStage.classList.add('fade-out');
    boxStage.classList.add('active');
    requestAnimationFrame(function() {
      heroCube.classList.add('zoomed');
    });
  }, 550);

  setTimeout(function() {
    heroCube.classList.add('tilted');
  }, 1250);

  setTimeout(function() {
    heroCube.classList.add('laid-flat');
    btnToCubes.classList.add('visible');
  }, 1850);
}

function renderStacks(stacks) {
  boxInterior.innerHTML = '';
  stacks.forEach(function(stack) {
    const stackEl = document.createElement('div');
    stackEl.className = 'paper-stack';

    stackEl.addEventListener('mouseenter', function() {
      showCaption(stack.label);
    });
    stackEl.addEventListener('mouseleave', hideCaption);
    stackEl.addEventListener('click', function() {
      hideCaption();
      openStack(stack);
    });

    boxInterior.appendChild(stackEl);
  });
}

function openStack(stack) {
  document.getElementById('sheet1Title').textContent = stack.sheets[0].title;
  document.getElementById('sheet1Text').textContent = stack.sheets[0].text;
  document.getElementById('sheet2Title').textContent = stack.sheets[1].title;
  document.getElementById('sheet2Text').textContent = stack.sheets[1].text;
  document.getElementById('sheet3Title').textContent = stack.sheets[2].title;
  document.getElementById('sheet3Text').textContent = stack.sheets[2].text;

  boxStage.classList.remove('active');
  btnToCubes.classList.remove('visible');

  sheetsStage.classList.add('active');
  btnToStacks.classList.add('visible');

  setTimeout(function() {
    sheetsStage.classList.add('spread');
  }, 400);
}

function backToStacks() {
  sheetsStage.classList.remove('spread');
  setTimeout(function() {
    sheetsStage.classList.remove('active');
    btnToStacks.classList.remove('visible');
    boxStage.classList.add('active');
    btnToCubes.classList.add('visible');
  }, 450);
}

function resetToCubes() {
  sheetsStage.classList.remove('spread', 'active');
  btnToStacks.classList.remove('visible');
  btnToCubes.classList.remove('visible');

  heroCube.classList.remove('laid-flat', 'tilted', 'zoomed');
  boxStage.classList.remove('active');

  setTimeout(function() {
    gridStage.classList.remove('fade-out');
    document.querySelectorAll('.cube-item').forEach(function(item) {
      item.classList.remove('dimmed', 'moving-to-center');
      item.style.transform = '';
    });
  }, 250);
}