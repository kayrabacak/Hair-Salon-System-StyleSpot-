# StyleSpot - Kuaför Randevu Sistemi

StyleSpot, kullanıcıların kuaför ve güzellik salonlarından kolayca randevu almasını sağlayan, React Native ve Expo ile geliştirilmiş modern bir mobil uygulamadır.

## 📱 Özellikler

Proje aşağıdaki temel özellikleri içerir:

*   **Kullanıcı Girişi & Kayıt:** Firebase Authentication ile güvenli giriş.
*   **Dükkan Listeleme:** Yakındaki kuaförleri ve salonları listeleme.
*   **Detaylı Görüntüleme:** Dükkanların hizmetlerini, fiyatlarını ve çalışanlarını inceleme.
*   **Randevu Alma:** Uygun tarih ve saatleri seçerek randevu oluşturma.
*   **Ödeme Sistemi:** Seçilen hizmetler için ödeme simülasyonu.
*   **Randevularım:** Geçmiş ve gelecek randevuları görüntüleme.

## 🛠️ Teknolojiler

*   **React Native** & **Expo** (Mobil Uygulama Çatısı)
*   **Firebase** (Authentication, Firestore Database)
*   **React Navigation** (Sayfa Geçişleri ve Navigasyon)
*   **React Native Paper** (UI Bileşenleri)
*   **React Native Maps** (Harita Entegrasyonu)

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin:

### 1. Projeyi Klonlayın

```bash
git clone https://github.com/kayrabacak/Hair-Salon-System-StyleSpot-.git
cd StyleSpot
```

### 2. Bağımlılıkları Yükleyin

```bash
npm install
```

### 3. Ortam Değişkenlerini Ayarlayın (.env)

Projenin kök dizininde bir `.env` dosyası oluşturun ve Firebase yapılandırma bilgilerinizi aşağıdaki formatta ekleyin. Bu bilgiler Firebase konsolunuzdan alınabilir.

```env
EXPO_PUBLIC_FIREBASE_API_KEY=Sizin_API_Anahtariniz
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=sizin-app.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=sizin-proje-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=sizin-app.firebasestorage.app
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef123456
EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID=G-ABCDEF123
```

> **Not:** `.env` dosyası güvenlik nedeniyle GitHub'a gönderilmemiştir. Kendi Firebase projenizi oluşturup bu bilgileri girmelisiniz.

### 4. Uygulamayı Başlatın

```bash
npx expo start
```

*   **Mobil Cihazda:** Expo Go uygulamasını telefonunuza indirin ve terminaldeki QR kodu taratın.
*   **Emülatörde:** Android Studio veya Xcode emülatörlerini kullanarak çalıştırın (`a` veya `i` tuşuna basın).

## 📂 Proje Yapısı

```
StyleSpot/
├── src/
│   ├── components/    # Bileşenler (ShopCard vb.)
│   ├── screens/       # Ekranlar (Login, Home, Booking vb.)
├── firebaseConfig.js  # Firebase ayarları
├── App.js             # Ana uygulama dosyası ve navigasyon
├── app.json           # Expo yapılandırması
└── package.json       # Bağımlılıklar
```


## 🤝 Contributing
Contributions are welcome! Please fork the repository and submit a pull request.

## 📝 License
This project is licensed under the MIT License.

