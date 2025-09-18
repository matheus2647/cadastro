// ==================== VALIDAÇÃO DE LOGIN E SENHA ====================

// Credenciais provisórias para demonstração
const CREDENTIALS = {
    login: "admin",
    senha: "1234"
};

// Aguardar carregamento do DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔐 Sistema de validação carregado');
    console.log('📝 Credenciais de teste: login="admin", senha="1234"');
    initializeValidation();
});

// ==================== INICIALIZAÇÃO ====================
function initializeValidation() {
    setupSecurityFeatures();
    console.log('🛡️ Recursos de segurança ativados');
}

// ==================== FUNÇÃO PRINCIPAL DE VALIDAÇÃO ====================
function validateCredentials(inputLogin, inputSenha) {
    console.log('🔍 Iniciando validação de credenciais...');
    
    // Log de tentativa (sem expor senha real)
    logAttempt(inputLogin);
    
    // Validação das credenciais
    const isLoginValid = validateLogin(inputLogin);
    const isSenhaValid = validateSenha(inputSenha);
    
    const isValid = isLoginValid && isSenhaValid;
    
    // Log do resultado
    console.log(`${isValid ? '✅' : '❌'} Validação: ${isValid ? 'SUCESSO' : 'FALHOU'}`);
    
    // Atualizar estatísticas
    updateAttemptStats(isValid);
    
    return isValid;
}

// ==================== VALIDAÇÕES INDIVIDUAIS ====================
function validateLogin(inputLogin) {
    if (!inputLogin || typeof inputLogin !== 'string') {
        console.log('❌ Login inválido: campo vazio ou tipo incorreto');
        return false;
    }
    
    // Remover espaços e converter para lowercase para comparação
    const cleanLogin = inputLogin.trim().toLowerCase();
    const expectedLogin = CREDENTIALS.login.toLowerCase();
    
    const isValid = cleanLogin === expectedLogin;
    
    console.log(`${isValid ? '✅' : '❌'} Login: "${inputLogin}" ${isValid ? 'válido' : 'inválido'}`);
    
    return isValid;
}

function validateSenha(inputSenha) {
    if (!inputSenha || typeof inputSenha !== 'string') {
        console.log('❌ Senha inválida: campo vazio ou tipo incorreto');
        return false;
    }
    
    // Validação exata da senha (case-sensitive)
    const isValid = inputSenha === CREDENTIALS.senha;
    
    console.log(`${isValid ? '✅' : '❌'} Senha: ${isValid ? 'válida' : 'inválida'}`);
    
    return isValid;
}

// ==================== RECURSOS DE SEGURANÇA ====================
let attemptCount = 0;
let lastAttemptTime = 0;
const MAX_ATTEMPTS = 5;
const LOCKOUT_TIME = 30000; // 30 segundos
let isLockedOut = false;
let lockoutTimer = null;

function setupSecurityFeatures() {
    // Reset contador ao carregar página
    attemptCount = 0;
    isLockedOut = false;
    
    // Detectar tentativas de força bruta
    setupBruteForceProtection();
    
    console.log('🛡️ Proteção contra força bruta ativada');
}

function setupBruteForceProtection() {
    // Monitorar tentativas muito rápidas
    window.addEventListener('beforeunload', function() {
        console.log('📊 Sessão finalizada. Tentativas: ' + attemptCount);
    });
}

function updateAttemptStats(isValid) {
    const currentTime = Date.now();
    
    if (!isValid) {
        attemptCount++;
        lastAttemptTime = currentTime;
        
        console.log(`⚠️ Tentativa falhada #${attemptCount}/${MAX_ATTEMPTS}`);
        
        // Verificar se deve bloquear
        if (attemptCount >= MAX_ATTEMPTS) {
            activateLockout();
        } else {
            showRemainingAttempts();
        }
    } else {
        // Reset contador em caso de sucesso
        attemptCount = 0;
        console.log('🔄 Contador de tentativas resetado');
    }
}

function activateLockout() {
    isLockedOut = true;
    console.log('🔒 CONTA BLOQUEADA por muitas tentativas');
    
    // Desabilitar formulário
    disableForm();
    
    // Mostrar mensagem de bloqueio
    if (window.LoginInteractions) {
        window.LoginInteractions.showErrorMessage(
            `Muitas tentativas falhadas. Tente novamente em ${LOCKOUT_TIME/1000} segundos.`
        );
    }
    
    // Timer para desbloquear
    lockoutTimer = setTimeout(() => {
        deactivateLockout();
    }, LOCKOUT_TIME);
}

function deactivateLockout() {
    isLockedOut = false;
    attemptCount = 0;
    
    console.log('🔓 Bloqueio removido');
    
    // Reabilitar formulário
    enableForm();
    
    // Limpar mensagens
    if (window.LoginInteractions) {
        window.LoginInteractions.clearMessages();
    }
}

function disableForm() {
    const form = document.getElementById('loginForm');
    const inputs = form.querySelectorAll('input, button');
    
    inputs.forEach(input => {
        input.disabled = true;
        input.style.opacity = '0.5';
    });
}

function enableForm() {
    const form = document.getElementById('loginForm');
    const inputs = form.querySelectorAll('input, button');
    
    inputs.forEach(input => {
        input.disabled = false;
        input.style.opacity = '1';
    });
}

function showRemainingAttempts() {
    const remaining = MAX_ATTEMPTS - attemptCount;
    console.log(`⏳ Tentativas restantes: ${remaining}`);
    
    if (remaining <= 2) {
        if (window.LoginInteractions) {
            window.LoginInteractions.showErrorMessage(
                `Login ou senha incorretos. ${remaining} tentativa${remaining !== 1 ? 's' : ''} restante${remaining !== 1 ? 's' : ''}.`
            );
        }
    }
}

// ==================== VALIDAÇÕES ADICIONAIS ====================
function validateInputSecurity(input) {
    if (!input) return false;
    
    // Verificar comprimento máximo
    if (input.length > 50) {
        console.log('⚠️ Input muito longo detectado');
        return false;
    }
    
    // Verificar caracteres suspeitos (básico)
    const suspiciousChars = /<script|javascript:|on\w+=/i;
    if (suspiciousChars.test(input)) {
        console.log('⚠️ Caracteres suspeitos detectados');
        return false;
    }
    
    return true;
}

function sanitizeInput(input) {
    if (!input || typeof input !== 'string') return '';
    
    return input
        .trim()
        .replace(/[<>]/g, '') // Remove < e >
        .substring(0, 50);     // Limita tamanho
}

// ==================== LOGS E AUDITORIA ====================
function logAttempt(login) {
    const timestamp = new Date().toISOString();
    const sanitizedLogin = sanitizeInput(login);
    
    const attemptData = {
        timestamp,
        login: sanitizedLogin,
        userAgent: navigator.userAgent,
        attemptNumber: attemptCount + 1
    };
    
    console.log('📝 Tentativa de login:', attemptData);
    
    // Em produção, enviar para servidor de auditoria
    // sendAuditLog(attemptData);
}

// ==================== FUNÇÕES DE DESENVOLVIMENTO ====================
function getValidationStats() {
    return {
        attemptCount,
        isLockedOut,
        maxAttempts: MAX_ATTEMPTS,
        lockoutTime: LOCKOUT_TIME,
        remainingAttempts: MAX_ATTEMPTS - attemptCount
    };
}

function resetValidation() {
    attemptCount = 0;
    isLockedOut = false;
    if (lockoutTimer) {
        clearTimeout(lockoutTimer);
        lockoutTimer = null;
    }
    enableForm();
    console.log('🔄 Sistema de validação resetado');
}

// ==================== TESTES AUTOMÁTICOS ====================
function runValidationTests() {
    console.log('🧪 Executando testes de validação...');
    
    const tests = [
        { login: 'admin', senha: '1234', expected: true, name: 'Credenciais corretas' },
        { login: 'Admin', senha: '1234', expected: true, name: 'Login case-insensitive' },
        { login: 'admin', senha: '1235', expected: false, name: 'Senha incorreta' },
        { login: 'user', senha: '1234', expected: false, name: 'Login incorreto' },
        { login: '', senha: '1234', expected: false, name: 'Login vazio' },
        { login: 'admin', senha: '', expected: false, name: 'Senha vazia' },
        { login: 'admin ', senha: '1234', expected: true, name: 'Login com espaço' }
    ];
    
    let passed = 0;
    let failed = 0;
    
    tests.forEach((test, index) => {
        const result = validateCredentials(test.login, test.senha);
        const success = result === test.expected;
        
        console.log(
            `Test ${index + 1}: ${test.name} - ${success ? '✅ PASSOU' : '❌ FALHOU'}`
        );
        
        if (success) passed++;
        else failed++;
    });
    
    console.log(`\n🧪 Resultado dos testes: ${passed} passaram, ${failed} falharam`);
    
    // Reset após testes
    resetValidation();
}

// ==================== API PÚBLICA ====================
window.ValidationAPI = {
    validateCredentials,
    getValidationStats,
    resetValidation,
    runTests: runValidationTests
};

// ==================== COMANDOS DE DEBUG ====================
console.log('🔧 Comandos disponíveis no console:');
console.log('  ValidationAPI.getValidationStats() - Ver estatísticas');
console.log('  ValidationAPI.resetValidation() - Reset do sistema');
console.log('  ValidationAPI.runTests() - Executar testes automáticos');

// ==================== PROTEÇÃO CONTRA MODIFICAÇÃO ====================
Object.freeze(CREDENTIALS);
Object.freeze(window.ValidationAPI);

console.log('🔐 Sistema de validação pronto para uso');