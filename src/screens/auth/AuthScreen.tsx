import React, { useState } from 'react';
import { LoginScreen } from './LoginScreen';
import { RegisterScreen } from './RegisterScreen';

interface AuthScreenProps {
  fromOnboarding?: boolean;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ fromOnboarding = false }) => {
  // If coming from onboarding, default to registration to encourage new users
  const [isLogin, setIsLogin] = useState(!fromOnboarding);

  if (isLogin) {
    return <LoginScreen onSwitchToRegister={() => setIsLogin(false)} />;
  }

  return <RegisterScreen onSwitchToLogin={() => setIsLogin(true)} fromOnboarding={fromOnboarding} />;
};