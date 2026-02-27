import React from 'react'

export const ShowIncrement = React.memo(({ increment }) => {

  console.log('mostrar componente')

  return (
    <button className='btn btn-primary' onClick={() => { increment(); }}>
      Incrementar
    </button>
  )
})