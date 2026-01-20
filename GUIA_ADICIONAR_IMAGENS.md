# Guia: Como Adicionar Novas Imagens e Pranchas ao Memorial

## 📁 Estrutura Atual

O projeto possui duas galerias principais:

### 1. **Galeria de Pranchas Técnicas** (`/galeria`)
- **Arquivo:** `client/src/pages/Gallery.tsx`
- **Imagens atuais:** 3 pranchas técnicas
- **Pasta de imagens:** `client/public/images/`

### 2. **Galeria Gourmet** (`/galeria-gourmet`)
- **Arquivo:** `client/src/pages/GourmetGallery.tsx`
- **Imagens de referência da área gourmet**

---

## 🖼️ Imagens Existentes

Atualmente na pasta `client/public/images/`:
- ✅ `prancha-demo.webp` (1.2 MB)
- ✅ `prancha-elevacoes.webp` (715 KB)
- ✅ `prancha-medidas.webp` (614 KB)
- ✅ `facade-detail.jpg` (2.1 MB)
- ✅ `gourmet-area.jpg` (2.7 MB)
- ✅ `hero-reform.jpg` (273 KB)

---

## ➕ Como Adicionar Novas Pranchas

### Passo 1: Adicionar a Imagem

1. Coloque sua nova imagem na pasta: `client/public/images/`
2. Formatos recomendados: `.webp`, `.jpg`, `.png`
3. Nome sugerido: `prancha-[nome-descritivo].webp`

**Exemplo:**
```bash
client/public/images/prancha-iluminacao.webp
client/public/images/prancha-hidraulica.webp
client/public/images/prancha-eletrica.webp
```

### Passo 2: Editar o Arquivo Gallery.tsx

Abra o arquivo `client/src/pages/Gallery.tsx` e adicione o novo item no array `galleryImages`:

```typescript
const galleryImages = [
  // Pranchas existentes...
  {
    id: "prancha-demo",
    src: "/images/prancha-demo.webp",
    alt: "Prancha de Demolição e Construção",
    category: "pranchas",
    description: "Planta baixa com indicação de áreas de demolição..."
  },
  
  // ADICIONE AQUI SUA NOVA PRANCHA:
  {
    id: "prancha-iluminacao",
    src: "/images/prancha-iluminacao.webp",
    alt: "Prancha de Iluminação",
    category: "pranchas",
    description: "Projeto elétrico e de iluminação com posicionamento de pontos de luz, arandelas e balizadores."
  }
];
```

### Passo 3: Categorias Disponíveis

Você pode organizar as imagens por categoria:
- `"pranchas"` - Pranchas técnicas
- `"fotos"` - Fotos da obra
- `"referencias"` - Imagens de referência
- `"detalhes"` - Detalhes construtivos

O sistema cria filtros automaticamente baseado nas categorias usadas.

---

## 🎨 Como Adicionar Imagens à Galeria Gourmet

### Passo 1: Adicionar Imagens

Coloque as imagens na pasta `client/public/images/`

### Passo 2: Editar GourmetGallery.tsx

Abra `client/src/pages/GourmetGallery.tsx` e adicione no array de imagens:

```typescript
const gourmetImages = [
  {
    id: "gourmet-1",
    src: "/images/gourmet-piso.jpg",
    alt: "Piso em Madeira - Área Gourmet",
    category: "acabamentos",
    description: "Piso em madeira natural com acabamento especial.",
    legend: "Piso: Madeira Natural 20m²"
  }
];
```

---

## 📊 Criando Novas Categorias de Galeria

Se você quiser criar uma nova galeria (ex: "Galeria de Iluminação"), siga este modelo:

### 1. Criar novo arquivo de página

Crie `client/src/pages/LightingGallery.tsx`:

```typescript
import { ImageGallery } from "@/components/ImageGallery";
import { ArrowLeft, Lightbulb } from "lucide-react";
import { Link } from "wouter";

const lightingImages = [
  {
    id: "luz-1",
    src: "/images/iluminacao-fachada.jpg",
    alt: "Iluminação de Fachada",
    category: "externa",
    description: "Sistema de iluminação LED para fachada frontal"
  },
  {
    id: "luz-2",
    src: "/images/iluminacao-gourmet.jpg",
    alt: "Iluminação Gourmet",
    category: "interna",
    description: "Spots e pendentes para área gourmet"
  }
];

export default function LightingGallery() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary/10 border-b">
        <div className="container py-8">
          <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4">
            <ArrowLeft size={20} />
            Voltar
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-2">Galeria de Iluminação</h1>
          <p className="text-muted-foreground">
            Projeto de iluminação completo da Casa J-04
          </p>
        </div>
      </div>

      <section className="container py-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">Iluminação do Projeto</h2>
        <ImageGallery images={lightingImages} />
      </section>
    </div>
  );
}
```

### 2. Adicionar rota no App.tsx

Edite `client/src/App.tsx` e adicione a nova rota:

```typescript
import LightingGallery from "@/pages/LightingGallery";

// Dentro do componente:
<Route path="/galeria-iluminacao" component={LightingGallery} />
```

### 3. Adicionar link na página principal

Edite `client/src/pages/Home.tsx` e adicione o card de acesso rápido:

```typescript
<Link href="/galeria-iluminacao" className="p-4 bg-white border border-border rounded-lg hover:border-primary transition-colors">
  <Lightbulb className="text-primary mb-2" size={24} />
  <p className="font-medium text-sm text-foreground">Iluminação</p>
  <p className="text-xs text-muted-foreground">Projeto Luminotécnico</p>
</Link>
```

---

## 🎯 Sugestões de Novas Pranchas

Baseado no memorial, você pode criar pranchas para:

1. **Prancha de Iluminação**
   - Pontos de luz
   - Especificações de luminárias
   - Circuitos elétricos

2. **Prancha de Pisos**
   - Layout de pisos por ambiente
   - Especificações de materiais
   - Detalhes de execução

3. **Prancha de Churrasqueira**
   - Detalhes construtivos
   - Sistema de drenagem
   - Acabamentos

4. **Prancha de Fachada**
   - Elevações detalhadas
   - Especificações de revestimentos
   - Detalhes de fixação

5. **Prancha Hidráulica**
   - Pontos de água
   - Drenagem
   - Impermeabilização

6. **Prancha de Demolição**
   - Áreas a demolir
   - Sequência de demolição
   - Proteções necessárias

---

## 💡 Dicas Importantes

### Otimização de Imagens

Para melhor performance, otimize suas imagens antes de adicionar:

```bash
# Converter para WebP (menor tamanho)
# Use ferramentas online ou:
# https://squoosh.app/
# https://tinypng.com/
```

### Tamanhos Recomendados

- **Pranchas técnicas:** 1920x1080px ou maior
- **Fotos de referência:** 1200x800px
- **Detalhes:** 800x600px
- **Formato:** WebP para melhor compressão

### Nomenclatura

Use nomes descritivos e sem espaços:
- ✅ `prancha-iluminacao-fachada.webp`
- ✅ `foto-gourmet-antes.jpg`
- ❌ `Prancha Iluminação Fachada.webp`
- ❌ `foto gourmet antes.jpg`

---

## 🚀 Testando as Alterações

Após adicionar novas imagens:

1. Salve os arquivos
2. O servidor de desenvolvimento recarrega automaticamente
3. Acesse a galeria no navegador
4. Verifique se as imagens aparecem corretamente
5. Teste os filtros de categoria
6. Teste o zoom e navegação

---

## 📝 Checklist de Adição

- [ ] Imagem otimizada e na pasta `client/public/images/`
- [ ] Nome do arquivo sem espaços e descritivo
- [ ] Objeto adicionado ao array `galleryImages`
- [ ] ID único definido
- [ ] Caminho correto em `src`
- [ ] Descrição clara e informativa
- [ ] Categoria apropriada
- [ ] Testado no navegador

---

**Última atualização:** 20/01/2026
