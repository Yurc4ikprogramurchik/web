
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                alert('Спасибо за сообщение! Мы свяжемся с вами в ближайшее время.');
                contactForm.reset();
            } else {
                alert('Пожалуйста, заполните все поля формы.');
            }
        });
    }
    
    
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
   
    const cards = document.querySelectorAll('.feature, .step, .price-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
        });
    });




});


function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Закрываем все FAQ
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
   
    if (!isActive) {
        faqItem.classList.add('active');
    }
}


function showModal(title, price) {
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    
    modalTitle.textContent = title;
    modalBody.innerHTML = `
        <h3>${title}</h3>
        <p><strong>Цена:</strong> ${price}</p>
        <p>Этот тариф включает в себя все необходимые функции для комфортного использования Steam аккаунтов.</p>
        <ul>
            <li>Гарантированная работоспособность</li>
            <li>Мгновенная доставка</li>
            <li>Техническая поддержка</li>
            <li>Возможность возврата средств</li>
        </ul>
        <p>Для покупки перейдите в нашего бота и выберите подходящий аккаунт.</p>
    `;
    
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

function showSupportModal() {
    document.getElementById('supportModal').style.display = 'block';
}

function closeSupportModal() {
    document.getElementById('supportModal').style.display = 'none';
}


window.addEventListener('click', function(event) {
    const modal = document.getElementById('modal');
    const supportModal = document.getElementById('supportModal');
    
    if (event.target === modal) {
        closeModal();
    }
    
    if (event.target === supportModal) {
        closeSupportModal();
    }
});


document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
        closeSupportModal();
    }
});

