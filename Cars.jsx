import './Cars.css'

const cars = [
  { id: 1, name: 'Toyota Camry', type: 'Седан', year: 2023, price: 32000 },
  { id: 2, name: 'BMW X5', type: 'Внедорожник', year: 2024, price: 78000 },
  { id: 3, name: 'Porsche 911', type: 'Спорткар', year: 2024, price: 130000 },
  { id: 4, name: 'Tesla Model 3', type: 'Электромобиль', year: 2023, price: 45000 },
  { id: 5, name: 'Mercedes G-Class', type: 'Внедорожник', year: 2022, price: 150000 },
  { id: 6, name: 'Honda Civic', type: 'Хэтчбек', year: 2023, price: 26000 }
]

const Cars = () => {
  const showCar = (car) => {
    console.log(`${car.name}, ${car.year} год, цена: $${car.price}`)
  }

  return (
    <section className="cars" id="cars">
      <h2 className="cars_title">Каталог автомобилей</h2>
      <div className="cars_list">
        {cars.map((car) => (
          <div className="cars_card" key={car.id}>
            <h3>{car.name}</h3>
            <p>Тип: {car.type}</p>
            <p>Год: {car.year}</p>
            <p className="cars_price">${car.price}</p>
            <button onClick={() => showCar(car)}>Подробнее</button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Cars
