'use client'
import Image from "next/image";
import { useState } from "react";
import { FaPlus } from 'react-icons/fa'
import { FiMinus } from "react-icons/fi";
import BreadCrum from "../common/BreadCrum";
 

export default function Home() {

  let faqData = [
    {
      id: 1,
      question: "1. Mauris congue euismod purus at semper. Morbi et vulputate massa?",
      answer: "Donec mattis finibus elit ut tristique. Nullam tempus nunc eget arcu vulputate, eu porttitor tellus commodo. Aliquam erat volutpat. Aliquam consectetur lorem eu viverra lobortis. Morbi gravida, nisi id fringilla ultricies, elit lorem eleifend lorem"
    },
    {
      id: 2,
      question: "2. What is the return policy for online orders?",
      answer: "You can return any item within 30 days of purchase. The item must be unused and in its original packaging."
    },
    {
      id: 3,
      question: "3. How can I reset my account password?",
      answer: "Click on the 'Forgot Password' link on the login page and follow the instructions to reset your password."
    },
    {
      id: 4,
      question: "4. Do you offer international shipping?",
      answer: "Yes, we ship to over 50 countries worldwide. Shipping charges and delivery times may vary."
    },
    {
      id: 5,
      question: "5. Can I change or cancel my order after placing it?",
      answer: "Orders can be changed or canceled within 2 hours of placing them. Please contact customer support immediately."
    },
    {
      id: 6,
      question: "6. How do I track my order?",
      answer: "Once your order is shipped, you'll receive a tracking number via email or SMS to monitor the delivery status."
    },
    {
      id: 7,
      question: "7. What payment methods are accepted?",
      answer: "We accept credit/debit cards, UPI, PayPal, and net banking for online payments."
    },
    {
      id: 8,
      question: "8. Is it safe to save my card details on your website?",
      answer: "Yes, we use industry-standard encryption to protect your data. Your payment information is stored securely."
    }
  ];

  const[storeId,setstoreId]=useState(1)

  let getId = (myId) => {
    // console.log(myId)
    setstoreId(myId)

    // console.log(storeId)
  }


  return (
    <>
   <BreadCrum />
    <div className="max-w-[1200px] mx-auto p-[20] bg-[#FFFFFF]">
      <h1 className="text-[30px] font-bold py-[20px]">Frequently Questions</h1>
      <div className="main">

        {faqData.map((v) => {
          return (
            <div className="row my-[10px]" key={v.id}>

              <h2 onClick={()=>getId(v.id)} className="bg-[#F2F2F2] p-[10px] font-bold flex justify-between items-center">
                {v.id}  {v.question}  {storeId==v.id ? <FiMinus /> : <FaPlus />} </h2>  

              <p className={`bg-[#FFFFFF] text-black  p-[10px] text-[16px] ${storeId==v.id ? "block": "hidden"}`} >
                {v.answer}
              </p>
            </div>
          )
        })}


      </div>
    </div>
     </>
  );
}