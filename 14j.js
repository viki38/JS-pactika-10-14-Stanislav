document.addEventListener('DOMContentLoaded', function() {
	const links = document.querySelectorAll('#parent .tab .link a');

	links.forEach(link => {
		link.addEventListener('click', function(e) {
			e.preventDefault();
			const currentTab = this.closest('.tab');
			const isActive = currentTab.classList.contains('active');

		if (isActive) {
			currentTab.classList.remove('active');
		} else {
			const activeTab = document.querySelector('.tab.active');
			if (activeTab) {
				activeTab.classList.remove('active');
			}
			currentTab.classList.add('active');
		}
	});
	});
});
