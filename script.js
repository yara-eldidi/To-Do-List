let list = document.getElementById('list');
let form = document.getElementById('form');
let task = document.getElementById('task');

function createListItem(text) {
  let li = document.createElement('li');
  li.textContent = text;

  let deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.addEventListener('click', () => {
    list.removeChild(li);   
    saveListItems();
  });

  let checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.classList.add('check-box');
  checkbox.addEventListener('change', () => {
    li.classList.toggle('checked', checkbox.checked);
    saveListItems();
  });

  li.appendChild(checkbox);
  li.appendChild(deleteBtn);
  return li;
}

function saveListItems() {
  localStorage.setItem('listItems', JSON.stringify([...list.querySelectorAll('li')].map(li => ({ 
    text: li.childNodes[0].textContent.trim(), // Get the text from the first child node
    checked: li.classList.contains('checked')
  }))));
}

function loadListItems() {
  let savedItems = JSON.parse(localStorage.getItem('listItems') || '[]');
  savedItems.forEach(item => {
    let li = createListItem(item.text);
    li.classList.toggle('checked', item.checked);
    list.appendChild(li);
  });
}

loadListItems();

form.addEventListener("submit", function (event) {
  event.preventDefault();
  
  if (task.value.trim() !== '') { // Ensure the task is not empty or just whitespace
    let li = createListItem(task.value.trim()); // Trim the value
    list.appendChild(li);
    task.value = '';
    saveListItems();
  }
});
