import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import { Dialog, DialogContent, DialogClose, DialogTitle } from "@/components/ui/dialog";

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  description: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
}

export function ImageGallery({ images }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("todos");
  const [zoomLevel, setZoomLevel] = useState(100);

  const categories = ["todos", ...Array.from(new Set(images.map(img => img.category)))];
  const filteredImages = selectedCategory === "todos" 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  const handleImageClick = (image: GalleryImage, index: number) => {
    setSelectedImage(image);
    setSelectedIndex(index);
    setZoomLevel(100);
  };

  const handleNext = () => {
    const nextIndex = (selectedIndex + 1) % filteredImages.length;
    setSelectedIndex(nextIndex);
    setSelectedImage(filteredImages[nextIndex]);
    setZoomLevel(100);
  };

  const handlePrev = () => {
    const prevIndex = (selectedIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedIndex(prevIndex);
    setSelectedImage(filteredImages[prevIndex]);
    setZoomLevel(100);
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 25, 300));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 25, 100));
  };

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => {
              setSelectedCategory(category);
              setSelectedIndex(0);
            }}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${selectedCategory === category ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
          >
            {category === "todos" ? "Todos" : 
              category === "pranchas-tecnicas" ? "Pranchas Técnicas" :
              category === "referencias" ? "Referências" :
              category === "antes" ? "Antes" :
              category === "durante" ? "Durante" :
              category === "depois" ? "Depois" :
              category === "detalhes" ? "Detalhes" :
              category === "antes-depois" ? "Antes e Depois" :
              category === "andamento" ? "Andamento" :
              category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredImages.map((image, index) => (
          <div
            key={image.id}
            onClick={() => handleImageClick(image, index)}
            className="group cursor-pointer overflow-hidden rounded-lg bg-muted"
          >
            <div className="relative aspect-video overflow-hidden">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-primary text-primary-foreground rounded-full p-3">
                    <ChevronRight size={24} />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-3">
              <p className="font-medium text-sm text-foreground">{image.alt}</p>
              <p className="text-xs text-muted-foreground">{image.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedImage && (
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-5xl w-full max-h-[90vh] overflow-auto">
            <DialogTitle className="sr-only">{selectedImage.alt}</DialogTitle>
            <DialogClose className="absolute right-4 top-4 z-50" />
            
            {/* Image Container with Zoom */}
            <div className="relative bg-black/5 rounded-lg overflow-hidden" style={{ height: '500px' }}>
              <div className="flex items-center justify-center h-full overflow-auto">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="rounded-lg transition-transform duration-200"
                  style={{ transform: `scale(${zoomLevel / 100})`, maxHeight: '100%', maxWidth: '100%' }}
                />
              </div>
              
              {/* Navigation Buttons */}
              <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
                <button
                  onClick={handlePrev}
                  className="bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors pointer-events-auto"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={handleNext}
                  className="bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors pointer-events-auto"
                >
                  <ChevronRight size={24} />
                </button>
              </div>

              {/* Zoom Controls */}
              <div className="absolute top-4 right-4 flex gap-2 pointer-events-auto">
                <button
                  onClick={handleZoomOut}
                  disabled={zoomLevel <= 100}
                  className="bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Diminuir zoom"
                >
                  <ZoomOut size={20} />
                </button>
                <div className="bg-black/50 text-white rounded-full px-3 py-2 text-sm font-medium">
                  {zoomLevel}%
                </div>
                <button
                  onClick={handleZoomIn}
                  disabled={zoomLevel >= 300}
                  className="bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Aumentar zoom"
                >
                  <ZoomIn size={20} />
                </button>
              </div>
            </div>

            {/* Image Info */}
            <div className="mt-4 space-y-2">
              <h3 className="font-semibold text-lg">{selectedImage.alt}</h3>
              <p className="text-muted-foreground">{selectedImage.description}</p>
              <p className="text-sm text-muted-foreground">
                Categoria: <span className="font-medium">{selectedImage.category}</span>
              </p>
              <p className="text-xs text-muted-foreground">
                Imagem {selectedIndex + 1} de {filteredImages.length}
              </p>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
