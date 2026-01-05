# 🛠️ KKU Social - Tech Stack & Architecture

**ผู้พัฒนา:** นายจารุวิทย์ แสงแก้วสิริกุล (รหัสนักศึกษา: 653450086-7)

---

## 📋 ภาพรวมโปรเจกต์

**KKU Social** เป็นแอปพลิเคชันโซเชียลมีเดียสำหรับนักศึกษามหาวิทยาลัยขอนแก่น พัฒนาด้วย **Expo + React Native (TypeScript)** เชื่อมต่อกับ **CIS KKU Classroom API** สำหรับการยืนยันตัวตนและจัดการข้อมูล

---

## 🚀 Technology Stack

### **Frontend Framework**

| เทคโนโลยี | เวอร์ชัน | รายละเอียด |
|-----------|---------|------------|
| **React Native** | 0.81.4 | Cross-platform mobile framework |
| **React** | 19.1.0 | UI component library |
| **Expo** | 54.0.12 | Development platform & tooling |
| **TypeScript** | 5.9.2 | Type-safe JavaScript |

### **Navigation & Routing**

| เทคโนโลยี | เวอร์ชัน | รายละเอียด |
|-----------|---------|------------|
| **Expo Router** | 6.0.10 | File-based routing system |
| **React Native Screens** | 4.16.0 | Native navigation primitives |

### **UI & Styling**

| เทคโนโลยี | เวอร์ชัน | รายละเอียด |
|-----------|---------|------------|
| **Expo Linear Gradient** | 15.0.8 | Gradient backgrounds |
| **React Native Reanimated** | 4.1.1 | Animation library |
| **React Native Safe Area Context** | 5.6.0 | Safe area handling |
| **@expo/vector-icons (Ionicons)** | - | Icon library |

### **Data & API**

| เทคโนโลยี | เวอร์ชัน | รายละเอียด |
|-----------|---------|------------|
| **Axios** | 1.12.2 | HTTP client |
| **Expo Secure Store** | 15.0.7 | Secure token storage |

### **Backend API**

| ข้อมูล | รายละเอียด |
|--------|------------|
| **Base URL** | `https://cis.kku.ac.th/api/classroom` |
| **Authentication** | JWT Bearer Token |
| **API Key** | Required in `x-api-key` header |

---

## 📁 โครงสร้างโปรเจกต์

```
kku-social/
├── app/                          # Expo Router pages
│   ├── _layout.tsx               # Root layout (AuthProvider)
│   ├── (auth)/                   # Authentication routes
│   │   └── login.tsx             # Login screen
│   └── (tabs)/                   # Tab navigation routes
│       ├── _layout.tsx           # Tab layout
│       ├── index.tsx             # Home screen
│       ├── feed.tsx              # Feed/Status screen
│       ├── members.tsx           # Members list screen
│       └── profile.tsx           # User profile screen
│
├── src/                          # Source code
│   ├── api/                      # API layer
│   │   ├── client.ts             # Axios instance & interceptors
│   │   ├── auth.ts               # Authentication API
│   │   ├── status.ts             # Status/Post API
│   │   └── classroom.ts          # Classroom API
│   │
│   ├── providers/                # React Context providers
│   │   └── AuthProvider.tsx      # Authentication state management
│   │
│   ├── types/                    # TypeScript type definitions
│   │   └── *.ts
│   │
│   └── ui/                       # Reusable UI components
│       ├── theme.ts              # Color palette & design tokens
│       ├── Screen.tsx            # Base screen component
│       ├── Button.tsx            # Custom button
│       ├── Input.tsx             # Custom input
│       ├── Card.tsx              # Card container
│       ├── Avatar.tsx            # User avatar
│       └── Row.tsx               # Row layout
│
├── assets/                       # Static assets
│   ├── icon.png
│   ├── splash-icon.png
│   ├── favicon.png
│   └── screens/                  # Screenshot documentation
│
├── App.tsx                       # Entry point (Expo default)
├── index.ts                      # App entry registration
├── app.json                      # Expo configuration
├── package.json                  # Dependencies
└── tsconfig.json                 # TypeScript config
```

---

## 🎨 Design System

### **Color Palette** (`src/ui/theme.ts`)

```typescript
palette = {
  bg: '#030712',        // Rich dark background
  card: '#1e293b',      // Slate 800
  card2: '#334155',     // Slate 700
  text: '#f8fafc',      // Slate 50
  sub: '#94a3b8',       // Slate 400
  primary: '#6366f1',   // Indigo 500
  primary600: '#4f46e5',// Indigo 600
  danger: '#ef4444',    // Red 500
  success: '#22c55e',   // Green 500
  warning: '#f59e0b',   // Amber 500
  info: '#3b82f6',      // Blue 500
}
```

### **Border Radius**

```typescript
radius = { sm: 12, md: 16, lg: 24, xl: 32, full: 9999 }
```

### **Spacing Function**

```typescript
spacing(n) => 8 * n  // Base unit: 8px
```

---

## 🔐 Authentication Flow

```mermaid
sequenceDiagram
    participant User
    participant App
    participant SecureStore
    participant API

    User->>App: Open app
    App->>SecureStore: Check stored token
    alt Token exists
        SecureStore-->>App: Return token
        App->>API: Validate token
        API-->>App: Valid
        App->>User: Show Home
    else No token
        App->>User: Redirect to Login
    end
    
    User->>App: Enter credentials
    App->>API: POST /signin
    API-->>App: { token, user }
    App->>SecureStore: Store token & user
    App->>User: Navigate to Home
```

### **AuthProvider Features**
- ✅ JWT token storage ด้วย `expo-secure-store`
- ✅ Auto-redirect ไป Login เมื่อไม่มี token
- ✅ Auto-redirect ไป Home เมื่อมี token
- ✅ Persistent login across app restarts

---

## 📡 API Endpoints

### **Authentication**

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/signin` | Login with email & password |

### **Status/Posts**

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/status` | Get all statuses |
| POST | `/status` | Create new status |
| DELETE | `/status/:id` | Delete status |

### **Likes**

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/like` | Like a status |
| DELETE | `/like` | Unlike a status |

### **Comments**

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/comment` | Add comment to status |
| DELETE | `/comment/:id` | Delete comment |

### **Classroom**

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/class/:year` | Get members by enrollment year |

---

## ⚙️ Features

| Feature | สถานะ | หน้าจอ |
|---------|-------|--------|
| 🔐 **Login/Logout** | ✅ | `(auth)/login.tsx` |
| 📝 **Post Status** | ✅ | `(tabs)/feed.tsx` |
| ❤️ **Like/Unlike** | ✅ | `(tabs)/feed.tsx` |
| 💬 **Comments** | ✅ | `(tabs)/feed.tsx` |
| 🗑️ **Delete Post/Comment** | ✅ | `(tabs)/feed.tsx` |
| 👥 **View Members** | ✅ | `(tabs)/members.tsx` |
| 👤 **User Profile** | ✅ | `(tabs)/profile.tsx` |

---

## 🛡️ Security Features

1. **Secure Token Storage**: ใช้ `expo-secure-store` เก็บ JWT อย่างปลอดภัย
2. **API Key Protection**: ส่ง `x-api-key` header ทุก request
3. **Auto Token Injection**: Axios interceptor ใส่ token อัตโนมัติ
4. **Protected Routes**: Redirect ไป login เมื่อไม่มี authentication

---

## 📦 Scripts

```bash
# Start development server
npm start          # หรือ expo start

# Run on specific platform
npm run android    # Android emulator/device
npm run ios        # iOS simulator/device
npm run web        # Web browser

# Clean cache and start
npx expo start -c
```

---

## 🔧 Configuration Files

### **app.json** (Expo Config)
- App scheme: `kkusocial`
- New Architecture: enabled
- Typed Routes: enabled
- Plugins: `expo-router`, `expo-secure-store`

### **tsconfig.json**
- Extends: `expo/tsconfig.base`
- Strict mode: enabled

---

## 📱 Platform Support

| Platform | Support | Notes |
|----------|---------|-------|
| **iOS** | ✅ | Supports tablets |
| **Android** | ✅ | Edge-to-edge enabled |
| **Web** | ✅ | Full support |

---

## 🚀 Quick Start

```bash
# 1. Clone repository
git clone https://github.com/[username]/kku-social.git
cd kku-social

# 2. Install dependencies
npm install

# 3. Start development server
npx expo start -c

# 4. Scan QR code with Expo Go app
```

---

*อัปเดตล่าสุด: 5 มกราคม 2569*
