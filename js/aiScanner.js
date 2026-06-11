/**
 * AI Font Scanner Module
 * Simulates AI-based font recognition and OCR suggestions
 */

class AIScanner {
    constructor() {
        this.googleFonts = [
            { name: 'Roboto', category: 'sans-serif', popularity: 1, viSupport: 95 },
            { name: 'Open Sans', category: 'sans-serif', popularity: 2, viSupport: 92 },
            { name: 'Lato', category: 'sans-serif', popularity: 3, viSupport: 88 },
            { name: 'Montserrat', category: 'sans-serif', popularity: 4, viSupport: 90 },
            { name: 'Inter', category: 'sans-serif', popularity: 5, viSupport: 96 },
            { name: 'Noto Sans', category: 'sans-serif', popularity: 6, viSupport: 100 },
            { name: 'Be Vietnam Pro', category: 'sans-serif', popularity: 7, viSupport: 100 },
            { name: 'Nunito', category: 'sans-serif', popularity: 8, viSupport: 94 },
            { name: 'Poppins', category: 'sans-serif', popularity: 9, viSupport: 93 },
            { name: 'Work Sans', category: 'sans-serif', popularity: 10, viSupport: 91 },
            { name: 'Merriweather', category: 'serif', popularity: 11, viSupport: 85 },
            { name: 'Playfair Display', category: 'serif', popularity: 12, viSupport: 82 },
            { name: 'JetBrains Mono', category: 'monospace', popularity: 13, viSupport: 97 },
            { name: 'Fira Code', category: 'monospace', popularity: 14, viSupport: 95 },
            { name: 'Space Grotesk', category: 'sans-serif', popularity: 15, viSupport: 89 },
            { name: 'Oswald', category: 'sans-serif', popularity: 16, viSupport: 87 },
            { name: 'Raleway', category: 'sans-serif', popularity: 17, viSupport: 90 },
            { name: 'Source Sans Pro', category: 'sans-serif', popularity: 18, viSupport: 93 },
            { name: 'Ubuntu', category: 'sans-serif', popularity: 19, viSupport: 91 },
            { name: 'PT Sans', category: 'sans-serif', popularity: 20, viSupport: 88 }
        ];
    }

    async analyzeImage(imageFile) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            const url = URL.createObjectURL(imageFile);
            
            img.onload = () => {
                URL.revokeObjectURL(url);
                
                // Simulate AI analysis with random attributes extracted from image
                const analysis = this.simulateAIAnalysis(img);
                resolve(analysis);
            };
            
            img.onerror = () => {
                URL.revokeObjectURL(url);
                reject(new Error('Không thể tải ảnh'));
            };
            
            img.src = url;
        });
    }

    simulateAIAnalysis(img) {
        // Simulate detected font characteristics based on image properties
        const isSerif = (img.width + img.height) % 2 === 0;
        const isMonospace = (img.width * img.height) % 3 === 0;
        const weight = ['Thin', 'Light', 'Regular', 'Medium', 'Bold', 'Black'][(img.width % 6)];
        
        let category = 'sans-serif';
        if (isMonospace) category = 'monospace';
        else if (isSerif) category = 'serif';
        
        // Generate font suggestions based on detected characteristics
        const suggestions = this.generateSuggestions(category, weight, img);
        
        return {
            detectedCategory: category,
            detectedWeight: weight,
            confidence: Math.min(95, 60 + (img.width % 30)),
            textDetected: 'Tiếng Việt',
            suggestions: suggestions
        };
    }

    generateSuggestions(category, weight, img) {
        // Filter fonts by category and sort by relevance
        const relevantFonts = this.googleFonts
            .filter(f => f.category === category)
            .map(f => ({
                ...f,
                matchScore: this.calculateMatchScore(f, weight, img)
            }))
            .sort((a, b) => b.matchScore - a.matchScore)
            .slice(0, 5);
        
        return relevantFonts;
    }

    calculateMatchScore(font, weight, img) {
        let score = font.viSupport;
        
        // Add some randomness based on image properties for realistic simulation
        score += (img.width % 10) - 5;
        score += (font.popularity * 0.5);
        
        return Math.min(100, Math.max(60, score));
    }

    getGoogleFontUrl(fontName) {
        const formatted = fontName.replace(/\s+/g, '+');
        return `https://fonts.google.com/specimen/${formatted}`;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AIScanner };
}
