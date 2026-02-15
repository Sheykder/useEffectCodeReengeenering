/*
**Завдання 2.2: Сповіщення про покупку**

- **Поганий код:**

```jsx
const [cart, setCart] = useState([])

useEffect(() => {
    if (cart.length > 0) {
        alert('Товар додано!') // Показуємо алерт при кожній зміні кошика
    }
}, [cart])

function buyItem(item) {
    setCart([...cart, item])
}
```

- **Завдання:** Уявіть, що при завантаженні сторінки ми відновлюємо кошик з LocalStorage (він не порожній). Ефект спрацює і покаже "Товар додано!", хоча користувач просто зайшов на сайт.
- Перенесіть `alert` (або краще `toast.success`) прямо у функцію `buyItem`.
*/

import React, { useState } from 'react'

export default function BuyNotification() {
    const [cart, setCart] = useState([])
    function buyItem(item) {
        setCart([...cart, item])
        alert('Товар додано!')
    }

    return (
        <div>
            <button onClick={() => buyItem('Товар 1')}>Купити Товар 1</button>
            <button onClick={() => buyItem('Товар 2')}>Купити Товар 2</button>
            <p>Кошик: {cart.join(', ')}</p>
        </div>
    )
}