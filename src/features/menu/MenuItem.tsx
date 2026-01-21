import { useDispatch, useSelector } from 'react-redux';
import Button from '../../ui/Button';
import { addItem } from '../cart/cartSlice';
import { getCurrentQuantityById } from '../cart/cartSelectors';
import type { Pizza } from '../../types';
import { formatCurrency } from '../../utils/helpers';
import UpdateItemQuantity from '../cart/UpdateItemQuantity';
import DeleteItem from '../cart/DeleteItem';

type MenuItemProps = {
  pizza: Pizza;
};

function MenuItem({ pizza }: MenuItemProps) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;

  const dispatch = useDispatch();
  const currentQuantity = useSelector(getCurrentQuantityById(id));
  const isInCart = currentQuantity > 0;

  function handleAddToCart() {
    const newItem = {
      pizzaId: id,
      name,
      quantity: 1,
      unitPrice,
      totalPrice: unitPrice * 1,
    };
    dispatch(addItem(newItem));
  }

  return (
    <li className="flex gap-4 py-2 md:flex-col md:items-start md:gap-0 md:rounded-lg md:border md:border-stone-200 md:shadow-sm md:overflow-hidden">
      <img
        src={imageUrl}
        alt={name}
        className={`h-24 w-24 md:h-48 md:w-full md:object-cover ${soldOut ? 'opacity-70 grayscale' : ''}`}
        onError={(e) => {
          e.currentTarget.src = 'https://upload.wikimedia.org/wikipedia/commons/9/91/Pizza-3007395.jpg'; // Generic pizza fallback
          e.currentTarget.onerror = null; // Prevent infinite loop
        }}
      />
      <div className="flex grow flex-col pt-0.5 md:w-full md:p-4">
        <p className="font-medium">{name}</p>
        <p className="text-sm capitalize italic text-stone-500">
          {ingredients.join(', ')}
        </p>
        <div className="mt-auto flex items-center justify-between md:mt-4">
          {!soldOut ? (
            <p className="text-sm">{formatCurrency(unitPrice)}</p>
          ) : (
            <p className="text-sm font-medium uppercase text-stone-500">
              Sold out
            </p>
          )}

          {isInCart && (
            <div className="flex items-center gap-3 md:gap-8">
              <UpdateItemQuantity
                pizzaId={id}
                currentQuantity={currentQuantity}
              />
              <DeleteItem pizzaId={id} />
            </div>
          )}

          {!soldOut && !isInCart && (
            <Button type="small" onClick={handleAddToCart}>
              Add to cart
            </Button>
          )}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
