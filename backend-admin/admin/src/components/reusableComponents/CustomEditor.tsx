// src/components/reusableComponents/CustomEditor.tsx
'use client';

'use client';
import React, { useEffect, useRef, useState } from 'react';

interface CustomEditorProps {
	value?: string;
	onChange?: (content: string) => void;
	readOnly?: boolean;
	placeholder?: string;
}

const CustomEditor = ({
	value = '',
	onChange,
	readOnly = false,
	placeholder = 'Write something...',
}: CustomEditorProps) => {
	const editorRef = useRef<HTMLDivElement | null>(null);
	const quillRef = useRef<any | null>(null);
	const [editorId] = useState(
		`quill-editor-${Math.random().toString(36).substring(2, 9)}`
	);

	useEffect(() => {
		let isMounted = true;

		const addQuillCss = () => {
			// load CSS only once into head (client-side)
			if (document.getElementById('quill-snow-css')) return;
			const link = document.createElement('link');
			link.id = 'quill-snow-css';
			link.rel = 'stylesheet';
			// stable CDN for quill css:
			link.href =
				'https://cdn.jsdelivr.net/npm/quill@1.3.7/dist/quill.snow.css';
			document.head.appendChild(link);
		};

		const destroyQuillDom = () => {
			// Remove any existing toolbars added previously
			document.querySelectorAll('.ql-toolbar').forEach(node => node.remove());
			if (editorRef.current) {
				editorRef.current.innerHTML = '';
			}
		};

		const init = async () => {
			if (!editorRef.current) return;

			// safety cleanup if something exists
			destroyQuillDom();

			// append editor container
			const editorElement = document.createElement('div');
			editorElement.id = editorId;
			editorRef.current.appendChild(editorElement);

			// client-only CSS injection
			addQuillCss();

			// dynamic import Quill only on client inside effect
			const quillModule = await import('quill');
			const Quill = (quillModule as any).default ?? quillModule;

			const modules = {
				toolbar: [
					[{ header: [1, 2, 3, 4, 5, 6, false] }],
					['bold', 'italic', 'underline', 'strike'],
				],
			};

			const quill = new Quill(editorElement, {
				theme: 'snow',
				modules,
				placeholder,
				readOnly,
			});

			quillRef.current = quill;

			// set initial value (if any)
			if (value) {
				quill.root.innerHTML = value;
			}

			quill.on('text-change', () => {
				if (!isMounted) return;
				if (onChange) onChange(quill.root.innerHTML);
			});
		};

		init();

		return () => {
			isMounted = false;
			// teardown
			try {
				if (quillRef.current) {
					// remove listener (Quill doesn't have a universal destroy method)
					quillRef.current.off && quillRef.current.off('text-change');
				}
			} catch (e) {
				// ignore
			}
			quillRef.current = null;
			destroyQuillDom();
		};
		// intentionally not including `value` or `onChange` to avoid re-init loops
		// placeholder/readOnly/editorId are stable for the lifetime of the editor instance
	}, [editorId, placeholder, readOnly]);

	// keep editor synced when `value` changes externally
	useEffect(() => {
		if (quillRef.current && typeof value !== 'undefined') {
			const currentContent = quillRef.current.root?.innerHTML ?? '';
			if (value !== currentContent) {
				quillRef.current.root.innerHTML = value;
			}
		}
	}, [value]);

	return <div ref={editorRef} className='text-primaryTextColor' />;
};

export default CustomEditor;
