/*
**Завдання 3.1: Очищення профілю**

- **Контекст:** Є компонент `ProfilePage`, який приймає `userId`. Всередині є інпут для коментаря до цього юзера.
- **Поганий код:**

```jsx
function ProfilePage({ userId }) {
    const [comment, setComment] = useState('')

    // Коли переключаємося на іншого юзера, очищаємо поле
    useEffect(() => {
        setComment('')
    }, [userId])

    return <input value={comment} onChange={(e) => setComment(e.target.value)} />
}
```

- **Завдання:**

1. Видалити `useEffect` з `ProfilePage`.
2. У батьківському компоненті (де викликається `<ProfilePage userId={id} />`) додати спеціальний проп, який змусить React **перестворити** компонент з нуля при зміні ID.

- **Що тренуємо:** Використання `key={userId}` для повного скидання стану компонента.
*/
import React, { useState } from 'react'

export default function ProfileCleaning({ userId }) {
    const [comment, setComment] = useState('')

    return (
        <div>
            <h2>Профіль користувача: {userId}</h2>
            <input value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Ваш коментар..." />
        </div>
    )
}