/*

**Завдання 1.3: Повне ім'я**

- **Поганий код:**

```jsx
const [firstName, setFirstName] = useState('Ivan')
const [lastName, setLastName] = useState('Petrov')
const [fullName, setFullName] = useState('')

useEffect(() => {
    setFullName(`${firstName} ${lastName}`)
}, [firstName, lastName])
```

- **Завдання:** Видалити ефект. Зробити `fullName` звичайною константою.
*/

import React, { useState } from 'react'

export default function FullName() {
    const [firstName, setFirstName] = useState('Stariy')
    const [lastName, setLastName] = useState('Bog')
    const fullName = `${firstName} ${lastName}`

    return (
        <div>
            <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="First Name" />
            <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Last Name" />
            <p>Full Name: {fullName}</p>
        </div>
    )
}