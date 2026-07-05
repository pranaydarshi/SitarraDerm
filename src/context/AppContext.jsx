import React, { createContext, useContext, useState, useCallback } from "react";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { name, email }
  const [authOpen, setAuthOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSeed, setBookingSeed] = useState(null); // pre-select treatment

  const openAuth = useCallback(() => setAuthOpen(true), []);
  const closeAuth = useCallback(() => setAuthOpen(false), []);

  const openBooking = useCallback((seed = null) => {
    setBookingSeed(seed);
    setBookingOpen(true);
  }, []);
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  const login = useCallback((profile) => {
    setUser(profile);
    setAuthOpen(false);
  }, []);
  const logout = useCallback(() => setUser(null), []);

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        authOpen,
        openAuth,
        closeAuth,
        bookingOpen,
        openBooking,
        closeBooking,
        bookingSeed,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
