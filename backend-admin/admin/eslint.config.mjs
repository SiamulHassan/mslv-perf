import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
	baseDirectory: __dirname,
});

const eslintConfig = [
	...compat.extends('next/core-web-vitals', 'next/typescript'),
	{
		ignores: [
			'node_modules/**',
			'.next/**',
			'out/**',
			'build/**',
			'next-env.d.ts',
		],
	},
	...compat.config({
		extends: ['next'],
		rules: {
			'react/no-unescaped-entities': 'off',
			'@next/next/no-page-custom-font': 'off',
			'@next/next/no-html-link-for-pages': ['error', '/src/app/'],
			'no-unused-vars': 'warn',
			'@typescript-eslint/no-explicit-any': 'off',
			'react/prop-types': 'off',
			'react/jsx-key': 'off',
			'react/no-array-index-key': 'off',
			'react/no-unknown-property': 'off',
			'react/jsx-no-bind': 'off',
			'react/jsx-no-target-blank': 'off',
			'react/jsx-boolean-value': 'off',
			'react/jsx-no-duplicate-props': 'off',
			'react/jsx-no-undef': 'off',
			'react/jsx-curly-brace-presence': 'off',
			'react/jsx-filename-extension': 'off',
			'react/jsx-fragments': 'off',
			'react/jsx-indent': 'off',
			'react/jsx-indent-props': 'off',
			'react/jsx-max-props-per-line': 'off',
			'react/jsx-no-comment-textnodes': 'off',
			'@next/next/no-server-import-in-page': 'off',
			'react-hooks/rules-of-hooks': 'off',
			'@next/next/no-document-import-in-page': 'off',
		},
	}),
];

export default eslintConfig;
