let currentStep = 1;
// Model state'e eklendi
let selections = { segment: '', brand: '', model: '', year: '', engine: '', oilData: null };

function slugify(text) {
    if(!text) return '';
    return text.toString().toLowerCase()
        .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i')
        .replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
        .replace(/\s+/g, '-').replace(/[^\w\-]+/g, '');
}

function initUI() {
    const segGrid = document.getElementById('segment-grid');
    segGrid.innerHTML = '';
    
    const segmentIcons = {
        "Binek Araç": `<svg class="seg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><path d="M9 17h6" /><circle cx="17" cy="17" r="2" /></svg>`,
        "Hafif Ticari": `<svg class="seg-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M3 4C1.34315 4 0 5.34315 0 7V14C0 15.3121 0.842366 16.4275 2.01581 16.8348C2.18436 18.6108 3.67994 20 5.5 20C7.26324 20 8.72194 18.6961 8.96456 17H15.0354C15.2781 18.6961 16.7368 20 18.5 20C20.3201 20 21.8156 18.6108 21.9842 16.8348C23.1576 16.4275 24 15.3121 24 14V11.6396C24 10.2096 22.9906 8.97832 21.5883 8.69787L18.6193 8.10405L16.9355 5.41C16.3873 4.53286 15.4259 4 14.3915 4H3ZM4 16.4361V16.5639C4.03348 17.3634 4.69224 18.0013 5.5 18.0013C6.30776 18.0013 6.96652 17.3634 7 16.5639V16.4361C6.96652 15.6366 6.30776 14.9987 5.5 14.9987C4.69224 14.9987 4.03348 15.6366 4 16.4361ZM5.5 13C6.8962 13 8.10145 13.8175 8.66318 15H15.3368C15.8985 13.8175 17.1038 13 18.5 13C19.8245 13 20.9771 13.7357 21.5716 14.8207C21.8306 14.64 22 14.3398 22 14V11.6396C22 11.1629 21.6635 10.7525 21.1961 10.659L17.901 10H13C11.8954 10 11 9.10457 11 8V6H3C2.44772 6 2 6.44772 2 7V14C2 14.3398 2.16945 14.64 2.42845 14.8207C3.02292 13.7357 4.17555 13 5.5 13ZM13 6V7C13 7.55228 13.4477 8 14 8H16.1958L15.2395 6.47C15.0568 6.17762 14.7363 6 14.3915 6H13ZM17 16.4361V16.5639C17.0335 17.3634 17.6922 18.0013 18.5 18.0013C19.3078 18.0013 19.9665 17.3634 20 16.5639V16.4361C19.9665 15.6366 19.3078 14.9987 18.5 14.9987C17.6922 14.9987 17.0335 15.6366 17 16.4361Z" fill="currentColor"/></svg>`,
        "Motosiklet": `<svg class="seg-icon" viewBox="0 0 48 48" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M38.5 35.5C36.0147 35.5 34 33.4853 34 31C34 28.5147 36.0147 26.5 38.5 26.5C40.9853 26.5 43 28.5147 43 31C43 33.4853 40.9853 35.5 38.5 35.5ZM38.5 38.5C34.3579 38.5 31 35.1421 31 31C31 26.8579 34.3579 23.5 38.5 23.5C42.6421 23.5 46 26.8579 46 31C46 35.1421 42.6421 38.5 38.5 38.5Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M29.4104 8.5862C29.2481 8.2292 28.8922 8 28.5 8H23.25C22.6977 8 22.25 8.44772 22.25 9C22.25 9.55228 22.6977 10 23.25 10H27.8561L37.5896 31.4138C37.8182 31.9166 38.411 32.1389 38.9138 31.9104C39.4166 31.6818 39.6389 31.089 39.4104 30.5862L29.4104 8.5862Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9.5 35.5C7.01472 35.5 5 33.4853 5 31C5 28.5147 7.01472 26.5 9.5 26.5C11.9853 26.5 14 28.5147 14 31C14 33.4853 11.9853 35.5 9.5 35.5ZM9.5 38.5C5.35786 38.5 2 35.1421 2 31C2 26.8579 5.35786 23.5 9.5 23.5C13.6421 23.5 17 26.8579 17 31C17 35.1421 13.6421 38.5 9.5 38.5Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M33.6441 20.7351C33.2217 20.3794 32.5908 20.4334 32.2351 20.8559L24.5348 30H9.5C8.94772 30 8.5 30.4477 8.5 31C8.5 31.5523 8.94772 32 9.5 32H25C25.295 32 25.5749 31.8698 25.7649 31.6442L33.7649 22.1442C34.1207 21.7217 34.0666 21.0909 33.6441 20.7351Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M23.7567 30.669L19.2567 25.669L20.7433 24.3311L25.2433 29.3311L23.7567 30.669Z" fill="currentColor"/><path d="M27.7764 15.5526C27.607 15.2138 27.2608 14.9998 26.882 14.9998H25.754C22.2362 14.9998 18.6312 16.2978 17.6032 19.662C17.5519 19.83 17.6775 19.9998 17.8532 19.9998H28.382C29.1254 19.9998 29.6088 19.2175 29.2764 18.5526L27.7764 15.5526Z" fill="currentColor"/><path d="M6 16.9998C6 16.4475 6.44772 15.9998 7 15.9998H11.5C11.8148 15.9998 12.1111 16.148 12.3 16.3998L13.8 18.3998C14.2944 19.0591 13.824 19.9998 13 19.9998H7C6.44772 19.9998 6 19.5521 6 18.9998V16.9998Z" fill="currentColor"/><path d="M35.3764 16.4408C35.1693 15.9231 35.4255 15.3362 35.9459 15.136L40.3561 13.4398C40.9469 13.2126 41.5974 13.5844 41.7015 14.2087L42.2729 17.637C42.3848 18.3086 41.8074 18.8933 41.1344 18.7897L36.5644 18.0866C36.2146 18.0328 35.9194 17.7982 35.7879 17.4697L35.3764 16.4408Z" fill="currentColor"/><path d="M26.5 23.4998C26.5 22.9475 26.0523 22.4998 25.5 22.4998H18.5C17.3954 22.4998 16.5 23.1452 16.5 24.2498C16.5 25.3544 17.3954 25.9998 18.5 25.9998H24.5C25.6046 25.9998 26.5 25.3544 26.5 24.2498V23.4998Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M41.2083 14.2912C41.1563 13.979 40.831 13.7931 40.5356 13.9067L36.1254 15.603C35.8652 15.703 35.7371 15.9965 35.8406 16.2553L36.2522 17.2842C36.3179 17.4485 36.4655 17.5658 36.6404 17.5927L41.2104 18.2958C41.5469 18.3476 41.8356 18.0553 41.7797 17.7194L41.2083 14.2912ZM40.1766 12.9734C41.0627 12.6326 42.0386 13.1903 42.1947 14.1268L42.7661 17.555C42.934 18.5625 42.0678 19.4395 41.0584 19.2842L36.4883 18.5811C35.9637 18.5004 35.5208 18.1485 35.3237 17.6556L34.9121 16.6267C34.6016 15.8503 34.9859 14.9698 35.7664 14.6696L40.1766 12.9734ZM17.125 19.5162C18.2532 15.8242 22.1707 14.5001 25.754 14.5001H26.882C27.4501 14.5001 27.9695 14.8211 28.2236 15.3293L29.7236 18.3293C30.2223 19.3266 29.497 20.5001 28.382 20.5001H17.8532C17.3415 20.5001 16.9755 20.0055 17.125 19.5162ZM18.1859 19.5001H28.382C28.7537 19.5001 28.9954 19.1089 28.8292 18.7765L27.3292 15.7765C27.2445 15.6071 27.0714 15.5001 26.882 15.5001H25.754C22.4209 15.5001 19.2368 16.6856 18.1859 19.5001ZM5.5 17.0001C5.5 16.1717 6.17157 15.5001 7 15.5001H11.5C11.9721 15.5001 12.4167 15.7224 12.7 16.1001L14.2 18.1001C14.2944 19.089 14.2361 20.5001 13 20.5001H7C6.17157 20.5001 5.5 19.8285 5.5 19.0001V17.0001ZM7 16.5001C6.72386 16.5001 6.5 16.724 6.5 17.0001V19.0001C6.5 19.2762 6.72386 19.5001 7 19.5001H13C13.412 19.5001 13.6472 19.0297 13.4 18.7001L11.9 16.7001C11.8056 16.5742 11.6574 16.5001 11.5 16.5001H7ZM16.7671 22.5756C17.235 22.1885 17.8545 22.0001 18.5 22.0001H25.5C26.3284 22.0001 27 22.6717 27 23.5001V24.2501C27 24.9504 26.7104 25.5295 26.2329 25.9246C25.765 26.3117 25.1455 26.5001 24.5 26.5001H18.5C17.8545 26.5001 17.235 26.3117 16.7671 25.9246C16.2896 25.5295 16 24.9504 16 24.2501C16 23.5498 16.2896 22.9707 16.7671 22.5756ZM17.4045 23.3461C17.1582 23.5499 17 23.8458 17 24.2501C17 24.6544 17.1582 24.9503 17.4045 25.1541C17.6604 25.3658 18.0409 25.5001 18.5 25.5001H24.5C24.9591 25.5001 25.3396 25.3658 25.5955 25.1541C25.8418 24.9503 26 24.6544 26 24.2501V23.5001C26 23.224 25.7761 23.0001 25.5 23.0001H18.5C18.0409 23.0001 17.6604 23.1344 17.4045 23.3461Z" fill="currentColor"/></svg>`,
        "Ağır Ticari": `<svg class="seg-icon" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M15.17 7.36 13 4.92a1.25 1.25 0 0 0-.94-.42h-2V2.75A1.25 1.25 0 0 0 8.82 1.5H1.76A1.25 1.25 0 0 0 .51 2.75v8.5a1.25 1.25 0 0 0 1.25 1.25h.33a2.07 2.07 0 0 0 2.13 2 2.08 2.08 0 0 0 2.14-2H10a2.07 2.07 0 0 0 2.13 2 2.08 2.08 0 0 0 2.14-2 1.26 1.26 0 0 0 1.2-1.25V8.19a1.22 1.22 0 0 0-.3-.83zM4.22 13.25a.82.82 0 0 1-.88-.75.82.82 0 0 1 .88-.75.83.83 0 0 1 .89.75.83.83 0 0 1-.89.75zm4.6-7.58v5.58H5.89a2.17 2.17 0 0 0-1.67-.75 2.17 2.17 0 0 0-1.66.75h-.8v-8.5h7.06zm1.25.08h2l1.44 1.63h-3.44zm2.08 7.5a.82.82 0 0 1-.88-.75.82.82 0 0 1 .88-.75.83.83 0 0 1 .89.75.83.83 0 0 1-.89.75zm0-2.75a2.17 2.17 0 0 0-1.66.75h-.42V8.62h4.17v2.63h-.42a2.17 2.17 0 0 0-1.67-.75z" fill="currentColor"/></svg>`
    };

    AppData.segments.forEach(seg => {
        const iconSvg = segmentIcons[seg] || ''; 
        
        segGrid.innerHTML += `
            <div class="card segment-card" onclick="selectSegment(this, '${seg}')">
                ${iconSvg}
                <span>${seg}</span>
            </div>`;
    });

    const brandGrid = document.getElementById('brand-grid');
    brandGrid.innerHTML = '';

    const yearList = document.getElementById('year-list');
    yearList.innerHTML = '';
    AppData.years.forEach(year => {
        yearList.innerHTML += `<div class="selector-option" onclick="selectOption('year', '${year}')">${year}</div>`;
    });

    const engineList = document.getElementById('engine-list');
    engineList.innerHTML = '';
}

// YENİ EKLENEN: Modelleri açılır pencereye listeleme fonksiyonu
function renderModels(brand) {
    const modelList = document.getElementById('model-list');
    modelList.innerHTML = '';
    const brandModels = AppData.models[brand] || ["Standart Model"];
    
    brandModels.forEach(model => {
        modelList.innerHTML += `<div class="selector-option" onclick="selectOption('model', '${model}')">${model}</div>`;
    });
}

// Seçilen Segmente göre Markaları listele
function renderBrands(segment) {
    const brandGrid = document.getElementById('brand-grid');
    brandGrid.innerHTML = '';
    
    // Eğer o segmente ait marka yoksa boş dizi döndür
    const segmentBrands = AppData.brands[segment] || []; 

    segmentBrands.forEach(brand => {
        let slug = slugify(brand);
        brandGrid.innerHTML += `
            <div class="card" onclick="selectBrand(this, '${brand}')">
                <img src="assets/logos/${slug}.png" alt="${brand}" onerror="this.style.display='none'">
                <span>${brand}</span>
            </div>`;
    });
}

// Seçilen Marka ve Modele göre Motorları listele
function renderEngines(brand, model) {
    const engineList = document.getElementById('engine-list');
    engineList.innerHTML = '';

    // Database'den sadece seçilen marka ve modele ait olan motorları filtrele
    const filteredEngines = AppData.engines.filter(e => e.brand === brand && e.model === model);

    if (filteredEngines.length === 0) {
        engineList.innerHTML = `<div style="padding: 20px; text-align: center; color: #aaa;">Bu model için henüz motor seçeneği eklenmemiş.</div>`;
        return;
    }

    filteredEngines.forEach(eng => {
        engineList.innerHTML += `<div class="selector-option" onclick="selectOption('engine', '${eng.name}')">${eng.name}</div>`;
    });
}

function updateShowroom() {
    document.getElementById('msg').classList.remove('active');
    document.getElementById('car-stage').style.display = 'none';
    document.getElementById('car-stage').classList.remove('active'); 
    document.getElementById('img-oil').classList.remove('active');
    
    const msg = document.getElementById('msg');
    const carStage = document.getElementById('car-stage');
    const carImg = document.getElementById('img-car');
    const brandImg = document.getElementById('img-brand-logo');
    const oilImg = document.getElementById('img-oil');

    if (currentStep === 1) {
        msg.innerText = "TARAMAYA HAZIR";
        msg.classList.add('active');
        document.getElementById('sr-title').innerText = "";
        document.getElementById('sr-sub').innerText = "LUBEMATCH PRO";
    } 
    else if (currentStep === 2) {
        if (selections.brand) {
            carStage.style.display = 'flex';
            carStage.classList.add('active'); 
            carImg.style.display = 'none'; 
            brandImg.src = `assets/logos/${slugify(selections.brand)}.png`;
            brandImg.style.display = 'block';
            brandImg.style.transform = 'scale(1.4)'; 
            
            document.getElementById('sr-title').innerText = selections.brand.toUpperCase();
            document.getElementById('sr-sub').innerText = "MARKA SEÇİLDİ";
        } else {
            msg.innerText = "LÜTFEN MARKA SEÇİNİZ";
            msg.classList.add('active');
            document.getElementById('sr-title').innerText = "MARKA BEKLENİYOR";
            document.getElementById('sr-sub').innerText = "ADIM 2";
        }
    } 
    else if (currentStep === 3) {
        carStage.style.display = 'flex';
        carStage.classList.add('active'); 
        
        if (!selections.engine) {
            carImg.style.display = 'none';
            brandImg.src = `assets/logos/${slugify(selections.brand)}.png`;
            brandImg.style.display = 'block';
            brandImg.style.transform = 'scale(1.4)';
            
            // Eğer model seçildiyse başlıkta göster
            let title = selections.brand.toUpperCase();
            if(selections.model) title += " " + selections.model.toUpperCase();
            document.getElementById('sr-title').innerText = title;
            document.getElementById('sr-sub').innerText = "MODEL, YIL VE MOTOR SEÇİNİZ";
        } else {
            carImg.src = `assets/cars/${selections.oilData.carImage}`;
            carImg.style.display = 'block';
            
            brandImg.src = `assets/logos/${slugify(selections.brand)}.png`;
            brandImg.style.display = 'none';
            brandImg.style.transform = 'scale(1)'; 
            
            document.getElementById('sr-title').innerText = selections.engine.toUpperCase();
            document.getElementById('sr-sub').innerText = selections.year + " MODEL";
        }
    } 
    else if (currentStep === 4) {
        carStage.style.display = 'none'; 
        carStage.classList.remove('active'); 
        
        oilImg.src = `assets/oils/${selections.oilData.oilImage}`;
        oilImg.classList.add('active'); 
        
        document.getElementById('sr-title').innerText = selections.oilData.oil.toUpperCase();
        document.getElementById('sr-sub').innerText = "SHELL TAVSİYESİ";

        document.getElementById('res-oil-name').innerText = selections.oilData.oil.toUpperCase();
        document.getElementById('res-oil-desc').innerText = selections.oilData.desc;
        document.getElementById('res-cap').innerText = selections.oilData.capacity;
        document.getElementById('res-interval').innerText = selections.oilData.interval;
    }
}

function selectSegment(card, name) {
    card.parentElement.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    selections.segment = name;
    
    // YENİ: Seçilen segmente göre markaları listele
    renderBrands(name);
    
    // Segment değiştiğinde sonraki adımları tamamen sıfırla
    selections.brand = ''; 
    selections.model = ''; 
    selections.year = ''; 
    selections.engine = ''; 
    selections.oilData = null;
    document.getElementById('trigger-model-val').innerText = "-";
    document.getElementById('trigger-year-val').innerText = "-";
    document.getElementById('trigger-engine-val').innerText = "-";

    checkNavButtons();
    setTimeout(nextScreen, 300);
}

function selectBrand(card, name) {
    card.parentElement.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    selections.brand = name;
    
    // Marka değişince Adım 3 verilerini temizle
    selections.model = ''; 
    selections.year = ''; 
    selections.engine = ''; 
    selections.oilData = null;
    document.getElementById('trigger-model-val').innerText = "-";
    document.getElementById('trigger-year-val').innerText = "-";
    document.getElementById('trigger-engine-val').innerText = "-";
    
    // Modelleri yükle
    renderModels(name);

    updateShowroom(); 
    checkNavButtons();
    setTimeout(nextScreen, 300);
}

function selectOption(type, value) {
    selections[type] = value;
    document.getElementById(`trigger-${type}-val`).innerText = value;
    
    // YENİ: Eğer "model" seçildiyse, o modele ait motor listesini oluştur
    if (type === 'model') {
        selections.engine = ''; // Önceki motor seçimini sıfırla
        selections.oilData = null;
        document.getElementById('trigger-engine-val').innerText = "-";
        renderEngines(selections.brand, value);
    }

    if (type === 'engine') {
        // YENİ: Artık motoru bulurken sadece ismine değil, markasına ve modeline de bakıyoruz
        selections.oilData = AppData.engines.find(e => 
            e.name === value && 
            e.brand === selections.brand && 
            e.model === selections.model
        );
    }
    
    updateShowroom(); 
    closeSelector(type);
    checkNavButtons();
}

function checkNavButtons() {
    document.getElementById('btn-back').disabled = (currentStep === 1);
    const nextBtn = document.getElementById('btn-next');
    if (currentStep === 1) nextBtn.disabled = !selections.segment;
    else if (currentStep === 2) nextBtn.disabled = !selections.brand;
    else if (currentStep === 3) {
        // Üç değerin de seçili olması zorunlu
        nextBtn.disabled = !(selections.model && selections.year && selections.engine);
        nextBtn.innerText = "YAĞI HESAPLA";
    } 
    else if (currentStep === 4) {
        nextBtn.innerText = "Yeniden Başla";
        nextBtn.disabled = false;
    }
}

function nextScreen() {
    if (currentStep === 4) {
        currentStep = 1;
        selections = { segment: '', brand: '', model: '', year: '', engine: '', oilData: null };
        document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
        document.getElementById('trigger-model-val').innerText = "-";
        document.getElementById('trigger-year-val').innerText = "-";
        document.getElementById('trigger-engine-val').innerText = "-";
        document.getElementById('btn-next').innerText = "Devam Et";
    } else {
        currentStep++;
    }
    document.querySelectorAll('.screen').forEach((s, idx) => s.classList.toggle('active', (idx + 1) === currentStep));
    updateShowroom();
    checkNavButtons();
}

function prevScreen() {
    if (currentStep > 1) { 
        currentStep--; 
        document.querySelectorAll('.screen').forEach((s, idx) => s.classList.toggle('active', (idx + 1) === currentStep)); 
        updateShowroom(); 
        checkNavButtons(); 
    }
}

function openSelector(type) {
    const el = document.getElementById(`overlay-${type}`);
    el.style.display = 'flex'; setTimeout(() => el.classList.add('open'), 10);
}
function closeSelector(type) {
    const el = document.getElementById(`overlay-${type}`);
    el.classList.remove('open'); setTimeout(() => el.style.display = 'none', 400);
}

// TEMA DEĞİŞTİRME FONKSİYONLARI
function toggleThemeMenu() {
    const menu = document.getElementById('theme-menu');
    menu.classList.toggle('open');
}
function switchUI(themeClass) {
    document.getElementById('app-body').className = themeClass;
    toggleThemeMenu();
}

window.onload = initUI;