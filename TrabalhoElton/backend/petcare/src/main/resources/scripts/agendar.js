// Assuma que o petId vem do localStorage ou de uma seleção (adicione lógica para escolher pet)
const petId = localStorage.getItem('petId') || 1;  // Exemplo: pegue de uma lista de pets

document.querySelectorAll('.grupos button').forEach(btn => {
    btn.addEventListener('click', async () => {
        const tipo = btn.textContent;
        try {
            const response = await fetch(`http://localhost:8080/api/appointments?petId=${petId}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ tipo })
            });
            if (response.ok) {
                alert('Consulta agendada: ' + tipo);
            } else {
                alert('Erro: ' + response.statusText);
            }
        } catch (error) {
            alert('Erro: ' + error.message);
        }
    });
});