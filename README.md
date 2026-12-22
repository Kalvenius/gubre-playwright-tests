# Gübrə.az Playwright qəbul testləri

Hədəf mühit: https://test.gubre.az

## Quraşdırma və icra

```powershell
npm install
npx playwright install chromium
npm test
npm run test:desktop
npm run test:mobile
npx playwright show-report
```

`BASE_URL` dəyişəni ilə başqa uyğun mühit seçilə bilər. Testlər əsasən oxu əməliyyatlarıdır; sifariş, ödəniş və real form göndərişi etmir.

Ətraflı Azərbaycan dilli nəticə `REPORT_AZ.md` faylındadır.
