'use client';

import { useState, useRef, useEffect } from 'react';
import { Upload as UploadIcon, X, Image as ImageIcon } from 'lucide-react';

interface UploadProps {
    onFileSelect: (file: File | null) => void;
    isAnalyzing: boolean;
    onClearRequest?: () => void;
    currentFile: File | null;
}

export default function Upload({ onFileSelect, isAnalyzing, onClearRequest, currentFile }: UploadProps) {
    const [dragActive, setDragActive] = useState(false);
    const [preview, setPreview] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!currentFile) {
            setPreview(null);
            if (inputRef.current) {
                inputRef.current.value = '';
            }
        }
    }, [currentFile]);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (file: File) => {
        const maxSize = 10 * 1024 * 1024; // 10MB
        if (file.size > maxSize) {
            alert("File size exceeds 10MB. Please upload a smaller file.");
            return;
        }

        if (file.type === 'application/pdf') {
            alert("PDF support is added but requires switching to a model with better document understanding capabilities (like Claude 3.5 Sonnet or GPT-4o). Please upload an image for now.");
            return;
        }

        if (!file.type.startsWith('image/')) {
            alert("Please upload an image file (JPG, PNG, WebP)");
            return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
        onFileSelect(file);
    };

    const handleClearClick = () => {
        if (onClearRequest) {
            onClearRequest();
        } else {
            setPreview(null);
            if (inputRef.current) {
                inputRef.current.value = '';
            }
            onFileSelect(null);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            {preview ? (
                <div className="group relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <img
                        src={preview}
                        alt="Portfolio Preview"
                        className="relative w-full h-auto max-h-[600px] object-contain p-4"
                    />
                    {!isAnalyzing && (
                        <button
                            onClick={handleClearClick}
                            className="absolute top-4 right-4 p-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full shadow-lg transition-all duration-200 border border-white/20 group/btn"
                        >
                            <X className="w-5 h-5 text-white group-hover/btn:rotate-90 transition-transform duration-300" />
                        </button>
                    )}

                    {/* Decorative Corner Accents */}
                    <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-purple-500/20 to-transparent rounded-br-3xl" />
                    <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-pink-500/20 to-transparent rounded-tl-3xl" />
                </div>
            ) : (
                <div
                    className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 cursor-pointer group overflow-hidden
                        ${dragActive
                            ? 'border-purple-400 bg-purple-500/10 scale-[1.02]'
                            : 'border-white/20 hover:border-purple-400/50 hover:bg-white/5'
                        }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => inputRef.current?.click()}
                >
                    {/* Background Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <input
                        ref={inputRef}
                        type="file"
                        className="hidden"
                        accept="image/*,application/pdf"
                        onChange={handleChange}
                    />

                    <div className="relative flex flex-col items-center gap-6">
                        {/* Animated Icon Container */}
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
                            <div className="relative p-5 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <UploadIcon className="w-10 h-10" />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <p className="text-xl font-semibold text-white">
                                {dragActive ? 'Drop your portfolio here' : 'Click to upload or drag and drop'}
                            </p>
                            <div className="flex items-center justify-center gap-2 text-slate-400">
                                <ImageIcon className="w-4 h-4" />
                                <p className="text-sm">
                                    JPG, PNG, WebP or PDF • Max 10MB
                                </p>
                            </div>
                        </div>

                        {/* Shimmer Effect on Hover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    </div>
                </div>
            )}
        </div>
    );
}
