function mostrarCuriosidade() {
    const curiosidades = [
        "Mileva era a única mulher em sua turma de física.",
        "Ela e Einstein estudavam juntos frequentemente.",
        "Há debates sobre sua participação nas teorias de Einstein.",
        "Ela enfrentou grandes dificuldades após o divórcio."
    ];
 
    const random = Math.floor(Math.random() * curiosidades.length);
    document.getElementById("curiosidade").innerText = curiosidades[Random];
}