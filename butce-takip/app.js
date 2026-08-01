/* ==========================================================================
   1. DOM ELEMANLARININ SEÇİLMESİ (JavaScript - HTML Bağlantısı)
   ========================================================================== */
const balanceEl = document.getElementById('balance');               // Net Bakiye Metni
const totalIncomeEl = document.getElementById('total-income');       // Toplam Gelir Metni
const totalExpenseEl = document.getElementById('total-expense');     // Toplam Gider Metni
const form = document.getElementById('transaction-form');            // Veri Giriş Formu
const descriptionInput = document.getElementById('description');    // Form Açıklama Kutusu
const amountInput = document.getElementById('amount');              // Form Miktar Kutusu
const typeInput = document.getElementById('type');                  // Form Tür Seçim Kutusu
const categoryInput = document.getElementById('category');          // Form Kategori Seçim Kutusu
const transactionListEl = document.getElementById('transaction-list'); // İşlem Listesi (UL)
const noTransactionsEl = document.getElementById('no-transactions'); // "İşlem Yok" Görseli
const filterBtns = document.querySelectorAll('.filter-btn');        // Filtreleme Butonları
const chartSvg = document.getElementById('chart-svg');              // SVG Grafik Alanı
const chartPercentEl = document.getElementById('chart-total-percent'); // Grafik İçi Yüzde
const chartLegendEl = document.getElementById('chart-legend');      // Grafik Altı Açıklamaları

/* ==========================================================================
   2. UYGULAMA DURUMU (State Management)
   ========================================================================== */
// localStorage'da kayıtlı veri varsa okur, yoksa boş bir dizi oluşturur (Data Persistence)
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let currentFilter = 'all'; // Aktif filtre durumu ('all', 'income', 'expense')

// Grafik kategorileri için sabit renkler (SVG çizerken bu renkleri kullanacağız)
const categoryColors = {
    'Fatura': '#ff9f43',   // Turuncu
    'Gıda': '#20c997',     // Yeşil/Turkuaz
    'Kira': '#0d6efd',     // Mavi
    'Eğlence': '#9c27b0',  // Mor
    'Ulaşım': '#0dcaf0',   // Açık Mavi
    'Diğer': '#6c757d',    // Gri
    'Maaş': '#198754'      // Koyu Yeşil
};

/* ==========================================================================
   3. İŞ MANTIĞI FONKSİYONLARI (Core Logic)
   ========================================================================== */

/**
 * Yeni işlem ekleme fonksiyonu (Form gönderildiğinde çalışır)
 */
function addTransaction(e) {
    e.preventDefault(); // Sayfanın yenilenmesini engeller

    // Formdan gelen değerleri alıp uygun veri tiplerine dönüştürüyoruz
    const desc = descriptionInput.value.trim();
    const amt = parseFloat(amountInput.value);
    const type = typeInput.value;
    const cat = categoryInput.value;

    // Yeni işlem nesnesi (Her işlemin benzersiz bir ID'si olması için Date.now() kullanıyoruz)
    const transaction = {
        id: Date.now(),
        description: desc,
        amount: amt,
        type: type,
        category: cat
    };

    // State'e ekle
    transactions.push(transaction);

    // Güncelleme İşlemleri
    updateLocalStorage(); // Tarayıcı hafızasını güncelle
    updateUI();           // Arayüzü yeniden çiz

    // Formu sıfırla ve açıklamaya odaklan
    form.reset();
    descriptionInput.focus();
}

/**
 * Belirli bir işlemi ID'sine göre silen fonksiyon
 */
function deleteTransaction(id) {
    // Tıklanan ID dışındaki tüm işlemleri filtreleyip yeni bir dizi oluşturuyoruz
    transactions = transactions.filter(t => t.id !== id);

    // Güncelleme İşlemleri
    updateLocalStorage(); // Tarayıcı hafızasını güncelle
    updateUI();           // Arayüzü yeniden çiz
}

/**
 * LocalStorage veri kalıcılığı güncelleme fonksiyonu
 */
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

/**
 * Toplam Gelir, Gider ve Net Bakiye kartlarını hesaplayıp güncelleyen fonksiyon
 */
function updateValues() {
    // 1. Gelirlerin Toplamı
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    // 2. Giderlerin Toplamı
    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    // 3. Net Bakiye
    const balance = income - expense;

    // Arayüzü Formatlayarak Yazdırıyoruz (Türk Lirası formatı)
    balanceEl.textContent = formatCurrency(balance);
    totalIncomeEl.textContent = formatCurrency(income);
    totalExpenseEl.textContent = formatCurrency(expense);

    // Net Bakiye eksiye düştüyse rengini kırmızı yap, artıdaysa koyu gri yap
    if (balance < 0) {
        balanceEl.style.color = '#ef4444';
    } else {
        balanceEl.style.color = 'var(--text-primary)';
    }
}

/**
 * Parasal değerleri Türkçe formatta (₺1.250,50) çıktı veren yardımcı fonksiyon
 */
function formatCurrency(num) {
    return '₺' + num.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/* ==========================================================================
   4. ARAYÜZÜ ÇİZEN DİNAMİK FONKSİYONLAR (DOM Rendering)
   ========================================================================== */

/**
 * İşlem listesini (HTML listesi) filtreye göre arayüze basan fonksiyon
 */
function renderList() {
    // Önce listenin içini tamamen boşaltıyoruz
    transactionListEl.innerHTML = '';

    // Seçili filtreye göre listeyi filtreliyoruz
    const filtered = transactions.filter(t => {
        if (currentFilter === 'income') return t.type === 'income';
        if (currentFilter === 'expense') return t.type === 'expense';
        return true; // 'all' ise hepsini getir
    });

    // Eğer gösterilecek işlem yoksa "Boş Durum" mesajını göster, varsa gizle
    if (filtered.length === 0) {
        noTransactionsEl.style.display = 'flex';
        transactionListEl.style.display = 'none';
    } else {
        noTransactionsEl.style.display = 'none';
        transactionListEl.style.display = 'block';

        // Filtrelenmiş her bir işlemi HTML'e dinamik olarak ekle
        filtered.forEach(t => {
            const li = document.createElement('li');
            
            // İşlem türüne göre uygun CSS sınıfını atıyoruz (yeşil veya kırmızı çerçeve için)
            li.className = `transaction-item ${t.type === 'income' ? 'income-item' : 'expense-item'}`;

            // Kategoriye uygun FontAwesome ikonunu belirliyoruz
            let iconClass = 'fa-tag';
            if (t.category === 'Fatura') iconClass = 'fa-file-invoice-dollar';
            else if (t.category === 'Gıda') iconClass = 'fa-basket-shopping';
            else if (t.category === 'Kira') iconClass = 'fa-house-chimney';
            else if (t.category === 'Eğlence') iconClass = 'fa-gamepad';
            else if (t.category === 'Ulaşım') iconClass = 'fa-car-side';
            else if (t.category === 'Maaş') iconClass = 'fa-briefcase';

            // Liste öğesinin (li) iç şablonunu oluşturuyoruz
            li.innerHTML = `
                <div class="item-left">
                    <div class="category-icon-wrapper">
                        <i class="fa-solid ${iconClass}"></i>
                    </div>
                    <div class="item-info">
                        <span class="item-title">${t.description}</span>
                        <span class="item-cat">${t.category}</span>
                    </div>
                </div>
                <div class="item-right">
                    <span class="item-amount">${t.type === 'income' ? '+' : '-'}${formatCurrency(t.amount)}</span>
                    <button class="btn-delete" onclick="deleteTransaction(${t.id})">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
            // UL elemanının en üstüne ekle (Son eklenen en üstte görünür)
            transactionListEl.appendChild(li);
        });
    }
}

/* ==========================================================================
   5. DİNAMİK SVG DONUT GRAFİĞİ ÇİZİM ALGORİTMASI
   ========================================================================== */

/**
 * Giderleri kategorilere göre gruplayıp SVG ile grafik oluşturan fonksiyon
 */
function updateChart() {
    // Grafik alanındaki eski dinamik çemberleri temizle (Sadece ilk statik gri arka plan çemberi kalsın)
    const dynamicCircles = chartSvg.querySelectorAll('.dynamic-circle');
    dynamicCircles.forEach(c => c.remove());

    // Sadece gider işlemlerini filtrele
    const expenses = transactions.filter(t => t.type === 'expense');
    const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);

    // Gelire göre toplam gider oranını hesapla (Örn: 10k gelirin 4k'sı harcandıysa %40)
    let totalExpensePercent = 0;
    if (totalIncome > 0) {
        totalExpensePercent = Math.min(Math.round((totalExpense / totalIncome) * 100), 100);
    } else if (totalExpense > 0) {
        totalExpensePercent = 100; // Gelir girilmeden sadece gider girildiyse %100 göster
    }
    chartPercentEl.textContent = `${totalExpensePercent}%`;

    // Eğer hiç gider yoksa grafik altı açıklamaları temizle ve fonksiyondan çık
    if (totalExpense === 0) {
        chartLegendEl.innerHTML = '<p class="no-data-msg">Henüz gider verisi girilmemiş.</p>';
        return;
    }

    // 1. Giderleri kategorilerine göre grupla ve toplam tutarlarını hesapla
    const categoryTotals = {};
    expenses.forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

    // 2. SVG Donut Grafik Çember Parametreleri
    const r = 70; // Yarıçap (Radius)
    const circumference = 2 * Math.PI * r; // Çevre uzunluğu (2 * 3.14 * 70 ≈ 439.82)
    let accumulatedPercent = 0; // Her çemberin nereden başlayacağını izleyen birikimli yüzde

    chartLegendEl.innerHTML = ''; // Açıklama alanını temizle

    // Kategorileri dönerek çember dilimlerini ve legend elemanlarını oluşturuyoruz
    Object.keys(categoryTotals).forEach(category => {
        const amount = categoryTotals[category];
        const percent = amount / totalExpense; // Bu kategorinin toplam harcamadaki payı

        const strokeColor = categoryColors[category] || '#6c757d';

        // --- SVG ÇEMBER DİLİMİ EKLEME ---
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('class', 'dynamic-circle');
        circle.setAttribute('cx', '90');
        circle.setAttribute('cy', '90');
        circle.setAttribute('r', r.toString());
        circle.setAttribute('fill', 'transparent');
        circle.setAttribute('stroke', strokeColor);
        circle.setAttribute('stroke-width', '15');
        
        // stroke-dasharray: Çemberin çevresi kadar çizgi çek (kesikli çizgi mantığı)
        circle.setAttribute('stroke-dasharray', circumference.toString());

        // stroke-dashoffset: Bu dilimin kaplayacağı alan kadar boşluk bırakıp kalanı çiz
        // offset = Çevre - (Yüzde * Çevre)
        const strokeDashoffset = circumference - (percent * circumference);
        circle.setAttribute('stroke-dashoffset', strokeDashoffset.toString());

        // transform: rotate: Çemberin başlangıç açısını ayarlıyoruz. 
        // Her yeni dilim, bir öncekinin bittiği açıdan (accumulatedPercent) başlar.
        const angle = (accumulatedPercent * 360) - 90; // -90 derece ekleyerek saat 12 yönünden başlatıyoruz
        circle.style.transformOrigin = '90px 90px';
        circle.style.transform = `rotate(${angle}deg)`;

        // Çemberi SVG'nin içine yerleştir
        chartSvg.appendChild(circle);

        // --- GRAFİK ALTI AÇIKLAMALARI (LEGEND) EKLEME ---
        const legendItem = document.createElement('div');
        legendItem.className = 'legend-item';
        legendItem.innerHTML = `
            <div class="legend-color" style="background-color: ${strokeColor}"></div>
            <span>${category} (%${Math.round(percent * 100)})</span>
        `;
        chartLegendEl.appendChild(legendItem);

        // Bir sonraki dilimin açısını hesaplamak için birikimli yüzdeyi güncelliyoruz
        accumulatedPercent += percent;
    });
}

/**
 * Arayüzdeki tüm dinamik alanları (kartlar, liste ve grafik) tek seferde tetikleyen ana fonksiyon
 */
function updateUI() {
    updateValues(); // Kart tutarlarını hesapla
    renderList();   // Listeyi çiz
    updateChart();  // Grafiği çiz
}

/* ==========================================================================
   6. EVENT LISTENERS (OLAY DİNLEYİCİLERİ)
   ========================================================================== */

// 1. Yeni işlem ekleme formunun dinlenmesi
form.addEventListener('submit', addTransaction);

// 2. Filtreleme Butonlarının Dinlenmesi
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Eski aktif sınıfını sil ve tıklanan butona aktif sınıfı ekle
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        // State'deki filtre değerini güncelle
        currentFilter = e.target.getAttribute('data-filter');

        // Arayüz listesini yeni filtreye göre tekrar çiz
        renderList();
    });
});

// 3. Uygulama ilk yüklendiğinde çalışacak başlangıç tetikleyicisi
document.addEventListener('DOMContentLoaded', () => {
    updateUI();
});