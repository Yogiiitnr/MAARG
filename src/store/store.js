import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Demo profile data
const DEMO_PROFILE = {
  ownerName: 'Raj Kumar',
  businessName: 'Raj General Store',
  businessType: 'General Store',
  email: 'raj@maarg.in',
  phone: '+91 98765 43210',
  address: 'Shop No. 12, Market Road',
  city: 'Mumbai',
  gstNumber: '',
};

// Demo inventory data with images as emojis
const DEMO_INVENTORY = [
  { id: '1', name: 'Tata Tea Gold 500g', category: 'Beverages', quantity: 45, price: 280, cost: 240, lowStockAlert: 20, image: '🍵' },
  { id: '2', name: 'Parle-G Biscuits Pack', category: 'Snacks', quantity: 120, price: 10, cost: 8, lowStockAlert: 50, image: '🍪' },
  { id: '3', name: 'Amul Butter 500g', category: 'Dairy', quantity: 8, price: 270, cost: 245, lowStockAlert: 15, image: '🧈' },
  { id: '4', name: 'Maggi Noodles (12 Pack)', category: 'Snacks', quantity: 35, price: 144, cost: 120, lowStockAlert: 20, image: '🍜' },
  { id: '5', name: 'Surf Excel Matic 2kg', category: 'Household', quantity: 5, price: 450, cost: 380, lowStockAlert: 10, image: '🧴' },
  { id: '6', name: 'Dettol Soap (Pack of 4)', category: 'Personal Care', quantity: 28, price: 185, cost: 155, lowStockAlert: 15, image: '🧼' },
  { id: '7', name: 'Aashirvaad Atta 10kg', category: 'Groceries', quantity: 12, price: 520, cost: 450, lowStockAlert: 8, image: '🌾' },
  { id: '8', name: 'Fortune Rice Bran Oil 5L', category: 'Groceries', quantity: 6, price: 780, cost: 680, lowStockAlert: 5, image: '🫒' },
  { id: '9', name: 'Pepsi 2L Bottle', category: 'Beverages', quantity: 3, price: 85, cost: 70, lowStockAlert: 10, image: '🥤' },
  { id: '10', name: 'Britannia Good Day', category: 'Snacks', quantity: 65, price: 35, cost: 28, lowStockAlert: 30, image: '🍪' },
];

// Main store with all state
const useStore = create(
  persist(
    (set, get) => ({
      // Auth state
      isAuthenticated: false,
      user: null,
      
      // Profile state
      profile: DEMO_PROFILE,
      
      // Inventory state
      inventory: DEMO_INVENTORY,
      
      // Auth actions
      login: () => set({ 
        isAuthenticated: true, 
        user: { email: 'demo@maarg.in', name: 'Raj Kumar' }
      }),
      
      logout: () => set({ 
        isAuthenticated: false, 
        user: null 
      }),
      
      // Profile actions
      updateProfile: (updates) => set((state) => ({
        profile: { ...state.profile, ...updates }
      })),
      
      // Inventory actions
      addProduct: (product) => set((state) => ({
        inventory: [...state.inventory, product]
      })),
      
      updateProduct: (id, updates) => set((state) => ({
        inventory: state.inventory.map((item) =>
          item.id === id ? { ...item, ...updates } : item
        )
      })),
      
      deleteProduct: (id) => set((state) => ({
        inventory: state.inventory.filter((item) => item.id !== id)
      })),
      
      // Reset to demo data
      resetData: () => set({
        profile: DEMO_PROFILE,
        inventory: DEMO_INVENTORY,
      }),
    }),
    {
      name: 'maarg-storage',
    }
  )
);

export default useStore;

// Legacy exports for backward compatibility
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      userProfile: DEMO_PROFILE,
      isAuthenticated: false,
      
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setUserProfile: (profile) => set({ userProfile: profile }),
      logout: () => set({ user: null, userProfile: null, isAuthenticated: false }),
      
      demoLogin: () => set({ 
        user: { email: 'demo@maarg.in' }, 
        userProfile: DEMO_PROFILE, 
        isAuthenticated: true 
      }),
    }),
    { name: 'maarg-auth-storage' }
  )
);

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product) => {
        const items = get().items;
        const existingItem = items.find(item => item.id === product.id);
        
        if (existingItem) {
          set({
            items: items.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({ items: [...items, { ...product, quantity: 1 }] });
        }
      },
      
      removeItem: (productId) => {
        set({ items: get().items.filter(item => item.id !== productId) });
      },
      
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
        } else {
          set({
            items: get().items.map(item =>
              item.id === productId ? { ...item, quantity } : item
            ),
          });
        }
      },
      
      clearCart: () => set({ items: [] }),
      
      getTotal: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
      },
    }),
    { name: 'maarg-cart-storage' }
  )
);

export const useInventoryStore = create(
  persist(
    (set, get) => ({
      items: DEMO_INVENTORY,
      lowStockThreshold: 10,
      
      addInventoryItem: (item) => {
        set({ items: [...get().items, { ...item, id: Date.now().toString() }] });
      },
      
      updateInventoryItem: (id, updates) => {
        set({
          items: get().items.map(item =>
            item.id === id ? { ...item, ...updates } : item
          ),
        });
      },
      
      deleteInventoryItem: (id) => {
        set({ items: get().items.filter(item => item.id !== id) });
      },
      
      getLowStockItems: () => {
        return get().items.filter(item => item.quantity <= (item.lowStockAlert || get().lowStockThreshold));
      },
      
      setLowStockThreshold: (threshold) => set({ lowStockThreshold: threshold }),
      
      resetToDemo: () => set({ items: DEMO_INVENTORY }),
    }),
    { name: 'maarg-inventory-storage' }
  )
);

export const useUIStore = create((set) => ({
  language: 'en',
  theme: 'dark',
  sidebarOpen: true,
  
  setLanguage: (lang) => set({ language: lang }),
  setTheme: (theme) => set({ theme }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
