import React, { useCallback } from "react";
import { createEditor, Descendant } from "slate";
import { Slate, Editable, withReact } from "slate-react";

interface SlateEditorProps {
  value: Descendant[];
  onChange?: (value: Descendant[]) => void;
  placeholder?: string;
  readOnly?: boolean;
}

export const initialSlateValue: Descendant[] = [
  {
    type: "paragraph",
    children: [{ text: "Type rich text here..." }],
  },
];

export function SlateEditor({ value, onChange, placeholder, readOnly }: SlateEditorProps) {
  const editor = React.useMemo(() => withReact(createEditor()), []);
  
  // Ensure value is always a valid array
  const safeValue = React.useMemo(() => {
    if (!value || !Array.isArray(value) || value.length === 0) {
      return initialSlateValue;
    }
    return value;
  }, [value]);

  const renderElement = useCallback((props: any) => {
    const { attributes, children, element } = props;
    switch (element.type) {
      case "heading":
        return (
          <h3 {...attributes} className="text-sm font-semibold text-brand-green mb-1">
            {children}
          </h3>
        );
      default:
        return (
          <p {...attributes} className="text-sm text-brand-green/90">
            {children}
          </p>
        );
    }
  }, []);

  const handleChange = React.useCallback((newValue: Descendant[]) => {
    if (onChange) {
      onChange(newValue);
    }
  }, [onChange]);

  return (
    <div className="border border-sky-200 rounded-lg bg-white px-3 py-2 shadow-sm">
      <Slate editor={editor} value={safeValue} onChange={handleChange}>
        <Editable
          readOnly={readOnly}
          renderElement={renderElement}
          placeholder={placeholder}
          className="min-h-[80px] focus:outline-none text-sm text-brand-green"
        />
      </Slate>
    </div>
  );
}


