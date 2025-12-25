// State Management
const STATE = {
    currentDate: new Date(),
    data: JSON.parse(localStorage.getItem('tracker_data_v2')) || {},
    settings: JSON.parse(localStorage.getItem('tracker_settings')) || {
        lang: 'uz',
        theme: 'system',
        categories: [
            { id: 'spiritual', name: "Ma'naviy O'sish", icon: '🍃', color: '#34C759' },
            { id: 'business', name: "Biznes", icon: '💼', color: '#007AFF' },
            { id: 'family', name: "Oila", icon: '👨‍👩‍👧‍👦', color: '#FF9500' },
            { id: 'sport', name: "Sport", icon: '🏃‍♂️', color: '#FF2D55' },
            { id: 'learning', name: "Ilm O'rganish", icon: '📚', color: '#AF52DE' }
        ],
        profile: {
            name: '',
            bio: '',
            avatar: ''
        }
    },
    miniMode: false,
    reviewPeriod: 'weekly'
};

// Migration for old category object format
if (STATE.settings.categories && !Array.isArray(STATE.settings.categories)) {
    const old = STATE.settings.categories;
    STATE.settings.categories = [
        { id: 'spiritual', name: old.spiritual || "Ma'naviy O'sish", icon: '🍃', color: '#34C759' },
        { id: 'business', name: old.business || "Biznes", icon: '💼', color: '#007AFF' },
        { id: 'family', name: old.family || "Oila", icon: '👨‍👩‍👧‍👦', color: '#FF9500' },
        { id: 'sport', name: old.sport || "Sport", icon: '🏃‍♂️', color: '#FF2D55' },
        { id: 'learning', name: old.learning || "Ilm O'rganish", icon: '📚', color: '#AF52DE' }
    ];
    localStorage.setItem('tracker_settings', JSON.stringify(STATE.settings));
}

// Sanitize legacy settings
if (STATE.settings.theme === 'paper' || STATE.settings.theme === 'clean') {
    STATE.settings.theme = 'system';
}

const TRANSLATIONS = {
    uz: {
        settings_title: "⚙️ Sozlamalar",
        app_lang: "Ilova tili",
        app_theme: "Mavzu",
        theme_paper: "Qog'oz",
        theme_clean: "Oppoq",
        theme_light: "Kunduzgi",
        theme_dark: "Tungi",
        theme_system: "Tizim",
        cat_names: "Bo'lim nomlari",
        data_management: "Ma'lumotlar",
        tab_today: "Bugun",
        tab_calendar: "Kalendar",
        tab_review: "Sharh",
        tab_settings: "Sozlamalar",
        mini_mode: "🚀 Mini",
        mini_note_title: "📝 Mini Eslatma",
        focus_label: "Bugun fokus:",
        focus_placeholder: "Bugungi asosiy maqsad nima?",
        mood_title: "Bugun kayfiyat qanday?",
        reason_placeholder: "Sababi...",
        insight_title: "Hafta Xulosasi:",
        insight_header: "💡 Xulosa:",
        add_category: "Bo'lim qo'shish",
        delete_category: "O'chirish",
        name_placeholder: "Nom...",
        energy_title: "⚡ ENERGIYA",
        review_weekly: "Haftalik",
        review_monthly: "Oylik",
        weekly_review_title: "Haftalik Sharh",
        monthly_review_title: "Oylik Sharh",
        avg_energy: "O'rtacha Energiya",
        monthly_avg_energy: "Oylik O'rtacha Energiya",
        activity_title: "Faollik",
        summary_title: "Hafta Xulosasi",
        monthly_summary_title: "Oylik Xulosa",
        no_data: "Hozircha ma'lumot yo'q.",
        disciplined_msg: "Siz bu hafta juda intizomli bo'ldingiz!",
        more_write_msg: "Keyingi hafta ko'proq yozishga harakat qiling.",
        low_data_msg: "Ma'lumotlar kam. Ko'proq yozishga harakat qiling!",
        stable_month_msg: "Siz barqaror oy o'tkazdingiz. Baraka toping!",
        weak_month_msg: "Bu oy biroz sust o'tdi, kelasi oyga fokusni qarating.",
        months: ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"],
        weekdays: ["DU", "SE", "CH", "PA", "JU", "SH", "YA"],
        weekdays_short: ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"],
        insight_avg: "O'rtacha energiya",
        insight_sport: "Sport o'ynagan kunlari energiya <b>+{diff}%</b> yuqori!",
        insight_business_low: "Biznes bo'limi kam to'ldirilmoqda.",
        insight_fallback: "Ma'lumotlar ko'proq bo'lsa, aniqroq xulosalar beraman.",
        profile_title: "Profil",
        user_name: "Ismingiz",
        user_bio: "O'zingiz haqingizda",
        change_photo: "Rasmni o'zgartirish"
    },
    ru: {
        settings_title: "⚙️ Настройки",
        app_lang: "Язык приложения",
        app_theme: "Тема",
        theme_paper: "Бумажная",
        theme_clean: "Чистая",
        theme_light: "Светлая",
        theme_dark: "Тёмная",
        theme_system: "Системная",
        cat_names: "Названия разделов",
        data_management: "Данные",
        tab_today: "Сегодня",
        tab_calendar: "Календарь",
        tab_review: "Обзор",
        tab_settings: "Настройки",
        mini_mode: "🚀 Мини",
        mini_note_title: "📝 Мини Заметка",
        focus_label: "Фокус дня:",
        focus_placeholder: "Какая главная цель на сегодня?",
        mood_title: "Как настроение?",
        reason_placeholder: "Причина...",
        insight_title: "Итоги недели:",
        insight_header: "💡 Инсайт:",
        add_category: "Добавить раздел",
        delete_category: "Удалить",
        name_placeholder: "Название...",
        energy_title: "⚡ ЭНЕРГИЯ",
        review_weekly: "Неделя",
        review_monthly: "Месяц",
        weekly_review_title: "Недельный Обзор",
        monthly_review_title: "Месячный Обзор",
        avg_energy: "Средняя Энергия",
        monthly_avg_energy: "Средняя Энергия за Месяц",
        activity_title: "Активность",
        summary_title: "Итоги Недели",
        monthly_summary_title: "Итоги Месяца",
        no_data: "Пока нет данных.",
        disciplined_msg: "Вы были очень дисциплинированы на этой неделе!",
        more_write_msg: "Постарайтесь писать больше на следующей неделе.",
        low_data_msg: "Мало данных. Постарайтесь заполнять чаще!",
        stable_month_msg: "Вы провели стабильный месяц. Так держать!",
        weak_month_msg: "Этот месяц прошел немного вяло, сфокусируйтесь в следующем.",
        months: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
        weekdays: ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"],
        weekdays_short: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
        insight_avg: "Средняя энергия",
        insight_sport: "В дни спорта энергия выше на <b>+{diff}%</b>!",
        insight_business_low: "Раздел бизнеса заполняется редко.",
        insight_fallback: "Будет больше данных — будут точнее выводы.",
        profile_title: "Профиль",
        user_name: "Ваше имя",
        user_bio: "О себе",
        change_photo: "Изменить фото"
    },
};

// DOM Elements
const els = {
    mainContent: document.getElementById('main-content'),
    calendar: document.getElementById('calendar'),
    statsDashboard: document.getElementById('stats-dashboard'),
    miniModeBtn: document.getElementById('mini-mode-btn'),
    focusInput: document.getElementById('daily-focus'),
    moodSelector: document.getElementById('mood-selector')
};

// Utils
const formatDateKey = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
};

const getStartOfWeek = (date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); 
    return new Date(d.setDate(diff));
};

const vibrate = () => {
    if (navigator.vibrate) navigator.vibrate(10);
};

const autoResize = (el) => {
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = el.scrollHeight + 'px';
};

const saveData = () => {
    localStorage.setItem('tracker_data_v2', JSON.stringify(STATE.data));
    renderStats();
    renderCalendar();
};

const getEntry = (dateKey) => {
    if (!STATE.data[dateKey]) {
        const initial = {
            energy: 3,
            focus: '',
            mood: '',
            moodReason: ''
        };
        // Add categories dynamically
        STATE.settings.categories.forEach(c => {
            initial[c.id] = { rating: 0, notes: '' };
        });
        STATE.data[dateKey] = initial;
    } else {
        // Ensure new categories exist even in old entries
        STATE.settings.categories.forEach(c => {
            if (!STATE.data[dateKey][c.id]) {
                STATE.data[dateKey][c.id] = { rating: 0, notes: '' };
            }
        });
    }
    return STATE.data[dateKey];
};

const hasEntryData = (dateKey) => {
    const entry = STATE.data[dateKey];
    if (!entry) return false;
    if (entry.energy !== 3) return true;
    if (entry.focus || entry.mood || entry.moodReason) return true;
    
    // Check all dynamic categories
    for (const cat of STATE.settings.categories) {
        if (entry[cat.id] && (entry[cat.id].rating > 0 || entry[cat.id].notes)) return true;
    }
    return false;
}

// Insights Engine
const generateInsights = () => {
    // 1. Calculate Average Energy
    // 2. Correlate Energy with Categories
    // 3. Count "Active Days" vs "Lazy Days"
    let totalEnergy = 0;
    let daysCount = 0;
    let sportEnergy = 0;
    let sportCount = 0;
    let businessDays = 0;
    
    Object.values(STATE.data).forEach(entry => {
        if (entry.energy) {
            totalEnergy += entry.energy;
            daysCount++;
        }
        
        // Count days with any category activity
        let hasActivity = false;
        STATE.settings.categories.forEach(c => {
            if (entry[c.id] && entry[c.id].rating > 0) hasActivity = true;
        });
        if (hasActivity) businessDays++;
    });

    const avgEnergy = daysCount ? (totalEnergy / daysCount).toFixed(1) : 0;
    
    const insights = [];
    insights.push(`${t('insight_avg')}: <b>${avgEnergy}/5</b>`);
    
    if (daysCount > 0 && businessDays < daysCount / 2) {
        insights.push(t('insight_fallback'));
    } else if (daysCount > 5) {
        insights.push(t('disciplined_msg'));
    }
    
    return insights;
};


const t = (key) => {
    const lang = STATE.settings.lang || 'uz';
    return TRANSLATIONS[lang][key] || key;
};

// Application Logic
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    renderCalendar();
    renderStats();
    renderContent();
    renderMood();
    updateUIForDate();
    applySettings(); // Apply Lang & Theme
    
    // Explicitly set initial tab
    switchTab('today');
}

// Settings Logic
window.changeLanguage = (lang) => {
    STATE.settings.lang = lang;
    saveSettings();
    applySettings();
    renderContent(); // Re-render headers
    renderMonthlyCalendar(); // Re-render month names
};

window.changeTheme = (theme) => {
    STATE.settings.theme = theme;
    saveSettings();
    applySettings();
};

window.updateCategoryName = (key, val) => {
    const cat = STATE.settings.categories.find(c => c.id === key);
    if (cat) cat.name = val;
    saveSettings();
    renderContent();
};

// Profile Logic
function renderProfileToday() {
    const header = document.getElementById('profile-header-trigger');
    if (!header) return;
    
    const avatar = STATE.settings.profile?.avatar;
    if (avatar) {
        header.style.backgroundImage = `url(${avatar})`;
        header.innerHTML = '';
    } else {
        header.style.backgroundImage = 'none';
        header.innerHTML = '👤';
        header.style.display = 'flex';
        header.style.alignItems = 'center';
        header.style.justifyContent = 'center';
        header.style.fontSize = '20px';
    }
}

function renderProfileSettings() {
    const avatarPreview = document.getElementById('settings-avatar-preview');
    const nameInput = document.getElementById('profile-name');
    const bioInput = document.getElementById('profile-bio');
    
    if (avatarPreview) {
        const avatar = STATE.settings.profile?.avatar;
        avatarPreview.style.backgroundImage = avatar ? `url(${avatar})` : 'none';
    }
    
    if (nameInput) nameInput.value = STATE.settings.profile?.name || '';
    if (bioInput) bioInput.value = STATE.settings.profile?.bio || '';
}

window.handleAvatarUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        const base64 = e.target.result;
        if (!STATE.settings.profile) STATE.settings.profile = {};
        STATE.settings.profile.avatar = base64;
        saveSettings();
        renderProfileToday();
        renderProfileSettings();
    };
    reader.readAsDataURL(file);
};

window.updateProfile = (field, val) => {
    if (!STATE.settings.profile) STATE.settings.profile = {};
    STATE.settings.profile[field] = val;
    saveSettings();
    if (field === 'name') renderProfileToday(); // Maybe show name in future
};

function applySettings() {
    // 1. Language
    document.documentElement.lang = STATE.settings.lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.innerHTML = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.placeholder = t(key);
    });

    // 2. Theme
    document.body.classList.remove('theme-light', 'theme-dark');
    if (STATE.settings.theme !== 'system') {
        document.body.classList.add(`theme-${STATE.settings.theme}`);
    }
    
    // Update active state in segmented controls
    document.querySelectorAll('.segment-option').forEach(opt => {
        const val = opt.getAttribute('data-val');
        if (val === STATE.settings.lang || val === STATE.settings.theme) {
            opt.classList.add('active');
        } else {
            opt.classList.remove('active');
        }
    });

    // 3. Categories (Settings UI)
    renderCategoryManager();
    
    // 4. Profile
    renderProfileToday();
    renderProfileSettings();
}

const saveSettings = () => {
    localStorage.setItem('tracker_settings', JSON.stringify(STATE.settings));
};

window.addCategory = () => {
    const id = 'cat_' + Date.now();
    const icons = ['🌟', '🎯', '🥑', '🧘', '💰', '🏠', '🚗', '🐶', '📚', '💡', '🎨', '🎵', '✈️', '💪', '❤️', '🤝'];
    const colors = ['#FF2D55', '#007AFF', '#34C759', '#FF9500', '#AF52DE', '#00C7BE', '#5856D6', '#FFCC00', '#FF3B30', '#FF9F0A', '#32ADE6', '#BF5AF2', '#64D2FF', '#FF453A', '#D1D1D6', '#FFD60A'];
    
    STATE.settings.categories.push({
        id: id,
        name: '',
        icon: icons[STATE.settings.categories.length % icons.length],
        color: colors[STATE.settings.categories.length % colors.length]
    });
    
    saveSettings();
    applySettings();
    renderContent();
    vibrate();
};

window.deleteCategory = (id) => {
    if (STATE.settings.categories.length <= 1) return; 
    STATE.settings.categories = STATE.settings.categories.filter(c => c.id !== id);
    saveSettings();
    applySettings();
    renderContent();
    vibrate();
};

function renderCategoryManager() {
    const container = document.getElementById('categories-manager');
    if (!container) return;

    container.innerHTML = STATE.settings.categories.map(c => `
        <div class="input-row category-item">
            <span class="input-label">${c.icon}</span>
            <input type="text" value="${c.name}" oninput="updateCategoryName('${c.id}', this.value)" placeholder="${t('name_placeholder')}">
            <button class="delete-cat-btn" onclick="deleteCategory('${c.id}')">🗑️</button>
        </div>
    `).join('');
}

function renderContent() {
    const dateKey = formatDateKey(STATE.currentDate);
    const entry = getEntry(dateKey);

    if (!els.mainContent) els.mainContent = document.getElementById('main-content');
    
    let html = '';
    
    // Dynamic Cards
    STATE.settings.categories.forEach((c, index) => {
        const data = entry[c.id] || { rating: 0, notes: '' };
        const staggerClass = index < 6 ? `stagger-${index + 1}` : '';
        html += `
            <div class="card ${staggerClass}" data-cat="${c.id}" style="--cat-color: ${c.color}">
                 <div class="card-header">
                    <span class="card-title">${c.icon} ${c.name}</span>
                    <span class="score">${data.rating}/10</span>
                </div>
                <div class="slider-container">
                    <input type="range" min="0" max="10" value="${data.rating}" 
                        oninput="updateRating('${c.id}', this.value)" 
                        class="ios-slider">
                </div>
                <textarea placeholder="..." 
                    oninput="updateNotes('${c.id}', this.value)">${data.notes}</textarea>
            </div>
        `;
    });

    html += `
        <div class="card stagger-6" data-cat="energy">
             <div class="card-header">
                <span class="card-title">${t('energy_title')}</span>
                <span class="score">${entry.energy}/5</span>
            </div>
            <div class="energy-selector">
                ${generateEnergyRadios(entry.energy)}
            </div>
        </div>
        
        <div class="card mini-only" style="display:none; background: var(--color-card-glass);">
            <h3>${t('mini_note_title')}</h3>
            <textarea placeholder="..." style="min-height: 150px;"></textarea>
        </div>
    `;

    els.mainContent.innerHTML = html;
}

function renderMood() {
    const moods = ['🤩', '🙂', '😐', '😞', '😡'];
    if (!els.moodSelector) els.moodSelector = document.getElementById('mood-selector');
    
    const dateKey = formatDateKey(STATE.currentDate);
    const entry = getEntry(dateKey);

    if (els.moodSelector) {
        els.moodSelector.innerHTML = moods.map(m => 
            `<div class="mood-btn ${entry.mood === m ? 'active' : ''}" onclick="updateMood('${m}')" data-mood="${m}">${m}</div>`
        ).join('');
    }

    // Update the textarea value
    const reasonInput = document.querySelector('.mood-reason-input');
    if (reasonInput) {
        reasonInput.value = entry.moodReason || '';
        autoResize(reasonInput);
    }
}

function renderStats() {
    if (!els.statsDashboard) els.statsDashboard = document.getElementById('stats-dashboard');
    
    // Generate Insights only
    const insights = generateInsights();
    
    els.statsDashboard.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 8px;">
            ${insights.map(item => `<div class="insight-card"><span class="insight-highlight">${t('insight_header')}</span> ${item}</div>`).join('')}
        </div>
    `;
}

// Tab Navigation
window.switchTab = (tabId) => {
    // 1. Hide all views
    document.querySelectorAll('.view').forEach(el => {
        el.style.display = 'none';
        el.classList.remove('active');
    });
    
    // 2. Remove active class from tabs
    document.querySelectorAll('.tab-item').forEach(el => el.classList.remove('active'));
    
    // 3. Show target view & activate tab
    const targetView = document.getElementById(`view-${tabId}`);
    targetView.style.display = 'block';
    targetView.classList.add('active');
    
    // Re-trigger entrance animations by cloning (if needed) or just letting CSS animation: fadeIn run
    // For specific views, we need to re-render to trigger staggered child animations
    
    const tabs = document.querySelectorAll('.tab-item');
    if (tabId === 'today') {
        tabs[0].classList.add('active');
        renderContent(); // Fresh render for animation
    }
    if (tabId === 'calendar') {
        tabs[1].classList.add('active');
        renderMonthlyCalendar();
    }
    if (tabId === 'review') {
        tabs[2].classList.add('active');
        renderReview(); 
        
        // Trigger animations after a short delay
        setTimeout(() => {
            document.querySelectorAll('.progress-fill, .trend-fill').forEach(f => {
                const targetWidth = f.getAttribute('data-width');
                if (targetWidth) f.style.width = targetWidth;
            });
        }, 50);
    }
    if (tabId === 'settings') {
        tabs[3].classList.add('active');
        // Ensure card in settings also animates
        const settingsCard = targetView.querySelector('.card');
        if (settingsCard) {
            settingsCard.style.animation = 'none';
            settingsCard.offsetHeight; // reflow
            settingsCard.style.animation = null;
        }
    }
    
    vibrate();
};

let currentMonthDate = new Date(); // State for month view navigation

window.changeMonth = (delta) => {
    currentMonthDate.setMonth(currentMonthDate.getMonth() + delta);
    renderMonthlyCalendar();
    vibrate();
};

function renderMonthlyCalendar() {
    const container = document.querySelector('.calendar-container-full');
    if (!container) return;

    const year = currentMonthDate.getFullYear();
    const month = currentMonthDate.getMonth();
    
    // Header
    const monthNames = t('months');
    const monthTitle = `${monthNames[month]} ${year}`;
    
    // Grid Generation
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    
    // Mon (1) to Sun (7). JS getDay(): Sun=0, Mon=1...
    let startDay = firstDay.getDay(); 
    if (startDay === 0) startDay = 7; // Fix to Monday start
    
    const wd = t('weekdays');
    let html = `
        <div class="month-header-controls">
            <button class="month-nav-btn" onclick="changeMonth(-1)">❮</button>
            <span class="month-title">${monthTitle}</span>
            <button class="month-nav-btn" onclick="changeMonth(1)">❯</button>
        </div>
        <div class="month-grid">
            <div class="month-cell-header">${wd[0]}</div>
            <div class="month-cell-header">${wd[1]}</div>
            <div class="month-cell-header">${wd[2]}</div>
            <div class="month-cell-header">${wd[3]}</div>
            <div class="month-cell-header">${wd[4]}</div>
            <div class="month-cell-header">${wd[5]}</div>
            <div class="month-cell-header">${wd[6]}</div>
    `;
    
    // Empty cells before start
    for(let i=1; i<startDay; i++) {
        html += `<div class="month-cell empty"></div>`;
    }
    
    // Days
    for(let d=1; d<=daysInMonth; d++) {
        const dateObj = new Date(year, month, d);
        const dateKey = formatDateKey(dateObj);
        const hasData = hasEntryData(dateKey);
        const isSelected = dateKey === formatDateKey(STATE.currentDate);
        const isToday = dateKey === formatDateKey(new Date()); // Real today
        
        let classes = 'month-cell';
        if (isSelected) classes += ' selected';
        if (isToday && !isSelected) classes += ' today';
        
        html += `
            <div class="${classes}" onclick="selectDateAndSwitch('${dateKey}')">
                <span>${d}</span>
                ${hasData ? '<div class="month-data-dot"></div>' : ''}
            </div>
        `;
    }
    
    html += `</div>`; // Close grid
    container.innerHTML = html;
}

window.selectDateAndSwitch = (dateStr) => {
    const [y, m, d] = dateStr.split('-').map(Number);
    STATE.currentDate = new Date(y, m - 1, d);
    switchTab('today'); // Go to today view to edit
    initApp(); // Refresh Today View with new date
};

// Weekly Review Logic (Haftalik Sharh)
function renderWeeklyReview() {
    const container = document.getElementById('weekly-review-content');
    if (!container) return;
    
    const startOfWeek = getStartOfWeek(STATE.currentDate);
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(endOfWeek.getDate() + 6);
    
    const monthNamesShort = t('months').map(m => m.substring(0, 3));
    const startM = monthNamesShort[startOfWeek.getMonth()];
    const endM = monthNamesShort[endOfWeek.getMonth()];
    const weekRangeStr = `${startOfWeek.getDate()} ${startM} - ${endOfWeek.getDate()} ${endM}`;

    // Calculate Data
    let totalEnergy = 0;
    let daysWithData = 0;
    
    // Dynamic Category Map for Review
    const cats = {};
    STATE.settings.categories.forEach(c => {
        cats[c.id] = { 
            name: c.name, 
            count: 0, 
            color: c.color || '#007AFF', 
            bg: `${c.color}1A` // Add alpha for BG
        };
    });
    
    for(let i=0; i<7; i++) {
        const d = new Date(startOfWeek);
        d.setDate(d.getDate() + i);
        const key = formatDateKey(d);
        const entry = STATE.data[key];
        
        if (entry && hasEntryData(key)) {
            totalEnergy += +entry.energy;
            daysWithData++;
            
            STATE.settings.categories.forEach(c => {
                if (entry[c.id] && entry[c.id].rating > 0) {
                    cats[c.id].count++;
                }
            });
        }
    }
    
    const avgEnergy = daysWithData ? (totalEnergy / daysWithData).toFixed(1) : 0;
    const energyPercent = (avgEnergy / 5) * 100;
    const strokeDash = 2 * Math.PI * 54; 
    const strokeOffset = strokeDash - (energyPercent / 100) * strokeDash;
    
    container.innerHTML = `
        <div class="review-header">
            <h2>${t('weekly_review_title')}</h2>
            <span class="review-subtitle">${weekRangeStr}</span>
        </div>
        
        <div class="card glass-card">
            <h3 class="card-title-center">${t('avg_energy')}</h3>
            <div class="energy-ring-container">
                <div class="energy-ring-wrapper">
                    <svg class="energy-ring-svg" width="140" height="140">
                        <circle cx="70" cy="70" r="54" fill="none" stroke="rgba(120, 120, 128, 0.1)" stroke-width="12" />
                        <circle cx="70" cy="70" r="54" fill="none" stroke="url(#grad-energy)" stroke-width="12"
                            stroke-dasharray="${strokeDash}"
                            stroke-dashoffset="${strokeOffset}"
                            stroke-linecap="round" />
                        <defs>
                            <linearGradient id="grad-energy" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style="stop-color:#007AFF" />
                                <stop offset="100%" style="stop-color:#00C7BE" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div class="energy-value-center">
                        <div class="energy-big-num">${avgEnergy}</div>
                        <div class="energy-label">/ 5.0</div>
                    </div>
                </div>
            </div>
            <p class="energy-commentary">
                ${avgEnergy >= 4 ? "Ajoyib hafta! 🔥" : avgEnergy >= 3 ? "Yaxshi barqarorlik. 👍" : "Dam olish kerak. 😴"}
            </p>
        </div>
        
        <div class="card glass-card">
             <h3 class="card-title-mini">${t('activity_title')}</h3>
             <div class="activity-bars">
                ${Object.keys(cats).map(k => {
                    const c = cats[k];
                    const pct = (c.count / 7) * 100;
                    return `
                        <div class="activity-item">
                            <div class="activity-info">
                                <span class="cat-name">${c.name}</span>
                                <span class="cat-count">${c.count} ${STATE.settings.lang === 'uz' ? 'kun' : 'дн'}</span>
                            </div>
                            <div class="progress-track">
                                <div class="progress-fill" data-width="${pct}%" style="background: ${c.color}"></div>
                            </div>
                        </div>
                    `;
                }).join('')}
             </div>
        </div>
        
        <div class="review-summary-box">
            <h4>${t('summary_title')}</h4>
            <p>${daysWithData === 0 ? t('no_data') : 
              daysWithData >= 5 ? t('disciplined_msg') : t('more_write_msg')}</p>
        </div>
    `;
}


// Actions
window.updateDailyFocus = (val) => {
    const entry = getEntry(formatDateKey(STATE.currentDate));
    entry.focus = val;
    saveData();
};

window.toggleMiniMode = () => {
    STATE.miniMode = !STATE.miniMode;
    document.body.classList.toggle('mini-mode', STATE.miniMode);
    els.miniModeBtn.classList.toggle('active', STATE.miniMode);
    vibrate();
};

window.updateMood = (mood) => {
    const entry = getEntry(formatDateKey(STATE.currentDate));
    entry.mood = mood;
    saveData();
    updateUIForDate();
    vibrate();
};

window.updateMoodReason = (val) => {
    const entry = getEntry(formatDateKey(STATE.currentDate));
    entry.moodReason = val;
    saveData();
};

window.updateRating = (category, value) => {
    const dateKey = formatDateKey(STATE.currentDate);
    getEntry(dateKey)[category].rating = value;
    saveData();
    vibrate(); // Haptic
    
    const activeSlider = document.activeElement;
    if (activeSlider) {
        const cardHeader = activeSlider.closest('.card').querySelector('.score');
        if (cardHeader) cardHeader.textContent = `${value}/10`;
    }
};

window.updateEnergy = (value) => {
    const dateKey = formatDateKey(STATE.currentDate);
    getEntry(dateKey).energy = value;
    saveData(); 
    renderContent(); // Re-render to show active state
    vibrate();
};

window.updateNotes = (category, value) => {
    const dateKey = formatDateKey(STATE.currentDate);
    getEntry(dateKey)[category].notes = value;
    saveData();
};

function renderMonthlyReview() {
    const container = document.getElementById('weekly-review-content');
    if (!container) return;

    const year = STATE.currentDate.getFullYear();
    const month = STATE.currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();

    const monthNamesLong = t('months');
    const monthTitle = `${monthNamesLong[month]} ${year}`;

    // Calculate Data
    let totalEnergy = 0;
    let daysWithData = 0;
    
    const cats = {};
    STATE.settings.categories.forEach(c => {
        cats[c.id] = { name: c.name, count: 0, color: c.color || '#007AFF' };
    });

    for (let d = 1; d <= daysInMonth; d++) {
        const dateObj = new Date(year, month, d);
        const key = formatDateKey(dateObj);
        const entry = STATE.data[key];

        if (entry && hasEntryData(key)) {
            totalEnergy += +entry.energy;
            daysWithData++;
            
            STATE.settings.categories.forEach(c => {
                if (entry[c.id] && entry[c.id].rating > 0) {
                    cats[c.id].count++;
                }
            });
        }
    }

    const avgEnergy = daysWithData ? (totalEnergy / daysWithData).toFixed(1) : 0;
    
    container.innerHTML = `
        <div class="review-header">
            <h2>${t('monthly_review_title')}</h2>
            <span class="review-subtitle">${monthTitle}</span>
        </div>

        <div class="card glass-card">
            <h3 class="card-title-center">${t('monthly_avg_energy')}</h3>
            <div class="monthly-energy-hero">
                <div class="big-energy-val">${avgEnergy}</div>
                <div class="energy-unit">/ 5.0</div>
            </div>
            <div class="energy-trend-bar">
                <div class="trend-fill" data-width="${(avgEnergy/5)*100}%"></div>
            </div>
        </div>

        <div class="monthly-grid-summary">
            ${Object.keys(cats).map((k, index) => {
                const c = cats[k];
                const pct = ((c.count / daysInMonth) * 100).toFixed(0);
                const staggerClass = index < 6 ? `stagger-${index + 1}` : '';
                return `
                    <div class="card glass-card mini-stats-card ${staggerClass}">
                        <div class="mini-stats-val" style="color: ${c.color}">${pct}%</div>
                        <div class="mini-stats-label">${c.name}</div>
                        <div class="mini-stats-sub">${c.count} / ${daysInMonth} ${STATE.settings.lang === 'uz' ? 'kun' : 'дн'}</div>
                    </div>
                `;
            }).join('') || ''}
        </div>

        <div class="review-summary-box">
            <h4>${t('monthly_summary_title')}</h4>
            <p>${daysWithData < 10 ? t('low_data_msg') : 
               avgEnergy >= 3.5 ? t('stable_month_msg') : t('weak_month_msg')}</p>
        </div>
    `;
}

window.setReviewPeriod = (period) => {
    STATE.reviewPeriod = period;
    const tw = document.getElementById('toggle-weekly');
    const tm = document.getElementById('toggle-monthly');
    if(tw) tw.classList.toggle('active', period === 'weekly');
    if(tm) tm.classList.toggle('active', period === 'monthly');
    renderReview();
    vibrate();
};

function renderReview() {
    if (STATE.reviewPeriod === 'weekly') renderWeeklyReview();
    else renderMonthlyReview();
}

window.selectDate = (dateStr) => {
    // Split YYYY-MM-DD to avoid timezone shifts
    const [y, m, d] = dateStr.split('-').map(Number);
    STATE.currentDate = new Date(y, m - 1, d);
    renderCalendar();
    renderContent();
    updateUIForDate();
    vibrate();
};

function generateEnergyRadios(currentVal) {
    let html = '<div style="display: flex; justify-content: space-between; padding: 10px 0;">';
    for(let i=1; i<=5; i++) {
        const active = i <= currentVal 
            ? 'opacity: 1; transform: scale(1.15); filter: drop-shadow(0 2px 4px rgba(255, 215, 0, 0.4));' 
            : 'opacity: 0.3; filter: grayscale(1);';
        html += `
            <div onclick="updateEnergy(${i})" style="font-size: 28px; cursor: pointer; transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); ${active} user-select: none;">
                ⚡
            </div>
        `;
    }
    html += '</div>';
    return html;
}

function renderCalendar() {
    if (!els.calendar) els.calendar = document.getElementById('calendar');
    const startOfWeek = getStartOfWeek(STATE.currentDate);
    const days = t('weekdays_short');
    let html = `<div class="calendar-strip">`;
    for (let i = 0; i < 7; i++) {
        const d = new Date(startOfWeek);
        d.setDate(d.getDate() + i);
        const dateKey = formatDateKey(d);
        const dayNum = d.getDate();
        const isActive = dateKey === formatDateKey(STATE.currentDate);
        const hasData = hasEntryData(dateKey);
        
        html += `
            <div class="day-item ${isActive ? 'active' : ''}" onclick="selectDate('${dateKey}')">
                <span class="day-name">${days[i]}</span>
                <span class="day-number">${dayNum}</span>
                ${hasData ? '<div class="data-dot" style="width:4px; height:4px; background: white; border-radius:50%; margin-top:2px;"></div>' : ''}
            </div>
        `;
    }
    html += `</div>`;
    els.calendar.innerHTML = html;
}

function updateUIForDate() {
    renderMood();
    
    const entry = getEntry(formatDateKey(STATE.currentDate));
    const focusInput = document.getElementById('daily-focus');
    if (focusInput) {
        focusInput.value = entry.focus || '';
        autoResize(focusInput);
    }
}
