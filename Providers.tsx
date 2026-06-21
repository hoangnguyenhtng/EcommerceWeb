"use client";

import { Toaster } from "react-hot-toast";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: "dark:!bg-gray-800 dark:!text-white",
          style: { fontSize: "15px", borderRadius: "12px" },
          duration: 3000,
        }}
      />
      {children}
    </>
  );
};

export default Providers;
