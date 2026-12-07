import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiGrid,
  FiImage,
  FiHome,
  FiPhone,
  FiSettings,
  FiLogOut,
  FiPlus,
  FiTrash2,
  FiEdit2,
  FiEye,
  FiEyeOff,
  FiArrowUp,
  FiArrowDown,
  FiUpload,
  FiCheck,
  FiExternalLink,
  FiRotateCcw,
  FiStar,
} from 'react-icons/fi';
import { useSite } from '../../context/SiteContext';
import { useAuth } from '../../context/AuthContext';

const TABS = [
  { id: 'overview', label: 'Dashboard', icon: FiGrid },
  { id: 'artworks', label: 'Artworks & Gallery', icon: FiImage },
  { id: 'home', label: 'Home Page', icon: FiHome },
  { id: 'contact', label: 'Contact & Shipping', icon: FiPhone },
  { id: 'settings', label: 'Site Settings', icon: FiSettings },
];

export default function AdminDashboardPage() {
  const {
    siteData,
    sortedArtworks,
    resolveImage,
    uploadImageFile,
    addArtwork,
    updateArtwork,
    deleteArtwork,
    reorderArtworks,
    addCategory,
    deleteCategory,
    updateHomeContent,
    updateContactInfo,
    updateShippingInfo,
    updateSiteSettings,
    resetToDefaults,
  } = useSite();

  const { logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [toast, setToast] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [editingArt, setEditingArt] = useState(null);
  const [uploading, setUploading] = useState(false);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  const totalArtworks = sortedArtworks.length;
  const publishedCount = sortedArtworks.filter((a) => a.published !== false).length;
  const draftCount = totalArtworks - publishedCount;
  const categoryCount = siteData.categories.filter((c) => c !== 'All').length;

  const moveArtwork = (index, direction) => {
    const ids = sortedArtworks.map((a) => a.id);
    const target = index + direction;
    if (target < 0 || target >= ids.length) return;
    [ids[index], ids[target]] = [ids[target], ids[index]];
    reorderArtworks(ids);
    notify('Display order updated');
  };

  const handleArtworkImageUpload = async (e, onDone) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const ref = await uploadImageFile(file);
      onDone(ref);
      notify('Image optimized & saved to IndexedDB');
    } catch (err) {
      notify(err.message || 'Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const startNewArtwork = () => {
    setEditingArt({
      isNew: true,
      title: '',
      category: siteData.categories.find((c) => c !== 'All') || 'Paintings',
      description: '',
      medium: '',
      dimensions: '',
      year: String(new Date().getFullYear()),
      priceLabel: 'Available',
      image: '/image copy 2.png',
      featured: true,
      published: true,
      order: sortedArtworks.length + 1,
    });
  };

  const saveArtworkForm = (e) => {
    e.preventDefault();
    if (!editingArt.title.trim()) return;
    if (editingArt.isNew) {
      const { isNew, ...payload } = editingArt;
      addArtwork(payload);
      notify('New artwork added');
    } else {
      updateArtwork(editingArt.id, editingArt);
      notify('Artwork updated');
    }
    setEditingArt(null);
  };

  return (
    <div className="min-h-screen bg-[#05070b] text-slate-100 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#070b13] p-5 flex flex-col justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-7">
            <span className="h-9 w-9 rounded-full border-2 border-sky-400/80 bg-[#081224] flex items-center justify-center font-serif font-bold text-sky-400">
              C
            </span>
            <div>
              <p className="text-sm font-semibold text-white">
                {siteData.siteSettings.brandName}
              </p>
              <p className="text-[11px] text-sky-400">Admin Studio</p>
            </div>
          </div>

          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-sky-500/15 text-sky-300 border border-sky-400/35'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex lg:flex-col gap-2">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-slate-300 border border-white/10 hover:border-sky-400/40 hover:text-white transition-colors"
          >
            <FiExternalLink className="w-3.5 h-3.5" />
            <span>View Live Site</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-rose-300 bg-rose-500/10 border border-rose-500/25 hover:bg-rose-500/20 transition-colors cursor-pointer"
          >
            <FiLogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full mx-auto">
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0b1526] border border-sky-400/50 text-xs font-medium text-sky-200 shadow-2xl">
            <FiCheck className="w-4 h-4 text-sky-400" />
            <span>{toast}</span>
          </div>
        )}

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
                Dashboard Overview
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                Manage artworks, gallery categories, homepage copy, contact details,
                and site settings.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Artworks', value: totalArtworks, accent: 'text-white' },
                { label: 'Published', value: publishedCount, accent: 'text-sky-400' },
                { label: 'Drafts', value: draftCount, accent: 'text-amber-300' },
                { label: 'Categories', value: categoryCount, accent: 'text-emerald-400' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-[#080d17] p-5"
                >
                  <p className="text-xs text-slate-400">{stat.label}</p>
                  <p className={`font-serif text-4xl font-bold mt-2 ${stat.accent}`}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-sky-400/20 bg-sky-500/[0.04] p-6 space-y-2">
              <h2 className="font-serif text-xl font-semibold text-white">
                Storage & Persistence Configuration
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                This admin panel runs in <strong>Local Development Persistence Mode</strong>:
                all structured content is saved to <code>localStorage</code>, and
                uploaded/replaced images are automatically compressed to WebP and
                persisted in browser <code>IndexedDB</code> (<code>creativeboysonu_media_db</code>)
                so they survive page reloads. For multi-device production hosting,
                connect <code>src/utils/storage.js</code> to your backend API and
                object storage (S3 / Cloudinary).
              </p>
            </div>
          </div>
        )}

        {/* ARTWORKS & GALLERY TAB */}
        {activeTab === 'artworks' && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-3xl font-semibold text-white">
                  Artworks & Gallery
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Add, edit, reorder, publish/unpublish, or replace artwork images.
                </p>
              </div>
              <button
                type="button"
                onClick={startNewArtwork}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#1d9bf0] to-[#0ea5e9] shadow-[0_0_20px_rgba(46,163,255,0.4)] cursor-pointer"
              >
                <FiPlus className="w-4 h-4" />
                <span>Add Artwork</span>
              </button>
            </div>

            {/* Category Manager */}
            <div className="rounded-2xl border border-white/10 bg-[#080d17] p-5 space-y-4">
              <h2 className="text-sm font-semibold text-white">Manage Categories</h2>
              <div className="flex flex-wrap gap-2">
                {siteData.categories.map((cat) => (
                  <span
                    key={cat}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs bg-white/[0.04] border border-white/10 text-slate-200"
                  >
                    <span>{cat}</span>
                    {cat !== 'All' && (
                      <button
                        type="button"
                        onClick={() => {
                          deleteCategory(cat);
                          notify(`Removed category "${cat}"`);
                        }}
                        className="text-slate-400 hover:text-rose-400 cursor-pointer"
                        aria-label={`Delete ${cat}`}
                      >
                        ×
                      </button>
                    )}
                  </span>
                ))}
              </div>
              <div className="flex gap-2 max-w-sm">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="New category name..."
                  className="flex-1 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white focus:outline-none focus:border-sky-400/60"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newCategory.trim()) return;
                    addCategory(newCategory);
                    setNewCategory('');
                    notify('Category added');
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-400/30 hover:bg-sky-500/30 cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Artwork Editor Modal / Drawer */}
            {editingArt && (
              <form
                onSubmit={saveArtworkForm}
                className="rounded-2xl border border-sky-400/40 bg-[#09101d] p-6 space-y-5 shadow-2xl"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl font-semibold text-white">
                    {editingArt.isNew ? 'Add New Artwork' : `Edit: ${editingArt.title}`}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditingArt(null)}
                    className="text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-4 space-y-3">
                    <div className="aspect-square rounded-xl overflow-hidden border border-white/10 bg-black">
                      <img
                        src={resolveImage(editingArt.image)}
                        alt={editingArt.title || 'Preview'}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium bg-white/[0.05] border border-white/15 hover:border-sky-400/50 cursor-pointer">
                      <FiUpload className="w-4 h-4 text-sky-400" />
                      <span>{uploading ? 'Optimizing...' : 'Upload / Replace Image'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleArtworkImageUpload(e, (ref) =>
                            setEditingArt((prev) => ({ ...prev, image: ref }))
                          )
                        }
                      />
                    </label>
                  </div>

                  <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Title *</label>
                      <input
                        type="text"
                        required
                        value={editingArt.title}
                        onChange={(e) =>
                          setEditingArt({ ...editingArt, title: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Category</label>
                      <select
                        value={editingArt.category}
                        onChange={(e) =>
                          setEditingArt({ ...editingArt, category: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0c1424] border border-white/10 text-sm text-white"
                      >
                        {siteData.categories
                          .filter((c) => c !== 'All')
                          .map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Medium</label>
                      <input
                        type="text"
                        value={editingArt.medium || ''}
                        onChange={(e) =>
                          setEditingArt({ ...editingArt, medium: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Dimensions</label>
                      <input
                        type="text"
                        value={editingArt.dimensions || ''}
                        onChange={(e) =>
                          setEditingArt({ ...editingArt, dimensions: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Year</label>
                      <input
                        type="text"
                        value={editingArt.year || ''}
                        onChange={(e) =>
                          setEditingArt({ ...editingArt, year: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Status Label</label>
                      <input
                        type="text"
                        value={editingArt.priceLabel || ''}
                        onChange={(e) =>
                          setEditingArt({ ...editingArt, priceLabel: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs text-slate-300 mb-1">Description</label>
                      <textarea
                        rows={3}
                        value={editingArt.description || ''}
                        onChange={(e) =>
                          setEditingArt({ ...editingArt, description: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white resize-none"
                      />
                    </div>

                    <div className="sm:col-span-2 flex flex-wrap items-center gap-6 pt-1">
                      <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingArt.published !== false}
                          onChange={(e) =>
                            setEditingArt({ ...editingArt, published: e.target.checked })
                          }
                          className="accent-sky-400"
                        />
                        <span>Published</span>
                      </label>
                      <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(editingArt.featured)}
                          onChange={(e) =>
                            setEditingArt({ ...editingArt, featured: e.target.checked })
                          }
                          className="accent-amber-400"
                        />
                        <span>Featured</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#1d9bf0] to-[#0ea5e9] cursor-pointer"
                  >
                    Save Artwork
                  </button>
                </div>
              </form>
            )}

            {/* Artworks Table / List */}
            <div className="space-y-3">
              {sortedArtworks.map((art, index) => (
                <div
                  key={art.id}
                  className="rounded-2xl border border-white/10 bg-[#080d17] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={resolveImage(art.image)}
                      alt={art.title}
                      className="h-16 w-16 rounded-xl object-cover border border-white/10 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-serif text-lg font-semibold text-white">
                          {art.title}
                        </h3>
                        {art.featured && (
                          <FiStar className="w-3.5 h-3.5 text-amber-400" title="Featured" />
                        )}
                      </div>
                      <p className="text-xs text-slate-400">
                        {art.category} • Order #{index + 1} •{' '}
                        <span
                          className={
                            art.published !== false ? 'text-emerald-400' : 'text-amber-300'
                          }
                        >
                          {art.published !== false ? 'Published' : 'Draft'}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => moveArtwork(index, -1)}
                      disabled={index === 0}
                      className="p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white disabled:opacity-30 cursor-pointer"
                      title="Move up"
                    >
                      <FiArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveArtwork(index, 1)}
                      disabled={index === sortedArtworks.length - 1}
                      className="p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white disabled:opacity-30 cursor-pointer"
                      title="Move down"
                    >
                      <FiArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateArtwork(art.id, { published: art.published === false });
                        notify(art.published === false ? 'Published' : 'Moved to drafts');
                      }}
                      className="p-2 rounded-lg border border-white/10 text-slate-300 hover:text-sky-400 cursor-pointer"
                      title={art.published !== false ? 'Unpublish' : 'Publish'}
                    >
                      {art.published !== false ? (
                        <FiEye className="w-3.5 h-3.5" />
                      ) : (
                        <FiEyeOff className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingArt({ ...art })}
                      className="p-2 rounded-lg border border-white/10 text-slate-300 hover:text-sky-400 cursor-pointer"
                      title="Edit"
                    >
                      <FiEdit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteArtwork(art.id);
                        notify('Artwork deleted');
                      }}
                      className="p-2 rounded-lg border border-rose-500/20 text-rose-400 hover:bg-rose-500/15 cursor-pointer"
                      title="Delete"
                    >
                      <FiTrash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HOME PAGE MANAGEMENT TAB */}
        {activeTab === 'home' && (
          <div className="space-y-6">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-white">
                Home Page Content
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Changes update the live homepage immediately.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#080d17] p-6 space-y-5">
              <h2 className="font-serif text-xl text-sky-400">Hero Section</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Title Prefix</label>
                  <input
                    type="text"
                    value={siteData.homeContent.heroTitlePrefix}
                    onChange={(e) =>
                      updateHomeContent({ heroTitlePrefix: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Title Blue Accent</label>
                  <input
                    type="text"
                    value={siteData.homeContent.heroTitleAccent}
                    onChange={(e) =>
                      updateHomeContent({ heroTitleAccent: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Subtitle</label>
                  <input
                    type="text"
                    value={siteData.homeContent.heroSubtitle}
                    onChange={(e) =>
                      updateHomeContent({ heroSubtitle: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Script Text</label>
                  <input
                    type="text"
                    value={siteData.homeContent.heroScriptText}
                    onChange={(e) =>
                      updateHomeContent({ heroScriptText: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Primary CTA</label>
                  <input
                    type="text"
                    value={siteData.homeContent.heroPrimaryCta}
                    onChange={(e) =>
                      updateHomeContent({ heroPrimaryCta: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Secondary CTA</label>
                  <input
                    type="text"
                    value={siteData.homeContent.heroSecondaryCta}
                    onChange={(e) =>
                      updateHomeContent({ heroSecondaryCta: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs text-slate-300 mb-1">Hero Description</label>
                  <textarea
                    rows={2}
                    value={siteData.homeContent.heroDescription}
                    onChange={(e) =>
                      updateHomeContent({ heroDescription: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white resize-none"
                  />
                </div>
                <div className="sm:col-span-2 flex items-center gap-4">
                  <img
                    src={resolveImage(siteData.homeContent.heroImage)}
                    alt="Hero preview"
                    className="h-16 w-16 rounded-xl object-cover border border-white/10"
                  />
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-white/[0.05] border border-white/15 cursor-pointer hover:border-sky-400/50">
                    <FiUpload className="w-4 h-4 text-sky-400" />
                    <span>Replace Hero Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleArtworkImageUpload(e, (ref) =>
                          updateHomeContent({ heroImage: ref })
                        )
                      }
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#080d17] p-6 space-y-5">
              <h2 className="font-serif text-xl text-sky-400">About & Decorative Sections</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs text-slate-300 mb-1">About Description</label>
                  <textarea
                    rows={3}
                    value={siteData.homeContent.aboutDescription}
                    onChange={(e) =>
                      updateHomeContent({ aboutDescription: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white resize-none"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src={resolveImage(siteData.homeContent.aboutImage)}
                    alt="About preview"
                    className="h-16 w-16 rounded-xl object-cover border border-white/10"
                  />
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-white/[0.05] border border-white/15 cursor-pointer hover:border-sky-400/50">
                    <FiUpload className="w-4 h-4 text-sky-400" />
                    <span>Replace About Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleArtworkImageUpload(e, (ref) =>
                          updateHomeContent({ aboutImage: ref })
                        )
                      }
                    />
                  </label>
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src={resolveImage(siteData.homeContent.contactDecorativeImage)}
                    alt="Splash preview"
                    className="h-16 w-16 rounded-xl object-cover border border-white/10"
                  />
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-white/[0.05] border border-white/15 cursor-pointer hover:border-sky-400/50">
                    <FiUpload className="w-4 h-4 text-sky-400" />
                    <span>Replace Contact Splash</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleArtworkImageUpload(e, (ref) =>
                          updateHomeContent({ contactDecorativeImage: ref })
                        )
                      }
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CONTACT & SHIPPING TAB */}
        {activeTab === 'contact' && (
          <div className="space-y-6">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-white">
                Contact & Shipping
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Update public phone, email, Instagram, and shipping bar details.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#080d17] p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={siteData.contactInfo.phone}
                  onChange={(e) => updateContactInfo({ phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={siteData.contactInfo.email}
                  onChange={(e) => updateContactInfo({ email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Instagram Handle</label>
                <input
                  type="text"
                  value={siteData.contactInfo.instagramHandle}
                  onChange={(e) =>
                    updateContactInfo({ instagramHandle: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Instagram URL</label>
                <input
                  type="url"
                  value={siteData.contactInfo.instagramUrl}
                  onChange={(e) =>
                    updateContactInfo({ instagramUrl: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#080d17] p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Shipping Title</label>
                <input
                  type="text"
                  value={siteData.shippingInfo.globalTitle}
                  onChange={(e) =>
                    updateShippingInfo({ globalTitle: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Shipping Subtitle</label>
                <input
                  type="text"
                  value={siteData.shippingInfo.globalSubtitle}
                  onChange={(e) =>
                    updateShippingInfo({ globalSubtitle: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Security Title</label>
                <input
                  type="text"
                  value={siteData.shippingInfo.secureTitle}
                  onChange={(e) =>
                    updateShippingInfo({ secureTitle: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Security Subtitle</label>
                <input
                  type="text"
                  value={siteData.shippingInfo.secureSubtitle}
                  onChange={(e) =>
                    updateShippingInfo({ secureSubtitle: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* SITE SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-3xl font-semibold text-white">
                  Site Settings & SEO
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Configure branding, social links, footer copyright, and SEO metadata.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  resetToDefaults();
                  notify('Restored default site content');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-amber-300 border border-amber-400/30 hover:bg-amber-500/10 cursor-pointer"
              >
                <FiRotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Defaults</span>
              </button>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#080d17] p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Brand Name</label>
                <input
                  type="text"
                  value={siteData.siteSettings.brandName}
                  onChange={(e) =>
                    updateSiteSettings({ brandName: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Footer Tagline</label>
                <input
                  type="text"
                  value={siteData.siteSettings.tagline}
                  onChange={(e) =>
                    updateSiteSettings({ tagline: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-slate-300 mb-1">Copyright Text</label>
                <input
                  type="text"
                  value={siteData.siteSettings.copyrightText}
                  onChange={(e) =>
                    updateSiteSettings({ copyrightText: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-slate-300 mb-1">SEO Title</label>
                <input
                  type="text"
                  value={siteData.siteSettings.seoTitle}
                  onChange={(e) =>
                    updateSiteSettings({ seoTitle: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-slate-300 mb-1">SEO Description</label>
                <textarea
                  rows={2}
                  value={siteData.siteSettings.seoDescription}
                  onChange={(e) =>
                    updateSiteSettings({ seoDescription: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white resize-none"
                />
              </div>

              <div className="sm:col-span-2 flex items-center gap-4 pt-2">
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-white/[0.05] border border-white/15 cursor-pointer hover:border-sky-400/50">
                  <FiUpload className="w-4 h-4 text-sky-400" />
                  <span>Upload Custom Logo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleArtworkImageUpload(e, (ref) =>
                        updateSiteSettings({ logoImage: ref })
                      )
                    }
                  />
                </label>
                {siteData.siteSettings.logoImage && (
                  <button
                    type="button"
                    onClick={() => updateSiteSettings({ logoImage: '' })}
                    className="text-xs text-slate-400 hover:text-rose-400 cursor-pointer"
                  >
                    Revert to Default Monogram
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Instagram URL</label>
                <input
                  type="url"
                  value={siteData.siteSettings.socialLinks.instagram}
                  onChange={(e) =>
                    updateSiteSettings({
                      socialLinks: { instagram: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">YouTube URL</label>
                <input
                  type="url"
                  value={siteData.siteSettings.socialLinks.youtube}
                  onChange={(e) =>
                    updateSiteSettings({
                      socialLinks: { youtube: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Pinterest URL</label>
                <input
                  type="url"
                  value={siteData.siteSettings.socialLinks.pinterest}
                  onChange={(e) =>
                    updateSiteSettings({
                      socialLinks: { pinterest: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Behance URL</label>
                <input
                  type="url"
                  value={siteData.siteSettings.socialLinks.behance}
                  onChange={(e) =>
                    updateSiteSettings({
                      socialLinks: { behance: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
