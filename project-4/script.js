(() => {
    console.log('script is running.');

    const buttons = document.querySelectorAll('.menu-button');
    const panels = document.querySelectorAll('.tab-panel');

    const themeButton = document.querySelector('.theme-button');
    const themeIcon = document.querySelector('#theme-icon');

    buttons.forEach((button, i) => {
        button.addEventListener('click', () => {
            // Remove active from all
            buttons.forEach(b => b.classList.remove('is-active'));
            panels.forEach(p => p.classList.remove('is-active'));

            // Add active to clicked
            button.classList.add('is-active');
            panels[i].classList.add('is-active');
        });
    });

    themeButton.addEventListener('click', () => {
        if (themeButton.classList.contains('is-active')) {
            themeButton.classList.remove('is-active');
            document.body.classList.remove('is-active');
            themeButton.innerHTML = '<img id="theme-icon" src="assets/dark.png">dark';
        } else {
            themeButton.classList.add('is-active');
            document.body.classList.add('is-active');
            themeButton.innerHTML = '<img id="theme-icon" src="assets/light.png">light';
        }
    })
})();

