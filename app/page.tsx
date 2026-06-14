'use client'

import React, { useState } from 'react';
import { Plus, Trash2, Edit2, X, Folder, Layers, Sparkles } from 'lucide-react';

interface Topic {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High';
  updatedAt: string;
}

const INITIAL_TOPICS: Topic[] = [
  { id: '1', title: 'MERN Stack State Architecture', description: 'Deep dive into advanced client-side state machine setups without relying on heavy boilerplate wrappers.', category: 'Development', priority: 'High', updatedAt: 'Just now' },
  { id: '2', title: 'Asymmetric Grid Principles', description: 'Exploring editorial web design layouts that completely break the traditional component card grids.', category: 'Design', priority: 'Medium', updatedAt: '2 hours ago' },
  { id: '3', title: 'Edge Function Latency Profiles', description: 'Analyzing cold start times across various global cloud infrastructure regions.', category: 'DevOps', priority: 'Low', updatedAt: 'Yesterday' },
];

const CATEGORIES = ['All', 'Development', 'Design', 'DevOps', 'Research'];
const PRIORITIES = ['Low', 'Medium', 'High'];

// Background color highlights only - all text stays solid black
const getCategoryBg = (cat: string) => {
  switch(cat.toLowerCase()) {
    case 'development': return 'bg-[#CDFAFF]'; // Light Cyan
    case 'design': return 'bg-[#FFD3E8]';      // Light Pink
    case 'devops': return 'bg-[#D2FFD4]';      // Light Green
    case 'research': return 'bg-[#FFE6CD]';    // Light Amber
    default: return 'bg-white';
  }
};

export default function TopicManager() {
  const [topics, setTopics] = useState<Topic[]>(INITIAL_TOPICS);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Development');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');

  const filteredTopics = activeCategory === 'All' 
    ? topics 
    : topics.filter(t => t.category.toLowerCase() === activeCategory.toLowerCase());

  const openCreateModal = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setCategory('Development');
    setPriority('Medium');
    setIsModalOpen(true);
  };

  const openEditModal = (topic: Topic) => {
    setEditingId(topic.id);
    setTitle(topic.title);
    setDescription(topic.description);
    setCategory(topic.category);
    setPriority(topic.priority);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingId) {
      setTopics(topics.map(t => t.id === editingId ? {
        ...t, title, description, category, priority, updatedAt: 'Just now'
      } : t));
    } else {
      const newTopic: Topic = {
        id: Date.now().toString(),
        title,
        description,
        category,
        priority,
        updatedAt: 'Just now'
      };
      setTopics([newTopic, ...topics]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setTopics(topics.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-black font-sans antialiased selection:bg-black selection:text-white">
      
      {/* Editorial Header */}
      <header className="border-b-2 border-black px-6 py-8 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-[#FFFDEB] shadow-[0_2px_0_0_rgba(0,0,0,1)]">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-black mb-2 font-bold">
            <Layers className="w-3 h-3 text-black" /> Control Registry / v1.2.0
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-black font-mono lowercase">
            topic<span className="text-black">.</span>zone
          </h1>
        </div>
        
        <button 
          onClick={openCreateModal}
          className="group relative inline-flex items-center gap-3 bg-black text-[#F5F4F0] px-5 py-3 hover:bg-black hover:opacity-90 transition-all duration-300 font-mono text-sm tracking-tight font-bold border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
        >
          <span className="text-white">index new concept</span>
          <Plus className="w-4 h-4 text-white transition-transform group-hover:rotate-90 duration-300" />
        </button>
      </header>

      {/* Main Interface Split Layout */}
      <main className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-125px)]">
        
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 border-b-2 lg:border-b-0 lg:border-r-2 border-black p-6 md:p-8 space-y-8 bg-[#FAF9F5]">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-black mb-4 flex items-center gap-2 font-black">
              <Folder className="w-3 h-3" /> Filter Matrix
            </h2>
            <ul className="space-y-2.5">
              {CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <li key={cat}>
                    <button
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full text-left font-mono text-sm py-2.5 px-3 transition-all flex justify-between items-center border-2 border-black ${
                        isSelected 
                          ? 'text-white font-bold bg-black shadow-none translate-x-[2px] translate-y-[2px]' 
                          : 'text-black bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFFDEB]'
                      }`}
                    >
                      <span className="font-bold">{cat.toLowerCase()}</span>
                      <span className={`text-xs font-bold px-1.5 py-0.5 border border-black ${isSelected ? 'bg-white text-black' : 'bg-black/5 text-black'}`}>
                        {cat === 'All' ? topics.length : topics.filter(t => t.category === cat).length}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="p-4 bg-[#CDFAFF] border-2 border-black space-y-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <div className="text-xs font-mono text-black flex items-center gap-1.5 font-black uppercase">
              <Sparkles className="w-3 h-3" /> System Diagnostics
            </div>
            <p className="text-xs text-black leading-relaxed font-mono font-bold">
              High contrast rule: All text tracks absolute ink value for immediate screen legibility.
            </p>
          </div>
        </aside>

        {/* Dynamic Topic Content Board */}
        <section className="lg:col-span-9 p-6 md:p-12 bg-[#F5F4F0]">
          <div className="mb-8 flex justify-between items-center border-b-2 border-black pb-4">
            <span className="text-xs font-mono text-black font-black uppercase tracking-wider bg-white px-3 py-1 border-2 border-black">
              // ACTIVE RECORDS &gt;&gt; {filteredTopics.length} entries
            </span>
          </div>

          {filteredTopics.length === 0 ? (
            <div className="h-64 border-2 border-dashed border-black bg-white flex flex-col items-center justify-center text-center p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <p className="font-mono text-sm text-black font-black">Sector directory empty.</p>
              <button onClick={openCreateModal} className="text-xs text-black font-black underline mt-2 font-mono hover:opacity-75">Inject record data</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredTopics.map((topic, index) => {
                const categoryBg = getCategoryBg(topic.category);
                return (
                  <div 
                    key={topic.id}
                    className={`border-2 border-black p-6 flex flex-col justify-between transition-all duration-300 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-1 hover:-translate-y-1 ${
                      index === 0 ? 'md:col-span-2 bg-[#FFFDF0]' : ''
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-center gap-4 mb-4">
                        <span className={`text-[10px] font-mono font-black tracking-widest px-2.5 py-1 uppercase border-2 border-black text-black ${categoryBg}`}>
                          {topic.category}
                        </span>
                        <span className={`text-xs font-mono font-black px-2 py-0.5 border-2 border-black text-black ${
                          topic.priority === 'High' ? 'bg-[#FFD3E8]' : 
                          topic.priority === 'Medium' ? 'bg-[#CDFAFF]' : 'bg-[#D2FFD4]'
                        }`}>
                          /// {topic.priority} Priority
                        </span>
                      </div>

                      <h3 className="font-mono tracking-tight text-black mb-3 font-black text-xl">
                        {topic.title}
                      </h3>
                      
                      <p className="text-sm text-black leading-relaxed mb-6 font-sans font-bold">
                        {topic.description}
                      </p>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t-2 border-black/20 mt-auto">
                      <span className="text-[11px] font-mono text-black font-black">
                        SYS://{topic.id.slice(-4)} • {topic.updatedAt}
                      </span>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => openEditModal(topic)}
                          className="p-1.5 text-black bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFFDEB] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                          title="Edit Entry"
                        >
                          <Edit2 className="w-4 h-4 text-black" />
                        </button>
                        <button 
                          onClick={() => handleDelete(topic.id)}
                          className="p-1.5 text-black bg-[#FFD3E8] border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                          title="Delete Entry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Precise Overlay Drawer (Modal) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex justify-end">
          <div className="w-full max-w-lg bg-[#FAF9F5] h-full p-8 md:p-10 flex flex-col justify-between shadow-2xl border-l-4 border-black animate-slide-in">
            <div>
              <div className="flex justify-between items-center pb-6 border-b-2 border-black mb-8">
                <h2 className="font-mono text-xl font-black tracking-tight text-black lowercase">
                  {editingId ? 'edit_state.sys' : 'write_state.sys'}
                </h2>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 text-black bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-black font-black">Topic Title</label>
                  <input 
                    type="text" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Reactive Layout Engines"
                    className="w-full bg-white text-black font-mono text-sm p-3 border-2 border-black placeholder:text-black/40 focus:outline-none focus:bg-[#FFFDEB] transition-colors font-bold shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] focus:shadow-none focus:translate-x-[3px] focus:translate-y-[3px]"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-black font-black">Scope Description</label>
                  <textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide abstract operational details or notes..."
                    rows={4}
                    className="w-full bg-white text-black font-sans text-sm p-3 border-2 border-black placeholder:text-black/40 focus:outline-none focus:bg-[#FFFDEB] transition-colors font-bold shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] focus:shadow-none focus:translate-x-[3px] focus:translate-y-[3px]"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-black font-black">Category Matrix</label>
                    <div className="relative">
                      <select 
                        value={category} 
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-white text-black border-2 border-black p-3 font-mono text-xs focus:outline-none transition-all font-black appearance-none rounded-none cursor-pointer shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                      >
                        {CATEGORIES.filter(c => c !== 'All').map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none font-mono text-xs font-black text-black">
                        ▼
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-black font-black">Priority Level</label>
                    <div className="flex border-2 border-black p-1 bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                      {PRIORITIES.map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPriority(p as any)}
                          className={`flex-1 text-center font-mono text-[11px] py-2 uppercase transition-all font-black ${
                            priority === p 
                              ? 'bg-black text-white' 
                              : 'text-black bg-white hover:bg-black/5'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t-2 border-black flex items-center justify-end gap-4 mt-8">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-xs font-mono text-black font-black hover:opacity-60 transition-all uppercase tracking-wider"
                  >
                    [ abort ]
                  </button>
                  <button 
                    type="submit"
                    className="bg-white text-black hover:bg-black hover:text-white transition-colors duration-200 border-2 border-black px-6 py-3 font-mono text-xs font-black tracking-wide shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none uppercase"
                  >
                    commit changes
                  </button>
                </div>
              </form>
            </div>

            <div className="text-[10px] font-mono text-black font-black tracking-wide opacity-80">
              SECURE BUFFER ARCHIVE MATRIX // ACTIVE RUNTIME
            </div>
          </div>
        </div>
      )}
    </div>
  );
}