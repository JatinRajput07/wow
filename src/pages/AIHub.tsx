import React, { useState, useRef } from 'react';
import { 
  Video, 
  Image as ImageIcon, 
  Mic, 
  Search, 
  Brain, 
  Zap, 
  Upload, 
  Send, 
  Loader2, 
  Play, 
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { 
  generateVideo, 
  analyzeImage, 
  transcribeAudio, 
  generalChat, 
  complexReasoning, 
  lowLatencyResponse 
} from '../services/geminiService';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { db, auth, OperationType, handleFirestoreError } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export function AIHub() {
  const [activeTab, setActiveTab] = useState<'video' | 'image' | 'audio' | 'chat' | 'reasoning' | 'lite'>('chat');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [input, setInput] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const toBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve((reader.result as string).split(',')[1]);
      reader.onerror = error => reject(error);
    });
  };

  const handleSubmit = async () => {
    if (!input && !file && activeTab !== 'audio') return;
    setLoading(true);
    setResult(null);
    try {
      let res;
      switch (activeTab) {
        case 'video':
          const videoBase64 = file ? await toBase64(file) : undefined;
          res = await generateVideo(input, videoBase64);
          setResult({ type: 'video', url: res });
          // Persist to Firestore
          try {
            await addDoc(collection(db, 'videoGenerations'), {
              prompt: input,
              inputImage: preview || '',
              videoUrl: res,
              status: 'completed',
              userId: auth.currentUser?.uid,
              createdAt: serverTimestamp()
            });
          } catch (e) {
            handleFirestoreError(e, OperationType.CREATE, 'videoGenerations');
          }
          break;
        case 'image':
          if (!file) throw new Error("Please upload an image");
          const imageBase64 = await toBase64(file);
          res = await analyzeImage(imageBase64, input);
          setResult({ type: 'text', content: res });
          // Persist to Firestore
          try {
            await addDoc(collection(db, 'imageAnalyses'), {
              imageUrl: preview || '',
              analysis: res,
              userId: auth.currentUser?.uid,
              createdAt: serverTimestamp()
            });
          } catch (e) {
            handleFirestoreError(e, OperationType.CREATE, 'imageAnalyses');
          }
          break;
        case 'audio':
          if (!file) throw new Error("Please upload an audio file");
          const audioBase64 = await toBase64(file);
          res = await transcribeAudio(audioBase64);
          setResult({ type: 'text', content: res });
          // Persist to Firestore
          try {
            await addDoc(collection(db, 'transcriptions'), {
              audioUrl: '', // In a real app, we'd upload to Storage first
              text: res,
              userId: auth.currentUser?.uid,
              createdAt: serverTimestamp()
            });
          } catch (e) {
            handleFirestoreError(e, OperationType.CREATE, 'transcriptions');
          }
          break;
        case 'chat':
          res = await generalChat(input);
          setResult({ type: 'chat', content: res.text, sources: res.sources });
          break;
        case 'reasoning':
          res = await complexReasoning(input);
          setResult({ type: 'text', content: res });
          break;
        case 'lite':
          res = await lowLatencyResponse(input);
          setResult({ type: 'text', content: res });
          break;
      }
    } catch (error: any) {
      console.error(error);
      setResult({ type: 'error', content: error.message });
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'chat', label: 'General Chat', icon: MessageSquare, description: 'Gemini 3 Flash with Google Search' },
    { id: 'reasoning', label: 'Deep Thinking', icon: Brain, description: 'Gemini 3.1 Pro with High Reasoning' },
    { id: 'lite', label: 'Fast Response', icon: Zap, description: 'Gemini 3.1 Flash Lite for speed' },
    { id: 'video', label: 'Video Gen', icon: Video, description: 'Veo 3.1 Fast Video Generation' },
    { id: 'image', label: 'Image Analysis', icon: ImageIcon, description: 'Gemini 3.1 Pro Image Understanding' },
    { id: 'audio', label: 'Transcription', icon: Mic, description: 'Gemini 3 Flash Audio Transcription' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">Gemini AI Hub</h2>
          <p className="text-on-surface-variant mt-1">Harness the power of Google's most advanced models for your workforce.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setResult(null);
                setFile(null);
                setPreview(null);
                setInput('');
              }}
              className={cn(
                "w-full flex items-start gap-4 p-4 rounded-2xl transition-all text-left group",
                activeTab === tab.id 
                  ? "bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]" 
                  : "bg-white border border-outline-variant/10 text-on-surface-variant hover:bg-surface-container-low"
              )}
            >
              <tab.icon className={cn("w-6 h-6 mt-1", activeTab === tab.id ? "text-white" : "text-primary")} />
              <div>
                <p className="font-bold text-sm">{tab.label}</p>
                <p className={cn("text-[10px] font-medium", activeTab === tab.id ? "text-white/70" : "text-on-surface-variant/60")}>
                  {tab.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Main Workspace */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-3xl border border-outline-variant/10 shadow-sm p-8 min-h-[500px] flex flex-col">
            <div className="flex-1 space-y-6">
              {/* Input Section */}
              <div className="space-y-4">
                {(activeTab === 'video' || activeTab === 'image' || activeTab === 'audio') && (
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-outline-variant/20 rounded-2xl p-8 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-surface-container-low transition-all group"
                  >
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      onChange={handleFileChange}
                      accept={activeTab === 'audio' ? 'audio/*' : 'image/*'}
                    />
                    {preview ? (
                      <div className="relative w-full max-w-xs aspect-video rounded-xl overflow-hidden shadow-md">
                        {activeTab === 'audio' ? (
                          <div className="w-full h-full bg-primary/5 flex items-center justify-center">
                            <Mic className="w-12 h-12 text-primary" />
                          </div>
                        ) : (
                          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                        )}
                        <button 
                          onClick={(e) => { e.stopPropagation(); setFile(null); setPreview(null); }}
                          className="absolute top-2 right-2 p-1 bg-black/50 text-white rounded-full hover:bg-black/70"
                        >
                          <Zap className="w-4 h-4 rotate-45" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="p-4 bg-primary/5 rounded-full group-hover:scale-110 transition-transform">
                          <Upload className="w-8 h-8 text-primary" />
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-bold text-on-surface">Click or drag to upload {activeTab === 'audio' ? 'audio' : 'image'}</p>
                          <p className="text-xs text-on-surface-variant font-medium mt-1">
                            {activeTab === 'audio' ? 'WAV, MP3 supported' : 'PNG, JPG supported'}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                )}

                <div className="relative">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      activeTab === 'video' ? "Describe the video you want to generate..." :
                      activeTab === 'reasoning' ? "Ask a complex question requiring deep thought..." :
                      "Type your message here..."
                    }
                    className="w-full p-6 bg-surface-container-low border border-outline-variant/10 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium min-h-[120px] resize-none"
                  />
                  <button
                    onClick={handleSubmit}
                    disabled={loading || (!input && !file && activeTab !== 'audio')}
                    className="absolute bottom-4 right-4 p-3 primary-gradient text-white rounded-xl shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Result Section */}
              <AnimatePresence mode="wait">
                {result && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-2 text-primary">
                      <Zap className="w-4 h-4" />
                      <span className="text-[10px] font-black uppercase tracking-widest">AI Response</span>
                    </div>
                    
                    <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/5">
                      {result.type === 'text' && (
                        <p className="text-sm text-on-surface leading-relaxed whitespace-pre-wrap font-medium">
                          {result.content}
                        </p>
                      )}
                      
                      {result.type === 'chat' && (
                        <div className="space-y-4">
                          <p className="text-sm text-on-surface leading-relaxed whitespace-pre-wrap font-medium">
                            {result.content}
                          </p>
                          {result.sources.length > 0 && (
                            <div className="pt-4 border-t border-outline-variant/10">
                              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Sources</p>
                              <div className="flex flex-wrap gap-2">
                                {result.sources.map((source: any, i: number) => (
                                  <a 
                                    key={i} 
                                    href={source.uri} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1 px-3 py-1 bg-white border border-outline-variant/10 rounded-full text-[10px] font-bold text-primary hover:bg-primary/5 transition-colors"
                                  >
                                    <ExternalLink className="w-3 h-3" />
                                    {source.title || 'Source'}
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {result.type === 'video' && (
                        <div className="space-y-4">
                          <video 
                            src={result.url} 
                            controls 
                            className="w-full rounded-xl shadow-lg"
                          />
                          <a 
                            href={result.url} 
                            download="generated-video.mp4"
                            className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline"
                          >
                            <Play className="w-4 h-4" /> Download Video
                          </a>
                        </div>
                      )}

                      {result.type === 'error' && (
                        <div className="flex items-center gap-3 text-error">
                          <Zap className="w-5 h-5 rotate-45" />
                          <p className="text-sm font-bold">{result.content}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {loading && !result && (
                <div className="flex flex-col items-center justify-center py-20 gap-4 opacity-40">
                  <Loader2 className="w-12 h-12 text-primary animate-spin" />
                  <p className="text-sm font-bold uppercase tracking-widest animate-pulse">
                    {activeTab === 'video' ? 'Synthesizing Video (may take a few minutes)...' : 'Gemini is thinking...'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
