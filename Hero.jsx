import './Hero.css'

const Hero = () => {
  const sayHello = () => {
    console.log('Добро пожаловать в АвтоМир!')
  }

  return (
    <section className="hero">
      <h1 className="hero_title">Автомобили вашей мечты</h1>
      <p className="hero_text">Спорткары, внедорожники и седаны в одном месте</p>
      <button className="hero_button" onClick={sayHello}>Начать</button>
    </section>
  )
}

export default Hero
