//Para pasar un props hay 2 formas declarando la palabra reservada props trae todos los props o haciendo un destructuring
//Aqui en caso de no acceder a todas las props puedo acceder a la especifica en este caso guitar
export default function Guitar({ guitar, addToCart }) {
  //Aplico un doble destructuring para traer las propiedades que necesite, buena practica o puedo usar guitar.name ,etc

  //Evento en jsx estos son similares a los de javascript con la diferencia que son camelCase como onClick o onSubmit y luego entre brackets se llama a la funcion
  const { id, name, description, image, price } = guitar;

  return (
    <div className="col-md-6 col-lg-4 my-4 row align-items-center">
      <div className="col-4">
        <img
          className="img-fluid"
          src={`/img/${image}.jpg`}
          alt="imagen guitarra"
        />
      </div>
      <div className="col-8">
        <h3 className="text-black fs-4 fw-bold text-uppercase">{name}</h3>
        <p>{description}</p>
        <p className="fw-black text-primary fs-3">${price}</p>
        <button
          type="button"
          className="btn btn-dark w-100"
          onClick={() => addToCart(guitar)}
        >
          Agregar al Carrito
        </button>
      </div>
    </div>
  );
}
