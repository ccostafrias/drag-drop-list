import React, { createContext, useContext, useState } from "react";

const NavDirectionContext = createContext(null);

export function NavDirectionProvider({ children }) {
  const [direction, setDirection] = useState(null);

  return (
    <NavDirectionContext.Provider value={{ direction, setDirection }}>
      {children}
    </NavDirectionContext.Provider>
  );
}

export function useNavDirection() {
  const ctx = useContext(NavDirectionContext);
  if (!ctx) throw new Error("useNavDirection must be used within NavDirectionProvider");
  return ctx;
}

export default NavDirectionContext;
