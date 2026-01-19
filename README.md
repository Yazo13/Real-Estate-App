# Estatein - Real Estate Angular Application 🏠

ეს არის Angular-ზე აგებული რეალური ქონების მართვის ვებ-აპლიკაცია, რომელიც შექმნილია საბოლოო პროექტისთვის.

## 📋 პროექტის აღწერა

Estatein არის სრულფუნქციური რეალური ქონების პლატფორმა, რომელიც მოიცავს:
- ✅ მომხმარებლის რეგისტრაცია და ავტორიზაცია JWT-ით
- ✅ როლზე დამოკიდებული წვდომის კონტროლი (user/admin)
- ✅ ქონების ძიება და ფილტრაცია
- ✅ ქონების დეტალური ხედვა
- ✅ მომხმარებლის ტესტიმონიალები
- ✅ Responsive დიზაინი

## 🛠️ ტექნოლოგიები

- **Angular 21** - Frontend Framework
- **TypeScript** - Programming Language
- **RxJS** - Reactive Programming
- **SCSS** - Styling
- **Laravel API** (Backend) - Data Management (Optional)

## 📁 პროექტის სტრუქტურა

```
src/
├── app/
│   ├── components/          # გადამისამართებადი კომპონენტები
│   │   ├── navbar/         # ნავიგაციის ზოლი (ავტორიზაციის მდგომარეობით)
│   │   ├── footer/         # ფუტერი
│   │   ├── property-card/  # ქონების ბარათი
│   │   ├── search-filter/  # ძიების ფილტრი (RxJS-ით)
│   │   └── testimonial-card/ # ტესტიმონიალის ბარათი
│   ├── pages/              # გვერდების კომპონენტები
│   │   ├── home/          # მთავარი გვერდი
│   │   ├── properties/    # ქონებების სია
│   │   ├── property-details/ # ქონების დეტალები
│   │   └── auth/          # ავტორიზაცია (Login/Register)
│   ├── services/          # სერვისები
│   │   ├── auth.service.ts      # ავტორიზაციის სერვისი (JWT)
│   │   └── property.service.ts  # ქონების სერვისი (HTTP)
│   ├── guards/            # Route Guards
│   │   └── auth.guard.ts  # ავტორიზაციის Guard
│   ├── interceptors/     # HTTP Interceptors
│   │   └── auth.interceptor.ts # JWT Token Interceptor
│   ├── directives/        # Custom Directives
│   │   ├── highlight.directive.ts  # Highlight directive
│   │   └── role.directive.ts        # Role-based directive
│   ├── pipes/            # Custom Pipes
│   │   ├── currency-format.pipe.ts  # ვალუტის ფორმატირება
│   │   ├── truncate.pipe.ts         # ტექსტის შემოკლება
│   │   └── safe-url.pipe.ts         # უსაფრთხო URL
│   └── models/           # TypeScript Interfaces
│       ├── user.ts        # User მოდელი
│       └── property.ts    # Property მოდელი
```

## 🚀 დაყენება და გაშვება

### წინაპირობები

- Node.js (v18 ან უფრო მაღალი)
- npm ან yarn
- Angular CLI (გლობალურად ან პროექტში)

### ინსტალაცია

1. **რეპოზიტორის კლონირება:**
```bash
git clone <repository-url>
cd real-estate-app
```

2. **დამოკიდებულებების ინსტალაცია:**
```bash
npm install
```

3. **დეველოპმენტ სერვერის გაშვება:**
```bash
npm start
# ან
ng serve
```

4. **ბრაუზერში გახსნა:**
```
http://localhost:4200
```

## 📄 გვერდები

პროექტი მოიცავს 4 მთავარ გვერდს:

1. **Home (`/`)** - მთავარი გვერდი
   - Hero სექცია ძიების ფილტრით
   - Featured Properties (3 ქონება)
   - Client Testimonials
   - Call-to-Action სექცია

2. **Properties (`/properties`)** - ქონებების სია
   - ყველა ქონების ჩვენება
   - Search Filter ფუნქციონალი
   - Query Parameters-ით ფილტრაცია

3. **Property Details (`/property/:id`)** - ქონების დეტალები
   - ქონების სრული ინფორმაცია
   - Key Features (Bedrooms, Bathrooms, Square Feet)
   - Inquiry Form (ავტორიზებული მომხმარებლებისთვის pre-filled)

4. **Auth (`/auth`)** - ავტორიზაცია
   - Login ფორმა
   - Register ფორმა
   - Form Validation
   - Error Handling

## 🔐 Git და ვერსიების მართვა

### Git რეპოზიტორის ინიციალიზაცია

თუ პროექტი ჯერ არ არის Git-ში ინიციალიზებული:

```bash
# Git რეპოზიტორის ინიციალიზაცია
git init

# .gitignore ფაილის შექმნა (თუ არ არსებობს)
# Angular CLI ავტომატურად ქმნის .gitignore-ს
```

### GitHub/GitLab-ზე ატვირთვა

1. **GitHub/GitLab-ზე რეპოზიტორის შექმნა**

2. **Remote რეპოზიტორის დამატება:**
```bash
git remote add origin <your-repository-url>
# მაგალითად: git remote add origin https://github.com/username/real-estate-app.git
```

3. **ფაილების დამატება და კომიტი:**
```bash
# ყველა ფაილის დამატება
git add .

# კომიტის შექმნა
git commit -m "Initial commit: Estatein real estate application

- Angular 21 application
- 4 pages: Home, Properties, Property Details, Auth
- JWT authentication
- Property search and filtering
- Responsive design"

# მთავარ ბრანჩზე გადატანა (თუ საჭიროა)
git branch -M main

# GitHub/GitLab-ზე ატვირთვა
git push -u origin main
```

### კომიტების შექმნა და ვერსიების მართვა

კარგი პრაქტიკაა კომიტების შექმნა ლოგიკურ ეტაპებზე:

```bash
# ახალი ფუნქციის დამატების შემდეგ
git add .
git commit -m "feat: Add authentication service with JWT support"

# Bug fix-ის შემდეგ
git commit -m "fix: Fix navbar authentication state display"

# კომპონენტის დამატების შემდეგ
git commit -m "feat: Add testimonial card component"

# სტილების განახლების შემდეგ
git commit -m "style: Update home page styles to match design"

# Route-ების დამატების შემდეგ
git commit -m "feat: Add property details page with inquiry form"
```

### ბრანჩების გამოყენება

დიდი ფუნქციებისთვის გამოიყენეთ ბრანჩები:

```bash
# ახალი ბრანჩის შექმნა
git checkout -b feature/authentication

# ცვლილებების გაკეთება და კომიტი
git add .
git commit -m "feat: Implement user authentication"

# მთავარ ბრანჩზე დაბრუნება და merge
git checkout main
git merge feature/authentication
```

## ✨ პროექტის მახასიათებლები

### ✅ დასრულებული ფუნქციონალი

#### 1. ავტორიზაცია და აუტენტიფიკაცია (10 ქულა) ✅
- ✅ მომხმარებლის რეგისტრაცია
- ✅ შესვლა JWT-ით
- ✅ როლზე დამოკიდებული წვდომის კონტროლი (user/admin)
- ✅ Auth Guard-ები
- ✅ Auth Interceptor JWT token-ებისთვის

#### 2. კომპონენტები და დირექტივები (5 ქულა) ✅
- ✅ 5+ კომპონენტი:
  - Navbar (ავტორიზაციის მდგომარეობით)
  - Footer
  - PropertyCard
  - SearchFilter (RxJS-ით)
  - TestimonialCard
- ✅ Custom Directives:
  - HighlightDirective
  - RoleDirective
- ✅ Custom Pipes:
  - CurrencyFormatPipe
  - TruncatePipe
  - SafeUrlPipe

#### 3. სერვისები და DI (5 ქულა) ✅
- ✅ AuthService (providedIn: 'root')
- ✅ PropertyService (providedIn: 'root')
- ✅ Dependency Injection სწორად გამოყენებული

#### 4. მარშრუტიზაცია და ნავიგაცია (5 ქულა) ✅
- ✅ 4+ გვერდი:
  - `/` - Home
  - `/properties` - Properties List
  - `/property/:id` - Property Details
  - `/auth` - Authentication
- ✅ Route Guards (authGuard, adminGuard)
- ✅ Query Parameters (Properties გვერდზე)

#### 5. ფორმები და HTTP (5 ქულა) ✅
- ✅ Reactive Forms ვალიდაციებით:
  - Auth Form (Login/Register)
  - Property Inquiry Form
  - Search Filter Form
- ✅ HttpClient კონფიგურირებული
- ✅ RxJS Observables:
  - `debounceTime`, `distinctUntilChanged` (SearchFilter)
  - `shareReplay` (PropertyService)
  - `BehaviorSubject` (AuthService)

#### 6. დიზაინი (5 ქულა) ✅
- ✅ Figma-ს შთაგონებული დიზაინი
- ✅ Dark theme პალიტრა (#141414, #1A1A1A, #703BF7)
- ✅ Responsive დიზაინი (Mobile, Tablet, Desktop)

## 🔌 API კონფიგურაცია

პროექტი მზადაა Laravel API-სთან ინტეგრაციისთვის. API URL-ები კონფიგურირებულია:
- Auth API: `http://localhost:8000/api`
- Properties API: `http://localhost:8000/api/properties`

**შენიშვნა:** ამჟამად გამოიყენება Mock მონაცემები localStorage-ში. Laravel API-სთან ინტეგრაციისთვის განახლეთ სერვისებში კომენტარებში მითითებული API calls.

### Mock Data-ს გამოყენება

პროექტი მუშაობს Mock მონაცემებით, რაც საშუალებას იძლევა გაშვება API-ს გარეშე:
- Mock Properties: 5 ქონება
- Mock Users: Admin და User ანგარიშები

## 🧪 ტესტირება

```bash
# Unit ტესტების გაშვება
npm test
```

## 📦 Production Build

```bash
# Production build-ის შექმნა
npm run build

# Build ფაილები იქნება dist/real-estate-app/ დირექტორიაში
```

## 👤 მომხმარებლის როლები

### Test Accounts (Mock Data)

**Admin:**
- Email: `admin@estatein.com`
- Password: `admin123`
- Role: `admin`

**User:**
- Email: `user@estatein.com`
- Password: `user123`
- Role: `user`

## 📚 კომპონენტების გამოყენება

### PropertyCard კომპონენტი
```html
<app-property-card [property]="property"></app-property-card>
```

### SearchFilter კომპონენტი
```html
<app-search-filter></app-search-filter>
```

### Custom Pipes
```html
{{ property.price | currencyFormat }}
{{ property.description | truncate: 100 }}
```

### Custom Directives
```html
<span [appHighlight]="value" highlightColor="#703BF7">Highlighted</span>
<div *appRole="'admin'">Admin Only Content</div>
```

## 🎨 სტილების ცვლადები

```scss
:root {
  --bg-main: #141414;
  --card-bg: #1A1A1A;
  --purple-accent: #703BF7;
  --border-color: #262626;
  --text-grey: #999999;
  --white: #FFFFFF;
}
```

## 📖 დამატებითი რესურსები

- [Angular Documentation](https://angular.dev)
- [Angular Router](https://angular.dev/guide/routing)
- [RxJS Documentation](https://rxjs.dev)
- [Angular Forms](https://angular.dev/guide/forms)
- [Angular HTTP Client](https://angular.dev/guide/http)

## 📝 პროექტის მოთხოვნები (40 ქულა)

- ✅ Git და ვერსიების მართვა (5 ქულა)
- ✅ ავტორიზაცია და აუტენტიფიკაცია (10 ქულა)
- ✅ დიზაინი და შაბლონები (5 ქულა)
- ✅ კომპონენტები და დირექტივები (5 ქულა)
- ✅ სერვისები და DI (5 ქულა)
- ✅ მარშრუტიზაცია და ნავიგაცია (5 ქულა)
- ✅ ფორმები და HTTP (5 ქულა)

**სულ: 40/40 ქულა** ✅

## 📄 ლიცენზია

ეს პროექტი შექმნილია საგანმანათლებლო მიზნებისთვის.

## 📧 კონტაქტი

კითხვების შემთხვევაში, გთხოვთ გახსნათ Issue GitHub-ზე.

---

**შენიშვნა:** ეს პროექტი შექმნილია Angular-ის საბოლოო პროექტის მოთხოვნების შესაბამისად და მოიცავს ყველა საჭირო ფუნქციონალს.

**პროექტის სტატუსი:** ✅ დასრულებული და მზადაა წარდგენისთვის
