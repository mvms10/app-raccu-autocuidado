#!/usr/bin/env node

/**
 * Script de Deploy Automatizado - Raccu Backend
 * 
 * Uso:
 *   node scripts/deploy.js [environment]
 * 
 * Ambientes:
 *   - staging (padrão)
 *   - production
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const environment = process.argv[2] || 'staging';

console.log(`🚀 Iniciando deploy para ${environment}...`);

// Validações
const requiredEnvVars = [
  'MONGODB_URI',
  'JWT_SECRET',
  'FRONTEND_URL'
];

function checkEnvironment() {
  console.log('🔍 Verificando variáveis de ambiente...');
  
  const missing = requiredEnvVars.filter(varName => !process.env[varName]);
  
  if (missing.length > 0) {
    console.error('❌ Variáveis de ambiente faltando:');
    missing.forEach(v => console.error(`  - ${v}`));
    process.exit(1);
  }
  
  console.log('✅ Variáveis de ambiente OK');
}

function runTests() {
  console.log('🧪 Executando testes...');
  
  try {
    execSync('npm test', { stdio: 'inherit' });
    console.log('✅ Testes passaram');
  } catch (error) {
    console.error('❌ Testes falharam');
    process.exit(1);
  }
}

function buildProject() {
  console.log('📦 Preparando build...');
  
  // Verifica dependências
  if (!fs.existsSync('node_modules')) {
    console.log('📥 Instalando dependências...');
    execSync('npm install', { stdio: 'inherit' });
  }
  
  console.log('✅ Build preparado');
}

function deployToRailway() {
  console.log('🚂 Fazendo deploy para Railway...');
  
  try {
    execSync('railway up', { stdio: 'inherit' });
    console.log('✅ Deploy para Railway concluído');
  } catch (error) {
    console.error('❌ Erro no deploy Railway');
    process.exit(1);
  }
}

function deployToHeroku() {
  console.log('🟣 Fazendo deploy para Heroku...');
  
  try {
    const branch = environment === 'production' ? 'main' : 'staging';
    execSync(`git push heroku ${branch}:main`, { stdio: 'inherit' });
    console.log('✅ Deploy para Heroku concluído');
  } catch (error) {
    console.error('❌ Erro no deploy Heroku');
    process.exit(1);
  }
}

function deployToRender() {
  console.log('🎨 Fazendo deploy para Render...');
  
  try {
    execSync('render deploy', { stdio: 'inherit' });
    console.log('✅ Deploy para Render concluído');
  } catch (error) {
    console.error('❌ Erro no deploy Render');
    process.exit(1);
  }
}

function runMigrations() {
  console.log('🔄 Executando migrações...');
  
  try {
    execSync('node scripts/seed.js', { stdio: 'inherit' });
    console.log('✅ Migrações concluídas');
  } catch (error) {
    console.warn('⚠️  Aviso: Migrações falharam (pode ser normal se já executadas)');
  }
}

function healthCheck(url) {
  console.log('🏥 Verificando saúde da aplicação...');
  
  return new Promise((resolve, reject) => {
    const https = require('https');
    
    https.get(`${url}/health`, (res) => {
      if (res.statusCode === 200) {
        console.log('✅ Aplicação está saudável');
        resolve();
      } else {
        console.error('❌ Aplicação não está respondendo corretamente');
        reject();
      }
    }).on('error', (error) => {
      console.error('❌ Erro ao verificar saúde:', error.message);
      reject();
    });
  });
}

async function main() {
  try {
    // 1. Verificar ambiente
    checkEnvironment();
    
    // 2. Executar testes (apenas em production)
    if (environment === 'production') {
      runTests();
    }
    
    // 3. Build
    buildProject();
    
    // 4. Deploy (detecta plataforma automaticamente)
    if (process.env.RAILWAY_ENVIRONMENT) {
      deployToRailway();
    } else if (process.env.HEROKU_APP_NAME) {
      deployToHeroku();
    } else if (process.env.RENDER) {
      deployToRender();
    } else {
      console.log('⚠️  Plataforma de deploy não detectada');
      console.log('Configure RAILWAY_ENVIRONMENT, HEROKU_APP_NAME ou RENDER');
    }
    
    // 5. Migrações
    if (environment === 'production') {
      runMigrations();
    }
    
    // 6. Health check
    const appUrl = process.env.APP_URL || process.env.FRONTEND_URL;
    if (appUrl) {
      await healthCheck(appUrl);
    }
    
    console.log('\n✅ Deploy concluído com sucesso!');
    console.log(`🌐 Ambiente: ${environment}`);
    console.log(`📍 URL: ${appUrl || 'não configurada'}`);
    
  } catch (error) {
    console.error('\n❌ Deploy falhou:', error.message);
    process.exit(1);
  }
}

main();
