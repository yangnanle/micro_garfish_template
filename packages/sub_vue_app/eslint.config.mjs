import globals from 'globals'
import pluginJs from '@eslint/js'
import tseslint from 'typescript-eslint'
import tsParser from '@typescript-eslint/parser'
import eslintConfigPrettier from 'eslint-config-prettier'
import eslintPluginPrettier from 'eslint-plugin-prettier'
import eslintPluginVue from 'eslint-plugin-vue'
import vueEslintParser from 'vue-eslint-parser'

export default [
    {
        files: ['**/*.{js,mjs,cjs,ts,jsx,tsx,vue}'],
    },
    { ignores: ['node_modules', 'dist', 'public', 'commitlint.config.mjs', 'eslint.config.mjs', 'vue-shim.d.ts'] },
    {
        languageOptions: {
            parser: vueEslintParser,
            parserOptions: {
                parser: tsParser,
                ecmaVersion: 2020,
                sourceType: 'module',
            },
            globals: globals.browser
        }
    },
    pluginJs.configs.recommended,
    ...tseslint.configs.recommended,
    ...eslintPluginVue.configs['flat/essential'],
    eslintConfigPrettier,
    {
        plugins: {
            prettier: eslintPluginPrettier,
        },
        rules: {
            'prettier/prettier': ['error'],
            'arrow-body-style': 'off',
            'prefer-arrow-callback': 'off',
            'no-async-promise-executor': 'off',
            'vue/no-multiple-template-root': 'off',
            'vue/multi-word-component-names': 'off',
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/explicit-module-boundary-types': 'off',
        },
    },
]
