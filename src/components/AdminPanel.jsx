import React, { useState, useEffect } from 'react';
import { defaultContent } from '../data/defaultContent';

const ADMIN_PIN = import.meta.env.VITE_ADMIN_PIN || '2002';
const TABS = ['Hero', 'About', 'Skills', 'Projects', 'Experience', 'Contact & Footer'];

const inputCls =
  'w-full px-3.5 py-2.5 rounded-xl border border-black/15 bg-white text-sm text-black focus:outline-none focus:ring-2 focus:ring-black/25';
const labelCls = 'block text-[11px] font-bold uppercase tracking-widest text-black/60 mb-1.5';

export default function AdminPanel({ isOpen, onClose, content, onSave, onReset }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState('Hero');
  const [draft, setDraft] = useState(content);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDraft(content);
      setPin('');
      setPinError('');
      setSavedNotice(false);
      setSaveError('');
    }
  }, [isOpen, content]);

  if (!isOpen) return null;

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pin.trim() === ADMIN_PIN) {
      setAuthenticated(true);
      setPinError('');
      setPin('');
    } else {
      setPinError('Incorrect PIN. Please try again.');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveError('');
    const result = await onSave(draft);
    setSaving(false);
    if (result && result.ok === false) {
      setSaveError(result.error || 'Failed to sync with Supabase.');
      return;
    }
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleReset = async () => {
    if (window.confirm('Reset all portfolio content back to defaults?')) {
      setSaving(true);
      setSaveError('');
      const result = await onReset();
      setSaving(false);
      setDraft(defaultContent);
      if (result && result.ok === false) {
        setSaveError(result.error || 'Reset locally, but failed to sync with Supabase.');
        return;
      }
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2000);
    }
  };

  const handleClose = () => {
    setAuthenticated(false);
    setPin('');
    setPinError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl border border-black/10 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-black/10 flex items-center justify-between bg-black/[0.02]">
          <div>
            <h2 className="text-lg font-black uppercase tracking-tight text-black">Admin Panel</h2>
            <p className="text-xs text-black/50">
              {authenticated ? 'Edit any portfolio section and save changes.' : 'Enter your 4-digit PIN to continue.'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {authenticated && (
              <button
                type="button"
                onClick={() => setAuthenticated(false)}
                className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-black/15 hover:bg-black/5 transition-colors"
              >
                Lock
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close Admin Panel"
              className="w-9 h-9 rounded-full border border-black/15 flex items-center justify-center hover:bg-black hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Body */}
        {!authenticated ? (
          <form onSubmit={handlePinSubmit} className="p-8 sm:p-12 flex flex-col items-center justify-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center text-xl font-black shadow-lg">
              🔒
            </div>
            <div className="text-center">
              <h3 className="text-xl font-black tracking-tight text-black">Admin Login</h3>
              <p className="text-xs text-black/60 mt-1">Enter your admin PIN to unlock content editing.</p>
            </div>
            <div className="w-full max-w-xs space-y-3">
              <input
                type="password"
                inputMode="numeric"
                maxLength={10}
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setPinError('');
                }}
                placeholder="Enter PIN"
                autoFocus
                className="w-full text-center tracking-[0.4em] text-lg font-bold px-4 py-3 rounded-2xl border border-black/20 focus:outline-none focus:ring-2 focus:ring-black"
              />
              {pinError && <p className="text-xs text-red-600 font-semibold text-center">{pinError}</p>}
              <button
                type="submit"
                className="w-full bg-black text-white py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black/85 transition-colors"
              >
                Unlock Panel
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Tabs */}
            <div className="px-6 pt-3 border-b border-black/10 flex gap-2 overflow-x-auto bg-white">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap border-b-2 transition-colors ${
                    activeTab === tab
                      ? 'border-black text-black'
                      : 'border-transparent text-black/50 hover:text-black'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Editor Area */}
            <div className="p-6 overflow-y-auto space-y-5 flex-1 bg-black/[0.015]">
              {activeTab === 'Hero' && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Navbar Brand</label>
                    <input
                      className={inputCls}
                      value={draft.hero.brand}
                      onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, brand: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Hero Display Name</label>
                    <input
                      className={inputCls}
                      value={draft.hero.title}
                      onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, title: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Background Watermark</label>
                    <input
                      className={inputCls}
                      value={draft.hero.watermark}
                      onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, watermark: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Typing Roles (comma-separated)</label>
                    <input
                      className={inputCls}
                      value={draft.hero.roles.join(', ')}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          hero: {
                            ...draft.hero,
                            roles: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                          },
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Resume Button Label</label>
                    <input
                      className={inputCls}
                      value={draft.hero.resumeText}
                      onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, resumeText: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Resume Button Link</label>
                    <input
                      className={inputCls}
                      value={draft.hero.resumeHref}
                      onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, resumeHref: e.target.value } })}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls}>Spline 3D Scene URL</label>
                    <input
                      className={inputCls}
                      value={draft.hero.splineScene}
                      onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, splineScene: e.target.value } })}
                    />
                  </div>
                </div>
              )}

              {activeTab === 'About' && (
                <div className="space-y-4">
                  <div>
                    <label className={labelCls}>Section Heading</label>
                    <input
                      className={inputCls}
                      value={draft.about.heading}
                      onChange={(e) => setDraft({ ...draft, about: { ...draft.about, heading: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>About Bio</label>
                    <textarea
                      rows={5}
                      className={inputCls}
                      value={draft.about.bio}
                      onChange={(e) => setDraft({ ...draft, about: { ...draft.about, bio: e.target.value } })}
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Button Text</label>
                      <input
                        className={inputCls}
                        value={draft.about.ctaText}
                        onChange={(e) => setDraft({ ...draft, about: { ...draft.about, ctaText: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Button Link</label>
                      <input
                        className={inputCls}
                        value={draft.about.ctaHref}
                        onChange={(e) => setDraft({ ...draft, about: { ...draft.about, ctaHref: e.target.value } })}
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Skills' && (
                <div className="space-y-6">
                  <div>
                    <label className={labelCls}>Section Heading</label>
                    <input
                      className={inputCls}
                      value={draft.skills.heading}
                      onChange={(e) => setDraft({ ...draft, skills: { ...draft.skills, heading: e.target.value } })}
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={labelCls}>Skill Categories</span>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            skills: {
                              ...draft.skills,
                              categories: [...draft.skills.categories, { title: 'New Category', items: ['Skill 1'] }],
                            },
                          })
                        }
                        className="px-3 py-1 rounded-full bg-black text-white text-[11px] font-bold uppercase"
                      >
                        + Add Category
                      </button>
                    </div>
                    {draft.skills.categories.map((cat, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-white border border-black/10 space-y-3">
                        <div className="flex items-center gap-2">
                          <input
                            className={inputCls}
                            value={cat.title}
                            placeholder="Category title"
                            onChange={(e) => {
                              const next = [...draft.skills.categories];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setDraft({ ...draft, skills: { ...draft.skills, categories: next } });
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = draft.skills.categories.filter((_, i) => i !== idx);
                              setDraft({ ...draft, skills: { ...draft.skills, categories: next } });
                            }}
                            className="px-3 py-2 rounded-xl border border-red-200 text-red-600 text-xs font-bold hover:bg-red-50"
                          >
                            Remove
                          </button>
                        </div>
                        <div>
                          <label className={labelCls}>Items (comma-separated)</label>
                          <input
                            className={inputCls}
                            value={cat.items.join(', ')}
                            onChange={(e) => {
                              const next = [...draft.skills.categories];
                              next[idx] = {
                                ...next[idx],
                                items: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                              };
                              setDraft({ ...draft, skills: { ...draft.skills, categories: next } });
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={labelCls}>Marquee Tech Icons</span>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            skills: {
                              ...draft.skills,
                              technologies: [...draft.skills.technologies, { name: 'New Tech', icon: '' }],
                            },
                          })
                        }
                        className="px-3 py-1 rounded-full bg-black text-white text-[11px] font-bold uppercase"
                      >
                        + Add Tech
                      </button>
                    </div>
                    {draft.skills.technologies.map((tech, idx) => (
                      <div key={idx} className="grid sm:grid-cols-12 gap-2 p-3 rounded-2xl bg-white border border-black/10 items-center">
                        <input
                          className={`${inputCls} sm:col-span-4`}
                          value={tech.name}
                          placeholder="Tech name"
                          onChange={(e) => {
                            const next = [...draft.skills.technologies];
                            next[idx] = { ...next[idx], name: e.target.value };
                            setDraft({ ...draft, skills: { ...draft.skills, technologies: next } });
                          }}
                        />
                        <input
                          className={`${inputCls} sm:col-span-6`}
                          value={tech.icon}
                          placeholder="Icon SVG/Image URL"
                          onChange={(e) => {
                            const next = [...draft.skills.technologies];
                            next[idx] = { ...next[idx], icon: e.target.value };
                            setDraft({ ...draft, skills: { ...draft.skills, technologies: next } });
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = draft.skills.technologies.filter((_, i) => i !== idx);
                            setDraft({ ...draft, skills: { ...draft.skills, technologies: next } });
                          }}
                          className="sm:col-span-2 px-3 py-2 rounded-xl border border-red-200 text-red-600 text-xs font-bold hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Projects' && (
                <div className="space-y-5">
                  <div className="flex items-end gap-4">
                    <div className="flex-1">
                      <label className={labelCls}>Section Heading</label>
                      <input
                        className={inputCls}
                        value={draft.projects.heading}
                        onChange={(e) => setDraft({ ...draft, projects: { ...draft.projects, heading: e.target.value } })}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          projects: {
                            ...draft.projects,
                            items: [
                              ...draft.projects.items,
                              {
                                id: Date.now(),
                                title: 'New Project',
                                category: 'MERN',
                                description: 'Project description...',
                                tags: ['React', 'Node.js'],
                                accent: '#dbeafe',
                                image: '',
                                live: '',
                                code: '',
                              },
                            ],
                          },
                        })
                      }
                      className="px-4 py-2.5 rounded-full bg-black text-white text-xs font-bold uppercase whitespace-nowrap"
                    >
                      + Add Project
                    </button>
                  </div>

                  {draft.projects.items.map((proj, idx) => (
                    <div key={proj.id ?? idx} className="p-4 rounded-2xl bg-white border border-black/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black uppercase tracking-wider text-black/60">
                          Project #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const next = draft.projects.items.filter((_, i) => i !== idx);
                            setDraft({ ...draft, projects: { ...draft.projects, items: next } });
                          }}
                          className="px-3 py-1 rounded-lg border border-red-200 text-red-600 text-xs font-bold hover:bg-red-50"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <div>
                          <label className={labelCls}>Title</label>
                          <input
                            className={inputCls}
                            value={proj.title}
                            onChange={(e) => {
                              const next = [...draft.projects.items];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setDraft({ ...draft, projects: { ...draft.projects, items: next } });
                            }}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Category</label>
                          <input
                            className={inputCls}
                            value={proj.category}
                            onChange={(e) => {
                              const next = [...draft.projects.items];
                              next[idx] = { ...next[idx], category: e.target.value };
                              setDraft({ ...draft, projects: { ...draft.projects, items: next } });
                            }}
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className={labelCls}>Description</label>
                          <textarea
                            rows={2}
                            className={inputCls}
                            value={proj.description}
                            onChange={(e) => {
                              const next = [...draft.projects.items];
                              next[idx] = { ...next[idx], description: e.target.value };
                              setDraft({ ...draft, projects: { ...draft.projects, items: next } });
                            }}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Tags (comma-separated)</label>
                          <input
                            className={inputCls}
                            value={(proj.tags || []).join(', ')}
                            onChange={(e) => {
                              const next = [...draft.projects.items];
                              next[idx] = {
                                ...next[idx],
                                tags: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                              };
                              setDraft({ ...draft, projects: { ...draft.projects, items: next } });
                            }}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Accent Color / Image URL</label>
                          <div className="flex gap-2">
                            <input
                              className={inputCls}
                              value={proj.accent || '#dbeafe'}
                              placeholder="#dbeafe"
                              onChange={(e) => {
                                const next = [...draft.projects.items];
                                next[idx] = { ...next[idx], accent: e.target.value };
                                setDraft({ ...draft, projects: { ...draft.projects, items: next } });
                              }}
                            />
                            <input
                              className={inputCls}
                              value={proj.image || ''}
                              placeholder="Image URL (optional)"
                              onChange={(e) => {
                                const next = [...draft.projects.items];
                                next[idx] = { ...next[idx], image: e.target.value };
                                setDraft({ ...draft, projects: { ...draft.projects, items: next } });
                              }}
                            />
                          </div>
                        </div>
                        <div>
                          <label className={labelCls}>Live Demo URL</label>
                          <input
                            className={inputCls}
                            value={proj.live || ''}
                            onChange={(e) => {
                              const next = [...draft.projects.items];
                              next[idx] = { ...next[idx], live: e.target.value };
                              setDraft({ ...draft, projects: { ...draft.projects, items: next } });
                            }}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Source Code URL (optional)</label>
                          <input
                            className={inputCls}
                            value={proj.code || ''}
                            placeholder="Leave blank to hide Source code button"
                            onChange={(e) => {
                              const next = [...draft.projects.items];
                              next[idx] = { ...next[idx], code: e.target.value };
                              setDraft({ ...draft, projects: { ...draft.projects, items: next } });
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'Experience' && (
                <div className="space-y-5">
                  <div className="flex items-end gap-4">
                    <div className="flex-1">
                      <label className={labelCls}>Section Heading</label>
                      <input
                        className={inputCls}
                        value={draft.experience.heading}
                        onChange={(e) =>
                          setDraft({ ...draft, experience: { ...draft.experience, heading: e.target.value } })
                        }
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          experience: {
                            ...draft.experience,
                            items: [
                              ...draft.experience.items,
                              {
                                role: 'Developer Role',
                                company: 'Company Name',
                                period: '2026 – Present',
                                summary: 'Role summary...',
                                bullets: ['Key achievement...'],
                              },
                            ],
                          },
                        })
                      }
                      className="px-4 py-2.5 rounded-full bg-black text-white text-xs font-bold uppercase whitespace-nowrap"
                    >
                      + Add Experience
                    </button>
                  </div>

                  {draft.experience.items.map((exp, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-white border border-black/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black uppercase tracking-wider text-black/60">
                          Role #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const next = draft.experience.items.filter((_, i) => i !== idx);
                            setDraft({ ...draft, experience: { ...draft.experience, items: next } });
                          }}
                          className="px-3 py-1 rounded-lg border border-red-200 text-red-600 text-xs font-bold hover:bg-red-50"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid sm:grid-cols-3 gap-3">
                        <div>
                          <label className={labelCls}>Role</label>
                          <input
                            className={inputCls}
                            value={exp.role}
                            onChange={(e) => {
                              const next = [...draft.experience.items];
                              next[idx] = { ...next[idx], role: e.target.value };
                              setDraft({ ...draft, experience: { ...draft.experience, items: next } });
                            }}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Company</label>
                          <input
                            className={inputCls}
                            value={exp.company}
                            onChange={(e) => {
                              const next = [...draft.experience.items];
                              next[idx] = { ...next[idx], company: e.target.value };
                              setDraft({ ...draft, experience: { ...draft.experience, items: next } });
                            }}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Period</label>
                          <input
                            className={inputCls}
                            value={exp.period}
                            onChange={(e) => {
                              const next = [...draft.experience.items];
                              next[idx] = { ...next[idx], period: e.target.value };
                              setDraft({ ...draft, experience: { ...draft.experience, items: next } });
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={labelCls}>Summary</label>
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={exp.summary}
                          onChange={(e) => {
                            const next = [...draft.experience.items];
                            next[idx] = { ...next[idx], summary: e.target.value };
                            setDraft({ ...draft, experience: { ...draft.experience, items: next } });
                          }}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Bullets (one per line)</label>
                        <textarea
                          rows={3}
                          className={inputCls}
                          value={(exp.bullets || []).join('\n')}
                          onChange={(e) => {
                            const next = [...draft.experience.items];
                            next[idx] = {
                              ...next[idx],
                              bullets: e.target.value.split('\n').filter((line) => line.trim() !== ''),
                            };
                            setDraft({ ...draft, experience: { ...draft.experience, items: next } });
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'Contact & Footer' && (
                <div className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Contact Heading</label>
                      <input
                        className={inputCls}
                        value={draft.contact.heading}
                        onChange={(e) => setDraft({ ...draft, contact: { ...draft.contact, heading: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Contact Email</label>
                      <input
                        className={inputCls}
                        value={draft.contact.email}
                        onChange={(e) => setDraft({ ...draft, contact: { ...draft.contact, email: e.target.value } })}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelCls}>Contact Subtitle</label>
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={draft.contact.subtitle}
                        onChange={(e) => setDraft({ ...draft, contact: { ...draft.contact, subtitle: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>GitHub URL</label>
                      <input
                        className={inputCls}
                        value={draft.contact.github}
                        onChange={(e) => setDraft({ ...draft, contact: { ...draft.contact, github: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>LinkedIn URL</label>
                      <input
                        className={inputCls}
                        value={draft.contact.linkedin}
                        onChange={(e) => setDraft({ ...draft, contact: { ...draft.contact, linkedin: e.target.value } })}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelCls}>WhatsApp URL</label>
                      <input
                        className={inputCls}
                        value={draft.contact.whatsapp}
                        onChange={(e) => setDraft({ ...draft, contact: { ...draft.contact, whatsapp: e.target.value } })}
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-black/10 grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Footer Brand</label>
                      <input
                        className={inputCls}
                        value={draft.footer.brand}
                        onChange={(e) => setDraft({ ...draft, footer: { ...draft.footer, brand: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Footer Tagline</label>
                      <input
                        className={inputCls}
                        value={draft.footer.tagline}
                        onChange={(e) => setDraft({ ...draft, footer: { ...draft.footer, tagline: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Copyright Text</label>
                      <input
                        className={inputCls}
                        value={draft.footer.copyright}
                        onChange={(e) => setDraft({ ...draft, footer: { ...draft.footer, copyright: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Right Subtext</label>
                      <input
                        className={inputCls}
                        value={draft.footer.subtext}
                        onChange={(e) => setDraft({ ...draft, footer: { ...draft.footer, subtext: e.target.value } })}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-4 border-t border-black/10 bg-white flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 rounded-full border border-red-200 text-red-600 text-xs font-bold uppercase tracking-wider hover:bg-red-50 transition-colors"
              >
                Reset Defaults
              </button>

              <div className="flex items-center gap-3">
                {saveError && (
                  <span className="text-xs font-semibold text-red-600">
                    {saveError}
                  </span>
                )}
                {savedNotice && (
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                    Saved!
                  </span>
                )}
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSave}
                  className="px-6 py-2.5 rounded-full bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-black/85 disabled:opacity-50 transition-colors"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
