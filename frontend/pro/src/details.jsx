import React from 'react'

export default function details() {
  const handlesubmit=()=>{
  
  }
  return (

    <>
      <div className='details' style={{height:'300px' , backgroundColor:'red'}}>
        <form onSubmit={handlesubmit}></form>
            <label>Name</label>
            <input type="text" className='dtail-feild' />
            <label>Address</label>
            <input type="drop" className='dtail-feild' />
            <label>city</label>
            <input type="text" className='dtail-feild' />
            <label>landmark</label>
            <input type="text" className='dtail-feild' />
            
      </div>
      <div>
        
      </div>
    </>            
  )
}
