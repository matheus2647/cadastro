// ==================== INTERAÇÕES DA PÁGINA ====================

// Aguardar carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Sistema de login inicializado');
    initializeInteractions();
});

// Inicializar todas as interações
function initializeInteractions() {
    setupPasswordToggle();
    setupFormInteractions();
    setupKeyboardShortcuts();
    setupFieldAnimations();
    console.log('✅ Interações da página ativadas');
}

// ==================== MOSTRAR/OCULTAR SENHA ====================
function setupPasswordToggle() {
    const toggleButton = document.getElementById('togglePassword');
    const passwordField = document.getElementById('senha');
    
    if (toggleButton && passwordField) {
        toggleButton.addEventListener('click', function() {
            const isPassword = passwordField.type === 'password';
            
            // Alternar tipo do campo
            passwordField.type = isPassword ? 'text' : 'password';
            
            // Alternar ícone
            const eyeIcon = toggleButton.querySelector('.eye-icon');
            eyeIcon.textContent = isPassword ? '🙈' : '👁️';
            
            // Focar novamente no campo
            passwordField.focus();
            
            console.log(`👁️ Senha ${isPassword ? 'revelada' : 'oculta'}`);
        });
        
        console.log('👁️ Toggle de senha ativado');
    }
}

// ==================== INTERAÇÕES DO FORMULÁRIO ====================
function setupFormInteractions() {
    const form = document.getElementById('loginForm');
    const loginButton = document.getElementById('loginButton');
    const fields = document.querySelectorAll('.form-control');
    
    if (form) {
        // Interceptar submissão do formulário
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission();
        });
        
        console.log('📝 Formulário configurado');
    }
    
    // Limpar mensagens ao digitar
    fields.forEach(field => {
        field.addEventListener('input', function() {
            clearMessages();
            removeFieldErrors(this);
        });
        
        // Efeitos visuais ao focar
        field.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        field.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
}

// ==================== SUBMISSÃO DO FORMULÁRIO ====================
function handleFormSubmission() {
    const loginField = document.getElementById('login');
    const senhaField = document.getElementById('senha');
    
    // Validar campos vazios
    if (!loginField.value.trim() || !senhaField.value.trim()) {
        showErrorMessage('Por favor, preencha todos os campos');
        highlightEmptyFields();
        return;
    }
    
    // Mostrar loading
    showLoadingState();
    
    // Chamar validação (arquivo separado)
    setTimeout(() => {
        const isValid = validateCredentials(loginField.value.trim(), senhaField.value);
        handleValidationResult(isValid);
    }, 1000); // Simular delay de rede
}

// ==================== ESTADOS VISUAIS ====================
function showLoadingState() {
    const button = document.getElementById('loginButton');
    const btnText = button.querySelector('.btn-text');
    const btnSpinner = button.querySelector('.btn-spinner');
    
    button.disabled = true;
    btnText.style.display = 'none';
    btnSpinner.style.display = 'inline-block';
    
    console.log('⏳ Estado de carregamento ativado');
}

function hideLoadingState() {
    const button = document.getElementById('loginButton');
    const btnText = button.querySelector('.btn-text');
    const btnSpinner = button.querySelector('.btn-spinner');
    
    button.disabled = false;
    btnText.style.display = 'inline-block';
    btnSpinner.style.display = 'none';
    
    console.log('✅ Estado de carregamento desativado');
}

function handleValidationResult(isValid) {
    hideLoadingState();
    
    if (isValid) {
        showSuccessMessage('Login realizado com sucesso');
        addFieldSuccess();
        console.log('✅ Login bem-sucedido');
        
        // Simular redirecionamento
        setTimeout(() => {
            console.log('🔄 Redirecionando para dashboard...');
            // window.location.href = '/dashboard'; // Em produção
        }, 2000);
        
    } else {
        showErrorMessage('Login ou senha incorretos');
        addFieldErrors();
        console.log('❌ Credenciais inválidas');
        
        // Shake animation no formulário
        shakeForm();
    }
}

// ==================== MENSAGENS ====================
function showErrorMessage(message) {
    const errorDiv = document.getElementById('errorMessage');
    const successDiv = document.getElementById('successMessage');
    
    // Ocultar sucesso
    successDiv.style.display = 'none';
    
    // Mostrar erro
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    
    // Auto-ocultar após 5 segundos
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 5000);
}

function showSuccessMessage(message) {
    const errorDiv = document.getElementById('errorMessage');
    const successDiv = document.getElementById('successMessage');
    
    // Ocultar erro
    errorDiv.style.display = 'none';
    
    // Mostrar sucesso
    successDiv.textContent = message;
    successDiv.style.display = 'block';
}

function clearMessages() {
    const errorDiv = document.getElementById('errorMessage');
    const successDiv = document.getElementById('successMessage');
    
    errorDiv.style.display = 'none';
    successDiv.style.display = 'none';
}

// ==================== EFEITOS VISUAIS NOS CAMPOS ====================
function highlightEmptyFields() {
    const fields = document.querySelectorAll('.form-control');
    
    fields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('error');
            
            // Remover classe após 3 segundos
            setTimeout(() => {
                field.classList.remove('error');
            }, 3000);
        }
    });
}

function addFieldErrors() {
    const fields = document.querySelectorAll('.form-control');
    fields.forEach(field => {
        field.classList.add('error');
        field.classList.remove('success');
    });
}

function addFieldSuccess() {
    const fields = document.querySelectorAll('.form-control');
    fields.forEach(field => {
        field.classList.add('success');
        field.classList.remove('error');
    });
}

function removeFieldErrors(field) {
    field.classList.remove('error');
    field.classList.remove('success');
}

// ==================== ANIMAÇÕES ====================
function shakeForm() {
    const form = document.getElementById('loginForm');
    
    form.style.animation = 'shake 0.5s ease-in-out';
    
    setTimeout(() => {
        form.style.animation = '';
    }, 500);
}

// Adicionar CSS para animação shake
const shakeCSS = `
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
    20%, 40%, 60%, 80% { transform: translateX(5px); }
}
`;

// Injetar CSS da animação
const style = document.createElement('style');
style.textContent = shakeCSS;
document.head.appendChild(style);

// ==================== ATALHOS DE TECLADO ====================
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Enter em qualquer campo = submit
        if (e.key === 'Enter' && e.target.classList.contains('form-control')) {
            e.preventDefault();
            document.getElementById('loginForm').dispatchEvent(new Event('submit'));
        }
        
        // Ctrl + K = focar no campo login
        if (e.ctrlKey && e.key === 'k') {
            e.preventDefault();
            document.getElementById('login').focus();
            console.log('⌨️ Atalho: foco no login');
        }
        
        // Escape = limpar campos
        if (e.key === 'Escape') {
            clearForm();
            console.log('⌨️ Atalho: campos limpos');
        }
    });
    
    console.log('⌨️ Atalhos de teclado ativados (Enter, Ctrl+K, Esc)');
}

function clearForm() {
    const fields = document.querySelectorAll('.form-control');
    fields.forEach(field => {
        field.value = '';
        field.classList.remove('error', 'success');
    });
    clearMessages();
}

// ==================== ANIMAÇÕES DE CAMPO ====================
function setupFieldAnimations() {
    const fields = document.querySelectorAll('.form-control');
    
    fields.forEach(field => {
        // Efeito de ondulação no foco
        field.addEventListener('focus', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        field.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// ==================== UTILITÁRIOS ====================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==================== DEBUG ====================
function logFormData() {
    const loginValue = document.getElementById('login').value;
    const senhaValue = document.getElementById('senha').value;
    
    console.log('📊 Dados do formulário:', {
        login: loginValue,
        senha: '***' + senhaValue.slice(-2), // Mascarar senha no log
        timestamp: new Date().toISOString()
    });
}

// Exportar funções para uso em outros arquivos
window.LoginInteractions = {
    showErrorMessage,
    showSuccessMessage,
    clearMessages,
    showLoadingState,
    hideLoadingState,
    handleValidationResult
};