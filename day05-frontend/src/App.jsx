import React, { useState } from 'react'
import axios from 'axios'
const App = () => {

  const [Formdata, setFormdata] = useState({})

  const handleFormSubmit = async (e) => {
try {
      e.preventDefault()

    console.log(Formdata)
    console.log(typeof Formdata.amount)
    console.log(typeof Formdata.stock)

  let res = await axios.post('http://localhost:3000/create-product',Formdata)
  console.log(res);
  
} catch (error) {
  console.log('Error in post api');
  
}
  }

  return (
    <div>

      <h1>Product Creation Form</h1>

      <form onSubmit={handleFormSubmit}>

        <fieldset>

          <legend>Product Details</legend>

          <br />

          {/* Product Name */}
          <label htmlFor="">Product Name</label>

          <br />

          <input
            type="text"
            placeholder="Enter Product Name"
            onChange={(e) =>
              setFormdata({
                ...Formdata,
                name: e.target.value
              })
            }
          />

          <br />
          <br />

          {/* Product Description */}
          <label htmlFor="">Product Description</label>

          <br />

          <input
            type="text"
            placeholder="Enter Product Description"
            onChange={(e) =>
              setFormdata({
                ...Formdata,
                description: e.target.value
              })
            }
          />

          <br />
          <br />

          {/* Category */}
          <label htmlFor="">Product Category</label>

          <br />

          <select
            onChange={(e) =>
              setFormdata({
                ...Formdata,
                category: e.target.value
              })
            }
          >
            <option selected value="MEN">MEN</option>
            <option selected value="WOMEN">WOMEN</option>
            <option selected value="KIDS">KIDS</option>
          </select>

        </fieldset>

        <br />

        <fieldset>

          <legend>Price</legend>

          <br />

          {/* Amount */}
          <label htmlFor="">Amount</label>

          <br />

          <input
            type="number"
            placeholder="Amount"
            onChange={(e) =>
              setFormdata({
                ...Formdata,
                amount: Number(e.target.value)
              })
            }
          />

          <br />
          <br />

          {/* Currency */}
          <label htmlFor="">Select Currency</label>

          <br />

          <select
            onChange={(e) =>
              setFormdata({
                ...Formdata,
                currency: e.target.value
              })
            }
          >
            <option value="INR">INR</option>
            <option value="USD">USD</option>
          </select>

        </fieldset>

        <br />

        {/* Stock */}
        <label htmlFor="">Stock</label>

        <br />

        <input
          type="number"
          placeholder="Stock"
          onChange={(e) =>
            setFormdata({
              ...Formdata,
              stock: Number(e.target.value)
            })
          }
        />

        <br />
        <br />

        <button type="submit">
          Submit Form
        </button>

      </form>

    </div>
  )
}

export default App