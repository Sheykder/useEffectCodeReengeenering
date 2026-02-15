/*
**Завдання 3.2: Ланцюгова реакція (Chain Reaction)**

- **Поганий код:**

```jsx
const [cardType, setCardType] = useState('gold')
const [discount, setDiscount] = useState(0)
const [finalPrice, setFinalPrice] = useState(0)

// Ефект 1: Тип карти міняє знижку
useEffect(() => {
    setDiscount(cardType === 'gold' ? 20 : 0)
}, [cardType])

// Ефект 2: Знижка міняє ціну
useEffect(() => {
    setFinalPrice(100 - discount)
}, [discount])
```

- **Завдання:** У нас тут три рендери замість одного! Перепишіть код так, щоб `discount` та `finalPrice` вираховувалися миттєво під час рендеру, або (якщо це складні обчислення) вираховувалися в момент зміни `cardType` в обробнику події `handleChangeType`.
*/

import React, { useState } from 'react'

export default function ChainReaction() {
    const [cardType, setCardType] = useState('gold')
    const discount = cardType === 'gold' ? 20 : 0
    const finalPrice = 100 - discount
    return (
        <div>
            <h2>Тип карти: {cardType}</h2>
            <h3>Знижка: {discount}%</h3>
            <h3>Фінальна ціна: ${finalPrice}</h3>
            <button onClick={() => setCardType('gold')}>Gold Card</button>
            <button onClick={() => setCardType('silver')}>Silver Card</button>
        </div>
    )
}