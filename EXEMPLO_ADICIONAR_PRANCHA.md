# Exemplo Prático: Adicionar Prancha de Iluminação

Este é um guia passo a passo para adicionar uma nova prancha ao memorial.

## Cenário

Você criou uma prancha de iluminação no AutoCAD/Revit e quer adicioná-la ao memorial online.

## Passo a Passo

### 1️⃣ Preparar a Imagem

**Exportar do CAD:**
- Exporte a prancha como PNG ou JPG em alta resolução (mínimo 1920x1080px)
- Use fundo branco para melhor visualização

**Otimizar:**
- Acesse: https://squoosh.app/
- Faça upload da imagem
- Escolha formato WebP (melhor compressão)
- Ajuste qualidade para 80-85%
- Baixe o arquivo otimizado

**Renomear:**
- Nome sugerido: `prancha-iluminacao.webp`
- Sem espaços, sem caracteres especiais
- Use apenas letras minúsculas e hífens

### 2️⃣ Adicionar ao Projeto

**Copiar arquivo:**
```bash
# Copie a imagem para a pasta de imagens do projeto
cp prancha-iluminacao.webp memorial-casa-j04/client/public/images/
```

Ou simplesmente arraste o arquivo para a pasta:
```
memorial-casa-j04/client/public/images/prancha-iluminacao.webp
```

### 3️⃣ Editar o Código

**Abrir arquivo:**
```
memorial-casa-j04/client/src/pages/Gallery.tsx
```

**Localizar o array `galleryImages`** (linha ~5):

```typescript
const galleryImages = [
  // Pranchas Técnicas Principais
  {
    id: "prancha-demo",
    src: "/images/prancha-demo.webp",
    alt: "Prancha de Demolição e Construção",
    category: "pranchas-tecnicas",
    description: "Planta baixa com indicação de áreas de demolição..."
  },
  // ... outras pranchas
```

**Adicionar nova prancha** (após as existentes):

```typescript
  {
    id: "prancha-iluminacao",
    src: "/images/prancha-iluminacao.webp",
    alt: "Prancha de Iluminação",
    category: "pranchas-tecnicas",
    description: "Projeto luminotécnico completo com especificação de pontos de luz, arandelas, balizadores e LED linear. Inclui circuitos elétricos e potências."
  },
```

**Resultado completo:**

```typescript
const galleryImages = [
  // Pranchas Técnicas Principais
  {
    id: "prancha-demo",
    src: "/images/prancha-demo.webp",
    alt: "Prancha de Demolição e Construção",
    category: "pranchas-tecnicas",
    description: "Planta baixa com indicação de áreas de demolição, construção e reforma. Inclui detalhes de estrutura e acabamentos."
  },
  {
    id: "prancha-elevacoes",
    src: "/images/prancha-elevacoes.webp",
    alt: "Prancha de Elevações",
    category: "pranchas-tecnicas",
    description: "Vistas frontal, lateral e fundos da casa com detalhes de fachada, iluminação e acabamentos. Inclui isométricas do projeto."
  },
  {
    id: "prancha-medidas",
    src: "/images/prancha-medidas.webp",
    alt: "Prancha de Medidas e Detalhes",
    category: "pranchas-tecnicas",
    description: "Detalhes técnicos, medidas, especificações de materiais e acabamentos. Inclui plantas de gourmet e estrutura."
  },
  {
    id: "prancha-iluminacao",
    src: "/images/prancha-iluminacao.webp",
    alt: "Prancha de Iluminação",
    category: "pranchas-tecnicas",
    description: "Projeto luminotécnico completo com especificação de pontos de luz, arandelas, balizadores e LED linear. Inclui circuitos elétricos e potências."
  },
  
  // Fotos de Referência
  // ...
];
```

### 4️⃣ Salvar e Testar

**Salvar o arquivo:**
- Pressione `Ctrl+S` (Windows/Linux) ou `Cmd+S` (Mac)

**Verificar no navegador:**
- O servidor de desenvolvimento recarrega automaticamente
- Acesse: http://localhost:5173/galeria
- Verifique se a nova prancha aparece
- Clique nela para testar o zoom
- Teste o filtro "Pranchas Técnicas"

### 5️⃣ Verificar Resultado

**Checklist:**
- [ ] Imagem aparece na galeria
- [ ] Título está correto
- [ ] Descrição está legível
- [ ] Zoom funciona corretamente
- [ ] Filtro "Pranchas Técnicas" inclui a nova prancha
- [ ] Navegação entre imagens funciona
- [ ] Layout responsivo está correto (teste no celular)

## 🎯 Dicas Importantes

### Descrição Efetiva

Escreva descrições que ajudem o cliente e o mestre de obra:

✅ **BOM:**
```
"Projeto luminotécnico completo com especificação de pontos de luz, 
arandelas, balizadores e LED linear. Inclui circuitos elétricos e potências."
```

❌ **RUIM:**
```
"Prancha de iluminação"
```

### Categorias Disponíveis

- `pranchas-tecnicas`: Para pranchas técnicas do projeto
- `referencias`: Para fotos de referência de materiais
- `antes`: Fotos antes da reforma
- `durante`: Obra em andamento
- `depois`: Resultado final
- `detalhes`: Detalhes construtivos

### Tamanho e Qualidade

- **Tamanho ideal:** 1920x1080px a 2560x1440px
- **Formato:** WebP (melhor) ou JPG
- **Peso máximo:** 1-2 MB por imagem
- **Qualidade:** 80-85% no Squoosh

### Nomenclatura

✅ **CORRETO:**
- `prancha-iluminacao.webp`
- `prancha-pisos-terreo.webp`
- `prancha-hidraulica-gourmet.webp`

❌ **ERRADO:**
- `Prancha Iluminação.webp` (espaços e maiúsculas)
- `prancha iluminação.jpg` (espaços)
- `PRANCHA_ILUMINACAO.PNG` (maiúsculas e underscores)

## 🔄 Adicionar Múltiplas Pranchas

Se você tem várias pranchas para adicionar:

```typescript
const galleryImages = [
  // Pranchas existentes...
  
  // Novas pranchas
  {
    id: "prancha-iluminacao",
    src: "/images/prancha-iluminacao.webp",
    alt: "Prancha de Iluminação",
    category: "pranchas-tecnicas",
    description: "Projeto luminotécnico completo..."
  },
  {
    id: "prancha-pisos",
    src: "/images/prancha-pisos.webp",
    alt: "Prancha de Pisos",
    category: "pranchas-tecnicas",
    description: "Layout de pisos por ambiente..."
  },
  {
    id: "prancha-hidraulica",
    src: "/images/prancha-hidraulica.webp",
    alt: "Prancha Hidráulica",
    category: "pranchas-tecnicas",
    description: "Projeto hidráulico com pontos de água..."
  },
];
```

## 🆘 Problemas Comuns

### Imagem não aparece

**Problema:** Caminho errado
**Solução:** Verifique se o arquivo está em `client/public/images/` e o `src` está correto

### Imagem muito grande

**Problema:** Página lenta para carregar
**Solução:** Otimize a imagem no Squoosh (https://squoosh.app/)

### Descrição cortada

**Problema:** Texto muito longo
**Solução:** Mantenha descrições entre 100-200 caracteres

### Filtro não funciona

**Problema:** Categoria errada
**Solução:** Use exatamente: `pranchas-tecnicas`, `referencias`, etc.

## 📚 Próximos Passos

Depois de adicionar pranchas, você pode:

1. **Adicionar fotos da obra** - Veja `PhotoGallery.tsx`
2. **Personalizar categorias** - Edite `ImageGallery.tsx`
3. **Adicionar fornecedores** - Edite seção `suppliers` em `Gallery.tsx`
4. **Criar nova galeria** - Siga modelo em `GUIA_ADICIONAR_IMAGENS.md`

---

**Dúvidas?** Consulte o arquivo `GUIA_ADICIONAR_IMAGENS.md` para mais detalhes.
