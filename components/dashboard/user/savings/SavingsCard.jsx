import React from 'react'

const SavingsCard = ({ bg, title, desc }) => {

    let color

    if (bg === '#F4F6F6') {
        color = '#202046';
    } else if (bg === '#FFD7F1') {
        color = '#DE4897'
    } else if (bg === '#F1EDFE') {
        color = '#8E48EF'
    } else if (bg === '#E8F6FF') {
        color = '#2193F1'
    } else if (bg === '#EFF5F5') {
        color = '#42BD53'
    } else if (bg === '#F9FEED') {
        color = '#8BBE1B'
    }


  return (
    <div>SavingsCard</div>
  )
}

export default SavingsCard