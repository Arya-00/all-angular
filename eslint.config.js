import angular from 'angular-eslint';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import tseslint from 'typescript-eslint';

export default tseslint.config(
    {
        files: ["**/*.ts"],
        extends: [
            ...tseslint.configs.recommended,
            ...tseslint.configs.stylistic,
            ...angular.configs.tsRecommended,
            eslintPluginPrettierRecommended
        ],
        processor: angular.processInlineTemplates,
        rules: {
            "@angular-eslint/use-lifecycle-interface": 'off',
            "@angular-eslint/directive-selector": [
                "error",
                {
                    type: "attribute",
                    style: "camelCase",
                },
            ],
            "@angular-eslint/component-selector": [
                "error",
                {
                    type: "element",
                    style: "kebab-case",
                    prefix: []
                },
            ],
            "indent": [
                "error",
                4,
                {
                    "SwitchCase": 1
                }
            ],
            "semi": [
                "error",
                "always"
            ],
            "default-case": "error",
            "no-var": "error",
            "no-dupe-args": "error",
            "no-dupe-class-members": "error",
            "no-duplicate-case": "error",
            "no-duplicate-imports": "error",
            "@typescript-eslint/no-explicit-any": "error",
            "comma-dangle": [
                "error",
                "never"
            ],
            '@typescript-eslint/no-explicit-any': 'warn',
            'prettier/prettier': [
                'error',
                {
                    endOfLine: 'lf',
                    printWidth: 120,
                    semi: true,
                    singleQuote: true,
                    tabWidth: 4,
                    trailingComma: 'none'
                }
            ]
        },
    },
    {
        files: ["**/*.html"],
        extends: [
            ...angular.configs.templateRecommended,
            ...angular.configs.templateAccessibility,
            eslintPluginPrettierRecommended
        ],
        rules: {
            "@angular-eslint/template/click-events-have-key-events": "off",
            "@angular-eslint/template/interactive-supports-focus": "off",
            "@angular-eslint/template/label-has-associated-control": "off",
            'prettier/prettier': [
                'error',
                {
                    parser: 'angular',
                    printWidth: 150,
                    tabWidth: 4,
                    'html-whitespace-sensitivity': 'ignore',
                    'single-attribute-per-line': false
                }
            ]
        }
    }
);
