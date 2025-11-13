# React Native Authentication App (React Native CLI + TypeScript)

## Objective
This project is a **React Native User Authentication App** built using the **React Native CLI** and **TypeScript**.  
It demonstrates user authentication using **React Context API**, **React Navigation**, and local data management via **AsyncStorage**.  
The goal is to showcase understanding of authentication flows, state management, form validation, and navigation.

---

## Features

### Authentication Context
Implemented a global **AuthContext** using React’s Context API to manage authentication state.

**Includes:**
- `login()` → Logs in the user.
- `signup()` → Registers a new user.
- `logout()` → Logs out the current user.
- `user` → Stores the current user’s data.

---

### Screens

#### Login Screen
- Input fields for **Email** and **Password**
- **Login** button calls `login()` from AuthContext
- Displays validation errors:
  - Invalid email/password format
  - Incorrect credentials
- **“Go to Signup”** button navigates to the Signup screen

#### Signup Screen
- Input fields for **Name**, **Email**, and **Password**
- **Signup** button calls `signup()` from AuthContext
- Displays validation errors:
  - Missing fields
  - Invalid email format
  - Password shorter than 6 characters
- **“Go to Login”** button navigates to the Login screen

#### Home Screen
- Displays **logged-in user's name and email**
- **Logout** button logs out and redirects to Login screen

---

### Persist Authentication (Optional)
Authentication state can be persisted using **AsyncStorage**  
→ Keeps users logged in even after app restart.

---

### Navigation
Implemented using **React Navigation v6**:
- `LoginScreen`
- `SignupScreen`
- `HomeScreen`

---

### UI Design
- Clean and simple layout using **StyleSheet**
- Styled input fields, buttons, and error messages
- Optional **Password Visibility Toggle** using eye/eye-off icon

---

## Tech Stack
- **React Native CLI**
- **TypeScript**
- **React Navigation**
- **React Context API**
- **AsyncStorage**
- **React Native Vector Icons / Custom Icons**
- **React Hooks**

---

## Setup Instructions

### Clone the repository
```bash
git clone https://github.com/yourusername/RNAuthApp.git
cd RNAuthApp
