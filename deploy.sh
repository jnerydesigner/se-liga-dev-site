#!/bin/bash
set -e # Faz o script parar no primeiro erro

echo "🚀 Iniciando deploy..."

# Atualiza o código
git pull origin main

# Instala dependências
npm ci

# Constrói a aplicação
npm run build

echo "✅ Deploy concluído com sucesso!"
