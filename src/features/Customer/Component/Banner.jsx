import './Banner.css';
const happyBurger = '/assets/newlyCroppedHappyBurger.png'
const addBtn = '/assets/figma.svg'
function Banner() {
    return(
        <>
        <div className="banner">
          <img src={happyBurger} alt="A happy smiling burger" className="happyBurger"/>
          <div className="taste">
            <span>Fast</span>
            <span>&middot;</span>
            <span>Fresh</span>
            <span>&middot;</span>
            <span>Creamy</span>
          </div>
          <h1>Order Tasty, <br/> Take home, Delivery</h1>
          <p>Authentic Benin sharwarmas, creamy stir-fry <br/> pasta, and juicy flame burger</p>
      </div>
        </>
    )
}

export default Banner