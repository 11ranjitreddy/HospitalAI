/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                medical: {
                    50: '#f0f7ff',
                    100: '#e0effe',
                    200: '#bae0fd',
                    300: '#7cc8fb',
                    400: '#38abf7',
                    500: '#0e8fe9',
                    600: '#0070c7',
                    700: '#0059a1',
                    800: '#004c86', // Primary Hospital Blue
                    900: '#003f6f',
                    950: '#00284a',
                },
                success: '#10B981',
                warning: '#F59E0B',
                danger: '#EF4444',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'medical': '0 4px 20px -2px rgba(0, 76, 153, 0.05), 0 2px 10px -2px rgba(0, 76, 153, 0.04)',
            }
        },
    },
    plugins: [],
}
