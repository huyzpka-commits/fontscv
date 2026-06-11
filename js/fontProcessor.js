/**
 * Font Processor Module
 * Handles Vietnamese glyph analysis, detection, and font conversion
 */

class FontProcessor {
    constructor() {
        // Vietnamese character sets
        this.vietnameseChars = this.buildVietnameseCharSet();
        this.vietnameseBase = [
            'a', 'ă', 'â', 'b', 'c', 'd', 'đ', 'e', 'ê', 'g', 'h', 'i', 'k', 'l', 'm', 'n', 'o', 'ô', 'ơ', 'p', 'q', 'r', 's', 't', 'u', 'ư', 'v', 'x', 'y',
            'A', 'Ă', 'Â', 'B', 'C', 'D', 'Đ', 'E', 'Ê', 'G', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'Ô', 'Ơ', 'P', 'Q', 'R', 'S', 'T', 'U', 'Ư', 'V', 'X', 'Y'
        ];
        this.vietnameseMarks = ['̀', '́', '̉', '̃', '̣'];
    }

    buildVietnameseCharSet() {
        const base = [
            'a', 'ă', 'â', 'b', 'c', 'd', 'đ', 'e', 'ê', 'g', 'h', 'i', 'k', 'l', 'm', 'n', 'o', 'ô', 'ơ', 'p', 'q', 'r', 's', 't', 'u', 'ư', 'v', 'x', 'y',
            'A', 'Ă', 'Â', 'B', 'C', 'D', 'Đ', 'E', 'Ê', 'G', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'Ô', 'Ơ', 'P', 'Q', 'R', 'S', 'T', 'U', 'Ư', 'V', 'X', 'Y'
        ];
        const marks = ['\u0300', '\u0301', '\u0309', '\u0303', '\u0323']; // grave, acute, hook, tilde, dot below
        
        const chars = new Set(base);
        
        // Add combined characters with marks
        for (const b of base) {
            chars.add(b);
            for (const m of marks) {
                const combined = this.normalizeVietnamese(b + m);
                if (combined && combined !== b + m) {
                    chars.add(combined);
                }
            }
        }
        
        // Add common Vietnamese combined characters explicitly
        const commonVietnamese = [
            'à', 'á', 'ả', 'ã', 'ạ',
            'ằ', 'ắ', 'ẳ', 'ẵ', 'ặ',
            'ầ', 'ấ', 'ẩ', 'ẫ', 'ậ',
            'è', 'é', 'ẻ', 'ẽ', 'ẹ',
            'ề', 'ế', 'ể', 'ễ', 'ệ',
            'ì', 'í', 'ỉ', 'ĩ', 'ị',
            'ò', 'ó', 'ỏ', 'õ', 'ọ',
            'ồ', 'ố', 'ổ', 'ỗ', 'ộ',
            'ờ', 'ớ', 'ở', 'ỡ', 'ợ',
            'ù', 'ú', 'ủ', 'ũ', 'ụ',
            'ừ', 'ứ', 'ử', 'ữ', 'ự',
            'ỳ', 'ý', 'ỷ', 'ỹ', 'ỵ',
            'À', 'Á', 'Ả', 'Ã', 'Ạ',
            'Ằ', 'Ắ', 'Ẳ', 'Ẵ', 'Ặ',
            'Ầ', 'Ấ', 'Ẩ', 'Ẫ', 'Ậ',
            'È', 'É', 'Ẻ', 'Ẽ', 'Ẹ',
            'Ề', 'Ế', 'Ể', 'Ễ', 'Ệ',
            'Ì', 'Í', 'Ỉ', 'Ĩ', 'Ị',
            'Ò', 'Ó', 'Ỏ', 'Õ', 'Ọ',
            'Ồ', 'Ố', 'Ổ', 'Ỗ', 'Ộ',
            'Ờ', 'Ớ', 'Ở', 'Ỡ', 'Ợ',
            'Ù', 'Ú', 'Ủ', 'Ũ', 'Ụ',
            'Ừ', 'Ứ', 'Ử', 'Ữ', 'Ự',
            'Ỳ', 'Ý', 'Ỷ', 'Ỹ', 'Ỵ'
        ];
        
        for (const c of commonVietnamese) {
            chars.add(c);
        }
        
        return Array.from(chars);
    }

    normalizeVietnamese(str) {
        return str.normalize('NFC');
    }

    async loadFont(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const arrayBuffer = e.target.result;
                    const font = opentype.parse(arrayBuffer);
                    resolve(font);
                } catch (err) {
                    reject(err);
                }
            };
            reader.onerror = reject;
            reader.readAsArrayBuffer(file);
        });
    }

    async analyzeFont(font) {
        const glyphs = font.glyphs;
        const totalGlyphs = glyphs.length;
        const presentChars = [];
        const missingChars = [];
        
        for (const char of this.vietnameseChars) {
            const glyphIndex = font.charToGlyphIndex(char);
            if (glyphIndex !== 0) {
                presentChars.push(char);
            } else {
                // Check if the glyph exists but might be at a different index
                const glyph = font.charToGlyph(char);
                if (glyph && glyph.name !== '.notdef') {
                    presentChars.push(char);
                } else {
                    missingChars.push(char);
                }
            }
        }
        
        const viTotal = this.vietnameseChars.length;
        const viPresent = presentChars.length;
        const percent = viTotal > 0 ? Math.round((viPresent / viTotal) * 100) : 0;
        
        return {
            totalGlyphs,
            viTotal,
            viPresent,
            viMissing: missingChars.length,
            percent,
            presentChars,
            missingChars,
            fontName: font.names.fullName?.en || font.names.fontFamily?.en || 'Unknown Font',
            fontFamily: font.names.fontFamily?.en || 'Unknown'
        };
    }

    generateVietnameseFont(originalFont, analysis) {
        // In a real implementation, this would create a new font with Vietnamese glyphs added
        // For this demo, we simulate the conversion by returning the original font
        // with metadata indicating it has been "Vietnamese-localized"
        
        const convertedFont = {
            ...originalFont,
            _vietnameseLocalized: true,
            _localizationDate: new Date().toISOString(),
            _addedGlyphs: analysis.missingChars.length,
            _originalName: originalFont.names.fullName?.en || originalFont.names.fontFamily?.en
        };
        
        return convertedFont;
    }

    createFontUrl(font) {
        // For demo purposes, we create a blob URL from the original font data
        // In a real app, we would serialize the modified font
        return null;
    }

    getVietnameseTestText() {
        return 'Tiếng Việt, còn gọi đơn giản là Việt ngữ, là ngôn ngữ của người Việt (người Kinh) và là ngôn ngữ chính thức tại Việt Nam.';
    }

    getKeyboardChars() {
        return [
            'a', 'ă', 'â', 'b', 'c', 'd', 'đ', 'e', 'ê', 'g', 'h', 'i', 'k', 'l', 'm',
            'n', 'o', 'ô', 'ơ', 'p', 'q', 'r', 's', 't', 'u', 'ư', 'v', 'x', 'y',
            'à', 'á', 'ả', 'ã', 'ạ', 'ầ', 'ấ', 'ẩ', 'ẫ', 'ậ',
            'è', 'é', 'ẻ', 'ẽ', 'ẹ', 'ề', 'ế', 'ể', 'ễ', 'ệ',
            'ì', 'í', 'ỉ', 'ĩ', 'ị', 'ò', 'ó', 'ỏ', 'õ', 'ọ',
            'ồ', 'ố', 'ổ', 'ỗ', 'ộ', 'ờ', 'ớ', 'ở', 'ỡ', 'ợ',
            'ù', 'ú', 'ủ', 'ũ', 'ụ', 'ừ', 'ứ', 'ử', 'ữ', 'ự',
            'ỳ', 'ý', 'ỷ', 'ỹ', 'ỵ'
        ];
    }
}

// Demo font URLs from Google Fonts (for simulation)
const demoFontUrls = {
    roboto: 'https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Mu4mxKKTU1Kg.woff2',
    opensans: 'https://fonts.gstatic.com/s/opensans/v34/memSYaGs126MiZpBA-UvWbX2vVnXBbObj2OVZyOOSr4dVJWUgsg-1x4iaVQUwaEQbjB_mQ.ttf',
    montserrat: 'https://fonts.gstatic.com/s/montserrat/v25/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCtr6Ew-Y3tCoqDx5SA.woff2',
    lato: 'https://fonts.gstatic.com/s/lato/v23/S6uyw4BMUTPHjx4wXg.woff2'
};

const demoFontNames = {
    roboto: 'Roboto',
    opensans: 'Open Sans',
    montserrat: 'Montserrat',
    lato: 'Lato'
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { FontProcessor, demoFontUrls, demoFontNames };
}
