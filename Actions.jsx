import './Actions.css'

const Actions = () => {
  const showName = () => {
    console.log('Меня зовут ...')
  }

  const sumNumbers = () => {
    const a = 12
    const b = 30
    console.log(`${a} + ${b} = ${a + b}`)
  }

  const showCarTypes = () => {
    const types = ['Седан', 'Внедорожник', 'Спорткар', 'Электромобиль', 'Хэтчбек']
    types.forEach((type, index) => {
      console.log(`${index + 1}. ${type}`)
    })
  }

  const showAlert = () => {
    alert('АвтоМир')
  }

  return (
    <section className="actions" id="actions">
      <h2>Функции в консоли</h2>
      <div className="actions_buttons">
        <button onClick={showName}>Моё имя</button>
        <button onClick={sumNumbers}>Сложить числа</button>
        <button onClick={showCarTypes}>Типы кузова</button>
        <button onClick={showAlert}>Alert</button>
      </div>
    </section>
  )
}

export default Actions
