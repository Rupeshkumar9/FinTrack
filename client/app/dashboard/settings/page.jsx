'use client';

import { useState, useEffect } from 'react';
import { useDashboardMode } from '@/context/DashboardModeContext';
import toast from 'react-hot-toast';
import { User, Plus, Trash2, X, Layers, Edit3, AlertTriangle } from 'lucide-react';
import { CategoryGridSkeleton } from '@/components/dashboard/DashboardSkeletons';
import ConfirmModal from '@/components/dashboard/ConfirmModal';
import UserAvatar from '@/components/dashboard/UserAvatar';

const EMOJI_PALETTE = [
  '📦', '🍔', '🚗', '🏠', '💡', '🛍️', '🎬', '🏥', '📚', '✈️',
  '💼', '💰', '📈', '🎁', '💵', '☕', '🎮', '👕', '💊', '📱',
  '🐕', '🏋️', '🎵', '🍕', '💻', '⚡', '🏖️', '🍿', '⛽', '🛒'
];

const COLOR_PALETTE = [
  '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6',
  '#ec4899', '#06b6d4', '#f97316', '#6366f1', '#64748b'
];

export default function SettingsPage() {
  const { activeUser: user, services, isGuest, resetVersion, updateProfile } = useDashboardMode();
  const { categoryService } = services;
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit Profile Modal State
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: '', email: '', currency: 'INR' });
  const [profileError, setProfileError] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: '',
    icon: '📦',
    color: '#6366f1',
    type: 'expense',
  });
  const [saving, setSaving] = useState(false);

  // Delete confirmation modal
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    loadCategories();
  }, [isGuest, resetVersion]);

  useEffect(() => {
    if (!showProfileModal) return;
    const handleKey = (e) => {
      if (e.key === 'Escape' && !savingProfile) {
        setShowProfileModal(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showProfileModal, savingProfile]);

  const openProfileModal = () => {
    setProfileForm({
      name: user?.name || '',
      email: user?.email || '',
      currency: user?.currency || 'INR',
    });
    setProfileError('');
    setShowProfileModal(true);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    const name = profileForm.name.trim();
    const email = profileForm.email.trim().toLowerCase();
    const currency = profileForm.currency;

    if (name.length < 2) {
      setProfileError('Name must be at least 2 characters.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setProfileError('Please enter a valid email address.');
      return;
    }

    setSavingProfile(true);
    setProfileError('');
    try {
      await updateProfile({ name, email, currency });
      toast.success('Profile updated');
      setShowProfileModal(false);
    } catch (err) {
      setProfileError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const isChangingCurrency = profileForm.currency !== (user?.currency || 'INR');

  const loadCategories = async () => {
    setLoading(true);
    try {
      const data = await categoryService.getAll();
      setCategories(data || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error('Category name is required');
      return;
    }

    setSaving(true);
    try {
      await categoryService.create({
        name: form.name.trim(),
        icon: form.icon,
        color: form.color,
        type: form.type,
      });
      toast.success('Category created!');
      setShowModal(false);
      setForm({ name: '', icon: '📦', color: '#6366f1', type: 'expense' });
      loadCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create category');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDeleteCategory = async () => {
    if (!categoryToDelete) return;
    setDeleting(true);
    try {
      await categoryService.delete(categoryToDelete.id);
      toast.success('Category deleted');
      setCategoryToDelete(null);
      loadCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cannot delete category with active transactions');
      setCategoryToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  const expenseCategories = categories.filter((c) => c.type === 'expense');
  const incomeCategories = categories.filter((c) => c.type === 'income');

  return (
    <div className="space-y-6 max-w-4xl animate-fade-scale">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          System & Account Settings
        </h1>
        <p className="text-sm text-[#9898b0] mt-1">
          Manage your account profile and customize your income & expense categories.
        </p>
      </div>

      {/* Profile Card */}
      <div className="glass-card p-6 border border-white/10">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <User size={18} className="text-[#4e8cff]" />
            <span>User Profile</span>
          </h2>

          <button
            type="button"
            onClick={openProfileModal}
            className="px-3.5 py-2 rounded-xl font-semibold text-xs text-white bg-orange-500 hover:bg-orange-600 shadow-md shadow-orange-500/20 transition-all inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Edit3 size={14} /> Edit Profile
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <UserAvatar user={user} size="lg" />

          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white">{user?.name || 'User'}</h3>
            <p className="text-sm text-[#9898b0]">{user?.email}</p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 text-[#4e8cff] font-semibold border border-blue-500/20">
                Active Currency: {user?.currency || 'INR'}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-[#00d68f] font-semibold border border-emerald-500/20">
                Status: {isGuest ? 'Demo Preview' : 'Verified'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Manager Card */}
      <div className="glass-card p-6 border border-white/10 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Layers size={18} className="text-purple-400" />
              <span>Category Management</span>
            </h2>
            <p className="text-xs text-[#9898b0] mt-0.5">
              Personalize tags and emojis for tracking income and expenses.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-orange-500 hover:bg-orange-600 shadow-md shadow-orange-500/20 transition-all inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus size={15} /> Add Category
          </button>
        </div>

        {/* Expense Categories */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-3 flex items-center gap-1.5">
            <span>🔴 Expense Categories</span>
            <span className="text-[#9898b0] font-normal">
              ({loading ? '...' : expenseCategories.length})
            </span>
          </h3>

          {loading ? (
            <CategoryGridSkeleton count={8} />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              {expenseCategories.map((c) => (
                <div
                  key={c.id}
                  className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between group hover:border-white/15 transition-all"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-lg">{c.icon}</span>
                    <span className="text-xs font-semibold text-white truncate">{c.name}</span>
                  </div>
                  <button
                    onClick={() => setCategoryToDelete(c)}
                    className="opacity-0 group-hover:opacity-100 text-[#64748b] hover:text-[#ff6b6b] transition-all p-1 cursor-pointer"
                    title="Delete Category"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Income Categories */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5">
            <span>💚 Income Categories</span>
            <span className="text-[#9898b0] font-normal">
              ({loading ? '...' : incomeCategories.length})
            </span>
          </h3>

          {loading ? (
            <CategoryGridSkeleton count={4} />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              {incomeCategories.map((c) => (
                <div
                  key={c.id}
                  className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between group hover:border-white/15 transition-all"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-lg">{c.icon}</span>
                    <span className="text-xs font-semibold text-white truncate">{c.name}</span>
                  </div>
                  <button
                    onClick={() => setCategoryToDelete(c)}
                    className="opacity-0 group-hover:opacity-100 text-[#64748b] hover:text-[#ff6b6b] transition-all p-1 cursor-pointer"
                    title="Delete Category"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ─── ADD CATEGORY MODAL ─── */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card max-w-md w-full p-6 border border-white/15 bg-[#141426] animate-fade-scale">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <h3 className="text-lg font-bold text-white">Create Custom Category</h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 rounded-lg text-[#9898b0] hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#9898b0] mb-1.5">
                  Category Type
                </label>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-black/40 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, type: 'expense' })}
                    className={`py-2 rounded-lg text-xs font-bold transition-all ${
                      form.type === 'expense'
                        ? 'bg-rose-500 text-white shadow-md'
                        : 'text-[#9898b0]'
                    }`}
                  >
                    🔴 Expense
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, type: 'income' })}
                    className={`py-2 rounded-lg text-xs font-bold transition-all ${
                      form.type === 'income'
                        ? 'bg-emerald-500 text-white shadow-md'
                        : 'text-[#9898b0]'
                    }`}
                  >
                    💚 Income
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#9898b0] mb-1.5">
                  Category Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Subscriptions, Pet Food, Dividend"
                  className="dark-input"
                />
              </div>

              {/* Emoji Picker Grid */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#9898b0] mb-1.5">
                  Choose Icon: <span className="text-white text-sm ml-1">{form.icon}</span>
                </label>
                <div className="p-2.5 rounded-xl bg-black/40 border border-white/10 grid grid-cols-6 sm:grid-cols-10 gap-1.5 max-h-36 overflow-y-auto">
                  {EMOJI_PALETTE.map((emoji, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setForm({ ...form, icon: emoji })}
                      className={`w-8 h-8 rounded-lg text-base flex items-center justify-center transition-all cursor-pointer ${
                        form.icon === emoji ? 'bg-blue-500/30 scale-110 border border-blue-500' : 'hover:bg-white/10'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Picker Palette */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#9898b0] mb-1.5">
                  Accent Color
                </label>
                <div className="flex items-center gap-2">
                  {COLOR_PALETTE.map((color, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setForm({ ...form, color })}
                      style={{ backgroundColor: color }}
                      className={`w-7 h-7 rounded-full transition-transform cursor-pointer ${
                        form.color === color ? 'scale-125 ring-2 ring-white' : 'opacity-70 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#9898b0] hover:text-white bg-white/5 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-orange-500 hover:bg-orange-600 shadow-md shadow-orange-500/20 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {saving ? 'Creating...' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* ─── EDIT PROFILE MODAL ─── */}
      {showProfileModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => {
            if (!savingProfile) setShowProfileModal(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-profile-title"
            onClick={(e) => e.stopPropagation()}
            className="glass-card max-w-md w-full p-6 border border-white/15 bg-[#141426] animate-fade-scale"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
              <h3 id="edit-profile-title" className="text-lg font-bold text-white">
                Edit Profile
              </h3>
              <button
                type="button"
                disabled={savingProfile}
                onClick={() => setShowProfileModal(false)}
                aria-label="Close edit profile modal"
                className="p-1 rounded-lg text-[#9898b0] hover:text-white cursor-pointer disabled:opacity-50"
              >
                <X size={18} />
              </button>
            </div>

            {profileError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-medium">
                {profileError}
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#9898b0] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="dark-input"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#9898b0] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  placeholder="you@example.com"
                  className="dark-input"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#9898b0] mb-1.5">
                  Preferred Currency
                </label>
                <select
                  value={profileForm.currency}
                  onChange={(e) => setProfileForm({ ...profileForm, currency: e.target.value })}
                  className="dark-input cursor-pointer"
                >
                  <option value="INR">₹ INR — Indian Rupee</option>
                  <option value="USD">$ USD — US Dollar</option>
                  <option value="EUR">€ EUR — Euro</option>
                  <option value="GBP">£ GBP — British Pound</option>
                </select>
                {isChangingCurrency && (
                  <div
                    role="alert"
                    className="mt-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs text-amber-400 leading-relaxed"
                  >
                    <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                    <span>
                      Switching from <strong>{user?.currency || 'INR'}</strong> to{' '}
                      <strong>{profileForm.currency}</strong> changes the display symbol and
                      formatting only. Existing transactions and budgets will <strong>not</strong> be
                      converted. Best used if you selected the wrong currency at signup or cleared
                      your data.
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  disabled={savingProfile}
                  onClick={() => setShowProfileModal(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#9898b0] hover:text-white bg-white/5 cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-orange-500 hover:bg-orange-600 shadow-md shadow-orange-500/20 transition-colors inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {savingProfile && (
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  )}
                  <span>{savingProfile ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={!!categoryToDelete}
        title="Delete category?"
        description={
          categoryToDelete
            ? `Are you sure you want to delete "${categoryToDelete.icon} ${categoryToDelete.name}"? Categories with existing transactions cannot be removed.`
            : ''
        }
        confirmLabel="Delete category"
        loading={deleting}
        onConfirm={handleConfirmDeleteCategory}
        onCancel={() => setCategoryToDelete(null)}
      />
    </div>
  );
}

