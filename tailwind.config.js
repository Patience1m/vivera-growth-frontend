/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.js'],
  safelist: ['md:grid-cols-2', 'lg:grid-cols-2', 'lg:grid-cols-3', 'lg:grid-cols-4'],
  theme: { extend: {
    colors: { jg:'#0B3D2E', jm:'#214F3F', jl:'#6C9A87', jmint:'#A0D1BC', gold:'#D4AF37', gg:'#E9C349', gc:'#F5E1A4', gs:'#FFEFCC', cw:'#F7F9F5' },
    fontFamily: { d:['"Plus Jakarta Sans"','sans-serif'], b:['Inter','sans-serif'], m:['"Red Hat Mono"','monospace'] },
    borderRadius: { card:'20px' }
  } },
  plugins: []
}
