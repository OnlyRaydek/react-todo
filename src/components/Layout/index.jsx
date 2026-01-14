import { NavLink, Outlet } from "react-router-dom";

import './Layout.scss';

export const Layout = () => {
  return (
    <div className="layout">
      <ul className='layout-navigation' style={{ backgroundColor: 'pink' }}>
        <li>
          <NavLink
            to={'/home'}
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to={'contacts'}
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            Contacts
          </NavLink>
        </li>
        {/* <li>
          <NavLink
            to={'products'}
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            Products
          </NavLink>
        </li> */}
      </ul>
      <Outlet />
    </div>
  )
};
