/*
**Завдання 2.1: Відправка форми**

- **Поганий код:**

```jsx
const [jsonToSubmit, setJsonToSubmit] = useState(null)

// Студент хотів відправити дані, коли вони стануть готовими
useEffect(() => {
    if (jsonToSubmit !== null) {
        postDataToApi(jsonToSubmit)
    }
}, [jsonToSubmit])

function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.target)
    setJsonToSubmit(data) // Це тригерить ефект
}
```

- **Завдання:** Прибрати ефект. Викликати функцію `postDataToApi` прямо всередині `handleSubmit`.
- **Чому це погано:** Якщо ви пізніше додасте ще один ефект, який змінює `jsonToSubmit`, запит може піти двічі. Код стає заплутаним.
*/
import React, { useState } from 'react'

export default function Form() {
    const [jsonToSubmit, setJsonToSubmit] = useState(null)
    function postDataToApi(data) {
        console.log('Відправка даних на API:', data)
    }
    function handleSubmit(e) {
        e.preventDefault()
        const data = new FormData(e.target)
        postDataToApi(data)
    }

    return (
        <form onSubmit={handleSubmit}>
            <input name="username" placeholder="Username" />
            <input name="email" placeholder="Email" />
            <button type="submit">Submit</button>
        </form>
    )
}