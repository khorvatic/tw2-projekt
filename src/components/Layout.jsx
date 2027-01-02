import { NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <>
      <header>
        <p>Servisna radionica</p>
        <nav aria-label="Glavna navigacija">
          <NavLink to="/devices">Uređaji</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}