document.addEventListener('DOMContentLoaded', function() {
  const toggleLinks = document.querySelectorAll('.toggle');

  toggleLinks.forEach(link => {
    link.addEventListener('click', function(event) {
      event.preventDefault();

      const parent = this.parentElement;

      const spoiler = parent.nextElementSibling;

      if (spoiler && spoiler.classList.contains('spoiler')) {
        spoiler.classList.toggle('active');

        if (spoiler.classList.contains('active')) {
          this.textContent = 'свернуть';
        } else {
          this.textContent = this.getAttribute('data-default-text') || 'развернуть';
        }
      }
    });
  });
});
