# Görev Yöneticisi

React, TypeScript, Tailwind CSS ve LocalStorage kullanılarak geliştirilmiş görev yönetimi (TODO) uygulaması.

## Özellikler

- **Ekle:** Yeni görev oluşturma
- **Listeleme:** Görevleri LocalStorage üzerinden listeleme
- **Güncelleme:** Görev metnini düzenleme ve tamamlanma durumunu değiştirme
- **Silme:** Görevi listeden kaldırma

## Proje Yapısı

```text
src/
├── Components/
│   ├── TodoForm.tsx
│   ├── TodoItem.tsx
│   └── TodoList.tsx
├── Interfaces/
│   └── todo.ts
├── Pages/
│   └── TodoPage.tsx
├── App.tsx
├── index.css
└── main.tsx
```

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

## Build ve Netlify Yayını

```bash
npm run build
```

- Build komutu: `npm run build`
- Yayın klasörü: `dist`

## Ekran Görüntüsü

![Görev Yöneticisi Ekran Görüntüsü](./screenshots/ekran-goruntusu.png)
