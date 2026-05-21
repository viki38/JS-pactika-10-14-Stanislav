document.addEventListener('DOMContentLoaded', function() {
  const menuLinks = document.querySelectorAll('.menu a');
  const tabs = document.querySelectorAll('.tabs .tab');

  function activateTab(index) {
    menuLinks.forEach(link => link.classList.remove('active'));
    tabs.forEach(tab => tab.classList.remove('active'));

    menuLinks[index].classList.add('active');
    tabs[index].classList.add('active');
  }

  menuLinks.forEach((link, index) => {
    link.addEventListener('click', function(event) {
      event.preventDefault();

      activateTab(index);
    });
  });
});
