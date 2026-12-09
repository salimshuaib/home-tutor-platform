import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export default function SelectDropdown({
  id,
  value,
  onChange,
  options,
  placeholder,
  multiple = false,
  alignRight = false,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const selectedList = multiple ? (Array.isArray(value) ? value : []) : [];
  const hasSelection = multiple ? selectedList.length > 0 : Boolean(value);
  const displayText = multiple
    ? hasSelection
      ? selectedList.join(', ')
      : placeholder
    : value || placeholder;

  function handleSelect(option) {
    if (multiple) {
      const next = selectedList.includes(option)
        ? selectedList.filter((item) => item !== option)
        : [...selectedList, option];
      onChange(next);
    } else {
      onChange(option);
      setOpen(false);
    }
  }

  return (
    <div className="multi-dropdown" ref={rootRef}>
      <button
        id={id}
        type="button"
        className={`form-input multi-dropdown-trigger ${open ? 'open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className={hasSelection ? 'multi-value' : 'multi-placeholder'}>
          {displayText}
        </span>
        <ChevronDown size={16} className={`multi-chevron ${open ? 'rotated' : ''}`} />
      </button>

      {open && (
        <div
          className={`multi-dropdown-menu ${alignRight ? 'align-right' : ''}`}
          role="listbox"
          aria-multiselectable={multiple || undefined}
        >
          <div className="multi-dropdown-options">
            {options.map((option) => {
              const active = multiple ? selectedList.includes(option) : value === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`multi-dropdown-option ${active ? 'selected' : ''}`}
                  onClick={() => handleSelect(option)}
                >
                  {multiple ? (
                    <span className={`multi-checkbox ${active ? 'checked' : ''}`}>
                      {active && <Check size={12} />}
                    </span>
                  ) : (
                    <span className="single-check-slot">
                      {active && <Check size={14} />}
                    </span>
                  )}
                  <span className="dropdown-option-label">{option}</span>
                </button>
              );
            })}
          </div>
          {multiple && (
            <div className="multi-dropdown-footer">
              <button
                type="button"
                className="multi-clear-btn"
                onClick={() => onChange([])}
                disabled={!hasSelection}
              >
                Clear
              </button>
              <button
                type="button"
                className="multi-done-btn"
                onClick={() => setOpen(false)}
              >
                Done
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
