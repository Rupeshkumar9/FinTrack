'use client';

import { useEffect, useId, useRef } from 'react';
import { Trash2, RotateCcw, X } from 'lucide-react';
import { useDashboardTheme } from '@/context/DashboardThemeContext';

export default function ConfirmModal({
  open,
  title = 'Confirm action',
  description = 'Are you sure you want to continue?',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  loading = false,
  onConfirm,
  onCancel,
}) {
  const { isLight } = useDashboardTheme();
  const titleId = useId();
  const descId = useId();
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const rafId = window.requestAnimationFrame(() => {
      cancelRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !loading) {
        onCancel?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, loading, onCancel]);

  if (!open) return null;

  const isWarning = variant === 'warning';
  const Icon = isWarning ? RotateCcw : Trash2;

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => {
        if (!loading) onCancel?.();
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        onClick={(e) => e.stopPropagation()}
        className={`glass-card max-w-md w-full p-6 border animate-fade-scale ${
          isLight
            ? 'bg-white border-neutral-200'
            : 'bg-[#141426] border-white/15'
        }`}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10 mb-5">
          <div className="flex items-start gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                isWarning
                  ? isLight
                    ? 'bg-orange-50 border-orange-200 text-orange-600'
                    : 'bg-orange-500/15 border-orange-500/30 text-orange-400'
                  : isLight
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'bg-rose-500/15 border-rose-500/30 text-rose-400'
              }`}
            >
              <Icon size={18} />
            </div>
            <div>
              <h3
                id={titleId}
                className={`text-lg font-bold leading-tight ${
                  isLight ? 'text-neutral-950' : 'text-white'
                }`}
              >
                {title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            aria-label="Close confirmation dialog"
            className={`p-1 rounded-lg transition-colors cursor-pointer disabled:opacity-50 ${
              isLight
                ? 'text-neutral-500 hover:text-neutral-950 hover:bg-neutral-100'
                : 'text-[#9898b0] hover:text-white hover:bg-white/10'
            }`}
          >
            <X size={18} />
          </button>
        </div>

        <p
          id={descId}
          className={`text-sm leading-relaxed mb-6 ${
            isLight ? 'text-neutral-600' : 'text-[#c4c4d8]'
          }`}
        >
          {description}
        </p>

        <div className="flex items-center justify-end gap-3">
          <button
            ref={cancelRef}
            type="button"
            disabled={loading}
            onClick={onCancel}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 focus:outline-none focus-visible:ring-2 ${
              isLight
                ? 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 focus-visible:ring-neutral-400'
                : 'bg-white/5 text-[#9898b0] hover:text-white hover:bg-white/10 focus-visible:ring-white/30'
            }`}
          >
            {cancelLabel}
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white transition-colors cursor-pointer disabled:opacity-60 inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              isWarning
                ? 'bg-orange-500 hover:bg-orange-600 focus-visible:ring-orange-500'
                : 'bg-rose-500 hover:bg-rose-600 focus-visible:ring-rose-500'
            }`}
          >
            {loading && (
              <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            )}
            <span>{loading ? 'Processing...' : confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
