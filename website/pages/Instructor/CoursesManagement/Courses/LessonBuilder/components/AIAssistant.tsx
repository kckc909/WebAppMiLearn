/**
 * AI ASSISTANT COMPONENT
 * Provides AI-powered content generation and enhancement for lesson builder
 */

import React, { useState, useRef } from 'react';
import { 
    Sparkles, Upload, FileText, Video, Globe, Link, 
    Send, Loader2, AlertCircle, CheckCircle, X,
    Brain, Lightbulb, Wand2, RefreshCw
} from 'lucide-react';
import toast from 'react-hot-toast';
import type { 
    AIGenerationRequest, 
    GenerationType, 
    GenerationSource,
    GenerationParameters,
    UploadedFile
} from '../../../../../../types/lesson-builder.types';

interface AIAssistantProps {
    enabled: boolean;
    context: 'course' | 'lesson' | 'quiz' | 'assignment';
    onGenerate?: (request: AIGenerationRequest) => void;
    onEnhance?: (content: any) => void;
    onSuggest?: (type: string) => void;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({
    enabled,
    context,
    onGenerate,
    onEnhance,
    onSuggest
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'generate' | 'enhance' | 'suggest'>('generate');
    const [isGenerating, setIsGenerating] = useState(false);
    const [sourceType, setSourceType] = useState<'document' | 'video' | 'website' | 'link' | 'text'>('document');
    const [sourceUrl, setSourceUrl] = useState('');
    const [sourceText, setSourceText] = useState('');
    const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
    const [parameters, setParameters] = useState<GenerationParameters>({
        targetAudience: 'beginners',
        difficulty: 'beginner',
        estimatedDuration: 60,
        includeQuiz: true,
        includeAssignment: false,
        language: 'Vietnamese'
    });
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(event.target.files || []);
        const newFiles: UploadedFile[] = files.map(file => ({
            id: Math.random().toString(36).substr(2, 9),
            filename: file.name,
            url: URL.createObjectURL(file),
            size: file.size,
            mimeType: file.type
        }));
        setUploadedFiles(prev => [...prev, ...newFiles]);
    };

    const removeFile = (fileId: string) => {
        setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
    };

    const handleGenerate = async () => {
        if (!onGenerate) return;

        // Validate inputs
        if ((sourceType === 'website' || sourceType === 'link') && !sourceUrl.trim()) {
            toast.error('Vui lòng cung cung URL');
            return;
        }
        if (sourceType === 'text' && !sourceText.trim()) {
            toast.error('Vui lòng cung cung text');
            return;
        }
        if (sourceType === 'document' && uploadedFiles.length === 0) {
            toast.error('Vui lòng upload tài nhiên');
            return;
        }

        setIsGenerating(true);

        try {
            const source: GenerationSource = {
                type: sourceType,
                ...((sourceType === 'website' || sourceType === 'link') && { url: sourceUrl }),
                ...(sourceType === 'text' && { content: sourceText }),
                ...(sourceType === 'document' && { files: uploadedFiles })
            };

            const request: AIGenerationRequest = {
                id: Math.random().toString(36).substr(2, 9),
                user_id: 'current-user', // TODO: Get from auth
                type: context === 'course' ? 'full_course' : 'lesson',
                source,
                parameters,
                status: 'pending',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            };

            await onGenerate(request);
            toast.success('AI generation request submitted!');
            
            // Reset form
            setSourceUrl('');
            setSourceText('');
            setUploadedFiles([]);
        } catch (error) {
            toast.error('Failed to generate content');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleEnhance = async () => {
        if (!onEnhance) return;
        toast.success('Content enhancement requested!');
        onEnhance({});
    };

    const handleSuggest = (type: string) => {
        if (!onSuggest) return;
        toast.success(`Suggestions for ${type} requested!`);
        onSuggest(type);
    };

    if (!enabled) return null;

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
            >
                <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            </button>

            {/* AI Assistant Panel */}
            {isOpen && (
                <div className="absolute bottom-16 right-0 w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 text-white">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Brain className="w-5 h-5" />
                                <h3 className="font-bold">AI Assistant</h3>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        <p className="text-xs text-white/80 mt-1">
                            Context: {context}
                        </p>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-slate-200">
                        {[
                            { id: 'generate', label: 'Generate', icon: Wand2 },
                            { id: 'enhance', label: 'Enhance', icon: Lightbulb },
                            { id: 'suggest', label: 'Suggest', icon: Sparkles }
                        ].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as any)}
                                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                                    activeTab === tab.id
                                        ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                                        : 'text-slate-600 hover:text-slate-800'
                                }`}
                            >
                                <tab.icon className="w-4 h-4" />
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Content */}
                    <div className="p-4 max-h-96 overflow-y-auto">
                        {/* Generate Tab */}
                        {activeTab === 'generate' && (
                            <div className="space-y-4">
                                {/* Source Type Selection */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Source Type
                                    </label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {[
                                            { id: 'document', label: 'Documents', icon: FileText },
                                            { id: 'video', label: 'Video', icon: Video },
                                            { id: 'website', label: 'Website', icon: Globe },
                                            { id: 'link', label: 'Link', icon: Link },
                                            { id: 'text', label: 'Text', icon: FileText }
                                        ].map(type => (
                                            <button
                                                key={type.id}
                                                onClick={() => setSourceType(type.id as any)}
                                                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                                    sourceType === type.id
                                                        ? 'bg-purple-100 text-purple-700 border border-purple-200'
                                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                                }`}
                                            >
                                                <type.icon className="w-4 h-4" />
                                                {type.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Source Input */}
                                {(sourceType === 'website' || sourceType === 'link') && (
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            URL
                                        </label>
                                        <input
                                            type="url"
                                            value={sourceUrl}
                                            onChange={(e) => setSourceUrl(e.target.value)}
                                            placeholder="https://example.com"
                                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        />
                                    </div>
                                )}

                                {sourceType === 'text' && (
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Text Content
                                        </label>
                                        <textarea
                                            value={sourceText}
                                            onChange={(e) => setSourceText(e.target.value)}
                                            placeholder="Paste your text content here..."
                                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                                            rows={4}
                                        />
                                    </div>
                                )}

                                {sourceType === 'document' && (
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Upload Documents
                                        </label>
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            multiple
                                            accept=".pdf,.doc,.docx,.txt,.ppt,.pptx"
                                            onChange={handleFileUpload}
                                            className="hidden"
                                        />
                                        <button
                                            onClick={() => fileInputRef.current?.click()}
                                            className="w-full px-4 py-3 border-2 border-dashed border-slate-300 rounded-lg hover:border-purple-400 transition-colors flex items-center justify-center gap-2 text-slate-600 hover:text-purple-600"
                                        >
                                            <Upload className="w-4 h-4" />
                                            Choose Files
                                        </button>
                                        
                                        {/* Uploaded Files */}
                                        {uploadedFiles.length > 0 && (
                                            <div className="mt-2 space-y-1">
                                                {uploadedFiles.map(file => (
                                                    <div
                                                        key={file.id}
                                                        className="flex items-center justify-between p-2 bg-slate-50 rounded-lg"
                                                    >
                                                        <span className="text-sm text-slate-600 truncate">
                                                            {file.filename}
                                                        </span>
                                                        <button
                                                            onClick={() => removeFile(file.id)}
                                                            className="p-1 text-red-500 hover:bg-red-50 rounded"
                                                        >
                                                            <X className="w-3 h-3" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Generation Parameters */}
                                <div className="space-y-3">
                                    <h4 className="text-sm font-medium text-slate-700">Parameters</h4>
                                    
                                    <div>
                                        <label className="block text-xs font-medium text-slate-600 mb-1">
                                            Target Audience
                                        </label>
                                        <select
                                            value={parameters.targetAudience}
                                            onChange={(e) => setParameters(prev => ({ ...prev, targetAudience: e.target.value }))}
                                            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        >
                                            <option value="beginners">Beginners</option>
                                            <option value="intermediate">Intermediate</option>
                                            <option value="advanced">Advanced</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-slate-600 mb-1">
                                            Difficulty
                                        </label>
                                        <select
                                            value={parameters.difficulty}
                                            onChange={(e) => setParameters(prev => ({ ...prev, difficulty: e.target.value as any }))}
                                            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        >
                                            <option value="beginner">Beginner</option>
                                            <option value="intermediate">Intermediate</option>
                                            <option value="advanced">Advanced</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-slate-600 mb-1">
                                            Duration (minutes)
                                        </label>
                                        <input
                                            type="number"
                                            value={parameters.estimatedDuration}
                                            onChange={(e) => setParameters(prev => ({ ...prev, estimatedDuration: parseInt(e.target.value) }))}
                                            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <label className="flex items-center gap-2 text-sm">
                                            <input
                                                type="checkbox"
                                                checked={parameters.includeQuiz}
                                                onChange={(e) => setParameters(prev => ({ ...prev, includeQuiz: e.target.checked }))}
                                                className="rounded text-purple-600"
                                            />
                                            Include Quiz
                                        </label>
                                        <label className="flex items-center gap-2 text-sm">
                                            <input
                                                type="checkbox"
                                                checked={parameters.includeAssignment}
                                                onChange={(e) => setParameters(prev => ({ ...prev, includeAssignment: e.target.checked }))}
                                                className="rounded text-purple-600"
                                            />
                                            Include Assignment
                                        </label>
                                    </div>
                                </div>

                                {/* Generate Button */}
                                <button
                                    onClick={handleGenerate}
                                    disabled={isGenerating}
                                    className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    {isGenerating ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="w-4 h-4" />
                                            Generate Content
                                        </>
                                    )}
                                </button>
                            </div>
                        )}

                        {/* Enhance Tab */}
                        {activeTab === 'enhance' && (
                            <div className="space-y-4">
                                <div className="text-center py-8">
                                    <Lightbulb className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                                    <h4 className="font-medium text-slate-800 mb-2">Enhance Content</h4>
                                    <p className="text-sm text-slate-600 mb-4">
                                        Let AI improve your existing content
                                    </p>
                                    <button
                                        onClick={handleEnhance}
                                        className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2 mx-auto"
                                    >
                                        <RefreshCw className="w-4 h-4" />
                                        Enhance Current Content
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Suggest Tab */}
                        {activeTab === 'suggest' && (
                            <div className="space-y-3">
                                <h4 className="text-sm font-medium text-slate-700">Get Suggestions</h4>
                                {[
                                    { type: 'quiz', label: 'Quiz Questions', desc: 'Generate quiz questions' },
                                    { type: 'assignment', label: 'Assignments', desc: 'Create assignment ideas' },
                                    { type: 'examples', label: 'Examples', desc: 'Add practical examples' },
                                    { type: 'resources', label: 'Resources', desc: 'Suggest learning resources' },
                                    { type: 'layout', label: 'Layout Ideas', desc: 'Improve lesson structure' }
                                ].map(suggestion => (
                                    <button
                                        key={suggestion.type}
                                        onClick={() => handleSuggest(suggestion.type)}
                                        className="w-full p-3 text-left bg-slate-50 hover:bg-purple-50 rounded-lg transition-colors group"
                                    >
                                        <div className="font-medium text-slate-800 group-hover:text-purple-700">
                                            {suggestion.label}
                                        </div>
                                        <div className="text-xs text-slate-600">
                                            {suggestion.desc}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
