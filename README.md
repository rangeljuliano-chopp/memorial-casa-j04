# Memorial Descritivo - Casa J-04

Sistema web interativo para apresentação de memorial descritivo de reforma residencial, incluindo cronograma, orçamentos, pranchas técnicas e galerias de fotos.

## 🏗️ Características

### Páginas Implementadas

1. **Home** (`/`)
   - Memorial descritivo completo com 8 seções
   - Sistema de abas para navegação
   - Características detalhadas por área
   - Links de acesso rápido

2. **Cronograma** (`/cronograma`)
   - Timeline interativo de 5 fases
   - 65 dias úteis de duração total
   - Detalhamento de tarefas por fase
   - Fatores de risco e recomendações

3. **Galeria de Pranchas** (`/galeria`)
   - Pranchas técnicas do projeto
   - Fotos de referência
   - Fornecedores de materiais
   - Especificações técnicas
   - Sistema de filtros por categoria

4. **Galeria Gourmet** (`/galeria-gourmet`)
   - Fotos da área gourmet
   - Sistema de legendas editáveis
   - Adicionar/remover fotos
   - Zoom e navegação

5. **Galeria de Fotos** (`/galeria-fotos`) ⭐ **NOVO**
   - Fotos antes, durante e depois da obra
   - Detalhes construtivos
   - Sistema de categorias
   - Instruções de uso integradas

### Componentes

- **BudgetTable**: Tabelas de orçamento por etapa
- **ImageGallery**: Galeria de imagens com zoom e filtros
- **GourmetGallery**: Galeria editável com legendas
- **EditableTimeline**: Cronograma interativo
- **WhatsAppButton**: Botão flutuante de contato
- **DownloadSection**: Seção de downloads

## 🎨 Design System

- **Estratégia Visual**: "Professional Clarity"
- **Cores**: Azul profissional (#2563EB) + tons neutros
- **Tipografia**: Poppins (títulos) + Inter (corpo)
- **Framework UI**: shadcn/ui + TailwindCSS
- **Responsivo**: Mobile-first design

## 📁 Estrutura do Projeto

```
memorial-casa-j04/
├── client/
│   ├── public/
│   │   └── images/              # Imagens do projeto
│   │       ├── prancha-*.webp   # Pranchas técnicas
│   │       ├── facade-detail.jpg
│   │       ├── gourmet-area.jpg
│   │       └── hero-reform.jpg
│   └── src/
│       ├── components/          # Componentes reutilizáveis
│       │   ├── ui/             # Componentes shadcn/ui
│       │   ├── BudgetTable.tsx
│       │   ├── ImageGallery.tsx
│       │   ├── GourmetGallery.tsx
│       │   └── ...
│       ├── pages/              # Páginas da aplicação
│       │   ├── Home.tsx
│       │   ├── Gallery.tsx
│       │   ├── PhotoGallery.tsx  # ⭐ NOVO
│       │   ├── GourmetGallery.tsx
│       │   └── Schedule.tsx
│       └── App.tsx
├── DESIGN_STRATEGY.md          # Estratégia de design
├── GUIA_ADICIONAR_IMAGENS.md   # ⭐ Guia de uso
├── ANALISE_PENDENCIAS.md       # Análise do projeto
└── README.md                   # Este arquivo
```

## 🚀 Como Usar

### Instalação

```bash
# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm dev

# Build para produção
pnpm build
```

### Adicionar Novas Imagens

Consulte o arquivo **`GUIA_ADICIONAR_IMAGENS.md`** para instruções detalhadas sobre:
- Como adicionar pranchas técnicas
- Como adicionar fotos da obra
- Como criar novas galerias
- Otimização de imagens
- Nomenclatura e organização

### Adicionar Novas Pranchas

1. Coloque a imagem em `client/public/images/`
2. Edite `client/src/pages/Gallery.tsx`
3. Adicione novo objeto no array `galleryImages`:

```typescript
{
  id: "prancha-iluminacao",
  src: "/images/prancha-iluminacao.webp",
  alt: "Prancha de Iluminação",
  category: "pranchas-tecnicas",
  description: "Projeto luminotécnico completo..."
}
```

### Adicionar Fotos da Obra

1. Coloque as fotos em `client/public/images/`
2. Edite `client/src/pages/PhotoGallery.tsx`
3. Descomente as seções ou adicione novas fotos

## 📊 Categorias de Imagens

### Galeria de Pranchas
- `pranchas-tecnicas`: Pranchas técnicas do projeto
- `referencias`: Fotos de referência de materiais

### Galeria de Fotos
- `antes`: Fotos antes da reforma
- `durante`: Obra em andamento
- `depois`: Resultado final
- `detalhes`: Detalhes construtivos

## 🔧 Tecnologias

- **Frontend**: React + TypeScript
- **Roteamento**: Wouter
- **Estilização**: TailwindCSS
- **Componentes**: shadcn/ui
- **Build**: Vite
- **Gerenciador**: pnpm

## 📝 Pendências

### Dados Faltantes
- [ ] Valores de orçamento (33 itens zerados)
- [ ] Metragens exatas de algumas áreas
- [ ] Especificações de materiais genéricos

### Melhorias Futuras
- [ ] Calculadora de orçamento interativa
- [ ] Sistema de progresso da obra
- [ ] Exportação de relatórios em PDF
- [ ] Mais detalhamento técnico (NBR)
- [ ] Galeria de fornecedores expandida

## 📞 Contato

WhatsApp: (55) 55981526190

## 📄 Licença

Projeto privado - Casa J-04

---

**Última atualização:** 20/01/2026
**Versão:** 2.0 - Com galeria de fotos expandida
