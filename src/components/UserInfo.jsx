import React from 'react'

const user ={
name: 'Ivan',
age: 100
}
export const UserInfo= (props) => {
  return (
    <div>
 <p>{user.name}</p>
 <p>{user.age}</p>
    </div>
  )
}
export default UserInfo
