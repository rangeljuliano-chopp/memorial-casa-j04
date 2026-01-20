# 🚀 Início Rápido - Memorial Casa J-04

Guia rápido para começar a usar o memorial atualizado.

---

## ⚡ Instalação e Execução

### 1. Instalar Dependências

```bash
cd memorial-casa-j04
pnpm install
```

### 2. Iniciar Servidor

```bash
pnpm dev
```

O site abrirá em: **http://localhost:5173**

---

## 📸 Adicionar Suas Primeiras Imagens

### Adicionar uma Prancha Técnica

**Passo 1:** Coloque sua imagem em:
```
memorial-casa-j04/client/public/images/prancha-iluminacao.webp
```

**Passo 2:** Edite o arquivo:
```
memorial-casa-j04/client/src/pages/Gallery.tsx
```

**Passo 3:** Adicione no array `galleryImages`:
```typescript
{
  id: "prancha-iluminacao",
  src: "/images/prancha-iluminacao.webp",
  alt: "Prancha de Iluminação",
  category: "pranchas-tecnicas",
  description: "Projeto luminotécnico completo com pontos de luz."
}
```

**Passo 4:** Salve e veja no navegador!

---

## 📷 Adicionar Fotos da Obra

**Passo 1:** Coloque suas fotos em:
```
memorial-casa-j04/client/public/images/
```

Exemplos:
- `antes-fachada.jpg`
- `durante-obra.jpg`
- `depois-finalizado.jpg`

**Passo 2:** Edite o arquivo:
```
memorial-casa-j04/client/src/pages/PhotoGallery.tsx
```

**Passo 3:** Descomente as seções ou adicione novas:
```typescript
{
  id: "antes-fachada",
  src: "/images/antes-fachada.jpg",
  alt: "Fachada - Antes",
  category: "antes",
  description: "Estado original da fachada."
}
```

**Passo 4:** Acesse `/galeria-fotos` no navegador!

---

## 🗺️ Navegação do Site

### Páginas Disponíveis

1. **Home** - `/`
   - Memorial descritivo completo
   - 8 seções com abas
   - Links de acesso rápido

2. **Cronograma** - `/cronograma`
   - Timeline de 5 fases
   - 65 dias úteis
   - Detalhes por fase

3. **Pranchas** - `/galeria`
   - Pranchas técnicas
   - Fotos de referência
   - Fornecedores

4. **Gourmet** - `/galeria-gourmet`
   - Galeria editável
   - Legendas customizáveis

5. **Fotos da Obra** - `/galeria-fotos` ⭐ **NOVO**
   - Antes/Durante/Depois
   - Detalhes construtivos

---

## 📁 Estrutura Simplificada

```
memorial-casa-j04/
│
├── client/
│   ├── public/
│   │   └── images/          ← COLOQUE SUAS IMAGENS AQUI
│   │
│   └── src/
│       └── pages/
│           ├── Gallery.tsx       ← EDITE PARA ADICIONAR PRANCHAS
│           └── PhotoGallery.tsx  ← EDITE PARA ADICIONAR FOTOS
│
├── GUIA_ADICIONAR_IMAGENS.md     ← GUIA COMPLETO
├── EXEMPLO_ADICIONAR_PRANCHA.md  ← TUTORIAL PASSO A PASSO
└── README.md                     ← DOCUMENTAÇÃO GERAL
```

---

## 🎯 Primeiros Passos Recomendados

### Dia 1: Configuração
- [ ] Instalar dependências (`pnpm install`)
- [ ] Iniciar servidor (`pnpm dev`)
- [ ] Explorar o site no navegador
- [ ] Ler este guia completo

### Dia 2: Adicionar Conteúdo
- [ ] Adicionar 1 prancha técnica de teste
- [ ] Adicionar 1 foto da obra
- [ ] Testar as galerias
- [ ] Verificar responsividade no celular

### Dia 3: Personalizar
- [ ] Adicionar todas as suas pranchas
- [ ] Adicionar fotos antes/durante/depois
- [ ] Atualizar informações de contato
- [ ] Revisar descrições

---

## 🔍 Onde Encontrar Ajuda

### Por Tipo de Tarefa

**Adicionar imagens:**
→ `GUIA_ADICIONAR_IMAGENS.md`

**Exemplo prático:**
→ `EXEMPLO_ADICIONAR_PRANCHA.md`

**Ver o que foi feito:**
→ `MELHORIAS_IMPLEMENTADAS.md`

**Entender pendências:**
→ `ANALISE_PENDENCIAS.md`

**Visão geral:**
→ `README.md`

---

## 💡 Dicas Rápidas

### Otimizar Imagens
Use: https://squoosh.app/
- Formato: WebP
- Qualidade: 80-85%
- Tamanho: < 2MB

### Nomenclatura
✅ `prancha-iluminacao.webp`
❌ `Prancha Iluminação.jpg`

### Categorias
- `pranchas-tecnicas`: Pranchas do projeto
- `referencias`: Fotos de referência
- `antes`: Antes da reforma
- `durante`: Obra em andamento
- `depois`: Resultado final
- `detalhes`: Close-ups

### Testar Mudanças
O servidor recarrega automaticamente!
Salve o arquivo e veja no navegador.

---

## 🆘 Problemas Comuns

### Imagem não aparece
- Verifique o caminho: `/images/nome-arquivo.webp`
- Confirme que o arquivo está em `client/public/images/`

### Site não inicia
```bash
# Reinstale as dependências
rm -rf node_modules
pnpm install
pnpm dev
```

### Mudanças não aparecem
- Salve o arquivo (`Ctrl+S` ou `Cmd+S`)
- Recarregue o navegador (`F5` ou `Cmd+R`)
- Verifique o console do navegador (F12)

---

## 📞 Próximos Passos

1. ✅ Leia este guia
2. ✅ Inicie o servidor
3. ✅ Adicione uma imagem de teste
4. ✅ Explore as galerias
5. ✅ Leia o guia completo
6. ✅ Adicione todo seu conteúdo

---

## 🎉 Pronto!

Você está pronto para usar o memorial!

**Lembre-se:**
- Consulte os guias quando precisar
- Teste sempre no navegador
- Otimize suas imagens
- Use nomes descritivos

**Bom trabalho!** 🚀

---

**Dúvidas?** Consulte `GUIA_ADICIONAR_IMAGENS.md` ou `EXEMPLO_ADICIONAR_PRANCHA.md`
