document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("quizDC");
    const resultDiv = document.getElementById("result");
    const submitButton = form.querySelector('button[type="submit"]');

    const answers = ["q1", "q2", "q3", "q4", "q5"];

    function checkAllAnswered() {
        const allAnswered = answers.every(q => form.querySelector(`input[name="${q}"]:checked`));
        submitButton.disabled = !allAnswered; 
    }

    answers.forEach(q => {
        const options = form.querySelectorAll(`input[name="${q}"]`);
        options.forEach(option => option.addEventListener("change", checkAllAnswered));
    });

    submitButton.disabled = true;

    form.addEventListener("submit", function (e) {
        e.preventDefault(); 

        const score = { "Batman": 0, "Superman": 0, "Mulher Maravilha": 0, "Lanterna Verde": 0 };

        answers.forEach(q => {
            const selected = form.querySelector(`input[name="${q}"]:checked`);
            if (selected) {
                score[selected.value]++;
            }
        });

        let maxScore = 0;
        let resultHero = "";

        for (const hero in score) {
            if (score[hero] > maxScore) {
                maxScore = score[hero];
                resultHero = hero;
            }
        }

        resultDiv.innerHTML = `<h3>Seu herói favorito é: ${resultHero}!</h3>`;
    });
});
