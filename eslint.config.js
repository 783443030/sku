import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import pluginVitest from '@vitest/eslint-plugin'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

export default defineConfig([
  {
    name: 'app/files-to-lint',
    files: ['**/*.{js,mjs,jsx,vue}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  {
    languageOptions: {
      globals: {
        ...globals.browser,
      },
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
  },

  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  
  {
    ...pluginVitest.configs.recommended,
    files: ['src/**/__tests__/*'],
  },
  
  // 自定义代码规范规则
  {
    name: 'app/custom-rules',
    rules: {
      // 行长度限制（与Prettier的printWidth保持一致）
      'max-len': ['warn', {
        code: 100,
        tabWidth: 2,
        comments: 100,
        ignoreComments: false,
        ignoreTrailingComments: true,
        ignoreUrls: true,
        ignoreStrings: true,
        ignoreTemplateLiterals: true,
        ignoreRegExpLiterals: true,
      }],
      
      // 禁止使用var
      'no-var': 'error',
      
      // 优先使用const和let
      'prefer-const': 'warn',
      
      // 禁止空函数
      'no-empty-function': 'warn',
      
      // 禁止未使用的变量
      'no-unused-vars': ['warn', {
        args: 'none',
      }],
      
      // 禁止在块外使用块内的定义变量
      'block-scoped-var': 'error',
      
      // 禁止重复的导入
      'no-duplicate-imports': 'error',
      
      // 函数参数不允许重新赋值
      'no-param-reassign': 'warn',
      
      // 禁止不必要的括号
      'no-extra-parens': 'warn',
      
      // 禁止混合使用空格和制表符
      'no-mixed-spaces-and-tabs': 'error',
      
      // 缩进规则（2个空格）
      'indent': ['error', 2],
      
      // 语句末尾的分号
      'semi': ['error', 'never'],
      
      // 字符串引号
      'quotes': ['error', 'single'],
      
      // 禁止行尾空格
      'no-trailing-spaces': 'error',
      
      // 操作符周围需要空格
      'space-infix-ops': 'error',
      
      // 禁止连续空行
      'no-multiple-empty-lines': ['error', {
        max: 1,
        maxEOF: 0,
      }],
    },
  },
  
  skipFormatting,
])
