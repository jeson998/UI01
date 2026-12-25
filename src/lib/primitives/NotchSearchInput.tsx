import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CloseIcon, SearchGlassIcon } from '../icons/Icons';
import { lpEase } from '../motion/motionTokens';
import { cn } from '../utils/cn';

export interface SearchSuggestion {
  id: string;
  title: string;
  subtitle: string;
  meta?: string;
  category: string;
}

export interface NotchSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  suggestions?: SearchSuggestion[];
  onSelectSuggestion?: (item: SearchSuggestion) => void;
  className?: string;
}

/**
 * Signature top-center embedded dark graphite search capsule with 42px crisp
 * white circular magnifying-glass orb, keyboard shortcut (`⌘K`), and live frosted results.
 */
export const NotchSearchInput: React.FC<NotchSearchInputProps> = ({
  value,
  onChange,
  placeholder = 'Search accounts',
  suggestions = [],
  onSelectSuggestion,
  className,
}) => {
  const [focused, setFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === 'Escape' && focused) {
        inputRef.current?.blur();
        setFocused(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focused]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const showDropdown = focused && (value.trim().length > 0 || suggestions.length > 0);

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <div
        className={cn(
          'lp-graphite flex h-[50px] w-[206px] sm:w-[214px] items-center gap-2.5 rounded-full p-[4px] pr-3.5 transition-all duration-200',
          focused && 'ring-2 ring-[var(--lp-ink-primary)]/15 w-[236px] sm:w-[248px]'
        )}
      >
        <button
          type="button"
          aria-label="Focus search"
          onClick={() => inputRef.current?.focus()}
          className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-white text-[#161619] shadow-sm transition-transform duration-150 active:scale-95"
        >
          <SearchGlassIcon size={17} />
        </button>

        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="w-full min-w-0 bg-transparent text-[12.5px] font-normal text-[var(--lp-graphite-text)] placeholder:text-[var(--lp-graphite-placeholder)] focus:outline-none"
        />

        {value.length > 0 && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              onChange('');
              inputRef.current?.focus();
            }}
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[var(--lp-graphite-placeholder)] hover:text-[var(--lp-graphite-text)]"
          >
            <CloseIcon size={13} />
          </button>
        )}
      </div>

      {/* Live Frosted Quick-Search Results Dropdown */}
      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.2, ease: lpEase.snappyOut }}
            className="lp-glass absolute left-1/2 top-[58px] z-50 w-[300px] -translate-x-1/2 rounded-[22px] p-2 shadow-[var(--lp-shadow-shell)]"
          >
            <div className="flex items-center justify-between px-2.5 py-1.5 text-[10.5px] font-medium text-[var(--lp-ink-subtle)]">
              <span>{value.trim() ? `Results for "${value}"` : 'Quick Jump'}</span>
              <span className="rounded-md bg-black/5 px-1.5 py-0.5 text-[9.5px]">ESC</span>
            </div>

            {suggestions.length === 0 ? (
              <div className="px-3 py-4 text-center text-[12px] text-[var(--lp-ink-muted)]">
                No matching accounts, cards, or offers.
              </div>
            ) : (
              <ul className="max-h-[240px] space-y-1 overflow-y-auto">
                {suggestions.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectSuggestion?.(item);
                        setFocused(false);
                      }}
                      className="flex w-full items-center justify-between rounded-[14px] px-2.5 py-2 text-left transition-colors hover:bg-[var(--lp-white-surface)]/80"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-[12.5px] font-semibold text-[var(--lp-ink-primary)]">
                          {item.title}
                        </div>
                        <div className="truncate text-[11px] text-[var(--lp-ink-muted)]">
                          {item.category} · {item.subtitle}
                        </div>
                      </div>
                      {item.meta && (
                        <span className="lp-tabular ml-2 shrink-0 rounded-full bg-[var(--lp-white-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--lp-ink-primary)] shadow-sm">
                          {item.meta}
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
