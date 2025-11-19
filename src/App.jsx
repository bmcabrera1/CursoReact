import Header from "./Components/Header";
import Guitar from "./Components/Guitar";
import { useCart } from "./Hooks/useCart";

function App() {
  const {
    data,
    cart,
    addToCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
    removeToCart,
    isEmpty,
    cartTotal,
  } = useCart();

  //Existen 2 temas adicionales statements conjunto de instrucciones como crear variables, iterar, etc y expressions que son algo que te retorna un valor como evaluar un condicion
  //con un operador ternario o crear un nuevo arrego con .map la diferencia es que los statements se puede usar fuera del return y las expresions no
  // Props es la forma en la cual puedo compartir informacion entre componente siempre de padre a hijo, puedo compartir un boolean, array, object, state, etc
  return (
    <>
      {/*Para importar un componente siempre se realiza el import y se lo llama como una etiqueta html < /> , estos se 
      pueden llamar multiples veces y solo se modifica el componente*/}
      <Header
        cart={cart}
        removeToCart={removeToCart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        clearCart={clearCart}
        isEmpty={isEmpty}
        cartTotal={cartTotal}
      />
      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {/**Con map esto iterando sobre mi arreglo declarado e indicando que por cada arreglo devuelva un componente guitar */}
          {/**Para definir un props consiste de 2 partes la izquierda el nombre del props y la derecha el valor
           * en este caso para pasar el objeto guitar debo acceder a el desde el .map
           * hay una regla que me pide que cada objeto dentro del props sea unico por lo que es conveniente pasar el id de la bd que no se repite
           */}

          {data.map((guitar) => (
            <Guitar key={guitar.id} guitar={guitar} addToCart={addToCart} />
          ))}
        </div>
      </main>
      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">
            GuitarLA - Todos los derechos Reservados
          </p>
        </div>
      </footer>{" "}
    </>
  );
}

export default App;
