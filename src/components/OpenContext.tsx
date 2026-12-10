"use client";

import { createContext } from "react";

// true = undangan sudah dibuka. Default true agar halaman lain (mis. /admin) tidak terpengaruh.
export const OpenContext = createContext(true);