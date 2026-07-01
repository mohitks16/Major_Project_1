import axios from 'axios'
import Cookies from 'js-cookie';
import React, { createContext, useEffect, useState } from 'react'

export const Econtext = createContext()



function WebsiteContext({ children }) {

  ///////////////////// fetch color///////////////////////

  const [useColor, setColor] = useState({})

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_URL}color/viewWebsiteColour`)
      .then((ress) => {
        setColor(ress.data.data)
      })
      .catch((error) => {
        console.error(error)
      })
  }, []);

  ///////////////////// fetch material ///////////////////////

  ///////////////////// fetch category ///////////////////////

  const [useCategory, setCategory] = useState([])

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_URL}viewCategory/view-Website-Category`)
      .then((ress) => {
        setCategory(ress.data.data)
      })
      .catch((error) => {
        console.error(error)
      })
  }, []);

  ///////////////////// total amount ///////////////////////

  let [totalAmount, setTotalAmount] = useState(0)

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_URL}cart/view`,
      { headers: { "Auth": `Bearer ${Cookies.get("monsta-token")}` } }
    )
      .then((ress) => {
        setTotalAmount(ress.data.totalAmount)
      })
      .catch((error) => {
        console.error(error)
      })
  }, [])


  return (
    <Econtext.Provider value={{ useColor, useCategory, totalAmount, setTotalAmount }} >
      {children}
    </Econtext.Provider>
  )
}

export default WebsiteContext
