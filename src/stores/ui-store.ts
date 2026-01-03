/**
 * OmniLLM - UI Store
 *
 * Manages UI state including modals, panels, and preferences.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type SubscriptionStatus = 'trial' | 'active' | 'cancelled' | 'expired' | 'grace_period';

interface UIState {
  // Panel visibility
  isResponsePanelOpen: boolean;
  isSidebarOpen: boolean;
  isSettingsOpen: boolean;

  // Trial/subscription
  subscriptionStatus: SubscriptionStatus;
  trialDaysRemaining: number;
  trialBannerVisible: boolean;

  // Theme
  theme: 'light' | 'dark' | 'system';

  // Actions
  setResponsePanelOpen: (open: boolean) => void;
  setSidebarOpen: (open: boolean) => void;
  setSettingsOpen: (open: boolean) => void;
  setSubscriptionStatus: (status: SubscriptionStatus) => void;
  setTrialDaysRemaining: (days: number) => void;
  dismissTrialBanner: () => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;

  // Fetch subscription status
  fetchSubscriptionStatus: () => Promise<void>;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      isResponsePanelOpen: false,
      isSidebarOpen: true,
      isSettingsOpen: false,
      subscriptionStatus: 'trial',
      trialDaysRemaining: 7,
      trialBannerVisible: false, // Show after day 5
      theme: 'system',

      setResponsePanelOpen: (open) => set({ isResponsePanelOpen: open }),
      setSidebarOpen: (open) => set({ isSidebarOpen: open }),
      setSettingsOpen: (open) => set({ isSettingsOpen: open }),
      setSubscriptionStatus: (status) => set({ subscriptionStatus: status }),
      setTrialDaysRemaining: (days) =>
        set({
          trialDaysRemaining: days,
          trialBannerVisible: days <= 2,
        }),
      dismissTrialBanner: () => set({ trialBannerVisible: false }),
      setTheme: (theme) => set({ theme }),

      fetchSubscriptionStatus: async () => {
        try {
          // TODO [F011]: Fetch from IPC
          const status = await window.omnillm?.subscription?.getStatus();
          if (status) {
            set({
              subscriptionStatus: status.status,
              trialDaysRemaining: status.daysRemaining || 0,
              trialBannerVisible: (status.daysRemaining || 0) <= 2,
            });
          }
        } catch (error) {
          console.error('Failed to fetch subscription status:', error);
        }
      },
    }),
    {
      name: 'omnillm-ui',
      partialize: (state) => ({
        theme: state.theme,
        isSidebarOpen: state.isSidebarOpen,
      }),
    }
  )
);
