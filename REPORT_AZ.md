# Gübrə.az — Playwright qəbul testlərinin hesabatı

**Tarix:** 22.12.2026

**Mühit:** https://test.gubre.az

**Brauzerlər:** Desktop Chromium və Pixel 7 mobil Chromium emulyasiyası

**Mənbə:** 18.12.2026 tarixli qəbul meyarları sənədi

## Nəticə

| Test qrupu | Keçdi | Uğursuz | Cəmi |
|---|---:|---:|---:|
| Desktop qəbul ssenariləri | 16 | 3 | 19 |
| Mobil ssenarilər | 5 | 0 | 5 |
| **Cəmi** | **21** | **3** | **24** |

Təhvil üçün “0 xəta” şərti ödənmir.

## İşləyən və yoxlamadan keçənlər

- Ana səhifə, məhsullar, gübrələr, kataloq, əlaqə, regional bölmələr, fermer kartı, səyyar satış, aqronom məsləhəti, səbət və giriş səhifələri birbaşa URL ilə `200` qaytarır; hər birində bir `H1`, dil və canonical mövcuddur.
- Ana səhifədə bir `H1` var; daxili keçidlər `#/` formatında deyil.
- Səbət və hesabın giriş/qeydiyyat səhifələri `noindex`-dir.
- Naməlum URL `404` və `noindex` qaytarır.
- HSTS başlığı mövcuddur.
- 360, 390, 768, 1366 və 1920 px sınaq enlərində ana səhifədə üfüqi daşma aşkarlanmadı; Pixel 7 emulyasiyasında 5 səhifədə daşma yoxdur.

## Uğursuz yoxlamalar

| Meyar | Nəticə və sübut |
|---|---|
| G22 — sitemap və noindex | Sitemap-da indekslənməməli 5 URL tapıldı: `/hesabim`, `/odenish-xeta`, `/ugurlu-sifarish`, `/qeydiyyatsiz-ugurlu-sifarish`, `/ugurlu-qeydiyyat`. |
| G24 — səhifələnmənin canonical-ı | `/mehsullar?page=2` öz canonical-ını deyil, `https://test.gubre.az/mehsullar` ünvanını göstərir. |
| G24 — mövcud olmayan səhifə | `/mehsullar?page=999` üçün `404` əvəzinə `200` qaytarılır. |

## Əhatə olunmayan yoxlamalar

Real sifariş/səbət dəyişikliyi, ödəniş, login rolları, form göndərişi, fayl yükləmə, dəyişiklik yaradan təhlükəsizlik sınaqları, deploy/rollback və server logları yoxlanılmayıb. Dizayn nümunələri ilə pixel-səviyyəli vizual müqayisə aparılmayıb. Lighthouse/load-test və real istifadəçi LCP/INP/CLS ölçüləri aparılmayıb — **No data**. Pixel emulyasiyası real Android/iPhone, Firefox və Edge yoxlamasını əvəz etmir.

## Yenidən işə salma

```powershell
npm test
npx playwright show-report
```
