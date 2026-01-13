"use client";

import { useState, useEffect } from 'react';
import Scene from '@/components/Scene';
import { parseAvatarDescription, parseAction, ActionType } from '@/lib/avatarParser';
import { IAvatarAttributes } from '@/lib/models/Avatar';
import { Wand2, Music, Save, Terminal, Loader2 } from 'lucide-react';

export default function Home() {
  // State
  const [description, setDescription] = useState<string>("A tall human with blue skin and a red shirt");
  const [command, setCommand] = useState<string>("");

  // 3D State
  const [attributes, setAttributes] = useState<IAvatarAttributes>({
    color: '#ffccaa',
    height: 1,
    build: 1,
    headSize: 1,
    topColor: '#3b82f6',
    bottomColor: '#1f2937'
  });
  const [action, setAction] = useState<ActionType>('idle');
  const [isSaving, setIsSaving] = useState(false);

  // Parsing Effect: Update attributes when description changes (Debounced or on Blur preferred, but immediate for demo is cool)
  // For better UX, let's do it on button click to avoid jumping.

  const handleGenerate = () => {
    const newAttrs = parseAvatarDescription(description);
    setAttributes(newAttrs);
  };

  const handleCommand = () => {
    const newAction = parseAction(command);
    setAction(newAction);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/avatar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'User Avatar',
          description,
          attributes
        })
      });
      if (res.ok) {
        alert('Avatar Saved to MongoDB!');
      } else {
        alert('Failed to save.');
      }
    } catch (e) {
      console.error(e);
      alert('Error saving.');
    } finally {
      setIsSaving(false);
    }
  };

  // Initial load
  useEffect(() => {
    handleGenerate();
  }, []); // Run once on mount

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row p-4 gap-4">

      {/* LEFT: 3D SERVER */}
      <section className="flex-1 min-h-[50vh] md:h-auto border-2 border-slate-800 rounded-2xl p-2 bg-slate-900/50 backdrop-blur">
        <Scene attributes={attributes} action={action} />
      </section>

      {/* RIGHT: CONTROLS */}
      <section className="w-full md:w-96 flex flex-col gap-6 p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl h-fit">

        <header>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            ShreeAI 3D Avatar
          </h1>
          <p className="text-slate-400 text-sm">Text-to-3D Generation & Control</p>
        </header>

        {/* GENERATOR */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-medium text-blue-300">
            <Wand2 size={16} />
            Describe Appearance
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none h-24"
            placeholder="e.g. A tiny green alien with a big head..."
          />
          <button
            onClick={handleGenerate}
            className="w-full py-2 bg-blue-600 hover:bg-blue-500 rounded-lg font-medium transition-colors text-sm"
          >
            Generate Model
          </button>
        </div>

        <hr className="border-slate-800" />

        {/* COMMANDER */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-medium text-green-300">
            <Terminal size={16} />
            Live Commands
          </label>
          <div className="flex gap-2">
            <input
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCommand()}
              className="flex-1 bg-slate-950 border border-slate-700 rounded-lg p-2 text-sm focus:ring-2 focus:ring-green-500 outline-none"
              placeholder="e.g. Dance, Sing, Cry..."
            />
            <button
              onClick={handleCommand}
              className="bg-green-600 hover:bg-green-500 p-2 rounded-lg"
            >
              <Music size={20} />
            </button>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-2">
            {['Dance', 'Sing', 'Cry', 'Wave', 'Idle'].map(act => (
              <button
                key={act}
                onClick={() => {
                  setCommand(act);
                  setAction(parseAction(act));
                }}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${action === parseAction(act)
                    ? 'bg-green-500/20 border-green-500 text-green-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
                  }`}
              >
                {act}
              </button>
            ))}
          </div>
        </div>

        <hr className="border-slate-800" />

        {/* PERSISTENCE */}
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center justify-center gap-2 w-full py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg font-medium transition-all"
        >
          {isSaving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
          Save to Database
        </button>

      </section>
    </main>
  );
}
