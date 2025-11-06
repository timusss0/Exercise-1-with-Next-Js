'use client';

export default function ViewUserButton({userId}) {
    const handlerClick = ( ) => {
         alert(`User ID: ${userId}`);
    }

  return (
   <>
  <button onClick={handlerClick}>see user</button>
   </>
  )
}
