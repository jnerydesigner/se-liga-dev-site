#!/bin/bash
set -e # Faz o script parar no primeiro erro

echo "🚀 Iniciando deploy..."

# Atualiza o código
git pull origin main

# Instala dependências
npm ci

# Constrói a aplicação
npm run build

# Verifica se o aplicativo já está rodando no PM2
if pm2 list | grep -q "se-liga-dev"; then
  echo "🔄 Aplicação encontrada no PM2 - Reiniciando..."
  pm2 restart se-liga-dev || {
    echo "❌ Falha ao reiniciar o PM2"
    exit 1
  }
else
  echo "⭐ Aplicação não encontrada - Iniciando pela primeira vez..."
  pm2 start ecosystem.config.cjs || {
    echo "❌ Falha ao iniciar o PM2"
    exit 1
  }
fi

echo "✅ Deploy concluído com sucesso!"
