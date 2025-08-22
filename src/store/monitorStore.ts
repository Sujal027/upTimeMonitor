import { create } from 'zustand';
import { Monitor } from '../types/monitor';
import { db } from '../config/firebase';
import { useAuthStore } from './authStore';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  query,
  where,
  updateDoc
} from 'firebase/firestore';
import toast from 'react-hot-toast';

interface MonitorStore {
  monitors: Monitor[];
  loading: boolean;
  addMonitor: (url: string, name: string) => Promise<void>;
  updateMonitorStatus: (id: string, status: 'up' | 'down', responseTime: number) => Promise<void>;
  removeMonitor: (id: string) => Promise<void>;
  getMonitor: (id: string) => Monitor | undefined;
  loadMonitors: () => Promise<void>;
}

export const useMonitorStore = create<MonitorStore>((set, get) => ({
  monitors: [],
  loading: true,

  loadMonitors: async () => {
    const user = useAuthStore.getState().user;
    if (!user) {
      set({ monitors: [], loading: false });
      return;
    }

    try {
      const monitorsRef = collection(db, 'monitors');
      const q = query(monitorsRef, where('userId', '==', user.uid));
      const querySnapshot = await getDocs(q);
      
      const monitors: Monitor[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        monitors.push({
          ...data,
          id: doc.id,
          lastChecked: data.lastChecked ? new Date(data.lastChecked) : null,
          history: data.history.map((h: any) => ({
            ...h,
            timestamp: new Date(h.timestamp)
          }))
        } as Monitor);
      });

      set({ monitors, loading: false });
    } catch (error) {
      console.error('Error loading monitors:', error);
      toast.error('Failed to load monitors');
      set({ loading: false });
    }
  },

  addMonitor: async (url: string, name: string) => {
    const user = useAuthStore.getState().user;
    if (!user) {
      toast.error('You must be logged in to add monitors');
      return;
    }

    const newMonitor: Monitor = {
      id: crypto.randomUUID(),
      url,
      name,
      status: 'checking',
      lastChecked: null,
      responseTime: null,
      uptime: 100,
      history: [],
      userId: user.uid,
    };

    try {
      await setDoc(doc(db, 'monitors', newMonitor.id), newMonitor);
      set((state) => ({
        monitors: [...state.monitors, newMonitor],
      }));
      toast.success('Monitor added successfully');
    } catch (error) {
      console.error('Error adding monitor:', error);
      toast.error('Failed to add monitor');
    }
  },

  updateMonitorStatus: async (id: string, status: 'up' | 'down', responseTime: number) => {
    const monitor = get().monitors.find((m) => m.id === id);
    if (!monitor) return;

    const newHistory = [
      ...monitor.history,
      { timestamp: new Date(), status, responseTime },
    ].slice(-100);

    const uptime =
      (newHistory.filter((h) => h.status === 'up').length / newHistory.length) * 100;

    const updatedMonitor = {
      ...monitor,
      status,
      lastChecked: new Date(),
      responseTime,
      uptime,
      history: newHistory,
    };

    try {
      await updateDoc(doc(db, 'monitors', id), updatedMonitor);
      set((state) => ({
        monitors: state.monitors.map((m) =>
          m.id === id ? updatedMonitor : m
        ),
      }));
    } catch (error) {
      console.error('Error updating monitor:', error);
      toast.error('Failed to update monitor status');
    }
  },

  removeMonitor: async (id: string) => {
    try {
      await deleteDoc(doc(db, 'monitors', id));
      set((state) => ({
        monitors: state.monitors.filter((monitor) => monitor.id !== id),
      }));
      toast.success('Monitor removed successfully');
    } catch (error) {
      console.error('Error removing monitor:', error);
      toast.error('Failed to remove monitor');
    }
  },

  getMonitor: (id: string) => {
    return get().monitors.find((m) => m.id === id);
  },
}));

// Load monitors when auth state changes
useAuthStore.subscribe((state, prevState) => {
  if (state.user?.uid !== prevState?.user?.uid) {
    useMonitorStore.getState().loadMonitors();
  }
});