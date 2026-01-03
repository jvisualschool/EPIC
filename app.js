/**
 * Earth Live | Premium EPIC Monitor
 * Logic for 2D High-Resolution Imagery with Zoom & Slideshow
 */

// Translations
const i18n = {
    ko: {
        loader: '지구로부터 신호를 받는 중...',
        imageInfo: '이미지 정보',
        fileName: '파일명',
        processingVersion: '처리 버전',
        distEarth: '지구까지 거리',
        distSun: '태양까지 거리',
        sunEarth: '태양-지구 거리',
        sevAngle: 'SEV 각도',
        identifier: '식별자',
        dateTime: '촬영 일시',
        latitude: '위도',
        longitude: '경도',
        slideshowControls: '슬라이드쇼 컨트롤',
        showing: '현재',
        of: '/',
        play: '재생',
        stop: '정지',
        toggleDate: '날짜 표시',
        dailySequence: '일일 시퀀스',
        speed: '속도',
        zoomIn: '확대',
        zoomOut: '축소',
        reset: '초기화',
        magnifier: '돋보기',
        download: '다운로드',
        help: '도움말',
        refresh: '새로고침',
        prev: '이전',
        next: '다음',
        fullscreen: '전체화면',
        splashImagePlaceholder: '16:9 이미지 준비 중',
        splashTagline: '우주에서 바라본 지구의 실시간 모습',
        splashAppInfo: '앱 정보',
        splashAppDesc: 'NASA EPIC API를 활용하여 DSCOVR 위성이 촬영한 지구 이미지를 실시간으로 제공하는 웹 애플리케이션입니다.',
        splashTechStack: '기술 스택',
        splashApiTitle: '사용 API',
        splashDeveloper: '개발자'
    },
    en: {
        loader: 'Receiving signal from Earth...',
        imageInfo: 'IMAGE INFORMATION',
        fileName: 'FILE NAME',
        processingVersion: 'PROCESSING VERSION',
        distEarth: 'DISTANCE TO EARTH',
        distSun: 'DISTANCE TO SUN',
        sunEarth: 'SUN TO EARTH',
        sevAngle: 'SEV ANGLE',
        identifier: 'IDENTIFIER',
        dateTime: 'DATE & TIME',
        latitude: 'LATITUDE',
        longitude: 'LONGITUDE',
        slideshowControls: 'SLIDESHOW CONTROLS',
        showing: 'Showing',
        of: 'of',
        play: 'Play',
        stop: 'Stop',
        toggleDate: 'Show Date',
        dailySequence: 'DAILY SEQUENCE',
        speed: 'SPEED',
        zoomIn: 'Zoom In',
        zoomOut: 'Zoom Out',
        reset: 'Reset',
        magnifier: 'Magnifier',
        download: 'Download',
        help: 'Help',
        refresh: 'Refresh',
        prev: 'Previous',
        next: 'Next',
        fullscreen: 'Fullscreen',
        splashImagePlaceholder: '16:9 Image Coming Soon',
        splashTagline: 'Real-time view of Earth from space',
        splashAppInfo: 'App Info',
        splashAppDesc: 'A web application that provides real-time Earth images captured by the DSCOVR satellite using NASA EPIC API.',
        splashTechStack: 'Tech Stack',
        splashApiTitle: 'APIs Used',
        splashDeveloper: 'Developer'
    }
};

class EarthViewer {
    constructor() {
        // 환경 변수 안전하게 읽기 (Vite 빌드 환경 또는 정적 파일 모두 지원)
        let apiKey = '';
        try {
            // @ts-ignore - Vite 환경 변수
            apiKey = import.meta.env?.VITE_NASA_API_KEY || '';
        } catch (e) {
            // import.meta가 없는 경우 (정적 파일 서빙)
            apiKey = '';
        }
        this.apiKey = apiKey;
        this.baseUrl = 'https://epic.gsfc.nasa.gov';
        this.currentMode = 'enhanced'; // 'enhanced' or 'natural'

        // State
        this.images = [];
        this.currentIndex = 0;
        this.isPlaying = false;
        this.slideshowInterval = null;
        this.playSpeed = 2000;

        // Viewport State (Zoom & Pan)
        this.scale = 1;
        this.translateX = 0;
        this.translateY = 0;
        this.isDragging = false;
        this.startX = 0;
        this.startY = 0;

        // Magnifier State
        this.isMagnifying = false;
        this.magnifierScale = 2;

        // Language State
        this.currentLang = 'ko';

        // Elements
        this.dom = {
            image: document.getElementById('earth-image'),
            stage: document.getElementById('image-stage'),
            loader: document.getElementById('loader'),
            navEnhanced: document.getElementById('nav-enhanced'),
            navNatural: document.getElementById('nav-natural'),
            navAbout: document.getElementById('nav-about'),
            filmstrip: document.getElementById('filmstrip'),
            slider: document.getElementById('time-slider'),
            sliderProgress: document.getElementById('slider-progress'),
            btnPlay: document.getElementById('btn-play-pause'),
            btnPrev: document.getElementById('btn-prev'),
            btnNext: document.getElementById('btn-next'),
            speedSelect: document.getElementById('play-speed'),
            timeLabel: document.getElementById('current-time-label'),
            totalTimeLabel: document.getElementById('total-time-label'),
            seqCount: document.getElementById('sequence-count'),
            sequenceDate: document.getElementById('sequence-date'),
            fullscreen: document.getElementById('btn-fullscreen'),
            zoomIn: document.getElementById('zoom-in'),
            zoomOut: document.getElementById('zoom-out'),
            zoomReset: document.getElementById('zoom-reset'),
            magnifyToggle: document.getElementById('magnify-toggle'),
            magnifier: document.getElementById('magnifier'),
            magnifierViewport: document.querySelector('.magnifier-viewport'),
            btnDownload: document.getElementById('btn-download'),
            btnPlaySlideshow: document.getElementById('btn-play-slideshow'),
            playSlideshowIcon: document.getElementById('play-slideshow-icon'),
            playSlideshowText: document.getElementById('play-slideshow-text'),
            btnToggleDate: document.getElementById('btn-toggle-date'),
            slideshowCurrentNum: document.getElementById('slideshow-current-num'),
            slideshowTotalNum: document.getElementById('slideshow-total-num'),
            slideshowDate: document.getElementById('slideshow-date'),
            metaFilename: document.getElementById('meta-filename'),
            metaVersion: document.getElementById('meta-version'),
            metaDistEarth: document.getElementById('meta-dist-earth'),
            metaDistSun: document.getElementById('meta-dist-sun'),
            metaSunEarth: document.getElementById('meta-sun-earth'),
            metaSevAngle: document.getElementById('meta-sev-angle'),
            modal: document.getElementById('about-modal'),
            modalClose: document.getElementById('modal-close'),
            splashModal: document.getElementById('splash-modal'),
            splashTrigger: document.getElementById('splash-trigger'),
            splashClose: document.getElementById('splash-close'),
            langKo: document.getElementById('lang-ko'),
            langEn: document.getElementById('lang-en')
        };

        this.init();
    }

    async init() {
        // Initialize language
        this.applyLanguage(this.currentLang);
        
        // 개발 모드에서 API 키 확인
        try {
            // @ts-ignore - Vite 환경 변수
            const isDev = import.meta.env?.DEV;
            if (isDev && !this.apiKey) {
                console.warn('⚠️ NASA API 키가 설정되지 않았습니다. .env 파일에 VITE_NASA_API_KEY를 설정하세요.');
            }
        } catch (e) {
            // import.meta가 없는 경우 무시
        }
        this.setupEventListeners();
        await this.loadData();
    }

    async loadData() {
        this.showLoader(true);
        try {
            // Get available dates
            const availableResp = await fetch(`${this.baseUrl}/api/${this.currentMode}/available`);
            if (!availableResp.ok) {
                throw new Error(`Failed to fetch available dates: ${availableResp.status}`);
            }
            const dates = await availableResp.json();
            
            if (!dates || dates.length === 0) {
                console.warn('No available dates found');
                this.showLoader(false);
                return;
            }
            
            // Sort dates to ensure proper ordering (API may return unsorted)
            const sortedDates = [...dates].sort();
            // Get the latest date (last element after sorting)
            const latestDate = sortedDates[sortedDates.length - 1];
            console.log(`Loading images for date: ${latestDate}, mode: ${this.currentMode}`);

            // Get images for that date
            const dataResp = await fetch(`${this.baseUrl}/api/${this.currentMode}/date/${latestDate}`);
            if (!dataResp.ok) {
                throw new Error(`Failed to fetch images: ${dataResp.status}`);
            }
            
            const imagesData = await dataResp.json();
            console.log(`Received ${imagesData?.length || 0} images from API`);
            console.log('Sample image data:', imagesData?.[0]);
            
            // Filter out any invalid entries and ensure we have image data
            if (Array.isArray(imagesData)) {
                this.images = imagesData.filter(img => {
                    // Check if image has required fields
                    const hasImage = img && (img.image || img.identifier);
                    const hasDate = img && img.date;
                    if (!hasImage || !hasDate) {
                        console.warn('Filtered out invalid image:', img);
                    }
                    return hasImage && hasDate;
                });
            } else {
                console.error('API response is not an array:', imagesData);
                this.images = [];
            }

            console.log(`After filtering: ${this.images.length} valid images`);

            if (this.images && this.images.length > 0) {
                this.images.reverse(); // Standard ordering is ascending for sequence
                console.log(`Displaying ${this.images.length} images`);
                this.updateUI();
                await this.displayImage(0);
            } else {
                console.warn('No valid images found');
                this.showLoader(false);
            }
        } catch (error) {
            console.error('Failed to load EPIC data:', error);
            this.showLoader(false);
        }
    }

    updateUI() {
        // Update Sidebar Count
        this.dom.seqCount.innerText = `1 / ${this.images.length}`;

        // Update Sequence Date
        if (this.dom.sequenceDate && this.images.length > 0) {
            const firstDate = this.images[0].date.split(' ')[0].replace(/-/g, '.');
            this.dom.sequenceDate.innerText = firstDate;
        }

        // Update Slider
        this.dom.slider.max = this.images.length - 1;
        this.dom.slider.value = 0;
        this.updateSliderProgress();

        // Build Filmstrip
        this.dom.filmstrip.innerHTML = '';
        this.images.forEach((img, idx) => {
            const thumb = document.createElement('div');
            thumb.className = `thumb-item ${idx === 0 ? 'active' : ''}`;
            thumb.dataset.index = idx;

            const [datePart, timeStr] = img.date.split(' ');
            const formattedDate = datePart.replace(/-/g, '.');
            const thumbUrl = this.getImageUrl(img, 'thumbs');
            const proxiedThumb = `https://images.weserv.nl/?url=${encodeURIComponent(thumbUrl)}&w=200&h=200&fit=cover`;

            thumb.innerHTML = `
                <img src="${proxiedThumb}" loading="lazy">
                <span class="thumb-time">${formattedDate}<br>${timeStr}</span>
            `;
            thumb.onclick = () => this.goToIndex(idx);
            this.dom.filmstrip.appendChild(thumb);
        });
    }

    getImageUrl(imgData, type = 'jpg') {
        const dateParts = imgData.date.split(' ')[0].split('-');
        const year = dateParts[0];
        const month = dateParts[1];
        const day = dateParts[2];
        const fileName = imgData.image;

        return `${this.baseUrl}/archive/${this.currentMode}/${year}/${month}/${day}/${type}/${fileName}.jpg`;
    }

    async displayImage(index) {
        if (!this.images[index]) return;

        this.currentIndex = index;
        const imgData = this.images[index];
        const rawUrl = this.getImageUrl(imgData, 'jpg');
        const imageUrl = `https://images.weserv.nl/?url=${encodeURIComponent(rawUrl)}`;

        // Fade out
        this.dom.image.style.opacity = '0.3';

        return new Promise((resolve) => {
            const tempImg = new Image();
            tempImg.src = imageUrl;
            tempImg.onload = () => {
                this.dom.image.src = imageUrl;
                this.dom.image.style.opacity = '1';
                this.updateMetadata(imgData);
                this.highlightThumbnail(index);
                this.updateSliderValue(index);
                this.showLoader(false);
                resolve();
            };
            tempImg.onerror = () => {
                console.warn('Image failed to load via proxy, trying raw URL (likely to fail CORS)');
                this.dom.image.src = rawUrl;
                this.dom.image.style.opacity = '1';
                this.showLoader(false);
                resolve();
            };
        });
    }

    updateMetadata(data) {
        document.getElementById('meta-id').innerText = data.identifier;
        document.getElementById('meta-datetime').innerText = data.date;
        document.getElementById('meta-lat').innerText = data.centroid_coordinates.lat.toFixed(4) + '°';
        document.getElementById('meta-lon').innerText = data.centroid_coordinates.lon.toFixed(4) + '°';

        // File name
        if (this.dom.metaFilename) {
            this.dom.metaFilename.innerText = data.image || data.identifier;
        }

        // Distance calculation (approximate from DSCOVR specs)
        const dscovrDist = data.dscovr_j2000_position;
        if (dscovrDist) {
            const dist = Math.sqrt(Math.pow(dscovrDist.x, 2) + Math.pow(dscovrDist.y, 2) + Math.pow(dscovrDist.z, 2));
            const distKm = dist;
            const distMiles = distKm * 0.621371;
            
            // Distance to Earth
            if (this.dom.metaDistEarth) {
                this.dom.metaDistEarth.innerText = `${Math.round(distKm).toLocaleString()} km`;
            }

            // Distance to Sun (approximate: DSCOVR is at L1, ~1.5M km from Earth, Sun is ~150M km from Earth)
            const sunDistKm = 150000000; // ~150 million km
            if (this.dom.metaDistSun) {
                this.dom.metaDistSun.innerText = `${Math.round(sunDistKm).toLocaleString()} km`;
            }

            // Sun to Earth distance
            if (this.dom.metaSunEarth) {
                this.dom.metaSunEarth.innerText = `${Math.round(sunDistKm).toLocaleString()} km`;
            }

            // SEV Angle (Sun-Earth-Vehicle angle) - approximate calculation
            const sevAngle = Math.atan2(Math.sqrt(dscovrDist.x * dscovrDist.x + dscovrDist.y * dscovrDist.y), dscovrDist.z) * (180 / Math.PI);
            if (this.dom.metaSevAngle) {
                this.dom.metaSevAngle.innerText = `${sevAngle.toFixed(2)}°`;
            }
        }

        // Format date and time
        const [datePart, timePart] = data.date.split(' ');
        const formattedDate = datePart.replace(/-/g, '.');
        
        // Update time label with date + time
        this.dom.timeLabel.innerText = `${formattedDate} ${timePart}`;
        this.dom.seqCount.innerText = `${this.currentIndex + 1} / ${this.images.length}`;

        // Update sequence date
        if (this.dom.sequenceDate) {
            this.dom.sequenceDate.innerText = formattedDate;
        }

        // Update slideshow controls
        if (this.dom.slideshowCurrentNum) {
            this.dom.slideshowCurrentNum.innerText = this.currentIndex + 1;
        }
        if (this.dom.slideshowTotalNum) {
            this.dom.slideshowTotalNum.innerText = this.images.length;
        }
        if (this.dom.slideshowDate) {
            this.dom.slideshowDate.innerText = `${formattedDate} ${timePart}`;
        }
    }

    highlightThumbnail(index) {
        const thumbs = this.dom.filmstrip.querySelectorAll('.thumb-item');
        thumbs.forEach((t, idx) => {
            t.classList.toggle('active', idx === index);
            if (idx === index) {
                t.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    }

    updateSliderValue(index) {
        this.dom.slider.value = index;
        this.updateSliderProgress();
    }

    updateSliderProgress() {
        const percent = (this.dom.slider.value / this.dom.slider.max) * 100;
        this.dom.sliderProgress.style.width = `${percent}%`;
    }

    goToIndex(index) {
        if (index < 0 || index >= this.images.length) return;
        this.displayImage(index);
    }

    togglePlay() {
        this.isPlaying = !this.isPlaying;
        this.dom.btnPlay.classList.toggle('playing', this.isPlaying);

        // Update Slideshow Controls Play button
        if (this.dom.btnPlaySlideshow && this.dom.playSlideshowText) {
            const t = i18n[this.currentLang];
            // Find current icon in button
            const currentIcon = this.dom.btnPlaySlideshow.querySelector('i');
            if (currentIcon) {
                if (this.isPlaying) {
                    currentIcon.setAttribute('data-lucide', 'pause');
                    this.dom.playSlideshowText.innerText = t.stop;
                } else {
                    currentIcon.setAttribute('data-lucide', 'play');
                    this.dom.playSlideshowText.innerText = t.play;
                }
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            }
        }

        if (this.isPlaying) {
            this.startSlideshow();
        } else {
            this.stopSlideshow();
        }
    }

    startSlideshow() {
        this.stopSlideshow();
        this.slideshowInterval = setInterval(() => {
            let next = this.currentIndex + 1;
            if (next >= this.images.length) next = 0;
            this.goToIndex(next);
        }, this.playSpeed);
    }

    stopSlideshow() {
        if (this.slideshowInterval) {
            clearInterval(this.slideshowInterval);
            this.slideshowInterval = null;
        }
    }

    // Zoom & Pan Logic
    setupEventListeners() {
        // Modes
        this.dom.navEnhanced.onclick = () => this.switchMode('enhanced');
        this.dom.navNatural.onclick = () => this.switchMode('natural');
        this.dom.navAbout.onclick = () => this.openAboutModal();

        // Playback
        this.dom.btnPlay.onclick = () => this.togglePlay();
        this.dom.btnPrev.onclick = () => this.goToIndex(this.currentIndex - 1);
        this.dom.btnNext.onclick = () => this.goToIndex(this.currentIndex + 1);

        this.dom.slider.oninput = (e) => {
            const idx = parseInt(e.target.value);
            this.goToIndex(idx);
            this.updateSliderProgress();
        };

        this.dom.speedSelect.onchange = (e) => {
            this.playSpeed = parseInt(e.target.value);
            if (this.isPlaying) this.startSlideshow();
        };

        this.dom.fullscreen.onclick = () => {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen();
            } else {
                document.exitFullscreen();
            }
        };

        // Zoom & Pan
        this.dom.zoomIn.onclick = () => this.updateZoom(0.2);
        this.dom.zoomOut.onclick = () => this.updateZoom(-0.2);
        this.dom.zoomReset.onclick = () => this.resetZoom();
        this.dom.magnifyToggle.onclick = () => this.toggleMagnifier();

        this.dom.stage.addEventListener('wheel', (e) => {
            e.preventDefault();
            const delta = e.deltaY > 0 ? -0.1 : 0.1;
            this.updateZoom(delta);
        }, { passive: false });

        this.dom.stage.addEventListener('mousedown', (e) => {
            this.isDragging = true;
            this.startX = e.clientX - this.translateX;
            this.startY = e.clientY - this.translateY;
        });

        window.addEventListener('mousemove', (e) => {
            if (!this.isDragging) return;
            this.translateX = e.clientX - this.startX;
            this.translateY = e.clientY - this.startY;
            this.applyTransform();
        });

        window.addEventListener('mouseup', () => {
            this.isDragging = false;
        });

        // Modal close handlers
        this.dom.modalClose.onclick = () => this.closeAboutModal();
        this.dom.modal.onclick = (e) => {
            if (e.target === this.dom.modal) {
                this.closeAboutModal();
            }
        };

        // Close modal on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.dom.modal.classList.contains('active')) {
                this.closeAboutModal();
            }
        });

        // Magnifier mouse move
        this.dom.stage.addEventListener('mousemove', (e) => {
            if (this.isMagnifying && !this.isDragging) {
                this.updateMagnifier(e);
            }
        });

        // Slideshow controls
        if (this.dom.btnDownload) {
            this.dom.btnDownload.onclick = () => this.downloadImage();
        }
        if (this.dom.btnPlaySlideshow) {
            this.dom.btnPlaySlideshow.onclick = () => this.togglePlay();
        }
        if (this.dom.btnToggleDate) {
            this.dom.btnToggleDate.onclick = () => this.toggleDateDisplay();
        }

        // Language switch
        if (this.dom.langKo) {
            this.dom.langKo.onclick = () => this.setLanguage('ko');
        }
        if (this.dom.langEn) {
            this.dom.langEn.onclick = () => this.setLanguage('en');
        }

        // Splash Modal
        if (this.dom.splashTrigger) {
            this.dom.splashTrigger.onclick = () => this.openSplashModal();
        }
        if (this.dom.splashClose) {
            this.dom.splashClose.onclick = () => this.closeSplashModal();
        }
        if (this.dom.splashModal) {
            this.dom.splashModal.onclick = (e) => {
                if (e.target === this.dom.splashModal) {
                    this.closeSplashModal();
                }
            };
        }
    }

    openSplashModal() {
        this.dom.splashModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        if (typeof lucide !== 'undefined') {
            setTimeout(() => {
                lucide.createIcons();
            }, 100);
        }
    }

    closeSplashModal() {
        this.dom.splashModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    setLanguage(lang) {
        if (this.currentLang === lang) return;
        this.currentLang = lang;
        this.applyLanguage(lang);
    }

    applyLanguage(lang) {
        const t = i18n[lang];
        if (!t) return;

        // Update button active states
        if (this.dom.langKo) {
            this.dom.langKo.classList.toggle('active', lang === 'ko');
        }
        if (this.dom.langEn) {
            this.dom.langEn.classList.toggle('active', lang === 'en');
        }

        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key]) {
                el.textContent = t[key];
            }
        });

        // Update tooltips
        const tooltips = {
            'zoom-in': t.zoomIn,
            'zoom-out': t.zoomOut,
            'zoom-reset': t.reset,
            'magnify-toggle': t.magnifier,
            'btn-download': t.download,
            'btn-fullscreen': t.fullscreen,
            'btn-prev': t.prev,
            'btn-next': t.next
        };
        
        Object.entries(tooltips).forEach(([id, title]) => {
            const el = document.getElementById(id);
            if (el) el.title = title;
        });
    }

    updateZoom(delta) {
        const nextScale = Math.min(Math.max(this.scale + delta, 0.5), 5);
        this.scale = nextScale;
        this.applyTransform();
    }

    resetZoom() {
        this.scale = 1;
        this.translateX = 0;
        this.translateY = 0;
        this.applyTransform();
    }

    applyTransform() {
        this.dom.image.style.transform = `translate(${this.translateX}px, ${this.translateY}px) scale(${this.scale})`;
    }

    switchMode(mode) {
        if (this.currentMode === mode) return;
        this.currentMode = mode;
        this.dom.navEnhanced.classList.toggle('active', mode === 'enhanced');
        this.dom.navNatural.classList.toggle('active', mode === 'natural');
        this.loadData();
    }

    showLoader(show) {
        this.dom.loader.style.display = show ? 'flex' : 'none';
        this.dom.image.style.opacity = show ? '0' : '1';
    }

    openAboutModal() {
        // Remove active class from mode nav items
        this.dom.navEnhanced.classList.remove('active');
        this.dom.navNatural.classList.remove('active');
        this.dom.navAbout.classList.add('active');
        
        this.dom.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Initialize Lucide Icons when modal opens
        if (typeof lucide !== 'undefined') {
            setTimeout(() => {
                lucide.createIcons();
            }, 100);
        }
    }

    closeAboutModal() {
        this.dom.navAbout.classList.remove('active');
        this.dom.modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Restore active state based on current mode
        if (this.currentMode === 'enhanced') {
            this.dom.navEnhanced.classList.add('active');
        } else {
            this.dom.navNatural.classList.add('active');
        }
    }

    toggleMagnifier() {
        this.isMagnifying = !this.isMagnifying;
        this.dom.magnifyToggle.classList.toggle('active', this.isMagnifying);
        this.dom.stage.classList.toggle('magnify-active', this.isMagnifying);
        
        if (this.isMagnifying) {
            this.dom.magnifier.style.display = 'block';
        } else {
            this.dom.magnifier.style.display = 'none';
        }
    }

    updateMagnifier(e) {
        if (!this.dom.image.src) return;

        const imgRect = this.dom.image.getBoundingClientRect();
        
        // Mouse position relative to viewport
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        // Image position and size in viewport (after transform)
        const imgLeft = imgRect.left;
        const imgTop = imgRect.top;
        const imgDisplayWidth = imgRect.width;
        const imgDisplayHeight = imgRect.height;
        
        // Mouse position relative to displayed image
        const imgX = mouseX - imgLeft;
        const imgY = mouseY - imgTop;
        
        // Check if mouse is over image
        if (imgX < 0 || imgX > imgDisplayWidth || imgY < 0 || imgY > imgDisplayHeight) {
            this.dom.magnifier.style.display = 'none';
            return;
        }
        
        this.dom.magnifier.style.display = 'block';
        
        // Position magnifier lens (centered on mouse, but keep within viewport)
        const lensSize = 200;
        let lensX = mouseX - lensSize / 2;
        let lensY = mouseY - lensSize / 2;
        
        // Keep lens within viewport
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        lensX = Math.max(0, Math.min(lensX, viewportWidth - lensSize));
        lensY = Math.max(0, Math.min(lensY, viewportHeight - lensSize));
        
        this.dom.magnifier.style.left = lensX + 'px';
        this.dom.magnifier.style.top = lensY + 'px';
        
        // Magnifier zoom level (2x = show area 2x larger)
        const zoom = this.magnifierScale; // 2
        
        // The magnified image size (in pixels)
        const magnifiedWidth = imgDisplayWidth * zoom;
        const magnifiedHeight = imgDisplayHeight * zoom;
        
        // Calculate background position (in pixels)
        // We want the mouse position to be centered in the lens
        // bgX = (imgX * zoom) - (lensSize / 2)
        const bgX = (imgX * zoom) - (lensSize / 2);
        const bgY = (imgY * zoom) - (lensSize / 2);
        
        this.dom.magnifierViewport.style.backgroundImage = `url(${this.dom.image.src})`;
        this.dom.magnifierViewport.style.backgroundSize = `${magnifiedWidth}px ${magnifiedHeight}px`;
        this.dom.magnifierViewport.style.backgroundPosition = `-${bgX}px -${bgY}px`;
    }

    downloadImage() {
        if (!this.images[this.currentIndex]) return;
        const imgData = this.images[this.currentIndex];
        const imageUrl = this.getImageUrl(imgData, 'jpg');
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `${imgData.image || imgData.identifier}.jpg`;
        link.click();
    }


    toggleDateDisplay() {
        // Toggle date display in thumbnails
        const thumbTimes = document.querySelectorAll('.thumb-time');
        thumbTimes.forEach(time => {
            time.style.display = time.style.display === 'none' ? 'block' : 'none';
        });
    }
}

// Start Application
window.onload = () => {
    new EarthViewer();
};
