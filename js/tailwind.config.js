window.tailwind = window.tailwind || {};
window.tailwind.config = {
    theme: {
        extend: {
            colors: {
                navy: {
                    DEFAULT: '#0B132B',
                    dark: '#060B18',
                    card: '#121C3B',
                    light: '#1B284F'
                },
                emerald: {
                    DEFAULT: '#1B3B2B',
                    dark: '#11261B',
                    light: '#26543D'
                },
                burgundy: {
                    DEFAULT: '#3A0E1A',
                    dark: '#240810',
                    light: '#521525'
                },
                gold: {
                    DEFAULT: '#C59B4E',
                    light: '#E6C587',
                    muted: '#D4AF37',
                    hover: '#F2D396'
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Cinzel', 'serif']
            }
        }
    }
};
