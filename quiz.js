function checkQuiz() {
    const correctAnswers = {
        q1: 'b', // Onça-Pintada
        q2: 'a', // Vitória-Régia
        q3: 'c'  // Golfinho de água doce
    };

    const form = document.getElementById('quiz-form');
    const resultDiv = document.getElementById('quiz-result');
    let score = 0;

    // Pega as respostas do usuário
    const userAnswerQ1 = form.elements['q1'].value;
    const userAnswerQ2 = form.elements['q2'].value;
    const userAnswerQ3 = form.elements['q3'].value;

    // Verifica as respostas
    if (userAnswerQ1 === correctAnswers.q1) {
        score++;
    }
    if (userAnswerQ2 === correctAnswers.q2) {
        score++;
    }
    if (userAnswerQ3 === correctAnswers.q3) {
        score++;
    }

    // Exibe o resultado com mensagem personalizada
    let message = '';
    resultDiv.style.display = 'block';

    if (score === 3) {
        message = 'Excelente!';
        resultDiv.style.backgroundColor = '#d4edda'; // Verde claro
        resultDiv.style.color = '#155724';
    } else if (score === 2) {
        message = 'Muito bom!';
        resultDiv.style.backgroundColor = '#fff3cd'; // Amarelo claro
        resultDiv.style.color = '#856404';
    } else {
        message = 'Continue estudando!';
        resultDiv.style.backgroundColor = '#f8d7da'; // Vermelho claro
        resultDiv.style.color = '#721c24';
    }

    resultDiv.innerHTML = `Você acertou ${score} de 3 perguntas. ${message}`;
}