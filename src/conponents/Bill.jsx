import React from 'react'

const Bill = ({setBill,bill}) => {

  return (
    <div className='container'>
      <p>How much was the bill? </p>
      <input type="text" value={bill}  onChange={(e) => setBill(Number(e.target.value))}/>
    </div>
  )
}

export default Bill
