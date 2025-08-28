
import MenuPage from '@/components/pdfmenu'
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "N Residential Suites - Menu",
  description: "N Residential Suites - Menu",
};
export default function Home() {
  return (
  <>
<MenuPage />


  </>
  );
}
