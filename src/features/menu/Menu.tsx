import { useLoaderData } from 'react-router-dom';
import type { Pizza } from '../../types';
import MenuItem from './MenuItem';

function Menu() {
  const menu = useLoaderData() as Pizza[];

  return (
    <ul className="grid grid-cols-1 gap-2 divide-y divide-stone-200 px-4 md:grid-cols-2 md:gap-8 md:divide-y-0">
      {menu.map((pizza) => (
        <MenuItem pizza={pizza} key={pizza.id} />
      ))}
    </ul>
  );
}

export default Menu;
