"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "@/components/icons";

type ContactSelectBaseProps = {
  /** Nome do `<input type="hidden">` enviado com o formulário. */
  name: string;
  options: readonly string[];
  placeholder?: string;
  /** Id do elemento que rotula o campo (`aria-labelledby`). */
  labelId?: string;
  invalid?: boolean;
};

export type SingleContactSelectProps = ContactSelectBaseProps & {
  multiple?: false;
  value: string;
  onChange: (value: string) => void;
};

export type MultipleContactSelectProps = ContactSelectBaseProps & {
  multiple: true;
  value: string[];
  onChange: (value: string[]) => void;
};

/** Seleção única (`value: string`) ou múltipla (`multiple`, `value: string[]`). */
export type ContactSelectProps = SingleContactSelectProps | MultipleContactSelectProps;

function getSelectedValues(props: ContactSelectProps): string[] {
  if (props.multiple) return props.value;
  return props.value ? [props.value] : [];
}

/** Listbox próprio do formulário de contato (teclado, clique fora fecha). */
export function ContactSelect(props: ContactSelectProps) {
  const { name, options, multiple = false, placeholder = "Selecione", labelId, invalid = false } = props;
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const idPrefix = `nt${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  const selectedValues = getSelectedValues(props);
  const displayValue = selectedValues.join(", ");

  const openMenu = () => {
    setIsOpen(true);
    setActiveIndex(Math.max(0, options.indexOf(selectedValues[0])));
  };

  const selectOption = (option: string) => {
    if (props.multiple) {
      props.onChange(
        selectedValues.includes(option)
          ? selectedValues.filter((value) => value !== option)
          : [...selectedValues, option],
      );
      return;
    }
    props.onChange(option);
    setIsOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { key } = event;
    if (key === "ArrowDown" || key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        openMenu();
        return;
      }
      const step = key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) => ((index < 0 ? 0 : index) + step + options.length) % options.length);
    } else if (key === "Enter" || key === " ") {
      event.preventDefault();
      if (!isOpen) {
        openMenu();
      } else if (activeIndex >= 0) {
        selectOption(options[activeIndex]);
      }
    } else if (key === "Escape") {
      if (isOpen) {
        event.preventDefault();
        setIsOpen(false);
      }
    } else if (key === "Tab") {
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className={`nt-select${isOpen ? " is-open" : ""}${invalid ? " is-invalid" : ""}`}>
      <input type="hidden" name={name} value={displayValue} />
      <button
        type="button"
        className="nt-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby={labelId}
        aria-controls={`${idPrefix}-list`}
        aria-activedescendant={isOpen && activeIndex >= 0 ? `${idPrefix}-${activeIndex}` : undefined}
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
          } else {
            openMenu();
          }
        }}
        onKeyDown={handleKeyDown}
      >
        <span className={displayValue ? "nt-select-value" : "nt-select-placeholder"}>
          {displayValue || placeholder}
        </span>
        <ChevronDown className="nt-select-chevron" aria-hidden />
      </button>
      {isOpen && (
        <ul
          id={`${idPrefix}-list`}
          role="listbox"
          aria-multiselectable={multiple || undefined}
          aria-labelledby={labelId}
          className="nt-select-menu"
        >
          {options.map((option, index) => {
            const isSelected = selectedValues.includes(option);
            return (
              <li
                id={`${idPrefix}-${index}`}
                role="option"
                aria-selected={isSelected}
                className={`nt-select-option${index === activeIndex ? " is-active" : ""}${isSelected ? " is-selected" : ""}`}
                onPointerMove={() => setActiveIndex(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectOption(option)}
                key={option}
              >
                {multiple ? (
                  <span className="nt-select-box" aria-hidden>
                    {isSelected ? <Check strokeWidth={3} /> : null}
                  </span>
                ) : null}
                <span className="nt-select-label">{option}</span>
                {!multiple && isSelected ? <Check className="nt-select-tick" strokeWidth={2.5} aria-hidden /> : null}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
