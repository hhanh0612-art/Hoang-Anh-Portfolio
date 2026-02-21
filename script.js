const btn = document.getElementById('editToggle');
const editables = document.querySelectorAll('.editable');
let editing = false;

// load saved data
editables.forEach(el => {
  const key = el.dataset.key;
  const saved = localStorage.getItem(key);
  if (saved) el.innerHTML = saved;
});

btn.addEventListener('click', () => {
  editing = !editing;

  editables.forEach(el => {
    el.contentEditable = editing;
    if (!editing) {
      localStorage.setItem(el.dataset.key, el.innerHTML);
    }
  });

  btn.textContent = editing ? '💾 Save' : '✏️ Edit Mode';
});