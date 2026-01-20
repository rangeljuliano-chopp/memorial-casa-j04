import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Plus, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogClose, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface GourmetImage {
  id: string;
  src: string;
  caption: string;
}

export function GourmetGallery() {
  const [images, setImages] = useState<GourmetImage[]>([
    {
      id: "1",
      src: "/placeholder-gourmet-1.jpg",
      caption: "Área Gourmet - Vista Geral"
    },
    {
      id: "2",
      src: "/placeholder-gourmet-2.jpg",
      caption: "Churrasqueira com Pingadeiras"
    },
    {
      id: "3",
      src: "/placeholder-gourmet-3.jpg",
      caption: "Bancada em Granito Escovado Preto"
    }
  ]);

  const [selectedImage, setSelectedImage] = useState<GourmetImage | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [editCaption, setEditCaption] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const handleImageClick = (image: GourmetImage, index: number) => {
    setSelectedImage(image);
    setSelectedIndex(index);
    setEditCaption(image.caption);
    setZoomLevel(100);
  };

  const handleNext = () => {
    const nextIndex = (selectedIndex + 1) % images.length;
    setSelectedIndex(nextIndex);
    setSelectedImage(images[nextIndex]);
    setEditCaption(images[nextIndex].caption);
    setZoomLevel(100);
  };

  const handlePrev = () => {
    const prevIndex = (selectedIndex - 1 + images.length) % images.length;
    setSelectedIndex(prevIndex);
    setSelectedImage(images[prevIndex]);
    setEditCaption(images[prevIndex].caption);
    setZoomLevel(100);
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 25, 300));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 25, 100));
  };

  const handleSaveCaption = () => {
    if (selectedImage) {
      setImages(images.map(img =>
        img.id === selectedImage.id
          ? { ...img, caption: editCaption }
          : img
      ));
      setSelectedImage({ ...selectedImage, caption: editCaption });
      setIsEditing(false);
    }
  };

  const handleDeleteImage = (id: string) => {
    const newImages = images.filter(img => img.id !== id);
    setImages(newImages);
    if (selectedImage?.id === id) {
      setSelectedImage(null);
    }
  };

  const handleAddImage = () => {
    const newId = String(Math.max(...images.map(img => parseInt(img.id)), 0) + 1);
    const newImage: GourmetImage = {
      id: newId,
      src: "/placeholder-gourmet-new.jpg",
      caption: "Nova Imagem - Clique para editar legenda"
    };
    setImages([...images, newImage]);
  };

  return (
    <div className="space-y-6">
      {/* Header com Botão Adicionar */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Galeria Gourmet</h3>
        <Button
          onClick={handleAddImage}
          className="flex items-center gap-2"
          size="sm"
        >
          <Plus size={16} />
          Adicionar Foto
        </Button>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((image, index) => (
          <div
            key={image.id}
            className="group cursor-pointer overflow-hidden rounded-lg bg-muted border border-border hover:border-primary transition-colors"
          >
            <div
              onClick={() => handleImageClick(image, index)}
              className="relative aspect-video overflow-hidden"
            >
              <img
                src={image.src}
                alt={image.caption}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-primary text-primary-foreground rounded-full p-3">
                    <ZoomIn size={24} />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-3 space-y-2">
              <p className="font-medium text-sm text-foreground line-clamp-2">{image.caption}</p>
              <button
                onClick={() => handleDeleteImage(image.id)}
                className="flex items-center gap-1 text-xs text-destructive hover:text-destructive/80 transition-colors"
              >
                <Trash2 size={14} />
                Remover
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedImage && (
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-5xl w-full max-h-[90vh] overflow-auto">
            <DialogTitle className="sr-only">{selectedImage.caption}</DialogTitle>
            <DialogClose className="absolute right-4 top-4 z-50" />

            {/* Image Container with Zoom */}
            <div className="relative bg-black/5 rounded-lg overflow-hidden" style={{ height: '500px' }}>
              <div className="flex items-center justify-center h-full overflow-auto">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.caption}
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

            {/* Caption Editor */}
            <div className="mt-4 space-y-3">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Legenda</label>
                {isEditing ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={editCaption}
                      onChange={(e) => setEditCaption(e.target.value)}
                      className="flex-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Digite a legenda da imagem"
                    />
                    <Button
                      onClick={handleSaveCaption}
                      size="sm"
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Salvar
                    </Button>
                    <Button
                      onClick={() => {
                        setIsEditing(false);
                        setEditCaption(selectedImage.caption);
                      }}
                      size="sm"
                      variant="outline"
                    >
                      Cancelar
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <p className="text-sm text-foreground">{selectedImage.caption}</p>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="text-xs text-primary hover:text-primary/80 transition-colors font-medium"
                    >
                      Editar
                    </button>
                  </div>
                )}
              </div>

              <p className="text-xs text-muted-foreground">
                Imagem {selectedIndex + 1} de {images.length}
              </p>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
