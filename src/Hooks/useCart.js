//Para crear mi propio hook siempre el nombre debe ser useCart y adicionalmente solo debe tener logica no vistas
//El custom Hook crea diferentes intancias cuando es invocado y puede no relacionar  los state derivados a menos que se pasen via props desde un solo padre y con una sola instancia
import { useState, useEffect, useMemo } from "react";
import { db } from "../Data/db";

export const useCart = () => {
  //UseState en react es un hook un hook es una funcion de react que permite al usuario validar ciertos cambios en el renderizado de la aplicacion
  //Use state se compone de algunas fases primero se lo importa desde react, luego se llama al hook de la siguiente manera
  //const [auth, setAuth] = useState (false) => el auth representa el state, el setAuth es la funcion que registra el cambio y el valor inicial false indica el valor inicial, este puede ser 0, [], boolean o un string

  //Los hooks se deben colocar antes del return en la parte superior y nunca deben ser colocados en condicionales o funciones

  //useEffect es un hook que ejecuta algo dependiendo del estado de nuestra aplicacion siempre consta de un callback que se puede generar con function o arrow function

  //en el siguiente ejemplo al inicio no hace nada mi useEffect pero luego de 3segundos cambia su estado a autenticado y lo muestra en pantalla, sirve para renderizar llamads a APIS o transacciones en espera
  /*const [auth, setAuth] = useState(false);

  useEffect(() => {
    if (auth) {
      console.log("Autenticado");
    }
  });

  setTimeout(() => {
    setAuth(true);
  }, 3000); */

  //Funcion que almacena y obtiene el carrito luego de refresar la pagina
  const initialCart = () => {
    const localStorageCart = localStorage.getItem("cart");
    return localStorageCart ? JSON.parse(localStorageCart) : [];
  };

  const [data] = useState(db);
  const [cart, setCart] = useState(initialCart);
  const MAX_ITEMS = 5;
  const MIN_ITEMS = 1;

  //Local storage permite alamcenar string en la el almacenamiento del navegador, no almacena arrays u objetos, solo string
  //Funcion para almacenar mi carrito en local storage

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(item) {
    //Find index buscar si existe un objeto en un arreglo si existe devuelve la posicion, si no devuelve menos 1
    const itemExists = cart.findIndex((guitar) => guitar.id === item.id);
    if (itemExists >= 0) {
      if (cart[itemExists].quantity >= MAX_ITEMS) return;
      const updatedCart = [...cart];
      updatedCart[itemExists].quantity++;
      setCart(updatedCart);
    } else {
      item.quantity = 1;
      setCart([...cart, item]);
    }
  }

  function removeToCart(id) {
    setCart((prevCart) => prevCart.filter((guitar) => guitar.id !== id));
  }

  function increaseQuantity(id) {
    const updatedCart = cart.map((item) => {
      if (item.id === id && item.quantity < MAX_ITEMS) {
        return {
          ...item,
          quantity: item.quantity + 1,
        };
      }
      return item;
    });
    setCart(updatedCart);
  }

  function decreaseQuantity(id) {
    const updatedCart = cart.map((item) => {
      if (item.id === id && item.quantity > MIN_ITEMS) {
        return {
          ...item,
          quantity: item.quantity - 1,
        };
      }
      return item;
    });
    setCart(updatedCart);
  }

  function clearCart() {
    setCart([]);
  }

  //Es un state derivado permite crear otra funcion a partir de mi state principal

  const isEmpty = useMemo(() => cart.length === 0, [cart]);

  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.quantity * item.price, 0),
    [cart]
  );

  return {
    data,
    cart,
    addToCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
    removeToCart,
    isEmpty,
    cartTotal,
  };
};
