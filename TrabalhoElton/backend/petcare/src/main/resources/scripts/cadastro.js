document.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    const nome = document.getElementById('nome').value;
    const cpf = document.getElementById('cpf').value;
    const telefone = document.getElementById('telefone').value;
    const cep = document.getElementById('cep').value;

    try {
        const response = await fetch('http://localhost:8080/api/users', {  // Troque para URL do deploy
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, senha, nome, cpf, telefone, cep })
        });
        if (response.ok) {
            const user = await response.json();
            localStorage.setItem('userId', user.id);  // Salva ID para associar pet
            window.location.href = 'cadastropet.html';
        } else {
            alert('Erro ao cadastrar: ' + response.statusText);
        }
    } catch (error) {
        alert('Erro: ' + error.message);
    }
});