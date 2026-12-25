import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CloseIcon } from '../icons/Icons';
import { lpEase, lpSpring } from '../motion/motionTokens';
import { cn } from '../utils/cn';

export interface ModalSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidthClassName?: string;
}

/**
 * Porcelain Frosted Dialog matching the exact Liquid Porcelain material tokens
 * (blur 28px, 32px corner radius, 1px specular border, Escape key close).
 */
export const ModalSheet: React.FC<ModalSheetProps> = ({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClassName = 'max-w-[460px]',
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          {/* Soft porcelain studio scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: lpEase.dissolve }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-[6px]"
          />

          {/* Frosted Dialog Container */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={lpSpring.modal}
            className={cn(
              'lp-shell relative z-10 w-full rounded-[32px] p-6',
              maxWidthClassName
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[19px] font-semibold tracking-[-0.02em] text-[var(--lp-ink-primary)]">
                  {title}
                </h2>
                {subtitle && (
                  <p className="mt-0.5 text-[12.5px] text-[var(--lp-ink-muted)]">{subtitle}</p>
                )}
              </div>

              <button
                type="button"
                aria-label="Close modal"
                onClick={onClose}
                className="lp-surface-white flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--lp-ink-primary)] transition-transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                <CloseIcon size={15} />
              </button>
            </div>

            <div className="mt-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
