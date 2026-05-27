import cola from "../../assets/filter-icons/cola.png";
import burger from "../../assets/filter-icons/burger.png";
import combo from "../../assets/filter-icons/combo.png";
import fries from "../../assets/filter-icons/fries.png";
import pizza from "../../assets/filter-icons/pizza.png";

import styles from '../../App.module.css';
import { Link, Outlet } from 'react-router-dom';
import Counter from "../Counter/Counter";
import Themes from "../Themes/Themes";

const categories = [
  { id: 'pizza', label: 'Pizza', icon: pizza },
  { id: 'burger', label: 'Burger', icon: burger },
  { id: 'cola', label: 'Cola', icon: cola },
  { id: 'combo', label: 'Combo', icon: combo },
  { id: 'fries', label: 'Fries', icon: fries },
];

function Layout() {
  return (
    <div>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Themes />
        <Counter />
      </header>

      <nav
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          alignItems: "center"
        }}
        className={styles.filterWrapper}
      >
        <Link to="/">All</Link>

        {categories.map(cat => (
          <Link
            key={cat.id}
            to={`/${cat.id}`}
            className={styles.containers}
          >
            {cat.icon && (
              <img
                src={cat.icon}
                alt={cat.label}
                width={24}
                height={24}
              />
            )}
            <span>{cat.label}</span>
          </Link>
          
        ))}
        <Link to={'/newpage'}>new page redirect</Link>
      </nav>

      <Outlet />
    </div>
  );
}

export default Layout;