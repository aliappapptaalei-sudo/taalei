import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import {
  Mission,
  AuditEntry,
  AppSettings,
  DEFAULT_SETTINGS,
} from '../types';

import {
  saveData,
  loadData,
} from '../storage/storage';

import { STORAGE_KEYS } from '../storage/storageKeys';

interface AppContextType {
  settings: AppSettings;
  setSettings: React.Dispatch<
    React.SetStateAction<AppSettings>
  >;

  missions: Mission[];
  setMissions: React.Dispatch<
    React.SetStateAction<Mission[]>
  >;

  audits: AuditEntry[];
  setAudits: React.Dispatch<
    React.SetStateAction<AuditEntry[]>
  >;

  isLoaded: boolean;
}

const AppContext =
  createContext<AppContextType | null>(null);

export function AppProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoaded, setIsLoaded] =
    useState(false);

  const [settings, setSettings] =
    useState<AppSettings>(
      DEFAULT_SETTINGS
    );

  const [missions, setMissions] =
    useState<Mission[]>([]);

  const [audits, setAudits] =
    useState<AuditEntry[]>([]);

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    saveData(
      STORAGE_KEYS.SETTINGS,
      settings
    );
  }, [settings, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;

    saveData(
      STORAGE_KEYS.MISSIONS,
      missions
    );
  }, [missions, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;

    saveData(
      STORAGE_KEYS.AUDITS,
      audits
    );
  }, [audits, isLoaded]);

  async function loadInitialData() {
    const savedSettings =
      await loadData<AppSettings>(
        STORAGE_KEYS.SETTINGS
      );

    const savedMissions =
      await loadData<Mission[]>(
        STORAGE_KEYS.MISSIONS
      );

    const savedAudits =
      await loadData<AuditEntry[]>(
        STORAGE_KEYS.AUDITS
      );

    if (savedSettings) {
      setSettings(savedSettings);
    }

    if (savedMissions) {
      setMissions(savedMissions);
    }

    if (savedAudits) {
      setAudits(savedAudits);
    }

    setIsLoaded(true);
  }

  return (
    <AppContext.Provider
      value={{
        settings,
        setSettings,

        missions,
        setMissions,

        audits,
        setAudits,

        isLoaded,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context =
    useContext(AppContext);

  if (!context) {
    throw new Error(
      'useAppContext must be used inside AppProvider'
    );
  }

  return context;
}