let arr = ['Belarus', 'Belgium', 'Bulgaria'];
const input = document.getElementById('elem');
const list = document.getElementById('list');
function showSuggestions(value) {
  list.innerHTML = '';
  if (!value) return;
  const suggestions = arr.filter(country =>
    country.toLowerCase().startsWith(value.toLowerCase())
  );
  suggestions.forEach(country => {
    const li = document.createElement('li');
    li.textContent = country;
    li.addEventListener('click', () => {
      input.value = country;
      list.innerHTML = '';
    });

    list.appendChild(li);
  });
}
input.addEventListener('input', (e) => {
  const value = e.target.value;
  showSuggestions(value);
});
document.addEventListener('click', (e) => {
  if (e.target !== input && e.target !== list && !list.contains(e.target)) {
    list.innerHTML = '';
  }
});
