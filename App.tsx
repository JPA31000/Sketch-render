import React, { useState, useCallback, useMemo } from 'react';
import { RENDER_STYLES_2D, RENDER_STYLES_3D } from './constants';
import { generateRenderedImage } from './services/geminiService';
import { Loader } from './components/Loader';
import { UploadIcon } from './components/icons/UploadIcon';
import { DownloadIcon } from './components/icons/DownloadIcon';
import type { RenderStyle } from './types';

const Header: React.FC = () => (
  <header className="text-center p-6 border-b border-gray-700">
    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
      AI Sketch Renderer
    </h1>
    <p className="mt-2 text-lg text-gray-300">
      Transformez vos esquisses en rendus architecturaux professionnels avec Gemini.
    </p>
  </header>
);

interface ImageUploaderProps {
  onImageUpload: (file: File, base64: string) => void;
  uploadedImage: string | null;
  mode: '2d' | '3d';
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, uploadedImage, mode }) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageUpload(file, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const title = mode === '2d' ? '1. Téléchargez votre esquisse 2D' : '1. Téléchargez votre plan 2D';

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold mb-4 text-gray-100">{title}</h2>
      <label
        htmlFor="file-upload"
        className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-600 rounded-lg cursor-pointer bg-gray-700 hover:bg-gray-600 transition-colors"
      >
        {uploadedImage ? (
          <img src={uploadedImage} alt="Aperçu de l'esquisse" className="h-full w-full object-contain rounded-lg" />
        ) : (
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <UploadIcon className="w-10 h-10 mb-3 text-gray-400" />
            <p className="mb-2 text-sm text-gray-400"><span className="font-semibold">Cliquez pour choisir</span> ou glissez-déposez</p>
            <p className="text-xs text-gray-500">PNG ou JPG</p>
          </div>
        )}
        <input id="file-upload" type="file" className="hidden" accept="image/png, image/jpeg" onChange={handleFileChange} />
      </label>
    </div>
  );
};

interface StyleSelectorProps {
  selectedStyleId: string | null;
  onStyleSelect: (style: RenderStyle) => void;
  styles: RenderStyle[];
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyleId, onStyleSelect, styles }) => (
  <div className="bg-gray-800 p-6 rounded-lg shadow-lg mt-8">
    <h2 className="text-xl font-semibold mb-4 text-gray-100">2. Choisissez un style de rendu</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
      {styles.map((style) => (
        <button
          key={style.id}
          onClick={() => onStyleSelect(style)}
          className={`p-4 rounded-lg text-left transition-all duration-200 border-2 ${
            selectedStyleId === style.id
              ? 'bg-indigo-600 border-indigo-400 shadow-xl'
              : 'bg-gray-700 border-gray-600 hover:border-indigo-500 hover:bg-gray-600'
          }`}
        >
          <h3 className="font-bold text-white">{style.name}</h3>
          <p className="text-sm text-gray-300 mt-1">{style.description}</p>
        </button>
      ))}
    </div>
  </div>
);


interface ModeSelectorProps {
    onSelectMode: (mode: '2d' | '3d') => void;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({ onSelectMode }) => (
    <div className="max-w-4xl mx-auto bg-gray-800 p-8 rounded-lg shadow-2xl animate-fade-in">
        <h2 className="text-3xl font-bold text-center text-white mb-2">Que souhaitez-vous créer ?</h2>
        <p className="text-center text-gray-400 mb-8">Choisissez une option pour commencer.</p>
        <div className="grid md:grid-cols-2 gap-6">
            <button
                onClick={() => onSelectMode('2d')}
                className="p-8 rounded-lg text-center transition-all duration-300 border-2 bg-gray-700 border-gray-600 hover:border-indigo-500 hover:bg-gray-600 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-500/50"
            >
                <div className="text-5xl mb-4" role="img" aria-label="Palette d'artiste">🎨</div>
                <h3 className="text-xl font-semibold text-white">Traitement d'image 2D</h3>
                <p className="text-gray-300 mt-2">Appliquer des styles artistiques et techniques à une esquisse existante.</p>
            </button>
            <button
                onClick={() => onSelectMode('3d')}
                className="p-8 rounded-lg text-center transition-all duration-300 border-2 bg-gray-700 border-gray-600 hover:border-indigo-500 hover:bg-gray-600 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-500/50"
            >
                <div className="text-5xl mb-4" role="img" aria-label="Cube de glace">🧊</div>
                <h3 className="text-xl font-semibold text-white">Création d'image 3D</h3>
                <p className="text-gray-300 mt-2">Générer une perspective 3D à partir d'un plan ou d'une élévation 2D.</p>
            </button>
        </div>
    </div>
);


const App: React.FC = () => {
  const [mode, setMode] = useState<'2d' | '3d' | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [originalImageBase64, setOriginalImageBase64] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<RenderStyle | null>(null);
  const [generatedImageBase64, setGeneratedImageBase64] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const resetState = useCallback(() => {
    setUploadedFile(null);
    setOriginalImageBase64(null);
    setSelectedStyle(null);
    setGeneratedImageBase64(null);
    setError(null);
    setIsLoading(false);
  }, []);

  const handleSelectMode = (selectedMode: '2d' | '3d') => {
    setMode(selectedMode);
    resetState();
  };
  
  const handleBackToModeSelection = () => {
    setMode(null);
    resetState();
  };

  const handleImageUpload = useCallback((file: File, base64: string) => {
    setUploadedFile(file);
    setOriginalImageBase64(base64);
    setGeneratedImageBase64(null);
    setError(null);
  }, []);

  const handleGenerate = async () => {
    if (!uploadedFile || !originalImageBase64 || !selectedStyle) {
      setError("Veuillez télécharger une image et sélectionner un style.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedImageBase64(null);

    try {
      const base64Data = originalImageBase64.split(',')[1];
      const result = await generateRenderedImage(base64Data, uploadedFile.type, selectedStyle.prompt);
      setGeneratedImageBase64(`data:image/png;base64,${result}`);
    } catch (err: any) {
      setError(err.message || "Une erreur inattendue est survenue.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = useCallback(() => {
    if (!generatedImageBase64) return;
    const link = document.createElement('a');
    link.href = generatedImageBase64;
    const fileName = `rendu-${selectedStyle?.id || 'custom'}-${Date.now()}.png`;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [generatedImageBase64, selectedStyle]);


  const isGenerateDisabled = useMemo(() => isLoading || !originalImageBase64 || !selectedStyle, [isLoading, originalImageBase64, selectedStyle]);

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        {!mode ? (
            <ModeSelector onSelectMode={handleSelectMode} />
        ) : (
        <>
            <div className="mb-6 text-left">
                <button
                    onClick={handleBackToModeSelection}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-colors"
                >
                    &larr; Changer de mode
                </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Left Column: Controls */}
            <div>
                <ImageUploader onImageUpload={handleImageUpload} uploadedImage={originalImageBase64} mode={mode} />
                <StyleSelector 
                    selectedStyleId={selectedStyle?.id || null} 
                    onStyleSelect={setSelectedStyle}
                    styles={mode === '2d' ? RENDER_STYLES_2D : RENDER_STYLES_3D}
                />
            </div>

            {/* Right Column: Action & Result */}
            <div className="flex flex-col">
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex-grow flex flex-col">
                <h2 className="text-xl font-semibold mb-4 text-gray-100">3. Générez votre rendu</h2>
                <div className="flex-grow bg-gray-900 rounded-lg p-4 flex items-center justify-center min-h-[300px] md:min-h-[400px]">
                    {isLoading ? (
                    <Loader />
                    ) : generatedImageBase64 ? (
                    <div className="relative group w-full h-full flex items-center justify-center">
                        <img src={generatedImageBase64} alt="Rendu généré" className="max-h-full max-w-full object-contain rounded-md" />
                        <button
                        onClick={handleDownload}
                        className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-opacity-75 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-white"
                        aria-label="Télécharger l'image"
                        >
                        <DownloadIcon className="w-6 h-6" />
                        </button>
                    </div>
                    ) : (
                    <div className="text-center text-gray-500">
                        <p>Le résultat apparaîtra ici.</p>
                        <p className="text-sm">Prêt à transformer votre vision ?</p>
                    </div>
                    )}
                </div>
                
                {error && (
                    <div className="mt-4 p-3 bg-red-900 border border-red-700 text-red-200 rounded-md text-center">
                    {error}
                    </div>
                )}

                <button
                    onClick={handleGenerate}
                    disabled={isGenerateDisabled}
                    className="w-full mt-6 py-3 px-6 text-lg font-semibold rounded-lg transition-all duration-300 ease-in-out
                    bg-indigo-600 text-white
                    enabled:hover:bg-indigo-500 enabled:shadow-lg enabled:shadow-indigo-600/30
                    disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                    {isLoading ? 'Génération...' : 'Générer le rendu'}
                </button>
                </div>
            </div>
            </div>
        </>
        )}
      </main>
      <footer className="text-center p-4 mt-8 text-gray-500 text-sm">
        <p>Propulsé par Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;
