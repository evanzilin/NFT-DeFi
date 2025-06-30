/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [ "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
      "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
      "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
      extend: {
        colors: {
          'primary-blue': 'var(--primary-blue)',
          'primary-gray': 'var(--primary-gray)',
          'light-gray': 'var(--light-gray)',
          'primary-red': 'var(--primary-red)',
          'primary-green': 'var(--primary-green)',
        },
      },
      screens: {
        ss: '320px',
        sm: '375px',
        sl: '425px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
    },
    plugins: [],
  }