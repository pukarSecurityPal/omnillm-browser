/**
 * OmniLLM - Providers Hook
 *
 * Hook for managing LLM provider state.
 * @see PRD.md F001: Multi-Provider Authentication
 */

import { useEffect, useCallback } from 'react';
import { useProviderStore } from '../stores/provider-store';

/**
 * Hook to access and manage providers
 */
export function useProviders() {
  const {
    providers,
    isLoading,
    fetchProviders,
    connectProvider,
    disconnectProvider,
    updateProviderStatus,
  } = useProviderStore();

  // Fetch providers on mount
  useEffect(() => {
    fetchProviders();
  }, [fetchProviders]);

  // Get authenticated providers
  const authenticatedProviders = providers.filter(
    (p) => p.status === 'authenticated'
  );

  // Get count of authenticated providers
  const authenticatedCount = authenticatedProviders.length;

  // Check if any provider is authenticated
  const hasAuthenticatedProvider = authenticatedCount > 0;

  // Get provider by ID
  const getProvider = useCallback(
    (id: string) => providers.find((p) => p.id === id),
    [providers]
  );

  // Check if a provider is authenticated
  const isAuthenticated = useCallback(
    (id: string) => getProvider(id)?.status === 'authenticated',
    [getProvider]
  );

  return {
    providers,
    isLoading,
    authenticatedProviders,
    authenticatedCount,
    hasAuthenticatedProvider,
    getProvider,
    isAuthenticated,
    connectProvider,
    disconnectProvider,
    refreshProviders: fetchProviders,
  };
}

/**
 * Hook to get a single provider's status
 */
export function useProviderStatus(providerId: string) {
  const { providers, fetchProviders } = useProviderStore();
  const provider = providers.find((p) => p.id === providerId);

  useEffect(() => {
    if (!provider) {
      fetchProviders();
    }
  }, [provider, fetchProviders]);

  return {
    provider,
    status: provider?.status || 'not_configured',
    isAuthenticated: provider?.status === 'authenticated',
    isExpired: provider?.status === 'expired',
  };
}
