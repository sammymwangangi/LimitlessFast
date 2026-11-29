import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useRef, useState } from 'react';
import { initialData, type FastingData } from './fasting';

const storageKey = 'limitlessfast/v1';

export function useLocalFasts() {
  const snapshot = useRef<FastingData | null>(null);
  const writing = useRef(false);
  const [data, setData] = useState<FastingData | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);

  const load = useCallback(async () => {
    setLoadError(false);
    try {
      const stored = await AsyncStorage.getItem(storageKey);
      const loaded: FastingData = stored ? JSON.parse(stored) : initialData;
      if (loaded.version !== 1 || typeof loaded.guest !== 'boolean' || !Array.isArray(loaded.history)) {
        throw new Error('Unrecognized fasting data');
      }
      snapshot.current = loaded;
      setData(loaded);
    } catch {
      setLoadError(true);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  async function commit(change: (current: FastingData) => FastingData) {
    const current = snapshot.current;
    if (!current || writing.current) return false;
    const updated = change(current);
    if (updated === current) return false;

    writing.current = true;
    setSaving(true);
    setSaveError(false);
    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(updated));
      snapshot.current = updated;
      setData(updated);
      return true;
    } catch {
      setSaveError(true);
      return false;
    } finally {
      writing.current = false;
      setSaving(false);
    }
  }

  return { data, load, loadError, commit, saving, saveError };
}
