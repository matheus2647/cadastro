// Aguardar carregamento do DOM
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar funcionalidades
    initializePhoneMask();
    initializeNumberOnlyField();
    initializePasswordStrength();
    initializeFormValidation();
    initializeRealTimeValidation();
});

// ==================== MÁSCARA DE TELEFONE ====================
function initializePhoneMask() {
    const phoneField = document.getElementById('telefone');
    
    phoneField.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é número
        
        // Limita a 11 dígitos (DDD + 9 dígitos)
        if (value.length > 11) {
            value = value.substring(0, 11);
        }
        
        // Aplica a máscara
        if (value.length >= 11) {
            // Formato: (xx) xxxxx-xxxx
            value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
        } else if (value.length >= 10) {
            // Formato: (xx) xxxx-xxxx
            value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
        } else if (value.length >= 6) {
            // Formato: (xx) xxxx-
            value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
        } else if (value.length >= 2) {
            // Formato: (xx) 
            value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
        } else if (value.length > 0) {
            // Formato: (x
            value = value.replace(/^(\d*)/, '($1');
        }
        
        e.target.value = value;
    });
    
    // Permitir apenas números, backspace, delete e tab
    phoneField.addEventListener('keydown', function(e) {
        const allowedKeys = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter'];
        const isNumber = (e.key >= '0' && e.key <= '9');
        const isAllowedKey = allowedKeys.includes(e.key);
        const isCtrlA = e.ctrlKey && e.key === 'a';
        const isCtrlC = e.ctrlKey && e.key === 'c';
        const isCtrlV = e.ctrlKey && e.key === 'v';
        const isCtrlX = e.ctrlKey && e.key === 'x';
        
        if (!isNumber && !isAllowedKey && !isCtrlA && !isCtrlC && !isCtrlV && !isCtrlX) {
            e.preventDefault();
        }
    });
}

// ==================== CAMPO APENAS NÚMEROS ====================
function initializeNumberOnlyField() {
    const numberField = document.getElementById('numero');
    
    numberField.addEventListener('input', function(e) {
        // Remove tudo que não é número
        e.target.value = e.target.value.replace(/\D/g, '');
    });
    
    // Permitir apenas números, backspace, delete e tab
    numberField.addEventListener('keydown', function(e) {
        const allowedKeys = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
        const isNumber = (e.key >= '0' && e.key <= '9');
        const isAllowedKey = allowedKeys.includes(e.key);
        const isCtrlA = e.ctrlKey && e.key === 'a';
        const isCtrlC = e.ctrlKey && e.key === 'c';
        const isCtrlV = e.ctrlKey && e.key === 'v';
        const isCtrlX = e.ctrlKey && e.key === 'x';
        
        if (!isNumber && !isAllowedKey && !isCtrlA && !isCtrlC && !isCtrlV && !isCtrlX) {
            e.preventDefault();
        }
    });
}

// ==================== FORÇA DA SENHA ====================
function initializePasswordStrength() {
    const passwordField = document.getElementById('senha');
    const strengthIndicator = document.getElementById('passwordStrength');
    
    passwordField.addEventListener('input', function(e) {
        const password = e.target.value;
        const strength = calculatePasswordStrength(password);
        
        strengthIndicator.textContent = strength.text;
        strengthIndicator.className = `password-strength ${strength.class}`;
    });
}

function calculatePasswordStrength(password) {
    if (password.length === 0) {
        return { text: '', class: '' };
    }
    
    let score = 0;
    
    // Critérios de força
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    if (score <= 2) {
        return { text: '⚠️ Senha fraca - Use pelo menos 8 caracteres', class: 'weak' };
    } else if (score <= 4) {
        return { text: '🔶 Senha média - Adicione números e símbolos', class: 'medium' };
    } else {
        return { text: '✅ Senha forte', class: 'strong' };
    }
}

// ==================== VALIDAÇÃO EM TEMPO REAL ====================
function initializeRealTimeValidation() {
    const fields = document.querySelectorAll('.form-control');
    
    fields.forEach(field => {
        field.addEventListener('blur', function() {
            validateField(this);
        });
        
        field.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                clearError(this);
            }
        });
    });
}

// ==================== VALIDAÇÃO DO FORMULÁRIO ====================
function initializeFormValidation() {
    const form = document.getElementById('registerForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            submitForm();
        }
    });
}

function validateForm() {
    const fields = [
        'nome_da_instituicao',
        'rua',
        'numero',
        'bairro',
        'cidade',
        'estado',
        'pais',
        'telefone',
        'responsavel',
        'senha'
    ];
    
    let isValid = true;
    
    // Limpar erros anteriores
    clearAllErrors();
    
    // Validar cada campo
    fields.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    // Validar checkbox de termos
    const termsCheckbox = document.getElementById('terms');
    if (!termsCheckbox.checked) {
        showError('terms', 'Você deve aceitar os termos e condições');
        isValid = false;
    }
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    
    // Validações específicas por campo
    switch (fieldName) {
        case 'nome_da_instituicao':
            if (!value) {
                showError(fieldName, 'Nome da instituição é obrigatório');
                isValid = false;
            } else if (value.length < 3) {
                showError(fieldName, 'Nome deve ter pelo menos 3 caracteres');
                isValid = false;
            }
            break;
            
        case 'rua':
            if (!value) {
                showError(fieldName, 'Rua é obrigatória');
                isValid = false;
            }
            break;
            
        case 'numero':
            if (!value) {
                showError(fieldName, 'Número é obrigatório');
                isValid = false;
            } else if (!/^\d+$/.test(value)) {
                showError(fieldName, 'Apenas números são permitidos');
                isValid = false;
            }
            break;
            
        case 'bairro':
            if (!value) {
                showError(fieldName, 'Bairro é obrigatório');
                isValid = false;
            }
            break;
            
        case 'cidade':
            if (!value) {
                showError(fieldName, 'Cidade é obrigatória');
                isValid = false;
            }
            break;
            
        case 'estado':
            if (!value) {
                showError(fieldName, 'Estado é obrigatório');
                isValid = false;
            }
            break;
            
        case 'pais':
            if (!value) {
                showError(fieldName, 'País é obrigatório');
                isValid = false;
            }
            break;
            
        case 'telefone':
            if (!value) {
                showError(fieldName, 'Telefone é obrigatório');
                isValid = false;
            } else if (!isValidPhone(value)) {
                showError(fieldName, 'Telefone deve ter formato (xx) xxxxx-xxxx');
                isValid = false;
            }
            break;
            
        case 'responsavel':
            if (!value) {
                showError(fieldName, 'Nome do responsável é obrigatório');
                isValid = false;
            } else if (value.length < 3) {
                showError(fieldName, 'Nome deve ter pelo menos 3 caracteres');
                isValid = false;
            }
            break;
            
        case 'senha':
            if (!value) {
                showError(fieldName, 'Senha é obrigatória');
                isValid = false;
            } else if (value.length < 8) {
                showError(fieldName, 'Senha deve ter pelo menos 8 caracteres');
                isValid = false;
            }
            break;
    }
    
    // Se válido, adicionar classe de validação
    if (isValid) {
        field.classList.add('valid');
        field.classList.remove('error');
    }
    
    return isValid;
}

// ==================== FUNÇÕES DE VALIDAÇÃO ====================
function isValidPhone(phone) {
    // Remove formatação para validar
    const cleanPhone = phone.replace(/\D/g, '');
    
    // Deve ter 10 ou 11 dígitos
    return cleanPhone.length === 10 || cleanPhone.length === 11;
}

// ==================== FUNÇÕES DE ERRO ====================
function showError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const errorElement = document.getElementById(fieldName + 'Error');
    
    if (field) {
        field.classList.add('error');
        field.classList.remove('valid');
    }
    
    if (errorElement) {
        errorElement.textContent = message;
    }
    
    // Se for o checkbox de termos, criar elemento de erro se não existir
    if (fieldName === 'terms' && !errorElement) {
        const termsContainer = document.querySelector('.checkbox-container');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.id = 'termsError';
        errorDiv.textContent = message;
        termsContainer.parentNode.insertBefore(errorDiv, termsContainer.nextSibling);
    }
}

function clearError(field) {
    const fieldName = field.name;
    const errorElement = document.getElementById(fieldName + 'Error');
    
    field.classList.remove('error');
    
    if (errorElement) {
        errorElement.textContent = '';
    }
}

function clearAllErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    const fieldElements = document.querySelectorAll('.form-control');
    
    errorElements.forEach(el => el.textContent = '');
    fieldElements.forEach(el => {
        el.classList.remove('error');
        el.classList.remove('valid');
    });
    
    // Remover erro do checkbox de termos se existir
    const termsError = document.getElementById('termsError');
    if (termsError) {
        termsError.remove();
    }
}

// ==================== SUBMISSÃO DO FORMULÁRIO ====================
function submitForm() {
    const submitButton = document.getElementById('registerBtn');
    
    // Mostrar loading
    submitButton.classList.add('loading');
    submitButton.disabled = true;
    
    // Coletar dados do formulário
    const formData = collectFormData();
    
    // Simular envio para servidor
    setTimeout(() => {
        // Simular resposta do servidor
        console.log('Dados coletados:', formData);
        
        // Simular sucesso/erro
        const isSuccess = Math.random() > 0.1; // 90% de chance de sucesso
        
        submitButton.classList.remove('loading');
        submitButton.disabled = false;
        
        if (isSuccess) {
            showSuccessMessage();
        } else {
            showErrorMessage('Erro interno do servidor. Tente novamente.');
        }
    }, 2000);
}

function collectFormData() {
    const form = document.getElementById('registerForm');
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    // Limpar telefone (apenas números)
    if (data.telefone) {
        data.telefone_limpo = data.telefone.replace(/\D/g, '');
    }
    
    return data;
}

// ==================== MENSAGENS DE FEEDBACK ====================
function showSuccessMessage() {
    // Criar modal de sucesso
    const modal = createModal(
        'Cadastro Realizado!',
        'Sua instituição foi cadastrada com sucesso. Você receberá um e-mail de confirmação em breve.',
        'success'
    );
    
    document.body.appendChild(modal);
    
    // Remover modal após 3 segundos e redirecionar
    setTimeout(() => {
        modal.remove();
        // Em uma aplicação real, redirecionaria para a página de login
        console.log('Redirecionando para página de login...');
    }, 3000);
}

function showErrorMessage(message) {
    const modal = createModal(
        'Erro no Cadastro',
        message,
        'error'
    );
    
    document.body.appendChild(modal);
    
    // Remover modal após 3 segundos
    setTimeout(() => {
        modal.remove();
    }, 3000);
}

function createModal(title, message, type) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 12px;
        max-width: 400px;
        width: 90%;
        text-align: center;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    `;
    
    const icon = type === 'success' ? '✅' : '❌';
    const color = type === 'success' ? '#28a745' : '#dc3545';
    
    modalContent.innerHTML = `
        <div style="font-size: 3rem; margin-bottom: 1rem;">${icon}</div>
        <h3 style="color: ${color}; margin-bottom: 1rem; font-size: 1.5rem;">${title}</h3>
        <p style="color: #666; margin-bottom: 1.5rem; line-height: 1.5;">${message}</p>
        <button onclick="this.closest('[style*=\"position: fixed\"]').remove()" 
                style="background: ${color}; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 8px; cursor: pointer; font-weight: 600;">
            OK
        </button>
    `;
    
    modal.appendChild(modalContent);
    
    // Fechar modal clicando fora
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    return modal;
}

// ==================== FUNÇÕES UTILITÁRIAS ====================

// Capitalizar primeira letra de cada palavra
function capitalizeWords(str) {
    return str.replace(/\w\S*/g, function(txt) {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
}

// Aplicar capitalização automática em campos de texto
document.addEventListener('DOMContentLoaded', function() {
    const textFields = ['nome_da_instituicao', 'rua', 'bairro', 'cidade', 'estado', 'pais', 'responsavel'];
    
    textFields.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (field) {
            field.addEventListener('blur', function() {
                this.value = capitalizeWords(this.value.trim());
            });
        }
    });
});

// Debug: Logs para desenvolvimento
console.log('🚀 Sistema de cadastro inicializado');
console.log('📱 Máscara de telefone ativa');
console.log('🔢 Validação de números ativa');
console.log('🔒 Validação de senha ativa');
console.log('✅ Validação em tempo real ativa');