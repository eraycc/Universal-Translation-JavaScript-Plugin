// ==UserScript==
// @name        智能翻译助手
// @name:zh-CN  智能翻译助手
// @name:zh-TW  智能翻譯助手
// @name:zh-HK  智能翻譯助手
// @name:en     Intelligent Translation Assistant
// @name:es     Asistente de Traducción Inteligente
// @name:fr     Assistant de Traduction Intelligent
// @name:de     Intelligenter Übersetzungsassistent
// @name:it     Assistente di Traduzione Intelligente
// @name:pt     Assistente de Tradução Inteligente
// @name:pt-BR  Assistente de Tradução Inteligente
// @name:ru     Интеллектуальный Переводчик
// @name:ja     インテリジェント翻訳アシスタント
// @name:ko     지능형 번역 도우미
// @name:ar     مساعد الترجمة الذكي
// @name:tr     Akıllı Çeviri Asistanı
// @name:nl     Intelligente Vertaalassistent
// @name:pl     Inteligentny Asystent Tłumaczenia
// @name:sv     Intelligent Översättningsassistent
// @name:da     Intelligent Oversættelsesassistent
// @name:fi     Älykäs Käännösavustaja
// @name:no     Intelligent Oversettelsesassistent
// @name:cs     Inteligentní Překladový Asistent
// @name:hu     Intelligens Fordító Asszisztens
// @name:ro     Asistent de Traducere Inteligent
// @name:sk     Inteligentný Prekladový Asistent
// @name:uk     Інтелектуальний Помічник Перекладу
// @name:bg     Интелигентен Преводачески Асистент
// @name:el     Έξυπνος Βοηθός Μετάφρασης
// @name:he     עוזר תרגום חכם
// @name:hi     इंटेलिजेंट ट्रांसलेशन असिस्टेंट
// @name:th     ผู้ช่วยแปลอัจฉริยะ
// @name:vi     Trợ lý Dịch thuật Thông minh
// @name:id     Asisten Terjemahan Cerdas
// @name:ms     Pembantu Terjemahan Pintar
// @name:tl     Matalinong Katulong sa Pagsasalin
// @namespace    https://github.com/eraycc
// @version      1.6.2
// @description       功能强大的网页翻译工具，支持多语言，可自定义配置，界面精美，支持移动端
// @description:zh-CN 功能强大的网页翻译工具，支持多语言，可自定义配置，界面精美，支持移动端
// @description:zh-TW 功能強大的網頁翻譯工具，支援多語言，可自訂配置，介面精美，支援行動端
// @description:zh-HK 功能強大的網頁翻譯工具，支援多語言，可自訂配置，介面精美，支援行動端
// @description:en    Powerful web translation tool, supports multiple languages, customizable configuration, beautiful interface, mobile support
// @description:es    Potente herramienta de traducción web, admite múltiples idiomas, configuración personalizable, interfaz elegante, compatible con dispositivos móviles
// @description:fr    Outil de traduction web puissant, prend en charge plusieurs langues, configuration personnalisable, interface élégante, prise en charge mobile
// @description:de    Leistungsstarkes Web-Übersetzungstool, unterstützt mehrere Sprachen, anpassbare Konfiguration, schöne Oberfläche, Mobilgeräte-Unterstützung
// @description:it    Potente strumento di traduzione web, supporta più lingue, configurazione personalizzabile, interfaccia elegante, supporto mobile
// @description:pt    Ferramenta de tradução web poderosa, suporta vários idiomas, configuração personalizável, interface bonita, suporte móvel
// @description:pt-BR Ferramenta de tradução web poderosa, suporta vários idiomas, configuração personalizável, interface bonita, suporte móvel
// @description:ru    Мощный веб-инструмент перевода, поддерживает несколько языков, настраиваемая конфигурация, красивый интерфейс, поддержка мобильных устройств
// @description:ja    強力なウェブ翻訳ツール、多言語対応、カスタマイズ可能な設定、美しいインターフェース、モバイルサポート
// @description:ko    강력한 웹 번역 도구, 다국어 지원, 사용자 정의 구성, 아름다운 인터페이스, 모바일 지원
// @description:ar    أداة ترجمة ويب قوية، تدعم لغات متعددة، تكوين قابل للتخصيص، واجهة جميلة، دعم للأجهزة المحمولة
// @description:tr    Güçlü web çeviri aracı, çoklu dil desteği, özelleştirilebilir yapılandırma, güzel arayüz, mobil destek
// @description:nl    Krachtige webvertaaltool, ondersteunt meerdere talen, aanpasbare configuratie, mooie interface, ondersteuning voor mobiele apparaten
// @description:pl    Potężne narzędzie do tłumaczenia stron internetowych, obsługuje wiele języków, konfigurowalne ustawienia, piękny interfejs, obsługa urządzeń mobilnych
// @description:sv    Kraftfull webböversättningsverktyg, stöder flera språk, anpassningsbar konfiguration, vackert gränssnitt, mobilstöd
// @description:da    Kraftfuldt weboversættelsesværktøj, understøtter flere sprog, tilpasningsbar konfiguration, smukt interface, mobilunderstøttelse
// @description:fi    Tehokas verkkokäännöstyökalu, tukee useita kieliä, mukautettava määritys, kaunis käyttöliittymä, mobiilituki
// @description:no    Kraftig nettoversettelsesverktøy, støtter flere språk, tilpassbar konfigurasjon, vakkert grensesnitt, mobilstøtte
// @description:cs    Výkonný nástroj pro webový překlad, podporuje více jazyků, přizpůsobitelná konfigurace, krásné rozhraní, podpora mobilních zařízení
// @description:hu    Hatékony webes fordítási eszköz, támogatja a többnyelvűséget, testreszabható konfiguráció, szép felület, mobil támogatás
// @description:ro    Instrument puternic de traducere web, suportă mai multe limbi, configurație personalizabilă, interfață frumoasă, suport pentru dispozitive mobile
// @description:sk    Výkonný nástroj pre webový preklad, podporuje viac jazykov, prispôsobiteľná konfigurácia, krásne rozhranie, podpora mobilných zariadení
// @description:uk    Потужний веб-інструмент перекладу, підтримує кілька мов, настроювана конфігурація, красивий інтерфейс, підтримка мобільних пристроїв
// @description:bg    Мощен уеб преводачески инструмент, поддържа множество езици, персонализируема конфигурация, красив интерфейс, поддръжка на мобилни устройства
// @description:el    Ισχυρό εργαλείο μετάφρασης ιστού, υποστηρίζει πολλές γλώσσες, προσαρμόσιμη διαμόρφωση, όμορφη διεπαφή, υποστήριξη κινητών
// @description:he    כלי תרגום אינטרנט חזק, תומך במספר שפות, תצורה ניתנת להתאמה אישית, ממשק יפה, תמיכה בנייד
// @description:hi    शक्तिशाली वेब अनुवाद उपकरण, कई भाषाओं का समर्थन करता है, अनुकूलन योग्य विन्यास, सुंदर इंटरफेस, मोबाइल समर्थन
// @description:th    เครื่องมือแปลเว็บที่มีประสิทธิภาพ รองรับหลายภาษา การกำหนดค่าที่ปรับแต่งได้ อินเทอร์เฟซที่สวยงาม การรองรับมือถือ
// @description:vi    Công cụ dịch web mạnh mẽ, hỗ trợ đa ngôn ngữ, cấu hình tùy chỉnh, giao diện đẹp, hỗ trợ di động
// @description:id    Alat terjemahan web yang kuat, mendukung banyak bahasa, konfigurasi yang dapat disesuaikan, antarmuka yang indah, dukungan seluler
// @description:ms    Alat terjemahan web yang berkuasa, menyokong pelbagai bahasa, konfigurasi boleh suai, antara muka yang cantik, sokongan mudah alih
// @description:tl    Makapangyarihang tool sa pagsasalin ng web, sumusuporta sa maraming wika, naaayos na pagsasaayos, magandang interface, suporta sa mobile
// @author       Eray
// @icon      data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHEAAABvBAMAAAApjDIIAAAA82VYSWZNTQAqAAAACAAFAQAAAwAAAAEAcQAAAQEAAwAAAAEAbwAAATEAAgAAABcAAABKh2kABAAAAAEAAABhARIABAAAAAEAAAAAAAAAAEFuZHJvaWQgUEQyMTE4X0FfOS4zLjEAAASQAwACAAAAFAAAAJeSkQACAAAABDc4MgCQEQACAAAABwAAAKuSCAAEAAAAAQAAAAAAAAAAMjAyNTowODoxOSAyMjoxMjoxMAArMDg6MDAAAAMBAAADAAAAAQBxAAABMQACAAAAFwAAANwBAQADAAAAAQBvAAAAAAAAQW5kcm9pZCBQRDIxMThfQV85LjMuMQA+yDmGAAAAFVBMVEVuY8VtacxwXbxub9P///+3s+Pp6Pd/O4+7AAAGzklEQVRYw41Yy3IcNwwEqEhnTljKmTUp57zjjXyOotGeV9bj7NiK/v8TghdJkDu7MWVLpSr1NtBoYMCB/eZJyz6lNC1p6k+cECGCnC3UsoXDSGeCGAlKZwOZ+EvRE31fOjTSP2Ld5Ez8Py3MOXlUFMoI/AW4GS1hhDPxmfhL2JRSGClUPEUSbL/o6dVhjPBSnqrRGU5RaMiShUUQzniCpGqIrgTrsmxxRqvJKeciVdE0CZJ8WYRTNRqRzKecPQyNEyFWIJy3T6pQrFlKyFoUGMSxM20oW5Q5l2cqJdGAhSwqr6IjniKXvTm2GaBA2bEADTVyLnvn2JYmc6pjIbZWgb6WRjk4Vv61cmxyCmVxbBWWfUflVJHsZOikXfbbjp1UG0ZgAYJPcl9rsiRHycGarltVqcIOjhVdyT0IXtcMPadkuRTvFbNymtolrG2BtjxTETalvrNinHoH0Amdtsk7dmmORW0S6NChIltvDY6NpZ2bAwiWGdpxFmia7l5fF+GTaalTNnqFLE+zgIwPETa9fXw8mdtbY6IHwtCXOn6m6WVdnzjBWJVtnITKNVrXlVpMQVqs3nRKmIMh09JGgYWrSJs9XEr0aQbzbRuxTVeNtozY2IvTOBcGE+Ptaz2E/Lf9ths42ULAht2b57581LOua/vl4+gwQY5VZbFHHxFtn103RjRicLVMf55DHl1fZmEsjtfpM13gHAg5z6VO2ekip1WDCZlzVs5kEr19DOd9XQ/8c4e9rkIqo2BSy6ZxbFMQD/wzOliWLBnJT0uxDz841ROlOfGlBNrmFoTqBBnMfVvGyaYdIxEHbSRL42QrDGMEpcHeRdbRPnxm4ZQUhxkrRr9e10fourKlyZxcl/00kEp/3ZBAWBaKOkk4yyBIHbEVFXkcaI+8tEoOWc5BOJnUQbkU0pggaSL68ayxzp6zrQW3VH7GRU3T4UwcaZbs3FdI0/t6eGLON0uzQQP7nT5gFm1PRyyl9w+X892nGQqlxMp5qmfcHInTbxQl6XPNTYLQpal9bfXUseUfJAx5gvhW06R5chRpZzDSeWbOve0hFY4U5g+8ou/PSknhP4A8EkwhcYJbmMoTOn5hdW85WOXkZrNyMoz0Ec6NJYbDPb7UYPnXwy4UYbUuGfQB5CijdtcjB6vy3PBY+CbBiqzGWbYC/5TGO5khBwtWhsw3HQSqkFQljXssW53MsIoqcmSwPcj0Yc7ZOKfFbwW66U/6x0crpnzMQf2uJwtyXH5kGnBqB2uuTzr/LEtVVqNtewxGvdEY53OVluXaaZZSlnDKacvvrQ1oMGnvuVM5RM1zVm07VfVCE23Y/ygCHX9hvcR/YlquDEx+GdUVT4pyKKSZW+YPiljC1EhLPbsNj+Ds2PX5xUiv6Kc0AZQGs2hPt0ok266Pu1slzTIZZvqwzyG0cnqFsGwwYoNnuDLSGw6Uk/0eznLKVgCTUgJwto8QCHMPM33/yymryNSE5TGrWXKCghFpc+DRq8rOpcv6O20sWXI57ngOsbQxZzLS42yB9tGWpbJkCUp6FAfx43ZliXKu4MZpS+XUKCHfHYDDfGQH0Ad+V1F7pGWJJUsdeFev0pz3NDFnFbfFW5CxWNZR0oxdRNqDPfgfpEnGaOVCQqdlqdNVm1PPIecThcw8qBNo50bzJ7+i1CQrEttWedeylMfItUd+nk847dKOXAlPKQ5o5+tYT5Rq2p327rl77nVr2YMLt0RbOCNc7drDSwV61t2IB/8QLbZbUES35/PO8zt3mv7pJ0aGPtpyCwK3iwZ9RrNd5flDf/veSUTIWG5B/tpV9jv2Xubeoq5mF3lk1DuJvveBbvuheLktZ+mteSYf/j1oGxtnjN0+EbQ5deLdmP9atPr+pb9EZ9YnSHP+WnyuLeqQWKrS3Q90oeDmtElA4M5FHC0/DYZbRZbFGTKP2TZ9KICvHSfGliV2nIFuhE9t4NGi8XWoynDx4nVdlvWMaYq+JSF0VcFyeqjV3zYR118tWr13uVpmAfLzErYwXbR9LSun7ltz9tPSc0L/gkGvpbrHzmUT2ULy7AJ0VQliWeUEHepbERMnDO8KtL3siXeZc3jvk7Wly1awjWMk+mYuu2hZl4w2b3PW13E11qCTVra7+RInuqbUNwVSyNn2gq2SFCRi924su11fOMMZpL/IlPulLqLzhWDZxDFif4n2e+zFPCVJ9Pe1fsO7WBU/ffQa5Da8fD7afvronWK+4IGKxOEtVS63PblFnamJaev7MgRXkf/lxPEKpW0ZLqJzZx/jlPvl2TAdZwfVWs7FCxeRLtJQHRt+grN1SQj1dqodtj2ACvI/wZeKnkWuZZ8AAAAASUVORK5CYII=
// @run-at       document-start
// @match        *://*/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_deleteValue
// @grant        GM_addStyle
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @connect      *
// @grant        unsafeWindow
// @license      Apache-2.0
// @supportURL   https://github.com/eraycc/Universal-Translation-JavaScript-Plugin/issues
// @homepageURL  https://scriptcat.org/zh-CN/script-show-page/5633
// @require      https://unpkg.com/i18n-jsautotranslate@4.0.0/index.js
// ==/UserScript==

(function() {
    'use strict';

    function isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
            || window.innerWidth <= 768;
    }
    function escapeHtml(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function normalizeShortcut(value) {
        const tokens = String(value || '').split('+').map(item => item.trim()).filter(Boolean);
        if (tokens.length < 2) return '';
        const modifierMap = { ctrl: 'Ctrl', alt: 'Alt', shift: 'Shift', meta: 'Meta' };
        const modifiers = [];
        let key = '';
        tokens.forEach(token => {
            const modifier = modifierMap[token.toLowerCase()];
            if (modifier) {
                if (!modifiers.includes(modifier)) modifiers.push(modifier);
            } else {
                key = token;
            }
        });
        if (!modifiers.length || !key) return '';
        const ordered = ['Ctrl', 'Alt', 'Shift', 'Meta'].filter(item => modifiers.includes(item));
        key = key === ' ' ? 'Space' : key;
        key = key.length === 1 ? key.toUpperCase() : key.charAt(0).toUpperCase() + key.slice(1);
        return [...ordered, key].join('+');
    }

    function shortcutFromEvent(event) {
        if (!event || ['Control', 'Alt', 'Shift', 'Meta'].includes(event.key)) return '';
        const parts = [];
        if (event.ctrlKey) parts.push('Ctrl');
        if (event.altKey) parts.push('Alt');
        if (event.shiftKey) parts.push('Shift');
        if (event.metaKey) parts.push('Meta');
        let key = event.key === ' ' ? 'Space' : event.key;
        parts.push(key);
        return normalizeShortcut(parts.join('+'));
    }

    const DEFAULT_CACHE_LIMIT = 10000;
    function normalizeLanguageProfile(value) {
        return ['public', 'qwen', 'hunyuan', 'niutrans'].includes(value) ? value : 'all';
    }

    const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
    const themes = {
        mist: {
            name: '雾蓝',
            light: { paper: '#ffffff', soft: '#f1f5fb', accent: '#405e91', ball: '#385483' },
            dark:  { paper: '#1d222c', soft: '#282f3d', accent: '#a7bee3', ball: '#a7bee3' }
        },
        violet: {
            name: '藤紫',
            light: { paper: '#fefcff', soft: '#f4f0fa', accent: '#705096', ball: '#66498a' },
            dark:  { paper: '#24202d', soft: '#312c3b', accent: '#c9afe7', ball: '#c9afe7' }
        },
        sand: {
            name: '暖砂',
            light: { paper: '#fffcf7', soft: '#f8f1e8', accent: '#89532b', ball: '#7e4d2e' },
            dark:  { paper: '#28231f', soft: '#37302a', accent: '#e1b68d', ball: '#e1b68d' }
        },
        graphite: {
            name: '石墨',
            light: { paper: '#ffffff', soft: '#f2f3f4', accent: '#34383e', ball: '#31353b' },
            dark:  { paper: '#202123', soft: '#2d2e31', accent: '#ced1d6', ball: '#ced1d6' }
        }
    };
    const colorTargets = { ball: '悬浮球', panel: '面板背景', accent: '强调色' };
    const isHexColor = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);

    function normalizeAppearance(config) {
        if (typeof config.theme !== 'string' || !Object.hasOwn(themes, config.theme)) config.theme = 'mist';
        if (!['auto', 'light', 'dark'].includes(config.colorMode)) config.colorMode = 'auto';
        config.customColorsEnabled = config.customColorsEnabled === true;
        const clean = { light: {}, dark: {} };
        for (const mode of ['light', 'dark']) {
            for (const key of Object.keys(colorTargets)) {
                const entry = config.customColors?.[mode]?.[key];
                if (!entry || !isHexColor(entry.start)) continue;
                clean[mode][key] = {
                    fill: key !== 'accent' && entry.fill === 'gradient' ? 'gradient' : 'solid',
                    start: entry.start,
                    end: isHexColor(entry.end) ? entry.end : entry.start,
                    angle: Number.isInteger(entry.angle) && entry.angle >= 0 && entry.angle <= 360 ? entry.angle : 135
                };
            }
        }
        config.customColors = clean;
    }

    function activeMode(cfg) {
        return cfg.colorMode === 'auto' ? (systemDark.matches ? 'dark' : 'light') : cfg.colorMode;
    }

    function colorChannels(hex) {
        return hex.slice(1).match(/../g).map(pair => parseInt(pair, 16));
    }

    function luminance(hex) {
        const [r, g, b] = colorChannels(hex).map(n => n / 255).map(c =>
            c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }

    function contrast(a, b) {
        const x = luminance(a), y = luminance(b);
        return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
    }

    function mix(a, b, amount) {
        const other = colorChannels(b);
        return '#' + colorChannels(a).map((c, i) =>
            Math.round(c + (other[i] - c) * amount).toString(16).padStart(2, '0')).join('');
    }

    function background(fill, start, end) {
        return fill?.fill === 'gradient'
            ? `linear-gradient(${fill.angle}deg, ${start}, ${end})` : start;
    }

    function appearance(cfg) {
        const mode = activeMode(cfg);
        const base = themes[cfg.theme][mode];
        const custom = cfg.customColorsEnabled ? cfg.customColors[mode] : {};
        const dark = mode === 'dark';
        const ink = dark ? '#edf0f6' : '#202632';
        // 对比度不足时，仅调整面板的显示色，保留用户输入的原始色值。
        const surface = color => {
            for (let i = 0; i < 10; i++) {
                const shade = mix(color, base.paper, i / 10);
                if (contrast(shade, ink) >= 7) return shade;
            }
            return base.paper;
        };
        const start = surface(custom.panel?.start || base.paper);
        const end = custom.panel?.fill === 'gradient' ? surface(custom.panel.end) : start;
        const accent = custom.accent?.start || base.accent;
        const ball = custom.ball?.start || base.ball;
        const ballEnd = custom.ball?.fill === 'gradient' ? custom.ball.end : ball;
        const foreground = color => contrast(color, '#ffffff') > contrast(color, '#111318') ? '#ffffff' : '#111318';
        const readable = color => [start, end, base.paper, base.soft].every(bg => contrast(color, bg) >= 4.5) ? color : ink;
        return {
            ink, paper: base.paper, soft: base.soft, accent,
            muted: readable(dark ? '#b4bac7' : '#576173'),
            link: readable(accent),
            line: mix(base.paper, ink, dark ? 0.15 : 0.13),
            field: mix(base.paper, ink, dark ? 0.34 : 0.26),
            track: dark ? '#707887' : '#818997',
            danger: dark ? '#ffb4b4' : '#af2e36',
            'on-accent': foreground(accent),
            'panel-bg': background(custom.panel, start, end),
            'ball-bg': background(custom.ball, ball, ballEnd),
            'ball-ink': foreground(mix(ball, ballEnd, 0.5))
        };
    }

    function paintTheme(element, cfg, colors = appearance(cfg)) {
        element.style.colorScheme = activeMode(cfg);
        for (const [key, value] of Object.entries(colors)) element.style.setProperty('--' + key, value);
    }

    function cacheLimit(value) {
        return Number.isSafeInteger(value) && value > 0 ? value : DEFAULT_CACHE_LIMIT;
    }

    function buildDefaultConfig() {
        return {
            version: '1.6.2',
            enabled: true,
            localLanguage: 'auto',
            targetLanguage: 'chinese_simplified',
            enablePanelTranslate: false,
            panelLanguage: 'auto',
            autoTranslate: false,
            translateService: 'client.edge',
            customServiceUrls: '',
            privateLanguageProfile: 'all',
            theme: 'mist',
            colorMode: 'auto',
            customColorsEnabled: false,
            customColors: { light: {}, dark: {} },
            showFloatBall: true,
            floatBallSize: isMobile() ? 45 : 50,
            floatBallPosition: { x: 20, y: 20 },
            floatBallOpacity: 0.8,
            allowHalfBall: true,
            doubleClickToggle: true,
            enableKeyboardShortcut: true,
            keyboardShortcut: 'Shift+T',
            siteListMode: 'blacklist',
            siteListRules: '',
            panelPosition: null,
            panelSize: isMobile() ? 0.9 : 1,
            panelOpacity: 1,
            ignoredClasses: '',
            ignoredIds: '',
            ignoredTags: '',
            ignoredTexts: '',
            customTerms: '',
            enableListener: true,
            enableCache: true,
            maxCacheEntries: DEFAULT_CACHE_LIMIT,
            enableAjaxListener: true,
            ajaxDelayExecuteTime: 200,
            ajaxMinIntervalTime: 800,
            waitingExecute: true,
            translateAttributes: ['title', 'alt', 'placeholder'],
            customTagAttributes: '',
            // 划词的语言设置只用于本次文本请求。
            selectionSource: 'auto',
            selectionFallbackTo: '',
            enableSelectionTranslate: false,
            selectionDefaultTo: 'chinese_simplified',
            // 高级
            enableWholeAll: false,
            translateLocal: false,
            translateLanguagesRange: '',
            hideTextBeforeTranslate: false,
            enableProgressTip: false,
            enableSSE: false,
            enableUrlLanguageControl: false,
            urlLanguageParam: 'language',
            imageRules: '',
            enableIframe: false,
            iframeTranslateJsUrl: 'https://unpkg.com/i18n-jsautotranslate@4.0.0/index.js',
            appendParams: '',
            appendHeaders: ''
        };
    }

    function loadCfg() {
        const def = buildDefaultConfig();
        const saved = GM_getValue('translateConfig', null);
        if (!saved || typeof saved !== 'object') return def;
        const config = { ...def, ...saved, version: def.version };
        normalizeAppearance(config);
        const position = config.floatBallPosition;
        if (!position || !Number.isFinite(position.x) || !Number.isFinite(position.y)) {
            config.floatBallPosition = def.floatBallPosition;
        }
        config.maxCacheEntries = cacheLimit(config.maxCacheEntries);
        config.privateLanguageProfile = normalizeLanguageProfile(config.privateLanguageProfile);
        // 版本迁移：迁移旧版划词配置，并清理已经移除的自动源语言识别开关。
        if (!Object.prototype.hasOwnProperty.call(saved, 'selectionDefaultTo') && saved.selectionTargetLanguage) {
            config.selectionDefaultTo = saved.selectionTargetLanguage;
        }
        delete config.selectionLocalLanguage;
        delete config.selectionTargetLanguage;
        delete config.autoDetectLocalLanguage;
        return config;
    }

    const translateMark = `<svg viewBox="0 0 28 28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 6.5h14M10 3v3.5M14.5 7c-1.6 5.5-5 9.3-11 12M6 10c1 3 3.8 5.8 7 7.5M13.5 24l5.6-13 5.5 13M16 19.5h6.4"/>
    </svg>`;

    function injectGlobalStyles() {
        GM_addStyle(`
            #translate-panel,#translate-float-ball,#translate-toast-container,#translateTooltip{
                all:initial;box-sizing:border-box;direction:ltr;color-scheme:light;
                font:14px/1.5 system-ui,"Segoe UI","Microsoft YaHei",sans-serif;color:var(--ink);
                position:fixed;z-index:2147483647;text-align:left;letter-spacing:normal;
            }
            #translate-panel *:not(path),#translate-float-ball svg,#translate-toast-container *{
                all:revert;box-sizing:border-box;min-width:0;color:inherit;font:inherit;letter-spacing:inherit;text-align:inherit;
            }
            #translate-float-ball{
                display:grid;place-items:center;border-radius:50%;background:var(--ball-bg);color:var(--ball-ink);
                border:1px solid #ffffff80;box-shadow:0 2px 5px #11182724,0 5px 14px #11182733;
                cursor:pointer;touch-action:none;user-select:none;transition:transform .16s,box-shadow .16s;
            }
            #translate-float-ball svg,#translate-panel svg{display:block;pointer-events:none;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}
            #translate-float-ball svg{width:64%;height:64%}
            #translate-float-ball.tt-hide,#translate-panel .tt-hidden,#translate-panel [hidden]{display:none!important}
            #translate-float-ball:hover{transform:translateY(-1px);box-shadow:0 3px 8px #11182739,0 6px 20px #1118272b}
            #translate-float-ball:active{transform:scale(.96)}
            #translate-float-ball.dragging{cursor:grabbing;transform:none;transition:none}
            #translate-float-ball.tt-active:after{content:"";position:absolute;right:0;bottom:0;width:22%;height:22%;border-radius:50%;background:var(--accent);border:2px solid var(--on-accent)}
            #translate-panel{
                display:none;flex-direction:column;border-radius:18px;background:var(--panel-bg);border:1px solid var(--line);
                box-shadow:0 16px 48px #11182723,0 2px 9px #11182714;overflow:hidden;isolation:isolate;
                max-width:calc(100vw - 16px);max-height:calc(100dvh - 16px);container-type:inline-size;
            }
            #translate-panel.show{display:flex;animation:tta-appear .16s ease-out}
            @keyframes tta-appear{from{transform:translateY(4px);opacity:0}}
            #translate-panel :is(button,select,summary,input[type=range],input[type=checkbox],label[for]){cursor:pointer;touch-action:manipulation}
            #translate-panel button{display:flex;align-items:center;justify-content:center;gap:8px;border:none;background:none;padding:0;margin:0;min-height:42px;text-align:center;font-weight:550;transition:background .15s,color .15s}
            #translate-panel button:active{opacity:.77}
            #translate-panel :focus-visible,#translate-float-ball:focus-visible{outline:2px solid var(--link);outline-offset:2px}
            #translate-panel :is(summary,[role=tab]):focus-visible{outline-offset:-3px}
            #translate-panel .translate-panel-header{display:flex;align-items:center;gap:10px;padding:8px 10px 6px 20px;cursor:grab;touch-action:none;user-select:none}
            #translate-panel .translate-panel-header:active{cursor:grabbing}
            #translate-panel .translate-panel-title{display:flex;align-items:center;overflow-wrap:anywhere;gap:9px;font-size:17px;font-weight:650}
            #translate-panel .translate-panel-title svg{flex:none;width:25px;height:25px;color:var(--link)}
            #translate-panel #tp-language-link{margin-left:auto}
            #translate-panel .translate-panel-header button{flex:none;width:44px;height:44px;border-radius:10px;color:var(--muted)}
            #translate-panel .translate-panel-header button:hover,#translate-panel .tt-site:hover{background:var(--soft);color:var(--ink)}
            #translate-panel .translate-panel-header button svg{width:19px;height:19px}
            #translate-panel #tp-panel-settings{margin-top:12px;padding:6px 12px;border:1px solid var(--line);border-radius:12px;background:var(--paper)}
            #translate-panel #tp-panel-language-row{border-top:none}
            #translate-panel #tp-panel-language-row span[lang]{color:var(--link)}
            #translate-panel #tp-panel-options{margin:6px 0}
            #translate-panel .tt-actions,#translate-panel .translate-button-group{display:flex;gap:10px}
            #translate-panel .tt-actions{padding:0 20px 12px}
            #translate-panel .translate-button{flex:1;width:100%;padding:8px 12px;border:1px solid var(--field);border-radius:10px;background:var(--paper);font-weight:550}
            #translate-panel .translate-button:hover{background:var(--soft);border-color:var(--link)}
            #translate-panel #tp-now{flex:1;background:var(--accent);color:var(--on-accent);border:0;min-height:46px;font-size:15px;font-weight:650}
            #translate-panel #tp-now:hover{filter:brightness(.96)}
            #translate-panel #tp-now.tt-restore{background:var(--soft);color:var(--link);box-shadow:inset 0 0 0 1px var(--link)}
            #translate-panel #tp-now.tt-restore:hover{background:var(--line)}
            #translate-panel #tp-now svg{width:18px;height:18px}
            #translate-panel #tp-resetall{color:var(--danger)}
            #translate-panel [role=tablist]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-bottom:1px solid var(--line);padding:0 12px}
            #translate-panel [role=tab]{position:relative;overflow-wrap:anywhere;padding:5px 3px;color:var(--muted);min-height:44px}
            #translate-panel.tt-localized [role=tablist]{grid-template-columns:repeat(4,auto);padding:0 6px}
            #translate-panel.tt-localized [role=tab]{font-size:clamp(12px,3.7cqi,14px);line-height:1.25}
            #translate-panel [role=tab]:hover{color:var(--link)}
            #translate-panel [role=tab][aria-selected=true]{color:var(--link);font-weight:650}
            #translate-panel [aria-selected=true]:after{content:"";position:absolute;bottom:-1px;width:32px;height:3px;border-radius:3px;background:var(--accent)}
            #translate-panel .translate-panel-body{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;min-height:0}
            #translate-panel [role=tabpanel]{padding:16px 20px 20px;overflow-wrap:anywhere}
            #translate-panel .translate-control-group{display:grid;gap:7px;margin:0 0 14px}
            #translate-panel .translate-control-group:last-child{margin-bottom:0}
            #translate-panel .translate-control-label{display:block;font-weight:550}
            #translate-panel .translate-description,#translate-panel .translate-info{font-size:12px;color:var(--muted);font-weight:400;line-height:1.55;margin:3px 0 0}
            #translate-panel a{color:var(--link);text-decoration:underline}
            #translate-panel :is(.translate-select,.translate-input,.translate-textarea){
                display:block;width:100%;max-width:100%;height:42px;padding:8px 10px;background:var(--paper);
                color:var(--ink);border:1px solid var(--field);border-radius:9px;text-overflow:ellipsis;
            }
            #translate-panel :is(.translate-select,.translate-input,.translate-textarea):hover{border-color:var(--link)}
            #translate-panel .translate-textarea{height:96px;resize:vertical;min-height:80px;line-height:1.55}
            #translate-panel ::placeholder{color:var(--muted);opacity:.9}
            #translate-panel .tt-pair{display:grid;grid-template-columns:minmax(0,1fr) 18px minmax(0,1fr);gap:9px;align-items:end;margin-bottom:14px}
            #translate-panel .tt-pair .translate-control-group{margin:0}
            #translate-panel .tt-pair svg{align-self:end;width:18px;height:42px;color:var(--muted)}
            #translate-panel .tt-pair label,#translate-panel #tp-service-label{color:var(--muted);font-size:13px;font-weight:500}
            #translate-panel .tt-pair select{font-weight:600;background-color:var(--soft);border-color:var(--line)}
            #translate-panel .tt-row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:5px 0;min-height:52px;margin:0;border-top:1px solid var(--line)}
            #translate-panel .tt-row .translate-control-label{flex:1;cursor:pointer}
            #translate-panel .translate-switch{position:relative;display:grid;place-items:center;flex-shrink:0;width:44px;height:44px}
            #translate-panel .translate-switch input{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;z-index:1}
            #translate-panel .translate-switch-slider{display:block;width:38px;height:22px;border-radius:20px;background:var(--track);transition:background .16s}
            #translate-panel .translate-switch-slider:before{content:"";display:block;margin:3px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px #0003;transition:transform .16s}
            #translate-panel input:checked + .translate-switch-slider{background:var(--accent)}
            #translate-panel input:checked + .translate-switch-slider:before{transform:translateX(16px);background:var(--on-accent)}
            #translate-panel input:focus-visible + .translate-switch-slider{outline:2px solid var(--link);outline-offset:3px}
            #translate-panel .translate-slider-container{display:flex;align-items:center;gap:10px}
            #translate-panel .translate-slider{width:100%;height:32px;accent-color:var(--link);margin:0}
            #translate-panel .translate-slider-value{font-variant-numeric:tabular-nums;color:var(--muted);min-width:48px;text-align:right}
            #translate-panel .tt-site{width:100%;min-height:44px;background:var(--soft);border-radius:9px;color:var(--link);margin-top:10px}
            #translate-panel .tt-site:hover{background:var(--line)}
            #translate-panel .tt-site svg{width:15px;height:15px}
            #translate-panel #tp-view-main .tt-row{padding:2px 0;min-height:48px}
            #translate-panel #tp-shortcuts{border-top:1px solid var(--line);border-bottom:0}
            #translate-panel #tp-shortcuts summary{min-height:48px}
            #translate-panel #tp-shortcut-value{margin-left:auto;color:var(--muted);font-size:13px}
            #translate-panel .tt-choice{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
            #translate-panel .tt-choice label{display:block;position:relative;cursor:pointer}
            #translate-panel .tt-choice input{position:absolute;opacity:0;z-index:1;inset:0;margin:0;width:100%;height:100%;cursor:pointer}
            #translate-panel .tt-choice input + span{display:flex;gap:6px;text-align:center;align-items:center;justify-content:center;min-height:44px;border-radius:8px;color:var(--muted);font-size:13px;font-weight:550}
            #translate-panel .tt-choice input:focus-visible + span{outline:2px solid var(--link);outline-offset:2px}
            #translate-panel .tt-choice input:checked + span{color:var(--link);font-weight:650}
            #translate-panel .tt-choice input:hover + span{color:var(--ink)}
            #translate-panel .tt-mode{grid-template-columns:repeat(3,1fr);gap:0;padding:3px;background:var(--soft);border-radius:10px}
            #translate-panel .tt-mode svg{width:17px;height:17px}
            #translate-panel .tt-mode input:checked + span{background:var(--paper);box-shadow:0 1px 4px #10182820,inset 0 0 0 1px var(--line)}
            #translate-panel .tt-themes input + span{flex-direction:column;padding:5px 5px 4px;border:1px solid var(--field);background:var(--paper);gap:4px}
            #translate-panel .tt-themes input:checked + span{border-color:var(--link);box-shadow:0 0 0 1px var(--link)}
            #translate-panel .tt-themes input:hover + span{border-color:var(--link)}
            #translate-panel .tt-sample{display:block;position:relative;width:100%;height:43px;border-radius:5px;background:var(--sample-soft);overflow:hidden}
            #translate-panel .tt-sample:before,#translate-panel .tt-sample:after{content:"";position:absolute;left:12%;border-radius:3px;background:var(--sample-accent)}
            #translate-panel .tt-sample:before{top:8px;width:76%;height:10px}
            #translate-panel .tt-sample:after{top:23px;width:52%;height:4px;box-shadow:0 8px var(--sample-accent);opacity:.42}
            #translate-panel #tp-custom{border-top:1px solid var(--line);border-bottom:0}
            #translate-panel .tt-editor{padding:10px 0;border-top:1px solid var(--line)}
            #translate-panel .tt-edit-head,#translate-panel .tt-angle{display:flex;align-items:center;justify-content:space-between;gap:10px}
            #translate-panel .tt-edit-head select{width:51%;height:38px}
            #translate-panel .tt-colors{display:flex;gap:10px;margin-top:8px}
            #translate-panel .tt-color{display:flex;flex:1;align-items:center;gap:5px;padding:4px;border:1px solid var(--field);background:var(--paper);border-radius:8px}
            #translate-panel .tt-color input[type=color]{width:33px;height:34px;flex:none;cursor:pointer;border:0;padding:0;background:transparent}
            #translate-panel .tt-color input[type=color]::-webkit-color-swatch-wrapper{padding:1px}
            #translate-panel .tt-color input[type=color]::-webkit-color-swatch{border:1px solid var(--line);border-radius:5px}
            #translate-panel .tt-color input[type=text]{flex:1;width:0;border:0;padding:2px;background:none;font:13px/1.5 ui-monospace,monospace}
            #translate-panel .tt-color input[aria-invalid=true]{color:var(--danger);text-decoration:underline wavy}
            #translate-panel .tt-angle{margin-top:6px;font-size:13px}
            #translate-panel .tt-angle input{flex:1;min-width:0;height:36px;accent-color:var(--link)}
            #translate-panel .tt-angle span{white-space:nowrap}
            #translate-panel .tt-angle output{min-width:42px;text-align:right;font-variant-numeric:tabular-nums}
            #translate-panel .tt-custom-note{margin:0 0 10px;color:var(--muted);font-size:12px}
            #translate-panel #tp-custom-status{margin-left:auto;color:var(--link);font-size:12px}
            #translate-panel .tt-color-error{color:var(--danger);font-size:12px;margin-top:5px}
            #translateTooltip{background:var(--paper);color:var(--ink);border:1px solid var(--field);box-shadow:0 6px 24px #11182726}
            #translateTooltip.tt-error{color:var(--danger)}
            #translate-panel details{display:block;border-bottom:1px solid var(--line)}
            #translate-panel summary{display:flex;align-items:center;justify-content:space-between;min-height:50px;gap:8px;list-style:none;font-weight:550}
            #translate-panel summary::-webkit-details-marker{display:none}
            #translate-panel summary:after{content:"";height:7px;width:7px;border:solid var(--muted);border-width:0 1.7px 1.7px 0;transform:rotate(45deg);margin-right:6px;transition:transform .16s}
            #translate-panel details[open]>summary:after{transform:rotate(225deg)}
            #translate-panel summary:hover{color:var(--link)}
            #translate-panel .tt-fold{padding:4px 0 16px}
            #translate-panel .tt-fold .tt-row:first-child{border-top:0}
            #translate-panel .tt-fold :is(.translate-info,.translate-button-group)+.translate-button-group{margin-top:10px}
            #translate-panel .tt-subbox{padding:12px;background:var(--soft);border-radius:10px;margin:4px 0 12px}
            #translate-panel .tt-version{color:var(--muted);font-size:12px;margin-top:16px;text-align:center}
            #translate-panel .tt-actions,#translate-panel [role=tablist],#translate-panel .translate-panel-header{flex-shrink:0}
            #translate-toast-container{
                top:calc(env(safe-area-inset-top,0px) + 16px);left:50%;transform:translateX(-50%);
                width:max-content;max-width:min(480px,100vw - 32px);pointer-events:none;
            }
            #translate-toast-container .tt-toast{
                background:var(--ink);color:var(--paper);font-size:14px;line-height:20px;padding:10px 16px;
                text-align:center;overflow-wrap:anywhere;border-radius:10px;box-shadow:0 4px 16px #0002;
                animation:tta-toast-in .14s ease-out;transition:opacity .15s;
            }
            @keyframes tta-toast-in{from{transform:translateY(-6px);opacity:0}}
            #translate-toast-container .tt-error{background:#9e2d32;color:white}
            #translate-toast-container .tt-out{opacity:0}
            @container(max-width:360px){
                #translate-panel [role=tabpanel]{padding:12px 14px 16px}
                #translate-panel .tt-actions{padding:0 14px 8px}
                #translate-panel .tt-pair{gap:5px}
                #translate-panel .translate-button{padding:8px 6px}
            }
            @media(max-width:768px){
                #translate-float-ball[aria-expanded=true]{visibility:hidden}
                #translate-toast-container{top:calc(env(safe-area-inset-top,0px) + 8px)}
                #translate-toast-container .tt-toast{padding:8px 12px}
            }
            @media(pointer:coarse){
                #translate-panel :is(.translate-select,.translate-input,.translate-textarea){min-height:44px;font-size:16px}
                #translate-panel .translate-button{min-height:44px}
            }
            @media(prefers-reduced-motion:reduce){
                #translate-panel.show,#translate-panel *,#translate-panel *:before,#translate-panel *:after,#translate-float-ball,#translate-toast-container .tt-toast{animation:none;transition:none}
            }
        `);
    }


    const earlyInit = () => {
        injectGlobalStyles();
        const cfg = loadCfg();
        const ball = document.createElement('button');
        ball.id = 'translate-float-ball';
        ball.type = 'button';
        ball.title = '智能翻译助手';
        ball.setAttribute('aria-label', '打开翻译设置');
        ball.setAttribute('aria-controls', 'translate-panel');
        ball.setAttribute('aria-expanded', 'false');
        ball.className = cfg.showFloatBall ? 'tt-show' : 'tt-hide';
        paintTheme(ball, cfg);
        ball.innerHTML = translateMark;
        ball.style.setProperty('width', `${cfg.floatBallSize}px`);
        ball.style.setProperty('height', `${cfg.floatBallSize}px`);
        ball.style.setProperty('opacity', String(cfg.floatBallOpacity));
        ball.style.setProperty('left', `${cfg.floatBallPosition.x}px`);
        ball.style.setProperty('top', `${cfg.floatBallPosition.y}px`);
        if (document.body) document.body.appendChild(ball);
        else document.addEventListener('DOMContentLoaded', () => document.body.appendChild(ball));
    };
    earlyInit();

    (() => {
        const PRIVATE_DEPLOY_DOC = 'https://translate.zvo.cn/41160.html';
        const PRIVATE_HOST_DOC = 'https://translate.zvo.cn/4068.html';

        // service.use('translate.service') 不会恢复公共服务的地址，须在首次切换之前保存。
        const publicHosts = typeof translate === 'undefined' ? [] : [].concat(translate.request?.api?.host || []);
        const commonLanguages = [
            'chinese_simplified', 'chinese_traditional', 'english', 'japanese', 'korean', 'french', 'deutsch', 'spanish',
            'russian', 'portuguese', 'italian', 'arabic', 'thai', 'vietnamese', 'indonesian', 'hindi'
        ];
        const byName = new Intl.Collator('zh-CN');
        const languageCatalog = getSupportedLanguages().sort((a, b) => {
            const x = commonLanguages.indexOf(a.value), y = commonLanguages.indexOf(b.value);
            if (x < 0 && y < 0) return byName.compare(a.name, b.name);
            return (x < 0 ? Infinity : x) - (y < 0 ? Infinity : y);
        });
        const languages = new Set(languageCatalog.map(item => item.value));
        const channelForService = {
            'client.edge': ['edge'],
            'translate.service.public': ['public'],
            'giteeAI': ['qwen', 'hunyuan'],
            'siliconflow': ['qwen']
        };
        const languageAliases = new Map([['german', 'deutsch'], ['sinhala', 'singapore'], ['zulu', 'south_african_zulu'], ['xhosa', 'afrikaans_xhosa']]);
        const languageFields = new Map([
            ['localLanguage', 'tp-local'], ['targetLanguage', 'tp-target'],
            ['selectionSource', 'tp-sel-source'], ['selectionDefaultTo', 'tp-sel-target'],
            ['selectionFallbackTo', 'tp-sel-fallback'], ['panelLanguage', 'tp-panel-language']
        ]);
        for (const alias of languageAliases.keys()) languages.add(alias);
        const languageLists = new Map();
        function serviceLanguages(service, profile) {
            const privateService = service === 'translate.service.private';
            const key = privateService ? 'private.' + profile : service;
            if (!languageLists.has(key)) {
                const channels = privateService && profile !== 'all' ? [profile] : channelForService[service];
                const list = Array.isArray(channels)
                    ? languageCatalog.filter(item => channels.some(channel => item.channels.includes(channel)))
                    : languageCatalog;
                languageLists.set(key, list);
            }
            return languageLists.get(key);
        }

        // 只清理语言表中已知语种的翻译结果键，包含旧版兼容标识。
        function isTranslationKey(key) {
            const match = /^hash_(.+)_-?\d+$/.exec(key);
            return !!match && languages.has(match[1]);
        }

        function clearTranslationCache() {
            try {
                const keys = Object.keys(localStorage).filter(isTranslationKey);
                for (const key of keys) localStorage.removeItem(key);
                return keys.length;
            } catch {
                return null;
            }
        }

        function installStorageGuard(cm) {
            if (typeof translate === 'undefined' || typeof translate.storage?.get !== 'function'
                || typeof translate.storage.set !== 'function') return;
            const storage = translate.storage;
            const read = storage.get.bind(storage);
            const write = storage.set.bind(storage);
            // 只在总条数可能达到上限时枚举。正常批量写入按长度增量计数。
            let lastSize = -1, count = 0;
            window.addEventListener('storage', () => { lastSize = -1; });
            const volatileSettings = new Map();
            storage.get = key => {
                if (isTranslationKey(key) && !cm.get('enableCache')) return null;
                if (volatileSettings.has(key)) return volatileSettings.get(key);
                try { return read(key); } catch { return null; }
            };
            storage.set = (key, value) => {
                const result = isTranslationKey(key);
                if (result && !cm.get('enableCache')) return;
                try {
                    if (result) {
                        const limit = cm.get('maxCacheEntries');
                        const size = localStorage.length;
                        if (size >= limit) {
                            if (lastSize !== size) count = Object.keys(localStorage).filter(isTranslationKey).length;
                            if (count >= limit) {
                                clearTranslationCache();
                                count = 0;
                            }
                            lastSize = localStorage.length;
                        } else lastSize = -1;
                    }
                    write(key, value);
                    if (!result) volatileSettings.delete(key);
                    else if (lastSize >= 0) {
                        const size = localStorage.length;
                        count += size - lastSize;
                        lastSize = size;
                    }
                } catch (error) {
                    lastSize = -1;
                    // 即使本站禁止存储或没有剩余空间，也让引擎能取回当前页的 to 等状态。
                    if (!result) {
                        volatileSettings.set(key, String(value));
                        return;
                    }
                    const quotaExceeded = error?.name === 'QuotaExceededError' || error?.name === 'NS_ERROR_DOM_QUOTA_REACHED'
                        || error?.code === 22 || error?.code === 1014;
                    if (!quotaExceeded) return;
                    clearTranslationCache();
                    try { write(key, value); } catch { /* 单条过大或网站占满空间，跳过缓存，继续渲染。 */ }
                }
            };
        }

        class ConfigManager {
            constructor() {
                this.defaultConfig = buildDefaultConfig();
                this.config = loadCfg();
            }
            saveConfig() { GM_setValue('translateConfig', this.config); }
            get(k) {
                const value = this.config[k];
                if (!languageFields.has(k) || !value || value === 'auto') return value;
                const service = this.config.translateService;
                const id = languageAliases.get(value) || value;
                // 换通道时暂用可选默认值，保留之前的语言偏好，切回原通道后可恢复。
                return serviceLanguages(service, this.config.privateLanguageProfile).some(item => item.value === id) ? id : this.defaultConfig[k];
            }
            set(k, v) {
                // 其他标签页可能刚拖过悬浮球，只提交这次修改的字段。
                this.config[k] = v;
                GM_setValue('translateConfig', { ...loadCfg(), [k]: v });
            }
            reset() {
                try { GM_deleteValue('translateConfig'); } catch (e) {}
                this.config = { ...this.defaultConfig };
            }
            clearCache() {
                try { GM_deleteValue('translatePanelDictionary'); } catch (e) {}
                return clearTranslationCache();
            }
            getRealServiceName() {
                const s = this.get('translateService');
                if (s === 'translate.service.public' || s === 'translate.service.private') return 'translate.service';
                return s;
            }
            isPrivateService() { return this.get('translateService') === 'translate.service.private'; }

            sanitizeImportedConfig(candidate) {
                if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
                    throw new Error('配置内容必须是 JSON 对象');
                }
                const clean = { ...this.defaultConfig };
                Object.keys(this.defaultConfig).forEach(key => {
                    if (!Object.prototype.hasOwnProperty.call(candidate, key) || key === 'version') return;
                    const value = candidate[key];
                    const expected = this.defaultConfig[key];
                    if (Array.isArray(expected)) {
                        if (Array.isArray(value)) clean[key] = value.filter(item => typeof item === 'string');
                    } else if (key === 'floatBallPosition') {
                        if (value && Number.isFinite(value.x) && Number.isFinite(value.y)) clean[key] = { x: value.x, y: value.y };
                    } else if (key === 'panelPosition') {
                        if (value === null) clean[key] = null;
                        else if (value && Number.isFinite(value.x) && Number.isFinite(value.y)) clean[key] = { x: value.x, y: value.y };
                    } else if (expected && typeof expected === 'object') {
                        if (value && typeof value === 'object' && !Array.isArray(value)) clean[key] = { ...expected, ...value };
                    } else if (typeof value === typeof expected && (typeof value !== 'number' || Number.isFinite(value))) {
                        clean[key] = value;
                    }
                });
                const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
                normalizeAppearance(clean);
                clean.maxCacheEntries = cacheLimit(clean.maxCacheEntries);
                clean.privateLanguageProfile = normalizeLanguageProfile(clean.privateLanguageProfile);
                clean.floatBallSize = clamp(clean.floatBallSize, 30, 80);
                clean.floatBallOpacity = clamp(clean.floatBallOpacity, 0.3, 1);
                clean.panelSize = clamp(clean.panelSize, 0.5, 1.2);
                clean.panelOpacity = clamp(clean.panelOpacity, 0.5, 1);
                clean.ajaxDelayExecuteTime = clamp(clean.ajaxDelayExecuteTime, 200, 60000);
                clean.ajaxMinIntervalTime = clamp(clean.ajaxMinIntervalTime, 200, 60000);
                clean.siteListMode = clean.siteListMode === 'whitelist' ? 'whitelist' : 'blacklist';
                clean.keyboardShortcut = normalizeShortcut(clean.keyboardShortcut) || this.defaultConfig.keyboardShortcut;
                clean.version = this.defaultConfig.version;
                return clean;
            }

            importConfigData(payload) {
                let candidate = payload;
                if (payload && typeof payload === 'object' && Object.prototype.hasOwnProperty.call(payload, 'config')) {
                    if (!payload.config || typeof payload.config !== 'object' || Array.isArray(payload.config)) {
                        throw new Error('配置封装中的 config 必须是 JSON 对象');
                    }
                    candidate = payload.config;
                }
                this.config = this.sanitizeImportedConfig(candidate);
                this.saveConfig();
                return this.config;
            }

            getExportPayload() {
                return {
                    schemaVersion: 1,
                    scriptVersion: this.defaultConfig.version,
                    exportedAt: new Date().toISOString(),
                    config: { ...this.config, version: this.defaultConfig.version }
                };
            }

            parseSiteRules(raw = this.get('siteListRules')) {
                const rules = [];
                String(raw || '').split(/\r?\n/).forEach(line => {
                    const trimmedLine = line.trim();
                    if (!trimmedLine || trimmedLine.startsWith('#') || trimmedLine.startsWith('//')) return;
                    trimmedLine.split(',').forEach(item => {
                        let value = item.trim();
                        if (!value || value.startsWith('#') || value.startsWith('//')) return;
                        let type = 'fuzzy';
                        const match = value.match(/^(exact|fuzzy|regex):([\s\S]*)$/i);
                        if (match) {
                            type = match[1].toLowerCase();
                            value = match[2].trim();
                        }
                        if (value) rules.push({ type, value });
                    });
                });
                return rules;
            }

            getSitePolicy(url = window.location.href) {
                const mode = this.get('siteListMode') === 'whitelist' ? 'whitelist' : 'blacklist';
                let absolute = String(url || '');
                let comparable = absolute.replace(/^[a-z][a-z\d+.-]*:\/\//i, '').replace(/\/$/, '');
                try {
                    const parsed = new URL(absolute, window.location.href);
                    absolute = parsed.href.replace(/\/$/, '');
                    comparable = (parsed.host + parsed.pathname + parsed.search + parsed.hash).replace(/\/$/, '');
                } catch (e) {}
                const absoluteLower = absolute.toLowerCase();
                const comparableLower = comparable.toLowerCase();
                let matchedRule = null;
                this.parseSiteRules().some(rule => {
                    let matched = false;
                    if (rule.type === 'regex') {
                        try {
                            const expression = new RegExp(rule.value, 'i');
                            matched = expression.test(absolute) || expression.test(comparable);
                        } catch (e) { console.warn('已忽略无效的网站正则规则:', rule.value, e); }
                    } else {
                        const expected = rule.value.replace(/^[a-z][a-z\d+.-]*:\/\//i, '').replace(/\/$/, '').toLowerCase();
                        matched = rule.type === 'exact'
                            ? (absoluteLower === rule.value.toLowerCase().replace(/\/$/, '') || comparableLower === expected)
                            : (absoluteLower.includes(rule.value.toLowerCase()) || comparableLower.includes(expected));
                    }
                    if (matched) matchedRule = rule;
                    return matched;
                });
                return {
                    mode,
                    matched: !!matchedRule,
                    matchedRule,
                    allowed: mode === 'blacklist' ? !matchedRule : !!matchedRule
                };
            }

            isSiteAllowed(url = window.location.href) {
                return this.getSitePolicy(url).allowed;
            }
        }

        class TranslateManager {
            constructor(configManager) {
                this.cm = configManager;
                this.initialized = false;
                this.listenerStarted = false;
                this.selectionStarted = false;
                this.pageStartTimer = null;
                this.selectionTouchTimer = null;
                this.lastSelectionText = '';
                this.lastSelectionAt = 0;
                this.selectionRequestSequence = 0;
                this.pageTranslationActive = false;
                this.urlControlExecuted = false;
                this.requestListenerStarted = false;
                this.requestListenerBootstrapped = false;
                this.requestTransportBootstrapped = false;
                this.executeGuardBootstrapped = false;
                this.executeGuardBypass = false;
                this.currentLanguage = null;
                this.isTranslating = false;
            }

            resolveRequestUrl(url) {
                if (typeof url !== 'string' || !url) return '';
                if (/^https?:\/\//i.test(url)) return url;
                try { return translate.request.getUrl(url); } catch (e) { return url; }
            }

            isCrossOriginRequest(url) {
                try {
                    return new URL(url, window.location.href).origin !== window.location.origin;
                } catch (e) {
                    return false;
                }
            }

            createPrivilegedXhr(response, requestUrl, requestData) {
                const rawHeaders = response && typeof response.responseHeaders === 'string' ? response.responseHeaders : '';
                const responseText = response && typeof response.responseText === 'string'
                    ? response.responseText
                    : (response && typeof response.response === 'string' ? response.response : '');
                return {
                    readyState: 4,
                    status: response && Number.isFinite(Number(response.status)) ? Number(response.status) : 0,
                    statusText: response && response.statusText ? response.statusText : '',
                    response: responseText,
                    responseText,
                    responseURL: response && response.finalUrl ? response.finalUrl : requestUrl,
                    requestURL: requestUrl,
                    responseHeaders: rawHeaders,
                    data: requestData,
                    getAllResponseHeaders() { return rawHeaders; },
                    getResponseHeader(name) {
                        if (!name) return null;
                        const wanted = String(name).toLowerCase();
                        const line = rawHeaders.split(/\r?\n/).find(item =>
                            item.slice(0, item.indexOf(':')).trim().toLowerCase() === wanted
                        );
                        return line ? line.slice(line.indexOf(':') + 1).trim() : null;
                    }
                };
            }

            sendWithPrivilegedRequest(url, data, appendXhrData, func, method, headers, abnormalFunc, showErrorLog) {
                const requestUrl = this.resolveRequestUrl(url);
                const requestHeaders = {};
                if (headers && typeof headers === 'object') {
                    Object.keys(headers).forEach(key => { requestHeaders[key] = headers[key]; });
                }
                if (translate.request.appendHeaders && typeof translate.request.appendHeaders === 'object') {
                    Object.keys(translate.request.appendHeaders).forEach(key => {
                        requestHeaders[key] = translate.request.appendHeaders[key];
                    });
                }
                // 网站不允许翻译时仍可翻译面板，避免向服务附加当前网页地址。
                if (!this.cm.isSiteAllowed()) {
                    for (const key of Object.keys(requestHeaders)) {
                        if (key.toLowerCase() === 'currentpage') delete requestHeaders[key];
                    }
                } else if (translate.service.name !== 'client.edge') {
                    requestHeaders.currentpage = String(window.location.href);
                }

                let params = '';
                if (typeof data === 'string') {
                    params = data;
                } else {
                    if (!data || typeof data !== 'object') data = {};
                    try { data.browserDefaultLanguage = translate.util.browserDefaultLanguage(); } catch (e) {}
                    if (translate.request.appendParams && typeof translate.request.appendParams === 'object') {
                        Object.keys(translate.request.appendParams).forEach(key => {
                            data[key] = translate.request.appendParams[key];
                        });
                    }
                    if (typeof translate.enterprise !== 'undefined' && typeof translate.enterprise.key === 'string' && translate.enterprise.key) {
                        data.key = translate.enterprise.key;
                    }
                    params = Object.keys(data).map(key => key + '=' + data[key]).join('&');
                }

                const finish = (response, transportError) => {
                    const xhr = this.createPrivilegedXhr(response, requestUrl, appendXhrData);
                    try {
                        if (translate.request && typeof translate.request.response === 'function') {
                            translate.request.response(xhr);
                        }
                    } catch (e) {
                        console.warn('translate.js 响应拦截器执行失败:', e);
                    }

                    if (!transportError && xhr.status === 200) {
                        let responseData = null;
                        if (xhr.responseText && xhr.responseText.indexOf('{') > -1 && xhr.responseText.indexOf('}') > -1) {
                            try { responseData = JSON.parse(xhr.responseText); } catch (e) {
                                console.warn('翻译接口返回的 JSON 无法解析:', e);
                            }
                        }
                        if (typeof func === 'function') {
                            if (responseData === null) func(xhr.responseText);
                            else func(responseData, xhr.data, xhr);
                        }
                        return;
                    }

                    if (showErrorLog) {
                        console.error('油猴跨域翻译请求失败:', {
                            status: xhr.status,
                            statusText: xhr.statusText,
                            requestUrl,
                            response: xhr.responseText
                        });
                    }
                    if (typeof abnormalFunc === 'function') abnormalFunc(xhr);
                };

                try {
                    return GM_xmlhttpRequest({
                        method: String(method || 'post').toUpperCase(),
                        url: requestUrl,
                        headers: requestHeaders,
                        data: params,
                        responseType: 'text',
                        onload: response => finish(response, false),
                        onerror: response => finish(response, true),
                        ontimeout: response => finish(response, true),
                        onabort: response => finish(response, true)
                    });
                } catch (e) {
                    console.error('无法启动油猴跨域翻译请求:', e);
                    finish({ status: 0, statusText: e.message || String(e), responseText: '' }, true);
                    return null;
                }
            }

            prepareRequestTransportBridge() {
                if (this.requestTransportBootstrapped || typeof translate === 'undefined' || !translate.request) return;
                if (typeof GM_xmlhttpRequest !== 'function' || typeof translate.request.send !== 'function') return;
                const originalSend = translate.request.send;
                const manager = this;
                translate.request.send = function(url, data, appendXhrData, func, method, isAsynchronize, headers, abnormalFunc, showErrorLog) {
                    const requestUrl = manager.resolveRequestUrl(url);
                    if (isAsynchronize === false || !manager.isCrossOriginRequest(requestUrl)) {
                        return originalSend.apply(translate.request, arguments);
                    }
                    return manager.sendWithPrivilegedRequest(
                        requestUrl,
                        data,
                        appendXhrData,
                        func,
                        method,
                        headers,
                        abnormalFunc,
                        showErrorLog
                    );
                };
                this.requestTransportBootstrapped = true;
                console.info('[智能翻译] 已启用油猴跨域请求兼容层，可绕过网站 CSP 限制');
            }

            applyServiceSettings() {
                if (typeof translate === 'undefined') return;
                const service = this.cm.getRealServiceName();
                translate.service.use(service);
                const request = translate.request;
                if (!request?.api) return;
                if (this.cm.isPrivateService()) {
                    const hosts = this.cm.get('customServiceUrls').split(',').map(u => u.trim()).filter(Boolean);
                    const changed = JSON.stringify(hosts) !== JSON.stringify(request.api.host);
                    if (changed && hosts.length && request.setHost) request.setHost(hosts);
                    else request.api.host = hosts;
                } else if ((service === 'translate.service' || service === 'client.edge') && publicHosts.length) {
                    request.api.host = [...publicHosts];
                }

                // 4.0.0 的测速队列会跨通道复用，旧的测速结果只能用于当前通道内的地址。
                const speed = request.speedDetectionControl;
                if (this.hostGuardInstalled || typeof speed?.getHost !== 'function') return;
                const getHost = speed.getHost.bind(speed);
                speed.getHost = () => {
                    const hosts = [].concat(request.api.host || []);
                    if (!hosts.length) throw new Error('请先保存私有翻译服务的接口地址');
                    try {
                        const preferred = getHost();
                        if (hosts.includes(preferred)) return preferred;
                    } catch { /* 切换服务时测速队列可能尚未就绪。 */ }
                    return hosts[0];
                };
                this.hostGuardInstalled = true;
            }

            detectPageSource() {
                // 4.0.0 默认会把隐藏的设置面板也计入语种统计。只抽取正文，限制大页面的扫描量。
                const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
                    acceptNode(node) {
                        if (node.nodeType === Node.TEXT_NODE) return NodeFilter.FILTER_ACCEPT;
                        if (node.matches('script,style,noscript,template,[hidden],#translate-panel,#translate-float-ball,#translate-toast-container,#translateTooltip')) {
                            return NodeFilter.FILTER_REJECT;
                        }
                        return NodeFilter.FILTER_SKIP;
                    }
                });
                let sample = '';
                for (let node; sample.length < 4096 && (node = walker.nextNode());) {
                    if (!node.nodeValue.trim() || translate.ignore?.isIgnore?.(node)) continue;
                    sample += node.nodeValue.slice(0, 4096 - sample.length) + ' ';
                }
                try {
                    const detected = sample && translate.language.recognition(sample)?.languageName;
                    if (languages.has(detected)) return detected;
                } catch (e) { console.warn('正文语种识别失败', e); }
                return 'english';
            }

            applyAllSettings() {
                if (typeof translate === 'undefined') return;
                const selected = this.cm.get('localLanguage') || 'auto';
                // 重译或切换目标语言时保留原文语种，避免把已经显示的译文当成原文。
                if (selected !== 'auto') this.pageSource = selected;
                else if (!this.pageTranslationActive || !this.pageSource) this.pageSource = this.detectPageSource();
                translate.language.setLocal(this.pageSource);
                this.applyServiceSettings();
                translate.selectLanguageTag.show = false;
                this.applyIgnoreSettings();
                this.applyCustomTerms();
                this.applyAttributeSettings();
                this.applyImageRules();
                this.applyAdvancedSettings();
                this.applyRequestParams();
            }

            applyIgnoreSettings() {
                if (typeof translate === 'undefined') return;
                try {
                    (this.cm.get('ignoredClasses') || '').split(',').map(c => c.trim()).filter(c => c)
                        .forEach(c => { try { translate.ignore.class.push(c); } catch (e) {} });
                } catch (e) {}
                try {
                    const ids = ['translate-panel', 'translate-float-ball', 'translate-toast-container', 'translateTooltip',
                        ...(this.cm.get('ignoredIds') || '').split(',').map(i => i.trim()).filter(Boolean)];
                    for (const id of ids) if (!translate.ignore.id.includes(id)) translate.ignore.id.push(id);
                } catch (e) {}
                try {
                    (this.cm.get('ignoredTags') || '').split(',').map(t => t.trim().toLowerCase()).filter(t => t)
                        .forEach(t => { try { translate.ignore.tag.push(t); } catch (e) {} });
                } catch (e) {}
                try {
                    (this.cm.get('ignoredTexts') || '').split('\n').map(t => t.trim()).filter(t => t)
                        .forEach(t => { try { translate.ignore.text.push(t); } catch (e) {} });
                } catch (e) {}
            }

            applyCustomTerms() {
                if (typeof translate === 'undefined') return;
                const terms = this.cm.get('customTerms');
                if (!terms) return;
                try { translate.nomenclature.append(translate.language.getLocal(), this.cm.get('targetLanguage'), terms); } catch (e) {}
            }

            applyAttributeSettings() {
                if (typeof translate === 'undefined') return;
                try {
                    const attrs = this.cm.get('translateAttributes');
                    if (attrs && attrs.length) translate.translateAttributes = attrs;
                } catch (e) {}
                try {
                    (this.cm.get('customTagAttributes') || '').split('\n').map(l => l.trim()).filter(l => l).forEach(line => {
                        const idx = line.indexOf('=');
                        if (idx > -1) {
                            const tag = line.slice(0, idx).trim().toLowerCase();
                            const list = line.slice(idx + 1).split(',').map(a => a.trim()).filter(a => a);
                            if (tag && list.length) translate.element.tagAttribute[tag] = list;
                        }
                    });
                } catch (e) {}
            }

            applyImageRules() {
                if (typeof translate === 'undefined') return;
                const map = {};
                (this.cm.get('imageRules') || '').split('\n').map(l => l.trim()).filter(l => l).forEach(line => {
                    const idx = line.indexOf('=');
                    if (idx > -1) {
                        const src = line.slice(0, idx).trim(), target = line.slice(idx + 1).trim();
                        if (src && target) map[src] = target;
                    }
                });
                if (Object.keys(map).length) { try { translate.images.add(map); } catch (e) {} }
            }

            applyAdvancedSettings() {
                if (typeof translate === 'undefined') return;
                try { if (this.cm.get('enableWholeAll')) translate.whole.enableAll(); } catch (e) {}
                try { translate.language.translateLocal = !!this.cm.get('translateLocal'); } catch (e) {}
                try {
                    const range = (this.cm.get('translateLanguagesRange') || '').split(',').map(r => r.trim()).filter(r => r);
                    if (range.length) translate.language.translateLanguagesRange = range;
                } catch (e) {}
                try { if (this.cm.get('enableProgressTip')) translate.progress.api.startUITip(); } catch (e) {}
                try { translate.waitingExecute.use = !!this.cm.get('waitingExecute'); } catch (e) {}
                try { if (this.cm.get('enableSSE') && translate.request.sse) translate.request.sse.start(); } catch (e) {}
                try {
                    if (this.cm.get('enableIframe')) {
                        const url = this.cm.get('iframeTranslateJsUrl');
                        if (url && translate.element.iframe && translate.element.iframe.use) translate.element.iframe.use(url);
                    }
                } catch (e) {}
            }

            applyRequestParams() {
                if (typeof translate === 'undefined') return;
                const parse = (raw) => {
                    const obj = {};
                    (raw || '').split('\n').map(l => l.trim()).filter(l => l).forEach(line => {
                        const idx = line.indexOf('=');
                        if (idx > -1) obj[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
                    });
                    return obj;
                };
                try {
                    const p = parse(this.cm.get('appendParams'));
                    if (Object.keys(p).length) translate.request.appendParams = p;
                    const h = parse(this.cm.get('appendHeaders'));
                    if (Object.keys(h).length) translate.request.appendHeaders = h;
                } catch (e) {}
            }

            init() {
                if (this.initialized || typeof translate === 'undefined') return;
                try {
                    this.prepareRequestTransportBridge();
                    this.prepareExecuteGuard();
                    this.applyAllSettings();
                    this.initialized = true;
                    console.log('翻译管理器初始化完成 (translate.js ' + (translate.version || '') + ')');
                } catch (e) { console.error('翻译初始化失败:', e); }
            }

            prepareExecuteGuard() {
                if (this.executeGuardBootstrapped || typeof translate === 'undefined' || typeof translate.execute !== 'function') return;
                const originalExecute = translate.execute;
                const manager = this;
                translate.execute = function(...args) {
                    if (!manager.executeGuardBypass && (!manager.pageTranslationActive || !manager.cm.isSiteAllowed())) return false;
                    return originalExecute.apply(translate, args);
                };
                this.executeGuardBootstrapped = true;
            }

            prepareRequestListenerGuard() {
                if (this.requestListenerBootstrapped || typeof translate === 'undefined' || !translate.request.listener) return;
                const requestListener = translate.request.listener;
                const originalTrigger = typeof requestListener.trigger === 'function' ? requestListener.trigger : () => true;
                const manager = this;
                requestListener.trigger = function(url) {
                    if (!manager.pageTranslationActive || !manager.cm.get('enableAjaxListener') || !manager.cm.isSiteAllowed()) return false;
                    return originalTrigger.call(requestListener, url);
                };
                this.requestListenerBootstrapped = true;
            }

            startListener() {
                if (typeof translate === 'undefined' || !this.cm.isSiteAllowed()) return false;
                try {
                    if (this.cm.get('enableListener') && !this.listenerStarted) {
                        translate.listener.start();
                        this.listenerStarted = true;
                    }
                    if (this.cm.get('enableAjaxListener') && translate.request.listener && !this.requestListenerStarted) {
                        this.prepareRequestListenerGuard();
                        translate.request.listener.delayExecuteTime = Math.max(200, Number(this.cm.get('ajaxDelayExecuteTime')) || 200);
                        translate.request.listener.minIntervalTime = Math.max(200, Number(this.cm.get('ajaxMinIntervalTime')) || 800);
                        if (!translate.request.listener.use) translate.request.listener.start();
                        this.requestListenerStarted = true;
                    }
                } catch (e) {
                    if (!(e.message && e.message.indexOf('已经启动') > -1)) console.warn('启动监听失败:', e);
                    return false;
                }
                return true;
            }

            getSitePolicy() {
                return this.cm.getSitePolicy(window.location.href);
            }

            canTranslateCurrentSite() {
                return this.getSitePolicy().allowed;
            }

            setPageActive(active) {
                clearTimeout(this.pageStartTimer);
                this.pageTranslationActive = active;
                this.onPageStateChange?.();
            }

            changeLanguage(targetLang) {
                if (!targetLang || !this.canTranslateCurrentSite()) return false;
                if (!this.initialized) this.init();
                if (typeof translate === 'undefined') return false;
                try {
                    if (this.currentLanguage === targetLang && this.isTranslating) return true;
                    this.currentLanguage = targetLang;
                    this.isTranslating = true;
                    this.applyAllSettings();
                    this.setPageActive(true);
                    this.startListener();
                    translate.changeLanguage(targetLang);
                    setTimeout(() => { this.isTranslating = false; }, 1000);
                    return true;
                } catch (e) {
                    console.error('切换语言失败:', e);
                    this.isTranslating = false;
                    this.setPageActive(false);
                    return false;
                }
            }

            restoreOriginal() {
                clearTimeout(this.pageStartTimer);
                if (typeof translate === 'undefined') return false;
                let restored = false;
                this.executeGuardBypass = true;
                try {
                    if (translate.reset) translate.reset();
                    else translate.changeLanguage(this.pageSource || translate.language.getLocal());
                    restored = true;
                } catch (e) {
                    console.error('还原原文失败:', e);
                } finally {
                    this.executeGuardBypass = false;
                }
                if (!restored) return false;
                this.isTranslating = false;
                this.currentLanguage = null;
                if (translate.request && translate.request.listener) {
                    // 4.0.0 没有公开 listener.stop()；清空队列，并由 execute/request 门禁阻止后续动态翻译。
                    translate.request.listener.executetime = 0;
                    translate.request.listener.lasttime = 0;
                }
                this.setPageActive(false);
                return true;
            }

            executeUrlLanguageControl() {
                if (this.urlControlExecuted || !this.cm.get('enableUrlLanguageControl') || !this.canTranslateCurrentSite()) return false;
                const paramName = String(this.cm.get('urlLanguageParam') || 'language').trim() || 'language';
                let target = '';
                try { target = new URL(window.location.href).searchParams.get(paramName) || ''; }
                catch (e) { return false; }
                if (!target.trim()) return false;
                if (typeof translate === 'undefined' || !translate.language || typeof translate.language.setUrlParamControl !== 'function' || typeof translate.execute !== 'function') {
                    console.warn('当前 translate.js 不支持 URL 语言控制');
                    return false;
                }
                try {
                    this.applyAllSettings();
                    translate.language.setUrlParamControl(paramName);
                    this.setPageActive(true);
                    this.currentLanguage = target.trim();
                    this.isTranslating = true;
                    this.startListener();
                    translate.execute();
                    this.urlControlExecuted = true;
                    setTimeout(() => { this.isTranslating = false; }, 1000);
                    return true;
                } catch (e) {
                    console.error('URL 语言控制执行失败:', e);
                    this.isTranslating = false;
                    this.setPageActive(false);
                    return false;
                }
            }

            togglePageTranslation() {
                if (this.pageTranslationActive) {
                    return this.restoreOriginal();
                }
                if (!this.canTranslateCurrentSite()) return false;
                if (!this.cm.get('enabled')) this.cm.set('enabled', true);
                return this.changeLanguage(this.cm.get('targetLanguage'));
            }

            toggle(enabled) {
                clearTimeout(this.pageStartTimer);
                if (enabled) {
                    if (!this.canTranslateCurrentSite()) return false;
                    if (!this.initialized) this.init();
                    if (this.executeUrlLanguageControl()) return true;
                    if (this.cm.get('autoTranslate')) {
                        this.pageStartTimer = setTimeout(() => this.changeLanguage(this.cm.get('targetLanguage')), 100);
                    }
                    return true;
                }
                return this.restoreOriginal();
            }

            execute() {
                return this.changeLanguage(this.cm.get('targetLanguage'));
            }

            /* ===== 划词翻译只提交文本请求，不修改整页语言或触发 execute ===== */

            canHandleSelection() {
                return this.selectionStarted && this.cm.get('enableSelectionTranslate') && this.cm.isSiteAllowed();
            }

            getSelectedText() {
                try {
                    const selection = window.getSelection();
                    return selection && !selection.isCollapsed ? selection.toString().trim() : '';
                } catch (e) {
                    return '';
                }
            }

            getSelectionPoint(event) {
                const touch = event && event.changedTouches && event.changedTouches[0]
                    ? event.changedTouches[0]
                    : (event && event.touches && event.touches[0] ? event.touches[0] : null);
                let x = touch ? touch.pageX : (event && Number.isFinite(event.pageX) ? event.pageX : NaN);
                let y = touch ? touch.pageY : (event && Number.isFinite(event.pageY) ? event.pageY : NaN);
                if (!Number.isFinite(x) || !Number.isFinite(y)) {
                    try {
                        const selection = window.getSelection();
                        if (selection && selection.rangeCount) {
                            const rect = selection.getRangeAt(0).getBoundingClientRect();
                            x = rect.left + window.pageXOffset;
                            y = rect.bottom + window.pageYOffset;
                        }
                    } catch (e) {}
                }
                return {
                    x: Number.isFinite(x) ? x : window.pageXOffset + 20,
                    y: Number.isFinite(y) ? y : window.pageYOffset + 20
                };
            }

            showSelectionTooltip(text, point, isError = false) {
                let tooltip = document.getElementById('translateTooltip');
                if (!tooltip) {
                    tooltip = document.createElement('span');
                    tooltip.id = 'translateTooltip';
                    tooltip.style.cssText = 'text-align:center;border-radius:9px;padding:8px 12px;position:absolute;z-index:2147483647;max-width:min(80vw,600px);white-space:pre-wrap;overflow-wrap:anywhere;';
                    paintTheme(tooltip, this.cm.config);
                    document.body.appendChild(tooltip);
                }
                tooltip.textContent = text;
                tooltip.classList.toggle('tt-error', isError);
                tooltip.style.display = '';
                const left = Math.min(point.x + 20, window.scrollX + window.innerWidth - tooltip.offsetWidth - 8);
                const top = point.y + 20 + tooltip.offsetHeight > window.scrollY + window.innerHeight
                    ? point.y - tooltip.offsetHeight - 12 : point.y + 20;
                tooltip.style.left = Math.max(window.scrollX, left) + 'px';
                tooltip.style.top = Math.max(window.scrollY, top) + 'px';
            }

            resolveSelectionSource(text) {
                const source = this.cm.get('selectionSource');
                if (source !== 'auto' && languages.has(source)) return source;
                try {
                    if (translate.language && typeof translate.language.recognition === 'function') {
                        const recognition = translate.language.recognition(text);
                        if (recognition && typeof recognition.languageName === 'string' && recognition.languageName.trim()) {
                            return recognition.languageName.trim();
                        }
                    }
                } catch (e) {}
                try {
                    const local = translate.language.getLocal();
                    if (local) return local;
                } catch (e) {}
                return this.pageSource || 'english';
            }

            requestSelectionTranslate(event) {
                if (!this.canHandleSelection()) return false;
                const text = this.getSelectedText();
                if (!text) {
                    this.cancelSelection();
                    return false;
                }

                const now = Date.now();
                if (text === this.lastSelectionText && now - this.lastSelectionAt < 700) return false;
                this.lastSelectionText = text;
                this.lastSelectionAt = now;

                const requestId = ++this.selectionRequestSequence;
                const from = this.resolveSelectionSource(text);
                const preferred = this.cm.get('selectionDefaultTo');
                const fallback = this.cm.get('selectionFallbackTo');
                const target = from === preferred && languages.has(fallback) ? fallback : preferred;
                const api = translate.request && translate.request.api && translate.request.api.translate;
                if (!target || typeof api !== 'string' || !api.trim() || !translate.request || typeof translate.request.post !== 'function') {
                    console.warn('划词翻译请求参数不完整，已阻止无效请求:', { target, api });
                    this.showSelectionTooltip('划词翻译暂时不可用', this.getSelectionPoint(event), true);
                    return false;
                }

                this.hideSelectionTooltip();
                const point = this.getSelectionPoint(event);
                const isCurrent = () => requestId === this.selectionRequestSequence && this.canHandleSelection();
                const fail = () => {
                    if (isCurrent()) this.showSelectionTooltip('划词翻译失败，请稍后重试', point, true);
                };
                // 直接使用 4.0.0 的请求通道，避免默认划词读取 translate.to，
                // 也避免 translateText 按目标语言和文本共享不同源语言的缓存。
                const data = {
                    from,
                    to: target,
                    text: encodeURIComponent(JSON.stringify([text]))
                };

                try {
                    translate.request.post(api, data, (responseData) => {
                        if (!isCurrent()) return;
                        if (!responseData || Number(responseData.result) !== 1 || !Array.isArray(responseData.text) || typeof responseData.text[0] !== 'string') {
                            fail();
                            return;
                        }
                        this.showSelectionTooltip(responseData.text[0], point);
                    }, fail);
                    return true;
                } catch (e) {
                    console.error('实验性划词翻译执行失败:', e);
                    fail();
                    return false;
                }
            }

            startSelectionTranslate() {
                if (typeof translate === 'undefined' || !this.cm.get('enableSelectionTranslate') || !this.cm.isSiteAllowed()) return false;
                if (!this.initialized) this.init();
                if (!this.initialized || typeof translate.request?.post !== 'function') return false;
                if (this.selectionStarted) return true;
                // 独立管理监听器。官方 start() 还会注册 click，可能立即隐藏同步返回的结果。
                const inAssistant = event => event.target.closest?.('#translate-panel,#translate-float-ball,#translate-toast-container,#translateTooltip');
                this.onSelectionStart = () => this.cancelSelection();
                this.onSelectionEnd = event => {
                    if (inAssistant(event) || !this.canHandleSelection()) return;
                    clearTimeout(this.selectionTouchTimer);
                    if (event.type === 'touchend') {
                        const point = this.getSelectionPoint(event);
                        this.selectionTouchTimer = setTimeout(() => {
                            this.requestSelectionTranslate({ pageX: point.x, pageY: point.y });
                        }, 120);
                    } else {
                        this.requestSelectionTranslate(event);
                    }
                };
                document.addEventListener('mousedown', this.onSelectionStart);
                document.addEventListener('touchstart', this.onSelectionStart, { passive: true });
                document.addEventListener('mouseup', this.onSelectionEnd);
                document.addEventListener('touchend', this.onSelectionEnd, { passive: true });
                this.selectionStarted = true;
                return true;
            }

            cancelSelection() {
                this.selectionRequestSequence++;
                this.lastSelectionText = '';
                clearTimeout(this.selectionTouchTimer);
                this.hideSelectionTooltip();
            }

            stopSelectionTranslate() {
                this.cancelSelection();
                if (!this.selectionStarted) return;
                document.removeEventListener('mousedown', this.onSelectionStart);
                document.removeEventListener('touchstart', this.onSelectionStart);
                document.removeEventListener('mouseup', this.onSelectionEnd);
                document.removeEventListener('touchend', this.onSelectionEnd);
                this.selectionStarted = false;
            }

            hideSelectionTooltip() {
                const tooltip = document.getElementById('translateTooltip');
                if (tooltip) tooltip.style.display = 'none';
            }
        }

        class ToastManager {
            constructor() {
                this.container = document.createElement('div');
                this.container.id = 'translate-toast-container';
                this.container.setAttribute('role', 'status');
                if (document.body) document.body.appendChild(this.container);
                else document.addEventListener('DOMContentLoaded', () => document.body.appendChild(this.container));
            }
            show(message, type = 'success', duration = 2000) {
                const toast = document.createElement('div');
                toast.className = 'tt-toast tt-' + type;
                toast.textContent = message;
                this.container.replaceChildren(toast);
                setTimeout(() => {
                    toast.classList.add('tt-out');
                    setTimeout(() => { try { this.container.removeChild(toast); } catch (e) {} }, 300);
                }, duration);
            }
        }

        // 官方语种表快照 https://translate.zvo.cn/support_language.html
        // 依次为 translate.js 标识、中文名称、支持该语种的通道或模型。
        function getSupportedLanguages() {
            return [
                ['acateco', '阿卡特克语', 'niutrans'],
                ['aceh', '亚齐语', 'niutrans'],
                ['achi', '阿奇语', 'niutrans'],
                ['acholi', '阿乔利语', 'niutrans'],
                ['achuar', '阿丘雅语', 'niutrans'],
                ['adhola', '阿多拉语', 'niutrans'],
                ['afrikaans', '南非荷兰语', 'public edge qwen niutrans'],
                ['afrikaans_xhosa', '南非科萨语', 'public niutrans'],
                ['agni_sanvi', '阿格尼桑维语', 'niutrans'],
                ['aguaruna', '阿瓜鲁纳语', 'niutrans'],
                ['akawaio', '阿卡瓦伊语', 'niutrans'],
                ['albanian', '阿尔巴尼亚语', 'public edge qwen niutrans'],
                ['ambai', '安拜语', 'niutrans'],
                ['amharic', '阿姆哈拉语', 'public edge niutrans'],
                ['amuzgo', '阿穆斯戈语', 'niutrans'],
                ['antipolo_ifugao', '安蒂波洛伊富高语', 'niutrans'],
                ['arabic', '阿拉伯语', 'public edge qwen hunyuan niutrans'],
                ['armenian', '亚美尼亚语', 'public edge qwen niutrans'],
                ['asheninka', '阿舍宁卡语', 'niutrans'],
                ['assamese', '阿萨姆语', 'public qwen'],
                ['asturian', '阿斯图里亚语', 'qwen'],
                ['ayangan_ifugao', '阿雅安伊富高语', 'niutrans'],
                ['aymara', '艾马拉语', 'public niutrans'],
                ['azerbaijani', '阿塞拜疆语', 'public edge qwen niutrans'],
                ['baka', '巴卡语', 'niutrans'],
                ['balinese', '巴厘岛语', 'qwen'],
                ['bambam', '邦邦语', 'niutrans'],
                ['bambara', '班巴拉语', 'public niutrans'],
                ['bancha', '班加语', 'qwen'],
                ['bandial', '班迪亚勒语', 'niutrans'],
                ['bantoanon', '班通安隆语', 'niutrans'],
                ['baole', '鲍勒语', 'niutrans'],
                ['barasana', '巴拉萨纳语', 'niutrans'],
                ['bari', '巴里语', 'niutrans'],
                ['bariai', '巴里亚语', 'niutrans'],
                ['bariba', '巴里巴语', 'niutrans'],
                ['basaa', '巴萨语', 'niutrans'],
                ['bashkir', '巴什基尔语', 'qwen niutrans'],
                ['basque', '巴斯克语', 'public qwen niutrans'],
                ['batak_karo', '巴塔克卡罗语', 'niutrans'],
                ['belarusian', '白俄罗斯语', 'public qwen niutrans'],
                ['belizean_creole', '伯利兹克里奥尔语', 'niutrans'],
                ['bemba', '别姆巴语', 'niutrans'],
                ['bengali', '孟加拉语', 'public edge qwen hunyuan niutrans'],
                ['berber', '柏柏尔语', 'niutrans'],
                ['bhojpuri', '博杰普尔语', 'public qwen'],
                ['biak', '比亚克语', 'niutrans'],
                ['bislama', '比斯拉马语', 'niutrans'],
                ['bokobaru', '博科巴鲁语', 'niutrans'],
                ['bokonqi', '波孔奇语', 'niutrans'],
                ['bola', '波拉语', 'niutrans'],
                ['bosnian', '波斯尼亚语', 'public edge qwen niutrans'],
                ['breton', '布列塔尼语', 'niutrans'],
                ['bualkhaw_chin', '布阿尔考钦语', 'niutrans'],
                ['bulgarian', '保加利亚语', 'public edge qwen niutrans'],
                ['bulu', '布卢语', 'niutrans'],
                ['burmese', '缅甸语', 'public edge qwen hunyuan niutrans'],
                ['busa', '布萨语', 'niutrans'],
                ['cabecar', '卡韦卡尔语', 'niutrans'],
                ['cakchiquel', '卡克奇克尔语', 'niutrans'],
                ['cameroonian_pidgin', '喀麦隆皮钦语', 'niutrans'],
                ['campa', '坎帕语', 'niutrans'],
                ['camsa', '科奇语', 'niutrans'],
                ['cantonese', '粤语', 'hunyuan niutrans'],
                ['cape_verdean_creole', '佛得角克里奥尔语', 'niutrans'],
                ['catalan', '加泰罗尼亚语', 'public edge qwen niutrans'],
                ['cebuano', '宿务语', 'public qwen niutrans'],
                ['central_bikol', '中比科尔语', 'niutrans'],
                ['central_dusun', '中部杜顺语', 'niutrans'],
                ['central_ifugao', '中部伊富高语', 'niutrans'],
                ['chakma', '查克玛语', 'niutrans'],
                ['chamorro', '查莫罗语', 'niutrans'],
                ['chechen', '车臣语', 'niutrans'],
                ['cherokee', '切诺基语', 'niutrans'],
                ['chhattisgarh', '恰蒂斯加尔语', 'qwen'],
                ['chinantec', '奇南特克语', 'niutrans'],
                ['chinese_simplified', '简体中文', 'public edge qwen hunyuan niutrans'],
                ['chinese_traditional', '繁体中文', 'public edge qwen hunyuan niutrans'],
                ['chiru', '茨鲁语', 'niutrans'],
                ['chokwe', '乔奎语', 'niutrans'],
                ['chopi', '乔皮语', 'niutrans'],
                ['chuukese', '丘克语', 'niutrans'],
                ['chuvash', '楚瓦什语', 'niutrans'],
                ['congo_swahili', '刚果斯瓦希里语', 'niutrans'],
                ['cook_islands_maori', '库克群岛毛利语', 'niutrans'],
                ['coptic', '科普特语', 'niutrans'],
                ['corsican', '科西嘉语', 'public niutrans'],
                ['creole', '克里奥尔语', 'public'],
                ['crimean_tatar', '克里米亚鞑靼语', 'niutrans'],
                ['croatian', '克罗地亚语', 'public edge qwen niutrans'],
                ['cusco_quechua', '库斯科克丘亚语', 'niutrans'],
                ['czech', '捷克语', 'public edge qwen hunyuan niutrans'],
                ['dadibi', '达迪比语', 'niutrans'],
                ['dangme', '丹美语', 'niutrans'],
                ['danish', '丹麦语', 'public edge qwen niutrans'],
                ['dari', '达里语', 'qwen'],
                ['deutsch', '德语', 'public edge qwen hunyuan niutrans'],
                ['dhivehi', '迪维希语', 'public niutrans'],
                ['dinka', '丁卡语', 'niutrans'],
                ['ditammari', '迪塔马利语', 'niutrans'],
                ['dogrid', '多格来语', 'public'],
                ['drehu', '德鲁语', 'niutrans'],
                ['duala', '杜阿拉语', 'niutrans'],
                ['dutch', '荷兰语', 'public edge qwen hunyuan niutrans'],
                ['dyula', '迪尤拉语', 'niutrans'],
                ['dzongkha', '宗喀语', 'niutrans'],
                ['eastern_cagayan_agta', '东部卡加延-阿格塔语', 'niutrans'],
                ['edo', '埃多语', 'niutrans'],
                ['efik', '埃菲克语', 'niutrans'],
                ['egyptian_arabic', '埃及语', 'qwen'],
                ['english', '英语', 'public edge qwen hunyuan niutrans'],
                ['enxet', '恩舍特语', 'niutrans'],
                ['esan', '埃桑语', 'niutrans'],
                ['esperanto', '世界语', 'public niutrans'],
                ['estonian', '爱沙尼亚语', 'public edge qwen niutrans'],
                ['ewe', '埃维语', 'public niutrans'],
                ['falam_chin', '法兰钦语', 'niutrans'],
                ['faroese', '法罗语', 'qwen niutrans'],
                ['fijian', '斐济语', 'niutrans'],
                ['filipino', '菲律宾语', 'public edge hunyuan niutrans'],
                ['finnish', '芬兰语', 'public edge qwen niutrans'],
                ['frafra', '法拉法拉语', 'niutrans'],
                ['french', '法语', 'public edge qwen hunyuan niutrans'],
                ['frisian', '弗里西语', 'public niutrans'],
                ['friulian', '弗留利语', 'qwen'],
                ['ga', '加语', 'niutrans'],
                ['galela', '加莱拉语', 'niutrans'],
                ['galician', '加利西亚语', 'public qwen niutrans'],
                ['garifuna', '加利富纳语', 'niutrans'],
                ['gbaya', '格巴亚语', 'niutrans'],
                ['georgian', '格鲁吉亚语', 'public qwen niutrans'],
                ['goffa', '果发语', 'niutrans'],
                ['gongen', '贡根语', 'public'],
                ['greek', '希腊语', 'public edge qwen niutrans'],
                ['guajara', '瓜哈哈拉语', 'niutrans'],
                ['guarani', '瓜拉尼语', 'public'],
                ['guimi', '圭米语', 'niutrans'],
                ['gujarati', '古吉拉特语', 'public edge qwen hunyuan niutrans'],
                ['gun', '龚语', 'niutrans'],
                ['haitian_creole', '海地克里奥尔语', 'public edge qwen niutrans'],
                ['hakha_chin', '哈卡钦语', 'niutrans'],
                ['halbi', '亥比语', 'niutrans'],
                ['hausa', '豪萨语', 'public niutrans'],
                ['hawaiian', '夏威夷语', 'public niutrans'],
                ['hawaiian_creole_english', '夏威夷克里奥尔英语', 'niutrans'],
                ['hebrew', '希伯来语', 'public edge qwen hunyuan niutrans'],
                ['herero', '赫雷罗语', 'niutrans'],
                ['hiligaynon', '希利盖农语', 'niutrans'],
                ['hill_mari', '山地马里语', 'niutrans'],
                ['hindi', '印地语', 'public edge qwen hunyuan niutrans'],
                ['hiri_motu', '希里莫图语', 'niutrans'],
                ['hmong', '苗语', 'public niutrans'],
                ['huautla_mazatec', '瓦乌特拉马萨特克语', 'niutrans'],
                ['huli', '胡里语', 'niutrans'],
                ['hungarian', '匈牙利语', 'public edge qwen niutrans'],
                ['iban', '伊班语', 'niutrans'],
                ['ibanag', '伊巴纳格语', 'niutrans'],
                ['icelandic', '冰岛语', 'public edge qwen niutrans'],
                ['igbo', '伊博语', 'public niutrans'],
                ['ika', '伊卡语', 'niutrans'],
                ['ilocano', '伊洛卡诺语', 'public qwen niutrans'],
                ['indonesian', '印尼语', 'public edge qwen hunyuan niutrans'],
                ['inuktitut', '因纽特语', 'edge'],
                ['irish', '爱尔兰语', 'public edge qwen niutrans'],
                ['isoko', '伊索科语', 'niutrans'],
                ['italian', '意大利语', 'public edge qwen hunyuan niutrans'],
                ['izi', '伊兹语', 'niutrans'],
                ['jakalteko', '雅加达语', 'niutrans'],
                ['japanese', '日语', 'public edge qwen hunyuan niutrans'],
                ['javanese', '印尼爪哇语', 'public qwen niutrans'],
                ['jingpho', '景颇语', 'niutrans'],
                ['kabiye', '卡比耶语', 'niutrans'],
                ['kabyle', '卡拜尔语', 'niutrans'],
                ['kakwa', '卡库瓦语', 'niutrans'],
                ['kalmyk_oirat', '卡尔梅克卫拉特语', 'niutrans'],
                ['kamba', '卡姆巴语', 'niutrans'],
                ['kannada', '卡纳达语', 'public edge qwen niutrans'],
                ['kanuri', '卡布维尔迪亚努语', 'qwen'],
                ['kaonde', '卡昂多语', 'niutrans'],
                ['kapingamarangi', '卡平阿马朗伊语', 'niutrans'],
                ['kaqchikel', '喀克其奎语', 'niutrans'],
                ['kasem', '格森语', 'niutrans'],
                ['kaulong', '卡乌龙语', 'niutrans'],
                ['kazakh', '哈萨克语', 'public qwen hunyuan niutrans'],
                ['kazakh_cyrillic', '哈萨克语(西里尔)', 'niutrans'],
                ['keliko', '克利科语', 'niutrans'],
                ['khmer', '高棉语', 'public edge qwen hunyuan niutrans'],
                ['kiche', '基切语', 'niutrans'],
                ['kikongo', '刚果语', 'niutrans'],
                ['kikuyu', '基库尤语', 'niutrans'],
                ['kimbundu', '金邦杜语', 'niutrans'],
                ['kinyarwanda', '卢旺达语', 'public niutrans'],
                ['kiribati', '基里巴斯语', 'niutrans'],
                ['kirundi', '隆迪语', 'niutrans'],
                ['kisiha', '斯哈语', 'niutrans'],
                ['korean', '韩语', 'public edge qwen hunyuan niutrans'],
                ['kuanua', '库阿努阿语', 'niutrans'],
                ['kulung', '库隆语', 'niutrans'],
                ['kurdish', '库尔德语（库尔曼吉语）', 'public edge'],
                ['kurdish_kurmanji', '库尔德语(库尔曼奇语)', 'niutrans'],
                ['kurdish_sorani', '库尔德语（索拉尼）', 'public niutrans'],
                ['kyrgyz', '吉尔吉斯语', 'public niutrans'],
                ['lacid', '勒期语', 'niutrans'],
                ['lao', '老挝语', 'public edge qwen niutrans'],
                ['latin', '拉丁语', 'public niutrans'],
                ['latvian', '拉脱维亚语', 'public edge qwen niutrans'],
                ['levantine', '黎凡特语', 'qwen'],
                ['ligurian', '利古里亚语', 'qwen'],
                ['limburgish', '林堡语', 'qwen'],
                ['lingala', '林加拉语', 'public niutrans'],
                ['lingao', '临高语', 'niutrans'],
                ['lithuanian', '立陶宛语', 'public edge qwen niutrans'],
                ['lombard', '伦巴第语', 'qwen'],
                ['lomwe', '隆韦语', 'niutrans'],
                ['lozi', '罗子语', 'niutrans'],
                ['luba_kasai', '卢巴开赛语', 'niutrans'],
                ['luba_katanga', '卢巴-加丹加语', 'niutrans'],
                ['luganda', '卢干达语', 'public niutrans'],
                ['lukpa', '卢克帕语', 'niutrans'],
                ['lun_bawang', '弄巴湾语', 'niutrans'],
                ['lunda', '隆打语', 'niutrans'],
                ['luvale', '卢瓦来语', 'niutrans'],
                ['luxembourgish', '卢森堡语', 'public qwen niutrans'],
                ['maale', '马勒语', 'niutrans'],
                ['macedonian', '马其顿语', 'public qwen niutrans'],
                ['madurese', '马都拉语', 'niutrans'],
                ['maithili', '迈蒂利语', 'public qwen'],
                ['malagasy', '马尔加什语', 'public edge qwen niutrans'],
                ['malay', '马来语', 'public edge qwen hunyuan niutrans'],
                ['malayalam', '马拉雅拉姆语', 'public edge qwen niutrans'],
                ['maltese', '马耳他语', 'public edge qwen niutrans'],
                ['mam', '马姆语', 'niutrans'],
                ['manx', '马恩岛语', 'niutrans'],
                ['maori', '毛利语', 'public edge niutrans'],
                ['mapuche', '马普切语', 'niutrans'],
                ['maranao', '马拉瑙语', 'niutrans'],
                ['marathi', '马拉地语', 'public edge qwen hunyuan niutrans'],
                ['mari', '马里语', 'niutrans'],
                ['marshallese', '马绍尔语', 'niutrans'],
                ['mauritian_creole', '毛里求斯克里奥尔语', 'niutrans'],
                ['meitei', '梅泰语（曼尼普尔语）', 'public niutrans'],
                ['mepeti', '塞佩蒂语', 'public'],
                ['mesopotamian', '美索不达米亚语', 'qwen'],
                ['minangkabau', '米南加保语', 'qwen'],
                ['mizo', '米佐语', 'public niutrans'],
                ['mongolian', '蒙古语', 'public hunyuan niutrans'],
                ['mongolian_cyrillic', '蒙古语(西里尔)', 'niutrans'],
                ['montenegrin', '黑山语', 'niutrans'],
                ['moroccan', '摩洛哥语', 'qwen'],
                ['mossi', '莫西语', 'niutrans'],
                ['motu', '摩图语', 'niutrans'],
                ['muthuvan', '穆图凡语', 'niutrans'],
                ['nahuatl', '纳瓦特尔语', 'niutrans'],
                ['najdi_arabic', '内志语', 'qwen'],
                ['nateni', '纳特尼语', 'niutrans'],
                ['navajo', '纳瓦霍语', 'niutrans'],
                ['ndau', '恩道语', 'niutrans'],
                ['ndonga', '恩敦加语', 'niutrans'],
                ['ndyuka', '恩都卡语', 'niutrans'],
                ['nepali', '尼泊尔语', 'public edge qwen niutrans'],
                ['ngaju', '恩加朱语', 'niutrans'],
                ['nias', '尼亚斯语', 'niutrans'],
                ['nigerian_fulfulde', '尼日利亚富拉语', 'niutrans'],
                ['nigerian_pidgin', '尼日利亚皮钦语', 'niutrans'],
                ['niuean', '纽埃语', 'niutrans'],
                ['nkore', '恩科里语', 'niutrans'],
                ['northern_grebo', '北部格雷博语', 'niutrans'],
                ['northern_mam', '北部马姆语', 'niutrans'],
                ['norwegian', '挪威语', 'public edge qwen niutrans'],
                ['numanggang', '努曼干语', 'niutrans'],
                ['nyakyusa', '尼亚库萨语', 'niutrans'],
                ['nyaneka', '尼亚内卡语', 'niutrans'],
                ['nyanja', '齐切瓦语', 'public niutrans'],
                ['nyemba', '涅姆巴语', 'niutrans'],
                ['nynorsk', '挪威尼诺斯克语', 'qwen'],
                ['nyungwe', '尼荣圭语', 'niutrans'],
                ['nzema', '恩泽马语', 'niutrans'],
                ['occitan', '奥克语', 'qwen'],
                ['ojibwa', '奥吉布瓦语', 'niutrans'],
                ['oriya', '奥利亚语', 'public edge qwen niutrans'],
                ['oroko', '奥罗科语', 'niutrans'],
                ['oromo', '奥罗莫语', 'public niutrans'],
                ['ossetic', '奥赛梯语', 'niutrans'],
                ['paite', '派特语', 'niutrans'],
                ['pangasinan', '邦阿西楠语', 'qwen niutrans'],
                ['papiamento', '帕皮阿门托语', 'qwen niutrans'],
                ['paraguayan_guaraní', '巴拉圭瓜拉尼语', 'niutrans'],
                ['pashto', '普什图语', 'public edge niutrans'],
                ['pele_ata', '佩勒-阿塔语', 'niutrans'],
                ['persian', '波斯语', 'public edge qwen hunyuan niutrans'],
                ['pijin', '皮京语', 'niutrans'],
                ['pohnpeian', '波纳佩语', 'niutrans'],
                ['polish', '波兰语', 'public edge qwen hunyuan niutrans'],
                ['portuguese', '葡萄牙语', 'public edge qwen hunyuan niutrans'],
                ['potawatomi', '波塔瓦托米语', 'niutrans'],
                ['punjabi', '旁遮普语', 'public edge qwen niutrans'],
                ['qeqchi', '凯克其语', 'niutrans'],
                ['quechua', '克丘亚语', 'public'],
                ['queretaro_otomi', '克雷塔罗奥托米语', 'niutrans'],
                ['quichua', '盖丘亚语', 'niutrans'],
                ['romani', '罗姆语', 'niutrans'],
                ['romanian', '罗马尼亚语', 'public edge qwen niutrans'],
                ['roviana', '罗维那语', 'niutrans'],
                ['russian', '俄语', 'public edge qwen hunyuan niutrans'],
                ['ruund', '卢乌德语', 'niutrans'],
                ['sabaot', '萨鲍特语', 'niutrans'],
                ['samberigi', '桑贝里吉语', 'niutrans'],
                ['samoan', '萨摩亚语', 'public edge niutrans'],
                ['san_mateo_del_mar_huave', '圣马特奥德马尔-瓦维语', 'niutrans'],
                ['san_salvador_kongo', '圣萨尔瓦多刚果语', 'niutrans'],
                ['sangir', '桑格语', 'niutrans'],
                ['sango', '桑戈语', 'niutrans'],
                ['sanskrit', '梵语', 'public'],
                ['saramaccan', '萨拉马坎语', 'niutrans'],
                ['sardinian', '撒丁岛语', 'qwen'],
                ['scottish_gaelic', '苏格兰盖尔语', 'public niutrans'],
                ['sena', '塞纳语', 'niutrans'],
                ['serbian', '塞尔维亚语', 'public qwen niutrans'],
                ['sesotho', '塞索托语', 'public niutrans'],
                ['seychelles_creole', '塞舌尔克里奥尔语', 'niutrans'],
                ['shipibo', '西皮沃语', 'niutrans'],
                ['shona', '修纳语', 'public niutrans'],
                ['shuar', '舒阿尔语', 'niutrans'],
                ['sicilian', '西西里语', 'qwen'],
                ['sidamo', '锡达莫语', 'niutrans'],
                ['silesian', '西里西亚语', 'qwen'],
                ['sindhi', '信德语', 'public qwen niutrans'],
                ['singapore', '僧伽罗语', 'public qwen niutrans'],
                ['siroi', '西罗伊语', 'niutrans'],
                ['slovak', '斯洛伐克语', 'public edge qwen niutrans'],
                ['slovene', '斯洛文尼亚语', 'public edge qwen niutrans'],
                ['somali', '索马里语', 'public niutrans'],
                ['songe', '松格语', 'niutrans'],
                ['south_african_zulu', '南非祖鲁语', 'public niutrans'],
                ['south_azerbaijani', '南阿塞拜疆语', 'niutrans'],
                ['south_bolivian_quechua', '南玻利维亚克丘亚语', 'niutrans'],
                ['spanish', '西班牙语', 'public edge qwen hunyuan niutrans'],
                ['suau', '苏奥语', 'niutrans'],
                ['sundanese', '印尼巽他语', 'public qwen niutrans'],
                ['swahili', '斯瓦希里语', 'public edge qwen niutrans'],
                ['swedish', '瑞典语', 'public edge qwen niutrans'],
                ['syriac', '叙利亚语', 'niutrans'],
                ['tachelhit', '希尔哈语', 'niutrans'],
                ['tagalog', '他加禄语', 'qwen niutrans'],
                ['tahitian', '塔希提语', 'niutrans'],
                ['tajik', '塔吉克语', 'public qwen niutrans'],
                ['tamajaq', '图阿雷格语', 'niutrans'],
                ['tamil', '泰米尔语', 'public edge qwen hunyuan niutrans'],
                ['tampulma', '坦普尔马语', 'niutrans'],
                ['tatar', '鞑靼语', 'public qwen niutrans'],
                ['tedim_chin', '特丁钦语', 'niutrans'],
                ['telugu', '泰卢固语', 'public edge qwen hunyuan niutrans'],
                ['tennet', '腾内特语', 'niutrans'],
                ['teso', '特索语', 'niutrans'],
                ['tetela', '特特拉语', 'niutrans'],
                ['tetum', '德顿语', 'niutrans'],
                ['tetun_dili', '帝力德顿语', 'niutrans'],
                ['thai', '泰语', 'public edge qwen hunyuan niutrans'],
                ['tibetan', '藏语', 'hunyuan niutrans'],
                ['tigre', '提格雷语', 'niutrans'],
                ['tigri', '蒂格尼亚语', 'public'],
                ['timugon_murut', '蒂穆贡-穆鲁特语', 'niutrans'],
                ['tiv', '蒂夫语', 'niutrans'],
                ['tojolabal', '托霍拉瓦尔语', 'niutrans'],
                ['tok_pisin', '巴布亚皮钦语', 'qwen niutrans'],
                ['tongan', '汤加语', 'edge niutrans'],
                ['tooro', '土柔语', 'niutrans'],
                ['tosk', '托斯克语', 'qwen'],
                ['tswa', '茨瓦语', 'niutrans'],
                ['tswana', '茨瓦纳语', 'niutrans'],
                ['tuma_irumu', '图马伊鲁穆语', 'niutrans'],
                ['tumbuka', '通布卡语', 'niutrans'],
                ['tungag', '通加格语', 'niutrans'],
                ['tunisian', '突尼斯语', 'qwen'],
                ['tunisian_arabic', '塔伊兹-阿德尼语', 'qwen'],
                ['turkish', '土耳其语', 'public edge qwen hunyuan niutrans'],
                ['turkmen', '土库曼语', 'public niutrans'],
                ['tuvaluan', '图瓦卢语', 'niutrans'],
                ['tuvan', '图瓦语', 'niutrans'],
                ['twi', '契维语', 'public niutrans'],
                ['tzeltal', '泽塔尔语', 'niutrans'],
                ['tzotzil', '索西语', 'niutrans'],
                ['udmurt', '乌德穆尔特语', 'niutrans'],
                ['ukrainian', '乌克兰语', 'public edge qwen hunyuan niutrans'],
                ['uma', '乌玛语', 'niutrans'],
                ['umbundu', '姆班杜语', 'niutrans'],
                ['urdu', '乌尔都语', 'public edge qwen hunyuan niutrans'],
                ['urhobo', '乌尔霍博语', 'niutrans'],
                ['uspanteco', '乌斯潘坦语', 'niutrans'],
                ['uyghur', '维吾尔语', 'public hunyuan niutrans'],
                ['uzbek', '乌兹别克语', 'public qwen niutrans'],
                ['venda', '文达语', 'niutrans'],
                ['venetian', '威尼斯语', 'qwen'],
                ['vietnamese', '越南语', 'public edge qwen hunyuan niutrans'],
                ['vunjo', '文约语', 'niutrans'],
                ['wa', '佤语', 'niutrans'],
                ['wali', '瓦利语', 'niutrans'],
                ['wallisian', '瓦利斯语', 'niutrans'],
                ['walloon', '瓦雷语', 'qwen'],
                ['waray', '瓦瑞语', 'niutrans'],
                ['waris', '瓦里斯语', 'niutrans'],
                ['waskia', '瓦吉语', 'niutrans'],
                ['wayuu', '瓦尤语', 'niutrans'],
                ['welsh', '威尔士语', 'public edge qwen niutrans'],
                ['western_bolivian_guarani', '西部玻利维亚瓜拉尼语', 'niutrans'],
                ['western_bukidnon_manobo', '西布基农马诺布语', 'niutrans'],
                ['western_kayah', '西部克耶语', 'niutrans'],
                ['western_lawa', '西部拉威语', 'niutrans'],
                ['wolaytta', '瓦拉莫语', 'niutrans'],
                ['wolof', '沃洛夫语', 'niutrans'],
                ['xitsonga', '聪加语', 'niutrans'],
                ['yabem', '雅比姆语', 'niutrans'],
                ['yapese', '雅浦语', 'niutrans'],
                ['yiddish', '意第绪语', 'public qwen niutrans'],
                ['yipma', '伊普马语', 'niutrans'],
                ['yom', '约姆语', 'niutrans'],
                ['yongbei_zhuang', '邕北壮语', 'niutrans'],
                ['yongkom', '永贡语', 'niutrans'],
                ['yoruba', '约鲁巴语', 'public niutrans'],
                ['yucatec_maya', '尤卡坦玛雅语', 'niutrans'],
                ['zande', '赞德语', 'niutrans'],
                ['zarma', '哲尔马语', 'niutrans'],
                ['zimane', '齐马内语', 'niutrans'],
                ['zongjia', '宗加语', 'public'],
                ['zotung_chin', '佐通钦语', 'niutrans']
            ].map(([value, name, channels]) => ({ value, name, channels: channels.split(' ') }));
        }

        // 只登记脚本生成的界面文案，不扫描网站或用户填写的表单，也不借用整页翻译的目标语言。
        class PanelTranslator {
            constructor(panel, manager) {
                this.panel = panel;
                this.tm = manager;
                this.cm = manager.cm;
                this.status = panel.querySelector('#tp-panel-status');
                this.labels = new Map();
                this.options = new Map();
                this.capture(panel, this.labels);
            }

            capture(root, entries = this.options) {
                const add = node => {
                    if (/[\u3400-\u9fff]/.test(node.nodeValue)) entries.set(node, node.nodeValue);
                };
                const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
                for (let node; (node = walker.nextNode());) {
                    if (!node.parentElement.closest('textarea,code,script,style,#tp-shortcut-value')) add(node);
                }
                for (const el of root.querySelectorAll('[aria-label],[title],[placeholder],optgroup')) {
                    for (const attr of el.attributes) {
                        if (['aria-label', 'title', 'placeholder', 'label'].includes(attr.name)) add(attr);
                    }
                }
            }

            // 动态控件同时保留原文和译文，避免把旧译文当作下一次翻译的输入。
            setLabel(el, source) {
                this.labels.delete(el.firstChild);
                const translated = this.session?.words.get(source);
                el.textContent = translated || source;
                if (!source || (el.id === 'tp-shortcut-value' && source !== '已关闭') || !/[\u3400-\u9fff]/.test(source)) return;
                this.labels.set(el.firstChild, source);
                if (this.session && !translated && !this.queued) {
                    this.queued = true;
                    queueMicrotask(() => {
                        this.queued = false;
                        if (this.panel.classList.contains('show') && !this.session?.failed) this.refresh();
                    });
                }
            }

            target() {
                if (!this.cm.get('enablePanelTranslate')) return 'chinese_simplified';
                const selected = this.cm.get('panelLanguage');
                if (selected !== 'auto') return selected;
                const locale = navigator.language || '';
                const base = locale.split('-')[0];
                const codes = translate.util?.browserLanguage || {};
                const detected = /^zh-(hant|tw|hk|mo)/i.test(locale) ? 'chinese_traditional'
                    : codes[locale] || codes[base] || translate.service?.edge?.language?.json?.find?.(l => l.serviceId === base)?.id;
                const id = languageAliases.get(detected) || detected;
                return serviceLanguages(this.cm.get('translateService'), this.cm.get('privateLanguageProfile'))
                    .some(item => item.value === id) ? id : 'chinese_simplified';
            }

            message(value = '') {
                this.status.textContent = value;
                this.status.hidden = !value;
            }

            render() {
                this.panel.classList.toggle('tt-localized', !!this.session);
                for (const entries of [this.labels, this.options]) {
                    for (const [node, source] of entries) {
                        const value = this.session?.words.get(source.trim());
                        const text = value ? source.replace(source.trim(), () => value) : source;
                        if (node.nodeValue !== text) node.nodeValue = text;
                    }
                }
            }

            refresh() {
                const to = this.target();
                if (to === 'chinese_simplified') {
                    if (this.session) {
                        this.session = null;
                        this.render();
                    }
                    this.message();
                    return;
                }

                const cm = this.cm;
                const privateService = cm.isPrivateService();
                const key = JSON.stringify([cm.get('translateService'), to, privateService && cm.get('customServiceUrls')]);
                if (this.session?.key !== key) {
                    const words = new Map();
                    // 只保留最近一次公共通道的面板词典，私有服务地址和结果仅在本页使用。
                    if (!privateService && cm.get('enableCache')) {
                        try {
                            const saved = GM_getValue('translatePanelDictionary', null);
                            if (saved?.key === key) {
                                for (const [source, value] of saved.words) {
                                    if (typeof value === 'string' && value.trim()) words.set(source, value);
                                }
                            }
                        } catch (e) {}
                    }
                    this.session = { key, words, to };
                }
                const session = this.session;
                this.render();
                if (session.busy) return;
                const missing = new Set(['立即翻译', '恢复原文', '已关闭']);
                for (const entries of [this.labels, this.options]) {
                    for (const source of entries.values()) missing.add(source.trim());
                }
                const texts = [...missing].filter(t => !session.words.has(t));
                if (!texts.length) {
                    if (session.dirty && cm.get('enableCache') && !privateService) {
                        try { GM_setValue('translatePanelDictionary', { key, words: [...session.words] }); } catch (e) {}
                    }
                    session.dirty = false;
                    this.message();
                    return;
                }
                if (privateService && !cm.get('customServiceUrls').trim()) {
                    this.message('请先保存私有服务地址 / Save the private service URL first');
                    return;
                }
                session.failed = false;
                session.busy = true;
                this.message('正在翻译面板… / Translating…');
                const fail = () => {
                    if (session !== this.session) return;
                    session.busy = false;
                    session.failed = true;
                    this.message('面板翻译失败，重新打开面板可重试 / Reopen to retry');
                };
                try {
                    // 单独打开面板时不初始化整页翻译，不扫描网页或启用 iframe 等功能。
                    if (!this.tm.initialized && !session.prepared) {
                        this.tm.prepareRequestTransportBridge();
                        this.tm.applyServiceSettings();
                        this.tm.applyRequestParams();
                        session.prepared = true;
                    }
                    this.requestBatch(session, texts.slice(0, 48), fail);
                } catch (e) { fail(); }
            }

            requestBatch(session, texts, fail) {
                const data = { from: 'chinese_simplified', to: session.to, text: encodeURIComponent(JSON.stringify(texts)) };
                let finished = false;
                const finish = result => {
                    if (finished || session !== this.session) return;
                    finished = true;
                    clearTimeout(timer);
                    const values = result?.text;
                    if (Number(result?.result) !== 1 || !Array.isArray(values) || values.length !== texts.length ||
                        !values.every(value => typeof value === 'string' && value.trim())) return fail();
                    texts.forEach((source, i) => session.words.set(source, values[i]));
                    session.busy = false;
                    session.dirty = true;
                    this.refresh();
                };
                const timer = setTimeout(() => finish(null), 30000);
                try {
                    translate.request.post(translate.request.api.translate, data, finish, () => finish(null));
                } catch (e) { finish(null); }
            }
        }

        class UIManager {
            constructor(configManager, translateManager) {
                this.cm = configManager;
                this.tm = translateManager;
                this.floatBall = document.getElementById('translate-float-ball');
                this.panel = null;
                this.isDragging = false;
                this.dragOffset = { x: 0, y: 0 };
                this.touchStartPos = { x: 0, y: 0 };
                this.clickCount = 0;
                this.clickTimer = null;
                this.init();
            }

            init() {
                this.setupFloatBall();
                this.createPanel();
                this.toast = new ToastManager();
                this.bindAppearance();
                this.bindEvents();
                this.tm.onPageStateChange = () => this.updateUI();
                this.updateUI();
                if (this.cm.get('enabled')) this.tm.pageStartTimer = setTimeout(() => this.tm.toggle(true), 1000);
                if (this.cm.get('enableSelectionTranslate')) this.tm.startSelectionTranslate();
            }

            setupFloatBall() {
                if (!this.floatBall) return;
                const size = this.cm.get('floatBallSize');
                this.floatBall.style.setProperty('width', `${size}px`);
                this.floatBall.style.setProperty('height', `${size}px`);
                this.floatBall.style.setProperty('opacity', String(this.cm.get('floatBallOpacity')));
                this.ensureInViewport();
            }

            refreshLanguageOptions() {
                const service = this.cm.get('translateService');
                const choices = serviceLanguages(service, this.cm.get('privateLanguageProfile'));
                this.panelTranslator.options.clear();
                for (const [field, id] of languageFields) {
                    const select = this.panel.querySelector('#' + id);
                    const selected = this.cm.get(field);
                    select.options.length = 0;
                    if (this.cm.defaultConfig[field] === 'auto') select.add(new Option(field === 'panelLanguage' ? '跟随浏览器 / Auto' : '自动识别', 'auto'));
                    if (field === 'selectionFallbackTo') select.add(new Option('不切换', ''));
                    const frequent = document.createElement('optgroup');
                    const remaining = document.createElement('optgroup');
                    frequent.label = '常用语言';
                    remaining.label = '其他语言';
                    for (const item of choices) {
                        let suffix = '';
                        if (service === 'giteeAI') {
                            if (!item.channels.includes('qwen')) suffix = ' · 混元 MT';
                            else if (!item.channels.includes('hunyuan')) suffix = ' · Qwen3';
                        }
                        const group = commonLanguages.includes(item.value) ? frequent : remaining;
                        group.appendChild(new Option(item.name + suffix, item.value));
                    }
                    select.append(frequent, remaining);
                    select.value = selected;
                    this.panelTranslator.capture(select);
                }
                this.panelTranslator.setLabel(this.panel.querySelector('#tp-service-label'), '翻译服务 · ' + choices.length + ' 种候选语言');
                this.updateLanguageHint();
            }

            updateLanguageHint() {
                const service = this.cm.get('translateService');
                const fallback = [...languageFields.keys()].some(field => {
                    const saved = this.cm.config[field];
                    return saved !== this.cm.get(field) && languageAliases.get(saved) !== this.cm.get(field);
                });
                const hint = this.panel.querySelector('#tp-service-note');
                const notes = {
                    giteeAI: '标注模型名的语种仅适用于对应模型，请核对服务端设置。',
                    siliconflow: '按 Qwen3 列出语种，实际支持范围取决于服务端模型。',
                    'translate.service.private': '语言列表仅筛选选项，实际支持范围取决于私有服务。'
                };
                this.panelTranslator.setLabel(hint, [notes[service], fallback && '部分语言在此通道不可用，已暂用默认值。'].filter(Boolean).join(' '));
                hint.hidden = !hint.textContent;
            }

            appearanceControls() {
                const modes = [
                    ['auto', '自动', 'M3 4h18v13H3zM12 17v4M8 21h8'],
                    ['light', '浅色', 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5'],
                    ['dark', '深色', 'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z']
                ];
                return `
                    <div class="translate-control-group">
                        <div class="translate-control-label">显示模式</div>
                        <div class="tt-choice tt-mode" role="radiogroup" aria-label="显示模式">
                            ${modes.map(([id, label, path]) => `
                                <label><input id="tp-mode-${id}" type="radio" name="tta-mode" value="${id}">
                                    <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>${label}</span>
                                </label>`).join('')}
                        </div>
                        <div class="translate-description" id="tp-mode-hint" aria-live="polite"></div>
                    </div>
                    <div class="translate-control-group">
                        <div class="translate-control-label">主题配色</div>
                        <div class="tt-choice tt-themes" role="radiogroup" aria-label="主题配色">
                            ${Object.entries(themes).map(([id, theme]) => `
                                <label><input id="tp-theme-${id}" type="radio" name="tta-theme" value="${id}">
                                    <span><i class="tt-sample" aria-hidden="true"></i>${theme.name}</span>
                                </label>`).join('')}
                        </div>
                    </div>
                    <details id="tp-custom" name="tta-settings">
                        <summary>自定义配色<span id="tp-custom-status"></span></summary>
                        <div class="tt-fold">
                            <div class="translate-control-group">
                                <label class="translate-control-label">启用自定义配色</label>
                                <label class="translate-switch"><input type="checkbox" id="tp-custom-enabled"><span class="translate-switch-slider"></span></label>
                            </div>
                            <div class="tt-custom-note" id="tp-custom-note"></div>
                            <div id="tp-editors">
                                ${Object.entries(colorTargets).map(([key, label]) => this.colorEditor(key, label)).join('')}
                                <button type="button" class="translate-button" id="tp-reset-colors"></button>
                            </div>
                        </div>
                    </details>`;
            }

            colorEditor(key, label) {
                const swatch = (part, name) => `
                    <div class="tt-color">
                        <input type="color" id="tp-${key}-${part}" aria-label="${label}${name}">
                        <input type="text" id="tp-${key}-${part}-hex" aria-label="${label}${name}色值" maxlength="7" spellcheck="false">
                    </div>`;
                return `
                    <div class="tt-editor" data-target="${key}">
                        <div class="tt-edit-head">
                            <label for="tp-${key}-fill">${label}</label>
                            <select id="tp-${key}-fill" class="translate-select">
                                <option value="preset">沿用主题</option>
                                <option value="solid">纯色</option>
                                ${key === 'accent' ? '' : '<option value="gradient">渐变</option>'}
                            </select>
                        </div>
                        <div class="tt-colors">
                            ${swatch('start', '主色')}
                            ${key === 'accent' ? '' : swatch('end', '结束色')}
                        </div>
                        <div class="tt-color-error" role="alert" hidden>请输入六位十六进制色值，例如 #48658B</div>
                        ${key === 'accent' ? '' : `<label class="tt-angle">
                            <span>角度</span><input type="range" id="tp-${key}-angle" min="0" max="360" step="1" aria-label="${label}渐变角度"><output></output>
                        </label>`}
                    </div>`;
            }

            createPanel() {
                const c = this.cm.config;
                const mobile = isMobile();
                const h = escapeHtml;
                const shortcutControls = mobile ? '' : `
                    <div class="translate-control-group">
                        <label class="translate-control-label">启用翻译快捷键<div class="translate-description">仅 PC 生效；按一次翻译，再按一次恢复原文。输入框中不会触发。</div></label>
                        <label class="translate-switch"><input type="checkbox" id="tp-shortcut-enable" ${c.enableKeyboardShortcut ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                    </div>
                    <div class="translate-control-group">
                        <label class="translate-control-label">自定义快捷键<div class="translate-description">点击输入框后直接按下组合键，必须包含 Ctrl、Alt、Shift 或 Meta。</div></label>
                        <input type="text" class="translate-input" id="tp-shortcut" value="${h(c.keyboardShortcut)}" placeholder="Shift+T" readonly>
                    </div>`;
                const services = [
                    { value: 'client.edge', name: 'Microsoft Edge' },
                    { value: 'giteeAI', name: 'Gitee AI' },
                    { value: 'siliconflow', name: 'SiliconFlow' },
                    { value: 'translate.service.public', name: 'translate.service · 公共服务' },
                    { value: 'translate.service.private', name: 'translate.service · 私有部署' }
                ];

                const panel = document.createElement('div');
                panel.id = 'translate-panel';
                panel.setAttribute('role', 'dialog');
                panel.setAttribute('aria-labelledby', 'tp-title');
                const tabs = [['main', '翻译'], ['sites', '黑白名单'], ['appearance', '外观'], ['advanced', '高级']];
                panel.innerHTML = `
                    <div class="translate-panel-header">
                        <div class="translate-panel-title" id="tp-title">${translateMark}智能翻译助手</div>
                        <button id="tp-language-link" aria-label="面板语言 / Language" title="面板语言 / Language">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 3c5 4 5 14 0 18-5-4-5-14 0-18ZM3 12h18"/></svg>
                        </button>
                        <button id="tp-close" aria-label="关闭面板" title="关闭 (Esc)">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>
                        </button>
                    </div>
                    <div class="tt-actions">
                        <button class="translate-button" id="tp-now">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4v16l13-8z"/></svg><span>立即翻译</span>
                        </button>
                    </div>
                    <div role="tablist" aria-label="翻译设置">
                        ${tabs.map(([key, label], i) => `<button role="tab" id="tp-tab-${key}" aria-controls="tp-view-${key}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">${label}</button>`).join('')}
                    </div>
                    <div class="translate-panel-body">
                        <div role="tabpanel" id="tp-view-main" aria-labelledby="tp-tab-main">
                            <div class="tt-pair">
                                <div class="translate-control-group">
                                    <label class="translate-control-label" for="tp-local">源语言</label>
                                    <select class="translate-select" id="tp-local"></select>
                                </div>
                                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17m-6-6 6 6-6 6"/></svg>
                                <div class="translate-control-group">
                                    <label class="translate-control-label" for="tp-target">目标语言</label>
                                    <select class="translate-select" id="tp-target"></select>
                                </div>
                            </div>
                            <div class="translate-control-group">
                                <label class="translate-control-label" id="tp-service-label">翻译服务</label>
                                <select class="translate-select" id="tp-service">
                                    ${services.map(s => `<option value="${s.value}" ${c.translateService === s.value ? 'selected' : ''}>${s.name}</option>`).join('')}
                                </select>
                                <div class="translate-description" id="tp-service-note" hidden></div>
                            </div>
                            <div class="translate-control-group ${c.translateService === 'translate.service.private' ? '' : 'tt-hidden'}" id="tp-customsvc-group">
                                <div class="translate-control-group">
                                    <label class="translate-control-label" for="tp-private-languages">私有服务语言列表</label>
                                    <select class="translate-select" id="tp-private-languages">
                                        <option value="all">全部候选语种</option>
                                        <option value="public">开源公共通道</option>
                                        <option value="qwen">Qwen3</option>
                                        <option value="hunyuan">混元 MT</option>
                                        <option value="niutrans">小牛翻译</option>
                                    </select>
                                </div>
                                <label class="translate-control-label" for="tp-customsvc">自定义翻译接口地址（私有部署）
                                    <div class="translate-description">填写你私有部署的 translate.service 接口，多个用英文逗号分隔。部署文档：<a href="${PRIVATE_DEPLOY_DOC}" target="_blank" rel="noopener">一键部署 translate.service</a>，接口设置文档：<a href="${PRIVATE_HOST_DOC}" target="_blank" rel="noopener">指定翻译服务接口</a></div>
                                </label>
                                <input type="text" class="translate-input" id="tp-customsvc" placeholder="例如: http://121.121.121.121/,https://api2.xxx.com/" value="${h(c.customServiceUrls)}">
                                <button class="translate-button" id="tp-save-customsvc">保存接口地址</button>
                            </div>
                            <div class="translate-control-group">
                                <label class="translate-control-label">启用整页翻译</label>
                                <label class="translate-switch"><input type="checkbox" id="tp-enable" ${c.enabled ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                            </div>
                            <div class="translate-control-group">
                                <label class="translate-control-label">打开网页时自动翻译</label>
                                <label class="translate-switch"><input type="checkbox" id="tp-auto" ${c.autoTranslate ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                            </div>
                            <div class="translate-control-group">
                                <label class="translate-control-label">双击切换翻译<div class="translate-description">单击悬浮球打开设置，双击翻译或恢复原文</div></label>
                                <label class="translate-switch"><input type="checkbox" id="tp-dblclick" ${c.doubleClickToggle ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                            </div>
                            ${shortcutControls ? `<details name="tta-settings" id="tp-shortcuts">
                                <summary>键盘快捷键<span id="tp-shortcut-value">${c.enableKeyboardShortcut ? h(c.keyboardShortcut) : '已关闭'}</span></summary>
                                <div class="tt-fold">${shortcutControls}</div>
                            </details>` : ''}
                            <div class="translate-control-group">
                                <label class="translate-control-label">划词翻译<div class="translate-description">${mobile ? '长按选中文字后翻译' : '选中文字后翻译'}，可与整页翻译同时使用</div></label>
                                <label class="translate-switch"><input type="checkbox" id="tp-selection" ${c.enableSelectionTranslate ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                            </div>
                            <div class="tt-subbox" id="tp-selection-options" ${c.enableSelectionTranslate ? '' : 'hidden'}>
                                <div class="translate-control-group">
                                    <label class="translate-control-label" for="tp-sel-source">划词源语言</label>
                                    <select class="translate-select" id="tp-sel-source"></select>
                                </div>
                                <div class="translate-control-group">
                                    <label class="translate-control-label" for="tp-sel-target">划词目标语言</label>
                                    <select class="translate-select" id="tp-sel-target"></select>
                                </div>
                                <div class="translate-control-group" style="margin-bottom:0">
                                    <label class="translate-control-label" for="tp-sel-fallback">同语种时改译为<div class="translate-description">例如划词译为中文时，可将已是中文的选区改译为英语</div></label>
                                    <select class="translate-select" id="tp-sel-fallback"></select>
                                </div>
                            </div>
                            <div id="tp-panel-settings">
                                <div class="translate-control-group" id="tp-panel-language-row">
                                    <label class="translate-control-label">面板翻译 <span lang="en">/ Language</span><div class="translate-description">仅翻译设置面板，不受黑白名单限制</div></label>
                                    <label class="translate-switch"><input type="checkbox" id="tp-panel-translate" ${c.enablePanelTranslate ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                                </div>
                                <div class="translate-control-group" id="tp-panel-options" ${c.enablePanelTranslate ? '' : 'hidden'}>
                                    <label class="translate-control-label">面板语言</label>
                                    <select class="translate-select" id="tp-panel-language"></select>
                                    <div class="translate-description" id="tp-panel-status" role="status" hidden></div>
                                </div>
                            </div>
                            <button class="tt-site" id="tp-site-link" type="button" aria-controls="tp-view-sites">
                                配置黑白名单
                                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
                            </button>
                        </div>
                        <div role="tabpanel" id="tp-view-sites" aria-labelledby="tp-tab-sites" hidden>
                            <div class="translate-control-group">
                                <label class="translate-control-label">黑白名单<div class="translate-description">黑名单内的网站不翻译。切换到白名单后，只翻译名单内的网站。</div></label>
                                <select class="translate-select" id="tp-site-mode">
                                    <option value="blacklist" ${c.siteListMode !== 'whitelist' ? 'selected' : ''}>黑名单</option>
                                    <option value="whitelist" ${c.siteListMode === 'whitelist' ? 'selected' : ''}>白名单</option>
                                </select>
                            </div>
                            <div class="translate-control-group">
                                <label class="translate-control-label">网站规则<div class="translate-description">每行一条或用英文逗号分隔。默认模糊匹配，支持 exact:、fuzzy: 和 regex:。</div></label>
                                <textarea class="translate-textarea" id="tp-site-rules" style="min-height:130px" placeholder="# 禁止翻译整个网站&#10;b.com&#10;exact:a.com/page1&#10;regex:c\\.com/[0-9]+\\.html&#10;fuzzy:d.com/?notranslate=true">${h(c.siteListRules)}</textarea>
                                <button class="translate-button" id="tp-save-sites">保存网站规则</button>
                            </div>
                            <details name="tta-settings">
                                <summary>忽略元素和文字</summary>
                                <div class="tt-fold">
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">忽略的 Class<div class="translate-description">这些 class 及其子元素不翻译，逗号分隔</div></label>
                                        <input type="text" class="translate-input" id="tp-igclass" placeholder="例如: class1,class2" value="${h(c.ignoredClasses)}">
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">忽略的 ID<div class="translate-description">这些 id 及其子元素不翻译，逗号分隔</div></label>
                                        <input type="text" class="translate-input" id="tp-igid" placeholder="例如: id1,id2" value="${h(c.ignoredIds)}">
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">忽略的标签 Tag<div class="translate-description">这些标签不翻译，逗号分隔，如 span,code,pre</div></label>
                                        <input type="text" class="translate-input" id="tp-igtag" placeholder="例如: span,code,pre" value="${h(c.ignoredTags)}">
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">忽略的文字<div class="translate-description">完全匹配的文字不翻译，每行一个</div></label>
                                        <textarea class="translate-textarea" id="tp-igtext" placeholder="每行一个，如:&#10;OpenAI&#10;GitHub">${h(c.ignoredTexts)}</textarea>
                                    </div>
                                    <button class="translate-button" id="tp-save-ignore">保存忽略规则</button>
                                </div>
                            </details>
                            <details name="tta-settings">
                                <summary>自定义术语</summary>
                                <div class="tt-fold">
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">术语对照<div class="translate-description">每行一个，格式: 原文=翻译</div></label>
                                        <textarea class="translate-textarea" id="tp-terms" placeholder="网市场云建站系统=wangmarket CMS&#10;国际化=i18n">${h(c.customTerms)}</textarea>
                                        <button class="translate-button" id="tp-save-terms">保存术语设置</button>
                                    </div>
                                </div>
                            </details>
                        </div>
                        <div role="tabpanel" id="tp-view-appearance" aria-labelledby="tp-tab-appearance" hidden>
                            ${this.appearanceControls()}
                            <div class="translate-control-group">
                                <label class="translate-control-label">显示悬浮球</label>
                                <label class="translate-switch"><input type="checkbox" id="tp-showball" ${c.showFloatBall ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                            </div>
                            <div class="translate-control-group">
                                <label class="translate-control-label">允许悬浮球超出边缘</label>
                                <label class="translate-switch"><input type="checkbox" id="tp-half" ${c.allowHalfBall ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                            </div>
                            <details name="tta-settings">
                                <summary>大小、透明度和位置</summary>
                                <div class="tt-fold">
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">悬浮球大小</label>
                                        <div class="translate-slider-container"><input type="range" class="translate-slider" id="tp-ballsize" min="30" max="80" value="${c.floatBallSize}"><span class="translate-slider-value">${c.floatBallSize}px</span></div>
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">悬浮球透明度</label>
                                        <div class="translate-slider-container"><input type="range" class="translate-slider" id="tp-ballopacity" min="30" max="100" value="${c.floatBallOpacity * 100}"><span class="translate-slider-value">${Math.round(c.floatBallOpacity * 100)}%</span></div>
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">控制面板大小</label>
                                        <div class="translate-slider-container"><input type="range" class="translate-slider" id="tp-panelsize" min="50" max="120" value="${c.panelSize * 100}"><span class="translate-slider-value">${Math.round(c.panelSize * 100)}%</span></div>
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">控制面板透明度</label>
                                        <div class="translate-slider-container"><input type="range" class="translate-slider" id="tp-panelopacity" min="50" max="100" value="${c.panelOpacity * 100}"><span class="translate-slider-value">${Math.round(c.panelOpacity * 100)}%</span></div>
                                    </div>
                                    <div class="translate-button-group">
                                        <button class="translate-button" id="tp-resetball">重置悬浮球位置</button>
                                        <button class="translate-button" id="tp-resetpanel">重置面板位置</button>
                                    </div>
                                </div>
                            </details>
                        </div>
                        <div role="tabpanel" id="tp-view-advanced" aria-labelledby="tp-tab-advanced" hidden>
                            <details name="tta-settings">
                                <summary>翻译缓存</summary>
                                <div class="tt-fold">
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">缓存翻译结果<div class="translate-description">关闭后暂停读取和写入本站翻译缓存</div></label>
                                        <label class="translate-switch"><input type="checkbox" id="tp-cache" ${c.enableCache ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label" for="tp-cache-limit">最大保存翻译缓存条数<div class="translate-description">每个网站默认 10000 条。达到上限后，下次写入会清空本站翻译缓存。空间不足时清空并重试一次。</div></label>
                                        <input type="number" class="translate-input" id="tp-cache-limit" min="1" step="1" value="${c.maxCacheEntries}">
                                    </div>
                                        <button class="translate-button" id="tp-clearcache">清除翻译缓存</button>
                                </div>
                            </details>
                            <details name="tta-settings">
                                <summary>翻译范围和显示</summary>
                                <div class="tt-fold">
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">整段翻译<div class="translate-description">对整页采用整体翻译（连贯性更好，流量更大）</div></label>
                                        <label class="translate-switch"><input type="checkbox" id="tp-whole" ${c.enableWholeAll ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">强制翻译本地语种<div class="translate-description">源语言与目标语言相同时，仍翻译页面中的其他语言</div></label>
                                        <label class="translate-switch"><input type="checkbox" id="tp-translocal" ${c.translateLocal ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">只翻译指定语种<div class="translate-description">只翻译以下语种的文字，逗号分隔，留空则不限制</div></label>
                                        <input type="text" class="translate-input" id="tp-langrange" placeholder="例如: chinese_simplified,english" value="${h(c.translateLanguagesRange)}">
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">翻译前隐藏原文<div class="translate-description">避免先显示原文再变译文的闪烁（刷新页面后生效）</div></label>
                                        <label class="translate-switch"><input type="checkbox" id="tp-hidetext" ${c.hideTextBeforeTranslate ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">翻译遮罩层提示<div class="translate-description">翻译进行中显示遮罩提示</div></label>
                                        <label class="translate-switch"><input type="checkbox" id="tp-progress" ${c.enableProgressTip ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                                    </div>
                                    <button class="translate-button" data-save-advanced>保存设置</button>
                                </div>
                            </details>
                            <details name="tta-settings">
                                <summary>动态内容和请求频率</summary>
                                <div class="tt-fold">
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">动态内容监听<div class="translate-description">自动翻译动态渲染的内容（Vue/React 等）</div></label>
                                        <label class="translate-switch"><input type="checkbox" id="tp-listener" ${c.enableListener ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">Ajax 请求触发翻译<div class="translate-description">监听网页 Ajax 请求并自动翻译新内容</div></label>
                                        <label class="translate-switch"><input type="checkbox" id="tp-ajax" ${c.enableAjaxListener ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                                    </div>
                                    <div class="tt-subbox">
                                        <div class="translate-control-group">
                                            <label class="translate-control-label">Ajax 后延迟翻译（毫秒）<div class="translate-description">官方默认 200，最小 200</div></label>
                                            <input type="number" class="translate-input" id="tp-ajax-delay" min="200" step="50" value="${c.ajaxDelayExecuteTime}">
                                        </div>
                                        <div class="translate-control-group" style="margin-bottom:0">
                                            <label class="translate-control-label">Ajax 最小触发间隔（毫秒）<div class="translate-description">官方默认 800，避免频繁重复扫描</div></label>
                                            <input type="number" class="translate-input" id="tp-ajax-interval" min="200" step="100" value="${c.ajaxMinIntervalTime}">
                                        </div>
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">翻译排队执行<div class="translate-description">大量翻译任务时排队执行，避免拥塞</div></label>
                                        <label class="translate-switch"><input type="checkbox" id="tp-waiting" ${c.waitingExecute ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                                    </div>
                                    <button class="translate-button" data-save-advanced>保存设置</button>
                                </div>
                            </details>
                            <details name="tta-settings">
                                <summary>图片、内嵌页面和标签属性</summary>
                                <div class="tt-fold">
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">图片翻译规则<div class="translate-description">每行 原图src=译图url，可用 {language} 变量</div></label>
                                        <textarea class="translate-textarea" id="tp-images" placeholder="/uploads/a.jpg=https://x.com/a_{language}.jpg">${h(c.imageRules)}</textarea>
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">翻译 iframe 中的页面<div class="translate-description">自动向 iframe 注入 translate.js 并翻译</div></label>
                                        <label class="translate-switch"><input type="checkbox" id="tp-iframe" ${c.enableIframe ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">iframe 注入的 translate.js 地址</label>
                                        <input type="text" class="translate-input" id="tp-iframeurl" value="${h(c.iframeTranslateJsUrl)}">
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">自定义标签属性翻译<div class="translate-description">每行 tag=属性1,属性2，如 input=value,data-value</div></label>
                                        <textarea class="translate-textarea" id="tp-tagattr" placeholder="input=value,data-value&#10;img=data-value">${h(c.customTagAttributes)}</textarea>
                                    </div>
                                    <button class="translate-button" id="tp-save-media">保存设置</button>
                                </div>
                            </details>
                            <details name="tta-settings">
                                <summary>网址语言参数</summary>
                                <div class="tt-fold">
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">URL 语言控制<div class="translate-description">允许通过 URL 参数指定整页目标语言，例如 <code>?${h(c.urlLanguageParam || 'language')}=chinese_simplified</code>。<a href="http://translate.zvo.cn/support_language.html" target="_blank" rel="noopener noreferrer">查看支持的语种</a></div></label>
                                        <label class="translate-switch"><input type="checkbox" id="tp-urlcontrol" ${c.enableUrlLanguageControl ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">URL 语言参数名</label>
                                        <input type="text" class="translate-input" id="tp-urlparam" placeholder="language" value="${h(c.urlLanguageParam)}">
                                    </div>
                                    <button class="translate-button" data-save-advanced>保存设置</button>
                                </div>
                            </details>
                            <details name="tta-settings">
                                <summary>接口参数和流式翻译</summary>
                                <div class="tt-fold">
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">SSE 流式翻译<div class="translate-description">对翻译接口启用 SSE 流式能力（需服务端支持）</div></label>
                                        <label class="translate-switch"><input type="checkbox" id="tp-sse" ${c.enableSSE ? 'checked' : ''}><span class="translate-switch-slider"></span></label>
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">请求附加参数<div class="translate-description">所有翻译请求附加的参数，每行 key=value</div></label>
                                        <textarea class="translate-textarea" id="tp-params" placeholder="key1=value1">${h(c.appendParams)}</textarea>
                                    </div>
                                    <div class="translate-control-group">
                                        <label class="translate-control-label">请求附加 Header<div class="translate-description">所有翻译请求附加的请求头，每行 key=value</div></label>
                                        <textarea class="translate-textarea" id="tp-headers" placeholder="Authorization=Bearer xxxx">${h(c.appendHeaders)}</textarea>
                                    </div>
                                    <button class="translate-button" id="tp-save-advanced">保存设置</button>
                                </div>
                            </details>
                            <details name="tta-settings">
                                <summary>导入、导出和重置</summary>
                                <div class="tt-fold">
                                    <div class="translate-info">配置使用 JSON 格式。导出文件包含自定义请求头，请妥善保管。</div>
                                    <div class="translate-button-group">
                                        <button class="translate-button" id="tp-export-config">导出配置</button>
                                        <button class="translate-button" id="tp-import-config">导入配置</button>
                                        <input type="file" id="tp-import-file" accept=".json,application/json" class="tt-hidden">
                                    </div>
                                    <div class="translate-button-group">
                                        <button class="translate-button" id="tp-resetall">重置所有设置</button>
                                    </div>
                                </div>
                            </details>
                            <div class="tt-version">智能翻译助手 ${h(c.version)} · translate.js 4.0.0</div>
                        </div>
                    </div>`;
                for (const group of panel.querySelectorAll('.translate-control-group')) {
                    const label = group.querySelector(':scope > .translate-control-label');
                    const control = group.querySelector(':scope > :is(input,select,textarea), :scope > .translate-switch input, :scope > .translate-slider-container input');
                    if (control && label) label.htmlFor = control.id;
                    if (control?.type === 'checkbox') {
                        group.classList.add('tt-row');
                        control.setAttribute('role', 'switch');
                    }
                }
                this.panel = panel;
                this.panelTranslator = new PanelTranslator(panel, this.tm);
                document.body.appendChild(panel);
                panel.querySelector('#tp-private-languages').value = c.privateLanguageProfile;
                this.refreshLanguageOptions();
                const shortcut = panel.querySelector('#tp-shortcut-value');
                if (shortcut && !c.enableKeyboardShortcut) this.panelTranslator.setLabel(shortcut, '已关闭');
                this.updatePanelSize();
                this.panel.style.setProperty('opacity', String(c.panelOpacity));
                if (c.panelPosition) {
                    this.panel.style.setProperty('left', `${c.panelPosition.x}px`);
                    this.panel.style.setProperty('top', `${c.panelPosition.y}px`);
                }
            }

            paintAppearance() {
                const cfg = this.cm.config;
                const colors = appearance(cfg);
                for (const element of [this.panel, this.floatBall, this.toast.container, document.getElementById('translateTooltip')]) {
                    if (element) paintTheme(element, cfg, colors);
                }
            }

            refreshAppearance() {
                const cfg = this.cm.config;
                const mode = activeMode(cfg);
                const label = mode === 'dark' ? '深色' : '浅色';
                const base = themes[cfg.theme][mode];
                const view = this.panel.querySelector('#tp-view-appearance');
                view.querySelector('#tp-mode-' + cfg.colorMode).checked = true;
                view.querySelector('#tp-theme-' + cfg.theme).checked = true;
                this.panelTranslator.setLabel(view.querySelector('#tp-mode-hint'), cfg.colorMode === 'auto'
                    ? '跟随系统，当前为' + label : '固定使用' + label + '模式');
                for (const [key, theme] of Object.entries(themes)) {
                    const preview = view.querySelector('#tp-theme-' + key).nextElementSibling;
                    preview.style.setProperty('--sample-soft', theme[mode].soft);
                    preview.style.setProperty('--sample-accent', theme[mode].accent);
                }
                view.querySelector('#tp-custom-enabled').checked = cfg.customColorsEnabled;
                this.panelTranslator.setLabel(view.querySelector('#tp-custom-status'), cfg.customColorsEnabled ? '已启用' : '');
                this.panelTranslator.setLabel(view.querySelector('#tp-custom-note'), cfg.customColorsEnabled
                    ? '正在编辑' + label + '配色。浅色和深色分别保存，面板底色会根据文字对比度微调。'
                    : '可单独调整悬浮球、面板背景和强调色。关闭后保留自定义值。');
                view.querySelector('#tp-editors').hidden = !cfg.customColorsEnabled;
                this.panelTranslator.setLabel(view.querySelector('#tp-reset-colors'), '重置' + label + '自定义配色');
                for (const editor of view.querySelectorAll('.tt-editor')) {
                    const key = editor.dataset.target;
                    const saved = cfg.customColors[mode][key];
                    const start = saved?.start || (key === 'panel' ? base.paper : base[key]);
                    const end = saved?.end || (key === 'panel' ? base.soft : mix(start, base.paper, 0.4));
                    const fill = saved?.fill || 'preset';
                    editor.querySelector('select').value = fill;
                    editor.querySelector('.tt-colors').hidden = fill === 'preset';
                    editor.querySelector('.tt-color-error').hidden = true;
                    for (const input of editor.querySelectorAll('input[type=color]')) {
                        const second = input.id.endsWith('-end');
                        input.parentElement.hidden = second && fill !== 'gradient';
                        input.value = second ? end : start;
                        input.nextElementSibling.value = input.value;
                        input.nextElementSibling.removeAttribute('aria-invalid');
                    }
                    const range = editor.querySelector('input[type=range]');
                    if (range) {
                        range.parentElement.hidden = fill !== 'gradient';
                        range.value = saved?.angle ?? 135;
                        range.nextElementSibling.value = range.value + '°';
                    }
                }
                this.paintAppearance();
            }

            bindAppearance() {
                const view = this.panel.querySelector('#tp-view-appearance');
                const cfg = this.cm.config;
                const refresh = () => this.refreshAppearance();
                const applyColor = (input, commit) => {
                    const editor = input.closest('.tt-editor');
                    const key = editor.dataset.target;
                    const mode = activeMode(cfg);
                    const fill = editor.querySelector('select').value;
                    if (input.type === 'text') {
                        const value = input.value.startsWith('#') ? input.value : '#' + input.value;
                        const valid = isHexColor(value);
                        input.setAttribute('aria-invalid', String(!valid));
                        editor.querySelector('.tt-color-error').hidden = valid;
                        if (!valid) return;
                        input.previousElementSibling.value = value;
                        if (commit) input.value = value;
                    } else if (input.type === 'color') {
                        input.nextElementSibling.value = input.value;
                        input.nextElementSibling.removeAttribute('aria-invalid');
                        editor.querySelector('.tt-color-error').hidden = true;
                    }
                    const start = editor.querySelector('#tp-' + key + '-start').value;
                    const end = editor.querySelector('#tp-' + key + '-end')?.value || start;
                    const range = editor.querySelector('input[type=range]');
                    const angle = range ? range.valueAsNumber : 135;
                    if (range) range.nextElementSibling.value = angle + '°';
                    const colors = cfg.customColors[mode];
                    if (fill === 'preset') delete colors[key];
                    else colors[key] = { fill, start, end, angle };
                    if (commit) this.cm.set('customColors', cfg.customColors);
                    if (input.tagName === 'SELECT') refresh();
                    else this.paintAppearance();
                };
                view.addEventListener('input', event => {
                    if (event.target.matches('.tt-editor input')) applyColor(event.target, false);
                });
                view.addEventListener('change', event => {
                    const input = event.target;
                    if (input.closest('.tt-editor')) return applyColor(input, true);
                    if (input.name === 'tta-mode') this.cm.set('colorMode', input.value);
                    else if (input.name === 'tta-theme') {
                        this.cm.set('theme', input.value);
                        if (cfg.customColorsEnabled) this.cm.set('customColorsEnabled', false);
                    } else if (input.id === 'tp-custom-enabled') this.cm.set('customColorsEnabled', input.checked);
                    else return;
                    refresh();
                });
                view.querySelector('#tp-reset-colors').addEventListener('click', () => {
                    this.cm.set('customColors', { ...cfg.customColors, [activeMode(cfg)]: {} });
                    refresh();
                });
                systemDark.addEventListener('change', () => {
                    if (cfg.colorMode === 'auto') refresh();
                });
                refresh();
            }

            updatePanelSize() {
                const size = this.cm.get('panelSize');
                const width = Math.min(window.innerWidth - 16, Math.max(300, 404 * size));
                const maxHeight = Math.min(window.innerHeight - 16, Math.max(380, 680 * size));
                this.panel.style.width = width + 'px';
                this.panel.style.maxHeight = maxHeight + 'px';
            }

            bindEvents() {
                // 窄窗口仍可能使用鼠标，触屏电脑也可以长按拖动。
                this.bindMobileBall();
                this.bindDesktopBall();
                this.bindPanelDrag();
                this.bindControls();
                this.bindKeyboardShortcut();
                this.bindNavigation();
                window.addEventListener('resize', () => {
                    this.updatePanelSize();
                    this.ensureInViewport();
                    this.ensurePanelInViewport();
                });
                // 展开内容或切换页签时，仅在面板即将越过视口时移动它。
                if (typeof ResizeObserver !== 'undefined') {
                    new ResizeObserver(() => this.ensurePanelInViewport()).observe(this.panel);
                }
            }

            selectTab(tab) {
                for (const item of this.panel.querySelectorAll('[role=tab]')) {
                    const selected = item === tab;
                    item.setAttribute('aria-selected', String(selected));
                    item.tabIndex = selected ? 0 : -1;
                    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
                }
                this.panel.querySelector('.translate-panel-body').scrollTop = 0;
                tab.focus({ preventScroll: true });
            }

            bindNavigation() {
                const tabs = [...this.panel.querySelectorAll('[role=tab]')];
                tabs.forEach((tab, index) => {
                    tab.addEventListener('click', () => this.selectTab(tab));
                    tab.addEventListener('keydown', event => {
                        const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[event.key];
                        if (next === undefined) return;
                        event.preventDefault();
                        this.selectTab(tabs[(next + tabs.length) % tabs.length]);
                    });
                });
                this.panel.querySelector('#tp-site-link').addEventListener('click', () => this.selectTab(this.panel.querySelector('#tp-tab-sites')));
                document.addEventListener('keydown', event => {
                    if (event.key !== 'Escape' || event.defaultPrevented || !this.panel.classList.contains('show')) return;
                    event.stopPropagation();
                    this.togglePanel();
                });
            }

            bindPanelDrag() {
                const header = this.panel.querySelector('.translate-panel-header');
                let start = null;
                header.addEventListener('pointerdown', event => {
                    if (!event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
                    header.setPointerCapture(event.pointerId);
                    start = { x: event.clientX, y: event.clientY, left: this.panel.offsetLeft, top: this.panel.offsetTop };
                });
                header.addEventListener('pointermove', event => {
                    if (!start || !header.hasPointerCapture(event.pointerId)) return;
                    const dx = event.clientX - start.x, dy = event.clientY - start.y;
                    if (!start.moved && Math.hypot(dx, dy) < 4) return;
                    start.moved = true;
                    this.panel.style.left = Math.max(0, Math.min(start.left + dx, window.innerWidth - this.panel.offsetWidth)) + 'px';
                    this.panel.style.top = Math.max(0, Math.min(start.top + dy, window.innerHeight - this.panel.offsetHeight)) + 'px';
                });
                header.addEventListener('lostpointercapture', () => {
                    if (start?.moved) this.cm.set('panelPosition', { x: this.panel.offsetLeft, y: this.panel.offsetTop });
                    start = null;
                });
            }

            bindMobileBall() {
                let lpTimer = null, dragging = false, moved = false;
                this.floatBall.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    const t = e.touches[0];
                    this.touchStartPos = { x: t.clientX, y: t.clientY };
                    moved = false;
                    lpTimer = setTimeout(() => { dragging = true; this.floatBall.classList.add('dragging'); navigator.vibrate && navigator.vibrate(50); }, 300);
                    this.dragOffset.x = t.clientX - this.floatBall.offsetLeft;
                    this.dragOffset.y = t.clientY - this.floatBall.offsetTop;
                });
                this.floatBall.addEventListener('touchcancel', () => {
                    clearTimeout(lpTimer);
                    dragging = false;
                    this.floatBall.classList.remove('dragging');
                    this.ensureInViewport();
                });
                this.floatBall.addEventListener('touchmove', (e) => {
                    e.preventDefault();
                    const t = e.touches[0];
                    if (Math.hypot(t.clientX - this.touchStartPos.x, t.clientY - this.touchStartPos.y) > 10) {
                        moved = true; if (lpTimer) { clearTimeout(lpTimer); lpTimer = null; }
                    }
                    if (dragging) this.moveBall(t.clientX - this.dragOffset.x, t.clientY - this.dragOffset.y);
                });
                this.floatBall.addEventListener('touchend', (e) => {
                    e.preventDefault();
                    if (lpTimer) { clearTimeout(lpTimer); lpTimer = null; }
                    this.floatBall.classList.remove('dragging');
                    if (dragging) this.saveBallPosition();
                    else if (!moved) this.handleBallClick();
                    dragging = false; moved = false;
                });
            }

            bindDesktopBall() {
                this.floatBall.addEventListener('click', event => {
                    if (this.isDragging) return;
                    if (event.detail === 0) this.togglePanel();
                    else this.handleBallClick();
                });
                this.floatBall.addEventListener('mousedown', (e) => {
                    if (e.button !== 0) return;
                    this.isDragging = false;
                    this.dragOffset.x = e.clientX - this.floatBall.offsetLeft;
                    this.dragOffset.y = e.clientY - this.floatBall.offsetTop;
                    const mm = (ev) => {
                        if (!this.isDragging && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 4) return;
                        this.isDragging = true;
                        this.floatBall.classList.add('dragging');
                        this.moveBall(ev.clientX - this.dragOffset.x, ev.clientY - this.dragOffset.y);
                    };
                    const mu = () => {
                        document.removeEventListener('mousemove', mm);
                        document.removeEventListener('mouseup', mu);
                        this.floatBall.classList.remove('dragging');
                        if (this.isDragging) this.saveBallPosition();
                        setTimeout(() => { this.isDragging = false; }, 100);
                    };
                    document.addEventListener('mousemove', mm);
                    document.addEventListener('mouseup', mu);
                });
            }

            saveBallPosition() {
                const { left, top } = this.floatBall.style;
                const x = parseFloat(left), y = parseFloat(top);
                if (Number.isFinite(x) && Number.isFinite(y)) this.cm.set('floatBallPosition', { x, y });
            }

            moveBall(x, y) {
                const size = this.cm.get('floatBallSize');
                const overhang = this.cm.get('allowHalfBall') ? size / 2 : 0;
                x = Math.max(-overhang, Math.min(x, window.innerWidth - size + overhang));
                y = Math.max(-overhang, Math.min(y, window.innerHeight - size + overhang));
                this.floatBall.style.setProperty('left', `${x}px`);
                this.floatBall.style.setProperty('top', `${y}px`);
            }

            notifySiteBlocked() {
                const policy = this.tm.getSitePolicy();
                const message = policy.mode === 'blacklist'
                    ? `当前网页命中黑名单${policy.matchedRule ? '：' + policy.matchedRule.value : ''}`
                    : '当前网页不在白名单中';
                this.toast.show(message, 'error', 3500);
            }

            translateNow(closePanel = false) {
                if (!this.tm.canTranslateCurrentSite()) {
                    this.notifySiteBlocked();
                    return false;
                }
                const started = this.tm.changeLanguage(this.cm.get('targetLanguage'));
                if (started) {
                    this.updateUI();
                    this.toast.show('正在翻译...');
                    if (closePanel) this.togglePanel();
                } else {
                    this.toast.show('翻译未能启动，请查看控制台', 'error', 3000);
                }
                return started;
            }

            togglePageTranslation() {
                if (!this.tm.canTranslateCurrentSite() && !this.tm.pageTranslationActive) {
                    this.notifySiteBlocked();
                    return false;
                }
                const wasActive = this.tm.pageTranslationActive;
                const changed = this.tm.togglePageTranslation();
                this.updateUI();
                if (changed) {
                    this.toast.show(wasActive ? '已恢复原文' : '正在翻译...');
                } else {
                    this.toast.show(wasActive ? '恢复原文失败，请重试' : '翻译未能启动，请查看控制台', 'error', 3000);
                }
                return changed;
            }

            bindKeyboardShortcut() {
                if (isMobile()) return;
                document.addEventListener('keydown', (event) => {
                    if (event.repeat || !this.cm.get('enableKeyboardShortcut')) return;
                    const target = event.target;
                    if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/i.test(target.tagName || ''))) return;
                    const configured = normalizeShortcut(this.cm.get('keyboardShortcut'));
                    if (!configured || shortcutFromEvent(event) !== configured) return;
                    event.preventDefault();
                    event.stopPropagation();
                    this.togglePageTranslation();
                }, true);
            }

            exportConfiguration() {
                const payload = this.cm.getExportPayload();
                const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                const date = new Date().toISOString().slice(0, 10);
                link.href = url;
                link.download = `translate-helper-${this.cm.get('version')}-${date}.json`;
                document.body.appendChild(link);
                link.click();
                link.remove();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
            }

            readConfigFile(file) {
                if (file && typeof file.text === 'function') return file.text();
                return new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(String(reader.result || ''));
                    reader.onerror = () => reject(reader.error || new Error('读取文件失败'));
                    reader.readAsText(file, 'utf-8');
                });
            }

            async importConfiguration(file) {
                if (!file) return;
                const isJsonName = /\.json$/i.test(file.name || '');
                const isJsonType = /(?:application|text)\/json/i.test(file.type || '');
                if (!isJsonName && !isJsonType) throw new Error('请选择 JSON 配置文件');
                if (file.size > 2 * 1024 * 1024) throw new Error('配置文件不能超过 2MB');
                const text = await this.readConfigFile(file);
                const payload = JSON.parse(text);
                this.cm.importConfigData(payload);
            }

            handleBallClick() {
                if (this.cm.get('doubleClickToggle')) {
                    this.clickCount++;
                    if (this.clickCount === 1) {
                        this.clickTimer = setTimeout(() => { this.togglePanel(); this.clickCount = 0; }, 230);
                    } else if (this.clickCount === 2) {
                        clearTimeout(this.clickTimer);
                        this.clickCount = 0;
                        this.togglePageTranslation();
                    }
                } else {
                    this.togglePanel();
                }
            }

            bindControls() {
                const $ = (id) => document.getElementById(id);
                $('tp-close').addEventListener('click', () => this.togglePanel());
                $('tp-language-link').addEventListener('click', () => {
                    this.selectTab($('tp-tab-main'));
                    $('tp-panel-settings').scrollIntoView({block:'center', behavior:'instant'});
                    $(this.cm.get('enablePanelTranslate') ? 'tp-panel-language' : 'tp-panel-translate').focus({preventScroll:true});
                });
                $('tp-panel-translate').addEventListener('change', e => {
                    this.cm.set('enablePanelTranslate', e.target.checked);
                    $('tp-panel-options').hidden = !e.target.checked;
                    this.panelTranslator.refresh();
                    if (e.target.checked) $('tp-panel-settings').scrollIntoView({block:'nearest', behavior:'instant'});
                });
                $('tp-panel-language').addEventListener('change', e => {
                    this.cm.set('panelLanguage', e.target.value);
                    this.updateLanguageHint();
                    this.panelTranslator.refresh();
                });
                $('tp-now').addEventListener('click', () => this.togglePageTranslation());
                $('tp-enable').addEventListener('change', (e) => {
                    this.cm.set('enabled', e.target.checked);
                    const applied = this.tm.toggle(e.target.checked);
                    if (!applied) {
                        if (e.target.checked) this.notifySiteBlocked();
                        else this.toast.show('恢复原文失败，翻译仍保持活动状态', 'error', 3500);
                    } else {
                        this.toast.show(e.target.checked ? '翻译已启用' : '翻译已禁用');
                    }
                });
                $('tp-auto').addEventListener('change', (e) => {
                    this.cm.set('autoTranslate', e.target.checked);
                    this.toast.show(e.target.checked ? '自动翻译已启用' : '自动翻译已禁用');
                });
                $('tp-local').addEventListener('change', (e) => {
                    this.cm.set('localLanguage', e.target.value);
                    this.updateLanguageHint();
                    this.toast.show('整页翻译源语言已更新');
                });
                $('tp-target').addEventListener('change', (e) => {
                    this.cm.set('targetLanguage', e.target.value);
                    this.updateLanguageHint();
                    if (!this.tm.pageTranslationActive) {
                        this.toast.show('整页翻译目标语言已更新');
                    } else if (!this.tm.changeLanguage(this.cm.get('targetLanguage'))) {
                        this.toast.show('已保存目标语言，当前页面切换失败', 'error');
                    }
                });

                // 划词只使用自己的语言设置。
                const sel = $('tp-selection');
                if (sel) {
                    sel.addEventListener('change', (e) => {
                        this.cm.set('enableSelectionTranslate', e.target.checked);
                        $('tp-selection-options').hidden = !e.target.checked;
                        if (e.target.checked) {
                            const started = this.tm.startSelectionTranslate();
                            this.toast.show(started ? '已启用划词翻译，可与整页翻译同时使用' : '当前页面无法启动划词翻译', started ? 'info' : 'error', 3200);
                        } else {
                            this.tm.stopSelectionTranslate();
                            this.toast.show('划词翻译已关闭', 'info');
                        }
                    });
                }
                for (const [id, key] of [
                    ['tp-sel-source', 'selectionSource'],
                    ['tp-sel-target', 'selectionDefaultTo'],
                    ['tp-sel-fallback', 'selectionFallbackTo']
                ]) {
                    $(id).addEventListener('change', (e) => {
                        this.cm.set(key, e.target.value);
                        this.updateLanguageHint();
                        this.tm.cancelSelection();
                        this.toast.show('划词语言设置已更新');
                    });
                }

                $('tp-save-sites').addEventListener('click', () => {
                    this.cm.set('siteListMode', $('tp-site-mode').value === 'whitelist' ? 'whitelist' : 'blacklist');
                    this.cm.set('siteListRules', $('tp-site-rules').value);
                    const policy = this.tm.getSitePolicy();
                    this.updateUI();
                    if (!policy.allowed) {
                        if (this.tm.pageTranslationActive) this.tm.restoreOriginal();
                        this.tm.stopSelectionTranslate();
                        this.notifySiteBlocked();
                    } else {
                        if (this.cm.get('enableSelectionTranslate')) this.tm.startSelectionTranslate();
                        this.toast.show('网站规则已保存，当前网页允许翻译');
                    }
                });

                const shortcutEnable = $('tp-shortcut-enable');
                const shortcutInput = $('tp-shortcut');
                if (shortcutEnable) {
                    shortcutEnable.addEventListener('change', (e) => {
                        this.cm.set('enableKeyboardShortcut', e.target.checked);
                        this.panelTranslator.setLabel($('tp-shortcut-value'), e.target.checked ? this.cm.get('keyboardShortcut') : '已关闭');
                        this.toast.show(e.target.checked ? '翻译快捷键已启用' : '翻译快捷键已禁用');
                    });
                }
                if (shortcutInput) {
                    shortcutInput.addEventListener('focus', () => {
                        shortcutInput.dataset.previousValue = this.cm.get('keyboardShortcut');
                        shortcutInput.value = '请按下组合键…';
                    });
                    shortcutInput.addEventListener('keydown', (event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        if (event.key === 'Escape') {
                            shortcutInput.value = shortcutInput.dataset.previousValue || this.cm.get('keyboardShortcut');
                            shortcutInput.blur();
                            return;
                        }
                        const shortcut = shortcutFromEvent(event);
                        if (!shortcut) {
                            if (!['Control', 'Alt', 'Shift', 'Meta'].includes(event.key)) {
                                this.toast.show('快捷键必须包含 Ctrl、Alt、Shift 或 Meta', 'error', 2800);
                            }
                            return;
                        }
                        this.cm.set('keyboardShortcut', shortcut);
                        if (this.cm.get('enableKeyboardShortcut')) this.panelTranslator.setLabel($('tp-shortcut-value'), shortcut);
                        shortcutInput.value = shortcut;
                        shortcutInput.blur();
                        this.toast.show('翻译快捷键已设置为 ' + shortcut);
                    });
                    shortcutInput.addEventListener('blur', () => {
                        if (shortcutInput.value === '请按下组合键…') shortcutInput.value = this.cm.get('keyboardShortcut');
                    });
                }

                $('tp-showball').addEventListener('change', (e) => {
                    this.cm.set('showFloatBall', e.target.checked);
                    this.floatBall.classList.toggle('tt-show', e.target.checked);
                    this.floatBall.classList.toggle('tt-hide', !e.target.checked);
                    this.toast.show(e.target.checked ? '悬浮球已显示' : '悬浮球已隐藏');
                });
                $('tp-half').addEventListener('change', (e) => { this.cm.set('allowHalfBall', e.target.checked); this.ensureInViewport(); });
                $('tp-dblclick').addEventListener('change', (e) => { this.cm.set('doubleClickToggle', e.target.checked); });
                $('tp-ballsize').addEventListener('input', (e) => {
                    const s = parseInt(e.target.value);
                    this.cm.set('floatBallSize', s);
                    this.floatBall.style.setProperty('width', `${s}px`);
                    this.floatBall.style.setProperty('height', `${s}px`);
                    e.target.nextElementSibling.textContent = `${s}px`; this.ensureInViewport();
                });
                $('tp-ballopacity').addEventListener('input', (e) => {
                    const o = parseInt(e.target.value) / 100;
                    this.cm.set('floatBallOpacity', o);
                    this.floatBall.style.setProperty('opacity', String(o));
                    e.target.nextElementSibling.textContent = `${e.target.value}%`;
                });
                $('tp-panelsize').addEventListener('input', (e) => {
                    this.cm.set('panelSize', parseInt(e.target.value) / 100);
                    this.updatePanelSize(); e.target.nextElementSibling.textContent = `${e.target.value}%`;
                    this.ensurePanelInViewport();
                });
                $('tp-panelopacity').addEventListener('input', (e) => {
                    const o = parseInt(e.target.value) / 100;
                    this.cm.set('panelOpacity', o);
                    this.panel.style.setProperty('opacity', String(o));
                    e.target.nextElementSibling.textContent = `${e.target.value}%`;
                });
                $('tp-resetball').addEventListener('click', () => {
                    this.cm.set('floatBallPosition', { ...this.cm.defaultConfig.floatBallPosition });
                    this.ensureInViewport();
                    this.toast.show('悬浮球位置已重置');
                });
                $('tp-resetpanel').addEventListener('click', () => {
                    this.cm.set('panelPosition', null); this.positionPanel(); this.toast.show('面板位置已重置');
                });

                $('tp-private-languages').addEventListener('change', e => {
                    this.cm.set('privateLanguageProfile', normalizeLanguageProfile(e.target.value));
                    this.tm.cancelSelection();
                    this.refreshLanguageOptions();
                    this.panelTranslator.refresh();
                });
                $('tp-service').addEventListener('change', (e) => {
                    this.cm.set('translateService', e.target.value);
                    this.tm.cancelSelection();
                    this.refreshLanguageOptions();
                    if (this.tm.initialized) this.tm.applyServiceSettings();
                    this.panelTranslator.refresh();
                    $('tp-customsvc-group').classList.toggle('tt-hidden', e.target.value !== 'translate.service.private');
                    if (this.cm.isPrivateService() && !this.cm.get('customServiceUrls').trim()) {
                        this.toast.show('请先填写并保存私有服务地址', 'info');
                    } else this.toast.show('已更新服务，下次翻译时生效');
                });
                $('tp-save-customsvc').addEventListener('click', () => {
                    const v = $('tp-customsvc').value.trim();
                    this.cm.set('customServiceUrls', v);
                    if (this.tm.initialized && this.cm.isPrivateService()) this.tm.applyServiceSettings();
                    this.panelTranslator.refresh();
                    this.toast.show('自定义接口地址已保存');
                });
                $('tp-sse').addEventListener('change', (e) => {
                    this.cm.set('enableSSE', e.target.checked);
                    this.toast.show(e.target.checked ? 'SSE 已启用，下次翻译生效' : 'SSE 已禁用，刷新后生效', 'info');
                });

                $('tp-save-ignore').addEventListener('click', () => {
                    this.cm.set('ignoredClasses', $('tp-igclass').value.trim());
                    this.cm.set('ignoredIds', $('tp-igid').value.trim());
                    this.cm.set('ignoredTags', $('tp-igtag').value.trim());
                    this.cm.set('ignoredTexts', $('tp-igtext').value);
                    this.tm.applyIgnoreSettings();
                    this.toast.show('忽略规则已保存，下次翻译时生效');
                });

                $('tp-iframe').addEventListener('change', (e) => this.cm.set('enableIframe', e.target.checked));
                $('tp-save-media').addEventListener('click', () => {
                    this.cm.set('imageRules', $('tp-images').value);
                    this.cm.set('enableIframe', $('tp-iframe').checked);
                    this.cm.set('iframeTranslateJsUrl', $('tp-iframeurl').value.trim());
                    this.cm.set('customTagAttributes', $('tp-tagattr').value);
                    this.tm.applyImageRules();
                    this.tm.applyAttributeSettings();
                    this.toast.show('图片/iframe/属性设置已保存，下次翻译时生效');
                });

                $('tp-save-terms').addEventListener('click', () => {
                    this.cm.set('customTerms', $('tp-terms').value.trim());
                    this.tm.applyCustomTerms();
                    this.toast.show('自定义术语已保存');
                });

                $('tp-listener').addEventListener('change', (e) => {
                    this.cm.set('enableListener', e.target.checked);
                    if (e.target.checked && !this.tm.listenerStarted) this.tm.startListener();
                    this.toast.show(e.target.checked ? '动态监听已启用' : '已禁用，刷新生效', 'info');
                });
                $('tp-ajax').addEventListener('change', (e) => {
                    this.cm.set('enableAjaxListener', e.target.checked);
                    if (e.target.checked) this.tm.startListener();
                    this.toast.show(e.target.checked ? 'Ajax 触发翻译已启用' : '已禁用，刷新生效', 'info');
                });
                $('tp-cache').addEventListener('change', (e) => this.cm.set('enableCache', e.target.checked));
                $('tp-cache-limit').addEventListener('change', (e) => {
                    const limit = cacheLimit(e.target.valueAsNumber);
                    e.target.value = limit;
                    this.cm.set('maxCacheEntries', limit);
                });
                $('tp-whole').addEventListener('change', (e) => this.cm.set('enableWholeAll', e.target.checked));
                $('tp-translocal').addEventListener('change', (e) => this.cm.set('translateLocal', e.target.checked));
                $('tp-hidetext').addEventListener('change', (e) => this.cm.set('hideTextBeforeTranslate', e.target.checked));
                $('tp-progress').addEventListener('change', (e) => this.cm.set('enableProgressTip', e.target.checked));
                $('tp-waiting').addEventListener('change', (e) => this.cm.set('waitingExecute', e.target.checked));
                for (const save of this.panel.querySelectorAll('#tp-save-advanced, [data-save-advanced]')) {
                    save.addEventListener('click', () => {
                        const group = save.closest('details');
                        if (group.contains($('tp-langrange'))) this.cm.set('translateLanguagesRange', $('tp-langrange').value.trim());
                        if (group.contains($('tp-ajax-delay'))) {
                            this.cm.set('ajaxDelayExecuteTime', Math.max(200, parseInt($('tp-ajax-delay').value, 10) || 200));
                            this.cm.set('ajaxMinIntervalTime', Math.max(200, parseInt($('tp-ajax-interval').value, 10) || 800));
                        }
                        const urlSettings = group.contains($('tp-urlcontrol'));
                        if (urlSettings) {
                            this.cm.set('enableUrlLanguageControl', $('tp-urlcontrol').checked);
                            this.cm.set('urlLanguageParam', $('tp-urlparam').value.trim() || 'language');
                        }
                        if (group.contains($('tp-params'))) {
                            this.cm.set('appendParams', $('tp-params').value);
                            this.cm.set('appendHeaders', $('tp-headers').value);
                            this.tm.applyRequestParams();
                        }
                        this.tm.applyAdvancedSettings();
                        this.toast.show(urlSettings ? '设置已保存，刷新后应用网址参数' : '设置已保存');
                    });
                }

                $('tp-export-config').addEventListener('click', () => {
                    try {
                        this.exportConfiguration();
                        this.toast.show('配置已导出');
                    } catch (e) {
                        console.error('导出配置失败:', e);
                        this.toast.show('配置导出失败', 'error', 3000);
                    }
                });
                $('tp-import-config').addEventListener('click', () => $('tp-import-file').click());
                $('tp-import-file').addEventListener('change', async (e) => {
                    const file = e.target.files && e.target.files[0];
                    try {
                        await this.importConfiguration(file);
                        this.toast.show('配置导入成功，即将刷新...', 'success', 1800);
                        setTimeout(() => location.reload(), 1800);
                    } catch (err) {
                        console.error('导入配置失败:', err);
                        this.toast.show('配置导入失败：' + (err && err.message ? err.message : '文件无效'), 'error', 4000);
                    } finally {
                        e.target.value = '';
                    }
                });

                $('tp-clearcache').addEventListener('click', () => {
                    const n = this.cm.clearCache();
                    if (n === null) this.toast.show('浏览器不允许清理本站存储', 'error');
                    else this.toast.show(`已清除 ${n} 个翻译缓存项`);
                });
                $('tp-resetall').addEventListener('click', () => {
                    if (confirm('确定要重置所有设置吗？此操作不可撤销。')) {
                        this.cm.reset();
                        this.toast.show('已重置，即将刷新...', 'success', 1500);
                        setTimeout(() => location.reload(), 1500);
                    }
                });
            }

            updateUI() {
                const active = this.tm.pageTranslationActive;
                const action = this.panel.querySelector('#tp-now');
                this.panelTranslator.setLabel(action.querySelector('span'), active ? '恢复原文' : '立即翻译');
                action.querySelector('path').setAttribute('d', active ? 'M9 4 4 9l5 5M4 9h10a6 6 0 0 1 0 12H9' : 'M6 4v16l13-8z');
                action.classList.toggle('tt-restore', active);
                this.floatBall.classList.toggle('tt-active', active);
                this.floatBall.title = active ? '智能翻译助手 · 整页翻译已启动' : '智能翻译助手';
                this.panel.querySelector('#tp-enable').checked = this.cm.get('enabled');
            }

            togglePanel() {
                const open = this.panel.classList.toggle('show');
                this.floatBall.setAttribute('aria-expanded', String(open));
                this.floatBall.setAttribute('aria-label', open ? '关闭翻译设置' : '打开翻译设置');
                if (open) {
                    this.returnFocus = document.activeElement;
                    this.updateUI();
                    this.panelTranslator.refresh();
                    if (!this.cm.get('panelPosition')) this.positionPanel();
                    this.ensurePanelInViewport();
                    this.panel.querySelector('#tp-now').focus({ preventScroll: true });
                } else {
                    if (this.panel.contains(document.activeElement)) this.returnFocus?.focus?.({ preventScroll: true });
                }
            }

            positionPanel() {
                const mobile = isMobile();
                if (mobile) {
                    this.panel.style.setProperty('left', `${(window.innerWidth - this.panel.offsetWidth) / 2}px`);
                    this.panel.style.setProperty('top', `${(window.innerHeight - this.panel.offsetHeight) / 2}px`);
                } else {
                    const r = this.floatBall.getBoundingClientRect();
                    const pw = this.panel.offsetWidth, ph = this.panel.offsetHeight;
                    let left = r.right + 10, top = r.top;
                    if (left + pw > window.innerWidth) left = r.left - pw - 10;
                    if (left < 0) left = (window.innerWidth - pw) / 2;
                    if (top < 10) top = 10;
                    if (top + ph > window.innerHeight - 10) top = window.innerHeight - ph - 10;
                    this.panel.style.setProperty('left', `${left}px`);
                    this.panel.style.setProperty('top', `${top}px`);
                }
            }

            ensureInViewport() {
                // iframe、软键盘或缩放可能暂时缩小视口。只调整显示，保留用户拖动的位置。
                if (!window.innerWidth || !window.innerHeight) return;
                const { x, y } = this.cm.get('floatBallPosition');
                this.moveBall(x, y);
            }

            ensurePanelInViewport() {
                if (!this.panel.classList.contains('show')) return;
                const x = Math.max(0, Math.min(this.panel.offsetLeft, window.innerWidth - this.panel.offsetWidth));
                const y = Math.max(0, Math.min(this.panel.offsetTop, window.innerHeight - this.panel.offsetHeight));
                this.panel.style.left = x + 'px';
                this.panel.style.top = y + 'px';
            }
        }

        const cm = new ConfigManager();
        installStorageGuard(cm);

        (function applyHideTextEarly() {
            try {
                const cfg = cm.config;
                if (cfg.enabled && cfg.hideTextBeforeTranslate && cm.isSiteAllowed() && typeof translate !== 'undefined') {
                    if (cfg.localLanguage !== 'auto') translate.language.setLocal(cfg.localLanguage);
                    const real = (cfg.translateService === 'translate.service.public' || cfg.translateService === 'translate.service.private') ? 'translate.service' : cfg.translateService;
                    try { translate.service.use(real); } catch (e) {}
                    if (translate.visual && translate.visual.webPageLoadTranslateBeforeHiddenText) {
                        translate.visual.webPageLoadTranslateBeforeHiddenText();
                    }
                }
            } catch (e) {}
        })();

        async function init() {
            if (document.readyState === 'loading') {
                await new Promise(r => document.addEventListener('DOMContentLoaded', r));
            }
            try {
                if (typeof translate === 'undefined') {
                    console.error('translate.js 未加载，请检查 @require 配置');
                    return;
                }
                const tm = new TranslateManager(cm);
                const ui = new UIManager(cm, tm);

                GM_registerMenuCommand('打开翻译设置', () => ui.togglePanel());
                GM_registerMenuCommand('立即翻译', () => ui.translateNow(false));
                GM_registerMenuCommand('还原为原文', () => tm.restoreOriginal());

                (typeof unsafeWindow !== 'undefined' ? unsafeWindow : window).translateHelper = { config: cm, translate: tm, ui };
                console.log('智能翻译助手 v' + cm.get('version') + ' 已加载，translate.js 版本: ' + (translate.version || '未知'));
            } catch (e) { console.error('翻译脚本初始化失败:', e); }
        }
        setTimeout(init, 100);
    })();
})();
