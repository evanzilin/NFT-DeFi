import * as React from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/template/dashboard-layout/header";
import Footer from "@/components/template/dashboard-layout/footer";

export default function NotFoundPage() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <>
      <Header />
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="mb-8">
          <h1 className="text-[64px] font-bold text-white mb-4">404</h1>
          <h2 className="text-[32px] text-white mb-4">Page Not Found</h2>
          <p className="text-[18px] text-gray-300 mb-8 max-w-md">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}
