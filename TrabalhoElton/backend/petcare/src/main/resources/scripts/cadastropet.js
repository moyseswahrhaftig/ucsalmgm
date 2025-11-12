document.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const tipo = document.querySelector('input[name="tipo"]:checked')?.value;
    const sexo = document.querySelector('input[name="sexo"]:checked')?.value;
    const raca = document.getElementById('raca').value;
    const tamanho = document.querySelector('.botoes button.active')?.textContent;  // Assuma que um botão é selecionado

    const userId = localStorage.getItem('userId');
    if (!userId) {
        alert('Usuário não encontrado. Faça login.');
        return;
    }

    try {
        const response = await fetch(`http://localhost:8080/api/pets?userId=${userId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ tipo, sexo, raca, tamanho })
        });
        if (response.ok) {
            window.location.href = 'menuprincipal.html';
        } else {
            alert('Erro ao cadastrar pet: ' + response.statusText);
        }
    } catch (error) {
        alert('Erro: ' + error.message);
    }
});

// Para os botões de tamanho (adicione classe 'active' ao clicar)
document.querySelectorAll('.botoes button').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.botoes button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});