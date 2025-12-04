document.addEventListener("DOMContentLoaded", function() {
    // Animação de revelação ao scroll
    function reveal() {
        var reveals = document.querySelectorAll('.reveal');
        for (var i = 0; i < reveals.length; i++) {
            var windowHeight = window.innerHeight;
            var revealTop = reveals[i].getBoundingClientRect().top;
            var revealPoint = 150; // O ponto em que o elemento deve começar a ser revelado

            if (revealTop < windowHeight - revealPoint) {
                reveals[i].classList.add('active');
            } else {
                // Opcional: remover a classe 'active' se sair da tela para reativar ao rolar para cima
                // reveals[i].classList.remove('active'); 
            }
        }
    }

    window.addEventListener('scroll', reveal);
    reveal(); // Chama a função na carga da página para revelar elementos já visíveis

    // Smooth scroll para links de navegação
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Configuração do EmailJS para o formulário de contato
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Impede o recarregamento da página

            // O EmailJS já foi inicializado no HTML, basta chamar o sendForm
            emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', this) // Alterar as credenciais do cliente
                .then(function() {
                    formStatus.textContent = 'Mensagem enviada com sucesso!';
                    formStatus.style.color = 'var(--accent)'; // Cor verde para sucesso
                    contactForm.reset(); // Limpa o formulário
                }, function(error) {
                    formStatus.textContent = 'Erro ao enviar a mensagem. Tente novamente.';
                    formStatus.style.color = '#ff6b6b'; // Cor vermelha para erro
                    console.log('FALHA...', error);
                });
        });
    } else {
        console.error("Formulário ou status do formulário não encontrado. Verifique os IDs.");
    }
});