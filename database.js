const AppData = {
    segments: ["Binek Araç", "Hafif Ticari", "Motosiklet", "Ağır Ticari"],
    
    // 1. DEĞİŞİKLİK: Markalar artık segmentlere göre gruplandı
    brands: {
        "Binek Araç": ["Volkswagen", "BMW", "Mercedes-Benz", "Audi", "Toyota", "Renault"],
        "Hafif Ticari": ["Ford", "Fiat", "Volkswagen", "Renault"],
        "Motosiklet": ["Honda", "Yamaha", "Kawasaki", "Suzuki"],
        "Ağır Ticari": ["Mercedes-Benz", "Volvo", "Scania", "Ford Trucks"]
    },
    
    // Modeller kısmı aynı kalıyor
    models: {
        "Volkswagen": ["Golf", "Polo", "Passat", "Tiguan"],
        "BMW": ["3 Serisi", "5 Serisi", "1 Serisi", "X5"],
        // ... diğer markalar
    },

    years: ["2026", "2025", "2024", "2023", "2022", "2021", "2020"],
    
    // 2. DEĞİŞİKLİK: Motorlara "brand" (marka) ve "model" etiketleri eklendi
    engines: [
        { 
            brand: "BMW",               // Hangi marka?
            model: "3 Serisi",          // Hangi model?
            name: "320i 1.6 (Benzinli)", 
            carImage: "bmw-320i.png",        
            oil: "Shell Helix Ultra 5W-30", 
            oilImage: "helix-ultra.png",     
            capacity: "4.5 Litre", 
            interval: "15.000 KM / 1 Yıl", 
            desc: "PurePlus Teknolojili Tam Sentetik" 
        },
        { 
            brand: "Volkswagen",        // Hangi marka?
            model: "Golf",              // Hangi model?
            name: "1.4 TSI 150 PS", 
            carImage: "1.webp", 
            oil: "Shell Helix HX8 5W-40", 
            oilImage: "3.webp",        
            capacity: "4.3 Litre", 
            interval: "15.000 KM / 1 Yıl", 
            desc: "Gelişmiş Sentetik Motor Yağı" 
        }
    ]
};