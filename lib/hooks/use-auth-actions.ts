'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useAppDispatch } from '@/lib/store/hooks';
import { setCredentials, logout as reduxLogout } from '@/lib/store/slices/authSlice';
import { setTokens, clearTokens } from '@/lib/api-client';
import * as authApi from '@/lib/api/auth';
import type { AuthUser } from '@/lib/types';

export function useLogin() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      setTokens(data.accessToken, data.refreshToken);
      dispatch(setCredentials({
        user: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      }));
      router.replace('/');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Login failed');
    },
  });
}

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      toast.success('Account created! Verify your email.');
      router.push(`/verify-otp?email=${encodeURIComponent(data.user.email)}`);
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Registration failed');
    },
  });
}

export function useVerifyOtp() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  return useMutation({
    mutationFn: authApi.verifyOtp,
    onSuccess: (data) => {
      setTokens(data.accessToken, data.refreshToken);
      dispatch(setCredentials({
        user: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      }));
      toast.success('Email verified!');
      router.replace('/');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Verification failed');
    },
  });
}

export function useSendOtp() {
  return useMutation({
    mutationFn: authApi.sendOtp,
  });
}

export function useVerifyOtpLogin() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  return useMutation({
    mutationFn: authApi.verifyOtpLogin,
    onSuccess: (data) => {
      if (data.refreshToken) {
        const accessToken = localStorage.getItem('accessToken');
        if (accessToken) {
          dispatch(setCredentials({
            user: { id: '', firstName: '', email: '', role: { name: 'USER' } },
            accessToken,
            refreshToken: data.refreshToken,
          }));
        }
        toast.success('Logged in!');
        router.replace('/');
      } else if (data.resetToken) {
        router.push(`/reset-password?token=${encodeURIComponent(data.resetToken)}`);
      }
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Verification failed');
    },
  });
}

export function usePasswordForgotRequest() {
  const router = useRouter();

  return useMutation({
    mutationFn: authApi.passwordForgotRequest,
    onSuccess: (data) => {
      toast.success('OTP sent to your email');
      router.push(`/verify-otp?email=${encodeURIComponent(data.user.email)}&purpose=password-reset`);
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Failed to send OTP');
    },
  });
}

export function usePasswordForgot() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  return useMutation({
    mutationFn: authApi.passwordForgot,
    onSuccess: () => {
      toast.success('Password reset successfully! Please login.');
      router.replace('/login');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Password reset failed');
    },
  });
}

export function useGoogleAuth() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  return useMutation({
    mutationFn: authApi.googleAuth,
    onSuccess: (data) => {
      setTokens(data.accessToken, data.refreshToken);
      dispatch(setCredentials({
        user: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      }));
      router.replace('/');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Google sign-in failed');
    },
  });
}

export function useLogout() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  return useCallback(async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        await authApi.logout(refreshToken);
      }
    } catch {
      /* ignore logout errors */
    }
    clearTokens();
    dispatch(reduxLogout());
    router.replace('/login');
  }, [dispatch, router]);
}
