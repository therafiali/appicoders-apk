# React Native Coding Test: Persisted Login with Redux  

## 📌 Objective  
A simple React Native app built with **Expo** where a user can log in with a test account. The login state persists even after the app is fully closed and reopened, using **Redux Toolkit** and **redux-persist**.  

---

## 🚀 Features  
- **State management** with `@reduxjs/toolkit`  
- **Persisted authentication state** with `redux-persist` + `@react-native-async-storage/async-storage`  
- **Login screen** with email & password fields  
- **Test account** (hardcoded for validation)  
  - Email: `test@example.com`  
  - Password: `123456`  
- Auto-fill option for test account credentials  
- **Home screen** with a personalized welcome message (Name + Email)  
- **Logout button** that clears persisted state and redirects back to login  
- **Cold start behavior** → After logging in, even if the app is closed/reopened, user remains logged in  

---

## 🛠️ Tech Stack & Libraries  
- [Expo](https://expo.dev/) – React Native framework  
- [Redux Toolkit](https://redux-toolkit.js.org/) – State management  
- [redux-persist](https://github.com/rt2zz/redux-persist) – Persisting Redux store  
- [AsyncStorage](https://github.com/react-native-async-storage/async-storage) – Local storage for persisting login state  
- [expo-router](https://expo.github.io/router/docs) – File-based navigation  

---

## 📂 Project Structure  
```
app/
 ├── _layout.tsx         # Root layout with Redux + Persist integration
 ├── login.tsx           # Login screen with test account option
 ├── home.tsx            # Home screen (welcome + logout)
 └── store/
      ├── store.ts       # Redux store + persistence setup
      └── slices/
           └── authSlice.ts   # Authentication slice
```

---

## ⚡ Setup & Run Instructions  

1. Clone this repository or unzip the provided folder  
   ```sh
   git clone <repo-url>
   cd project-folder
   ```

2. Install dependencies  
   ```sh
   npm install
   ```

3. Start the app  
   ```sh
   npx expo start
   ```

4. Open on:  
   - Android: Scan QR code in Expo Go app  
   - iOS: Scan QR code in Camera app  
   - Web: Press `w` in terminal  

---

## ✅ Usage Flow  
1. Open the app → Login screen appears.  
2. Enter test credentials OR tap the test account box to auto-fill details:  
   - **Email:** `test@example.com`  
   - **Password:** `123456`  
3. Press **Login** → Redirected to Home screen.  
4. Kill/close the app → Reopen → You stay logged in.  
5. Press **Logout** → Login state clears → Back to login screen.  

---

