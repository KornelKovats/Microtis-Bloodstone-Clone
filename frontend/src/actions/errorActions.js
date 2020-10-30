export const setErrorMessage = (message) => ({
  type: 'SET_ERROR',
  error: message,
});

export const upgradeFailed = (errorMessage) => ({ type: 'UPGRADE_FAILED', payload: errorMessage });

export const removeUpgradeError = () => ({ type: 'REMOVE_UPGRADE_ERROR' });

export function buildingsError(errorMessage) {
  return {
    type: 'BUILDINGS_ERROR',
    payload: errorMessage,
  };
}
