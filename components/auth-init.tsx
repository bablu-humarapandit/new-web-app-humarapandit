'use client';

import { useEffect, useRef } from 'react';
import { useAppDispatch } from '@/lib/store/hooks';
import { setCredentials, logout, setLoading } from '@/lib/store/slices/authSlice';
import { getAccessToken, getRefreshToken } from '@/lib/api-client';
import { getProfile } from '@/lib/api/users';

export function AuthInit() {
  const dispatch = useAppDispatch();
  const done = useRef(false);

  useEffect(() => {
    if (done.current) return;
    done.current = true;

    const init = async () => {
      const accessToken = getAccessToken();
      const refreshToken = getRefreshToken();

      if (!accessToken || !refreshToken) {
        dispatch(setLoading(false));
        return;
      }

      try {
        const profile = await getProfile();
        dispatch(setCredentials({
          user: {
            id: profile.id,
            firstName: profile.firstName,
            email: profile.email,
            role: profile.role,
            image: profile.image,
            credits: profile.credits,
          },
          accessToken,
          refreshToken,
        }));
      } catch {
        dispatch(logout());
      }
    };

    init();
  }, [dispatch]);

  return null;
}
