import { ReactNode } from "react";
import { NavBar } from "../../Components/navbar";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <NavBar />
      {children}
    </>
  );
};

export default Layout;
