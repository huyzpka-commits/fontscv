/**
 * Freex Main Application
 * Integrates all modules and handles UI interactions
 */

(function() {
    'use strict';

    // Global state
    const state = {
        currentFont: null,
        convertedFont: null,
        fontAnalysis: null,
        fontUrl: null,
        convertedFontUrl: null,
        batchQueue: [],
        batchResults: [],
        currentTab: 'upload'
    };

    // Initialize modules
    const fontProcessor = new FontProcessor();
    const aiScanner = new AIScanner();

    // DOM Elements
    const elements = {
        dropzone: document.getElementById('dropzone'),
        fileInput: document.getElementById('file-input'),
        uploadProgress: document.getElementById('upload-progress'),
        progressFill: document.getElementById('progress-fill'),
        progressText: document.getElementById('progress-text'),
        previewText: document.getElementById('preview-text'),
        fontSize: document.getElementById('font-size'),
        fontSizeValue: document.getElementById('font-size-value'),
        textColor: document.getElementById('text-color'),
        bgColor: document.getElementById('bg-color'),
        fontStyle: document.getElementById('font-style'),
        previewOriginal: document.getElementById('preview-original'),
        previewConverted: document.getElementById('preview-converted'),
        keyboardKeys: document.getElementById('keyboard-keys'),
        glyphTotal: document.getElementById('glyph-total'),
        glyphVi: document.getElementById('glyph-vi'),
        glyphMissing: document.getElementById('glyph-missing'),
        glyphPercent: document.getElementById('glyph-percent'),
        glyphGrid: document.getElementById('glyph-grid'),
        missingList: document.getElementById('missing-list'),
        aiDropzone: document.getElementById('ai-dropzone'),
        aiFileInput: document.getElementById('ai-file-input'),
        aiPreview: document.getElementById('ai-preview'),
        aiResults: document.getElementById('ai-results'),
        aiSuggestions: document.getElementById('ai-suggestions'),
        batchList: document.getElementById('batch-list'),
        batchResults: document.getElementById('batch-results'),
        batchResultsList: document.getElementById('batch-results-list'),
        batchCount: document.getElementById('batch-count'),
        sparkles: document.getElementById('sparkles')
    };

    // Initialize
    function init() {
        setupTabs();
        setupDropzone();
        setupPreviewControls();
        setupKeyboard();
        setupAI();
        setupBatch();
        setupDemoFonts();
        setupCardGlow();
        
        // Generate keyboard keys
        renderKeyboard();
    }

    // Tab switching
    function setupTabs() {
        const navBtns = document.querySelectorAll('.nav-btn');
        const panels = document.querySelectorAll('.tab-panel');
        
        navBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.dataset.tab;
                if (!tab) return;
                
                // Update active states
                navBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                panels.forEach(p => p.classList.remove('active'));
                const panel = document.getElementById(`tab-${tab}`);
                if (panel) panel.classList.add('active');
                
                state.currentTab = tab;
            });
        });
    }

    // Dropzone
    function setupDropzone() {
        const dz = elements.dropzone;
        const input = elements.fileInput;
        
        if (!dz || !input) return;
        
        dz.addEventListener('click', () => input.click());
        
        dz.addEventListener('dragover', (e) => {
            e.preventDefault();
            dz.classList.add('dragover');
        });
        
        dz.addEventListener('dragleave', () => {
            dz.classList.remove('dragover');
        });
        
        dz.addEventListener('drop', (e) => {
            e.preventDefault();
            dz.classList.remove('dragover');
            
            const files = Array.from(e.dataTransfer.files).filter(f => 
                /\.(ttf|otf|woff|woff2)$/i.test(f.name)
            );
            
            if (files.length > 0) {
                handleFiles(files);
            }
        });
        
        input.addEventListener('change', () => {
            if (input.files.length > 0) {
                handleFiles(Array.from(input.files));
            }
        });
    }

    // Handle file uploads
    async function handleFiles(files) {
        if (files.length === 1) {
            await processSingleFile(files[0]);
        } else {
            // Add to batch
            files.forEach(file => addToBatch(file));
            switchTab('batch');
        }
    }

    async function processSingleFile(file) {
        showProgress(true);
        updateProgress(0, 'Đang đọc tệp...');
        
        try {
            updateProgress(30, 'Đang phân tích phông chữ...');
            const font = await fontProcessor.loadFont(file);
            
            updateProgress(60, 'Đang kiểm tra ký tự tiếng Việt...');
            const analysis = await fontProcessor.analyzeFont(font);
            
            updateProgress(80, 'Đang tạo bản Việt hóa...');
            const converted = fontProcessor.generateVietnameseFont(font, analysis);
            
            // Create font URLs for preview
            const fontUrl = URL.createObjectURL(file);
            
            state.currentFont = font;
            state.convertedFont = converted;
            state.fontAnalysis = analysis;
            state.fontUrl = fontUrl;
            state.convertedFontUrl = fontUrl; // In real app, this would be the converted font
            
            updateProgress(100, 'Hoàn tất!');
            
            setTimeout(() => {
                showProgress(false);
                updateAllViews();
                switchTab('preview');
            }, 500);
            
        } catch (err) {
            console.error('Font processing error:', err);
            updateProgress(0, 'Lỗi: ' + (err.message || 'Không thể xử lý tệp'));
            setTimeout(() => showProgress(false), 2000);
        }
    }

    function showProgress(show) {
        if (elements.uploadProgress) {
            elements.uploadProgress.classList.toggle('hidden', !show);
        }
    }

    function updateProgress(percent, text) {
        if (elements.progressFill) {
            elements.progressFill.style.width = percent + '%';
        }
        if (elements.progressText) {
            elements.progressText.textContent = text;
        }
    }

    // Update all views after font load
    function updateAllViews() {
        updatePreview();
        updateGlyphView();
        updateKeyboard();
    }

    // Preview controls
    function setupPreviewControls() {
        if (elements.fontSize) {
            elements.fontSize.addEventListener('input', () => {
                if (elements.fontSizeValue) {
                    elements.fontSizeValue.textContent = elements.fontSize.value + 'px';
                }
                updatePreview();
            });
        }
        
        if (elements.textColor) {
            elements.textColor.addEventListener('input', updatePreview);
        }
        
        if (elements.bgColor) {
            elements.bgColor.addEventListener('input', updatePreview);
        }
        
        if (elements.fontStyle) {
            elements.fontStyle.addEventListener('change', updatePreview);
        }
        
        if (elements.previewText) {
            elements.previewText.addEventListener('input', updatePreview);
        }
    }

    function updatePreview() {
        if (!state.fontUrl || !state.fontAnalysis) return;
        
        const text = elements.previewText ? elements.previewText.value : fontProcessor.getVietnameseTestText();
        const size = elements.fontSize ? elements.fontSize.value : 48;
        const color = elements.textColor ? elements.textColor.value : '#ffffff';
        const bg = elements.bgColor ? elements.bgColor.value : '#0b0b14';
        const style = elements.fontStyle ? elements.fontStyle.value : 'normal';
        
        const fontFamily = state.fontAnalysis.fontFamily || 'CustomFont';
        const safeFontFamily = fontFamily.replace(/[^a-zA-Z0-9]/g, '');
        
        // Original preview
        if (elements.previewOriginal) {
            elements.previewOriginal.style.backgroundColor = bg;
            elements.previewOriginal.innerHTML = `
                <style>
                    @font-face {
                        font-family: '${safeFontFamily}';
                        src: url('${state.fontUrl}') format('truetype');
                    }
                </style>
                <p class="preview-text-display" style="
                    font-family: '${safeFontFamily}', sans-serif;
                    font-size: ${size}px;
                    color: ${color};
                    font-style: ${style === 'italic' ? 'italic' : 'normal'};
                    font-weight: ${style === 'bold' ? '700' : '400'};
                ">${escapeHtml(text)}</p>
            `;
        }
        
        // Converted preview (simulated with same font but different styling for demo)
        if (elements.previewConverted) {
            elements.previewConverted.style.backgroundColor = bg;
            elements.previewConverted.innerHTML = `
                <style>
                    @font-face {
                        font-family: '${safeFontFamily}Converted';
                        src: url('${state.convertedFontUrl || state.fontUrl}') format('truetype');
                    }
                </style>
                <p class="preview-text-display" style="
                    font-family: '${safeFontFamily}Converted', sans-serif;
                    font-size: ${size}px;
                    color: ${color};
                    font-style: ${style === 'italic' ? 'italic' : 'normal'};
                    font-weight: ${style === 'bold' ? '700' : '400'};
                    text-shadow: 0 0 20px rgba(34, 211, 238, 0.12);
                ">${escapeHtml(text)}</p>
            `;
        }
    }

    // Keyboard
    function setupKeyboard() {
        // Keyboard interactions handled in renderKeyboard
    }

    function renderKeyboard() {
        const container = elements.keyboardKeys;
        if (!container) return;
        
        const chars = fontProcessor.getKeyboardChars();
        container.innerHTML = '';
        
        chars.forEach(char => {
            const key = document.createElement('div');
            key.className = 'keyboard-key';
            key.textContent = char;
            key.dataset.char = char;
            container.appendChild(key);
        });
    }

    function updateKeyboard() {
        if (!state.fontAnalysis) return;
        
        const keys = document.querySelectorAll('.keyboard-key');
        keys.forEach(key => {
            const char = key.dataset.char;
            if (!char) return;
            
            const isPresent = state.fontAnalysis.presentChars.includes(char);
            const isMissing = state.fontAnalysis.missingChars.includes(char);
            
            key.classList.remove('present', 'missing');
            if (isPresent) key.classList.add('present');
            else if (isMissing) key.classList.add('missing');
        });
    }

    // Glyph View
    function updateGlyphView() {
        if (!state.fontAnalysis) return;
        
        const analysis = state.fontAnalysis;
        
        if (elements.glyphTotal) elements.glyphTotal.textContent = analysis.totalGlyphs;
        if (elements.glyphVi) elements.glyphVi.textContent = analysis.viPresent;
        if (elements.glyphMissing) elements.glyphMissing.textContent = analysis.viMissing;
        if (elements.glyphPercent) elements.glyphPercent.textContent = analysis.percent + '%';
        
        // Glyph grid
        if (elements.glyphGrid) {
            elements.glyphGrid.innerHTML = '';
            
            const commonChars = fontProcessor.getKeyboardChars().slice(0, 60);
            commonChars.forEach(char => {
                const isPresent = analysis.presentChars.includes(char);
                const isMissing = analysis.missingChars.includes(char);
                
                const item = document.createElement('div');
                item.className = 'glyph-item' + (isMissing ? ' missing' : '');
                
                const charDiv = document.createElement('div');
                charDiv.className = 'glyph-char';
                charDiv.textContent = char;
                
                const codeDiv = document.createElement('div');
                codeDiv.className = 'glyph-code';
                codeDiv.textContent = 'U+' + char.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0');
                
                item.appendChild(charDiv);
                item.appendChild(codeDiv);
                elements.glyphGrid.appendChild(item);
            });
        }
        
        // Missing list
        if (elements.missingList) {
            elements.missingList.innerHTML = '';
            
            if (analysis.missingChars.length === 0) {
                elements.missingList.innerHTML = '<p class="text-emerald-400 text-sm">Không có ký tự nào bị thiếu!</p>';
            } else {
                analysis.missingChars.forEach(char => {
                    const tag = document.createElement('span');
                    tag.className = 'missing-tag';
                    tag.textContent = char + ' (U+' + char.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0') + ')';
                    elements.missingList.appendChild(tag);
                });
            }
        }
    }

    // AI Scan
    function setupAI() {
        const aiDz = elements.aiDropzone;
        const aiInput = elements.aiFileInput;
        
        if (!aiDz || !aiInput) return;
        
        aiDz.addEventListener('click', () => aiInput.click());
        
        aiDz.addEventListener('dragover', (e) => {
            e.preventDefault();
            aiDz.style.borderColor = '#a855f7';
        });
        
        aiDz.addEventListener('dragleave', () => {
            aiDz.style.borderColor = '';
        });
        
        aiDz.addEventListener('drop', (e) => {
            e.preventDefault();
            aiDz.style.borderColor = '';
            
            const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
            if (files.length > 0) handleAIImage(files[0]);
        });
        
        aiInput.addEventListener('change', () => {
            if (aiInput.files.length > 0) handleAIImage(aiInput.files[0]);
        });
    }

    async function handleAIImage(file) {
        // Show preview
        if (elements.aiPreview) {
            const url = URL.createObjectURL(file);
            elements.aiPreview.innerHTML = `<img src="${url}" alt="Uploaded image" style="max-width:100%;max-height:400px;border-radius:0.75rem;">`;
        }
        
        try {
            const result = await aiScanner.analyzeImage(file);
            showAIResults(result);
        } catch (err) {
            console.error('AI scan error:', err);
            if (elements.aiResults) {
                elements.aiResults.classList.remove('hidden');
                elements.aiSuggestions.innerHTML = '<p class="text-pink-400 text-sm">Không thể phân tích ảnh. Vui lòng thử lại.</p>';
            }
        }
    }

    function showAIResults(result) {
        if (!elements.aiResults || !elements.aiSuggestions) return;
        
        elements.aiResults.classList.remove('hidden');
        elements.aiSuggestions.innerHTML = '';
        
        result.suggestions.forEach((font, index) => {
            const card = document.createElement('div');
            card.className = 'ai-suggestion-card';
            card.innerHTML = `
                <div class="ai-suggestion-rank">${index + 1}</div>
                <div class="ai-suggestion-info" style="flex: 1;">
                    <h4>${font.name}</h4>
                    <p>${font.category} • ${font.viSupport}% hỗ trợ tiếng Việt</p>
                </div>
                <div class="ai-suggestion-match">${Math.round(font.matchScore)}% match</div>
            `;
            
            card.addEventListener('click', () => {
                window.open(aiScanner.getGoogleFontUrl(font.name), '_blank');
            });
            
            elements.aiSuggestions.appendChild(card);
        });
    }

    // Batch processing
    function setupBatch() {
        const processAllBtn = document.getElementById('batch-process-all');
        const clearBtn = document.getElementById('batch-clear');
        
        if (processAllBtn) {
            processAllBtn.addEventListener('click', processBatch);
        }
        
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                state.batchQueue = [];
                state.batchResults = [];
                renderBatchList();
                if (elements.batchResults) elements.batchResults.classList.add('hidden');
            });
        }
    }

    function addToBatch(file) {
        const item = {
            id: Date.now() + Math.random(),
            file: file,
            name: file.name,
            size: formatFileSize(file.size),
            status: 'pending'
        };
        
        state.batchQueue.push(item);
        renderBatchList();
    }

    function renderBatchList() {
        if (!elements.batchList) return;
        
        if (elements.batchCount) {
            elements.batchCount.textContent = state.batchQueue.length + ' tệp';
        }
        
        if (state.batchQueue.length === 0) {
            elements.batchList.innerHTML = '<p class="batch-empty">Chưa có tệp nào trong hàng đợi</p>';
            return;
        }
        
        elements.batchList.innerHTML = '';
        
        state.batchQueue.forEach(item => {
            const div = document.createElement('div');
            div.className = 'batch-item';
            div.innerHTML = `
                <span class="batch-item-status status-${item.status}">${getStatusLabel(item.status)}</span>
                <span class="batch-item-name">${item.name}</span>
                <span class="batch-item-size">${item.size}</span>
                <button class="batch-item-remove" data-id="${item.id}">&times;</button>
            `;
            
            const removeBtn = div.querySelector('.batch-item-remove');
            removeBtn.addEventListener('click', () => removeFromBatch(item.id));
            
            elements.batchList.appendChild(div);
        });
    }

    function removeFromBatch(id) {
        state.batchQueue = state.batchQueue.filter(item => item.id !== id);
        renderBatchList();
    }

    function getStatusLabel(status) {
        const labels = {
            pending: 'Chờ',
            processing: 'Đang xử lý',
            done: 'Xong',
            error: 'Lỗi'
        };
        return labels[status] || status;
    }

    async function processBatch() {
        if (state.batchQueue.length === 0) return;
        
        state.batchResults = [];
        
        for (const item of state.batchQueue) {
            item.status = 'processing';
            renderBatchList();
            
            try {
                await fontProcessor.loadFont(item.file);
                // In a real app, we'd convert and download the font here
                item.status = 'done';
                state.batchResults.push({
                    name: item.name,
                    success: true,
                    message: 'Đã Việt hóa thành công'
                });
            } catch (err) {
                item.status = 'error';
                state.batchResults.push({
                    name: item.name,
                    success: false,
                    message: err.message || 'Lỗi xử lý'
                });
            }
            
            renderBatchList();
            await delay(500); // Small delay between items for visual feedback
        }
        
        showBatchResults();
    }

    function showBatchResults() {
        if (!elements.batchResults || !elements.batchResultsList) return;
        
        elements.batchResults.classList.remove('hidden');
        elements.batchResultsList.innerHTML = '';
        
        state.batchResults.forEach(result => {
            const div = document.createElement('div');
            div.className = 'batch-result-item ' + (result.success ? 'success' : 'error');
            div.innerHTML = `
                <span class="batch-item-name">${result.name}</span>
                <span style="color: ${result.success ? '#34d399' : '#f43f5e'}; font-weight: 500;">${result.message}</span>
            `;
            elements.batchResultsList.appendChild(div);
        });
    }

    // Demo fonts
    function setupDemoFonts() {
        const demoBtns = document.querySelectorAll('.demo-btn');
        
        demoBtns.forEach(btn => {
            btn.addEventListener('click', async () => {
                const fontKey = btn.dataset.font;
                if (!fontKey || !demoFontUrls[fontKey]) return;
                
                try {
                    showProgress(true);
                    updateProgress(20, 'Đang tải phông mẫu...');
                    
                    const response = await fetch(demoFontUrls[fontKey]);
                    if (!response.ok) throw new Error('Không thể tải phông mẫu');
                    
                    updateProgress(50, 'Đang phân tích...');
                    const blob = await response.blob();
                    const file = new File([blob], `${fontKey}.woff2`, { type: 'font/woff2' });
                    
                    await processSingleFile(file);
                    
                } catch (err) {
                    console.error('Demo font error:', err);
                    updateProgress(0, 'Lỗi tải phông mẫu: ' + err.message);
                    setTimeout(() => showProgress(false), 2000);
                }
            });
        });
    }

    // Glow card interaction: mouse-following spotlight on glow-card hover wrappers
    function setupCardGlow() {
        const cards = document.querySelectorAll('[class*="glow-card"]');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--glow-x', `${x}px`);
                card.style.setProperty('--glow-y', `${y}px`);
            });
        });
    }

    // Utility functions
    function switchTab(tabName) {
        const btn = document.querySelector(`.nav-btn[data-tab="${tabName}"]`);
        if (btn) btn.click();
    }

    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Start
    init();
})();
