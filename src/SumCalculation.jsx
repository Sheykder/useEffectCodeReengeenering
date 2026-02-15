/*
**Завдання 1.1: Калькулятор суми**

- **Поганий код:**

```jsx
const [a, setA] = useState(0)
const [b, setB] = useState(0)
const [sum, setSum] = useState(0)

useEffect(() => {
    setSum(a + b)
}, [a, b])
```

- **Завдання:** Видалити `useEffect` і `sum` зі стейту. Зробити так, щоб сума рахувалася "на льоту" під час рендеру.
- **Чому це погано:** Зайвий рендер (спочатку змінюється A -> рендер -> спрацьовує ефект -> змінюється Sum -> ще один рендер).
*/

import React, { useState } from 'react'

export default function SumCalculation() {
    const [a, setA] = useState(0)
    const [b, setB] = useState(0)

    return (
        <div>
            <input type="number" value={a} onChange={e => setA(+e.target.value)} />
            <input type="number" value={b} onChange={e => setB(+e.target.value)} />
            <p>Сума: {a + b}</p>
        </div>
    )
}
