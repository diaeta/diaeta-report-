'use client';

import { useState, useRef } from 'react';
import { Upload, Loader2, FileText, AlertCircle } from 'lucide-react';
import { useReportStore } from '@/lib/store/reportStore';
import { extractPDFAction } from '@/app/actions/extract-pdf';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function PdfUpload() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const {
    pdfFile,
    setPdfFile,
    setExtractedBodyComposition,
    isExtractingPdf,
    setIsExtractingPdf,
    extractionError,
    setExtractionError,
  } = useReportStore();

  const handleFileSelect = async (file: File) => {
    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      setExtractionError('Le fichier doit faire moins de 5 Mo');
      return;
    }

    // Validate file type
    if (file.type !== 'application/pdf') {
      setExtractionError('Le fichier doit etre un PDF');
      return;
    }

    setPdfFile(file);
    setIsExtractingPdf(true);
    setExtractionError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const result = await extractPDFAction(formData);

      if (result.error) {
        setExtractionError(result.error);
        setIsExtractingPdf(false);
      } else {
        setExtractedBodyComposition(result.data);
        setIsExtractingPdf(false);
      }
    } catch (error) {
      setExtractionError(
        `Erreur inattendue: ${error instanceof Error ? error.message : 'Erreur inconnue'}`
      );
      setIsExtractingPdf(false);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Importer un PDF de composition corporelle</CardTitle>
        <CardDescription>
          Telechargez un rapport PDF pour extraire automatiquement les donnees
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          onClick={handleClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`
            border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
            ${isDragging ? 'border-primary bg-primary/5' : 'border-gray-300 hover:border-gray-400'}
            ${isExtractingPdf ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleFileInputChange}
            className="hidden"
            disabled={isExtractingPdf}
          />

          {isExtractingPdf ? (
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-12 w-12 text-primary animate-spin" />
              <p className="text-sm font-medium text-gray-700">
                Extraction en cours...
              </p>
            </div>
          ) : pdfFile && !extractionError ? (
            <div className="flex flex-col items-center gap-3">
              <FileText className="h-12 w-12 text-green-600" />
              <p className="text-sm font-medium text-gray-700">
                {pdfFile.name}
              </p>
              <p className="text-xs text-gray-500">
                Cliquez pour changer de fichier
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <Upload className="h-12 w-12 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-700">
                  Glisser-deposer ou cliquer pour selectionner
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  PDF uniquement, max 5 Mo
                </p>
              </div>
            </div>
          )}
        </div>

        {extractionError && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md flex items-start gap-2">
            <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-red-800">Erreur</p>
              <p className="text-sm text-red-700 mt-1">{extractionError}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
