import { ImageGallery } from "@/components/ImageGallery";
import { ArrowLeft, MapPin, Phone, Globe } from "lucide-react";
import { Link } from "wouter";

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
  
  // Fotos de Referência
  {
    id: "facade-detail",
    src: "/images/facade-detail.jpg",
    alt: "Detalhe de Fachada",
    category: "referencias",
    description: "Referência de acabamento em Pedra Puglia para fachada frontal. Textura e padrão de aplicação."
  },
  {
    id: "gourmet-area",
    src: "/images/gourmet-area.jpg",
    alt: "Área Gourmet - Referência",
    category: "referencias",
    description: "Imagem de referência para área gourmet com churrasqueira, bancada e iluminação integrada."
  },
  {
    id: "piscina-referencia",
    src: "/images/piscina-referencia.png",
    alt: "Área Piscina - Referência",
    category: "referencias",
    description: "Imagem de referência para área de piscina com paisagismo, iluminação e integração com área gourmet."
  },
  
  // Adicione mais pranchas aqui seguindo o modelo:
  // {
  //   id: "prancha-iluminacao",
  //   src: "/images/prancha-iluminacao.webp",
  //   alt: "Prancha de Iluminação",
  //   category: "pranchas-tecnicas",
  //   description: "Projeto luminotécnico completo com especificação de pontos de luz, arandelas e balizadores."
  // },
  // {
  //   id: "prancha-pisos",
  //   src: "/images/prancha-pisos.webp",
  //   alt: "Prancha de Pisos",
  //   category: "pranchas-tecnicas",
  //   description: "Layout de pisos por ambiente com especificações de materiais e detalhes de execução."
  // },
  // {
  //   id: "prancha-hidraulica",
  //   src: "/images/prancha-hidraulica.webp",
  //   alt: "Prancha Hidráulica",
  //   category: "pranchas-tecnicas",
  //   description: "Projeto hidráulico com pontos de água, drenagem e impermeabilização."
  // },
  // {
  //   id: "foto-antes-1",
  //   src: "/images/foto-antes-1.jpg",
  //   alt: "Fachada - Antes da Reforma",
  //   category: "antes-depois",
  //   description: "Estado original da fachada frontal antes do início das obras."
  // },
  // {
  //   id: "foto-durante-1",
  //   src: "/images/foto-durante-1.jpg",
  //   alt: "Obra em Andamento",
  //   category: "andamento",
  //   description: "Registro do andamento da obra - fase de construção civil."
  // }
];

const suppliers = [
  {
    id: "attuale",
    name: "Attuale Casa e Conceito",
    category: "Revestimentos em Pedra",
    address: "Santa Maria - RS",
    phone: "(55) 3026-8890",
    website: "https://www.attualecasaeconceito.com.br/",
    description: "Especializada em revestimentos, pedras naturais, tijolinhos e bricks. Ideal para Pedra Puglia e acabamentos.",
    materials: ["Pedra Puglia", "Pedras Naturais", "Revestimentos"]
  },
  {
    id: "amauri",
    name: "Amauri Pedras",
    category: "Comércio de Pedras",
    address: "Santa Maria - RS",
    phone: "(55) 99845-5079",
    website: "https://www.facebook.com/amauripedras/",
    description: "Fornecedor de pedras naturais com orçamento gratuito. Especializado em Pedra Lavada e acabamentos.",
    materials: ["Pedra Lavada", "Pedras Naturais"]
  },
  {
    id: "marmores-alvorada",
    name: "Mármores e Granitos Alvorada",
    category: "Marmoraria",
    address: "R. Ana Neri, 541 - Santa Maria - RS",
    phone: "(55) 3212-2877",
    website: "https://www.instagram.com/marmoresalvorada/",
    description: "Mais de 70 anos de tradição em marmoraria. Fornece pedras e acabamentos para reforma.",
    materials: ["Pedras Naturais", "Mármores", "Granitos"]
  },
  {
    id: "jrmiollo",
    name: "JRMiollo Ferragem e Material de Construção",
    category: "Materiais Gerais",
    address: "Santa Maria - RS",
    phone: "(55) 3026-8890",
    website: "https://jrmiolloferragem.com.br/",
    description: "Maior variedade em ferragens, material elétrico, hidráulica e EPIs. Para estrutura e acabamentos.",
    materials: ["Material Elétrico", "Hidráulica", "Ferragens"]
  },
  {
    id: "bmk-iluminacao",
    name: "BMK Iluminação",
    category: "Iluminação LED",
    address: "Av. Presidente Vargas, 1263 - Santa Maria - RS",
    phone: "(55) 3026-8890",
    website: "https://bmkiluminacao.com.br/",
    description: "Especializada em iluminação LED e decorativa. Ideal para arandelas, balizadores e LED linear.",
    materials: ["Iluminação LED", "Arandelas", "Balizadores"]
  },
  {
    id: "jkl-iluminacao",
    name: "JKL Iluminação",
    category: "Iluminação",
    address: "Santa Maria - RS",
    phone: "(55) 99999-9999",
    website: "https://www.facebook.com/JKL.iluminacao/",
    description: "Ilumine seu ambiente com estilo. Fornecedor de soluções em iluminação moderna.",
    materials: ["Iluminação", "LED", "Decorativa"]
  },
  {
    id: "alfa-atacarejo",
    name: "Alfa Atacarejo da Construção",
    category: "Materiais de Construção",
    address: "Rodovia BR 158, Lj 889 - Santa Maria - RS",
    phone: "(55) 99911-2564",
    website: "https://www.facebook.com/alfaacatarejodaconstrucao/",
    description: "Ampla variedade de materiais de construção com promoções semanais.",
    materials: ["Pisos", "Materiais Gerais", "Acabamentos"]
  },
  {
    id: "dallasta",
    name: "Dallasta Materiais de Construção",
    category: "Materiais Gerais",
    address: "Santa Maria - RS",
    phone: "(55) 99976-8427",
    website: "https://dallasta.com.br/",
    description: "Materiais de construção com atendimento por WhatsApp e aprovação rápida de pedidos.",
    materials: ["Materiais Gerais", "Construção"]
  }
];

export default function Gallery() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary/10 border-b">
        <div className="container py-8">
          <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4">
            <ArrowLeft size={20} />
            Voltar
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-2">Pranchas Técnicas e Fornecedores</h1>
          <p className="text-muted-foreground">
            Visualize as pranchas do projeto e encontre fornecedores de materiais em Santa Maria - RS
          </p>
        </div>
      </div>

      {/* Gallery Content */}
      <section className="container py-12">
        <h2 className="text-2xl font-bold text-foreground mb-6">Pranchas Técnicas</h2>
        <ImageGallery images={galleryImages} />
      </section>

      {/* Suppliers Section */}
      <section className="bg-muted/50 border-t py-12">
        <div className="container">
          <h2 className="text-2xl font-bold text-foreground mb-8">Fornecedores de Materiais em Santa Maria - RS</h2>
          <p className="text-muted-foreground mb-8">
            Abaixo estão os principais fornecedores de materiais especificados no projeto. Consulte-os para cotações e disponibilidade.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {suppliers.map(supplier => (
              <div key={supplier.id} className="border rounded-lg p-6 bg-background hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">{supplier.name}</h3>
                    <p className="text-sm text-primary font-medium">{supplier.category}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin size={16} className="text-primary" />
                    <span>{supplier.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone size={16} className="text-primary" />
                    <a href={`tel:${supplier.phone}`} className="hover:text-primary transition-colors">
                      {supplier.phone}
                    </a>
                  </div>
                  {supplier.website && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Globe size={16} className="text-primary" />
                      <a 
                        href={supplier.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors truncate"
                      >
                        Acessar site
                      </a>
                    </div>
                  )}
                </div>

                <p className="text-sm text-muted-foreground mb-4">{supplier.description}</p>

                <div className="flex flex-wrap gap-2">
                  {supplier.materials.map(material => (
                    <span 
                      key={material}
                      className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
                    >
                      {material}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Specifications */}
      <section className="container py-12">
        <h2 className="text-2xl font-bold text-foreground mb-8">Especificações de Materiais</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="border rounded-lg p-6">
            <h3 className="font-semibold text-lg text-foreground mb-2">Pedra Puglia 30x60cm</h3>
            <p className="text-sm text-muted-foreground mb-3">Fornecedor: Castelatto</p>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>✓ Revestimento de fachada frontal e lateral</li>
              <li>✓ Textura natural com acabamento rústico</li>
              <li>✓ Tons quentes de bege e creme</li>
              <li>✓ Durabilidade: 50+ anos</li>
              <li>✓ Resistência a intempéries e UV</li>
            </ul>
            <p className="text-xs text-muted-foreground mt-4">
              Consulte fornecedores especializados em revestimentos para melhor preço e disponibilidade.
            </p>
          </div>

          <div className="border rounded-lg p-6">
            <h3 className="font-semibold text-lg text-foreground mb-2">Pedra Lavada - Brita Zero</h3>
            <p className="text-sm text-muted-foreground mb-3">Para Rampa e Acessos</p>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>✓ Piso em pedra natural com granulometria fina</li>
              <li>✓ Tons naturais cinza e bege</li>
              <li>✓ Acabamento antiderrapante</li>
              <li>✓ Ideal para áreas de circulação</li>
              <li>✓ Fácil manutenção e limpeza</li>
            </ul>
            <p className="text-xs text-muted-foreground mt-4">
              Disponível em marmorarias e lojas de pedras naturais em Santa Maria.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="bg-primary/5 border-t py-12">
        <div className="container text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Precisa de Ajuda?</h2>
          <p className="text-muted-foreground mb-6">
            Entre em contato conosco pelo WhatsApp para dúvidas sobre fornecedores ou especificações de materiais.
          </p>
          <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
            Voltar ao Memorial
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 border-t">
        <div className="container py-8 text-center text-sm text-muted-foreground">
          <p>Memorial Descritivo - Casa J-04 | Pranchas Técnicas e Fornecedores de Materiais em Santa Maria - RS</p>
        </div>
      </footer>
    </div>
  );
}
