/* Author-selected shortcuts. Buttons only allocate DOM and click handlers. */
window.xyzFxButtons = (() => {
  const names = ['BURST', 'VORTEX', 'UNVEIL', 'RAINBOW', 'SPIRAL', 'FIRE', 'XYZ BURST', 'LABEL','PRISM','Блик','TIME','Песок','День / ночь','Прожектор','Ретроплёнка','Покачивание','Ракурс','Тап по часам','Полночь','Картина','Ёлка'];
  function modes(values) {
    return [1,2,3,4,5,6,7,8,20,19,21,11,13,14,15,16,17,18].filter(id => ![9,10,12].includes(id) && Array.isArray(values) && values.includes(id));
  }
  function render(values, launch) {
    const bar = document.getElementById('fxShortcuts');
    bar.replaceChildren();
    for (const id of modes(values)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = names[id - 1];
      button.dataset.shortcut = String(id);
      button.onclick = () => launch(id);
      bar.appendChild(button);
    }
    bar.hidden = !bar.childElementCount;
  }
  return { render, modes };
})();
