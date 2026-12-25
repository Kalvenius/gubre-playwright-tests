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

## Səbət ssenarisini GitHub Actions-dan işə salmaq

GitHub-da **Actions → Gübrə.az sifarişə hazırlıq yoxlaması → Run workflow** seçin. Workflow yalnız `https://test.gubre.az` ünvanında işləyir; məhsulu səbətə əlavə edir, checkout formasının açıldığını yoxlayır və sifariş/ödəniş təsdiqindən əvvəl dayanır. Real sifariş və ödəniş göndərilmir. Hazırkı checkout-da kart sahələri yoxdur, yalnız nəğd ödəniş seçimidir.

İcra nəticəsi, Playwright HTML hesabatı və test artefaktları workflow tamamlandıqdan sonra Actions run səhifəsində mövcud olacaq. Workflow-u başlatmaq üçün GitHub hesabında repozitoriyaya uyğun icazə tələb olunur.

Ödənişdən əvvəlki checkout formasını kompüterinizdə açmaq üçün `npm run checkout:manual` işlədin. Bu, görünən Chrome pəncərəsində test məhsulunu səbətə əlavə edib checkout səhifəsinə keçir və orada gözləyir. Səhifəni yoxlayıb özünüz davam edə bilərsiniz; skript şəxsi məlumatları doldurmur və sifariş/ödəniş düyməsinə basmır. Hazırkı `test.gubre.az` checkout səhifəsində kart məlumatı sahələri yoxdur və yalnız nəğd ödəniş seçimi göstərilir. Real ödəniş üçün bu ssenaridən istifadə etməyin.
