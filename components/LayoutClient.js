"use client";

import NextTopLoader from "nextjs-toploader";
import { Toaster } from "react-hot-toast";
import config from "@/config";

const ClientLayout = ({ children }) => {
  return (
    <>
      <NextTopLoader color={config.colors.main} showSpinner={false} />
      {children}
      <Toaster
        toastOptions={{
          duration: 3000,
          style: {
            background: "#070709",
            color: "#ffffff",
            borderRadius: "100px",
            fontSize: "14px",
            padding: "10px 18px",
          },
        }}
      />
    </>
  );
};

export default ClientLayout;
