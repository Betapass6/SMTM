import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link className="brand" href="/">
          Tugas Mahasiswa
        </Link>
        <span className="nav-label">Dashboard</span>
      </div>
    </header>
  );
}
