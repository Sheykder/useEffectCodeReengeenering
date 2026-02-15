/*
**Завдання 1.2: Фільтрація списку**

- **Поганий код:**

```jsx
const [items] = useState(['Apple', 'Banana', 'Orange'])
const [query, setQuery] = useState('')
const [visibleItems, setVisibleItems] = useState(items)

useEffect(() => {
    setVisibleItems(items.filter((item) => item.includes(query)))
}, [query, items])
```

- **Завдання:** Прибрати `visibleItems` зі стейту та `useEffect`. Отримати відфільтрований масив простою змінною `const filtered = ...`.
- **Підказка:** Якщо список дуже великий, тут використовують `useMemo`, але точно не `useEffect`.
*/
import React, { useState } from 'react'
export default function ListFiltration() {
    const [items] = useState(['Apple', 'Banana', 'Orange'])
    const [query, setQuery] = useState('')
    const filtered = items.filter((item) => item.includes(query))

    return (
        <div>
            <input type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder="Пошук..." />
            <ul>
                {filtered.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
        </div>
    )
}