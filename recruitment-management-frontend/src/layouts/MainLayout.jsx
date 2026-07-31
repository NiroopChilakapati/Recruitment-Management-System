import Navbar from "../components/common/Navbar";

function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="container mt-4">{children}</main>
    </>
  );
}

export default MainLayout;
